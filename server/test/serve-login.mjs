// Local test of the REDEFINE Login sign-in in the Customer Relationship App (port 5182): serves ../docs and runs the
// REAL server (src/worker.js) in memory with KV/D1 stand-ins and a stand-in login service. Made-up people only.
//   Agent A (has a client synced already): 012-1111111 / a@test.my   / PIN 111111
//   New agent (first-time code):            012-2222222 / new@test.my / code 222222 -> chooses a PIN
//   Owner (usage page):                     012-9999999 / kj@test.my  / PIN 999999
// Run: node test/serve-login.mjs   then open http://localhost:5182
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import worker from '../src/worker.js';

const here = path.dirname(fileURLToPath(import.meta.url)), DOCS = path.join(here, '..', '..', 'docs'), PORT = +process.env.PORT || 5182;
const kv = new Map();
const USAGE = {
  async get(k, type) { const v = kv.get(k); return v == null ? null : type === 'json' ? JSON.parse(v) : v; },
  async put(k, v) { kv.set(k, v); }, async delete(k) { kv.delete(k); },
  async list({ prefix }) { return { keys: [...kv.keys()].filter(k => k.startsWith(prefix)).map(name => ({ name })), list_complete: true }; }
};
const table = new Map();
const DB = {
  prepare() {
    let args = [];
    const st = {
      bind(...a) { args = a; return st; },
      async run() { const [email, coll, id, data, u, deleted, su] = args, k = `${email}|${coll}|${id}`, old = table.get(k); if (!old || u > old.u) table.set(k, { email, coll, id, data, u, deleted, su }); },
      async all() { const [email, since, limit] = args; return { results: [...table.values()].filter(r => r.email === email && r.su > since).sort((a, b) => a.su - b.su).slice(0, limit) }; }
    };
    return st;
  },
  async batch(list) { for (const s of list) await s.run(); }
};
// Agent A already had one client saved under their email (from the old Cloudflare email sign-in)
table.set('a@test.my|c|k1', { email: 'a@test.my', coll: 'c', id: 'k1', data: JSON.stringify({ id: 'k1', nickname: 'Kelly (synced before)', name: 'Kelly Tan', dob: '1990-12-03' }), u: 1, deleted: 0, su: 1 });

const FAKE = [{ id: 'F1', name: 'AGENT A', phone: '60121111111', email: 'a@test.my', pin: '111111', status: 'active' },
  { id: 'F2', name: 'NEW AGENT TAN', phone: '60122222222', email: 'new@test.my', code: '222222', status: 'active' },
  { id: 'F9', name: 'WONG KAH JIAN', phone: '60129999999', email: 'kj@test.my', pin: '999999', status: 'active' }], TOK = {};
function fakeLogin(p, d) {
  if (p === '/api/check') { const x = FAKE.find(y => y.id === TOK[d.token] && y.status === 'active'); return x ? { ok: true, agent: { id: x.id, name: x.name, phone: x.phone, email: x.email } } : { ok: false, error: 'signed_out' }; }
  if (p === '/api/logout') { delete TOK[d.token]; return { ok: true }; }
  const ph = String(d.phone || '').replace(/\D/g, '').replace(/^0/, '60'), a = FAKE.find(x => x.phone === ph && x.email === String(d.email || '').trim().toLowerCase() && x.status === 'active');
  if (!a) return { ok: false, error: 'no_match' };
  const tok = () => { const t = 'fk' + crypto.randomBytes(12).toString('hex'); TOK[t] = a.id; return { ok: true, token: t, agent: { id: a.id, name: a.name, phone: a.phone } }; };
  if (p === '/api/login') { if (a.code && d.secret === a.code) return { ok: true, next: 'set_pin' }; return a.pin && d.secret === a.pin ? tok() : { ok: false, error: 'wrong', left: 4 }; }
  if (p === '/api/set-pin') { if (!a.code || d.code !== a.code) return { ok: false, error: 'wrong' }; if (!/^\d{6}$/.test(d.pin)) return { ok: false, error: 'pin_format' }; a.pin = d.pin; a.code = ''; return tok(); }
  return { ok: false, error: 'not_found' };
}
const env = { USAGE, DB, ASSETS: {}, OWNER_EMAIL: 'kj@test.my', LOGIN_API: `http://127.0.0.1:${PORT}/fake-login`, LOGIN_KEY: 'k'.repeat(64), OPENAI_API_KEY: '' };
const LOGIN_PUBLIC = `http://localhost:${PORT}/fake-login`;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json', '.json': 'application/json' };

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const chunks = []; for await (const c of req) chunks.push(c);
  const body = Buffer.concat(chunks);
  if (url.pathname.startsWith('/fake-login/')) {
    let d = {}; try { d = JSON.parse(body.toString() || '{}'); } catch {}
    const bearer = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '');
    if (url.pathname === '/fake-login/svc/agents') { res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify({ ok: true, agents: FAKE.map(a => ({ id: a.id, name: a.name, phone: a.phone, status: a.status })) })); }
    const r = fakeLogin(url.pathname.slice('/fake-login'.length), Object.assign(bearer ? { token: bearer } : {}, d));
    res.writeHead(r.ok === false && url.pathname === '/fake-login/api/check' ? 401 : 200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }); return res.end(JSON.stringify(r));
  }
  if (url.pathname === '/__terminate' || url.pathname === '/__restore') { FAKE[0].status = url.pathname === '/__terminate' ? 'archived' : 'active'; kv.delete('rl:list'); res.end('ok'); return; }
  if (url.pathname.startsWith('/api/')) {
    const r = await worker.fetch(new Request('https://remembered.test' + url.pathname + url.search, { method: req.method, headers: req.headers, body: ['GET', 'HEAD'].includes(req.method) ? undefined : body }), env);
    if (!/api\/(me|sync)/.test(url.pathname)) console.log(url.pathname, r.status);
    res.writeHead(r.status, Object.fromEntries(r.headers)); return res.end(Buffer.from(await r.arrayBuffer()));
  }
  let rel = decodeURIComponent(url.pathname).replace(/^\/+/, '') || 'index.html';
  const f = path.join(DOCS, rel);
  if (!f.startsWith(DOCS) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  let out = fs.readFileSync(f);
  if (rel === 'index.html') out = Buffer.from(out.toString().replace("var LOGIN = 'https://redefine-login.dwz-rooms-server.workers.dev'", `var LOGIN = '${LOGIN_PUBLIC}'`));
  if (rel === 'sw.js') { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  res.end(out);
}).listen(PORT, '127.0.0.1', () => console.log('Customer Relationship App login test: http://localhost:' + PORT));
