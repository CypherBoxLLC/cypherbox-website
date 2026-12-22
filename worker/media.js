// Serves the videos in /media/ with byte ranges.
//
// Cloudflare's static assets always send a whole file, even when a browser asks for only part of it. Safari on
// iPhone and iPad won't play a video unless the server sends just the part it asked for (status 206), and every
// browser needs it to jump ahead in a long video. wrangler.jsonc runs this code only for /media/*; every other
// address is still served as a plain static file, with no code running.
//
// It reads the file from the static assets and passes on only the bytes asked for, without holding the file in
// memory. The static assets don't say how big a file is, so the sizes come from worker/media-sizes.json, which
// `npm run build` writes from the files it's about to deploy (scripts/media-sizes.mjs). A request without a Range header, or with one this doesn't handle (several ranges at once), gets the
// whole file, which the HTTP rules allow.

import sizes from './media-sizes.json';

const METHODS = new Set(['GET', 'HEAD']);

export default {
  async fetch(request, env) {
    if (!METHODS.has(request.method)) {
      return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
    }
    // the whole file, as the static assets serve it (with the headers from public/_headers)
    const asset = await env.ASSETS.fetch(new Request(request.url));
    const headers = new Headers(asset.headers);
    const size = sizes[new URL(request.url).pathname];
    if (!asset.ok || !Number.isSafeInteger(size) || size <= 0) {
      return new Response(request.method === 'HEAD' ? null : asset.body, { status: asset.status, headers });
    }
    headers.set('Accept-Ranges', 'bytes');

    const range = parseRange(request.headers.get('Range'), size);
    if (range === null) {
      if (request.method === 'HEAD') {
        await asset.body?.cancel();
        return new Response(null, { status: 200, headers });
      }
      return new Response(asset.body, { status: 200, headers });
    }
    if (range === 'unsatisfiable') {
      await asset.body?.cancel();
      headers.delete('Content-Length');
      headers.set('Content-Range', `bytes */${size}`);
      return new Response(null, { status: 416, headers });
    }

    const { start, end } = range;
    const length = end - start + 1;
    headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
    headers.set('Content-Length', String(length));
    if (request.method === 'HEAD') {
      await asset.body?.cancel();
      return new Response(null, { status: 206, headers });
    }
    return new Response(slice(asset.body, start, length), { status: 206, headers });
  },
};

// "bytes=START-END", "bytes=START-" or "bytes=-LAST": the first and last byte to send. null means send the whole
// file (no Range header, or a form this doesn't handle); 'unsatisfiable' means the range is outside the file.
function parseRange(header, size) {
  const m = /^bytes=(\d*)-(\d*)$/.exec((header ?? '').trim());
  if (!m || (m[1] === '' && m[2] === '')) return null;
  if (m[1] === '') {
    const last = Number(m[2]);
    if (last === 0) return 'unsatisfiable';
    return { start: Math.max(0, size - last), end: size - 1 };
  }
  const start = Number(m[1]);
  const end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1);
  if (start >= size || start > end) return 'unsatisfiable';
  return { start, end };
}

// The body with its first `start` bytes skipped and only `length` bytes passed on; reading stops once they're sent.
function slice(body, start, length) {
  const { readable, writable } = new FixedLengthStream(length);
  const reader = body.getReader();
  const writer = writable.getWriter();
  (async () => {
    let seen = 0;
    let left = length;
    try {
      while (left > 0) {
        const { done, value } = await reader.read();
        if (done) break;
        const from = Math.max(0, start - seen);
        seen += value.byteLength;
        if (from >= value.byteLength) continue;
        const part = value.subarray(from, from + left);
        await writer.write(part);
        left -= part.byteLength;
      }
      await writer.close();
    } catch (error) {
      await writer.abort(error).catch(() => {});
    } finally {
      await reader.cancel().catch(() => {});
    }
  })();
  return readable;
}
