# GitHub e Hostinger

Repositório: https://github.com/polinizadigital/poliniza-digital. Domínio publicado na Hostinger e confirmado pelo proprietário em 14/12/2026. O GitHub não atualiza a hospedagem automaticamente. O pacote `poliniza-hostinger-blog-2026-12-14.zip` inclui os três artigos revisados e as páginas legais atualizadas; seu envio à Hostinger é necessário para essas mudanças aparecerem no domínio.

## GitHub

O arquivo `output/poliniza-digital/poliniza-github.zip`, na raiz do workspace Codex, contém a pasta fonte `poliniza-digital`. Descompacte e envie o **conteúdo dessa pasta** para o repositório escolhido. Não enviar `node_modules`, arquivos `.env` reais ou capturas locais.

Preservar os documentos de produto/design. Caches e arquivos locais de ferramentas não são necessários na hospedagem ou no repositório.

## Preparar o build

Use Node.js compatível com o `engines` da versão instalada do Astro (desenvolvimento validado com Node 24.18.0). A versão de Astro está fixada no package.json e no lockfile.

```powershell
npm ci
$env:ASTRO_TELEMETRY_DISABLED='1'
npm run build
npm run preview
```

O preview padrão usa `http://127.0.0.1:4321/`. Feche outro servidor que esteja usando essa porta antes de executar.

Para desenvolvimento com os rascunhos editoriais visíveis:

```powershell
npm run dev
```

Não publique uma versão gerada com `EDITORIAL_PREVIEW=true`: ela serve apenas para revisão e impede indexação. Os três artigos iniciais foram revisados e agora aparecem no build comercial; novos rascunhos continuam excluídos.

## Upload na Hostinger

1. No escritório, acesse a conta correta e selecione o domínio de destino.
2. Confira se o plano oferece hospedagem de arquivos próprios. O procedimento abaixo é para hospedagem de sites, não para edição dentro do construtor visual atual.
3. Guarde backup dos arquivos e configurações do site que estiver no destino.
4. No Gerenciador de Arquivos, abra o diretório público do domínio (normalmente `public_html`, a confirmar no painel).
5. Envie e extraia `poliniza-hostinger.zip` diretamente nesse diretório. `index.html` precisa ficar na raiz pública, e não dentro de uma pasta `dist`.
6. Confira a presença do arquivo oculto `.htaccess`, das pastas `_astro`, `assets`, `blog`, `contato` e `solucoes`.
7. Valide a URL de teste ou o domínio antes de fazer qualquer troca de DNS. Se estiver migrando do construtor, o painel pode exigir alterar a associação do domínio para a hospedagem de arquivos.
8. Confirme HTTPS, home, soluções, formulário, privacidade, páginas não encontradas e arquivos sitemap/robots. As regras `.htaccess` e os redirecionamentos antigos precisam de verificação no servidor real; o preview Astro não os executa.
9. Após substituir os arquivos, abra Desempenho → CDN → Limpar cache no hPanel. Em 14/12/2026, uma cópia antiga na CDN impediu a atualização da página principal até essa limpeza.

O site é estático; não precisa de um processo Node ativo na Hostinger para servir os arquivos gerados. A publicação de novos artigos exige novo build/upload ou uma automação que ainda não foi configurada.

A configuração do painel e do fluxo de geração está preparada em `.pages.yml` e `.github/workflows/hostinger.yml`. A ativação das conexões e da variável de publicação ainda precisa ser concluída. O guia PAINEL-EDITORIAL.md descreve a conexão da branch **production**, contendo apenas o site compilado, à integração Git da Hostinger.

Referência oficial: https://docs.astro.build/en/guides/deploy/hostinger/

## Antes da publicação definitiva

- Revisar textos, marca, nome editorial e telefone/email públicos.
- Conferir a identificação e os procedimentos informados pelo proprietário, já incluídos na privacidade e nos termos.
- Enviar o pacote atualizado e verificar os três artigos no blog e na home.
- Validar o fluxo real de solicitação de reunião: o formulário prepara a mensagem; a pessoa precisa enviá-la no WhatsApp e combinar o horário.
- Configurar anúncios e medição somente em etapa própria; ver MONETIZACAO.md.

## Gerar os pacotes novamente

Depois de um build de produção concluído:

```powershell
python scripts/package.py
```

O pacote Hostinger inclui apenas o conteúdo de `dist/`. O pacote GitHub inclui as fontes e documentação, sem dependências, segredos ou estados locais de navegador.
