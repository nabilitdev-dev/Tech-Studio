<?php
// Receives the inquiry form and hands it to Resend. Runs on Hetzner Webhosting.
// Settings live in config.php next to this file, on the server only (see README).
declare(strict_types=1);

// Same ids and names as src/lib/packages.ts, checked in tests/inquiry.spec.ts.
const PACKAGES = ['' => 'Noch offen', 'basic' => 'Basic', 'business' => 'Business', 'enterprise' => 'Enterprise'];

function field(string $key): string
{
    $value = $_POST[$key] ?? '';
    return is_string($value) ? trim(str_replace("\r\n", "\n", $value)) : '';
}

function answer(int $status, string $message): never
{
    http_response_code($status);
    header('Cache-Control: no-store');
    if (str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json')) {
        header('Content-Type: application/json; charset=utf-8');
        exit(json_encode(['ok' => $status === 200, 'message' => $message], JSON_UNESCAPED_UNICODE));
    }
    // Shown only without JavaScript. The browser keeps the form values when going back.
    header('Content-Type: text/html; charset=utf-8');
    $title = $status === 200 ? 'Vielen Dank.' : 'Das hat nicht geklappt.';
    $next = $status === 200 ? '<a href="../">Zur Startseite</a>' : 'Über „Zurück“ im Browser kommst du wieder zum Formular.';
    exit('<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width">'
        . '<meta name="robots" content="noindex"><title>Projektanfrage – Amin Studio</title>'
        . '<body style="font:18px/1.6 system-ui;max-width:36rem;margin:15vh auto;padding:0 24px">'
        . "<h1>$title</h1><p>$message</p><p>$next</p>");
}

function sendInquiry(string $name, string $email, string $package, string $idea): void
{
    $config = is_file(__DIR__ . '/config.php') ? require __DIR__ . '/config.php' : [];
    if (empty($config['resend_api_key']) || empty($config['contact_to'])) {
        throw new RuntimeException('config.php is missing or incomplete');
    }
    $request = curl_init($config['api_url'] ?? 'https://api.resend.com/emails');
    curl_setopt_array($request, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 8,
        CURLOPT_TIMEOUT => 12,
        CURLOPT_HTTPHEADER => ['Authorization: Bearer ' . $config['resend_api_key'], 'Content-Type: application/json'],
        CURLOPT_POSTFIELDS => json_encode([
            // Without a verified domain, Resend only delivers from this address to the account owner.
            'from' => ($config['contact_from'] ?? '') ?: 'Amin Studio <onboarding@resend.dev>',
            'to' => $config['contact_to'],
            'reply_to' => $email,
            'subject' => 'Projektanfrage · ' . $package,
            'text' => "Name: $name\nE-Mail: $email\nPaket: $package\n\n$idea",
        ], JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE),
    ]);
    $body = curl_exec($request);
    $status = curl_getinfo($request, CURLINFO_RESPONSE_CODE);
    if ($body === false || $status < 200 || $status > 299) {
        throw new RuntimeException("Resend answered $status: " . ($body === false ? curl_error($request) : $body));
    }
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    http_response_code(405);
    exit;
}

[$name, $email, $package, $idea] = [field('name'), field('email'), field('paket'), field('idee')];
$valid = preg_match('/^[^\r\n]{1,100}$/Du', $name)
    && strlen($email) <= 254 && preg_match('/^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]+$/Du', $email)
    && preg_match('/^.{1,5000}$/Dsu', $idea) && isset(PACKAGES[$package]);
if (!$valid) {
    answer(400, 'Prüfe bitte deinen Namen, deine E-Mail-Adresse, die Paketauswahl und deine Projektidee.');
}

try {
    sendInquiry($name, $email, PACKAGES[$package], $idea);
} catch (Throwable $error) {
    error_log('Inquiry was not sent: ' . $error->getMessage());
    answer(503, 'Deine Anfrage konnte nicht versendet werden. Bitte versuche es später noch einmal.');
}
answer(200, 'Vielen Dank! Deine Anfrage ist angekommen. Ich melde mich persönlich bei dir.');
