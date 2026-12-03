const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const searchPages = require('./search-pages');
const {receiveInquiry} = require('./inquiries');
const {securityHeaders} = require('./security');

const PORT = parseInt(process.env.PORT || '3000', 10);
const ROOT = path.resolve(__dirname);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf'
};

const ROOT_PUBLIC_FILES = new Set([
  'favicon.svg',
  'style.css',
  'blogs.css',
  'ishiva.css',
  'app.js',
  'construction.js',
  'studio.js',
  'boot.js',
  'ishiva-redirect.js',
  'internships.js'
]);

const FONT_EXTS = new Set(['.woff2', '.woff', '.ttf']);
const ASSET_EXTS = new Set(['.svg', '.png', '.jpg', '.jpeg', '.webp', '.gif', '.ico']);

function isAllowedStaticPath(rel) {
  if (!rel || rel.includes('\0') || rel.includes('\\')) return false;
  const clean = rel.replace(/^\/+/, '');
  const parts = clean.split('/');
  if (parts.some(p => !p || p === '.' || p === '..' || p.startsWith('.'))) return false;
  if (parts.length === 1) return ROOT_PUBLIC_FILES.has(parts[0]);
  const ext = path.extname(parts[parts.length - 1]).toLowerCase();
  if (parts[0] === 'fonts' && parts.length === 2) return FONT_EXTS.has(ext);
  if (parts[0] === 'assets') {
    if (parts[1] === 'tts' || parts[1] === 'voice') return false;
    return ASSET_EXTS.has(ext);
  }
  return false;
}

function sendText(res, req, code, text) {
  res.writeHead(code, {
    ...securityHeaders(req),
    'Content-Type': 'text/plain; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(text);
}

const server = http.createServer(async (req, res) => {
  try {
    const rawUrl = (req.url || '/').split('?')[0];
    if (searchPages(req, res)) return;

    if (['/api/contact', '/api/build-request', '/api/internship'].includes(rawUrl)) {
      if (req.method !== 'POST') {
        res.writeHead(405, {
          ...securityHeaders(req),
          Allow: 'POST',
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store'
        });
        res.end(JSON.stringify({error: 'Method not allowed'}));
        return;
      }
      const kind = rawUrl === '/api/contact' ? 'contact' : rawUrl === '/api/internship' ? 'internship' : 'build';
      return await receiveInquiry(req, res, kind);
    }

    if (!['GET', 'HEAD'].includes(req.method)) {
      return sendText(res, req, 405, 'Method not allowed');
    }

    let rel;
    try {
      rel = decodeURIComponent(rawUrl);
    } catch {
      return sendText(res, req, 400, 'Bad request');
    }

    if (!isAllowedStaticPath(rel)) {
      return sendText(res, req, 404, 'Not found');
    }

    const cleanRel = rel.replace(/^\/+/, '');
    const filePath = path.resolve(ROOT, cleanRel);
    if (!filePath.startsWith(ROOT + path.sep)) {
      return sendText(res, req, 403, 'Forbidden');
    }

    fs.stat(filePath, (err, stat) => {
      if (err || !stat || !stat.isFile()) {
        return sendText(res, req, 404, 'Not found');
      }
      const ext = path.extname(filePath).toLowerCase();
      const isStaticAsset = filePath.includes(path.sep + 'assets' + path.sep) || filePath.includes(path.sep + 'fonts' + path.sep);
      res.writeHead(200, {
        ...securityHeaders(req),
        'Content-Type': MIME[ext] || 'application/octet-stream',
        'Content-Length': stat.size,
        'Cache-Control': isStaticAsset ? 'public, max-age=86400' : 'no-cache'
      });
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      const stream = fs.createReadStream(filePath);
      stream.on('error', () => {
        if (!res.headersSent) sendText(res, req, 500, 'Internal server error');
        else res.end();
      });
      stream.pipe(res);
    });
  } catch {
    if (!res.headersSent) {
      res.writeHead(500, {
        ...securityHeaders(req),
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store'
      });
      res.end(JSON.stringify({error: 'Internal server error'}));
    } else {
      res.end();
    }
  }
});

server.requestTimeout = 30000;
server.headersTimeout = 15000;
server.keepAliveTimeout = 10000;

server.on('error', (err) => {
  console.error('Server error:', err.message);
  process.exit(1);
});

server.listen({port: PORT, ipv6Only: false}, () => {
  console.log(`Serving ${ROOT} on http://localhost:${PORT}/`);
});
