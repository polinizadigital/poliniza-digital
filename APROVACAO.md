# Prévia navegável para aprovação

Esta publicação usa Sites com acesso privado do proprietário, separado do domínio comercial e da hospedagem Hostinger. A identidade de hospedagem está em `.openai/hosting.json`; nunca criar outro projeto para atualizar esta mesma prévia.

Origem configurada: https://poliniza-digital-aprovacao.polinizadigital.chatgpt.site

## Diferenças da prévia

- Build com `EDITORIAL_PREVIEW=true`: inclui os três artigos ainda em revisão e seus rótulos de rascunho.
- Build com `SITE_URL` igual à origem da prévia: canonical e metadados usam o endereço correto.
- `noindex, nofollow` e `robots.txt` com `Disallow: /` durante a revisão. Isso complementa o controle de acesso, sem substituí-lo.
- Formulário prepara uma solicitação no WhatsApp; não envia dados nem confirma horário automaticamente.
- Anúncios e rastreadores continuam desativados.

O build padrão, sem essas variáveis, mantém o domínio polinizadigital.com.br e exclui rascunhos, para a futura publicação Hostinger. Arquivos Hostinger não devem ser gerados a partir do build de revisão.

Alterar o GitHub não atualiza esta hospedagem automaticamente: cada revisão precisa ser construída e publicada no mesmo projeto Sites. O repositório continua como fonte do código para revisão e futura hospedagem.
