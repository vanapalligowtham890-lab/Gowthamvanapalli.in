const BLOG_FILES = new Map([
  ['founder', '/blog-founder.html'],
  ['internships', '/blog-internships.html'],
  ['interface', '/blog-interface.html'],
  ['handoff', '/blog-handoff.html'],
  ['small-data', '/blog-small-data.html'],
  ['social', '/blog-social.html']
]);

const HTML_SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' https://images.unsplash.com data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'",
  'Cache-Control': 'public, max-age=0, must-revalidate'
};

function withSecurityHeaders(assetResponse, status = assetResponse.status) {
  const headers = new Headers(assetResponse.headers);
  for (const [k, v] of Object.entries(HTML_SECURITY_HEADERS)) {
    headers.set(k, v);
  }
  return new Response(assetResponse.body, {status, headers});
}

export async function onRequestGet(context) {
  const slug = String(context.params?.slug || '').replace(/\/+$/, '');
  const target = BLOG_FILES.get(slug);
  if (!target) {
    const notFound = await context.env.ASSETS.fetch(new URL('/404.html', context.request.url));
    return withSecurityHeaders(notFound, 404);
  }
  const res = await context.env.ASSETS.fetch(new URL(target, context.request.url));
  return withSecurityHeaders(res, 200);
}
