const DEFAULT_RECIPIENT = 'vanapalligowtham890@gmail.com';
const MAX_BODY_BYTES = 16384;

function jsonReply(status, payload, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'SAMEORIGIN',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      ...extraHeaders
    }
  });
}

function sanitizeHeaderName(value) {
  return String(value || '').replace(/[\r\n\x00-\x1f\x7f"<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120);
}

async function readLimitedJson(request) {
  const len = Number(request.headers.get('content-length') || 0);
  if (Number.isFinite(len) && len > MAX_BODY_BYTES) {
    return {error: jsonReply(413, {error: 'Message too large'})};
  }
  const buf = await request.arrayBuffer();
  if (buf.byteLength > MAX_BODY_BYTES) {
    return {error: jsonReply(413, {error: 'Message too large'})};
  }
  try {
    const input = JSON.parse(new TextDecoder().decode(buf));
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return {error: jsonReply(400, {error: 'Invalid JSON payload'})};
    }
    return {input};
  } catch {
    return {error: jsonReply(400, {error: 'Invalid JSON'})};
  }
}

async function deliverViaResend(env, inquiry, recipient) {
  const from = env.RESEND_FROM || 'Gowtham Portfolio <onboarding@resend.dev>';
  const subject = inquiry.kind === 'contact' ? 'New portfolio contact enquiry' : 'New portfolio project brief';
  const text = [
    inquiry.kind === 'contact' ? 'CONTACT ENQUIRY' : 'BUILD WITH ME — PROJECT BRIEF',
    '', `Name: ${inquiry.name}`, `Email: ${inquiry.email}`,
    `Context: ${inquiry.context || 'Not specified'}`, `Received: ${inquiry.received}`,
    '', 'Message:', inquiry.message, '', `Reference: ${inquiry.id}`
  ].join('\n');

  const resp = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from,
      to: [recipient],
      reply_to: `${sanitizeHeaderName(inquiry.name) || 'Portfolio visitor'} <${inquiry.email}>`,
      subject,
      text
    })
  });
  return resp.ok;
}

async function deliverViaWebhook(env, inquiry, recipient) {
  const headers = {'Content-Type': 'application/json'};
  if (env.GMAIL_WEBHOOK_SECRET) {
    headers['X-Webhook-Secret'] = env.GMAIL_WEBHOOK_SECRET;
  }
  const resp = await fetch(env.GMAIL_WEBHOOK_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      ...inquiry,
      to: recipient,
      ...(env.GMAIL_WEBHOOK_SECRET ? {secret: env.GMAIL_WEBHOOK_SECRET} : {})
    })
  });
  if (!resp.ok) return false;
  if (resp.url && resp.url.includes('accounts.google.com')) return false;
  const ct = (resp.headers.get('content-type') || '').toLowerCase();
  const isAppsScript = env.GMAIL_WEBHOOK_URL.includes('script.google.com');
  if (ct.includes('text/html') || (isAppsScript && !ct.includes('json'))) {
    return false;
  }
  if (ct.includes('json')) {
    try {
      const payload = await resp.json();
      if (!payload || payload.error || payload.ok === false) return false;
    } catch {
      return false;
    }
  }
  return true;
}

async function deliverViaWeb3Forms(env, inquiry) {
  const subject = inquiry.kind === 'contact' ? 'New portfolio contact enquiry' : 'New portfolio project brief';
  const resp = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {'Content-Type': 'application/json', 'Accept': 'application/json'},
    body: JSON.stringify({
      access_key: env.WEB3FORMS_ACCESS_KEY,
      subject,
      from_name: sanitizeHeaderName(inquiry.name) || 'Portfolio visitor',
      name: inquiry.name,
      email: inquiry.email,
      replyto: inquiry.email,
      context: inquiry.context || 'Not specified',
      message: inquiry.message,
      reference: inquiry.id
    })
  });
  return resp.ok;
}

export async function handleInquiry(context, kind) {
  const {request, env} = context;
  if (request.method !== 'POST') {
    return jsonReply(405, {error: 'Method not allowed'}, {Allow: 'POST'});
  }
  const contentType = (request.headers.get('content-type') || '').toLowerCase();
  if (!contentType.startsWith('application/json')) {
    return jsonReply(415, {error: 'JSON required'});
  }

  const parsed = await readLimitedJson(request);
  if (parsed.error) return parsed.error;
  const input = parsed.input;

  if ((typeof input.company === 'string' && input.company.trim() !== '') ||
      (typeof input.website === 'string' && input.website.trim() !== '')) {
    return jsonReply(422, {error: 'Invalid form fields'});
  }

  const field = (key) => (typeof input[key] === 'string' ? input[key].trim() : '');
  const name = field('name');
  const email = field(kind === 'contact' ? 'email' : 'contact');
  const message = field(kind === 'contact' ? 'message' : 'idea');
  const contextText = field('context');

  if (
    !name || name.length > 120 || /[\x00-\x1f\x7f]/.test(name) ||
    !email || email.length > 254 || /[\x00-\x1f\x7f]/.test(email) || !/^[^\s<>@,;]+@[^\s<>@,;]+\.[^\s<>@,;]{2,}$/.test(email) ||
    !message || message.length > 5000 || /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(message) ||
    contextText.length > 120 || /[\x00-\x1f\x7f]/.test(contextText)
  ) {
    return jsonReply(422, {error: 'Please check your name, email and message fields.'});
  }

  const inquiry = {
    id: crypto.randomUUID(),
    kind,
    name,
    email,
    message,
    context: contextText,
    received: new Date().toISOString()
  };

  let savedToDb = false;
  if (env.INQUIRIES_DB) {
    try {
      await env.INQUIRIES_DB.prepare(
        'INSERT INTO inquiries (id, kind, name, email, message, context, received) VALUES (?, ?, ?, ?, ?, ?, ?)'
      ).bind(inquiry.id, inquiry.kind, inquiry.name, inquiry.email, inquiry.message, inquiry.context, inquiry.received).run();
      savedToDb = true;
    } catch {}
  }

  const recipient = env.NOTIFY_EMAIL || DEFAULT_RECIPIENT;
  let delivered = false;
  try {
    if (env.RESEND_API_KEY) {
      delivered = await deliverViaResend(env, inquiry, recipient);
    } else if (env.GMAIL_WEBHOOK_URL) {
      delivered = await deliverViaWebhook(env, inquiry, recipient);
    } else if (env.WEB3FORMS_ACCESS_KEY) {
      delivered = await deliverViaWeb3Forms(env, inquiry);
    }
  } catch {
    delivered = false;
  }

  if (!delivered && !savedToDb) {
    return jsonReply(503, {
      error: 'Notification service is not configured yet. Please email contact@gowthamvanapalli.in directly.'
    });
  }

  return jsonReply(201, {
    id: inquiry.id,
    delivery: delivered ? 'sent' : 'queued'
  });
}
