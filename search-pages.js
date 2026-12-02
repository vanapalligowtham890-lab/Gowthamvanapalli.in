const fs = require('node:fs');
const path = require('node:path');
const {PROJECTS, studioPages, caseMarkup} = require('./studio');
const {securityHeaders} = require('./security');

const origin = 'https://gowthamvanapalli.in';
const publications = new Map([['ishiva-digital-technologies', 'ishiva-digital-technologies.html'], ['blogs', 'blogs.html']]);
for (const id of ['founder', 'internships', 'interface', 'handoff', 'small-data', 'social']) {
  publications.set('blogs/' + id, 'blog-' + id + '.html');
}
const studio = studioPages(PROJECTS);
const descriptions = {
  '': ['Gowtham Vanapalli | AI Engineer & Founder of Ishiva Digital Technologies', 'Explore Gowtham Vanapalli’s work in voice AI, machine learning and web engineering, and meet Ishiva Digital Technologies.'],
  about: ['About Gowtham Vanapalli', 'Meet the founder of Ishiva Digital Technologies and learn about his engineering practice and internship program.'],
  work: ['Selected engineering projects', 'Explore seven projects by Gowtham Vanapalli, including Ishiva Digital Technologies, IRA AI and Agent Prayath.'],
  practice: ['Engineering practice', 'How Gowtham defines a product problem, builds a working system and evaluates the result.'],
  contact: ['Contact Gowtham Vanapalli', 'Send Gowtham a message about an engineering project, an early prototype or a research collaboration.'],
  apps: ['Apps directory', 'Browse Gowtham’s engineering projects, including the Agent Prayath desktop coding assistant.'],
  build: ['Build with Gowtham', 'Submit your project brief for a collaboration in AI, web development or data science.'],
  architecture: ['Engineering stack', 'Explore the tools and technologies behind Gowtham’s featured engineering projects.'],
  faq: ['Portfolio FAQ', 'Find answers about the portfolio walkthrough and how to propose a collaboration.']
};
const aliases = new Map(Object.entries({journal: 'blogs', blog: 'blogs', portfolio: 'work', contacts: 'contact', app: 'apps', stack: 'architecture', 'index.html': ''}));
for (const [route, file] of publications) aliases.set(file, route);
for (const id of ['interface', 'handoff', 'small-data', 'social']) {
  aliases.set('journal/' + id, 'blogs/' + id);
  aliases.set('journal-' + id + '.html', 'blogs/' + id);
}
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const escape = s => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const routes = [...Object.keys(descriptions), ...Object.keys(PROJECTS).map(id => 'case/' + id), ...publications.keys()];

function portfolioPage(route) {
  const rawSlug = route.startsWith('case/') ? route.slice(5) : null;
  const slug = rawSlug && Object.hasOwn(PROJECTS, rawSlug) ? rawSlug : null;
  if (rawSlug && !slug) return null;
  const page = slug ? 'case' : route || 'home';
  const [label, description] = slug ? [PROJECTS[slug].title, PROJECTS[slug].intro] : descriptions[route];
  const title = escape(route ? label + ' | Gowtham Vanapalli' : label);
  let html = read('index.html');
  if (route) html = html.replace('<html lang="en" class="is-booting">', '<html lang="en">');
  if (Object.hasOwn(studio, page)) {
    const [heading, body] = studio[page];
    html = html.replace('</main>', '<section class="page studio-page" data-page="' + page + '"><h1>' + heading + '</h1><div>' + body + '</div></section></main>');
  }
  if (slug) html = html.replace('id="case-study"></article>', () => 'id="case-study">' + caseMarkup(slug) + '</article>');
  return html.replace(/<title>.*?<\/title>/, '<title>' + title + '</title>')
    .replace(/(<meta name="description" content=")[^"]+/, '$1' + escape(description))
    .replace(/(<meta property="og:title" content=")[^"]+/, '$1' + title)
    .replace(/(<meta property="og:description" content=")[^"]+/, '$1' + escape(description))
    .replace(/(<link rel="canonical" href=")[^"]+/, '$1' + origin + '/' + route)
    .replace(/(<section class="page [^"]*" data-page="([^"]+)"[^>]*?)>/g, (_, tag, id) => {
      tag = tag.replace(/ is-active| hidden/g, '');
      return id === page ? tag.replace('class="page ', 'class="page is-active ') + '>' : tag + ' hidden>';
    });
}

function buildSitemapXml() {
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    routes.map(r => '<url><loc>' + origin + '/' + r + '</loc></url>').join('') +
    '</urlset>\n';
}

function buildRobotsTxt() {
  return 'User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ' + origin + '/sitemap.xml\n';
}

function searchPages(req, res) {
  if (!['GET', 'HEAD'].includes(req.method)) return false;
  const [pathname, query] = (req.url || '/').split('?');
  const key = pathname.replace(/^\/+/, '').replace(/\/+$/, '');
  if (aliases.has(key) || (routes.includes(key) && pathname !== '/' + key)) {
    const dest = '/' + (aliases.get(key) ?? key);
    if (!dest.startsWith('//')) {
      res.writeHead(301, {
        ...securityHeaders(req),
        Location: dest + (query ? '?' + query : '')
      }).end();
      return true;
    }
  }
  let content, type = 'text/html; charset=utf-8';
  if (key === 'sitemap.xml') {
    type = 'application/xml; charset=utf-8';
    content = buildSitemapXml();
  } else if (key === 'robots.txt') {
    type = 'text/plain; charset=utf-8';
    content = buildRobotsTxt();
  } else if (publications.has(key)) {
    content = read(publications.get(key));
  } else if (key === 'assets/ishiva-logo.svg') {
    type = 'image/svg+xml';
    content = read(key);
  } else if (routes.includes(key)) {
    content = portfolioPage(key);
  } else if (key.startsWith('case/') || key.startsWith('journal/') || key.startsWith('blogs/')) {
    res.writeHead(404, {...securityHeaders(req), 'Content-Type': 'text/plain; charset=utf-8'}).end('Page not found');
    return true;
  } else {
    return false;
  }
  const isHtml = type.startsWith('text/html');
  res.writeHead(200, {
    ...securityHeaders(req, {isHtml}),
    'Content-Type': type,
    'Cache-Control': 'no-cache'
  });
  res.end(req.method === 'HEAD' ? undefined : content);
  return true;
}

searchPages.routes = routes;
searchPages.publications = publications;
searchPages.aliases = aliases;
searchPages.portfolioPage = portfolioPage;
searchPages.buildSitemapXml = buildSitemapXml;
searchPages.buildRobotsTxt = buildRobotsTxt;
module.exports = searchPages;
