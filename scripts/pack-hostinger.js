const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const searchPages = require('../search-pages');
const {PROJECTS} = require('../studio');

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const PHP_DIR = path.join(DIST, 'hostinger-premium-public_html');
const NODE_DIR = path.join(DIST, 'hostinger-nodejs-app');

const ACTIVE_ASSETS = [
  'assets/cases/admissions-crm-3.jpg',
  'assets/cases/bhasha-setu-3.jpg',
  'assets/cases/lead-matrix-3.jpg',
  'assets/cases/samvad-ai-3.jpg',
  'assets/gowtham-hero.jpg',
  'assets/gowtham-hero.webp',
  'assets/gowtham-professional-dark.png',
  'assets/gowtham-professional-light.png',
  'assets/ishiva-internship-collaboration.png',
  'assets/ishiva-logo.svg',
  'assets/ishiva-services.png',
  'assets/logos/admissions-crm.svg',
  'assets/logos/bhasha-setu-icon.png',
  'assets/logos/bhasha-setu-official.png',
  'assets/logos/ira-ai-original.svg',
  'assets/logos/lead-matrix-original.png',
  'assets/logos/samvad-ai-icon.png',
  'assets/logos/samvad-ai-official.png',
  'fonts/tt-norms-pro-450.woff2',
  'fonts/tt-norms-pro-600.woff2',
  'fonts/zt-neue-ralewe-600.woff2'
];

const PUBLIC_FILES = [
  'index.html',
  'style.css',
  'blogs.css',
  'ishiva.css',
  'app.js',
  'construction.js',
  'studio.js',
  'boot.js',
  'ishiva-redirect.js',
  'favicon.svg',
  'ishiva-digital-technologies.html',
  'blogs.html',
  'blog-founder.html',
  'blog-internships.html',
  'blog-interface.html',
  'blog-handoff.html',
  'blog-small-data.html',
  'blog-social.html'
];

function resetDir(dir) {
  fs.rmSync(dir, {recursive: true, force: true});
  fs.mkdirSync(dir, {recursive: true});
}

function copyRel(rel, destRoot, destRel = rel) {
  const src = path.join(ROOT, rel);
  const dst = path.join(destRoot, destRel);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required source file: ${rel}`);
  }
  fs.mkdirSync(path.dirname(dst), {recursive: true});
  fs.copyFileSync(src, dst);
}

function buildNotFoundHtml() {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Page not found | Gowtham Vanapalli</title>
  <meta name="robots" content="noindex, nofollow">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/style.css?v=20261202">
</head>
<body>
  <header class="site-header">
    <a class="wordmark" href="/">Gowtham Vanapalli</a>
    <nav class="site-nav">
      <a href="/work">Work</a>
      <a href="/practice">Practice</a>
      <a href="/blogs">Blogs</a>
      <a href="/about">About</a>
      <a class="nav-cta" href="/contact">Start a conversation</a>
    </nav>
  </header>
  <main class="page reading-page">
    <p class="eyebrow">404</p>
    <h1>Page not found.</h1>
    <p>The page you asked for is not here. Explore the main portfolio or return home.</p>
    <p><a class="button button--dark" href="/">Back to home <span>→</span></a></p>
  </main>
</body>
</html>
`;
}

function createZipWithPosixPaths(sourceDir, zipPath) {
  const py = `
import os, zipfile, sys
src_dir, out_zip = sys.argv[1], sys.argv[2]
if os.path.exists(out_zip):
    os.remove(out_zip)
with zipfile.ZipFile(out_zip, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=6) as zf:
    for root, dirs, files in os.walk(src_dir):
        dirs.sort()
        files.sort()
        for f in files:
            full = os.path.join(root, f)
            rel = os.path.relpath(full, src_dir).replace('\\\\', '/')
            zf.write(full, rel)
print(f"{out_zip}: {os.path.getsize(out_zip)/1024/1024:.2f} MB")
`;
  execFileSync('python', ['-c', py, sourceDir, zipPath], {stdio: 'inherit'});
}

function buildPhpPackage() {
  resetDir(PHP_DIR);
  for (const rel of [...PUBLIC_FILES, ...ACTIVE_ASSETS]) {
    copyRel(rel, PHP_DIR);
  }
  copyRel('hostinger/htaccess', PHP_DIR, '.htaccess');
  copyRel('hostinger/api/submit.php', PHP_DIR, 'api/submit.php');
  copyRel('hostinger/api/mail-config.example.php', PHP_DIR, 'api/mail-config.example.php');
  copyRel('hostinger/storage.htaccess', PHP_DIR, 'storage/.htaccess');

  const staticPages = ['work', 'practice', 'about', 'contact', 'apps', 'build', 'architecture', 'faq'];
  for (const route of staticPages) {
    const html = searchPages.portfolioPage(route);
    const out = path.join(PHP_DIR, '_pages', `${route}.html`);
    fs.mkdirSync(path.dirname(out), {recursive: true});
    fs.writeFileSync(out, html, 'utf8');
  }
  for (const slug of Object.keys(PROJECTS)) {
    const html = searchPages.portfolioPage(`case/${slug}`);
    const out = path.join(PHP_DIR, '_pages', 'case', `${slug}.html`);
    fs.mkdirSync(path.dirname(out), {recursive: true});
    fs.writeFileSync(out, html, 'utf8');
  }

  fs.writeFileSync(path.join(PHP_DIR, 'sitemap.xml'), searchPages.buildSitemapXml(), 'utf8');
  fs.writeFileSync(path.join(PHP_DIR, 'robots.txt'), searchPages.buildRobotsTxt(), 'utf8');
  fs.writeFileSync(path.join(PHP_DIR, '404.html'), buildNotFoundHtml(), 'utf8');
}

function buildNodePackage() {
  resetDir(NODE_DIR);
  const serverFiles = ['server.js', 'inquiries.js', 'mail.js', 'search-pages.js', 'security.js', 'package.json', 'package-lock.json'];
  for (const rel of [...serverFiles, ...PUBLIC_FILES, ...ACTIVE_ASSETS]) {
    copyRel(rel, NODE_DIR);
  }
}

function writeGuide() {
  const md = `# Deploying to Hostinger Premium Web Hosting

Two verified deployment packages were generated in \`dist/\` (stripped of \`node_modules\`, \`.git\`, test submissions, unused 137 MB cache files, and local credentials):

## Option A (Recommended for Hostinger Premium Web Hosting): \`hostinger-premium-public_html.zip\`

Hostinger Premium Web Hosting uses **LiteSpeed + PHP 8.x + \`.htaccess\`** inside \`public_html/\` (Node.js web apps normally require Business or Cloud tiers).

1. Log in to **Hostinger hPanel** -> **Websites** -> **Manage** -> **File Manager** -> open \`public_html\`.
2. Remove any old default files (\`default.php\`) and upload \`dist/hostinger-premium-public_html.zip\`, then **Extract** it directly inside \`public_html\`.
3. Verify hidden files are shown in File Manager settings so \`.htaccess\` is present at \`public_html/.htaccess\`.
4. **Enable Gmail notifications for the Contact & Build forms (keep secrets out of the zip):**
   - **Recommended (above \`public_html\`):** Create \`GowthamPortfolio/mail.env\` one level above \`public_html\` (e.g. \`/home/<u123456789>/GowthamPortfolio/mail.env\`) with:
     \`\`\`env
     GMAIL_USER=vanapalligowtham890@gmail.com
     GMAIL_APP_PASSWORD=your16charapppassword
     \`\`\`
   - **Or inside \`public_html/api/\`:** Copy \`mail-config.example.php\` to \`mail-config.php\` and fill in your Gmail App Password (\`.htaccess\` blocks direct HTTP access to \`mail-config.php\` and \`storage/\`).
   - All submissions are also saved safely inside \`public_html/storage/inquiries.sqlite\` (or \`inquiries.ndjson\`), blocked from web access by \`storage/.htaccess\`.

## Option B (If your hPanel account includes Managed Node.js Web App): \`hostinger-nodejs-app.zip\`

1. In hPanel -> **Websites** -> **Add website** / **Node.js Web App** -> upload \`dist/hostinger-nodejs-app.zip\` (contains \`package.json\` with \`"engines": { "node": ">=20.0.0" }\` and \`"start": "node server.js"\`).
2. Set Hostinger Environment Variables: \`GMAIL_USER\` and \`GMAIL_APP_PASSWORD\` (and optionally \`PORTFOLIO_INBOX\`).
3. Do not upload local \`.env\`, \`mail.env\`, \`assets/tts\`, or \`data/\`.
`;
  fs.writeFileSync(path.join(DIST, 'DEPLOY-HOSTINGER.md'), md, 'utf8');
}

fs.mkdirSync(DIST, {recursive: true});
buildPhpPackage();
buildNodePackage();
writeGuide();
createZipWithPosixPaths(PHP_DIR, path.join(DIST, 'hostinger-premium-public_html.zip'));
createZipWithPosixPaths(NODE_DIR, path.join(DIST, 'hostinger-nodejs-app.zip'));
console.log('Hostinger deployment bundles ready in dist/');
