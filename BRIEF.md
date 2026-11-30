# Poliniza Digital — reconstrução do site

Briefing recebido em 29/11/2026. Atualização: Astro e construção direta aprovados; direção Ateliê de estratégia escolhida pelo usuário; páginas implementadas, em validação final local.

## Confirmado pelo usuário

- Reconstruir do zero https://polinizadigital.com.br/.
- Preparar código para um repositório GitHub e posterior hospedagem na Hostinger em outra conta, acessível pelo usuário no escritório.
- Landing page dinâmica, interativa, agradável, intuitiva e elegante, com acabamento inspirado em Awwwards e animações moderadas.
- Conduzir o visitante à página de vendas e ao formulário.
- Blog com publicações semanais, distribuição de tráfego e preparação para monetização Google.
- Duas imagens de marca fornecidas na conversa: logo branco sobre roxo e aplicação dourada em parede clara. Preservar o reconhecimento da marca; não tratar o mockup de parede como logo vetorial.
- Aplicar impeccable e orientações pertinentes das skills de Emil Kowalski.

## Evidências do site atual

Consulta pública em 29/11/2026. A página apresenta consultoria estratégica que conecta marketing, vendas e operação. Serviços listados: consultoria, treinamento e suporte. Email público: contato@polinizadigital.com.br. Telefone público: +55 24 99268 0214.

Não reutilizar números de resultados, tempo de atuação ou clientes sem confirmação: a extração atual não estabelece a associação correta dos números com seus rótulos. Não inventar depoimentos, portfólio, preços ou resultados.

Fontes:
- https://polinizadigital.com.br/
- https://polinizadigital.com.br/sobre

## Arquitetura proposta, pendente de confirmação

| Endereço | Função |
| --- | --- |
| `/` | Apresentação, posicionamento, serviços, método, conteúdo e chamadas para diagnóstico/contato. |
| `/solucoes/` | Página de vendas: problemas atendidos, escopo real, processo, dúvidas e formulário. Oferta final a confirmar. |
| `/blog/` | Publicação editorial, nome sugerido “Poliniza Insights”, categorias e busca. |
| `/blog/[slug]/` | Artigo com autoria, datas reais, sumário, relacionados e próximo passo contextual. |
| `/contato/` | Formulário com nome, email, empresa e necessidade; WhatsApp como alternativa. |
| `/privacidade/` | Texto a completar com operação real e dados confirmados. |
| `/termos/` | Termos adequados à operação confirmada. |
| `/404.html` | Recuperação de navegação. |

`/blog` é um subdiretório. `blog.polinizadigital.com.br` seria um subdomínio. Manter inicialmente a seção no mesmo projeto simplifica navegação e publicação; o nome editorial pode mudar sem trocar a URL.

## Experiência e restrições

- Navegação clara entre conhecer a consultoria, explorar soluções e conversar.
- Animação como resposta a ações e explicação de relações; sem bloquear leitura, rolagem ou acesso ao CTA.
- Teclado, foco visível, menu móvel acessível e suporte a preferência de movimento reduzido.
- Conteúdo essencial disponível sem dependência de animações ou JavaScript.
- Blog prioriza leitura; anúncios identificados e afastados de navegação e CTAs.
- Formulário só apresenta confirmação de recebimento depois de resposta real do serviço. Integração e destinatário operacional ainda a definir; nenhuma ligação automática com o CRM existente autorizada nesta fase.
- Não publicar, trocar DNS ou alterar site atual nesta etapa. Usuário fará a hospedagem depois.

## Publicação semanal

Preparar modelo de artigo com título, descrição, slug, categoria, autor, data, atualização, imagem e texto alternativo. Usar rascunhos para conteúdo ainda não aprovado. Ter uma pauta não equivale a agendamento automático: publicação exige novo build/deploy ou CMS/backend definidos.

Pauta inicial sugerida (sem datas ou publicações prometidas):

1. Como identificar o gargalo entre marketing e vendas.
2. O que organizar no funil antes de aumentar o investimento em mídia.
3. CRM na prática: informações que ajudam no acompanhamento comercial.
4. Automação de atendimento: o que automatizar e quando envolver uma pessoa.
5. Indicadores para uma reunião semanal de marketing e vendas.
6. Como avaliar uma landing page além da aparência.
7. Como transformar dúvidas dos clientes em uma pauta editorial.
8. Como registrar a origem dos contatos para entender os canais.

Conteúdos originais, revisados e úteis; sem simular estudos de caso ou autoria pessoal não confirmada.

## Monetização

Preparar integração configurável do AdSense, inicialmente desativada até existir conta/identificador e aprovação. Não inventar publisher ID, unidades de anúncio ou ads.txt. Configurar privacidade/consentimento de acordo com as integrações e regiões atendidas. Sem promessa de aprovação ou receita.

Google exige conteúdo próprio, original e de qualidade e cumprimento de suas políticas. Receita de anúncios deve ser avaliada com dados reais de audiência. Tráfego e cliques devem ser legítimos; não desenhar CTAs que induzam cliques em anúncios.

Referências oficiais consultadas:
- https://support.google.com/adsense/answer/9724?hl=pt-BR
- https://support.google.com/adsense/answer/16737
- https://v6.docs.astro.build/en/guides/deploy/hostinger/

## Decisões confirmadas

1. Objetivo principal da página de vendas: marcar uma reunião. Não expor valores. Soluções descritas a partir da dor do cliente, sem promessa vazia nem produto único.
2. Tecnologia: Astro com saída estática.
3. Processo visual: versão navegável construída diretamente.
4. Direção: Ateliê de estratégia, escolhida na página comparativa. Fundo claro, roxo de marca, tipografia expressiva e conexões discretas em dourado.

PRODUCT.md, contrato de direção e documentação visual registrados. A solicitação de reunião usa formulário que prepara mensagem para revisão/envio no WhatsApp; não há reserva automática. Regras editoriais e hospedagem em PUBLICACAO.md e MONETIZACAO.md.

## Entrega esperada após implementação

Código, conteúdo inicial revisável, documentação de publicação semanal, build testado, pacote de hospedagem, instruções GitHub/Hostinger e registro de limitações/integracões pendentes. Validação em desktop/mobile, teclado, navegação, filtros, artigos e comportamento real do formulário.
