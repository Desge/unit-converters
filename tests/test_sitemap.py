import re
import threading
import unittest
import xml.etree.ElementTree as ET
from functools import partial
from html.parser import HTMLParser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import urlopen


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "out"
SITE = "https://unit.toolconv.com"
NS = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
XHTML = "{http://www.w3.org/1999/xhtml}"


class PageMetadata(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.canonicals = []
        self.robots = set()
        self.feed(html.partition(b"</head>")[0].decode("utf-8"))

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if tag == "link" and attributes.get("rel") == "canonical":
            self.canonicals.append(attributes.get("href"))
        if tag == "meta" and attributes.get("name") in {"robots", "googlebot"}:
            self.robots.update(re.split(r"[,\s]+", attributes["content"].lower()))

    @property
    def noindex(self):
        return bool({"noindex", "none"} & self.robots)


class SitemapIndexTests(unittest.TestCase):
    def test_static_index_contains_unique_sitemap_locations_on_canonical_origin(self):
        index = ET.parse(ROOT / "public" / "sitemap.xml").getroot()
        self.assertEqual(index.tag, NS + "sitemapindex")
        self.assertGreater(len(index), 0)

        locations = set()
        for sitemap in index:
            self.assertEqual(sitemap.tag, NS + "sitemap")
            self.assertEqual([child.tag for child in sitemap], [NS + "loc"])
            location = sitemap[0].text
            self.assertRegex(location, rf"^{re.escape(SITE)}/sitemap/[0-9]+\.xml$")
            self.assertNotIn(location, locations)
            locations.add(location)


class ExportedSitemapTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        if not (OUT / "robots.txt").is_file():
            raise RuntimeError("请先执行 npm run build 生成静态产物。")

        handler = partial(SimpleHTTPRequestHandler, directory=OUT)
        server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
        worker = threading.Thread(target=server.serve_forever, daemon=True)
        cls.addClassCleanup(server.server_close)
        worker.start()
        cls.addClassCleanup(worker.join)
        cls.addClassCleanup(server.shutdown)
        cls.base_url = f"http://127.0.0.1:{server.server_port}"

    def fetch(self, path, content_types):
        with urlopen(self.base_url + path, timeout=10) as response:
            self.assertEqual(response.status, 200, path)
            self.assertIn(response.headers.get_content_type(), content_types, path)
            return response.read()

    def test_robots_index_reaches_every_shard_and_only_indexable_canonical_pages(self):
        robots = self.fetch("/robots.txt", {"text/plain"}).decode("utf-8")
        sitemap_directives = [
            line for line in robots.splitlines() if line.startswith("Sitemap:")
        ]
        self.assertEqual(sitemap_directives, [f"Sitemap: {SITE}/sitemap.xml"])
        index_path = urlsplit(sitemap_directives[0].partition(":")[2].strip()).path
        xml_types = {"application/xml", "text/xml"}
        index = ET.fromstring(self.fetch(index_path, xml_types))
        self.assertEqual(index.tag, NS + "sitemapindex")

        shard_paths = [urlsplit(loc.text).path for loc in index.findall(f"*/{NS}loc")]
        generated_paths = {
            "/" + file.relative_to(OUT).as_posix()
            for file in (OUT / "sitemap").glob("*.xml")
        }
        self.assertGreater(len(generated_paths), 0)
        self.assertCountEqual(shard_paths, generated_paths)

        locations = set()
        alternate_urls = set()
        for shard_path in shard_paths:
            body = self.fetch(shard_path, xml_types)
            self.assertLessEqual(len(body), 52_428_800, shard_path)
            urlset = ET.fromstring(body)
            self.assertEqual(urlset.tag, NS + "urlset")
            self.assertTrue(0 < len(urlset) <= 50_000, shard_path)
            for entry in urlset:
                self.assertEqual(entry.tag, NS + "url")
                loc = entry.findall(NS + "loc")
                self.assertEqual(len(loc), 1)
                url = loc[0].text
                self.assertNotIn(url, locations)
                locations.add(url)
                alternate_urls.update(
                    link.attrib["href"] for link in entry.findall(XHTML + "link")
                )

        expected = set()
        for page in OUT.rglob("index.html"):
            directory = page.parent.relative_to(OUT).as_posix()
            canonical = SITE + ("/" if directory == "." else f"/{directory}/")
            metadata = PageMetadata(page.read_bytes())
            if not metadata.noindex and metadata.canonicals == [canonical]:
                expected.add(canonical)

        self.assertEqual(locations, expected)
        self.assertFalse(alternate_urls - locations)

    def test_representative_pages_keep_indexing_rules_and_canonical_host(self):
        cases = [
            ("/", "/en/", True),
            ("/en/", "/en/", False),
            ("/fr/convert/kg-to-lb/", "/fr/convert/kg-to-lb/", False),
            ("/en/convert/mg-to-kg/", "/en/convert/mg-to-kg/", True),
            ("/it/blog/temperature-guide/", "/it/blog/temperature-guide/", False),
            ("/en/privacy/", "/en/privacy/", False),
        ]
        for path, canonical, noindex in cases:
            with self.subTest(path=path):
                metadata = PageMetadata(self.fetch(path, {"text/html"}))
                self.assertEqual(metadata.canonicals, [SITE + canonical])
                self.assertEqual(metadata.noindex, noindex)
