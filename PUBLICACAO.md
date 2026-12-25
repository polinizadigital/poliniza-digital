# Publicação na Hostinger — versão 25/12/2026

1. Baixe o novo ZIP identificado como portal-blog-landing, e faça backup dos arquivos atuais da hospedagem.
2. Abra Gerenciador de arquivos → public_html do domínio polinizadigital.com.br.
3. Envie e extraia o ZIP na raiz de public_html. Autorize a substituição dos arquivos do site. index.html, assets, _astro e api devem ficar diretamente em public_html.
4. Use PHP 8.3 ou superior disponível na conta. Não são necessários npm ou Node na hospedagem: as páginas já estão compiladas.
5. No painel Desempenho → CDN, clique Limpar cache. Abra o domínio sem parâmetros. A entrada agora mostra Poliniza Insights com a chamada de WhatsApp; o botão abre /processo-comercial/.
6. Confira no celular, abra um artigo, teste os links do WhatsApp e envie uma solicitação própria identificada como teste.
7. Siga FORMULARIO-HOSTINGER.md para verificar a fila privada e a chegada do aviso em comercial@agenciapoliniza.com.br. Somente depois dessa conferência considere o recebimento por email validado.

O arquivo ZIP contém apenas arquivos destinados a public_html, incluindo a API PHP. Ele não contém a fila de dados pessoais. Não envie fontes Astro, node_modules, arquivos .env ou dados privados para public_html.

## Próximas publicações

O editor está em https://app.pagescms.org → polinizadigital/poliniza-digital → main. Consulte PAINEL-EDITORIAL.md. Salvar no editor gera production no GitHub; para aparecer automaticamente no domínio, a Hostinger deve implantar essa branch. Nunca implantar main diretamente na pasta pública.

## Reversão

Se houver problema na publicação, restaure o backup dos arquivos públicos. Preserve a pasta privada .poliniza-site-data fora de public_html: ela pode conter solicitações recebidas após a atualização. Não restaure ou apague dados pessoais junto com os arquivos do layout.
