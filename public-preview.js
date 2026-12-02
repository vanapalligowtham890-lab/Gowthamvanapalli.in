const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const {receiveInquiry} = require('./inquiries');
const root = __dirname;
const files = new Set(['index.html','style.css','studio.js','app.js','construction.js','boot.js','ishiva-redirect.js','blogs.css','ishiva.css','favicon.svg']);
const source = ['index.html','app.js','studio.js','style.css','blogs.html','blogs.css','ishiva-digital-technologies.html','ishiva.css'].map(f => fs.readFileSync(path.join(root,f),'utf8')).join('\n');
for (const match of source.matchAll(/(?:assets|fonts)\/[\w./-]+\.(?:jpg|webp|png|woff2|svg)/g)) files.add(match[0]);
const pages = new Set('/ /work /portfolio /apps /app /practice /architecture /stack /journal /blogs /blog /about /contact /contacts /build /faq'.split(' '));
const types = {'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.jpg':'image/jpeg','.woff2':'font/woff2','.svg':'image/svg+xml'};
http.createServer(async (req,res) => {
  if (require('./search-pages')(req,res)) return;
  const url = (req.url || '/').split('?')[0];
  if (req.method === 'POST' && ['/api/contact','/api/build-request'].includes(url)) return receiveInquiry(req,res,url === '/api/contact' ? 'contact':'build');
  const file = pages.has(url) || /^\/case\/[a-z0-9-]+$/.test(url) ? 'index.html' : url.slice(1);
  if (!['GET','HEAD'].includes(req.method) || !files.has(file)) {res.writeHead(404).end();return;}
  try {
    const data = await fs.promises.readFile(path.join(root,file));
    res.writeHead(200,{'Content-Type':types[path.extname(file)],'X-Content-Type-Options':'nosniff','Cache-Control':'no-cache'});
    res.end(req.method === 'HEAD' ? undefined : data);
  } catch {res.writeHead(404).end();}
}).listen(Number(process.env.PORT || 4177),'127.0.0.1',()=>console.log('Public preview ready'));
