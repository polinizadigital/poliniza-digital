<?php
declare(strict_types=1);
// PHP 8.1+. No CRM credentials or personal data are stored in public_html.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $body): never {
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}
function clean_text(mixed $value, int $max, bool $required = false): string {
    if (!is_string($value)) $value = '';
    $value = trim(str_replace("\0", '', $value));
    $length = function_exists('mb_strlen') ? mb_strlen($value, 'UTF-8') : strlen($value);
    if ($length > $max || ($required && $length < 2)) respond(422, ['message' => 'Confira os campos obrigatÃ³rios e os limites de texto.']);
    return $value;
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { header('Allow: POST'); respond(405, ['message' => 'Use o formulÃ¡rio do site para enviar uma solicitaÃ§Ã£o.']); }
$allowed = ['https://polinizadigital.com.br', 'https://www.polinizadigital.com.br'];
if (getenv('POLINIZA_TEST_ORIGIN')) $allowed[] = getenv('POLINIZA_TEST_ORIGIN');
if (!in_array($_SERVER['HTTP_ORIGIN'] ?? '', $allowed, true)) respond(403, ['message' => 'Envie a solicitaÃ§Ã£o pelo site da Poliniza.']);
if (!str_starts_with(strtolower($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json')) respond(415, ['message' => 'Formato de envio invÃ¡lido.']);
if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 12000) respond(413, ['message' => 'Reduza o tamanho da mensagem.']);
$raw = file_get_contents('php://input', false, null, 0, 12001);
if ($raw === false || strlen($raw) > 12000) respond(413, ['message' => 'Mensagem muito longa.']);
$input = json_decode($raw, true);
if (!is_array($input)) respond(400, ['message' => 'NÃ£o foi possÃ­vel ler o formulÃ¡rio.']);
if (!empty($input['website'])) respond(200, ['accepted' => true]);
if (($input['contactPermission'] ?? null) !== true) respond(422, ['message' => 'Autorize o contato para enviar a solicitaÃ§Ã£o.']);
$id = $input['requestId'] ?? '';
if (!is_string($id) || !preg_match('/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i', $id)) respond(422, ['message' => 'Recarregue a pÃ¡gina e tente novamente.']);
$email = clean_text($input['email'] ?? '', 254, true);
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $email)) respond(422, ['message' => 'Informe um e-mail vÃ¡lido.']);
$phone = preg_replace('/\D/', '', clean_text($input['phone'] ?? '', 25, true));
if (strlen($phone) < 10 || strlen($phone) > 15) respond(422, ['message' => 'Informe um WhatsApp vÃ¡lido com DDD.']);
$payload = ['name' => clean_text($input['name'] ?? '', 120, true), 'company' => clean_text($input['company'] ?? '', 160, true), 'email' => $email, 'phone' => $phone, 'interest' => clean_text($input['interest'] ?? '', 120, true), 'message' => clean_text($input['message'] ?? '', 1800), 'contactPermission' => true];
$path = clean_text($input['landingPath'] ?? '/', 250);
$payload['landingPath'] = str_starts_with($path, '/') ? explode('?', $path)[0] : '/';
$payload['tracking'] = [];
foreach (['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as $key) {
    if (isset($input['tracking'][$key])) $payload['tracking'][$key] = clean_text($input['tracking'][$key], 120);
}
$fingerprint = hash('sha256', json_encode($payload, JSON_UNESCAPED_UNICODE));
try {
    $storage = dirname(__DIR__, 2) . DIRECTORY_SEPARATOR . '.poliniza-site-data';
    if (!is_dir($storage) && !mkdir($storage, 0700, true)) throw new RuntimeException('storage');
    $storage = realpath($storage);
    $public = realpath(dirname(__DIR__));
    if (!$storage || !$public || str_starts_with(str_replace('\\', '/', $storage) . '/', str_replace('\\', '/', $public) . '/')) throw new RuntimeException('unsafe storage');
    $lock = fopen($storage . '/.lock', 'c+');
    if (!$lock || !flock($lock, LOCK_EX)) throw new RuntimeException('lock');
    $file = $storage . '/lead-' . strtolower($id) . '.json';
    if (is_file($file)) {
        $existing = json_decode(file_get_contents($file), true);
        if (($existing['fingerprint'] ?? '') !== $fingerprint) respond(409, ['message' => 'Os dados foram alterados. Recarregue a pÃ¡gina antes de reenviar.']);
        respond(200, ['accepted' => true]);
    }
    $saltFile = $storage . '/.salt';
    if (!is_file($saltFile)) { if (file_put_contents($saltFile, bin2hex(random_bytes(32)), LOCK_EX) === false) throw new RuntimeException('salt'); chmod($saltFile, 0600); }
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $rateKey = hash_hmac('sha256', $ip . gmdate('Y-m-d-H'), file_get_contents($saltFile));
    $rateFile = $storage . '/rate-' . $rateKey;
    $dailyFile = $storage . '/daily-' . gmdate('Y-m-d');
    $count = is_file($rateFile) ? (int)file_get_contents($rateFile) : 0;
    $daily = is_file($dailyFile) ? (int)file_get_contents($dailyFile) : 0;
    if ($count >= 10 || $daily >= 200) { header('Retry-After: 3600'); respond(429, ['message' => 'Limite temporÃ¡rio de solicitaÃ§Ãµes. Tente mais tarde ou fale pelo WhatsApp.']); }
    $record = ['id' => $id, 'createdAt' => gmdate('c'), 'source' => 'Site Poliniza', 'status' => 'awaiting_contact', 'crmDelivery' => 'not_connected', 'fingerprint' => $fingerprint, 'data' => $payload];
    if (file_put_contents($file, json_encode($record, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT), LOCK_EX) === false) throw new RuntimeException('write');
    chmod($file, 0600);
    file_put_contents($rateFile, (string)($count + 1), LOCK_EX);
    file_put_contents($dailyFile, (string)($daily + 1), LOCK_EX);
    chmod($rateFile, 0600); chmod($dailyFile, 0600);
    // Bound retention to the nine-month period declared in the privacy policy.
    $gc = $storage . '/.gc';
    if (!is_file($gc) || filemtime($gc) < time() - 86400) {
        $cutoff = (new DateTimeImmutable('now', new DateTimeZone('UTC')))->modify('-9 months')->getTimestamp();
        $removed = 0;
        foreach (glob($storage . '/lead-*.json') ?: [] as $old) if (filemtime($old) < $cutoff && $removed++ < 2000) unlink($old);
        foreach (array_merge(glob($storage . '/rate-*') ?: [], glob($storage . '/daily-*') ?: []) as $old) if (filemtime($old) < time() - 172800) unlink($old);
        file_put_contents($gc, gmdate('c'));
    }
    flock($lock, LOCK_UN); fclose($lock);
    $mailBody = "Nova solicitaÃ§Ã£o do site Poliniza\nProtocolo: {$id}\n\n";
    foreach (['name'=>'Nome','company'=>'Empresa','phone'=>'WhatsApp','email'=>'E-mail','interest'=>'Interesse','message'=>'Mensagem'] as $key=>$label) $mailBody .= $label . ': ' . $payload[$key] . "\n";
    $sent = false;
    if (getenv('POLINIZA_DISABLE_MAIL') !== '1' && function_exists('mail')) {
        try { $sent = @mail('comercial@agenciapoliniza.com.br', 'Nova solicitacao - Site Poliniza', $mailBody, ['From'=>'Site Poliniza <nao-responda@polinizadigital.com.br>', 'Reply-To'=>$email, 'Content-Type'=>'text/plain; charset=UTF-8']); } catch (Throwable $error) { $sent = false; }
    }
    $record['notification'] = $sent ? 'accepted_by_mail_transport' : 'not_confirmed';
    file_put_contents($file, json_encode($record, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT), LOCK_EX);
    respond(200, ['accepted' => true]);
} catch (Throwable $error) {
    error_log('Poliniza form: could not persist request.');
    respond(503, ['message' => 'NÃ£o foi possÃ­vel receber agora. Tente novamente ou fale pelo WhatsApp.']);
}
