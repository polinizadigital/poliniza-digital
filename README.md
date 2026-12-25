# Poliniza Digital â€” portal e produto

RevisÃ£o de 25/12/2026. Astro com pÃ¡ginas compiladas e um endpoint PHP para receber solicitaÃ§Ãµes na Hostinger. Interface orientada pela skill Emil Kowalski, com a logo original, fotografia botÃ¢nica, base marfim, verde escuro e dourado.

## Estrutura atual

- `/`: portal Poliniza Insights, chamada comercial em destaque, publicaÃ§Ãµes, busca e filtros.
- `/processo-comercial/`: oferta sem preÃ§o pÃºblico, entregas, mÃ©todo, aplicaÃ§Ãµes em projetos, FAQ, WhatsApp e formulÃ¡rio.
- `/blog/slug/`: artigos com texto, imagens, carrossel e vÃ­deo opcionais.
- `/contato/`: formulÃ¡rio separado, sem dependÃªncia do CRM.
- `/privacidade/` e `/termos/`: informaÃ§Ãµes legais e funcionamento dos dados.
- `/api/solicitacao.php`: recebimento com fila privada e tentativa de aviso ao email comercial.

Os endereÃ§os antigos /blog/, /solucoes/ e /metodo/ redirecionam para o portal ou a landing. Os artigos preservam seus endereÃ§os.

## OperaÃ§Ã£o

[PAINEL-EDITORIAL.md](PAINEL-EDITORIAL.md) explica fotos, carrossÃ©is, vÃ­deos, destaques e publicaÃ§Ã£o pelo Pages CMS. [PUBLICACAO.md](PUBLICACAO.md) orienta a Hostinger. [FORMULARIO-HOSTINGER.md](FORMULARIO-HOSTINGER.md) explica a conferÃªncia dos contatos e emails. O CRM permanece desconectado enquanto sua VPS estiver fora do ar.

## Desenvolvimento e verificaÃ§Ã£o

Node 24, `npm ci`, `npm run build`. A saÃ­da estÃ¡ em dist. `python scripts/check-static.py` confere links e recursos; `python scripts/check-adsense.py` confere identificaÃ§Ã£o e carregamento publicitÃ¡rio. O formulÃ¡rio precisa de PHP; o servidor Astro nÃ£o executa esse endpoint. Para testes locais, usar uma cÃ³pia isolada da API e email desativado. Nunca versionar registros de contato ou credenciais.

O GitHub Actions gera a branch production. ImplantaÃ§Ã£o na Hostinger Ã© uma etapa separada, dependente da conexÃ£o configurada na conta. O painel de conteÃºdo jÃ¡ foi acessado pelo proprietÃ¡rio; a implantaÃ§Ã£o automÃ¡tica atÃ© o domÃ­nio deve ser confirmada por uma publicaÃ§Ã£o de teste.

## Publicidade e provas

O site teve reprovaÃ§Ã£o no AdSense por conteÃºdo de baixo valor. A nova versÃ£o mantÃ©m o publisher e ads.txt, com o carregador apenas nos artigos editoriais. Ela nÃ£o garante aprovaÃ§Ã£o. NÃ£o hÃ¡ depoimentos inventados, resultados financeiros atribuÃ­dos a clientes ou preÃ§os pÃºblicos.
