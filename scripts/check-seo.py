"""Validation SEO du HTML rendu par Next sans JavaScript.

python3 scripts/check-seo.py http://localhost:3111
"""
import concurrent.futures
import json
import sys
import time
import urllib.parse as url
import urllib.request as http
from collections import Counter
from html.parser import HTMLParser
from xml.etree import ElementTree as XML

origin = sys.argv[1].rstrip('/')
production = 'https://lavillaesthetique-toulouse.com'
issues = []
def get(path):
    with http.urlopen(origin + path, timeout=60) as response:
        if response.status != 200 or response.url != origin + path:
            issues.append((path, response.status, response.url))
        return response.read()

def check(test, path, detail):
    if not test:
        issues.append((path, detail))

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.h1 = 0
        self.titles = []
        self.description = []
        self.canonical = []
        self.images = []
        self.links = []
        self.ids = set()
        self.graphs = []
        self.noindex = self.title = self.ld = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a:
            self.ids.add(a['id'])
        if tag == 'title':
            self.title = True
            self.titles.append('')
        if tag == 'h1':
            self.h1 += 1
        if tag == 'img':
            self.images.append(a)
        if tag == 'meta' and a.get('name') == 'description':
            self.description.append(a.get('content'))
        if tag == 'meta' and a.get('name') == 'robots' and 'noindex' in a.get('content', ''):
            self.noindex = True
        if tag == 'link' and a.get('rel') == 'canonical':
            self.canonical.append(a['href'])
        if tag == 'script' and a.get('type') == 'application/ld+json':
            self.ld = True
            self.graphs.append('')
        if tag == 'a' and a.get('href'):
            self.links.append(a['href'])

    def handle_data(self, text):
        if self.title:
            self.titles[-1] += text
        if self.ld:
            self.graphs[-1] += text

    def handle_endtag(self, tag):
        if tag == 'title':
            self.title = False
        if tag == 'script':
            self.ld = False

def inspect(path):
    try:
        page = Page()
        page.feed(get(path).decode())
        check(not page.noindex, path, 'noindex')
        check(page.h1 == 1, path, ('h1', page.h1))
        check(len(page.titles) == 1 and page.titles[0].strip(), path, ('title', page.titles))
        check(len(page.description) == 1 and page.description[0], path, 'description')
        check(page.canonical == [production + path], path, ('canonical', page.canonical))
        check('main-content' in page.ids, path, 'main-content')
        check(all('alt' in a for a in page.images), path, 'alt')
        if path.startswith('/actes/') and path != '/actes/':
            check(any('/soins/' in a.get('src', '') and a.get('alt') for a in page.images), path, 'illustration')
        check(page.graphs and all(json.loads(g) for g in page.graphs), path, 'JSON-LD')
        return path, page
    except Exception as error:
        issues.append((path, str(error)))
        return path, Page()

start = time.monotonic()
robots = get('/robots.txt').decode()
paths = []
for name in ['/sitemap.xml', '/blog/sitemap.xml', '/sitemap-images.xml']:
    check(production + name in robots, name, 'robots.txt')
    tree = XML.fromstring(get(name))
    if name == '/sitemap-images.xml':
        pictures = [item.text for item in tree.findall('.//{http://www.google.com/schemas/sitemap-image/1.1}loc')]
        check(len(set(pictures)) == 35, name, len(set(pictures)))
        for picture in pictures:
            if picture.startswith(production + '/'):
                check(get(picture[len(production):])[8:12] == b'WEBP', picture, 'WebP')
        continue
    batch = [e.text.removeprefix(production) for e in tree.findall('./{*}url/{*}loc')]
    check(batch, name, 'vide')
    print(name, len(batch), flush=True)
    paths.extend(batch)
check(len(set(paths)) == len(paths), 'sitemaps', 'doublons')
check(get('/llm.txt') == get('/llms.txt'), 'llms', 'alias')
XML.fromstring(get('/blog/feed.xml'))
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
    pages = dict(pool.map(inspect, paths))
for key in ['titles', 'description']:
    counts = Counter(text for page in pages.values() for text in getattr(page, key))
    for value, n in counts.items():
        check(n == 1, key, ('doublon', value))
broken = Counter()
for path, page in pages.items():
    for href in page.links:
        link = url.urlsplit(url.urljoin(production + path, href))
        if link.hostname != url.urlsplit(production).hostname:
            continue
        target = url.quote(url.unquote(link.path), safe='/')
        if target == '/sitemap.xml':
            continue
        if target not in pages or (link.fragment and link.fragment not in pages[target].ids):
            broken[(target, link.fragment)] += 1
for key, n in broken.items():
    issues.append(('liens', key, n))
print(len(pages), 'pages', len(pictures), 'WebP', len(issues), 'anomalies', round(time.monotonic()-start,1), 's')
for issue in issues[:60]:
    print(str(issue)[:160])
sys.exit(bool(issues))
