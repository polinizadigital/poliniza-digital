# Poliniza Digital — portal e produto

Revisão de 25/12/2026. Astro com páginas compiladas e um endpoint PHP para receber solicitações na Hostinger. Interface orientada pela skill Emil Kowalski, com a logo original, fotografia botânica, base marfim, verde escuro e dourado.

## Estrutura atual

- `/`: portal Poliniza Insights, chamada comercial em destaque, publicações, busca e filtros.
- `/processo-comercial/`: oferta sem preço público, entregas, método, aplicações em projetos, FAQ, WhatsApp e formulário.
- `/blog/slug/`: artigos com texto, imagens, carrossel e vídeo opcionais.
- `/contato/`: formulário separado, sem dependência do CRM.
- `/privacidade/` e `/termos/`: informações legais e funcionamento dos dados.
- `/api/solicitacao.php`: recebimento com fila privada e tentativa de aviso ao email comercial.

Os endereços antigos /blog/, /solucoes/ e /metodo/ redirecionam para o portal ou a landing. Os artigos preservam seus endereços.

## Operação

[PAINEL-EDITORIAL.md](PAINEL-EDITORIAL.md) explica fotos, carrosséis, vídeos, destaques e publicação pelo Pages CMS. [PUBLICACAO.md](PUBLICACAO.md) orienta a Hostinger. [FORMULARIO-HOSTINGER.md](FORMULARIO-HOSTINGER.md) explica a conferência dos contatos e emails. O CRM permanece desconectado enquanto sua VPS estiver fora do ar.

## Desenvolvimento e verificação

Node 24, `npm ci`, `npm run build`. A saída está em dist. `python scripts/check-static.py` confere links e recursos; `python scripts/check-adsense.py` confere identificação e carregamento publicitário. O formulário precisa de PHP; o servidor Astro não executa esse endpoint. Para testes locais, usar uma cópia isolada da API e email desativado. Nunca versionar registros de contato ou credenciais.

O GitHub Actions gera a branch production. Implantação na Hostinger é uma etapa separada, dependente da conexão configurada na conta. O painel de conteúdo já foi acessado pelo proprietário; a implantação automática até o domínio deve ser confirmada por uma publicação de teste.

## Publicidade e provas

O site teve reprovação no AdSense por conteúdo de baixo valor. A nova versão mantém o publisher e ads.txt, com o carregador apenas nos artigos editoriais. Ela não garante aprovação. Não há depoimentos inventados, resultados financeiros atribuídos a clientes ou preços públicos.
