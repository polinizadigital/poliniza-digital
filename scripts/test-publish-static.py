"""Integração do publicador com repositórios Git temporários, sem hospedagem real."""
from pathlib import Path
import importlib.util
import os
import tempfile

spec = importlib.util.spec_from_file_location('publisher', Path(__file__).with_name('publish-static.py'))
publisher = importlib.util.module_from_spec(spec)
spec.loader.exec_module(publisher)
output = Path(__file__).resolve().parents[3] / 'output' / 'poliniza-digital'
output.mkdir(parents=True, exist_ok=True)

with tempfile.TemporaryDirectory(prefix='publisher-test-', dir=output, ignore_cleanup_errors=True) as scratch:
    base = Path(scratch).resolve()
    assert base.is_relative_to(output.resolve())
    repo, remote = base / 'source', base / 'origin.git'
    repo.mkdir()
    publisher.git(repo, 'init', '--bare', str(remote))
    publisher.git(repo, 'init', '-b', 'main')
    publisher.git(repo, 'config', 'user.name', 'Test')
    publisher.git(repo, 'config', 'user.email', 'test@example.invalid')
    (repo / 'README.md').write_text('Fonte que nao deve ir para hospedagem.', encoding='utf-8')
    publisher.git(repo, 'add', 'README.md')
    publisher.git(repo, 'commit', '-m', 'Source')
    publisher.git(repo, 'remote', 'add', 'origin', str(remote))
    publisher.git(repo, 'push', '-u', 'origin', 'main')
    source = publisher.git(repo, 'rev-parse', 'HEAD').stdout.strip()
    source_index = publisher.git(repo, 'write-tree').stdout.strip()
    dist = repo / 'dist'
    for name, content in {
        'index.html': '<title>Home</title>', 'blog/index.html': '<title>Blog</title>',
        'privacidade/index.html': '<title>Privacidade</title><p>Responsavel confirmado.</p>',
        'blog/antigo/index.html': '<title>Antigo</title>', 'ads.txt': 'google.com',
        '.htaccess': 'Options -Indexes', '_astro/app.css': 'body{margin:0}',
    }.items():
        path = dist / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(content, encoding='utf-8')
    publisher.publish(repo)
    assert publisher.git(repo, 'ls-remote', '--exit-code', 'origin', 'production', check=False).returncode == 2
    publisher.publish(repo, push=True)
    first = publisher.git(repo, 'ls-remote', 'origin', 'production').stdout.split()[0]
    listing = publisher.git(repo, 'ls-tree', '-r', '--name-only', first).stdout.splitlines()
    assert 'index.html' in listing and 'README.md' not in listing and 'dist/index.html' not in listing
    assert publisher.git(repo, 'write-tree').stdout.strip() == source_index
    assert publisher.git(repo, 'ls-remote', 'origin', 'main').stdout.split()[0] == source
    publisher.publish(repo, push=True)
    assert publisher.git(repo, 'ls-remote', 'origin', 'production').stdout.split()[0] == first
    (dist / 'blog/antigo/index.html').unlink()
    (dist / 'index.html').write_text('<title>Nova home</title>', encoding='utf-8')
    publisher.publish(repo, push=True)
    second = publisher.git(repo, 'ls-remote', 'origin', 'production').stdout.split()[0]
    assert second != first
    assert publisher.git(repo, 'rev-parse', f'{second}^').stdout.strip() == first
    assert 'blog/antigo/index.html' not in publisher.git(repo, 'ls-tree', '-r', '--name-only', second).stdout
    (dist / 'privacidade/index.html').write_text('Dados necessários para publicação', encoding='utf-8')
    try:
        publisher.publish(repo, push=True)
        raise AssertionError('Privacidade incompleta deveria impedir publicação.')
    except ValueError:
        pass
    assert publisher.git(repo, 'ls-remote', 'origin', 'production').stdout.split()[0] == second
    print('PASS: simulacao, branch isolada, indice preservado, repeticao sem commit, remocao de artigo e bloqueio legal.')
