from __future__ import annotations

import json
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
OUT = ROOT / "out"

EXPECTED_LOCALES = [
    "en",
    "zh",
    "ja",
    "ko",
    "es",
    "pt",
    "fr",
    "de",
    "ru",
    "ar",
    "hi",
    "it",
]

CF_PAGES_MAX_FILES = 20_000
CF_PAGES_MAX_FILE_BYTES = 25 * 1024 * 1024


def parse_cf_headers(text: str) -> dict[str, dict[str, str]]:
    """解析 Cloudflare Pages _headers 文件为 {路径模式: {Header名: Header值}}。"""
    rules: dict[str, dict[str, str]] = {}
    current_path: str | None = None
    for raw_line in text.splitlines():
        stripped = raw_line.strip()
        if not stripped or stripped.startswith("#"):
            continue
        if not raw_line[0].isspace():
            current_path = stripped
            rules.setdefault(current_path, {})
        elif current_path is not None:
            key, sep, value = stripped.partition(":")
            if sep:
                rules[current_path][key.strip()] = value.strip()
    return rules


class CloudflarePagesConfigTests(unittest.TestCase):
    def test_routes_json_only_invokes_worker_on_root_path(self):
        routes = json.loads((PUBLIC / "_routes.json").read_text(encoding="utf-8"))
        self.assertEqual(routes.get("version"), 1)
        self.assertEqual(routes.get("include"), ["/"])
        self.assertEqual(routes.get("exclude"), [])

    def test_headers_file_matches_security_and_static_seo_cache_policy(self):
        headers_text = (PUBLIC / "_headers").read_text(encoding="utf-8")
        rules = parse_cf_headers(headers_text)

        self.assertEqual(
            rules.get("/*"),
            {
                "X-Content-Type-Options": "nosniff",
                "X-Frame-Options": "DENY",
                "X-XSS-Protection": "1; mode=block",
                "Referrer-Policy": "strict-origin-when-cross-origin",
            },
        )
        seo_cache = (
            "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800"
        )
        for path in ["/robots.txt", "/sitemap.xml", "/sitemap/*.xml"]:
            with self.subTest(path=path):
                self.assertEqual(rules.get(path, {}).get("Cache-Control"), seo_cache)

        self.assertEqual(
            rules.get("/_next/static/*", {}).get("Cache-Control"),
            "public, max-age=31536000, immutable",
        )
        for path in ["/ads.txt", "/manifest.json"]:
            with self.subTest(path=path):
                self.assertEqual(
                    rules.get(path, {}).get("Cache-Control"),
                    "public, max-age=86400, s-maxage=604800",
                )

    def test_worker_js_supports_12_locales_cookie_priority_and_passthrough(self):
        worker_url = (PUBLIC / "_worker.js").resolve().as_uri()
        node_script = f"""
import assert from 'node:assert/strict';
import worker, {{ SUPPORTED_LOCALES, detectLocale }} from {json.dumps(worker_url)};

const expectedLocales = {json.dumps(EXPECTED_LOCALES)};
assert.deepEqual(SUPPORTED_LOCALES, expectedLocales);

const mockEnv = {{
  ASSETS: {{
    async fetch(req) {{
      return new Response('ASSET:' + new URL(req.url).pathname, {{ status: 200 }});
    }},
  }},
}};

// 1. 全部 12 种语言通过 toolconv_lang Cookie 与 Accept-Language 均可路由
for (const locale of expectedLocales) {{
  const reqCookie = new Request('https://unit.toolconv.com/', {{
    headers: {{ Cookie: `foo=bar; toolconv_lang=${{locale}}`, 'Accept-Language': 'en-US' }},
  }});
  assert.equal(detectLocale(reqCookie), locale);
  const resCookie = await worker.fetch(reqCookie, mockEnv);
  assert.equal(resCookie.status, 302);
  assert.equal(resCookie.headers.get('Location'), `https://unit.toolconv.com/${{locale}}/`);
  assert.equal(resCookie.headers.get('Cache-Control'), 'no-store');

  const reqLang = new Request('https://unit.toolconv.com/', {{
    headers: {{ 'Accept-Language': `${{locale}}-XX,en;q=0.5` }},
  }});
  assert.equal(detectLocale(reqLang), locale);
}}

// 2. toolconv_lang 优先级高于旧版 locale Cookie 与 Accept-Language
assert.equal(
  detectLocale(new Request('https://unit.toolconv.com/', {{
    headers: {{ Cookie: 'locale=ja; toolconv_lang=fr', 'Accept-Language': 'de-DE' }},
  }})),
  'fr'
);

// 3. 兼容旧版 locale Cookie
assert.equal(
  detectLocale(new Request('https://unit.toolconv.com/', {{
    headers: {{ Cookie: 'locale=ar', 'Accept-Language': 'en-US' }},
  }})),
  'ar'
);

// 4. Accept-Language 按 q 权重排序，未知语言回退 en
assert.equal(
  detectLocale(new Request('https://unit.toolconv.com/', {{
    headers: {{ 'Accept-Language': 'en;q=0.4,it-IT;q=0.9,zh;q=0.6' }},
  }})),
  'it'
);
assert.equal(
  detectLocale(new Request('https://unit.toolconv.com/', {{
    headers: {{ 'Accept-Language': 'sv-SE,nl;q=0.8' }},
  }})),
  'en'
);

// 5. 非根路径（SEO 文件与 12 语言子路径）全部直通 ASSETS 不拦截
const passthroughPaths = [
  '/robots.txt',
  '/sitemap.xml',
  '/sitemap/0.xml',
  '/sitemap/1.xml',
  '/sitemap/2.xml',
  '/ads.txt',
  ...expectedLocales.map((l) => `/${{l}}/`),
  '/en/convert/day-to-week/',
];
for (const path of passthroughPaths) {{
  const res = await worker.fetch(new Request(`https://unit.toolconv.com${{path}}`), mockEnv);
  assert.equal(res.status, 200);
  assert.equal(await res.text(), `ASSET:${{path}}`);
}}
console.log('WORKER_OK');
"""
        result = subprocess.run(
            ["node", "--input-type=module", "-e", node_script],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(
            result.returncode,
            0,
            f"_worker.js 行为测试失败:\nstdout={result.stdout}\nstderr={result.stderr}",
        )
        self.assertIn("WORKER_OK", result.stdout)


class ExportedCloudflarePagesTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        if not (OUT / "robots.txt").is_file():
            raise RuntimeError("请先执行 npm run build 生成静态产物。")

    def test_exported_out_respects_cloudflare_pages_limits_and_has_no_og_svgs(self):
        all_files = [p for p in OUT.rglob("*") if p.is_file()]
        self.assertLess(
            len(all_files),
            CF_PAGES_MAX_FILES,
            f"out/ 文件数 {len(all_files)} 超出 Cloudflare Pages 20,000 上限",
        )

        largest = max(all_files, key=lambda p: p.stat().st_size)
        self.assertLessEqual(largest.stat().st_size, CF_PAGES_MAX_FILE_BYTES)

        og_svgs = list((OUT / "og").glob("*.svg"))
        og_pngs = list((OUT / "og").glob("*.png"))
        self.assertEqual(og_svgs, [], "out/og/ 不应包含未使用的 .svg 源文件")
        self.assertGreaterEqual(len(og_pngs), 500)
        self.assertTrue((OUT / "og-image.svg").is_file())

    def test_exported_out_contains_cloudflare_pages_control_files(self):
        for name in ["_worker.js", "_routes.json", "_headers"]:
            with self.subTest(file=name):
                self.assertTrue((OUT / name).is_file(), f"out/ 缺少 {name}")
