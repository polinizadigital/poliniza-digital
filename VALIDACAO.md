# Validação — 29/11/2026

## Revisão de imagens e Método Poliniza

- Substituídos os diagramas de traços abstratos e as três capas vetoriais por fotografias ilustrativas de abelha/flores/sementes. Recorte da marca anterior preservado como máscara CSS da nova foto. Quatro imagens geradas e otimizadas localmente; origem/prompts de todos os sete rasters de publicação conferidos, sem pendências.
- Página `/metodo/` criada, ligada à navegação e ao sitemap; removido o redirecionamento dessa rota para a home. Texto reorganiza quatro etapas e preserva cinco frentes do site original, consultado diretamente em UTF-8. Sem reproduzir os números comerciais não comprovados.
- 49 verificações de navegador passaram, incluindo método, fotografia carregada, seleção de áreas em texto e ausência de overflow nas seis páginas testadas em 320/390/768/1440 pixels.
- Primeiro viewport da home: título e CTA integralmente visíveis em 390×844 e 1440×900. Capturas de home e método abertas e inspecionadas em desktop/mobile. Método usa imagem sem cortar as abelhas.
- Aplicação das orientações Emil: resposta do seletor em 220ms, animação anterior cancelada antes de nova resposta, sem movimento em ativação por teclado ou preferência por movimento reduzido. Hover de foto somente em apontador adequado, 220ms.
- Build revisado: oito páginas HTML e 167 referências locais válidas; rascunhos continuam excluídos do pacote de produção. Revisão visual independente desta rodada: `ship`, sem correções materiais. Escopo: fotografias, abertura, seletor em texto, capas e método nas quatro capturas desktop/mobile. Relatório em `.impeccable/review/botanical/finish-review.md`.

## Reformulação expressiva — 29/11/2026

- Somente skills Emil Kowalski nesta revisão, conforme instrução atual do usuário. Detalhes em MOTION.md.
- Home com fotografia ampla, título coordenado, aproximação e pólen controláveis; imagens contextuais, método com estado de leitura, contato fotográfico e páginas internas com nova composição.
- 55 verificações de regressão passaram e 20 verificações específicas de movimento/composição passaram no Chromium local. Capturas de cinco páginas em desktop/celular inspecionadas; sem equivaler a teste físico de desempenho.
- Prévia precisou reiniciar após importação de arquivo recém-criado ficar retida em cache no servidor; servidor em 127.0.0.1:4321 restabelecido e verificações repetidas.

## Revisão anterior de soluções com fotografia e movimento — 29/11/2026

- Abertura com quatro cenas selecionáveis; fotografia, legenda, estado pressionado e âncora da frente mudam juntos. Cada frente ganhou fotografia botânica com legenda.
- Entrada do recorte em 700ms; troca de imagem em 250ms, cancelável por nova seleção. Teclado e movimento reduzido trocam a cena sem deslocamento. Fotos das frentes respondem à rolagem, com texto imóvel; não há animação contínua.
- 55 verificações Playwright aprovadas: incluem escolha das cenas, teclado, transformação por rolagem e alternativa com movimento reduzido, além dos fluxos anteriores e seis páginas em quatro larguras.
- Build de produção concluído: oito páginas, 176 referências locais válidas, sitemap XML e exclusão de rascunhos confirmados.
- Capturas desktop/mobile inspecionadas em `.impeccable/review/solutions-motion/`. Sequências normal e reduzida registram a troca de cena; não medem taxa de quadros em celular físico nem a entrada inicial ou a rolagem.
- Fotografias já existentes reutilizadas, com proveniência preservada. Sem publicação remota.
- Revisão independente identificou clareamento na sobreposição inicial; corrigido mantendo a foto anterior opaca sob a entrada da próxima. Recapturas normal/reduzida receberam `ship` para essa troca. Usado roteiro alternativo oficial `degraded/motion-reviewer.md`, pois a definição standalone do agente não estava disponível. Abertura e rolagem permanecem fora do escopo visual desse veredito. As 55 verificações e o build foram repetidos após a correção.

## Histórico da primeira implementação

## Verificado

- Astro 7.4.13 instalado com lockfile; auditoria npm da instalação sem vulnerabilidades reportadas.
- Build estático de produção concluído, sete páginas HTML e endpoints sitemap/robots.
- 43 verificações Playwright concluídas: seleção de dificuldades, conexões de áreas correspondentes e destino de solução; categorias, busca sem acento, resultado vazio e limpeza; artigo Markdown e sumário; FAQ; interesse na URL do contato; campos obrigatórios; mensagem WhatsApp codificada sem envio; invalidação ao editar; menu móvel, Escape e devolução de foco; movimento reduzido; alternativa sem JavaScript; ausência de exceções JavaScript.
- Home, soluções, contato, blog e artigo sem overflow horizontal em 320, 390, 768 e 1440 pixels.
- First-viewport em 390×844 e 1440×900: título e CTA visíveis, ação navegável. Capturas completas inspecionadas, sem barra de desenvolvimento.
- Verificação de saída após os ajustes: sete páginas, 142 referências locais válidas, sitemap XML válido, rascunhos ausentes de produção.
- Origem dos dois rasters de publicação registrada; verificação embed-prompt sem arquivos pendentes.
- DESIGN.md e .impeccable/design.json escritos por rotina independente de documentação do sistema implementado.

## Problema de ambiente resolvido

Depois de reiniciar por mudança de configuração, o servidor de desenvolvimento retornou o módulo CSS vazio. A prévia foi reiniciada completamente; o CSS voltou a carregar. As capturas e os testes foram repetidos com sucesso. O build de produção foi conferido separadamente.

## Limites

- Nenhuma publicação remota, GitHub, DNS ou conta Hostinger acessados.
- Não foi enviada mensagem real, nem testada reserva de reunião. O formulário prepara a mensagem e o usuário a envia pelo WhatsApp.
- AdSense/analytics não ativados; não há promessa de aprovação ou receita.
- Conteúdo inicial em rascunho, visível na prévia e excluído de produção até revisão.
- Identificação jurídica e procedimentos operacionais precisam ser completados antes da publicação definitiva.
- .htaccess/redirecionamentos e a entrega real pela Hostinger exigem teste depois do upload.
- Revisão visual independente solicitou conexões respondendo à seleção e retirada de rótulos acima dos títulos. Ajustes implementados e testes repetidos.

## Veredito da revisão

`ship` na confirmação dos dois ajustes: ambos resolvidos, sem regressões visíveis nas recapturas. Esse veredito cobre a lista de correções avaliada; não representa uma nova auditoria integral do site. Relatórios locais em `.impeccable/review/finish-review.md` e `finish-verdict.md`.
