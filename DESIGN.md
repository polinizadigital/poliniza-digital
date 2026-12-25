---
name: Poliniza Digital
description: Portal editorial e landing de vendas; marfim, carvÃ£o, verde discreto e dourado, com roxo secundÃ¡rio
colors:
  paper: "#f8f6ef"
  ink: "#242a24"
  purple: "#344735"
  purple-dark: "#243226"
  gold: "#b87b20"
  gold-light: "#dec797"
  muted: "#61695e"
  line: "#dcded2"
  white: "#fffef9"
  surface-lilac: "#eae3f0"
  art-sand: "#e8dcc4"
  field-border: "#bfb3c9"
typography:
  editorial:
    fontFamily: "Georgia, serif"
    fontWeight: 400
    lineHeight: 1.08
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

> RevisÃ£o vigente: composiÃ§Ã£o expressiva e movimento descritos em `MOTION.md` e implementados em `expressive.css`. A home passou do mosaico para uma cena fotogrÃ¡fica ampla; botÃµes, enquadramentos e tipografia foram ampliados. As descriÃ§Ãµes anteriores abaixo registram a base histÃ³rica e cedem a essa revisÃ£o onde houver divergÃªncia. Por instruÃ§Ã£o atual do usuÃ¡rio, esta reformulaÃ§Ã£o usa somente skills Emil Kowalski.

## Overview

**Creative North Star: "AteliÃª de estratÃ©gia"**

The AteliÃª de estratÃ©gia retains warm paper, deep Poliniza purple, restrained gold and open asymmetric composition. Expressive Manrope titles and fine dividers support an elegant, intuitive reading experience.

The approved imagery now draws directly on the brand's bees, white flowers and seeds. Generated natural photographs replace abstract diagrams and editorial SVG covers. The original logo remains a color mask; the hero photograph uses the alpha silhouette of the earlier Poliniza mosaic. Brief responses follow the visitor's actions, with keyboard and reduced-motion paths kept still.

**Key Characteristics:**
- Warm paper and full purple bands.
- Expressive Manrope with moderate weight.
- Brand-specific natural photography with original silhouette.
- Flat surfaces, fine rules and restrained corners.
- Brief, cancelable pointer feedback; still keyboard interaction.

## Colors

Papel quente, roxo de marca e dourado discreto criam uma atmosfera de oficina estratÃ©gica.

### Primary
- **Roxo Poliniza** (`purple`): botÃµes, tÃ­tulos destacados, faixas e desenho da marca.
- **Roxo profundo** (`purple-dark`): rodapÃ© e resposta de hover do botÃ£o.

### Secondary
- **Dourado conexÃ£o** (`gold`): anel de foco sobre papel e pequenos detalhes.
- **Dourado claro** (`gold-light`): destaques do mÃ©todo e foco sobre roxo.

### Neutral
- **Papel quente** (`paper`): fundo principal e texto sobre roxo.
- **Tinta ameixa** (`ink`): leitura principal.
- **Cinza ameixa** (`muted`): descriÃ§Ã£o, metadados e informaÃ§Ã£o auxiliar.
- **Linha lavanda** (`line`): divisores de composiÃ§Ã£o.
- **Branco papel** (`white`): formulÃ¡rio e texto de botÃ£o.
- **Lavanda de superfÃ­cie** (`surface-lilac`): processo, soluÃ§Ã£o alternada e retorno de formulÃ¡rio.
- **Areia editorial** (`art-sand`): fundo sob as fotografias dos artigos.
- **Borda de campo** (`field-border`): contorno dos controles de formulÃ¡rio.

**The Purple Ground Rule.** O roxo pode ocupar faixas inteiras; o dourado acompanha detalhes e foco, sem substituir o texto de leitura.

## Typography

**Display Font:** Manrope (sans-serif fallback).
**Body Font:** Manrope (sans-serif fallback), carregada localmente com font-display swap.

**Character:** Uma Ãºnica famÃ­lia contemporÃ¢nea, com tÃ­tulos amplos e peso moderado. NÃ£o hÃ¡ famÃ­lia mono ou display separada.

### Hierarchy
- **Display:** escala fluida do token; na home mÃ³vel usa clamp(2.4rem,9vw,3.5rem) e entrelinha (1.12).
- **Headline:** escala fluida do token; tÃ­tulos balanceados.
- **Title:** tÃ­tulos de conteÃºdo; cards editoriais usam (1.4rem), chegando a (1.5rem) no celular.
- **Body:** parÃ¡grafos com entrelinha generosa. Prosa de artigo tem largura mÃ¡xima (72ch) e entrelinha de parÃ¡grafo (1.9).
- **Label:** rÃ³tulos do formulÃ¡rio em peso (600); navegaÃ§Ã£o usa (.85rem) e metadados editoriais (.72rem).

**The One Family Rule.** Manrope sustenta tÃ­tulos, texto e controles; a hierarquia vem de escala, peso e espaÃ§o.

## Layout

ContÃªiner central com largura mÃ¡xima (1296px) e largura calculada como viewport menos (112px). A margem total cai para (72px) atÃ© (1100px), e (40px) atÃ© (650px). ComposiÃ§Ãµes editoriais e soluÃ§Ãµes usam duas colunas; artigos relacionados usam trÃªs. O resumo do mÃ©todo combina fotografia e quatro etapas em uma grade de duas colunas; o processo em soluÃ§Ãµes usa quatro colunas. A leitura mÃ³vel torna essas estruturas lineares atÃ© (650px). Contato e artigo jÃ¡ passam a uma coluna atÃ© (900px).

EspaÃ§amento Ã© contextual, sem escala matemÃ¡tica rÃ­gida: gaps de conteÃºdo (30px), agrupamentos largos (48px), seÃ§Ãµes desktop em torno de (80â€“120px) e seÃ§Ãµes mÃ³veis em torno de (50â€“65px). Os pontos de adaptaÃ§Ã£o reais sÃ£o (1100px), (900px), (650px), com ajuste amplo a partir de (1600px).

## Elevation & Depth

A profundidade vem de fundos alternados, espaÃ§o e divisores. Cards editoriais nÃ£o tÃªm caixa ou sombra; somente a arte possui recorte arredondado.

### Shadow Vocabulary
- **Menu mÃ³vel:** `box-shadow: 0 16px 24px #24163712`; separa a navegaÃ§Ã£o aberta do conteÃºdo.

**The Flat Workshop Rule.** Cards e campos repousam em superfÃ­cies planas; a sombra existente pertence apenas Ã  navegaÃ§Ã£o mÃ³vel aberta.

## Shapes

Cantos suaves tÃªm papÃ©is especÃ­ficos: campo, controle, arte e formulÃ¡rio seguem os tokens. Linhas finas separam opÃ§Ãµes e listas. Natural photographs replace abstract paths and diagrams; the hero uses the original mosaic alpha silhouette as its image mask. A marca raster original em `public/assets/brand/poliniza-original.png` Ã© aplicada como mÃ¡scara; nÃ£o reconstruir o logotipo com tipografia.

## Components

### Buttons
Contidos e claros. O botÃ£o principal une roxo e branco papel, com espaÃ§amento do token, gap de seta (28px) e peso (600). Hover aprofunda o roxo em dispositivos com ponteiro fino; pressionar reduz a escala para (.98). O botÃ£o pequeno usa a variante registrada. O link de texto remove a caixa e desloca a seta (3px,-3px) no hover.

### Chips
Filtros editoriais sÃ£o controles de seleÃ§Ã£o: fundo transparente e texto secundÃ¡rio em repouso; fundo roxo e papel quando `aria-pressed=true`. Hover usa lavanda e roxo, e a seleÃ§Ã£o usa roxo profundo no hover.

### Cards / Containers
O card editorial Ã© uma composiÃ§Ã£o aberta. Arte arredondada, metadados distribuÃ­dos, tÃ­tulo e descriÃ§Ã£o ficam em sequÃªncia; a fotografia amplia para (1.025) no hover de ponteiro fino, em (220ms); movimento reduzido remove a transiÃ§Ã£o e a ampliaÃ§Ã£o. FormulÃ¡rios usam superfÃ­cie branco papel com padding (34px), reduzido a (25px 20px) no celular.

### Inputs / Fields
Contorno fino e fundo branco papel, raio e padding registrados. Labels ficam acima com gap (9px). Foco usa contorno dourado (3px) e afastamento (5px), compartilhado pelos controles. Fontes dos campos sobem para (1rem) atÃ© (650px). NÃ£o hÃ¡ estilo customizado de erro estabelecido; validaÃ§Ã£o mantÃ©m o comportamento nativo. BotÃµes desabilitados usam opacidade (.6) e cursor de espera.

### Navigation
NavegaÃ§Ã£o horizontal em texto discreto; pÃ¡gina atual sublinhada. AtÃ© (900px), o botÃ£o de menu controla uma lista vertical com fundo papel, divisor e sombra leve. O estado aberto depende do comportamento da aplicaÃ§Ã£o, e os snippets representam estados estÃ¡ticos reais.

### Pain Selector
The selector retains its purple band, divided options, `aria-pressed` selection and `aria-live=polite` detail panel. Text tags name Marketing, Vendas and OperaÃ§Ã£o; relevant areas use paper fill and purple text, other tags a fine lavender outline. Selecting a difficulty updates the heading, description, relevant tags and solution link. No abstract connection diagram remains.

Pointer clicks animate the panel for (220ms) with the sidecar easing, from opacity (.65) and vertical translation (4px) to the resting state. Existing animations are canceled before a new selection. Keyboard activation and reduced motion update content immediately without animation. Selected option arrows retain their readable (45deg) state. On mobile, list and panel stack.

### Botanical Photography
The hero uses `hero-bee.webp` inside the alpha mask `mosaic-origin.webp`, with cover fitting and a square frame. Desktop image width is (36%); the heading occupies up to (61%). Up to (650px), the image becomes an in-flow element capped at (340px), after the contact action. Editorial categories use seeds, flowers and pollen photographs with cover fitting. Method photographs use soft corners (14px). See `IMAGENS.md` for source and generation records: these are illustrative images, never evidence of a real client result.

### Solution Garden
On the solutions page, a two-column hero pairs contextual copy with a natural-photo selector. Four buttons select EstratÃ©gia, Vendas, Processos and Equipe, updating `aria-pressed`, the live caption and destination anchor together. The photo frame has soft corners (14px), an aspect ratio of (1.13), and a restrained sand ground. Controls use a purple outline, rounded corners (6px), and a solid purple selected state. Up to (650px), the hero stacks and the frame ratio becomes (1.15); an intermediate layout adjustment occurs at (1000px).

The frame opens once over (700ms), from an inset crop (12% 8%) with a (120px) corner to an uncropped (14px) corner. Pointer selection crossfades old and new photographs over (250ms), with the incoming crop moving from scale (1.06) to (1). New selections cancel previous image animations. Keyboard selection and reduced motion switch immediately. There is no autoplay or repeating loop.

Each of the four solution fronts also includes a natural photograph with a bottom caption on a dark gradient. Scroll progress pans the crop across a total vertical range of (9%) while holding scale (1.12); copy remains still. The frame uses aspect ratio (1.5), or (1.4) on mobile. Reduced motion removes scroll displacement and opening/selection animation. The gradient is a local caption-legibility treatment, not a general card elevation style.

### Method Content
The dedicated method page presents four numbered explanatory stages as open two-column rows with top dividers. Five original service fronts are a separate purple section, also in divided rows, with focus text in light gold. The method hero and closing invitation pair photography with text; rows become linear up to (650px). A natural photo and four compact steps introduce the method on the home page. These are explanatory structures, without prices or guaranteed outcomes.

Transitions remain brief and purposeful. `prefers-reduced-motion` removes transitions, animations and smooth scrolling, preserving final selection states.

## Do's and Don'ts

### Do:
- **Do** preservar a marca original fornecida e suas proporÃ§Ãµes.
- **Do** manter foco visÃ­vel e estados selecionados acessÃ­veis.
- **Do** linearizar composiÃ§Ãµes no celular e respeitar movimento reduzido.

### Don't:
- **Don't** restore abstract connection diagrams or SVG editorial covers; use the approved bee, flower and seed imagery.
- **Don't** substituir a marca por texto composto ou sÃ­mbolo inventado.
- **Don't** animar a entrada de conteÃºdo necessÃ¡rio Ã  leitura.
- **Don't** converter textos corridos e listas em uma coleÃ§Ã£o de caixas elevadas.
