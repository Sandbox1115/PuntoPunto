"""Verify both crawlable landing pages and their language-specific copy."""
import json
import re
import unittest
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote

ROOT = Path(__file__).resolve().parents[2]
ORIGIN = 'https://sandbox1115.github.io/PuntoPunto/'

class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.elements = []
        self.feed(path.read_text(encoding='utf-8'))

    def handle_starttag(self, tag, attrs):
        self.elements.append((tag, dict(attrs)))

class TestLanding(unittest.TestCase):
    def test_crawlable_localized_routes_and_links(self):
        for route, language in [('', 'en'), ('en/', 'en'), ('it/', 'it')]:
            with self.subTest(route=route):
                doc = Page(ROOT / route / 'index.html')
                tags = doc.elements
                self.assertEqual(next(a for t,a in tags if t=='html')['lang'],language)
                self.assertEqual(sum(t=='h1' for t,_ in tags),1)
                self.assertEqual(sum(t=='p' and a.get('data-i18n','').startswith('a') for t,a in tags),8)
                self.assertFalse(any('noindex' in a.get('content','').lower() for t,a in tags if t=='meta'))
                self.assertEqual([a['href'] for t,a in tags if a.get('rel')=='canonical'],[ORIGIN+language+'/'])
                self.assertEqual({a['hreflang']:a['href'] for t,a in tags if a.get('rel')=='alternate'},
                                 {'en':ORIGIN+'en/','it':ORIGIN+'it/','x-default':ORIGIN})
                ids = {a['id'] for _,a in tags if 'id' in a}
                for _,attrs in tags:
                    for attr in ('href','src','srcset'):
                        if attr not in attrs: continue
                        ref=attrs[attr]
                        if ref.startswith('#'):
                            self.assertIn(ref[1:],ids)
                            continue
                        url=urljoin(ORIGIN+route,ref)
                        if not url.startswith(ORIGIN): continue
                        path=unquote(urlsplit(url).path).removeprefix('/PuntoPunto/')
                        target=ROOT/path
                        self.assertTrue(target.is_file() or (target/'index.html').is_file(),url)
                self.assertTrue(any(a.get('href')=='/PuntoPunto/editor.html' for _,a in tags))
        sitemap = ET.parse(ROOT/'sitemap.xml')
        self.assertEqual({node.text for node in sitemap.findall('.//{*}loc')},{ORIGIN+'en/',ORIGIN+'it/'})

    def test_static_copy_matches_language_switch(self):
        locales = json.loads((ROOT/'stitch-studio/locales.js').read_text().split('=',1)[1].strip().removesuffix(';'))
        self.assertEqual(set(locales['en']),set(locales['it']))
        from html import unescape
        for lang in locales:
            source=(ROOT/lang/'index.html').read_text()
            for key,value in re.findall(r'data-i18n="(\w+)">([^<]*)',source):
                self.assertEqual(unescape(value),locales[lang][key],key)
