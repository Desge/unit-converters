from __future__ import annotations

import json
import re
import unittest
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "src"
OUT = ROOT / "out"
SITE = "https://unit.toolconv.com"
NS = "{http://www.sitemaps.org/schemas/sitemap/0.9}"

LOCALES = ["en", "zh", "ja", "ko", "es", "pt", "fr", "de", "ru", "ar", "hi", "it"]
RETIRED_SUBDOMAIN_PATTERN = re.compile(
    r"(?i)(?:image|video|cookmath|curtains|tracking|quilt|fiber|group|pullman)\.toolconv\.com"
)

ALLOWED_BOTS = [
    "Googlebot",
    "Google-InspectionTool",
    "Mediapartners-Google",
    "AdsBot-Google",
    "Bingbot",
    "Applebot",
    "DuckDuckBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "PerplexityBot",
]

DISALLOWED_BOTS = [
    "meta-webindexer",
    "meta-externalagent",
    "meta-externalfetcher",
    "Bytespider",
    "CCBot",
    "ClaudeBot",
    "anthropic-ai",
    "GPTBot",
    "Google-Extended",
    "Amazonbot",
    "PetalBot",
    "AhrefsBot",
    "SemrushBot",
    "MJ12bot",
    "DotBot",
    "BLEXBot",
    "DataForSeoBot",
    "Barkrowler",
    "SeznamBot",
    "Sogou",
    "YisouSpider",
    "Scrapy",
]


class HtmlInspectParser(HTMLParser):
    """提取静态 HTML 页面的 canonical、robots 指令与可抓取锚点链接。"""

    def __init__(self, html: str):
        super().__init__()
        self.canonicals: list[str | None] = []
        self.robots_contents: list[str] = []
        self.hrefs: list[str] = []
        self.feed(html)

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]):
        attr_map = dict(attrs)
        if tag == "link" and attr_map.get("rel") == "canonical":
            self.canonicals.append(attr_map.get("href"))
        elif tag == "meta" and attr_map.get("name") == "robots":
            if attr_map.get("content"):
                self.robots_contents.append(attr_map["content"].lower())
        elif tag == "a" and attr_map.get("href"):
            self.hrefs.append(attr_map["href"])


def parse_robots_rules(text: str) -> dict[str, dict[str, list[str]]]:
    """按 RFC 9309 规则块解析 robots.txt，返回每个 User-agent 对应的 allow/disallow 列表。"""
    rules_by_agent: dict[str, dict[str, list[str]]] = {}
    current_agents: list[str] = []
    seen_directive = False

    for raw_line in text.splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#"):
            current_agents = []
            seen_directive = False
            continue
        key, sep, value = line.partition(":")
        if not sep:
            continue
        directive = key.strip().lower()
        val = value.strip()
        if directive == "user-agent":
            if seen_directive:
                current_agents = []
                seen_directive = False
            current_agents.append(val)
            rules_by_agent.setdefault(val, {"allow": [], "disallow": []})
        elif directive in {"allow", "disallow"}:
            seen_directive = True
            for agent in current_agents:
                rules_by_agent[agent][directive].append(val)

    return rules_by_agent


class CdnOptimizationSourceTests(unittest.TestCase):
    def test_only_applink_wrapper_imports_next_link(self):
        app_link = SRC / "components" / "AppLink.tsx"
        self.assertTrue(app_link.is_file(), "缺少统一链接封装 AppLink.tsx")
        self.assertIn("prefetch = false", app_link.read_text(encoding="utf-8"))

        direct_importers = []
        for path in SRC.rglob("*.tsx"):
            if path == app_link:
                continue
            content = path.read_text(encoding="utf-8")
            if re.search(r"from\s+['\"]next/link['\"]", content):
                direct_importers.append(path.relative_to(ROOT).as_posix())

        self.assertEqual(
            direct_importers, [], f"存在绕过 AppLink 的直接引用: {direct_importers}"
        )

    def test_locale_layout_does_not_mount_vercel_telemetry(self):
        layout = (SRC / "app" / "[locale]" / "layout.tsx").read_text(encoding="utf-8")
        self.assertNotIn("@vercel/analytics", layout)
        self.assertNotIn("@vercel/speed-insights", layout)

    def test_source_has_no_links_to_retired_toolconv_subdomains(self):
        hits = []
        for path in sorted(SRC.rglob("*")):
            if path.is_file() and path.suffix in {".ts", ".tsx"}:
                content = path.read_text(encoding="utf-8")
                if RETIRED_SUBDOMAIN_PATTERN.search(content):
                    hits.append(path.relative_to(ROOT).as_posix())
        self.assertEqual(hits, [], f"存在指向已下线子域的源码引用: {hits}")

    def test_vercel_headers_configure_cache_control_for_static_seo_files(self):
        config = json.loads((ROOT / "vercel.json").read_text(encoding="utf-8"))
        headers_by_source = {
            entry["source"]: {h["key"]: h["value"] for h in entry["headers"]}
            for entry in config.get("headers", [])
        }
        for source in ["/robots.txt", "/sitemap.xml", "/sitemap/(.*).xml"]:
            self.assertIn(source, headers_by_source, f"缺少缓存头配置: {source}")
            cache_control = headers_by_source[source].get("Cache-Control", "")
            self.assertIn("public", cache_control)
            self.assertIn("s-maxage=", cache_control)


class ExportedCdnOptimizationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        if not (OUT / "robots.txt").is_file():
            raise RuntimeError("请先执行 npm run build 生成静态产物。")

    def test_robots_txt_allows_core_search_bots_and_blocks_high_cost_crawlers(self):
        robots_text = (OUT / "robots.txt").read_text(encoding="utf-8")
        rules = parse_robots_rules(robots_text)

        self.assertIn(f"Sitemap: {SITE}/sitemap.xml", robots_text.splitlines())
        self.assertEqual(rules.get("*", {}).get("allow"), ["/"])

        for bot in ALLOWED_BOTS:
            with self.subTest(allowed_bot=bot):
                self.assertIn(bot, rules)
                self.assertIn("/", rules[bot]["allow"])
                self.assertEqual(rules[bot]["disallow"], [])

        for bot in DISALLOWED_BOTS:
            with self.subTest(disallowed_bot=bot):
                self.assertIn(bot, rules)
                self.assertIn("/", rules[bot]["disallow"])

    def test_redline_pages_and_sitemap_url_count_unchanged(self):
        redlines = [
            (
                "/en/convert/day-to-week/",
                f"{SITE}/en/convert/day-to-week/",
                "index, follow",
            ),
            ("/en/blog/area-units/", f"{SITE}/en/blog/area-units/", "index, follow"),
            (
                "/en/convert/yard-to-m/",
                f"{SITE}/en/convert/yard-to-m/",
                "noindex, follow",
            ),
        ]
        for path, canonical, expected_robots in redlines:
            with self.subTest(path=path):
                html_file = OUT / path.strip("/") / "index.html"
                self.assertTrue(html_file.is_file(), f"缺少导出页面: {html_file}")
                html = html_file.read_text(encoding="utf-8")
                parsed = HtmlInspectParser(html)
                self.assertEqual(parsed.canonicals, [canonical])
                self.assertIn(expected_robots, parsed.robots_contents)
                self.assertNotIn("/_vercel/insights/", html)
                self.assertNotIn("/_vercel/speed-insights/", html)
                self.assertGreater(len(parsed.hrefs), 10)

        total_urls = 0
        for shard in [0, 1, 2]:
            root = ET.parse(OUT / "sitemap" / f"{shard}.xml").getroot()
            total_urls += len(root.findall(NS + "url"))
        self.assertEqual(total_urls, 4452)

    def test_home_pages_link_live_tools_without_retired_subdomains(self):
        for locale in LOCALES:
            with self.subTest(locale=locale):
                html = (OUT / locale / "index.html").read_text(encoding="utf-8")
                self.assertNotRegex(html, RETIRED_SUBDOMAIN_PATTERN)
                hrefs = set(HtmlInspectParser(html).hrefs)
                self.assertIn(f"https://pdf.toolconv.com/{locale}/", hrefs)
                self.assertIn(f"https://audio.toolconv.com/{locale}/", hrefs)
