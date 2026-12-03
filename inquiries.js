const {randomUUID} = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {securityHeaders, clientIp, createRateLimiter} = require('./security');

let DatabaseSync = null;
try { ({DatabaseSync} = require('node:sqlite')); } catch {}

function createJsonStore(folder, clock) {
  const file = path.join(folder, 'inquiries.json');
  function load() {
    try {
      const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
      if (parsed && Array.isArray(parsed.inquiries) && Array.isArray(parsed.outbox)) return parsed;
    } catch {}
    return {inquiries: [], outbox: []};
  }
  function save(state) {
    fs.mkdirSync(folder, {recursive: true});
    const tmp = `${file}.${process.pid}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(state, null, 2), {mode: 0o600});
    fs.renameSync(tmp, file);
  }
  return {
    saveSubmission(inquiry) {
      const state = load();
      state.inquiries.push(inquiry);
      state.outbox.push({inquiry_id: inquiry.id, state: 'pending', attempts: 0, next_attempt: 0, last_error: null, sent_at: null});
      save(state);
    },
    pendingBatch(now) {
      const state = load();
      const map = new Map(state.inquiries.map(i => [i.id, i]));
      return state.outbox
        .filter(o => o.state === 'pending' && o.next_attempt <= now && map.has(o.inquiry_id))
        .map(o => ({...map.get(o.inquiry_id), attempts: o.attempts}))
        .sort((a, b) => a.received.localeCompare(b.received))
        .slice(0, 10);
    },
    markSent(id, now) {
      const state = load();
      const row = state.outbox.find(o => o.inquiry_id === id);
      if (row) {
        row.state = 'sent';
        row.sent_at = new Date(now).toISOString();
        row.last_error = null;
        save(state);
      }
    },
    markFailed(id, nextAttempt, code) {
      const state = load();
      const row = state.outbox.find(o => o.inquiry_id === id);
      if (row) {
        row.attempts += 1;
        row.next_attempt = nextAttempt;
        row.last_error = code;
        save(state);
      }
    },
    close() {}
  };
}

function createSqliteStore(folder) {
  let db;
  function database() {
    if (!db) {
      fs.mkdirSync(folder, {recursive: true});
      db = new DatabaseSync(path.join(folder, 'inquiries.sqlite'));
      db.exec('CREATE TABLE IF NOT EXISTS inquiries (id TEXT PRIMARY KEY, kind TEXT, name TEXT, email TEXT, message TEXT, context TEXT, received TEXT)');
      db.exec("CREATE TABLE IF NOT EXISTS email_outbox (inquiry_id TEXT PRIMARY KEY, state TEXT NOT NULL DEFAULT 'pending', attempts INTEGER NOT NULL DEFAULT 0, next_attempt INTEGER NOT NULL DEFAULT 0, last_error TEXT, sent_at TEXT)");
    }
    return db;
  }
  return {
    saveSubmission(inquiry) {
      const store = database();
      store.exec('BEGIN');
      try {
        store.prepare('INSERT INTO inquiries VALUES (?,?,?,?,?,?,?)').run(
          inquiry.id, inquiry.kind, inquiry.name, inquiry.email, inquiry.message, inquiry.context, inquiry.received
        );
        store.prepare('INSERT INTO email_outbox (inquiry_id) VALUES (?)').run(inquiry.id);
        store.exec('COMMIT');
      } catch (error) {
        store.exec('ROLLBACK');
        throw error;
      }
    },
    pendingBatch(now) {
      return database()
        .prepare("SELECT i.*, o.attempts FROM email_outbox o JOIN inquiries i ON i.id = o.inquiry_id WHERE o.state = 'pending' AND o.next_attempt <= ? ORDER BY i.received LIMIT 10")
        .all(now);
    },
    markSent(id, now) {
      database()
        .prepare("UPDATE email_outbox SET state = 'sent', sent_at = ?, last_error = NULL WHERE inquiry_id = ?")
        .run(new Date(now).toISOString(), id);
    },
    markFailed(id, nextAttempt, code) {
      database()
        .prepare('UPDATE email_outbox SET attempts = attempts + 1, next_attempt = ?, last_error = ? WHERE inquiry_id = ?')
        .run(nextAttempt, code, id);
    },
    close() { db?.close(); db = undefined; }
  };
}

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

function validateNodeCv(cv) {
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
  const buf = Buffer.from(b64, 'base64');
  if (buf.length === 0 || buf.length > 2 * 1024 * 1024) return null;
  const okPdf = ext === '.pdf' && buf.subarray(0, 16).toString('latin1').includes('%PDF-');
  const okDocx = ext === '.docx' && buf.length >= 4 && buf[0] === 0x50 && buf[1] === 0x4b && buf[2] === 0x03 && buf[3] === 0x04;
  const okDoc = ext === '.doc' && ((buf.length >= 4 && buf[0] === 0xd0 && buf[1] === 0xcf && buf[2] === 0x11 && buf[3] === 0xe0) || buf.subarray(0, 5).toString('latin1') === '{\\rtf');
  if (!okPdf && !okDocx && !okDoc) return null;
  return {filename: safeName, mimeType, contentBase64: b64};
}

function createInbox({folder, notify, clock = Date.now, rateLimitMax = 5, rateLimitWindowMs = 600000}) {
  let store, flushing = false;
  const pendingAttachments = new Map();
  const checkLimit = createRateLimiter({windowMs: rateLimitWindowMs, max: rateLimitMax, clock});

  function getStore() {
    if (!store) {
      store = DatabaseSync ? createSqliteStore(folder) : createJsonStore(folder, clock);
    }
    return store;
  }

  async function flush() {
    if (flushing) return;
    flushing = true;
    try {
      const backend = getStore();
      const pending = backend.pendingBatch(clock());
      for (const inquiry of pending) {
        try {
          const payload = pendingAttachments.has(inquiry.id)
            ? {...inquiry, cv: pendingAttachments.get(inquiry.id)}
            : inquiry;
          if (!await notify(payload)) break;
          pendingAttachments.delete(inquiry.id);
          backend.markSent(inquiry.id, clock());
        } catch (error) {
          const delay = Math.min(3600000, 60000 * 2 ** Math.min(inquiry.attempts, 6));
          // Store a bounded error code only, never SMTP credentials or message bodies.
          const code = ['EAUTH','ECONNECTION','ETIMEDOUT','ESOCKET','ERECIPIENT','EENVELOPE','EMESSAGE','EDNS'].includes(error.code) ? error.code : 'EDELIVERY';
          backend.markFailed(inquiry.id, clock() + delay, code);
        }
      }
    } finally { flushing = false; }
  }

  async function receiveInquiry(req, res, kind) {
    const reply = (status, data, extraHeaders = {}) => {
      res.writeHead(status, {
        ...securityHeaders(req),
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
        ...extraHeaders
      });
      res.end(JSON.stringify(data));
    };
    const rate = checkLimit(clientIp(req));
    if (!rate.allowed) {
      return reply(429, {error: 'Too many submissions. Please try again later.'}, {'Retry-After': String(rate.retryAfter)});
    }
    if (!req.headers['content-type']?.toLowerCase().startsWith('application/json')) return reply(415, {error: 'JSON required'});
    const maxBytes = kind === 'internship' ? 3500000 : 16384;
    try {
      const chunks = []; let size = 0;
      for await (const chunk of req) {
        size += chunk.length;
        if (size > maxBytes) return reply(413, {error: 'Message too large'});
        chunks.push(chunk);
      }
      let input;
      try { input = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch { return reply(400, {error: 'Invalid JSON'}); }
      if (!input || typeof input !== 'object' || Array.isArray(input)) return reply(400, {error: 'Invalid JSON payload'});
      if (typeof input.company === 'string' && input.company.trim() !== '') return reply(422, {error: 'Invalid form fields'});
      if (typeof input.website === 'string' && input.website.trim() !== '') return reply(422, {error: 'Invalid form fields'});
      const field = key => typeof input[key] === 'string' ? input[key].trim() : '';
      const id = randomUUID();
      const received = new Date(clock()).toISOString();

      if (kind === 'internship') {
        const name = field('name'), email = field('email'), phone = field('phone');
        const workLocation = field('workLocation'), college = field('college') || field('city');
        const internshipType = field('internshipType'), portfolioUrl = field('portfolioUrl'), about = field('about');
        const frontendSkills = cleanSkillList(input.frontendSkills);
        const backendSkills = cleanSkillList(input.backendSkills);
        const cv = validateNodeCv(input.cv);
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
          return reply(422, {error: 'Please complete all required fields: valid contact number, work location, track, age 18+, 1+ frontend & 1+ backend skill, and About you.'});
        }
        if (!cv) {
          return reply(422, {error: 'Please attach a valid CV / Resume file (.pdf, .doc, or .docx up to 2 MB).'});
        }
        const message = [
          'ISHIVA DIGITAL TECHNOLOGIES — INTERNSHIP APPLICATION (18+)',
          '',
          `Name: ${name}`,
          `Email: ${email}`,
          `Contact Number: ${phone}`,
          `Work Location with Ishiva: ${workLocation}`,
          `College / Institution: ${college || 'Not specified'}`,
          `Track: ${internshipType}`,
          'Age 18+ Confirmed: Yes',
          `Portfolio / GitHub: ${portfolioUrl || 'Not provided'}`,
          `Frontend Skills: ${frontendSkills.join(', ')}`,
          `Backend Skills: ${backendSkills.join(', ')}`,
          `Attached CV: ${cv.filename} (${cv.mimeType})`,
          `Received: ${received}`,
          '',
          'About Applicant:',
          about,
          '',
          `Reference: ${id}`
        ].join('\n');
        pendingAttachments.set(id, cv);
        getStore().saveSubmission({id, kind, name, email, message, context: `${internshipType} (${workLocation})`, received});
        reply(201, {id, delivery: 'queued'});
        void flush().catch(() => {});
        return;
      }

      const name = field('name'), email = field(kind === 'contact' ? 'email' : 'contact');
      const message = field(kind === 'contact' ? 'message' : 'idea'), context = field('context');
      if (
        !name || name.length > 120 || /[\x00-\x1f\x7f]/.test(name) ||
        !email || email.length > 254 || /[\x00-\x1f\x7f]/.test(email) || !/^[^\s<>@,;]+@[^\s<>@,;]+\.[^\s<>@,;]{2,}$/.test(email) ||
        !message || message.length > 5000 || /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(message) ||
        context.length > 120 || /[\x00-\x1f\x7f]/.test(context)
      ) {
        return reply(422, {error: 'Please check your name, email and message fields.'});
      }
      getStore().saveSubmission({id, kind, name, email, message, context, received});
      reply(201, {id, delivery: 'queued'});
      void flush().catch(() => {});
    } catch { reply(500, {error: 'Could not save the submission'}); }
  }

  return {receiveInquiry, flush, close: () => { store?.close(); store = undefined; }};
}

const inbox = createInbox({
  folder: process.env.PORTFOLIO_INBOX || path.join(process.env.LOCALAPPDATA || os.homedir(), 'GowthamPortfolio', 'inbox'),
  notify: inquiry => require('./mail').sendInquiry(inquiry)
});
if (process.env.PORTFOLIO_MAIL_WORKER !== 'off') {
  const tick = () => void inbox.flush().catch(() => {});
  setInterval(tick, 30000).unref();
  setTimeout(tick, 0).unref();
}
module.exports = {...inbox, createInbox};
