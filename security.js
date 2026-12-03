const CSP_HEADER = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' https://images.unsplash.com data:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'"
].join('; ');

function isHttps(req) {
  if (!req) return false;
  if (req.socket?.encrypted) return true;
  const proto = String(req.headers?.['x-forwarded-proto'] || '').split(',')[0].trim().toLowerCase();
  return proto === 'https';
}

function securityHeaders(req, { isHtml = false } = {}) {
  const headers = {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
    'Cross-Origin-Opener-Policy': 'same-origin'
  };
  if (isHttps(req)) {
    headers['Strict-Transport-Security'] = 'max-age=31536000; includeSubDomains';
  }
  if (isHtml) {
    headers['Content-Security-Policy'] = CSP_HEADER;
  }
  return headers;
}

function isLoopback(addr) {
  return addr === '127.0.0.1' || addr === '::1' || addr === '::ffff:127.0.0.1';
}

function clientIp(req) {
  const remote = String(req?.socket?.remoteAddress || '127.0.0.1');
  if (isLoopback(remote)) {
    const xff = String(req?.headers?.['x-forwarded-for'] || '')
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);
    const candidate = xff.length ? xff[xff.length - 1] : String(req?.headers?.['x-real-ip'] || '').trim();
    if (candidate && candidate.length <= 64) return candidate;
  }
  return remote.slice(0, 64);
}

function createRateLimiter({ windowMs = 600000, max = 5, maxEntries = 5000, clock = Date.now } = {}) {
  const buckets = new Map();
  return function check(key) {
    const now = clock();
    if (buckets.size > maxEntries) {
      for (const [k, v] of buckets) {
        if (v.resetAt <= now) buckets.delete(k);
      }
      if (buckets.size > maxEntries) buckets.clear();
    }
    let entry = buckets.get(key);
    if (!entry || entry.resetAt <= now) {
      entry = { count: 0, resetAt: now + windowMs };
      buckets.set(key, entry);
    }
    entry.count += 1;
    const allowed = entry.count <= max;
    const retryAfter = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
    return { allowed, retryAfter };
  };
}

module.exports = { CSP_HEADER, securityHeaders, clientIp, createRateLimiter };
