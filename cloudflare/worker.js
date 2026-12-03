import {handleInquiry, handleInternship} from './inquiry.js';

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
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' https://images.unsplash.com data:; font-src 'self'; connect-src 'self'; frame-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'"
};

function withHtmlSecurityHeaders(response, statusOverride) {
  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries(HTML_SECURITY_HEADERS)) {
    headers.set(key, value);
  }
  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'text/html; charset=utf-8');
  }
  return new Response(response.body, {
    status: statusOverride || response.status,
    statusText: response.statusText,
    headers
  });
}

function logEvent(level, payload) {
  const line = JSON.stringify(payload);
  if (level === 'error') {
    console.error(line);
  } else {
    console.log(line);
  }
}

async function handleBlogRoute(request, env, url) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method Not Allowed', {
      status: 405,
      headers: {
        Allow: 'GET, HEAD',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff'
      }
    });
  }

  if (url.pathname === '/blogs/') {
    return Response.redirect(new URL(`/blogs${url.search}`, url).toString(), 301);
  }

  const rawSlug = url.pathname.slice('/blogs/'.length);
  if (rawSlug.endsWith('/')) {
    const trimmed = rawSlug.slice(0, -1);
    if (BLOG_FILES.has(trimmed)) {
      return Response.redirect(new URL(`/blogs/${trimmed}${url.search}`, url).toString(), 301);
    }
  }

  const target = BLOG_FILES.get(rawSlug);
  const fetchInit = {method: request.method, headers: request.headers};
  if (target) {
    const assetResponse = await env.ASSETS.fetch(new Request(new URL(target, url), fetchInit));
    return withHtmlSecurityHeaders(assetResponse);
  }

  const notFoundAsset = await env.ASSETS.fetch(new Request(new URL('/404.html', url), fetchInit));
  return withHtmlSecurityHeaders(notFoundAsset, 404);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    try {
      if (url.pathname === '/api/contact') {
        const response = await handleInquiry({request, env}, 'contact');
        logEvent('info', {event: 'api_inquiry', kind: 'contact', method: request.method, status: response.status});
        return response;
      }

      if (url.pathname === '/api/build-request') {
        const response = await handleInquiry({request, env}, 'build');
        logEvent('info', {event: 'api_inquiry', kind: 'build', method: request.method, status: response.status});
        return response;
      }

      if (url.pathname === '/api/internship') {
        const response = await handleInternship({request, env});
        logEvent('info', {event: 'api_inquiry', kind: 'internship', method: request.method, status: response.status});
        return response;
      }

      if (url.pathname.startsWith('/api/')) {
        logEvent('info', {event: 'api_not_found', path: url.pathname, method: request.method, status: 404});
        return new Response(JSON.stringify({error: 'Not found'}), {
          status: 404,
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'no-store',
            'X-Content-Type-Options': 'nosniff',
            'X-Frame-Options': 'SAMEORIGIN',
            'Referrer-Policy': 'strict-origin-when-cross-origin'
          }
        });
      }

      if (url.pathname.startsWith('/blogs/')) {
        return await handleBlogRoute(request, env, url);
      }

      return env.ASSETS.fetch(request);
    } catch (err) {
      logEvent('error', {
        event: 'worker_error',
        path: url.pathname,
        method: request.method,
        error: err instanceof Error ? err.message : 'unknown'
      });
      return new Response(JSON.stringify({error: 'Internal server error'}), {
        status: 500,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store',
          'X-Content-Type-Options': 'nosniff'
        }
      });
    }
  }
};
