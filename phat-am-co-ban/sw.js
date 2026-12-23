/* Bộ giải mã: chặn mọi yêu cầu app.html và media/..., tải bản mã rồi giải bằng khóa trong máy học sinh. */
const PHIEN = "v2";
let K = null;
const nho = new Map(); let nhoCo = 0; const NHO_MAX = 80 * 1048576;
const LOAI = {html: "text/html; charset=utf-8", mp3: "audio/mpeg", m4a: "audio/mp4", mp4: "video/mp4", webp: "image/webp", jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", gif: "image/gif", svg: "image/svg+xml", json: "application/json"};
const goc = new URL("./", self.registration.scope).href;
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
function db() { return new Promise((ok, loi) => { const r = indexedDB.open("pa-khoa", 1); r.onupgradeneeded = () => r.result.createObjectStore("k"); r.onsuccess = () => ok(r.result); r.onerror = () => loi(r.error); }); }
async function dbLay() { const d = await db(); return new Promise(ok => { const r = d.transaction("k").objectStore("k").get("k"); r.onsuccess = () => ok(r.result || null); r.onerror = () => ok(null); }); }
async function dbGhi(v) { const d = await db(); return new Promise(ok => { const t = d.transaction("k", "readwrite"); v ? t.objectStore("k").put(v, "k") : t.objectStore("k").delete("k"); t.oncomplete = () => ok(); t.onerror = () => ok(); }); }
async function layK() { if (K) return K; const raw = await dbLay(); if (!raw) return null; K = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["decrypt"]); return K; }
self.addEventListener("message", e => {
  const tra = v => e.ports[0] && e.ports[0].postMessage(v);
  if (e.data && e.data.k) e.waitUntil(crypto.subtle.importKey("raw", e.data.k, "AES-GCM", false, ["decrypt"]).then(async k => { K = k; nho.clear(); nhoCo = 0; await dbGhi(e.data.k); tra("ok"); }));
  else if (e.data && e.data.thoat) e.waitUntil(dbGhi(null).then(() => { K = null; nho.clear(); nhoCo = 0; tra("ok"); }));
  else if (e.data && e.data.hoi) e.waitUntil(layK().then(k => tra(!!k)));
});
async function giai(rel, url) {
  const trang = rel.endsWith(".html");   // trang: luôn hỏi mạng bản mới nhất, không giữ trong bộ nhớ
  if (!trang && nho.has(rel)) { const b = nho.get(rel); nho.delete(rel); nho.set(rel, b); return b; }
  const k = await layK(); if (!k) return "khoa";
  const r = trang ? await fetch(url, {cache: "no-cache"}).catch(() => fetch(url, {cache: "force-cache"})) : await fetch(url, {cache: "default"}); if (!r.ok) return r.status;
  const buf = new Uint8Array(await r.arrayBuffer());
  let b; try { b = new Uint8Array(await crypto.subtle.decrypt({name: "AES-GCM", iv: buf.subarray(0, 12)}, k, buf.subarray(12))); } catch (x) { return "sai"; }
  if (trang) return b;
  nho.set(rel, b); nhoCo += b.length;
  while (nhoCo > NHO_MAX && nho.size > 1) { const [k0, v0] = nho.entries().next().value; nho.delete(k0); nhoCo -= v0.length; }
  return b;
}
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url); if (!u.href.startsWith(goc) || e.request.method !== "GET") return;
  const rel = decodeURIComponent(u.pathname.slice(new URL(goc).pathname.length));
  if (rel !== "app.html" && !rel.startsWith("media/")) return;
  e.respondWith((async () => {
    const b = await giai(rel, goc + rel.split("/").map(encodeURIComponent).join("/"));
    if (b === "khoa" || b === "sai") return rel.endsWith(".html") ? Response.redirect(goc + "?dang-nhap", 302) : new Response("", {status: 403});
    if (typeof b === "number") return new Response("", {status: b});
    const loai = LOAI[(rel.split(".").pop() || "").toLowerCase()] || "application/octet-stream";
    const h = {"Content-Type": loai, "Accept-Ranges": "bytes", "Cache-Control": "no-store"};
    const rg = e.request.headers.get("range"), m = rg && /bytes=(\d*)-(\d*)/.exec(rg);
    if (m) {
      let a = m[1] === "" ? Math.max(0, b.length - +m[2]) : +m[1], z = m[1] !== "" && m[2] !== "" ? Math.min(+m[2], b.length - 1) : b.length - 1;
      if (a >= b.length) return new Response("", {status: 416, headers: {"Content-Range": `bytes */${b.length}`}});
      return new Response(b.slice(a, z + 1), {status: 206, headers: {...h, "Content-Range": `bytes ${a}-${z}/${b.length}`, "Content-Length": String(z - a + 1)}});
    }
    return new Response(b, {status: 200, headers: {...h, "Content-Length": String(b.length)}});
  })());
});
