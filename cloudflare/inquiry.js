const DEFAULT_RECIPIENT = 'vanapalligowtham890@gmail.com';
const MAX_BODY_BYTES = 16384;
const MAX_INTERNSHIP_BODY_BYTES = 3500000;
const MAX_CV_BYTES = 2 * 1024 * 1024;
const ALLOWED_INTERNSHIP_TYPES = new Set([
  'Frontend Development Intern',
  'Backend Development Intern',
  'Full-Stack Engineering Intern',
  'AI & RAG Systems Intern'
]);
const ALLOWED_WORK_LOCATIONS = new Set([
  'Kakinada, Andhra Pradesh (On-Site / Hybrid)',
  'East Godavari / Rajahmundry Area, AP (Hybrid)',
  'Visakhapatnam / Vijayawada, AP (Hybrid / Remote)',
  'Anywhere in Andhra Pradesh (Remote)',
  'Anywhere in India (Remote)'
]);
const ALLOWED_CV_MIMES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
]);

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

async function readLimitedJson(request, maxBytes = MAX_BODY_BYTES) {
  const len = Number(request.headers.get('content-length') || 0);
  if (Number.isFinite(len) && len > maxBytes) {
    return {error: jsonReply(413, {error: 'Message too large'})};
  }
  const buf = await request.arrayBuffer();
  if (buf.byteLength > maxBytes) {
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

function subjectFor(inquiry) {
  if (inquiry.kind === 'contact') return 'New portfolio contact enquiry';
  if (inquiry.kind === 'internship') {
    return `New Ishiva internship application — ${inquiry.internshipType || 'Student Intern'} (${inquiry.name})`;
  }
  return 'New portfolio project brief';
}

function textBodyFor(inquiry) {
  if (inquiry.kind === 'internship') {
    return [
      'ISHIVA DIGITAL TECHNOLOGIES — INTERNSHIP APPLICATION (18+)',
      '',
      `Name: ${inquiry.name}`,
      `Email: ${inquiry.email}`,
      `Contact Number: ${inquiry.phone}`,
      `Work Location with Ishiva: ${inquiry.workLocation}`,
      `College / Institution: ${inquiry.college || 'Not specified'}`,
      `Track: ${inquiry.internshipType}`,
      `Age 18+ Confirmed: ${inquiry.age18Confirmed ? 'Yes' : 'No'}`,
      `Portfolio / GitHub: ${inquiry.portfolioUrl || 'Not provided'}`,
      `Frontend Skills: ${(inquiry.frontendSkills || []).join(', ')}`,
      `Backend Skills: ${(inquiry.backendSkills || []).join(', ')}`,
      `Attached CV: ${inquiry.cv ? `${inquiry.cv.filename} (${inquiry.cv.mimeType})` : 'None'}`,
      `Received: ${inquiry.received}`,
      '',
      'About Applicant:',
      inquiry.about,
      '',
      `Reference: ${inquiry.id}`
    ].join('\n');
  }
  return [
    inquiry.kind === 'contact' ? 'CONTACT ENQUIRY' : 'BUILD WITH ME — PROJECT BRIEF',
    '', `Name: ${inquiry.name}`, `Email: ${inquiry.email}`,
    `Context: ${inquiry.context || 'Not specified'}`, `Received: ${inquiry.received}`,
    '', 'Message:', inquiry.message, '', `Reference: ${inquiry.id}`
  ].join('\n');
}

async function deliverViaResend(env, inquiry, recipient) {
  const from = env.RESEND_FROM || 'Gowtham Portfolio <onboarding@resend.dev>';
  const subject = subjectFor(inquiry);
  const text = textBodyFor(inquiry);
  const body = {
    from,
    to: [recipient],
    reply_to: `${sanitizeHeaderName(inquiry.name) || 'Portfolio visitor'} <${inquiry.email}>`,
    subject,
    text
  };
  if (inquiry.cv && inquiry.cv.contentBase64 && inquiry.cv.filename) {
    body.attachments = [{filename: inquiry.cv.filename, content: inquiry.cv.contentBase64}];
  }

  const resp = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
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

async function dispatchNotification(env, inquiry) {
  const recipient = env.NOTIFY_EMAIL || DEFAULT_RECIPIENT;
  let delivered = false;
  try {
    if (env.RESEND_API_KEY) {
      delivered = await deliverViaResend(env, inquiry, recipient);
    } else if (env.GMAIL_WEBHOOK_URL) {
      delivered = await deliverViaWebhook(env, inquiry, recipient);
    } else if (env.WEB3FORMS_ACCESS_KEY && inquiry.kind !== 'internship') {
      delivered = await deliverViaWeb3Forms(env, inquiry);
    }
  } catch {
    delivered = false;
  }
  return delivered;
}

function cleanSkillList(raw) {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 10) return null;
  const out = [];
  for (const item of raw) {
    if (typeof item !== 'string') return null;
    const trimmed = item.trim();
    if (!trimmed || trimmed.length > 60 || /[\x00-\x1f\x7f]/.test(trimmed)) return null;
    if (!out.includes(trimmed)) out.push(trimmed);
  }
  return out.length > 0 ? out : null;
}

function hasValidDocSignature(bytes, ext) {
  if (ext === '.pdf') {
    const head = String.fromCharCode(...bytes.subarray(0, 16));
    return head.includes('%PDF-');
  }
  if (ext === '.docx') {
    return bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04;
  }
  if (ext === '.doc') {
    const isOle2 = bytes.length >= 4 && bytes[0] === 0xd0 && bytes[1] === 0xcf && bytes[2] === 0x11 && bytes[3] === 0xe0;
    const isRtf = bytes.length >= 5 && String.fromCharCode(...bytes.subarray(0, 5)) === '{\\rtf';
    return isOle2 || isRtf;
  }
  return false;
}

function validateCvPayload(cv) {
  if (!cv || typeof cv !== 'object' || Array.isArray(cv)) return null;
  const rawName = typeof cv.filename === 'string' ? cv.filename.trim() : '';
  const safeName = rawName.split(/[/\\]/).pop() || '';
  const match = safeName.match(/^[a-zA-Z0-9._ -]{1,120}(\.(pdf|doc|docx))$/i);
  if (!match || safeName.includes('..')) return null;
  const ext = match[1].toLowerCase();
  const mimeType = typeof cv.mimeType === 'string' ? cv.mimeType.trim().toLowerCase() : '';
  if (!ALLOWED_CV_MIMES.has(mimeType)) return null;
  const b64 = typeof cv.contentBase64 === 'string' ? cv.contentBase64.replace(/\s+/g, '') : '';
  if (!b64 || !/^[A-Za-z0-9+/=]+$/.test(b64)) return null;
  let bytes;
  try {
    const bin = atob(b64);
    bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  } catch {
    return null;
  }
  if (bytes.length === 0 || bytes.length > MAX_CV_BYTES || !hasValidDocSignature(bytes, ext)) {
    return null;
  }
  return {filename: safeName, mimeType, contentBase64: b64};
}

export async function handleInternship(context) {
  const {request, env} = context;
  if (request.method !== 'POST') {
    return jsonReply(405, {error: 'Method not allowed'}, {Allow: 'POST'});
  }
  const contentType = (request.headers.get('content-type') || '').toLowerCase();
  if (!contentType.startsWith('application/json')) {
    return jsonReply(415, {error: 'JSON required'});
  }

  const parsed = await readLimitedJson(request, MAX_INTERNSHIP_BODY_BYTES);
  if (parsed.error) return parsed.error;
  const input = parsed.input;

  if ((typeof input.company === 'string' && input.company.trim() !== '') ||
      (typeof input.website === 'string' && input.website.trim() !== '')) {
    return jsonReply(422, {error: 'Invalid form fields'});
  }

  const field = (key) => (typeof input[key] === 'string' ? input[key].trim() : '');
  const name = field('name');
  const email = field('email');
  const phone = field('phone');
  const workLocation = field('workLocation');
  const college = field('college') || field('city');
  const internshipType = field('internshipType');
  const portfolioUrl = field('portfolioUrl');
  const about = field('about');
  const frontendSkills = cleanSkillList(input.frontendSkills);
  const backendSkills = cleanSkillList(input.backendSkills);
  const cv = validateCvPayload(input.cv);
  const phoneDigits = phone.replace(/\D/g, '');

  if (
    !name || name.length < 2 || name.length > 120 || /[\x00-\x1f\x7f]/.test(name) ||
    !email || email.length > 254 || /[\x00-\x1f\x7f]/.test(email) || !/^[^\s<>@,;]+@[^\s<>@,;]+\.[^\s<>@,;]{2,}$/.test(email) ||
    !/^[+\d\s().-]{7,24}$/.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15 ||
    !ALLOWED_WORK_LOCATIONS.has(workLocation) ||
    college.length > 120 || /[\x00-\x1f\x7f]/.test(college) ||
    portfolioUrl.length > 254 || /[\x00-\x1f\x7f]/.test(portfolioUrl) ||
    !ALLOWED_INTERNSHIP_TYPES.has(internshipType) ||
    input.age18Confirmed !== true ||
    !frontendSkills || !backendSkills ||
    about.length < 20 || about.length > 5000 || /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(about)
  ) {
    return jsonReply(422, {error: 'Please complete all required fields: valid contact number, work location, track, age 18+, 1+ frontend & 1+ backend skill, and About you.'});
  }
  if (!cv) {
    return jsonReply(422, {error: 'Please attach a valid CV / Resume file (.pdf, .doc, or .docx up to 2 MB).'});
  }

  const id = crypto.randomUUID();
  const received = new Date().toISOString();
  const inquiry = {
    id,
    kind: 'internship',
    name,
    email,
    phone,
    workLocation,
    college,
    internshipType,
    portfolioUrl,
    frontendSkills,
    backendSkills,
    about,
    age18Confirmed: true,
    cv,
    message: textBodyFor({
      kind: 'internship',
      id,
      name,
      email,
      phone,
      workLocation,
      college,
      internshipType,
      portfolioUrl,
      frontendSkills,
      backendSkills,
      about,
      age18Confirmed: true,
      cv,
      received
    }),
    context: `${internshipType} (${workLocation})`,
    received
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

  const delivered = await dispatchNotification(env, inquiry);
  if (!delivered && !savedToDb) {
    return jsonReply(503, {
      error: 'Application delivery is not configured yet. Please email contact@gowthamvanapalli.in with your CV directly.'
    });
  }

  return jsonReply(201, {
    id: inquiry.id,
    delivery: delivered ? 'sent' : 'queued'
  });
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

  const delivered = await dispatchNotification(env, inquiry);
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
