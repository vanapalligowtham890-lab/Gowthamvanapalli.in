const fs = require('node:fs');
const path = require('node:path');
const {PROJECTS, studioPages, caseMarkup} = require('./studio');
const {securityHeaders} = require('./security');

const origin = 'https://gowthamvanapalli.in';
const lastmod = '2026-12-03';
const publications = new Map([['ishiva-digital-technologies', 'ishiva-digital-technologies.html'], ['blogs', 'blogs.html']]);
for (const id of ['founder', 'internships', 'interface', 'handoff', 'small-data', 'social']) {
  publications.set('blogs/' + id, 'blog-' + id + '.html');
}
const studio = studioPages(PROJECTS);
const descriptions = {
  '': ['Gowtham Vanapalli | AI Engineer & Founder of Ishiva Digital Technologies', 'Gowtham Vanapalli in Kakinada, Andhra Pradesh: voice AI, RAG chatbots, full-stack web engineering, Ishiva Digital Technologies services and 18+ software internships in India.'],
  about: ['About Gowtham Vanapalli — AI Engineer in Kakinada, Andhra Pradesh', 'Meet Gowtham Vanapalli, AI engineer, full-stack builder and founder of Ishiva Digital Technologies in Kakinada, Andhra Pradesh, plus 18+ student software internships.'],
  work: ['Selected AI & Full-Stack Projects | Gowtham Vanapalli', 'Explore seven engineering projects by Gowtham Vanapalli: Samvad AI, Bhasha Setu, Admissions CRM, Agent Prayath, Lead Matrix Pro, Ishiva and IRA AI.'],
  practice: ['AI & Web Engineering Practice in Kakinada | Gowtham Vanapalli', 'How Gowtham Vanapalli and Ishiva Digital Technologies in Kakinada, Andhra Pradesh turn product problems into web apps, data pipelines, and AI workflows.'],
  contact: ['Contact Gowtham Vanapalli — Kakinada, Andhra Pradesh & Remote India', 'Contact Gowtham Vanapalli in Kakinada, Andhra Pradesh for AI systems, web development, Ishiva Digital Technologies projects, or engineering collaborations.'],
  apps: ['Apps Directory & Open Source | Gowtham Vanapalli', 'Browse Gowtham Vanapalli’s AI apps, Telugu voice agents, RAG chatbots, automation pipelines, Ishiva Digital Technologies services, and 18+ software internships.'],
  build: ['Build with Gowtham Vanapalli | Custom AI & Web Systems', 'Submit your project brief to build voice AI, RAG chatbots, or full-stack web applications with Gowtham Vanapalli and Ishiva Digital Technologies.'],
  architecture: ['AI & Full-Stack Engineering Stack | Gowtham Vanapalli', 'Explore the frameworks, Indian speech engines (Gnani Prisma, FastConformer), RAG pipelines, SQLite WAL, and cloud stacks powering Gowtham Vanapalli’s systems.'],
  faq: ['FAQ — Gowtham Vanapalli, Ishiva Digital Technologies & Internships', 'Direct answers about Gowtham Vanapalli, Ishiva Digital Technologies in Kakinada, Andhra Pradesh, and 18+ software internships in Andhra Pradesh and India.']
};
const caseSeoDescriptions = {
  'admissions-crm': 'Admissions CRM by Gowtham Vanapalli: Next.js 15 and SQLite WAL telephony lead matrix scoring consultations and dispatching WhatsApp follow-ups.',
  'samvad-ai': 'Samvad AI by Gowtham Vanapalli: multilingual Telugu & Hindi voice calling agent using Gnani Prisma STT, Timbre TTS, Gemini 2.5 and SQLite caching.',
  'lead-matrix': 'Lead Matrix Pro by Gowtham Vanapalli: asynchronous Python pipeline combining LLM ICP scoring and SHA-256 deduplication for enterprise outreach.',
  'ira-ai': 'IRA AI by Gowtham Vanapalli: RAG and API-powered AI chatbot featuring cartoon-voice learning mode for kids and playful math and science for adults.',
  'ishiva': 'Ishiva Digital Technologies in Kakinada, Andhra Pradesh: web development, SEO, digital marketing, workflow automation and 18+ student internships.',
  'bhasha-setu': 'Bhasha Setu by Gowtham Vanapalli: real-time Indic speech-to-speech translation over full-duplex WebSockets, Indic FastConformer and FastAPI under 300ms latency.',
  'agent-prayath': 'Agent Prayath by Gowtham Vanapalli: Python & CustomTkinter desktop AI coding assistant using Gemini and OpenRouter for code inspection, test cases and viva prep.'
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

function routeSchema(route, slug, title, description) {
  if (slug) {
    return JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: PROJECTS[slug].title,
      applicationCategory: 'DeveloperApplication',
      description,
      url: `${origin}/${route}`,
      author: {'@type': 'Person', name: 'Gowtham Vanapalli', url: `${origin}/about`}
    });
  }
  if (route === 'work') {
    return JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: title,
      description,
      url: `${origin}/work`,
      itemListElement: Object.keys(PROJECTS).map((id, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: PROJECTS[id].title,
        url: `${origin}/case/${id}`
      }))
    });
  }
  if (route === 'about') {
    return JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      mainEntity: {
        '@type': 'Person',
        name: 'Gowtham Vanapalli',
        jobTitle: 'AI Engineer, Full-Stack Developer & Founder of Ishiva Digital Technologies',
        url: `${origin}/about`,
        homeLocation: {'@type': 'Place', name: 'Kakinada, Andhra Pradesh, India'},
        alumniOf: {'@type': 'CollegeOrUniversity', name: 'Aditya University'},
        sameAs: ['https://github.com/vanapalligowtham890-lab', 'https://www.linkedin.com/in/gowtham-ai-dev/']
      }
    });
  }
  if (route === 'faq') {
    return JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Who is Gowtham Vanapalli?',
          acceptedAnswer: {'@type': 'Answer', text: 'Gowtham Vanapalli is an AI engineer, full-stack developer, and founder of Ishiva Digital Technologies in Kakinada, Andhra Pradesh, India, building Samvad AI, Bhasha Setu, IRA AI, and production web systems.'}
        },
        {
          '@type': 'Question',
          name: 'How do I apply for software internships in Andhra Pradesh and India at Ishiva Digital Technologies?',
          acceptedAnswer: {'@type': 'Answer', text: 'Apply online at https://gowthamvanapalli.in/blogs/internships. Applicants must be 18+, provide a valid contact number, select their work location with Ishiva, choose at least one frontend and one backend skill, upload a CV/resume, and write a personal introduction.'}
        },
        {
          '@type': 'Question',
          name: 'How do I watch the agents build?',
          acceptedAnswer: {'@type': 'Answer', text: 'The build starts when the page opens. You can scroll while the agents place each section.'}
        },
        {
          '@type': 'Question',
          name: 'How do I propose a collaboration?',
          acceptedAnswer: {'@type': 'Answer', text: 'Submit a project brief on https://gowthamvanapalli.in/build or email contact@gowthamvanapalli.in.'}
        }
      ]
    });
  }
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url: `${origin}/${route}`
  });
}

function portfolioPage(route) {
  const rawSlug = route.startsWith('case/') ? route.slice(5) : null;
  const slug = rawSlug && Object.hasOwn(PROJECTS, rawSlug) ? rawSlug : null;
  if (rawSlug && !slug) return null;
  const page = slug ? 'case' : route || 'home';
  const [label, defaultDesc] = slug ? [`${PROJECTS[slug].title} | Gowtham Vanapalli`, caseSeoDescriptions[slug] || PROJECTS[slug].intro] : descriptions[route];
  const title = escape(label);
  const description = escape(defaultDesc);
  const canonicalUrl = `${origin}/${route}`;
  let html = read('index.html');
  if (route) html = html.replace('<html lang="en" class="is-booting">', '<html lang="en">');
  if (Object.hasOwn(studio, page)) {
    const [heading, body] = studio[page];
    html = html.replace('</main>', '<section class="page studio-page" data-page="' + page + '"><h1>' + heading + '</h1><div>' + body + '</div></section></main>');
  }
  if (slug) html = html.replace('id="case-study"></article>', () => 'id="case-study">' + caseMarkup(slug) + '</article>');
  if (route) {
    html = html.replace('</head>', `  <script type="application/ld+json">${routeSchema(route, slug, label, defaultDesc)}</script>\n</head>`);
  }
  return html.replace(/<title>.*?<\/title>/, '<title>' + title + '</title>')
    .replace(/(<meta name="description" content=")[^"]+/, '$1' + description)
    .replace(/(<meta property="og:title" content=")[^"]+/, '$1' + title)
    .replace(/(<meta property="og:description" content=")[^"]+/, '$1' + description)
    .replace(/(<meta property="og:url" content=")[^"]+/, '$1' + canonicalUrl)
    .replace(/(<link rel="canonical" href=")[^"]+/, '$1' + canonicalUrl)
    .replace(/(<section class="page [^"]*" data-page="([^"]+)"[^>]*?)>/g, (_, tag, id) => {
      tag = tag.replace(/ is-active| hidden/g, '');
      return id === page ? tag.replace('class="page ', 'class="page is-active ') + '>' : tag + ' hidden>';
    });
}

function urlPriority(route) {
  if (route === '') return ['weekly', '1.0'];
  if (['work', 'about', 'ishiva-digital-technologies', 'blogs'].includes(route)) return ['weekly', '0.9'];
  if (route.startsWith('case/')) return ['monthly', '0.85'];
  return ['monthly', '0.8'];
}

function buildSitemapXml() {
  const entries = routes.map(r => {
    const [freq, prio] = urlPriority(r);
    return `  <url>\n    <loc>${origin}/${r}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${prio}</priority>\n  </url>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

function buildRobotsTxt() {
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    'Disallow: /storage/',
    'Disallow: /_pages/',
    `Sitemap: ${origin}/sitemap.xml`,
    ''
  ].join('\n');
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
