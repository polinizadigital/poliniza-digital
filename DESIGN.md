---
name: Poliniza Digital
description: Ateliê de estratégia com expressão elegante, intuitiva e dinâmica
colors:
  paper: "#f5f1e9"
  ink: "#241637"
  purple: "#49258a"
  purple-dark: "#2f1859"
  gold: "#a78343"
  gold-light: "#dec797"
  muted: "#655a70"
  line: "#d8cfdc"
  white: "#fffdf9"
  surface-lilac: "#eae3f0"
  art-sand: "#e8dcc4"
  field-border: "#bfb3c9"
typography:
  display:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(2.6rem,5.55vw,5rem)"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-.035em"
  headline:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(2rem,3.4vw,3.4rem)"
    fontWeight: 500
    lineHeight: 1.16
    letterSpacing: "-.03em"
  title:
    fontFamily: "Manrope, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "-.02em"
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Manrope, sans-serif"
    fontSize: ".8rem"
    fontWeight: 600
rounded:
  field: "5px"
  control: "6px"
  art: "12px"
  form: "14px"
spacing:
  compact: "12px"
  field-gap: "20px"
  content-gap: "30px"
  section-gap: "48px"
components:
  button-primary:
    backgroundColor: "{colors.purple}"
    textColor: "{colors.white}"
    rounded: "{rounded.control}"
    padding: "19px 25px"
  button-primary-hover:
    backgroundColor: "{colors.purple-dark}"
  button-small:
    padding: "15px 19px"
  text-link:
    textColor: "{colors.ink}"
  field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "13px 12px"
  filter:
    textColor: "{colors.muted}"
    rounded: "{rounded.control}"
    padding: "10px 17px"
  filter-selected:
    backgroundColor: "{colors.purple}"
    textColor: "{colors.paper}"
  post-art:
    backgroundColor: "{colors.art-sand}"
    rounded: "{rounded.art}"
    height: "240px"
  pain-option:
    padding: "24px 4px"
  area-tag:
    rounded: "{rounded.control}"
    padding: "9px 14px"
  area-tag-relevant:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.purple}"
---

# Design System: Poliniza Digital

> Revisão vigente: composição expressiva e movimento descritos em `MOTION.md` e implementados em `expressive.css`. A home passou do mosaico para uma cena fotográfica ampla; botões, enquadramentos e tipografia foram ampliados. As descrições anteriores abaixo registram a base histórica e cedem a essa revisão onde houver divergência. Por instrução atual do usuário, esta reformulação usa somente skills Emil Kowalski.

## Overview

**Creative North Star: "Ateliê de estratégia"**

The Ateliê de estratégia retains warm paper, deep Poliniza purple, restrained gold and open asymmetric composition. Expressive Manrope titles and fine dividers support an elegant, intuitive reading experience.

The approved imagery now draws directly on the brand's bees, white flowers and seeds. Generated natural photographs replace abstract diagrams and editorial SVG covers. The original logo remains a color mask; the hero photograph uses the alpha silhouette of the earlier Poliniza mosaic. Brief responses follow the visitor's actions, with keyboard and reduced-motion paths kept still.

**Key Characteristics:**
- Warm paper and full purple bands.
- Expressive Manrope with moderate weight.
- Brand-specific natural photography with original silhouette.
- Flat surfaces, fine rules and restrained corners.
- Brief, cancelable pointer feedback; still keyboard interaction.

## Colors

Papel quente, roxo de marca e dourado discreto criam uma atmosfera de oficina estratégica.

### Primary
- **Roxo Poliniza** (`purple`): botões, títulos destacados, faixas e desenho da marca.
- **Roxo profundo** (`purple-dark`): rodapé e resposta de hover do botão.

### Secondary
- **Dourado conexão** (`gold`): anel de foco sobre papel e pequenos detalhes.
- **Dourado claro** (`gold-light`): destaques do método e foco sobre roxo.

### Neutral
- **Papel quente** (`paper`): fundo principal e texto sobre roxo.
- **Tinta ameixa** (`ink`): leitura principal.
- **Cinza ameixa** (`muted`): descrição, metadados e informação auxiliar.
- **Linha lavanda** (`line`): divisores de composição.
- **Branco papel** (`white`): formulário e texto de botão.
- **Lavanda de superfície** (`surface-lilac`): processo, solução alternada e retorno de formulário.
- **Areia editorial** (`art-sand`): fundo sob as fotografias dos artigos.
- **Borda de campo** (`field-border`): contorno dos controles de formulário.

**The Purple Ground Rule.** O roxo pode ocupar faixas inteiras; o dourado acompanha detalhes e foco, sem substituir o texto de leitura.

## Typography

**Display Font:** Manrope (sans-serif fallback).
**Body Font:** Manrope (sans-serif fallback), carregada localmente com font-display swap.

**Character:** Uma única família contemporânea, com títulos amplos e peso moderado. Não há família mono ou display separada.

### Hierarchy
- **Display:** escala fluida do token; na home móvel usa clamp(2.4rem,9vw,3.5rem) e entrelinha (1.12).
- **Headline:** escala fluida do token; títulos balanceados.
- **Title:** títulos de conteúdo; cards editoriais usam (1.4rem), chegando a (1.5rem) no celular.
- **Body:** parágrafos com entrelinha generosa. Prosa de artigo tem largura máxima (72ch) e entrelinha de parágrafo (1.9).
- **Label:** rótulos do formulário em peso (600); navegação usa (.85rem) e metadados editoriais (.72rem).

**The One Family Rule.** Manrope sustenta títulos, texto e controles; a hierarquia vem de escala, peso e espaço.

## Layout

Contêiner central com largura máxima (1296px) e largura calculada como viewport menos (112px). A margem total cai para (72px) até (1100px), e (40px) até (650px). Composições editoriais e soluções usam duas colunas; artigos relacionados usam três. O resumo do método combina fotografia e quatro etapas em uma grade de duas colunas; o processo em soluções usa quatro colunas. A leitura móvel torna essas estruturas lineares até (650px). Contato e artigo já passam a uma coluna até (900px).

Espaçamento é contextual, sem escala matemática rígida: gaps de conteúdo (30px), agrupamentos largos (48px), seções desktop em torno de (80–120px) e seções móveis em torno de (50–65px). Os pontos de adaptação reais são (1100px), (900px), (650px), com ajuste amplo a partir de (1600px).

## Elevation & Depth

A profundidade vem de fundos alternados, espaço e divisores. Cards editoriais não têm caixa ou sombra; somente a arte possui recorte arredondado.

### Shadow Vocabulary
- **Menu móvel:** `box-shadow: 0 16px 24px #24163712`; separa a navegação aberta do conteúdo.

**The Flat Workshop Rule.** Cards e campos repousam em superfícies planas; a sombra existente pertence apenas à navegação móvel aberta.

## Shapes

Cantos suaves têm papéis específicos: campo, controle, arte e formulário seguem os tokens. Linhas finas separam opções e listas. Natural photographs replace abstract paths and diagrams; the hero uses the original mosaic alpha silhouette as its image mask. A marca raster original em `public/assets/brand/poliniza-original.png` é aplicada como máscara; não reconstruir o logotipo com tipografia.

## Components

### Buttons
Contidos e claros. O botão principal une roxo e branco papel, com espaçamento do token, gap de seta (28px) e peso (600). Hover aprofunda o roxo em dispositivos com ponteiro fino; pressionar reduz a escala para (.98). O botão pequeno usa a variante registrada. O link de texto remove a caixa e desloca a seta (3px,-3px) no hover.

### Chips
Filtros editoriais são controles de seleção: fundo transparente e texto secundário em repouso; fundo roxo e papel quando `aria-pressed=true`. Hover usa lavanda e roxo, e a seleção usa roxo profundo no hover.

### Cards / Containers
O card editorial é uma composição aberta. Arte arredondada, metadados distribuídos, título e descrição ficam em sequência; a fotografia amplia para (1.025) no hover de ponteiro fino, em (220ms); movimento reduzido remove a transição e a ampliação. Formulários usam superfície branco papel com padding (34px), reduzido a (25px 20px) no celular.

### Inputs / Fields
Contorno fino e fundo branco papel, raio e padding registrados. Labels ficam acima com gap (9px). Foco usa contorno dourado (3px) e afastamento (5px), compartilhado pelos controles. Fontes dos campos sobem para (1rem) até (650px). Não há estilo customizado de erro estabelecido; validação mantém o comportamento nativo. Botões desabilitados usam opacidade (.6) e cursor de espera.

### Navigation
Navegação horizontal em texto discreto; página atual sublinhada. Até (900px), o botão de menu controla uma lista vertical com fundo papel, divisor e sombra leve. O estado aberto depende do comportamento da aplicação, e os snippets representam estados estáticos reais.

### Pain Selector
The selector retains its purple band, divided options, `aria-pressed` selection and `aria-live=polite` detail panel. Text tags name Marketing, Vendas and Operação; relevant areas use paper fill and purple text, other tags a fine lavender outline. Selecting a difficulty updates the heading, description, relevant tags and solution link. No abstract connection diagram remains.

Pointer clicks animate the panel for (220ms) with the sidecar easing, from opacity (.65) and vertical translation (4px) to the resting state. Existing animations are canceled before a new selection. Keyboard activation and reduced motion update content immediately without animation. Selected option arrows retain their readable (45deg) state. On mobile, list and panel stack.

### Botanical Photography
The hero uses `hero-bee.webp` inside the alpha mask `mosaic-origin.webp`, with cover fitting and a square frame. Desktop image width is (36%); the heading occupies up to (61%). Up to (650px), the image becomes an in-flow element capped at (340px), after the contact action. Editorial categories use seeds, flowers and pollen photographs with cover fitting. Method photographs use soft corners (14px). See `IMAGENS.md` for source and generation records: these are illustrative images, never evidence of a real client result.

### Solution Garden
On the solutions page, a two-column hero pairs contextual copy with a natural-photo selector. Four buttons select Estratégia, Vendas, Processos and Equipe, updating `aria-pressed`, the live caption and destination anchor together. The photo frame has soft corners (14px), an aspect ratio of (1.13), and a restrained sand ground. Controls use a purple outline, rounded corners (6px), and a solid purple selected state. Up to (650px), the hero stacks and the frame ratio becomes (1.15); an intermediate layout adjustment occurs at (1000px).

The frame opens once over (700ms), from an inset crop (12% 8%) with a (120px) corner to an uncropped (14px) corner. Pointer selection crossfades old and new photographs over (250ms), with the incoming crop moving from scale (1.06) to (1). New selections cancel previous image animations. Keyboard selection and reduced motion switch immediately. There is no autoplay or repeating loop.

Each of the four solution fronts also includes a natural photograph with a bottom caption on a dark gradient. Scroll progress pans the crop across a total vertical range of (9%) while holding scale (1.12); copy remains still. The frame uses aspect ratio (1.5), or (1.4) on mobile. Reduced motion removes scroll displacement and opening/selection animation. The gradient is a local caption-legibility treatment, not a general card elevation style.

### Method Content
The dedicated method page presents four numbered explanatory stages as open two-column rows with top dividers. Five original service fronts are a separate purple section, also in divided rows, with focus text in light gold. The method hero and closing invitation pair photography with text; rows become linear up to (650px). A natural photo and four compact steps introduce the method on the home page. These are explanatory structures, without prices or guaranteed outcomes.

Transitions remain brief and purposeful. `prefers-reduced-motion` removes transitions, animations and smooth scrolling, preserving final selection states.

## Do's and Don'ts

### Do:
- **Do** preservar a marca original fornecida e suas proporções.
- **Do** manter foco visível e estados selecionados acessíveis.
- **Do** linearizar composições no celular e respeitar movimento reduzido.

### Don't:
- **Don't** restore abstract connection diagrams or SVG editorial covers; use the approved bee, flower and seed imagery.
- **Don't** substituir a marca por texto composto ou símbolo inventado.
- **Don't** animar a entrada de conteúdo necessário à leitura.
- **Don't** converter textos corridos e listas em uma coleção de caixas elevadas.
