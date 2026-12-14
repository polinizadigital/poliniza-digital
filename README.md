# Poliniza Digital

Revisão atual: experiência fotográfica expressiva, animações e interações orientadas pelas skills Emil Kowalski. Veja `MOTION.md` para composição, implementação, acessibilidade e limites de verificação. Os artefatos antigos de impeccable são históricos.

Site em Astro com saída estática para Hostinger. Domínio principal publicado e confirmado pelo proprietário em 14/12/2026. A atualização desta data inclui três artigos revisados e dados da empresa nas páginas legais; requer envio do novo pacote à Hostinger. Ver PUBLICACAO.md.

## Decisões confirmadas em 29/11/2026

- Astro, saída estática e construção direta de versão navegável.
- Objetivo comercial: solicitar uma reunião, sem divulgar valores.
- Soluções descritas pelas dores do cliente; sem promessas vazias, resultados garantidos ou produto único.
- Código preparado para GitHub e hospedagem posterior pelo usuário na Hostinger.

## Estrutura

- `PRODUCT.md`: produto, público, restrições e fatos confirmados.
- `BRIEF.md`: escopo inicial e arquitetura proposta.
- `src/content/blog/`: três artigos originais revisados e preparados para publicação em 14/12/2026.
- `src/content.config.ts`: validação dos campos dos artigos.
- `src/pages/`: home, Método Poliniza, soluções, contato, blog, artigos, privacidade, termos, 404, sitemap e robots.
- `PUBLICACAO.md` e `MONETIZACAO.md`: hospedagem, rotina editorial e futuras integrações.
- `DESIGN.md` e `.impeccable/design.json`: identidade implementada.
- `IMAGENS.md`: origem das fotografias de abelhas, flores e sementes e do recorte visual de marca.
- `.impeccable/config.json`: processo visual escolhido pelo usuário (`code`).

## Desenvolvimento

Requer Node compatível com a versão de Astro instalada (validado com Node 24.18.0). Instale com `npm ci`. Execute `npm run dev` para a prévia com rascunhos, `npm run build` para gerar o site e `npm run preview` para conferir o build de produção. Local padrão: http://127.0.0.1:4321/.

## Fluxo editorial previsto

1. Criar um arquivo Markdown em `src/content/blog/`.
2. Preencher título, descrição, categoria, autoria, data, minutos de leitura e `draft: true`.
3. Escrever conteúdo próprio, revisar informações e links, e confirmar autoria e data de publicação.
4. Depois da revisão, alterar `draft` para `false` e gerar novo build.
5. Publicar a versão atualizada na hospedagem. A data no artigo, por si só, não dispara publicação nem altera arquivos no servidor.

Os três artigos iniciais foram revisados e marcados para publicação. Eles aparecem no blog e nos três destaques da home após gerar e enviar a nova versão. Para próximos textos, mantenha `draft: true` durante a revisão. O índice e as rotas finais excluem rascunhos e datas futuras em produção; `EDITORIAL_PREVIEW=true` permite revisão em um build separado, que não deve ser usado no domínio comercial.

## Hospedagem prevista

O projeto gera saída estática em `dist/`. Na Hostinger, subir o **conteúdo** dessa pasta no diretório público do domínio. Pacotes gerados por `python scripts/package.py`; procedimento em PUBLICACAO.md. Não alterar DNS ou remover o site atual antes de validar o pacote e ter backup da hospedagem existente.

Referência técnica oficial: https://docs.astro.build/en/guides/deploy/hostinger/

## Integrações

O script AdSense com publisher real e ads.txt estão instalados. Em 14/12/2026, o proprietário confirmou a propriedade, solicitou a revisão e mostrou o perfil de pagamentos completo e as configurações de anúncios prontas. Aprovação e veiculação ainda não foram confirmadas. Consentimento de publicidade ainda não foi implementado. Não há promessa de receita.

## Painel editorial

`.pages.yml` configura os artigos no Pages CMS, com editor visual, rascunhos e uploads de capa. A leitura estimada é automática. O proprietário já acessou o editor e os três artigos. O fluxo `.github/workflows/hostinger.yml` gera e confere o site e envia os arquivos compilados para `production`; a variável `HOSTINGER_AUTO_PUBLISH=false` pausa esse envio. As páginas legais foram sincronizadas após autorização. A conexão Hostinger/branch production ainda precisa ser concluída e testada pelo proprietário: gerar a branch não implanta o site na hospedagem. Siga PAINEL-EDITORIAL.md; nunca conecte a branch main diretamente a public_html.

O formulário valida os dados e prepara uma solicitação para o WhatsApp público. O usuário revisa e envia a mensagem; a reunião ainda depende de combinação de horário. Não existe backend de envio, reserva automática ou conexão com o CRM nesta versão. Nenhum segredo deve ir para o frontend ou o GitHub.

## Arquivos de design

Preservar os documentos do produto e o código de design existente. Por preferência explícita do proprietário, usar as skills de Emil Kowalski para alterações de interface; não usar Impeccable. Manter caches, estudos locais e capturas fora do repositório.
