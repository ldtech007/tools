// Same-origin relay for X media (video.twimg.com / pbs.twimg.com).
// Some networks cannot reach X's CDN directly even though the resolver APIs
// work, so the X video downloader falls back to this endpoint. Host allowlist
// keeps it from becoming an open proxy.
const ALLOWED_HOSTS = new Set(['video.twimg.com', 'pbs.twimg.com']);

interface PagesContext {
  request: Request;
}

export async function onRequest(context: PagesContext): Promise<Response> {
  const { request } = context;
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method not allowed', { status: 405 });
  }
  const params = new URL(request.url).searchParams;
  const target = params.get('u') || '';
  let upstreamUrl: URL;
  try {
    upstreamUrl = new URL(target);
  } catch {
    return new Response('Bad url', { status: 400 });
  }
  if (upstreamUrl.protocol !== 'https:' || !ALLOWED_HOSTS.has(upstreamUrl.hostname)) {
    return new Response('Host not allowed', { status: 403 });
  }

  const headers = new Headers();
  const range = request.headers.get('range');
  if (range) headers.set('range', range);
  headers.set('user-agent', 'Mozilla/5.0 (compatible; ldtiger-tools/1.0)');

  const upstream = await fetch(upstreamUrl.toString(), {
    method: request.method,
    headers,
  });
  if (!upstream.ok && upstream.status !== 206) {
    return new Response('Upstream error ' + upstream.status, { status: 502 });
  }

  const out = new Headers();
  for (const name of ['content-type', 'content-length', 'content-range', 'accept-ranges']) {
    const value = upstream.headers.get(name);
    if (value) out.set(name, value);
  }
  if (!out.has('accept-ranges')) out.set('accept-ranges', 'bytes');
  const filename = (params.get('name') || '').replace(/[^\w.\- ]+/g, '').slice(0, 120);
  if (filename) {
    out.set('content-disposition', `attachment; filename="${filename}"`);
  }
  out.set('cache-control', 'private, max-age=3600');
  return new Response(request.method === 'HEAD' ? null : upstream.body, {
    status: upstream.status,
    headers: out,
  });
}
