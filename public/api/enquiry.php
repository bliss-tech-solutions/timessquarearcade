<?php
/**
 * Times Square Arcade Group — website enquiry handler
 * ---------------------------------------------------
 * Receives JSON from the React forms and emails it to the sales team.
 * Works on BigRock Linux (cPanel) hosting with PHP's built-in mail().
 *
 * Every lead is ALSO appended to api/_leads/leads.csv (blocked from the web)
 * so nothing is lost if an email bounces or lands in spam.
 */

/* ======================= CONFIGURATION ======================= */

// Who receives the enquiries
$RECIPIENTS = [
    'info@timessquarearcadegroup.com',
    'sales@timessquarearcadegroup.com',
];

// "From" address. MUST be an address on this domain (create it in cPanel →
// Email Accounts, e.g. noreply@timessquarearcadegroup.com), otherwise many
// mail servers (Gmail, Outlook) will reject or spam the message.
$FROM_EMAIL = 'noreply@timessquarearcadegroup.com';
$FROM_NAME  = 'Times Group Website';

// Domains allowed to post to this script (add your final domain here)
$ALLOWED_ORIGINS = [
    'https://timessquarearcadegroup.com',
    'https://www.timessquarearcadegroup.com',
    'http://timessquarearcadegroup.com',
    'http://www.timessquarearcadegroup.com',
];

// Send a thank-you email to the visitor (only if they gave an email)
$SEND_AUTOREPLY = true;

// Keep a CSV backup of every lead
$LOG_LEADS = true;

// Max submissions per IP address per 10 minutes
$RATE_LIMIT = 5;

/* ============================================================= */

// Fallbacks in case the mbstring extension is disabled on the server
if (!function_exists('mb_substr')) {
    function mb_substr($s, $start, $len = null) { return $len === null ? substr($s, $start) : substr($s, $start, $len); }
}
if (!function_exists('mb_strlen')) {
    function mb_strlen($s) { return strlen($s); }
}

date_default_timezone_set('Asia/Kolkata');

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function respond(int $code, array $body): void
{
    http_response_code($code);
    echo json_encode($body);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, ['ok' => false, 'error' => 'Method not allowed']);
}

// Block cross-site posts (browsers always send Origin on fetch POST)
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $host = $_SERVER['HTTP_HOST'] ?? '';
    $sameHost = $host !== '' && parse_url($origin, PHP_URL_HOST) === preg_replace('/:\d+$/', '', $host);
    if (!$sameHost && !in_array($origin, $ALLOWED_ORIGINS, true)) {
        respond(403, ['ok' => false, 'error' => 'Origin not allowed']);
    }
}

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    $data = $_POST;
}

/** Single-line field: strip tags and any header-injection characters. */
function line($v, int $max = 200): string
{
    $v = is_scalar($v) ? (string) $v : '';
    $v = strip_tags($v);
    $v = preg_replace('/[\r\n\t\0]+/', ' ', $v);
    return mb_substr(trim($v), 0, $max);
}

/** Multi-line field. */
function block($v, int $max = 3000): string
{
    $v = is_scalar($v) ? (string) $v : '';
    $v = strip_tags($v);
    $v = str_replace("\0", '', $v);
    return mb_substr(trim($v), 0, $max);
}

// Honeypot + time trap: bots fill hidden fields or submit instantly.
// Pretend success so they don't retry.
if (!empty($data['website']) || (isset($data['elapsed']) && (int) $data['elapsed'] < 1500)) {
    respond(200, ['ok' => true]);
}

$kind       = line($data['kind'] ?? 'enquiry', 30);
$name       = line($data['name'] ?? '', 80);
$phone      = line($data['phone'] ?? '', 25);
$email      = line($data['email'] ?? '', 120);
$project    = line($data['project'] ?? '', 80);
$intent     = line($data['intent'] ?? '', 80);
$country    = line($data['country'] ?? '', 80);
$position   = line($data['position'] ?? '', 120);
$experience = line($data['experience'] ?? '', 20);
$message    = block($data['message'] ?? '');
$page       = line($data['page'] ?? '', 300);

// Validation
$digits = preg_replace('/\D/', '', $phone);
if (mb_strlen($name) < 2) {
    respond(422, ['ok' => false, 'error' => 'Please enter your name']);
}
if (strlen($digits) < 10 || strlen($digits) > 15) {
    respond(422, ['ok' => false, 'error' => 'Please enter a valid phone number']);
}
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, ['ok' => false, 'error' => 'Please enter a valid email']);
}

// Simple per-IP rate limit
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/tsag_rate_' . md5($ip);
$now = time();
$hits = [];
if (is_file($rateFile)) {
    $hits = array_filter(
        array_map('intval', explode(',', (string) file_get_contents($rateFile))),
        fn($t) => $t > $now - 600
    );
}
if (count($hits) >= $RATE_LIMIT) {
    respond(429, ['ok' => false, 'error' => 'Too many requests, please try again later']);
}
$hits[] = $now;
@file_put_contents($rateFile, implode(',', $hits));

// ---------------------------------------------------------------------------
// Build the email
// ---------------------------------------------------------------------------

$labels = [
    'enquiry'    => 'Website Enquiry',
    'site-visit' => 'Site Visit Request',
    'callback'   => 'Call Back Request',
    'nri'        => 'NRI Enquiry',
    'career'     => 'Career Application',
];
$label = $labels[$kind] ?? 'Website Enquiry';

$subjectParts = [$label];
if ($project !== '') $subjectParts[] = $project;
$subjectParts[] = $name;
$subject = implode(' — ', $subjectParts);

$rows = [
    'Name'          => $name,
    'Phone'         => $phone,
    'Email'         => $email,
    'Project'       => $project,
    'Interested in' => $intent,
    'Country'       => $country,
    'Position'      => $position,
    'Experience'    => $experience,
    'Message'       => $message,
    'Page'          => $page,
    'Submitted'     => date('d M Y, h:i A') . ' IST',
    'IP'            => $ip,
];
$rows = array_filter($rows, fn($v) => $v !== '');

$h = fn($s) => htmlspecialchars($s, ENT_QUOTES, 'UTF-8');

$html = '<!doctype html><html><body style="margin:0;background:#f4f1ea;font-family:Arial,sans-serif;">'
    . '<table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f1ea;padding:30px 0;"><tr><td align="center">'
    . '<table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:6px;overflow:hidden;">'
    . '<tr><td style="background:#0a0d12;color:#d2ac64;padding:24px 30px;font-size:20px;font-family:Georgia,serif;">'
    . $h($label) . '</td></tr><tr><td style="padding:24px 30px;">'
    . '<table width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;color:#16191e;">';
foreach ($rows as $k => $v) {
    $val = $k === 'Message' ? nl2br($h($v)) : $h($v);
    if ($k === 'Phone') $val = '<a href="tel:' . $h($digits) . '" style="color:#a98642;">' . $h($v) . '</a>';
    if ($k === 'Email') $val = '<a href="mailto:' . $h($v) . '" style="color:#a98642;">' . $h($v) . '</a>';
    $html .= '<tr><td style="padding:9px 0;border-bottom:1px solid #eee;width:140px;color:#6f6a62;vertical-align:top;">'
        . $h($k) . '</td><td style="padding:9px 0;border-bottom:1px solid #eee;">' . $val . '</td></tr>';
}
$html .= '</table></td></tr><tr><td style="padding:16px 30px;background:#faf8f4;color:#8a857c;font-size:12px;">'
    . 'Sent from the Times Square Arcade Group website.</td></tr></table></td></tr></table></body></html>';

$text = $label . "\n" . str_repeat('-', 40) . "\n";
foreach ($rows as $k => $v) {
    $text .= str_pad($k . ':', 15) . $v . "\n";
}

function send_mail(string $to, string $subject, string $html, string $text, string $fromEmail, string $fromName, string $replyTo = ''): bool
{
    $boundary = 'b' . bin2hex(random_bytes(12));
    $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
    $encodedFrom = '=?UTF-8?B?' . base64_encode($fromName) . '?=';

    $headers = [];
    $headers[] = 'MIME-Version: 1.0';
    $headers[] = "From: {$encodedFrom} <{$fromEmail}>";
    if ($replyTo !== '') $headers[] = "Reply-To: {$replyTo}";
    $headers[] = 'X-Mailer: PHP/' . phpversion();
    $headers[] = "Content-Type: multipart/alternative; boundary=\"{$boundary}\"";

    $body = "--{$boundary}\r\n"
        . "Content-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
        . chunk_split(base64_encode($text)) . "\r\n"
        . "--{$boundary}\r\n"
        . "Content-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
        . chunk_split(base64_encode($html)) . "\r\n"
        . "--{$boundary}--";

    $headerStr = implode("\r\n", $headers);
    // -f sets the envelope sender (improves deliverability); fall back if the host disallows it
    $ok = @mail($to, $encodedSubject, $body, $headerStr, '-f' . $fromEmail);
    if (!$ok) {
        $ok = @mail($to, $encodedSubject, $body, $headerStr);
    }
    return $ok;
}

$replyTo = $email !== '' ? $email : '';
$sent = send_mail(implode(', ', $RECIPIENTS), $subject, $html, $text, $FROM_EMAIL, $FROM_NAME, $replyTo);

// ---------------------------------------------------------------------------
// CSV backup
// ---------------------------------------------------------------------------

if ($LOG_LEADS) {
    $dir = __DIR__ . '/_leads';
    if (!is_dir($dir)) {
        @mkdir($dir, 0750, true);
    }
    $ht = $dir . '/.htaccess';
    if (!is_file($ht)) {
        @file_put_contents($ht, "Require all denied\n<IfModule !mod_authz_core.c>\nDeny from all\n</IfModule>\n");
    }
    $file = $dir . '/leads.csv';
    $isNew = !is_file($file);
    if ($fh = @fopen($file, 'a')) {
        if ($isNew) {
            fputcsv($fh, ['date', 'type', 'name', 'phone', 'email', 'project', 'intent', 'country', 'position', 'experience', 'message', 'page', 'ip', 'email_sent']);
        }
        // Prefix cells that start with = + - @ so spreadsheets don't execute them
        $safe = fn($v) => preg_match('/^[=+\-@]/', $v) ? "'" . $v : $v;
        fputcsv($fh, array_map($safe, [date('c'), $kind, $name, $phone, $email, $project, $intent, $country, $position, $experience, $message, $page, $ip, $sent ? 'yes' : 'no']));
        fclose($fh);
    }
}

// ---------------------------------------------------------------------------
// Auto-reply to the visitor
// ---------------------------------------------------------------------------

if ($sent && $SEND_AUTOREPLY && $email !== '') {
    $first = $h(explode(' ', $name)[0]);
    $replyHtml = '<!doctype html><html><body style="margin:0;background:#f4f1ea;font-family:Arial,sans-serif;">'
        . '<table width="100%" cellpadding="0" cellspacing="0" style="padding:30px 0;"><tr><td align="center">'
        . '<table width="600" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:6px;overflow:hidden;">'
        . '<tr><td style="background:#0a0d12;color:#d2ac64;padding:26px 30px;font-size:22px;font-family:Georgia,serif;">Times Square Arcade Group</td></tr>'
        . '<tr><td style="padding:30px;font-size:15px;line-height:1.7;color:#16191e;">'
        . "<p>Dear {$first},</p>"
        . '<p>Thank you for reaching out' . ($project !== '' ? ' about <strong>' . $h($project) . '</strong>' : '') . '. '
        . 'Our team has received your details and a relationship manager will contact you shortly.</p>'
        . '<p>For anything urgent, call us on <a href="tel:+919998234512" style="color:#a98642;">+91 99982 34512</a>.</p>'
        . '<p style="margin-top:28px;">Warm regards,<br><strong>Times Square Arcade Group</strong><br>'
        . '<span style="color:#6f6a62;font-size:13px;">Time Square Corporate House, Thaltej–Shilaj Road, Ahmedabad</span></p>'
        . '</td></tr></table></td></tr></table></body></html>';
    $replyText = "Dear {$first},\n\nThank you for reaching out. Our team has received your details and will contact you shortly.\n\nTimes Square Arcade Group\n+91 99982 34512";
    send_mail($email, 'Thank you for contacting Times Square Arcade Group', $replyHtml, $replyText, $FROM_EMAIL, $FROM_NAME, $RECIPIENTS[1]);
}

if (!$sent) {
    // Lead is still saved in the CSV backup
    respond(500, ['ok' => false, 'error' => 'Email could not be sent']);
}

respond(200, ['ok' => true]);
