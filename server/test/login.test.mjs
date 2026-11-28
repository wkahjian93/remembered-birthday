// REDEFINE Login checks without Cloudflare: node test/login.test.mjs
import worker from '../src/worker.js';

const kv = new Map();
const USAGE = {
  async get(k, type) { const v = kv.get(k); return v == null ? null : type === 'json' ? JSON.parse(v) : v; },
  async put(k, v) { kv.set(k, v); },
  async delete(k) { kv.delete(k); },
  async list({ prefix }) { return { keys: [...kv.keys()].filter(k => k.startsWith(prefix)).map(name => ({ name })), list_complete: true }; }
};
// the same tiny D1 stand-in as sync.test.mjs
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
// stand-in REDEFINE Login
const AG = { 'tok-a': { id: 'L1', name: 'AGENT A', phone: '60121110001', email: 'Agent.A@x.com' }, 'tok-boss': { id: 'L9', name: 'BOSS', phone: '60190000000', email: 'boss@x.com' } };
let listMode = 'ok', listCalls = 0;
globalThis.fetch = async (url, opts = {}) => {
  if (url === 'https://login.test/api/check') { const a = AG[JSON.parse(opts.body).token]; return new Response(JSON.stringify(a && !a.off ? { ok: true, agent: { id: a.id, name: a.name, phone: a.phone, email: a.email } } : { ok: false }), { status: a && !a.off ? 200 : 401 }); }
  if (url === 'https://login.test/svc/agents') {
    listCalls++;
    if (listMode === 'down') throw new Error('unreachable');
    if (opts.headers['x-service-key'] !== 'k'.repeat(64)) return new Response('{}', { status: 403 });
    return new Response(JSON.stringify({ ok: true, agents: Object.values(AG).map(a => ({ id: a.id, name: a.name, phone: a.phone, status: a.off ? 'archived' : 'active' })) }), { status: 200 });
  }
  throw new Error('unexpected ' + url);
};
const env = { USAGE, DB, ASSETS: {}, OWNER_EMAIL: 'boss@x.com', LOGIN_API: 'https://login.test', LOGIN_KEY: 'k'.repeat(64) };
const req = (path, { body, session, method } = {}) => worker.fetch(new Request('https://remembered.test' + path, {
  method: method || (body ? 'POST' : 'GET'), headers: Object.assign({ 'Content-Type': 'application/json' }, session ? { Authorization: 'Bearer ' + session } : {}), body: body ? JSON.stringify(body) : undefined }), env);
const results = [];
const check = (name, ok, extra = '') => results.push(`${ok ? 'PASS' : 'FAIL'} ${name} ${extra}`);
const clearCache = () => kv.delete('rl:list');

// an agent already had clients synced under their email (from the old email sign-in)
table.set('agent.a@x.com|c|k1', { email: 'agent.a@x.com', coll: 'c', id: 'k1', data: JSON.stringify({ id: 'k1', nickname: 'Kelly' }), u: 1, deleted: 0, su: 1 });

let r = await req('/api/rlsignin', { body: { rltoken: 'nope' } });
check('unknown login token refused', r.status === 401);
r = await req('/api/me');
check('no session, no access', r.status === 401);
r = await req('/api/rlsignin', { body: { rltoken: 'tok-a' } });
const a = await r.json();
check('sign-in gives a session filed under the agent email (lower-case)', r.status === 200 && /^rs1\.[0-9a-f]{40}$/.test(a.session) && a.email === 'agent.a@x.com', JSON.stringify(a).slice(0, 90));
check('only a hash of the session is kept', ![...kv.keys(), ...kv.values()].some(x => String(x).includes(a.session)));
r = await req('/api/me', { session: a.session });
const me = await r.json();
check('the session works: same email, not owner', r.status === 200 && me.email === 'agent.a@x.com' && me.owner === false);
r = await req('/api/sync', { body: { since: 0, changes: [] }, session: a.session });
const rows = (await r.json()).rows || [];
check('the clients synced before (old email sign-in) are still there', rows.some(x => x.id === 'k1' && x.data.nickname === 'Kelly'));
const boss = await (await req('/api/rlsignin', { body: { rltoken: 'tok-boss' } })).json();
check('the owner is still the owner (same email)', (await (await req('/api/me', { session: boss.session })).json()).owner === true);
check('the owner can still open the usage page', (await req('/api/usage', { session: boss.session })).status === 200);
check('an agent cannot', (await req('/api/usage', { session: a.session })).status === 403);
const before = listCalls; await req('/api/me', { session: a.session }); await req('/api/me', { session: a.session });
check('the agent list is read once and cached', listCalls === before);
AG['tok-a'].off = true; clearCache();
check('terminated at REDEFINE Login: refused', (await req('/api/me', { session: a.session })).status === 401);
AG['tok-a'].off = false; clearCache();
check('restored: the same session works again', (await req('/api/me', { session: a.session })).status === 200);
listMode = 'down'; clearCache();
check('login service unreachable: nobody is refused', (await req('/api/me', { session: a.session })).status === 200);
listMode = 'ok'; clearCache();
check('made-up or malformed sessions refused', (await req('/api/me', { session: 'rs1.' + 'a'.repeat(40) })).status === 401 && (await req('/api/me', { session: 'rs1.zz' })).status === 401);
check('an Access-style request without a token is refused', (await req('/api/me')).status === 401);
await req('/api/rlsignout', { body: {}, session: a.session });
check('sign out ends the session on the server', (await req('/api/me', { session: a.session })).status === 401);

console.log(results.join('\n'));
console.log(`\n${results.filter(x => x.startsWith('PASS')).length} of ${results.length} login checks passed`);
if (results.some(x => x.startsWith('FAIL'))) process.exit(1);
