"""Check the supplied AdSense snippet in built HTML without contacting Google."""
from html.parser import HTMLParser
from pathlib import Path
import sys

root = Path(__file__).resolve().parents[1] / 'dist'
preview = '--preview' in sys.argv
expected = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2670656710621766'
authorized = 'google.com, pub-2670656710621766, DIRECT, f08c47fec0942fa0'

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_head = False
        self.noindex = False
        self.snippets = []
        self.editorial = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'head':
            self.in_head = True
        if tag == 'meta' and attrs.get('name') == 'robots':
            self.noindex = 'noindex' in attrs.get('content', '')
        if tag == 'meta' and attrs.get('name') == 'poliniza-content-kind':
            self.editorial = attrs.get('content') == 'editorial'
        if tag == 'script' and 'adsbygoogle.js' in attrs.get('src', ''):
            self.snippets.append((self.in_head, attrs))

    def handle_endtag(self, tag):
        if tag == 'head':
            self.in_head = False

pages = list(root.rglob('*.html'))
assert pages, 'Build the site first.'
inserted = 0
for path in pages:
    page = Page()
    page.feed(path.read_text(encoding='utf-8'))
    expected_count = 1 if not preview and not page.noindex and page.editorial else 0
    assert len(page.snippets) == expected_count, f'{path}: incorrect snippet count'
    for in_head, attrs in page.snippets:
        assert in_head and attrs['src'] == expected, f'{path}: wrong location or client'
        assert 'async' in attrs and attrs.get('crossorigin') == 'anonymous', path
    inserted += len(page.snippets)
assert authorized in (root / 'ads.txt').read_text(encoding='utf-8').splitlines()
privacy = (root / 'privacidade/index.html').read_text(encoding='utf-8')
assert ('ConfiguraÃ§Ãµes de anÃºncios do Google' in privacy) != preview
print(f'AdSense: {len(pages)} HTML checked; {inserted} exact async head snippets; ads.txt and privacy match the build mode.')
