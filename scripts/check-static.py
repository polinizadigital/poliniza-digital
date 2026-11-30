"""Verifica rotas, recursos e fragmentos locais na saída estática de produção."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import xml.etree.ElementTree as ET
import re

root = Path(__file__).resolve().parents[1] / 'dist'
class Page(HTMLParser):
    def __init__(self, text):
        super().__init__(); self.links=[]; self.ids=set(); self.title=False; self.feed(text)
    def handle_starttag(self, tag, attrs):
        attrs=dict(attrs)
        if 'id' in attrs: self.ids.add(attrs['id'])
        if tag=='title': self.title=True
        for attribute in ['href','src']:
            if attribute in attrs: self.links.append(attrs[attribute])

pages={path: Page(path.read_text(encoding='utf-8')) for path in root.rglob('*.html')}
failures=[]; checked=0
for path, page in pages.items():
    if not page.title: failures.append(f'{path}: title ausente')
    for link in page.links:
        parsed=urlsplit(link)
        if parsed.scheme or parsed.netloc: continue
        if parsed.path.startswith('/'):
            target=root/unquote(parsed.path.lstrip('/'))
        elif parsed.path:
            target=path.parent/unquote(parsed.path)
        else:
            target=path
        if target.is_dir(): target=target/'index.html'
        checked+=1
        if not target.exists(): failures.append(f'{path.relative_to(root)} -> {link}: destino ausente'); continue
        if parsed.fragment and target in pages and unquote(parsed.fragment) not in pages[target].ids:
            failures.append(f'{path.relative_to(root)} -> {link}: fragmento ausente')
assert not failures, '\n'.join(failures)
for source in (root.parent/'src/content/blog').glob('*.md'):
    metadata = source.read_text(encoding='utf-8').split('---', 2)[1]
    if re.search(r'^draft:\s*true\s*$', metadata, re.MULTILINE):
        assert not (root/'blog'/source.stem/'index.html').exists(), f'Rascunho presente em produção: {source.stem}'
ET.fromstring((root/'sitemap.xml').read_text(encoding='utf-8'))
assert (root/'social.png').exists()
assert (root/'.htaccess').exists()
print(f'{len(pages)} páginas; {checked} links/recursos locais verificados; sitemap XML válido; rascunhos excluídos.')
