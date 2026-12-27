# Publicar no novo blog da Poliniza — 26/12/2026

O domínio principal apresenta o blog. A página do produto fica em /processo-comercial/. A navegação para a oferta continua disponível, sem transformar as publicações em links automáticos de venda.

## Entrar

No rodapé do site, clique **Área editorial**. A página /admin/ leva ao Pages CMS, com login pela sua conta GitHub autorizada. Abra **polinizadigital / poliniza-digital / main → Artigos do blog**. A página /admin/ é apenas uma porta de entrada: a autenticação e as permissões são feitas pelo Pages CMS/GitHub. Nenhuma senha foi criada ou exposta no site.

## Publicar suas fotos e carrosséis

1. Clique Novo artigo, preencha título, resumo, tema, autoria e data.
2. Envie as artes em **Imagens do carrossel**, na ordem correta. Preencha o texto e a descrição de cada imagem. Não é necessário recriar as fotos do Instagram.
3. A primeira imagem será usada no cartão do blog se você não escolher uma capa separada. O feed apresenta a arte em 4:5; dentro do artigo, o carrossel permite deslizar, usar botões e navegar pelo teclado.
4. Escreva o texto que acompanha as artes. O link do Instagram é opcional e não importa arquivos automaticamente.
5. Para vídeo, use MP4/WebM de até 25 MB ou um link do YouTube. Preencha o conteúdo do vídeo em texto e envie legendas VTT quando disponíveis. O player externo só aparece após o clique.
6. Ative Destacar na primeira tela para uma publicação de abertura. Prefira um único destaque.
7. Revise, desative Manter como rascunho e salve. Rascunhos do repositório público não são confidenciais. Use hoje ou uma data passada; datas futuras exigem nova geração na data.

O blog foi entregue sem publicações públicas, conforme solicitado por Dan. Os cinco textos anteriores foram preservados como rascunhos; podem ser revisados, substituídos ou usados depois. Nenhuma foto ou carrossel foi inventado para preencher o feed.

## Chegar ao domínio

Salvar no painel atualiza main e inicia o fluxo do GitHub, que gera production. A Hostinger precisa implantar production para refletir a publicação automaticamente. A conexão até o domínio ainda deve ser validada: um fluxo verde no GitHub sozinho não confirma a atualização da hospedagem. Se usar ZIP manual, será necessário gerar e enviar outro pacote para cada atualização.

Nunca implante main diretamente em public_html. Ela contém o projeto Astro. O botão Regerar site pede novo build, sem criar conteúdo.

## Anúncios e formulário

Publisher e ads.txt do AdSense preservados. O carregador será incluído nos artigos editoriais efetivamente publicados, fora de rascunhos e prévias. Não há anúncio na landing, na página de login ou no feed vazio. O blog vazio não resolve a reprovação anterior por conteúdo de baixo valor: publicar conteúdo original e útil antes de pedir nova análise.

Formulário independente do CRM mantido, com fila privada e avisos para comercial@agenciapoliniza.com.br. Consulte FORMULARIO-HOSTINGER.md e teste a entrega real de emails na hospedagem.
