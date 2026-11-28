/* JATIN site host. Every response gets the security headers; *.mp4 streams from R2 (range requests, for Safari and
   for scrubbing), everything else is the static asset. */
interface Env { ASSETS: { fetch(r: Request): Promise<Response> }; MEDIA: R2Bucket }

/* What the page actually loads (2026-11-28): inline script + style, Google Fonts, blob: images and one blob: worker
   (SKILLS case bake), data: fonts, the contact Worker and Cloudflare's DNS-over-HTTPS (the email MX check). */
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob:",
  "media-src 'self' blob:",
  "worker-src 'self' blob:",
  "connect-src 'self' https://contact.thotahub.in https://cloudflare-dns.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self' mailto:",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");
const SEC: Record<string, string> = {
  "Content-Security-Policy": CSP,
  "Strict-Transport-Security": "max-age=15552000; includeSubDomains",
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  "Cross-Origin-Opener-Policy": "same-origin",
};
function secure(r: Response): Response {
  const out = new Response(r.body, r);
  for (const [k, v] of Object.entries(SEC)) out.headers.set(k, v);
  return out;
}

async function video(req: Request, env: Env, key: string): Promise<Response> {
  const head = req.method === "HEAD";
  const range = req.headers.get("range");
  const obj = await env.MEDIA.get(key, range ? { range: req.headers, onlyIf: req.headers } : { onlyIf: req.headers });
  if (!obj) return new Response("not found", { status: 404 });
  const h = new Headers();
  obj.writeHttpMetadata(h);
  h.set("etag", obj.httpEtag);
  h.set("accept-ranges", "bytes");
  h.set("content-type", "video/mp4");
  h.set("cache-control", "public, max-age=86400");
  if (!("body" in obj)) return new Response(null, { status: 304, headers: h });   /* onlyIf matched: not modified */
  const size = obj.size, r = obj.range as { offset?: number; length?: number; suffix?: number } | undefined;
  if (range && r) {
    const start = r.suffix != null ? size - r.suffix : (r.offset ?? 0);
    const len = r.suffix != null ? r.suffix : (r.length ?? size - start);
    h.set("content-range", `bytes ${start}-${start + len - 1}/${size}`);
    h.set("content-length", String(len));
    return new Response(head ? null : obj.body, { status: 206, headers: h });
  }
  h.set("content-length", String(size));
  return new Response(head ? null : obj.body, { status: 200, headers: h });
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    if (req.method !== "GET" && req.method !== "HEAD") return secure(new Response("GET only", { status: 405, headers: { allow: "GET, HEAD" } }));
    if (url.pathname.endsWith(".mp4")) return secure(await video(req, env, decodeURIComponent(url.pathname.slice(1))));
    return secure(await env.ASSETS.fetch(req));
  },
};
