# Publicar no Poliniza Insights

A página principal agora é o portal de publicações. A página de venda é /processo-comercial/. A logo original foi preservada, com identidade clara, marfim, verde escuro e dourado.

## Publicação pelo painel

1. Entrar em https://app.pagescms.org e abrir polinizadigital/poliniza-digital, branch main.
2. Abrir Artigos do blog → Novo artigo. Preencher título, resumo, tema, autoria e data.
3. Escolher o tipo: Conteúdo do blog abre o artigo; Chamada para a solução leva diretamente à landing de vendas pelos cartões e destaque.
4. Escrever o texto, incluindo contexto, orientação prática e exemplos identificados como exemplos. Usar apenas resultados e depoimentos que possam ser comprovados.
5. Escolher uma capa e preencher a descrição acessível. Para carrossel, adicionar as imagens em ordem, cada uma com seu texto e descrição. Os links do Instagram não importam as artes automaticamente.
6. Para vídeo, enviar MP4/WebM de até 25 MB, ou informar um link HTTPS do YouTube. Preencher Conteúdo do vídeo em texto. Para arquivo, enviar também legendas VTT quando disponíveis. Não há reprodução automática. O player externo só é carregado após o clique.
7. Ativar Destacar na primeira tela para escolher a publicação de abertura. Preferir um único destaque. Se houver vários, vence o mais recente entre eles. O restante aparece na lista por data.
8. Para chamada comercial, preencher o texto do botão, por exemplo Quero organizar meu WhatsApp. O destino é a página do produto, sem preço público.
9. Revisar, desativar Manter como rascunho e salvar. Rascunhos no repositório público não são confidenciais. Datas futuras exigem nova geração na data; não há agendador automático de conteúdo.

## Quando aparece no domínio

Salvar no painel atualiza o GitHub e inicia o fluxo Preparar site para Hostinger. O fluxo confere e gera a branch production. A mudança só chega ao domínio se a Hostinger estiver conectada a production com implantação automática, ou após enviar um novo pacote compilado. Um fluxo verde no GitHub sozinho não comprova a implantação na Hostinger.

Se a conexão automática ainda não estiver ativa, configure-a no painel da hospedagem e valide uma alteração pequena do editor até o domínio. Nunca aponte a branch main para public_html: ela contém o projeto Astro, não os arquivos prontos. A variável HOSTINGER_AUTO_PUBLISH=false pausa a atualização de production.

Depois de implantar, limpe o cache da CDN. Os novos artigos entram automaticamente na lista; o destaque escolhido continua na primeira tela até ser trocado. O botão Regerar site pede uma nova geração, sem escrever novos artigos sozinho.

## Conteúdo e anúncios

Há quatro artigos editoriais e uma nova chamada comercial nesta entrega. A chamada comercial não usa publicidade. O carregador AdSense é restrito aos artigos editoriais; a identificação da conta e ads.txt são mantidos. A reprovação anterior por conteúdo de baixo valor exige revisão editorial real. Esta alteração não garante aprovação e não solicita uma nova análise automaticamente.

## Formulário

Os avisos estão direcionados a comercial@agenciapoliniza.com.br. Consulte FORMULARIO-HOSTINGER.md para testar o recebimento, acessar a fila privada e reconectar o CRM quando a VPS voltar.
