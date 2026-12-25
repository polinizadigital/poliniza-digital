import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cms = parse(fs.readFileSync(path.join(root, '.pages.yml'), 'utf8'));
const workflow = parse(fs.readFileSync(path.join(root, '.github/workflows/hostinger.yml'), 'utf8'));
assert.equal(cms.content[0].path, 'src/content/blog');
assert.equal(cms.content[0].fields.find(field => field.name === 'draft').default, true);
assert.equal(cms.media[0].input, 'public/uploads');
assert.equal(cms.settings.content.merge, true);
assert.deepEqual(workflow.on.push.branches, ['main']);
assert.ok(workflow.jobs.gerar.steps.find(step => step.run?.includes('publish-static.py')).if.includes('HOSTINGER_AUTO_PUBLISH'));

const fixtures = ['00-editorial-qa', 'zz-draft-qa', 'zz-future-qa'];
const files = fixtures.map(slug => path.join(root, `src/content/blog/${slug}.md`));
const image = path.join(root, 'public/uploads/editorial-qa.webp');
for (const file of [...files, image]) assert.ok(!fs.existsSync(file), `Fixture jÃ¡ existe: ${file}`);

function build() {
  const result = spawnSync(process.execPath, ['node_modules/astro/bin/astro.mjs', 'build'], {
    cwd: root, stdio: 'inherit', env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1', EDITORIAL_PREVIEW: 'false', SITE_URL: 'https://polinizadigital.com.br' },
  });
  assert.equal(result.status, 0, 'Build falhou');
}

try {
  fs.copyFileSync(path.join(root, 'public/assets/nature/flowers.webp'), image);
  for (const [i, file] of files.entries()) {
    const metadata = { title: `Artigo de teste editorial ${i}`, description: 'ConteÃºdo temporÃ¡rio usado somente para conferir a publicaÃ§Ã£o pelo painel.', category: 'EstratÃ©gia', author: 'Equipe Poliniza', date: i === 2 ? '2100-01-01' : new Date().toISOString().slice(0, 10), draft: i === 1 };
    if (i === 0) Object.assign(metadata, { cover: '/uploads/editorial-qa.webp', coverAlt: 'Flores brancas em um ramo' });
    const frontmatter = Object.entries(metadata).map(([key, value]) => `${key}: ${JSON.stringify(value)}`).join('\n');
    fs.writeFileSync(file, `---\n${frontmatter}\n---\n\n## Exemplo para revisÃ£o\n\nEste artigo temporÃ¡rio confere os campos do editor e a imagem de capa.\n`, 'utf8');
  }
  build();
  const read = name => fs.readFileSync(path.join(root, 'dist', name), 'utf8');
  assert.ok(read('index.html').includes('/blog/00-editorial-qa/'));
  assert.ok(read('blog/index.html').includes('url=/')); // O ?ndice antigo redireciona para o portal.
  assert.ok(read('index.html').includes('/uploads/editorial-qa.webp'));
  const article = read('blog/00-editorial-qa/index.html');
  assert.ok(article.includes('Flores brancas em um ramo') && article.includes('article-cover'));
  assert.ok(article.includes('1 min de leitura'));
  for (const slug of fixtures.slice(1)) {
    assert.ok(!fs.existsSync(path.join(root, 'dist/blog', slug, 'index.html')));
    assert.ok(!read('sitemap.xml').includes(slug));
    assert.ok(!read('index.html').includes(`/blog/${slug}/`));
  }
  console.log('PASS: YAML, rascunho por padrÃ£o, artigo sem tempo manual, capa e home atualizadas; rascunho/data futura excluÃ­dos.');
} finally {
  for (const file of [...files, image]) if (fs.existsSync(file)) fs.unlinkSync(file);
  // Deixa a saÃ­da final sem qualquer artigo temporÃ¡rio.
  build();
}
