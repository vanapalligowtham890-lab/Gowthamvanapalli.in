const fs = require('node:fs');
const path = require('node:path');
const searchPages = require('../search-pages');
const {PROJECTS} = require('../studio');
const {
  ROOT,
  ACTIVE_ASSETS,
  PUBLIC_FILES,
  STANDARD_ROUTES,
  resetDir,
  copyRel,
  buildNotFoundHtml,
  createZipWithPosixPaths
} = require('./site-manifest');

const DIST = path.join(ROOT, 'dist');
const PHP_DIR = path.join(DIST, 'hostinger-premium-public_html');
const NODE_DIR = path.join(DIST, 'hostinger-nodejs-app');

function buildPhpPackage() {
  resetDir(PHP_DIR);
  for (const rel of [...PUBLIC_FILES, ...ACTIVE_ASSETS]) {
    copyRel(rel, PHP_DIR);
  }
  copyRel('hostinger/htaccess', PHP_DIR, '.htaccess');
  copyRel('hostinger/api/submit.php', PHP_DIR, 'api/submit.php');
  copyRel('hostinger/api/mail-config.example.php', PHP_DIR, 'api/mail-config.example.php');
  copyRel('hostinger/storage.htaccess', PHP_DIR, 'storage/.htaccess');

  for (const route of STANDARD_ROUTES) {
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
