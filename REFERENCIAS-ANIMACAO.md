# Referências de movimento — Poliniza

Pesquisa em 29/11/2026. Seleção editorial de três sites premiados como Site of the Day no Awwwards em 2023; não é um ranking dos melhores sites atuais. As fontes abaixo documentam os destaques oficiais; as adaptações são propostas para a Poliniza, ainda não implementadas nesta pesquisa.

| Referência | Evidência no Awwwards | Adaptação proposta |
| --- | --- | --- |
| [Lusion v3](https://www.awwwards.com/sites/lusion-v3) | SOTD 02/10/2023, nota 8,25; destaques Scroll animation e Reactive cursor interaction. | Dar profundidade às fotografias com deslocamento discreto apenas no desktop com apontador preciso. Manter rolagem nativa. |
| [Noomo Agency](https://www.awwwards.com/sites/noomo-agency) | SOTD 21/09/2023, nota 7,72; destaques Hero animation, Button hover interaction e Scroll animation. | Coordenar entrada do título e mosaico botânico; respostas curtas nas setas e botões. |
| [Mana Yerba Mate](https://www.awwwards.com/sites/mana-yerba-mate) | SOTD 13/03/2023, nota 8,03; destaques Bubbly Page Transition e Colourful text animation. | Usar a identidade orgânica para orientar recortes e revelações suaves das fotografias de flores, abelhas e sementes. |

Elementos específicos: [abertura Noomo](https://www.awwwards.com/inspiration/hero-animation-noomo-agency) e [transição Mana](https://www.awwwards.com/inspiration/bubbly-page-transition-mana-yerba-mate).

## Direção para implementação

- Abertura: composição entre texto e mosaico fotográfico, em uma única entrada curta, com botão de reunião imediatamente disponível.
- Método: destacar cada etapa conforme entra na área de leitura; manter o texto completo acessível e a rolagem livre.
- Fotografias: profundidade sutil por transformação, sem simular uma abelha voando dentro de uma fotografia estática.
- Botões e capas: resposta entre 180 e 250ms, consistente com a curva existente do projeto. Entrada editorial pode durar até cerca de 600ms.
- Celular: animações mais simples; movimento reduzido respeitado. Conteúdo legível com JavaScript desativado.
- Preservar flores, abelhas, sementes, roxo, creme e fotografia. A referência orienta ritmo e interação; não autoriza substituir a identidade pela estética 3D dos sites pesquisados.

Aplicar as orientações das skills emil-design-eng e animate de Emil Kowalski e a direção vigente de impeccable. Escolher CSS/WAAPI para os movimentos simples e verificar comportamento em dispositivos reais antes de ampliar a complexidade.

Esta entrega registra pesquisa e direção de movimento. Nenhuma animação, build ou pacote de publicação foi alterado nesta etapa.
