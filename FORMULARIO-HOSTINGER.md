# Formulário independente — operação na Hostinger

Versão de 25/12/2026. Avisos autorizados por Dan para **comercial@agenciapoliniza.com.br**.

## O que funciona nesta versão

O formulário da landing e da página Contato envia nome, empresa, WhatsApp, email, interesse, mensagem e autorização para `/api/solicitacao.php`. O servidor grava primeiro e depois tenta notificar o email comercial. A confirmação ao visitante significa que o registro foi salvo. O horário da reunião será combinado no atendimento.

O CRM está desconectado enquanto a VPS estiver fora do ar. Nenhuma solicitação é apresentada como entregue ao CRM. A próxima integração deverá usar um endpoint autenticado no servidor, confirmar a criação e manter a fila em caso de falha.

## Publicar e conferir

1. Fazer backup do site atual e extrair o conteúdo do ZIP diretamente em **public_html**, com `index.html`, `_astro`, `assets` e `api` na raiz. Não colocar uma pasta `dist` entre a raiz e os arquivos.
2. Usar PHP 8.3 ou superior disponível no plano. A Hostinger precisa permitir ao PHP criar uma pasta no diretório pai de public_html.
3. Limpar o cache da CDN e abrir o domínio principal. Publicações será a página inicial; a oferta estará em `/processo-comercial/`.
4. Enviar uma solicitação identificada como teste, com seus próprios dados. Confirmar a mensagem de recebimento no site.
5. Conferir o email comercial, inclusive spam. A aceitação por `mail()` não comprova entrega na caixa postal. Se não chegar, verificar o serviço de envio PHP com a Hostinger e configurar SMTP autenticado no servidor, sem colocar senhas no GitHub ou no frontend.
6. No Gerenciador de arquivos, subir um nível acima de public_html e conferir **.poliniza-site-data**. O arquivo `lead-UUID.json` deve conter o registro do teste. Depois, excluir apenas esse registro de teste.

Não utilizar um serviço de hospedagem exclusivamente estática para receber esse formulário: o endpoint exige PHP. A prévia local da interface não comprova entrega de emails na Hostinger.

## Como acompanhar os contatos

Os avisos trazem os dados necessários ao atendimento e um protocolo. Conferir também a pasta privada regularmente, especialmente se houver qualquer falha de email. Os arquivos JSON podem ser baixados pelo Gerenciador de arquivos e abertos localmente; não há painel público de contatos nesta versão.

- `crmDelivery: not_connected`: ainda não enviado ao CRM.
- `notification: accepted_by_mail_transport`: o serviço de email aceitou a tentativa; não confirma leitura ou entrega final.
- `notification: not_confirmed`: verificar o registro e entrar em contato diretamente.

**Nunca mover .poliniza-site-data para public_html nem enviá-la ao GitHub ou ao Drive junto do site.** Ela contém dados pessoais. O pacote fornecido contém somente código público, sem solicitações.

## Proteções e retenção

Validação no servidor, verificação de origem, campo antispam, limite de tamanho, dez novos registros por IP por hora e duzentos por dia no total. Repetir o mesmo envio não cria registros duplicados. Esses limites podem ser revisados conforme o tráfego real.

O endereço IP é usado para gerar um identificador temporário de limite, sem ser gravado em texto claro no registro do contato. A limpeza periódica, executada quando há novos registros, remove solicitações com mais de nove meses e controles de limite antigos. Solicitações de exclusão devem ser atendidas também nos emails recebidos e em eventuais cópias mantidas pela equipe. Para um prazo de limpeza independente de novos envios, configurar uma tarefa agendada no servidor.

Os testes locais verificaram 24 situações de sucesso, repetição e falha, com emails desativados. A entrega real de email e as permissões da conta Hostinger continuam dependendo da conferência acima.
