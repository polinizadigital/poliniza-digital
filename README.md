# Poliniza — blog e Processo Comercial

Reformulação de 26/12/2026: interface comercial com base branca, carvão e âmbar. Blog como entrada, pronto para mídias do proprietário. Sem flores ou fotografias de abelhas na apresentação; logo original preservada. Direção de interação orientada pelas skills Emil Kowalski.

## Rotas

- `/`: blog, busca e filtros; feed vazio até o proprietário publicar.
- `/admin/`: entrada no Pages CMS, com autenticação GitHub externa e projeto poliniza-digital/main.
- `/blog/slug/`: publicação com texto, fotos, carrossel e vídeo opcionais. A primeira arte do carrossel vira capa do cartão quando não há capa separada.
- `/processo-comercial/`: produto, problema, explicação, aplicações confirmadas, entregas, método, FAQ e contato.
- `/processo-comercial/#demonstracao`: simulação interativa WhatsApp → atendimento → CRM, com dados fictícios e sem conexão ao CRM.
- `/processo-comercial/#simulador`: cálculo de cenário por contatos, conversão e ticket. Não é previsão, lucro ou ROI.
- `/contato/`, `/privacidade/`, `/termos/`: atendimento e informações legais.

Os cinco textos anteriores foram preservados como rascunhos, conforme a decisão de não preencher o blog nesta entrega. Datas futuras e rascunhos são excluídos em produção. O carregador AdSense será incluído em artigos editoriais publicados; publisher e ads.txt mantidos. Não há garantia de aprovação.

## Operação

Leia PAINEL-EDITORIAL.md para publicar e PUBLICACAO.md para instalar. Salvar no editor gera production no GitHub; a Hostinger precisa implantar essa branch para a atualização ser automática. A autenticação real é fornecida pelo Pages CMS/GitHub, sem senha armazenada no site.

Formulário separado da VPS do CRM: PHP recebe e grava fora de public_html, com tentativa de email para comercial@agenciapoliniza.com.br. Consulte FORMULARIO-HOSTINGER.md. Entrega real do email e permissões da hospedagem precisam de teste após instalar. Nenhuma integração CRM ativa é alegada.

## Desenvolvimento

Node 24, npm ci e npm run build. Saída dist. Validar com python scripts/check-static.py e python scripts/check-adsense.py. PHP é necessário para executar a API; o servidor Astro é apenas a prévia das páginas. Não versionar dados de contatos, senhas ou arquivos .env.
