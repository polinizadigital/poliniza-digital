# FormulÃ¡rio independente â€” operaÃ§Ã£o na Hostinger

VersÃ£o de 25/12/2026. Avisos autorizados por Dan para **comercial@agenciapoliniza.com.br**.

## O que funciona nesta versÃ£o

O formulÃ¡rio da landing e da pÃ¡gina Contato envia nome, empresa, WhatsApp, email, interesse, mensagem e autorizaÃ§Ã£o para `/api/solicitacao.php`. O servidor grava primeiro e depois tenta notificar o email comercial. A confirmaÃ§Ã£o ao visitante significa que o registro foi salvo. O horÃ¡rio da reuniÃ£o serÃ¡ combinado no atendimento.

O CRM estÃ¡ desconectado enquanto a VPS estiver fora do ar. Nenhuma solicitaÃ§Ã£o Ã© apresentada como entregue ao CRM. A prÃ³xima integraÃ§Ã£o deverÃ¡ usar um endpoint autenticado no servidor, confirmar a criaÃ§Ã£o e manter a fila em caso de falha.

## Publicar e conferir

1. Fazer backup do site atual e extrair o conteÃºdo do ZIP diretamente em **public_html**, com `index.html`, `_astro`, `assets` e `api` na raiz. NÃ£o colocar uma pasta `dist` entre a raiz e os arquivos.
2. Usar PHP 8.3 ou superior disponÃ­vel no plano. A Hostinger precisa permitir ao PHP criar uma pasta no diretÃ³rio pai de public_html.
3. Limpar o cache da CDN e abrir o domÃ­nio principal. PublicaÃ§Ãµes serÃ¡ a pÃ¡gina inicial; a oferta estarÃ¡ em `/processo-comercial/`.
4. Enviar uma solicitaÃ§Ã£o identificada como teste, com seus prÃ³prios dados. Confirmar a mensagem de recebimento no site.
5. Conferir o email comercial, inclusive spam. A aceitaÃ§Ã£o por `mail()` nÃ£o comprova entrega na caixa postal. Se nÃ£o chegar, verificar o serviÃ§o de envio PHP com a Hostinger e configurar SMTP autenticado no servidor, sem colocar senhas no GitHub ou no frontend.
6. No Gerenciador de arquivos, subir um nÃ­vel acima de public_html e conferir **.poliniza-site-data**. O arquivo `lead-UUID.json` deve conter o registro do teste. Depois, excluir apenas esse registro de teste.

NÃ£o utilizar um serviÃ§o de hospedagem exclusivamente estÃ¡tica para receber esse formulÃ¡rio: o endpoint exige PHP. A prÃ©via local da interface nÃ£o comprova entrega de emails na Hostinger.

## Como acompanhar os contatos

Os avisos trazem os dados necessÃ¡rios ao atendimento e um protocolo. Conferir tambÃ©m a pasta privada regularmente, especialmente se houver qualquer falha de email. Os arquivos JSON podem ser baixados pelo Gerenciador de arquivos e abertos localmente; nÃ£o hÃ¡ painel pÃºblico de contatos nesta versÃ£o.

- `crmDelivery: not_connected`: ainda nÃ£o enviado ao CRM.
- `notification: accepted_by_mail_transport`: o serviÃ§o de email aceitou a tentativa; nÃ£o confirma leitura ou entrega final.
- `notification: not_confirmed`: verificar o registro e entrar em contato diretamente.

**Nunca mover .poliniza-site-data para public_html nem enviÃ¡-la ao GitHub ou ao Drive junto do site.** Ela contÃ©m dados pessoais. O pacote fornecido contÃ©m somente cÃ³digo pÃºblico, sem solicitaÃ§Ãµes.

## ProteÃ§Ãµes e retenÃ§Ã£o

ValidaÃ§Ã£o no servidor, verificaÃ§Ã£o de origem, campo antispam, limite de tamanho, dez novos registros por IP por hora e duzentos por dia no total. Repetir o mesmo envio nÃ£o cria registros duplicados. Esses limites podem ser revisados conforme o trÃ¡fego real.

O endereÃ§o IP Ã© usado para gerar um identificador temporÃ¡rio de limite, sem ser gravado em texto claro no registro do contato. A limpeza periÃ³dica, executada quando hÃ¡ novos registros, remove solicitaÃ§Ãµes com mais de nove meses e controles de limite antigos. SolicitaÃ§Ãµes de exclusÃ£o devem ser atendidas tambÃ©m nos emails recebidos e em eventuais cÃ³pias mantidas pela equipe. Para um prazo de limpeza independente de novos envios, configurar uma tarefa agendada no servidor.

Os testes locais verificaram 24 situaÃ§Ãµes de sucesso, repetiÃ§Ã£o e falha, com emails desativados. A entrega real de email e as permissÃµes da conta Hostinger continuam dependendo da conferÃªncia acima.
