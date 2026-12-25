# PublicaÃ§Ã£o na Hostinger â€” versÃ£o 25/12/2026

1. Baixe o novo ZIP identificado como portal-blog-landing, e faÃ§a backup dos arquivos atuais da hospedagem.
2. Abra Gerenciador de arquivos â†’ public_html do domÃ­nio polinizadigital.com.br.
3. Envie e extraia o ZIP na raiz de public_html. Autorize a substituiÃ§Ã£o dos arquivos do site. index.html, assets, _astro e api devem ficar diretamente em public_html.
4. Use PHP 8.3 ou superior disponÃ­vel na conta. NÃ£o sÃ£o necessÃ¡rios npm ou Node na hospedagem: as pÃ¡ginas jÃ¡ estÃ£o compiladas.
5. No painel Desempenho â†’ CDN, clique Limpar cache. Abra o domÃ­nio sem parÃ¢metros. A entrada agora mostra Poliniza Insights com a chamada de WhatsApp; o botÃ£o abre /processo-comercial/.
6. Confira no celular, abra um artigo, teste os links do WhatsApp e envie uma solicitaÃ§Ã£o prÃ³pria identificada como teste.
7. Siga FORMULARIO-HOSTINGER.md para verificar a fila privada e a chegada do aviso em comercial@agenciapoliniza.com.br. Somente depois dessa conferÃªncia considere o recebimento por email validado.

O arquivo ZIP contÃ©m apenas arquivos destinados a public_html, incluindo a API PHP. Ele nÃ£o contÃ©m a fila de dados pessoais. NÃ£o envie fontes Astro, node_modules, arquivos .env ou dados privados para public_html.

## PrÃ³ximas publicaÃ§Ãµes

O editor estÃ¡ em https://app.pagescms.org â†’ polinizadigital/poliniza-digital â†’ main. Consulte PAINEL-EDITORIAL.md. Salvar no editor gera production no GitHub; para aparecer automaticamente no domÃ­nio, a Hostinger deve implantar essa branch. Nunca implantar main diretamente na pasta pÃºblica.

## ReversÃ£o

Se houver problema na publicaÃ§Ã£o, restaure o backup dos arquivos pÃºblicos. Preserve a pasta privada .poliniza-site-data fora de public_html: ela pode conter solicitaÃ§Ãµes recebidas apÃ³s a atualizaÃ§Ã£o. NÃ£o restaure ou apague dados pessoais junto com os arquivos do layout.
