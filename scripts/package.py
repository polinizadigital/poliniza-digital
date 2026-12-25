"""Empacota a saÃ­da jÃ¡ construÃ­da e as fontes, sem dependÃªncias ou estado local."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parents[1]
out = root.parents[1] / 'output' / 'poliniza-digital'
out.mkdir(parents=True, exist_ok=True)
assert (root / 'dist/index.html').exists(), 'Execute npm run build antes de empacotar.'

with ZipFile(out / 'poliniza-hostinger.zip', 'w', ZIP_DEFLATED) as archive:
    for path in sorted((root / 'dist').rglob('*')):
        if path.is_file():
            archive.write(path, path.relative_to(root / 'dist'))

skip = {'node_modules', 'dist', '.astro', '.git', '.playwright-cli', 'output', '__pycache__', 'assets', '.poliniza-site-data'}
runtime = {'questions', 'mocks', 'review'}
with ZipFile(out / 'poliniza-github.zip', 'w', ZIP_DEFLATED) as archive:
    for path in sorted(root.rglob('*')):
        rel = path.relative_to(root)
        if not path.is_file() or rel.parts[0] in skip:
            continue
        if rel.parts[0] == '.impeccable' and (len(rel.parts) < 2 or rel.parts[1] in runtime | {'reference'} or rel.name in {'prepare-directions.py', 'sketches.py', 'directions.json', 'current-site.html', 'config.local.json', 'prepare-images.mjs', 'nature-prompts.json', 'original-method.html', 'original-method.txt', 'direction.md'}):
            continue
        if rel.name.startswith('.env') and rel.name != '.env.example':
            continue
        archive.write(path, Path('poliniza-digital') / rel)
print(out / 'poliniza-hostinger.zip')
print(out / 'poliniza-github.zip')
