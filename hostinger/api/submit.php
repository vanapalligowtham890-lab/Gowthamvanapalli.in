<?php
declare(strict_types=1);

const RECIPIENT_EMAIL = 'vanapalligowtham890@gmail.com';
const MAX_BODY_BYTES = 16384;
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW = 600;

header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');
header('Referrer-Policy: strict-origin-when-cross-origin');
header('Cache-Control: no-store');
header('Content-Type: application/json; charset=utf-8');

function jsonReply(int $status, array $payload, array $extraHeaders = []): never {
  http_response_code($status);
  foreach ($extraHeaders as $key => $val) {
    header($key . ': ' . $val);
  }
  echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
  exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
  header('Allow: POST');
  jsonReply(405, ['error' => 'Method not allowed']);
}

$kind = ($_GET['kind'] ?? 'contact') === 'build' ? 'build' : 'contact';
$storageDir = dirname(__DIR__) . '/storage';
if (!is_dir($storageDir) && !@mkdir($storageDir, 0750, true) && !is_dir($storageDir)) {
  jsonReply(500, ['error' => 'Could not initialize storage']);
}

function clientIp(): string {
  $remote = (string)($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0');
  if (in_array($remote, ['127.0.0.1', '::1', '::ffff:127.0.0.1'], true) && isset($_SERVER['HTTP_X_FORWARDED_FOR'])) {
    $parts = array_filter(array_map('trim', explode(',', (string)$_SERVER['HTTP_X_FORWARDED_FOR'])));
    $last = end($parts);
    if ($last && filter_var($last, FILTER_VALIDATE_IP)) {
      return $last;
    }
  }
  return filter_var($remote, FILTER_VALIDATE_IP) ? $remote : '0.0.0.0';
}

function checkRateLimit(string $storageDir, string $ip): void {
  $rlDir = $storageDir . '/ratelimit';
  if (!is_dir($rlDir)) {
    @mkdir($rlDir, 0750, true);
  }
  $file = $rlDir . '/' . hash('sha256', $ip) . '.json';
  $now = time();
  $fh = @fopen($file, 'c+');
  if (!$fh) {
    return;
  }
  try {
    flock($fh, LOCK_EX);
    $raw = stream_get_contents($fh);
    $state = is_string($raw) && $raw !== '' ? json_decode($raw, true) : null;
    if (!is_array($state) || !isset($state['resetAt'], $state['count']) || (int)$state['resetAt'] <= $now) {
      $state = ['count' => 0, 'resetAt' => $now + RATE_LIMIT_WINDOW];
    }
    $state['count'] = (int)$state['count'] + 1;
    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, json_encode($state));
    fflush($fh);
    if ($state['count'] > RATE_LIMIT_MAX) {
      $retryAfter = max(1, (int)$state['resetAt'] - $now);
      flock($fh, LOCK_UN);
      fclose($fh);
      jsonReply(429, ['error' => 'Too many submissions. Please try again later.'], ['Retry-After' => (string)$retryAfter]);
    }
    flock($fh, LOCK_UN);
  } finally {
    if (is_resource($fh)) {
      fclose($fh);
    }
  }
}

checkRateLimit($storageDir, clientIp());

$contentType = strtolower((string)($_SERVER['CONTENT_TYPE'] ?? $_SERVER['HTTP_CONTENT_TYPE'] ?? ''));
if (!str_starts_with($contentType, 'application/json')) {
  jsonReply(415, ['error' => 'JSON required']);
}

$contentLength = isset($_SERVER['CONTENT_LENGTH']) ? (int)$_SERVER['CONTENT_LENGTH'] : 0;
if ($contentLength > MAX_BODY_BYTES) {
  jsonReply(413, ['error' => 'Message too large']);
}

$raw = file_get_contents('php://input', false, null, 0, MAX_BODY_BYTES + 1);
if (!is_string($raw)) {
  jsonReply(400, ['error' => 'Invalid request body']);
}
if (strlen($raw) > MAX_BODY_BYTES) {
  jsonReply(413, ['error' => 'Message too large']);
}

$input = json_decode($raw, true);
if (!is_array($input) || array_is_list($input)) {
  jsonReply(400, ['error' => 'Invalid JSON payload']);
}

if (!empty(trim((string)($input['company'] ?? ''))) || !empty(trim((string)($input['website'] ?? '')))) {
  jsonReply(422, ['error' => 'Invalid form fields']);
}

$field = static fn(string $key): string => isset($input[$key]) && is_string($input[$key]) ? trim($input[$key]) : '';

$name = $field('name');
$email = $field($kind === 'contact' ? 'email' : 'contact');
$message = $field($kind === 'contact' ? 'message' : 'idea');
$context = $field('context');

$hasCtrl = static fn(string $s): bool => preg_match('/[\x00-\x1F\x7F]/', $s) === 1;
$hasBadMsgCtrl = static fn(string $s): bool => preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', $s) === 1;

if (
  $name === '' || mb_strlen($name) > 120 || $hasCtrl($name) ||
  $email === '' || mb_strlen($email) > 254 || $hasCtrl($email) || !filter_var($email, FILTER_VALIDATE_EMAIL) ||
  $message === '' || mb_strlen($message) > 5000 || $hasBadMsgCtrl($message) ||
  mb_strlen($context) > 120 || $hasCtrl($context)
) {
  jsonReply(422, ['error' => 'Please check your name, email and message fields.']);
}

function uuidv4(): string {
  $b = random_bytes(16);
  $b[6] = chr((ord($b[6]) & 0x0f) | 0x40);
  $b[8] = chr((ord($b[8]) & 0x3f) | 0x80);
  return vsprintf('%s%s-%s-%s-%s-%s%s%s', str_split(bin2hex($b), 4));
}

$id = uuidv4();
$received = gmdate('Y-m-d\TH:i:s\Z');
$inquiry = [
  'id' => $id,
  'kind' => $kind,
  'name' => $name,
  'email' => $email,
  'message' => $message,
  'context' => $context,
  'received' => $received,
];

function saveInquiry(string $storageDir, array $inquiry): void {
  if (class_exists('PDO') && in_array('sqlite', PDO::getAvailableDrivers(), true)) {
    $pdo = new PDO('sqlite:' . $storageDir . '/inquiries.sqlite');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->exec('CREATE TABLE IF NOT EXISTS inquiries (id TEXT PRIMARY KEY, kind TEXT, name TEXT, email TEXT, message TEXT, context TEXT, received TEXT)');
    $stmt = $pdo->prepare('INSERT INTO inquiries (id, kind, name, email, message, context, received) VALUES (?, ?, ?, ?, ?, ?, ?)');
    $stmt->execute([$inquiry['id'], $inquiry['kind'], $inquiry['name'], $inquiry['email'], $inquiry['message'], $inquiry['context'], $inquiry['received']]);
    return;
  }
  $line = json_encode($inquiry, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n";
  file_put_contents($storageDir . '/inquiries.ndjson', $line, FILE_APPEND | LOCK_EX);
}

try {
  saveInquiry($storageDir, $inquiry);
} catch (Throwable) {
  jsonReply(500, ['error' => 'Could not save the submission']);
}

function loadMailConfig(): array {
  $user = getenv('GMAIL_USER') ?: '';
  $pass = getenv('GMAIL_APP_PASSWORD') ?: '';

  $envCandidates = [
    dirname(__DIR__, 2) . '/GowthamPortfolio/mail.env',
    dirname(__DIR__, 2) . '/.env',
    dirname(__DIR__) . '/mail.env',
    dirname(__DIR__) . '/.env',
  ];
  foreach ($envCandidates as $envFile) {
    if ($pass !== '') {
      break;
    }
    if (is_file($envFile) && is_readable($envFile)) {
      $lines = file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: [];
      foreach ($lines as $line) {
        $trim = trim($line);
        if ($trim === '' || str_starts_with($trim, '#') || !str_contains($trim, '=')) {
          continue;
        }
        [$k, $v] = explode('=', $trim, 2);
        $k = trim($k);
        $v = trim($v, " \t\n\r\0\x0B\"'");
        if ($k === 'GMAIL_USER' && $user === '') {
          $user = $v;
        } elseif ($k === 'GMAIL_APP_PASSWORD' && $pass === '') {
          $pass = $v;
        }
      }
    }
  }

  $phpConfig = __DIR__ . '/mail-config.php';
  if ($pass === '' && is_file($phpConfig) && is_readable($phpConfig)) {
    $cfg = include $phpConfig;
    if (is_array($cfg)) {
      if ($user === '' && !empty($cfg['user'])) {
        $user = (string)$cfg['user'];
      }
      if (!empty($cfg['password'])) {
        $pass = (string)$cfg['password'];
      }
    }
  }

  return [
    'user' => $user !== '' ? $user : RECIPIENT_EMAIL,
    'password' => preg_replace('/\s+/', '', $pass),
  ];
}

function smtpRead($sock): string {
  $out = '';
  while (($line = fgets($sock, 515)) !== false) {
    $out .= $line;
    if (strlen($line) < 4 || $line[3] === ' ') {
      break;
    }
  }
  return $out;
}

function smtpCmd($sock, string $cmd, array $expectCodes): bool {
  fwrite($sock, $cmd . "\r\n");
  $resp = smtpRead($sock);
  $code = (int)substr($resp, 0, 3);
  return in_array($code, $expectCodes, true);
}

function sendViaGmailSmtp(array $inquiry): bool {
  $cfg = loadMailConfig();
  if ($cfg['password'] === '' || str_contains($cfg['password'], 'YOUR_16_CHAR')) {
    return false;
  }

  $sock = @stream_socket_client(
    'ssl://smtp.gmail.com:465',
    $errno,
    $errstr,
    12,
    STREAM_CLIENT_CONNECT
  );
  if (!$sock) {
    return false;
  }
  stream_set_timeout($sock, 12);
  try {
    $greeting = smtpRead($sock);
    if ((int)substr($greeting, 0, 3) !== 220) {
      return false;
    }
    $host = preg_replace('/[^a-zA-Z0-9.-]/', '', (string)($_SERVER['SERVER_NAME'] ?? 'gowthamvanapalli.in')) ?: 'gowthamvanapalli.in';
    if (!smtpCmd($sock, 'EHLO ' . $host, [250])) return false;
    if (!smtpCmd($sock, 'AUTH LOGIN', [334])) return false;
    if (!smtpCmd($sock, base64_encode($cfg['user']), [334])) return false;
    if (!smtpCmd($sock, base64_encode($cfg['password']), [235])) return false;
    if (!smtpCmd($sock, 'MAIL FROM:<' . $cfg['user'] . '>', [250])) return false;
    if (!smtpCmd($sock, 'RCPT TO:<' . RECIPIENT_EMAIL . '>', [250, 251])) return false;
    if (!smtpCmd($sock, 'DATA', [354])) return false;

    $safeReplyName = trim((string)preg_replace('/[\r\n\x00-\x1F\x7F"<>]/', ' ', $inquiry['name']));
    $subject = $inquiry['kind'] === 'contact' ? 'New portfolio contact enquiry' : 'New portfolio project brief';
    $bodyLines = [
      $inquiry['kind'] === 'contact' ? 'CONTACT ENQUIRY' : 'BUILD WITH ME — PROJECT BRIEF',
      '',
      'Name: ' . $inquiry['name'],
      'Email: ' . $inquiry['email'],
      'Context: ' . ($inquiry['context'] !== '' ? $inquiry['context'] : 'Not specified'),
      'Received: ' . $inquiry['received'],
      '',
      'Message:',
      str_replace(["\r\n", "\r"], "\n", $inquiry['message']),
      '',
      'Reference: ' . $inquiry['id'],
    ];
    $body = implode("\r\n", $bodyLines);
    $body = preg_replace('/^\./m', '..', $body);

    $headers = [
      'From: Gowtham Portfolio <' . $cfg['user'] . '>',
      'To: <' . RECIPIENT_EMAIL . '>',
      'Reply-To: ' . ($safeReplyName !== '' ? '"' . $safeReplyName . '" ' : '') . '<' . $inquiry['email'] . '>',
      'Subject: ' . $subject,
      'Message-ID: <' . $inquiry['id'] . '@gowthamvanapalli.in>',
      'Date: ' . gmdate(DATE_RFC2822),
      'MIME-Version: 1.0',
      'Content-Type: text/plain; charset=UTF-8',
      'Content-Transfer-Encoding: 8bit',
    ];
    $rawMsg = implode("\r\n", $headers) . "\r\n\r\n" . $body . "\r\n.";
    if (!smtpCmd($sock, $rawMsg, [250])) return false;
    @smtpCmd($sock, 'QUIT', [221]);
    return true;
  } finally {
    fclose($sock);
  }
}

$sent = false;
try {
  $sent = sendViaGmailSmtp($inquiry);
} catch (Throwable) {
  $sent = false;
}

jsonReply(201, [
  'id' => $id,
  'delivery' => $sent ? 'sent' : 'queued',
]);
