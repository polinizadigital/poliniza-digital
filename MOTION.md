# Poliniza em movimento — revisão de 29/11/2026

O usuário pediu uma reformulação mais expressiva, tomando o [Awwwards](https://www.awwwards.com/) como referência de ambição visual. Não há alegação de premiação ou equivalência avaliada por seu júri.

Instrução vigente: usar somente as skills do repositório Emil Kowalski. Nesta revisão foram aplicadas `animate` e `emil-design-eng`; o workflow impeccable não foi utilizado. Os arquivos históricos dessa ferramenta permanecem como registro da versão anterior, sem reger esta nova direção.

## Composição atual

- Home com fotografia ampla da abelha, tratamento escuro para leitura, título em duas entradas e CTA disponível desde a chegada. Flores e pólen substituem o antigo mosaico como cena principal.
- Fotos contextuais no seletor de dificuldades, manifesto e contato. Soluções alternam fotografia e texto; método ganha enquadramento alto e etapas com destaque de leitura. Blog e páginas internas compartilham tipografia ampliada, botões arredondados e rodapé profundo.
- `expressive.css` é a camada atual de composição sobre as bases existentes. `LivingMotion.astro` coordena movimento e leitura; scripts específicos preservam os seletores de dificuldades e soluções.

## Movimento e propósito

- **Delight, chegada pouco frequente:** título em 800ms, segunda linha com atraso de 80ms; entrada de recortes fotográficos em 600ms. WAAPI usa a curva `--ease` do projeto. O conteúdo permanece visível sem JavaScript.
- **Identidade botânica:** fotografia da abertura com aproximação alternada de 14s e partículas de pólen em 10–14s. CSS anima transform/opacity; o controle “Pausar movimento” interrompe e retoma os efeitos. Ambos param quando a abertura sai da tela ou a aba fica oculta. Sem JavaScript, o movimento contínuo não é ativado.
- **Continuidade:** fotos de manifesto, método e contato acompanham a rolagem em recorte limitado. Soluções preservam seu pan e a troca de cena em 250ms, mantendo a foto anterior opaca sob a nova. Sem deslocar texto durante a leitura.
- **Estado e feedback:** seleção sincroniza foto, texto e destino; etapas do método ganham destaque conforme a leitura. Hover de setas e capas é exclusivo de apontadores precisos. Teclado troca as seleções sem animação.
- **Navegação:** transição nativa progressiva entre documentos, quando suportada pelo navegador, com alternativa normal nos demais.

## Acessibilidade e limites

Movimento reduzido desativa a aproximação, partículas e deslocamentos, mantendo seleção e conteúdo. O botão de pausa aparece na home, onde há efeitos contínuos; não sobrepõe campos no formulário de contato. Menu, foco, âncoras, validação e alternativa de WhatsApp sem JavaScript são preservados.

As imagens são fotografias ilustrativas já documentadas em IMAGENS.md. Não há vídeo nem animação literal da anatomia da abelha. Nenhuma dependência de animação foi adicionada.

## Verificação

Build de produção, auditoria estática e fluxos de navegação devem passar antes do empacotamento. `qa-browser.js` verifica os fluxos e quatro larguras; `qa-expressive.js` verifica movimento no tempo, pausa/retomada, parada fora da tela, fotografia contextual, movimento reduzido e capturas das cinco páginas principais em desktop/celular. Evidência local em `output/expressive-review/`, excluída dos pacotes de fontes.

Teste em navegador Chromium local; não representa medição de fluidez em aparelhos físicos ou todos os navegadores. Sem publicação no domínio, GitHub ou Hostinger nesta revisão.
