"""Publica somente dist na branch production; sem FTP, senhas ou force push."""
from pathlib import Path
import argparse
import os
import subprocess
import tempfile


def git(repo, *args, env=None, check=True, cwd=None):
    return subprocess.run(['git', '-C', str(cwd or repo), *args], env=env,
                          check=check, capture_output=True, text=True, encoding='utf-8')


def validate_dist(repo):
    dist = (repo / 'dist').resolve()
    if dist != repo.resolve() / 'dist' or not dist.is_dir():
        raise ValueError('A saÃ­da dist deve ser uma pasta real dentro do projeto.')
    for name in ['index.html', 'blog/index.html', 'privacidade/index.html', 'ads.txt', '.htaccess']:
        if not (dist / name).is_file():
            raise ValueError(f'Build incompleto: {name}')
    privacy = (dist / 'privacidade/index.html').read_text(encoding='utf-8')
    if 'complementados antes' in privacy or 'Dados necessÃ¡rios para publicaÃ§Ã£o' in privacy:
        raise ValueError('A privacidade ainda contÃ©m informaÃ§Ãµes pendentes. Sincronize a versÃ£o aprovada antes de publicar.')
    forbidden = {'.git', '.env', '.openai', 'node_modules', 'src', 'package.json', 'package-lock.json', '.poliniza-site-data'}
    for path in dist.rglob('*'):
        if path.is_symlink():
            raise ValueError(f'Link simbÃ³lico nÃ£o permitido na saÃ­da: {path.name}')
        if any(part in forbidden or part.startswith('.env.') for part in path.relative_to(dist).parts):
            raise ValueError(f'Arquivo de fonte ou estado local na saÃ­da: {path.name}')
    return dist


def publish(repo, push=False):
    repo = repo.resolve()
    dist = validate_dist(repo)
    if not push:
        print('Build pronto para publicaÃ§Ã£o; nenhuma branch remota alterada.')
        return
    if os.environ.get('GITHUB_REF', 'refs/heads/main') != 'refs/heads/main':
        raise ValueError('Somente a branch main pode gerar a produÃ§Ã£o.')
    source = git(repo, 'rev-parse', 'HEAD').stdout.strip()
    main = git(repo, 'ls-remote', '--exit-code', 'origin', 'refs/heads/main').stdout.split()[0]
    if main != source:
        print('Uma versÃ£o mais recente jÃ¡ chegou Ã  main; esta execuÃ§Ã£o nÃ£o publicarÃ¡ conteÃºdo antigo.')
        return
    remote = git(repo, 'ls-remote', '--exit-code', 'origin', 'refs/heads/production', check=False)
    if remote.returncode not in (0, 2):
        raise RuntimeError('NÃ£o foi possÃ­vel consultar a branch de produÃ§Ã£o.')
    parent = remote.stdout.split()[0] if remote.returncode == 0 else None
    if parent:
        git(repo, 'fetch', '--no-tags', 'origin', 'production')
    gitdir = git(repo, 'rev-parse', '--absolute-git-dir').stdout.strip()
    # Um Ã­ndice separado impede alterar o Ã­ndice das fontes ou copiar .git para dist.
    with tempfile.TemporaryDirectory(prefix='poliniza-index-') as scratch:
        assert Path(scratch).resolve().is_relative_to(Path(tempfile.gettempdir()).resolve())
        env = dict(os.environ, GIT_INDEX_FILE=str(Path(scratch) / 'index'),
                   GIT_DIR=gitdir, GIT_WORK_TREE=str(dist),
                   GIT_AUTHOR_NAME='Poliniza publisher', GIT_COMMITTER_NAME='Poliniza publisher',
                   GIT_AUTHOR_EMAIL='41898282+github-actions[bot]@users.noreply.github.com',
                   GIT_COMMITTER_EMAIL='41898282+github-actions[bot]@users.noreply.github.com')
        git(repo, 'read-tree', '--empty', env=env, cwd=dist)
        git(repo, 'add', '--force', '--all', '--', '.', env=env, cwd=dist)
        tree = git(repo, 'write-tree', env=env, cwd=dist).stdout.strip()
        if parent and git(repo, 'rev-parse', f'{parent}^{{tree}}').stdout.strip() == tree:
            print('ProduÃ§Ã£o jÃ¡ contÃ©m este build; nenhuma alteraÃ§Ã£o necessÃ¡ria.')
            return
        args = ['commit-tree', tree, '-m', f'Site gerado de {source}']
        if parent:
            args.extend(['-p', parent])
        commit = git(repo, *args, env=env, cwd=dist).stdout.strip()
        # Sem --force: qualquer mudanÃ§a concorrente exige gerar novamente.
        git(repo, 'push', 'origin', f'{commit}:refs/heads/production')
        print(f'Branch production atualizada: {commit}')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--push', action='store_true', help='Enviar o build conferido Ã  branch production.')
    args = parser.parse_args()
    publish(Path(__file__).resolve().parents[1], push=args.push)
