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

function createInbox({folder, notify, clock = Date.now, rateLimitMax = 5, rateLimitWindowMs = 600000}) {
  let store, flushing = false;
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
          if (!await notify(inquiry)) break;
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
    try {
      const chunks = []; let size = 0;
      for await (const chunk of req) {
        size += chunk.length;
        if (size > 16384) return reply(413, {error: 'Message too large'});
        chunks.push(chunk);
      }
      let input;
      try { input = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch { return reply(400, {error: 'Invalid JSON'}); }
      if (!input || typeof input !== 'object' || Array.isArray(input)) return reply(400, {error: 'Invalid JSON payload'});
      if (typeof input.company === 'string' && input.company.trim() !== '') return reply(422, {error: 'Invalid form fields'});
      if (typeof input.website === 'string' && input.website.trim() !== '') return reply(422, {error: 'Invalid form fields'});
      const field = key => typeof input[key] === 'string' ? input[key].trim() : '';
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
      const id = randomUUID();
      getStore().saveSubmission({id, kind, name, email, message, context, received: new Date(clock()).toISOString()});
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
