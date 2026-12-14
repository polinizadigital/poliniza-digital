# Conteúdo semanal e monetização

O nome editorial usado na primeira versão é **Poliniza Insights** e a URL é `/blog/`. É um subdiretório no mesmo domínio. Não requer DNS próprio.

## O que está pronto

- Coleção de artigos Markdown com validação dos campos, categorias, sumário e artigos relacionados.
- Busca local e filtro por tema. Conteúdo renderizado em HTML, sem exigir JavaScript para ler.
- Separação entre rascunho e publicação. Rascunhos visíveis em desenvolvimento; ausentes do pacote padrão de produção e do sitemap.
- Três propostas editoriais originais para revisão, sem publicação automática.
- Sitemap, URLs canônicas, descrições e imagem de compartilhamento.

## Rotina sugerida: um artigo por semana

1. Escolher uma dúvida real que a equipe recebe.
2. Criar um artigo em `src/content/blog/` com `draft: true`.
3. Revisar utilidade, informações, autoria, títulos e links. Não inventar resultados, depoimentos ou experiências pessoais.
4. Preencher a data real de publicação e o tempo de leitura conferido. Alterar `draft` para `false`.
5. Rodar `npm run build`, conferir o artigo na versão gerada e subir o conteúdo atualizado de `dist/`.
6. Distribuir o link em canais próprios e observar qualidade da leitura e contatos gerados.

Uma data futura não instala um agendador. O conteúdo só muda no servidor depois de novo build e upload. Automação via GitHub Actions/Hostinger ou CMS é uma etapa separada, dependente do repositório e da hospedagem reais.

## AdSense: código fornecido pelo proprietário

O proprietário forneceu o identificador `ca-pub-2670656710621766` em 29/11/2026. O layout compartilhado inclui o script assíncrono do AdSense no `<head>` das páginas comerciais indexáveis, uma única vez por página, no build de produção para `polinizadigital.com.br` ou `www.polinizadigital.com.br`. Desenvolvimento, páginas não indexáveis e a prévia editorial não carregam esse script.

O arquivo `public/ads.txt` usa o mesmo publisher e o formato oficial do Google. A política de privacidade acompanha a presença ou ausência do AdSense na versão gerada. Não foram criados blocos de anúncios nem alteradas as configurações da conta Google; o código permite o funcionamento de Auto ads conforme a configuração e a aprovação reais.

O código e ads.txt estão preparados para a publicação definitiva na Hostinger. A prévia privada em `chatgpt.site` não comprova a verificação do domínio comercial pelo Google. Incluir o snippet não confirma aprovação, exibição de anúncios ou receita.

Antes da ativação:

- Publicar conteúdo original, útil e revisado. Não existe nesta entrega promessa de aprovação ou quantidade mínima universal de artigos.
- Completar identificação da empresa, política de privacidade e procedimentos operacionais.
- Solicitar a análise do site na conta real do AdSense.
- Usar somente o identificador, os scripts e as informações de ads.txt fornecidos pela conta.
- Implementar privacidade/consentimento e eventual CMP apropriados às regiões e integrações utilizadas, conforme os requisitos aplicáveis do Google.
- Introduzir anúncios nos artigos e no índice editorial com identificação clara e distância dos controles. Manter as páginas comerciais focadas na reunião.
- Testar estabilidade visual, desempenho e experiência em celular após incluir os scripts.

Direcionar tráfego para o blog não assegura receita superior ao custo de aquisição. Avaliar esse resultado com dados reais antes de escalar investimento. Não incentivar cliques em anúncios nem utilizar fontes artificiais de audiência.

Referências oficiais consultadas em 29/11/2026:

- https://support.google.com/adsense/answer/9724?hl=pt-BR
- https://support.google.com/adsense/answer/16737

## Pauta inicial a continuar

Além dos três artigos iniciais revisados em 14/12/2026: indicadores para a reunião de marketing/vendas; revisão de landing pages; dúvidas de clientes como pauta; registro da origem dos contatos; preparação do funil antes de ampliar mídia. São sugestões, sem agendamento ativo. O proprietário confirmou a verificação de propriedade no AdSense; isso não confirma aprovação para anúncios. O novo pacote de conteúdo e privacidade ainda precisa ser enviado à Hostinger.
