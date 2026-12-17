// MiniGamesHub standby on Cloudflare Pages (advanced mode).
// Replicates Vercel routing semantics: static files first, then /game/*
// (per locale) falls back to the /play shell with the URL preserved.
// NOTE: in advanced mode Pages ignores _headers/_redirects, so the 301s
// and header rules from vercel.json are implemented here. This file is
// load-bearing: without it every /game/* URL breaks.
const REDIRECTS = new Map([
  ['/game/body-drop-3d', '/game/36DO1-body-drop-3d'],
  ['/game/stickman-hook-online', '/game/I5S7H-stickman-hook-online'],
]);
const SHELLS = [
  [/^\/game\//, '/play/'],
  [/^\/es\/game\//, '/es/play/'],
  [/^\/zh\/game\//, '/zh/play/'],
  [/^\/de\/game\//, '/de/play/'],
  [/^\/pt\/game\//, '/pt/play/'],
];
const CACHE_SWR = 'public, max-age=0, s-maxage=86400, stale-while-revalidate=604800';

function withHeaders(response, pathname) {
  const headers = new Headers(response.headers);
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('X-Frame-Options', 'SAMEORIGIN');
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
  // Flipped to production 2026-12-15: noindex removed.
  if (pathname.startsWith('/_astro/')) {
    headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  } else if (
    /^\/(es\/|zh\/|de\/|pt\/)?game\//.test(pathname) ||
    pathname.startsWith('/game-index/') ||
    pathname === '/api/games.json'
  ) {
    headers.set('Cache-Control', CACHE_SWR);
  } else if (pathname === '/favicon.svg') {
    headers.set('Cache-Control', 'public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800');
  }
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (url.hostname === 'www.minigameshub.org') {
      return Response.redirect('https://minigameshub.org' + path + url.search, 301);
    }

    if (path === '/es/zh' || path.startsWith('/es/zh/')) {
      return Response.redirect(url.origin + '/zh/' + path.slice(7), 301);
    }
    if (path === '/zh/es' || path.startsWith('/zh/es/')) {
      return Response.redirect(url.origin + '/es/' + path.slice(7), 301);
    }
    const target = REDIRECTS.get(path.replace(/\/$/, ''));
    if (target) return Response.redirect(url.origin + target, 301);

    const asset = await env.ASSETS.fetch(request);
    if (asset.status !== 404) return withHeaders(asset, path);

    for (const [pattern, shellPath] of SHELLS) {
      if (pattern.test(path)) {
        const shell = await env.ASSETS.fetch(new URL(shellPath, url.origin));
        return withHeaders(new Response(shell.body, { status: 200, headers: shell.headers }), path);
      }
    }
    return withHeaders(asset, path);
  },
};
