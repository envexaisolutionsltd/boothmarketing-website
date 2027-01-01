"""Check rendered production metadata after npm run build (no network or DB)."""
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

BASE = 'https://www.boothmarketing.co.uk'
PREVIEW = '--preview' in sys.argv
ROUTES = ['/', '/websites', '/what-we-automate', '/automation-audit',
          '/how-it-works', '/faq', '/work', '/work/northstead-commercial-risk',
          '/work/graft-haus-gym', '/work/purple-door-leeds', '/privacy', '/terms', '/book', '/guides/what-to-automate-first', '/guides/website-not-generating-enquiries']
class Head(HTMLParser):
    def __init__(self):
        super().__init__(); self.title=''; self.in_title=False; self.meta={}; self.links={}
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if tag=='title': self.in_title=True
        if tag=='meta' and ('name' in a or 'property' in a): self.meta[a.get('name',a.get('property'))]=a.get('content')
        if tag=='link' and 'rel' in a: self.links[a['rel']]=a.get('href')
    def handle_endtag(self, tag):
        if tag=='title': self.in_title=False
    def handle_data(self, data):
        if self.in_title: self.title+=data
def read(route):
    f=Path('.next/server/app')/('index.html' if route=='/' else route.strip('/')+'.html')
    h=Head(); h.feed(f.read_text()); return h
titles=set()
for route in ROUTES:
    h=read(route)
    assert h.title and h.title not in titles, (route,'missing/duplicate title')
    titles.add(h.title)
    assert h.links['canonical']==BASE+route.rstrip('/'), (route,'canonical')
    assert h.meta['og:url']==BASE+route.rstrip('/'), (route,'og:url')
    assert h.meta['og:title']==h.meta['twitter:title']==h.title, (route,'title mismatch')
    assert h.meta['description']==h.meta['og:description']==h.meta['twitter:description'], (route,'description mismatch')
    assert h.meta['og:image']==h.meta['twitter:image'] and Path('public'+urlsplit(h.meta['og:image']).path).is_file(), (route,'image')
    assert h.meta['og:image:alt'] and h.meta['twitter:image:alt'], (route,'image alt')
    assert h.meta['og:image:width'] and h.meta['og:image:height'], (route,'image size')
    assert h.links['icon']=='/booth-marketing-mark.svg', (route,'favicon')
    assert 'width=device-width' in h.meta['viewport'], (route,'viewport')
    assert ('noindex' in h.meta.get('robots','')) == (PREVIEW or route=='/book'), (route,'indexing')
    if PREVIEW: assert 'nofollow' in h.meta.get('robots',''), (route,'preview nofollow')
for route in ['/admin/login','/webmcp-test']:
    assert 'noindex' in read(route).meta.get('robots',''), (route,'private/test indexing')
print(f'PASS: {len(ROUTES)} public/shareable routes; private/test noindex; titles, descriptions, canonical URLs, social cards, favicon and viewport.')
