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
  buildNotFoundHtml
} = require('./site-manifest');

const DIST = path.join(ROOT, 'dist');
const CF_DIR = path.join(DIST, 'cloudflare-pages');

function buildCloudflareOutput() {
  resetDir(CF_DIR);
  for (const rel of [...PUBLIC_FILES, ...ACTIVE_ASSETS]) {
    copyRel(rel, CF_DIR);
  }
  copyRel('cloudflare/_headers', CF_DIR, '_headers');
  copyRel('cloudflare/_redirects', CF_DIR, '_redirects');

  for (const route of STANDARD_ROUTES) {
    const html = searchPages.portfolioPage(route);
    fs.writeFileSync(path.join(CF_DIR, `${route}.html`), html, 'utf8');
  }
  for (const slug of Object.keys(PROJECTS)) {
    const html = searchPages.portfolioPage(`case/${slug}`);
    const out = path.join(CF_DIR, 'case', `${slug}.html`);
    fs.mkdirSync(path.dirname(out), {recursive: true});
    fs.writeFileSync(out, html, 'utf8');
  }

  fs.writeFileSync(path.join(CF_DIR, 'sitemap.xml'), searchPages.buildSitemapXml(), 'utf8');
  fs.writeFileSync(
    path.join(CF_DIR, 'robots.txt'),
    'User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: https://gowthamvanapalli.in/sitemap.xml\n',
    'utf8'
  );
  fs.writeFileSync(path.join(CF_DIR, '404.html'), buildNotFoundHtml(), 'utf8');
}

function writeGuide() {
  const md = `# Deploying gowthamvanapalli.in on Cloudflare Workers + Static Assets (Zero Downtime & Full SEO)

**Important Sequence Rule:** Deploy and verify everything on the \`*.workers.dev\` preview URL **first** before changing nameservers at Hostinger or canceling Hostinger Web Hosting.

## Phase 1 — Deploy from GitHub to Cloudflare Workers (Free Plan)
1. Sign up / log in at https://dash.cloudflare.com -> **Workers & Pages** -> **Create** -> **Import a repository**.
2. Select repository: \`vanapalligowtham890-lab/Gowthamvanapalli.in\` (\`main\` branch).
3. Configure build settings (Workers Builds defaults):
   - **Build command:** \`npm run build:cf\`
   - **Deploy command:** \`npx wrangler deploy\`
   - Configuration is read automatically from \`wrangler.jsonc\` (\`main: cloudflare/worker.js\`, \`assets.directory: ./dist/cloudflare-pages\`).
4. Click **Save and Deploy**.

## Phase 2 — Configure Contact & Build Form Notifications (Secrets Stay Out of Git)
In Cloudflare Dashboard -> **Workers & Pages** -> **\`gowthamvanapalli\`** -> **Settings** -> **Variables and Secrets**, add **one** of these free delivery secrets (all notify \`vanapalligowtham890@gmail.com\`):

- **Option A — Resend (Free: 3,000 emails/mo):**
  - \`RESEND_API_KEY\` = your Resend API key (from resend.com; verify \`gowthamvanapalli.in\` in Resend after DNS cutover, or test \`vanapalligowtham890@gmail.com\` immediately with \`onboarding@resend.dev\`).
- **Option B — Google Apps Script Relay (100% Free, Google-only):**
  - Paste \`cloudflare/apps-script-mailer.gs\` into script.google.com under \`vanapalligowtham890@gmail.com\`, deploy as Web App (Anyone), and set:
  - \`GMAIL_WEBHOOK_URL\` = Web App URL
  - \`GMAIL_WEBHOOK_SECRET\` = random secret string matching Script Properties
- **Option C — Web3Forms (Free):**
  - \`WEB3FORMS_ACCESS_KEY\` = access key from web3forms.com linked to \`vanapalligowtham890@gmail.com\`.

*(Optional: you can also set \`NOTIFY_EMAIL\` if you ever want notifications sent elsewhere.)*

Then trigger a fresh deploy or retry the latest deployment so the secrets take effect, and test the \`*.workers.dev\` URL (check \`/\`, \`/work\`, \`/about\`, \`/blogs/founder\`, \`/case/samvad-ai\`, \`/sitemap.xml\`, and submit a test message on \`/contact\`).

## Phase 3 — Cut Over Custom Domain \`gowthamvanapalli.in\` (Zero Downtime)
1. First add \`gowthamvanapalli.in\` as a zone/domain in Cloudflare DNS (review imported DNS records — keep any existing \`MX\` and \`TXT\` records for \`contact@gowthamvanapalli.in\` email routing / Hostinger email / Google Search Console verification TXT!).
2. In **Workers & Pages** -> **\`gowthamvanapalli\`** -> **Settings** -> **Domains & Routes** -> **Add** -> **Custom domain**, add \`gowthamvanapalli.in\` and \`www.gowthamvanapalli.in\`.
3. Copy the two assigned Cloudflare nameservers (\`*.ns.cloudflare.com\`).
4. In **Hostinger hPanel -> Domains -> \`gowthamvanapalli.in\` -> DNS / Nameservers -> Change Nameservers**, replace Hostinger's nameservers with the two Cloudflare nameservers and save.
5. In **Cloudflare -> SSL/TLS**, set encryption mode to **Full (strict)**, and under **Edge Certificates** enable **Always Use HTTPS**.

## Phase 4 — Post-Migration Check & Canceling Hostinger Paid Web Hosting
1. Verify \`https://gowthamvanapalli.in/\` (SSL padlock active), \`https://gowthamvanapalli.in/sitemap.xml\`, and submit \`/contact\` and \`/build\` forms live.
2. In **Google Search Console**, inspect \`https://gowthamvanapalli.in/\` and confirm \`sitemap.xml\` still reads **24 pages** cleanly.
3. After 24 hours on Cloudflare, in **Hostinger -> Billing -> Subscriptions**, cancel **only** the **Premium Web Hosting** plan — **keep your Domain Registration active** at Hostinger so you keep ownership of \`gowthamvanapalli.in\` (and note: if \`contact@gowthamvanapalli.in\` used Hostinger Email included with the hosting plan, switch email forwarding to **Cloudflare Email Routing** for free before canceling hosting!).
`;
  fs.writeFileSync(path.join(DIST, 'DEPLOY-CLOUDFLARE.md'), md, 'utf8');
}

buildCloudflareOutput();
writeGuide();
console.log('Cloudflare build output ready at dist/cloudflare-pages');
