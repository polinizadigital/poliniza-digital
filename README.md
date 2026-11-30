# Poliniza Digital

Revisão atual: experiência fotográfica expressiva, animações e interações orientadas pelas skills Emil Kowalski. Veja `MOTION.md` para composição, implementação, acessibilidade e limites de verificação. Os artefatos antigos de impeccable são históricos.

Reconstrução do site público em Astro, com saída estática para Hostinger. Páginas implementadas e prévia local disponível. Publicação remota, dados jurídicos e aprovação editorial ainda dependem do usuário; ver PUBLICACAO.md.

## Decisões confirmadas em 29/11/2026

- Astro, saída estática e construção direta de versão navegável.
- Objetivo comercial: solicitar uma reunião, sem divulgar valores.
- Soluções descritas pelas dores do cliente; sem promessas vazias, resultados garantidos ou produto único.
- Código preparado para GitHub e hospedagem posterior pelo usuário na Hostinger.

## Estrutura

- `PRODUCT.md`: produto, público, restrições e fatos confirmados.
- `BRIEF.md`: escopo inicial e arquitetura proposta.
- `src/content/blog/`: três textos originais em rascunho, para revisão editorial.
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

Os três textos iniciais são propostas editoriais. Suas datas são de elaboração, não declarações de publicação no domínio atual. Não publicar sem revisão. O índice e as rotas finais excluem rascunhos em produção; `EDITORIAL_PREVIEW=true` permite revisão em um build separado, sem publicar esse build.

## Hospedagem prevista

O projeto gera saída estática em `dist/`. Na Hostinger, subir o **conteúdo** dessa pasta no diretório público do domínio. Pacotes gerados por `python scripts/package.py`; procedimento em PUBLICACAO.md. Não alterar DNS ou remover o site atual antes de validar o pacote e ter backup da hospedagem existente.

Referência técnica oficial: https://docs.astro.build/en/guides/deploy/hostinger/

## Integrações

AdSense e rastreadores não estão ativados. A integração de anúncios depende de configuração real e aprovação. Não existem IDs fictícios ou promessa de receita.

O formulário valida os dados e prepara uma solicitação para o WhatsApp público. O usuário revisa e envia a mensagem; a reunião ainda depende de combinação de horário. Não existe backend de envio, reserva automática ou conexão com o CRM nesta versão. Nenhum segredo deve ir para o frontend ou o GitHub.

## Arquivos de design

Versionar `PRODUCT.md`, o futuro `DESIGN.md`, `.impeccable/config.json`, `.impeccable/design.json` e os briefs em `.impeccable/surfaces/`. Manter perguntas, estudos visuais e capturas fora do repositório. Não ignorar `.impeccable/` inteira.
