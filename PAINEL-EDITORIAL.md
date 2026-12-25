# Publicar no Poliniza Insights

A pÃ¡gina principal agora Ã© o portal de publicaÃ§Ãµes. A pÃ¡gina de venda Ã© /processo-comercial/. A logo original foi preservada, com identidade clara, marfim, verde escuro e dourado.

## PublicaÃ§Ã£o pelo painel

1. Entrar em https://app.pagescms.org e abrir polinizadigital/poliniza-digital, branch main.
2. Abrir Artigos do blog â†’ Novo artigo. Preencher tÃ­tulo, resumo, tema, autoria e data.
3. Escolher o tipo: ConteÃºdo do blog abre o artigo; Chamada para a soluÃ§Ã£o leva diretamente Ã  landing de vendas pelos cartÃµes e destaque.
4. Escrever o texto, incluindo contexto, orientaÃ§Ã£o prÃ¡tica e exemplos identificados como exemplos. Usar apenas resultados e depoimentos que possam ser comprovados.
5. Escolher uma capa e preencher a descriÃ§Ã£o acessÃ­vel. Para carrossel, adicionar as imagens em ordem, cada uma com seu texto e descriÃ§Ã£o. Os links do Instagram nÃ£o importam as artes automaticamente.
6. Para vÃ­deo, enviar MP4/WebM de atÃ© 25 MB, ou informar um link HTTPS do YouTube. Preencher ConteÃºdo do vÃ­deo em texto. Para arquivo, enviar tambÃ©m legendas VTT quando disponÃ­veis. NÃ£o hÃ¡ reproduÃ§Ã£o automÃ¡tica. O player externo sÃ³ Ã© carregado apÃ³s o clique.
7. Ativar Destacar na primeira tela para escolher a publicaÃ§Ã£o de abertura. Preferir um Ãºnico destaque. Se houver vÃ¡rios, vence o mais recente entre eles. O restante aparece na lista por data.
8. Para chamada comercial, preencher o texto do botÃ£o, por exemplo Quero organizar meu WhatsApp. O destino Ã© a pÃ¡gina do produto, sem preÃ§o pÃºblico.
9. Revisar, desativar Manter como rascunho e salvar. Rascunhos no repositÃ³rio pÃºblico nÃ£o sÃ£o confidenciais. Datas futuras exigem nova geraÃ§Ã£o na data; nÃ£o hÃ¡ agendador automÃ¡tico de conteÃºdo.

## Quando aparece no domÃ­nio

Salvar no painel atualiza o GitHub e inicia o fluxo Preparar site para Hostinger. O fluxo confere e gera a branch production. A mudanÃ§a sÃ³ chega ao domÃ­nio se a Hostinger estiver conectada a production com implantaÃ§Ã£o automÃ¡tica, ou apÃ³s enviar um novo pacote compilado. Um fluxo verde no GitHub sozinho nÃ£o comprova a implantaÃ§Ã£o na Hostinger.

Se a conexÃ£o automÃ¡tica ainda nÃ£o estiver ativa, configure-a no painel da hospedagem e valide uma alteraÃ§Ã£o pequena do editor atÃ© o domÃ­nio. Nunca aponte a branch main para public_html: ela contÃ©m o projeto Astro, nÃ£o os arquivos prontos. A variÃ¡vel HOSTINGER_AUTO_PUBLISH=false pausa a atualizaÃ§Ã£o de production.

Depois de implantar, limpe o cache da CDN. Os novos artigos entram automaticamente na lista; o destaque escolhido continua na primeira tela atÃ© ser trocado. O botÃ£o Regerar site pede uma nova geraÃ§Ã£o, sem escrever novos artigos sozinho.

## ConteÃºdo e anÃºncios

HÃ¡ quatro artigos editoriais e uma nova chamada comercial nesta entrega. A chamada comercial nÃ£o usa publicidade. O carregador AdSense Ã© restrito aos artigos editoriais; a identificaÃ§Ã£o da conta e ads.txt sÃ£o mantidos. A reprovaÃ§Ã£o anterior por conteÃºdo de baixo valor exige revisÃ£o editorial real. Esta alteraÃ§Ã£o nÃ£o garante aprovaÃ§Ã£o e nÃ£o solicita uma nova anÃ¡lise automaticamente.

## FormulÃ¡rio

Os avisos estÃ£o direcionados a comercial@agenciapoliniza.com.br. Consulte FORMULARIO-HOSTINGER.md para testar o recebimento, acessar a fila privada e reconectar o CRM quando a VPS voltar.
