const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');

const ACTIVE_ASSETS = [
  'assets/cases/admissions-crm-3.jpg',
  'assets/cases/admissions-crm-3.webp',
  'assets/cases/bhasha-setu-3.jpg',
  'assets/cases/bhasha-setu-3.webp',
  'assets/cases/lead-matrix-3.jpg',
  'assets/cases/lead-matrix-3.webp',
  'assets/cases/samvad-ai-3.jpg',
  'assets/cases/samvad-ai-3.webp',
  'assets/gowtham-hero.jpg',
  'assets/gowtham-hero.webp',
  'assets/gowtham-professional-dark.png',
  'assets/gowtham-professional-dark.webp',
  'assets/gowtham-professional-light.png',
  'assets/gowtham-professional-light.webp',
  'assets/ishiva-internship-collaboration.png',
  'assets/ishiva-internship-collaboration.webp',
  'assets/ishiva-logo.svg',
  'assets/ishiva-services.png',
  'assets/ishiva-services.webp',
  'assets/logos/admissions-crm.svg',
  'assets/logos/bhasha-setu-icon.png',
  'assets/logos/bhasha-setu-official.png',
  'assets/logos/bhasha-setu-official.webp',
  'assets/logos/ira-ai-original.svg',
  'assets/logos/lead-matrix-original.png',
  'assets/logos/samvad-ai-icon.png',
  'assets/logos/samvad-ai-official.png',
  'assets/logos/samvad-ai-official.webp',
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
  'internships.js',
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

const STANDARD_ROUTES = ['work', 'practice', 'about', 'contact', 'apps', 'build', 'architecture', 'faq'];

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
  <link rel="stylesheet" href="/style.css?v=20261202b">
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

module.exports = {
  ROOT,
  ACTIVE_ASSETS,
  PUBLIC_FILES,
  STANDARD_ROUTES,
  resetDir,
  copyRel,
  buildNotFoundHtml,
  createZipWithPosixPaths
};
