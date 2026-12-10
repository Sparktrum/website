<?php
// Contact form → email, sent by this server (cPanel). The form in src/components/contact-footer.jsx posts JSON here.

const TO = 'contact@sparktrum.com';
const FROM = 'contact@sparktrum.com';   // must be an address on this domain, or mail gets flagged as spam
const MAX_PER_HOUR = 5;                 // per visitor IP

header('Content-Type: application/json');

function reply($ok, $message = '', $code = 200) {
    http_response_code($code);
    echo json_encode(['success' => $ok, 'message' => $message]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') reply(false, 'POST only', 405);

$in = json_decode(file_get_contents('php://input'), true);
if (!is_array($in)) reply(false, 'Bad request', 400);

$field = function ($k, $max) use ($in) {
    return mb_substr(trim((string)($in[$k] ?? '')), 0, $max);
};
$name    = $field('name', 100);
$company = $field('company', 150);
$email   = $field('email', 200);
$scope   = $field('scope', 100);
$budget  = $field('budget', 50);
$message = $field('message', 5000);
$page    = $field('page', 300);

// Spam trap: the hidden "_honey" field is invisible to people, so anything in it is a bot.
// Pretend it worked so the bot doesn't retry.
if ($field('_honey', 200) !== '') reply(true);

if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    reply(false, 'Please fill in your name, a valid email and a message.', 422);
}
// Too many links is the classic spam signature.
if (preg_match_all('~https?://~i', $message) > 3) reply(false, 'Please remove some links and try again.', 422);

// Rate limit per IP. ponytail: one small file per IP in the temp dir; fine at this traffic.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$log = sys_get_temp_dir() . '/sparktrum-contact-' . md5($ip);
$hits = array_filter(
    is_file($log) ? array_map('intval', file($log, FILE_IGNORE_NEW_LINES)) : [],
    function ($t) { return $t > time() - 3600; }
);
if (count($hits) >= MAX_PER_HOUR) reply(false, 'Too many messages. Please email us directly.', 429);
$hits[] = time();
file_put_contents($log, implode("\n", $hits));

// Newlines in a header would let someone add their own headers (e.g. extra recipients).
$oneLine = function ($s) { return preg_replace('/[\r\n]+/', ' ', $s); };

$subject = $oneLine('New enquiry: ' . ($scope ?: 'Website') . ($company ? " — $company" : ''));
$body = "New enquiry from sparktrum.com\n\n"
      . "Name:     $name\n"
      . "Company:  $company\n"
      . "Email:    $email\n"
      . "Work:     $scope\n"
      . "Budget:   $budget\n"
      . "Page:     $page\n"
      . "IP:       $ip\n\n"
      . "Message:\n$message\n";

$headers = implode("\r\n", [
    'From: Sparktrum Website <' . FROM . '>',
    'Reply-To: ' . $oneLine($name) . ' <' . $email . '>',
    'Content-Type: text/plain; charset=UTF-8',
]);

$sent = mail(TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers, '-f' . FROM);
if (!$sent) reply(false, 'Could not send right now. Please email us directly.', 500);

reply(true);
