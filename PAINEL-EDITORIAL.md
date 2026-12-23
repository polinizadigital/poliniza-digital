# Atualizar o Poliniza Insights

O editor escolhido é o Pages CMS: https://app.pagescms.org . O plano gratuito inclui edição de textos e imagens. O login é feito com GitHub; não existe senha administrativa exposta no site.

## Ativação inicial

1. Entrar no Pages CMS com a conta GitHub `polinizadigital`.
2. Instalar a integração somente no repositório `poliniza-digital` e abrir a branch **main**.
3. Abrir **Artigos do blog**. Os três textos atuais devem aparecer. A configuração está em `.pages.yml`.
4. As páginas legais do repositório foram sincronizadas após autorização específica do proprietário em 14/12/2026. O publicador bloqueia uma política que ainda contenha campos pendentes.
5. O fluxo gera a branch production automaticamente após as verificações. Para pausar esse envio, criar a variável de repositório `HOSTINGER_AUTO_PUBLISH` com valor `false`, em Settings → Secrets and variables → Actions → Variables. É uma configuração pública, não uma senha. A branch production não atualiza a Hostinger até que a conexão do passo 7 seja concluída.
6. Abrir Actions → Preparar site para Hostinger → Run workflow, na branch main. Aguardar a conclusão. O fluxo gera e confere o site e atualiza **production**, que contém somente os arquivos compilados.
7. Fazer backup do site atual na Hostinger. No painel do domínio, abrir Avançado → Git e conectar a conta GitHub. Selecionar `polinizadigital/poliniza-digital`, branch **production**, raiz do repositório como origem. O destino deve ser o diretório público do domínio. Conferir as opções e eventual aviso de substituição antes de confirmar.
8. Nunca conectar a branch main diretamente à pasta pública: ela contém fontes Astro, não o site compilado. Se o painel exigir que o destino esteja vazio, preservar um backup fora de public_html e concluir com orientação; não apagar arquivos sem esse backup.
9. Ativar a implantação automática da Hostinger para a branch production. Após a primeira implantação, limpar o cache em Desempenho → CDN → Limpar cache e conferir home, blog, artigos, privacidade e contato.

Essas conexões ainda precisam ser concluídas pelo proprietário. Instalar a configuração no GitHub não prova que o editor ou a publicação automática já estejam ativos. Verificar um artigo de teste do editor até o domínio antes de considerar a integração concluída.

## Publicar um artigo

1. No Pages CMS, abrir Artigos do blog → Novo artigo.
2. Preencher título, resumo, tema, autoria e data. O tempo de leitura é calculado pelo site.
3. Escrever no editor visual. Usar títulos de seção, listas e links quando ajudarem a leitura.
4. Se desejar, enviar uma capa horizontal JPG, PNG, WebP, AVIF ou GIF de até 2 MB. Escrever uma descrição da imagem. Sem capa, o site usa a fotografia botânica do tema.
5. Salvar com **Manter como rascunho** ativado durante a revisão. O arquivo fica no GitHub, mas não aparece no site público. Rascunho aqui não é confidencial: o repositório é público.
6. Para publicar, usar hoje ou uma data passada, desativar Manter como rascunho e salvar. Com as conexões acima ativas, aguardar o fluxo verde no GitHub e a implantação na Hostinger.
7. Conferir o artigo no blog e os três mais recentes na home. Se necessário, limpar o cache da CDN. Não é necessário reenviar ZIP.

Datas futuras não são um agendador. O artigo só entra em uma geração do site feita na data ou depois dela. O botão Regerar site permite pedir nova geração manualmente. Não há publicação semanal de textos sem que alguém os escreva, revise e salve.

Editar o título de um artigo existente preserva sua URL: renomear arquivos pelo painel está desativado. Excluir um artigo remove sua página no próximo build; links externos antigos podem passar a retornar 404.

## Transformar carrossel em artigo

1. Abrir **Novo artigo** e preencher título, resumo, categoria e data.
2. Escrever um texto que desenvolva o tema: contexto, explicação, exemplo e orientação prática. Não basta repetir o texto das artes.
3. Em **Imagens do carrossel**, adicionar as páginas em ordem. Cada imagem precisa do campo **Texto e descrição da página**, incluindo a mensagem escrita na arte para quem usa leitor de tela.
4. Opcionalmente, preencher **Link da publicação no Instagram** com o endereço limpo da publicação.
5. Escolher uma capa separada se desejar. Revisar o texto e as imagens, desativar rascunho e salvar.
6. O site apresenta as imagens em uma galeria horizontal, navegável por toque, teclado e botões. Não há rotação automática nem dependência de login no Instagram.
7. Os três artigos públicos mais recentes entram na home após o build e a implantação. Alterar o título preserva o endereço do artigo; não é necessário editar a home.

O campo de carrossel usa uma lista de objetos conforme a documentação oficial: https://pagescms.org/docs/configuration/fields/object/ . As imagens devem ser enviadas à biblioteca; informar apenas o link do Instagram não importa o conteúdo automaticamente.

## Quando algo falhar na publicação

- Falha no GitHub Actions: o build não é publicado. Corrigir o campo apontado no log e salvar novamente. O site no ar continua na última versão implantada.
- GitHub verde, Hostinger desatualizada: conferir a implantação da branch production no painel e limpar o cache da CDN.
- Arquivo de imagem ausente: reenviar a imagem pelo painel e selecionar o caminho correto.
- Definir a variável HOSTINGER_AUTO_PUBLISH como false pausa o envio para production. Também é possível pausar a implantação automática na Hostinger.

## Referências

- https://pagescms.org/docs/quick-start/
- https://pagescms.org/docs/configuration/
- https://www.hostinger.com/support/1583302-how-to-deploy-a-git-repository-in-hostinger/
