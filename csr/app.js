/* Torocrest CSR app — paste a Messenger chat, Gemini writes the brief, it saves to the Torocrest system. */
(() => {
'use strict';
const SB_URL = 'https://fuwrgdsshamoostqelnx.supabase.co';
const SB_KEY = 'sb_publishable_k-roJuYyTx5nJ9T4lVBBww_lpuKRcSm';
const USER_DOMAIN = 'bidaworks.invalid';
const LOCK_AFTER = 3 * 60 * 1000, MAX_TRIES = 5, FU_DAYS = 2;
const sb = supabase.createClient(SB_URL, SB_KEY, { auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: 'tc-csr-auth' } });

const STATUS = [['new', 'New'], ['brief', 'Interested'], ['inspo', 'Inspiration sent'], ['quoted', 'Quoted'], ['won', 'Won / Paid'], ['lost', 'Not interested']];
const SN = Object.fromEntries(STATUS);
const IND = { food: 'Food & Cafe', events: 'Events & Wedding', beauty: 'Beauty & Wellness', fashion: 'Fashion', fitness: 'Fitness', travel: 'Travel & Hotel', realestate: 'Real Estate', tech: 'Tech', portfolio: 'Portfolio & Agency', baby: 'Baby & Kids', auto: 'Auto & Moto', education: 'Education', health: 'Health & Clinic' };

/* ---------- helpers ---------- */
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (_) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (_) { return false; } },
  del(k) { try { localStorage.removeItem(k); } catch (_) {} },
};
let toastT;
function toast(m) { const t = $('toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }
const ago = (ms) => { if (!ms) return ''; const d = Date.now() - ms, m = Math.floor(d / 6e4); if (m < 1) return 'just now'; if (m < 60) return m + 'm ago'; const h = Math.floor(m / 60); if (h < 24) return h + 'h ago'; const dd = Math.floor(h / 24); if (dd < 30) return dd + 'd ago'; return new Date(ms).toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' }); };
const fmtDate = (ms) => new Date(ms).toLocaleString('en-PH', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
const initials = (n) => (n || '?').trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
const colorOf = (n) => { let h = 0; for (const c of n || '') h = (h * 31 + c.charCodeAt(0)) % 360; return `hsl(${h} 70% 72%)`; };
const uid36 = (p) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const online = () => navigator.onLine !== false;
function copyText(t) {
  const done = () => toast('Copied ✓');
  const fb = () => { const ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0;top:0'; document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, 1e6); try { document.execCommand('copy'); done(); } catch (_) { toast('Copy failed'); } ta.remove(); };
  try { if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(t).then(done, fb); return; } } catch (_) {}
  fb();
}
const ICON = {
  paste: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 13h6M9 17h4"/></svg>',
  clients: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  scripts: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/></svg>',
  ask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9z"/><path d="M19 15l.8 1.9 1.9.8-1.9.8L19 20.4l-.8-1.9-1.9-.8 1.9-.8z"/></svg>',
  more: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
};

/* ---------- state ---------- */
let me = LS.get('tc_csr_me', null); // {uid,email,name}
let view = 'paste', clientScope = 'mine', clientFilter = 'all', clientQuery = '', scriptTab = 'mine', scriptQuery = '';
let threads = [], teamScripts = [], myScripts = [], drafts = [], queue = [], syncedAt = 0;
let pasteImgs = [], pasteFor = '', pasteText = '', busy = false, hiddenAt = 0, unlocked = false, installEvt = null;
const IN_APP = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
const K = (s) => `tc_csr_${s}_${me && me.uid}`;
function loadLocal() {
  const c = LS.get(K('cache'), {});
  threads = c.threads || []; teamScripts = c.teamScripts || []; myScripts = c.myScripts || []; syncedAt = c.at || 0;
  drafts = LS.get(K('drafts'), []); queue = LS.get(K('queue'), []);
}
const saveCache = () => LS.set(K('cache'), { threads, teamScripts, myScripts, at: syncedAt });
const saveDrafts = () => LS.set(K('drafts'), drafts);
const saveQueue = () => { if (!LS.set(K('queue'), queue)) { toast('Phone storage is full. Remove screenshots and try again.'); return false; } return true; };
const slim = (id, d) => ({ id, name: d.name || 'Client', status: d.status || 'new', brief: d.brief || {}, summary: d.summary || '', nextStep: d.nextStep || '', package: d.package || '', offer: d.offer || null, csr: d.csr || null, history: (d.history || []).slice(-30), source: d.source || '', page: d.page || '', updatedAt: d.updatedAt || 0, createdAt: d.createdAt || 0, lastMsg: ((d.messages || []).slice(-1)[0] || {}).text || '' });

/* ---------- PIN (PBKDF2, stored only on this phone) ---------- */
async function hashPin(pin, salt) {
  const km = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: new TextEncoder().encode(salt), iterations: 150000, hash: 'SHA-256' }, km, 256);
  return [...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
const pinRec = () => LS.get(K('pin'), null);
async function setPin(pin) { const salt = [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join(''); LS.set(K('pin'), { salt, hash: await hashPin(pin, salt), tries: 0 }); }

/* ---------- auth ---------- */
const nameFrom = (u) => { const m = u.user_metadata || {}; if (m.full_name || m.name) return String(m.full_name || m.name).split(' ')[0]; const l = (u.email || '').split('@')[0].replace(/_csr$/i, '').replace(/[._\d]+/g, ' ').trim(); return l ? l.replace(/\b\w/g, (c) => c.toUpperCase()) : 'there'; };
async function afterLogin(user) {
  const { data: ok, error } = await sb.rpc('bw_can');
  if (error || !ok) { await sb.auth.signOut(); return 'This account is not on the Torocrest team.'; }
  const prev = LS.get('tc_csr_me', null);
  me = { uid: user.id, email: user.email, name: (prev && prev.uid === user.id && prev.name) || nameFrom(user) };
  LS.set('tc_csr_me', me); loadLocal();
  if (!pinRec()) renderPinSetup(); else { unlocked = true; renderMain(); sync(); }
  return '';
}
async function logout(wipe = true) {
  try { await sb.auth.signOut(); } catch (_) {}
  if (me && wipe) ['cache', 'drafts', 'queue', 'pin', 'ask'].forEach((s) => LS.del(K(s)));
  LS.del('tc_csr_me'); me = null; unlocked = false; threads = []; drafts = []; queue = []; renderLogin();
}

function shell(inner) { $('root').innerHTML = `<div class="gate"><div class="logo"><img src="icon-192.png" alt=""><div><b>TOROCREST</b><small>CSR APP</small></div></div>${inner}</div>`; }
function renderLogin(msg = '') {
  shell(`<h1>Sign in</h1><p class="mute sm" style="margin:0 0 18px">For the Torocrest team only. Use your Torocrest system account.</p>
  <form id="lf"><label class="f">Username or email<input id="lu" autocomplete="username" autocapitalize="none" required></label>
  <label class="f">Password<input id="lp" type="password" autocomplete="current-password" required></label>
  <p class="err" id="le">${esc(msg)}</p><button class="btn block" id="lb">Sign in</button></form>
  <div style="text-align:center;margin-top:12px"><button class="gh s" id="lforgot">${LS.get('tc_csr_reset', null) ? '🔑 Check my password reset' : 'Forgot password?'}</button></div>
  ${IN_APP ? '' : `<div class="or">or</div><button class="gbtn" id="lg"><svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.9 6.1C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4 7.1-10 7.1-17.5z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C1 16.5 0 20.1 0 24s1 7.5 2.6 10.7l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.8 2.3-8.4 2.3-6.3 0-11.6-4.2-13.5-9.9l-7.9 6.1C6.6 42.6 14.6 48 24 48z"/></svg>Continue with Google</button>`}
  <p class="mute sm" style="margin-top:18px">You need internet for the first sign-in. After that, you can open the app with your PIN even offline.</p>`);
  $('lf').onsubmit = async (e) => {
    e.preventDefault(); if (!online()) { $('le').textContent = 'You are offline. Connect to the internet for the first sign-in.'; return; }
    let u = $('lu').value.trim(); const p = $('lp').value; if (!u.includes('@')) u = u.toLowerCase() + '@' + USER_DOMAIN;
    $('lb').disabled = true; $('le').textContent = 'Signing in…';
    const { data, error } = await sb.auth.signInWithPassword({ email: u, password: p });
    if (error) { $('lb').disabled = false; $('le').textContent = /invalid/i.test(error.message) ? 'Wrong username, email or password.' : error.message; return; }
    const m = await afterLogin(data.user); if (m) renderLogin(m);
  };
  $('lforgot').onclick = () => (LS.get('tc_csr_reset', null) ? renderResetWait() : renderResetRequest());
  if ($('lg')) $('lg').onclick = async () => { if (!online()) { $('le').textContent = 'You are offline.'; return; } const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + '/csr/' } }); if (error) $('le').textContent = error.message; };
}

function pinPad(title, sub, onDone, extra = '') {
  let v = '';
  shell(`<div style="text-align:center"><h1>${esc(title)}</h1><p class="mute sm" id="ps">${esc(sub)}</p>
  <div class="pin" id="pd">${'<i></i>'.repeat(6)}</div><p class="err" id="pe"></p>
  <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button data-n="${n}">${n}</button>`).join('')}<button class="x" data-n="ok">OK</button><button data-n="0">0</button><button class="x" data-n="del" aria-label="Delete">⌫</button></div>${extra}</div>`);
  const dots = () => $('pd').querySelectorAll('i').forEach((d, i) => d.classList.toggle('on', i < v.length));
  const api = { reset(msg) { v = ''; dots(); $('pe').textContent = msg || ''; if (msg) { $('pd').classList.remove('shake'); void $('pd').offsetWidth; $('pd').classList.add('shake'); } }, sub(s) { $('ps').textContent = s; } };
  const press = (n) => { if (n === 'del') v = v.slice(0, -1); else if (n === 'ok') { if (v.length >= 4) onDone(v, api); else $('pe').textContent = 'PIN must be 4 to 6 digits.'; return; } else if (v.length < 6) v += n; dots(); if (v.length === 6) onDone(v, api); };
  $('root').querySelector('.pad').onclick = (e) => { const b = e.target.closest('[data-n]'); if (b) press(b.dataset.n); };
  document.onkeydown = (e) => { if (!$('pd')) { document.onkeydown = null; return; } if (/^\d$/.test(e.key)) press(e.key); else if (e.key === 'Backspace') press('del'); else if (e.key === 'Enter') press('ok'); };
  return api;
}
function renderPinSetup(change = false) {
  let first = '';
  pinPad(change ? 'New PIN' : 'Create your PIN', 'Choose a 4–6 digit PIN. You will use it to open the app, even offline.', async (v, api) => {
    if (!first) { first = v; api.reset(); api.sub('Enter the same PIN again to confirm.'); return; }
    if (v !== first) { first = ''; api.sub('Choose a 4–6 digit PIN.'); api.reset('PINs did not match. Try again.'); return; }
    await setPin(v); document.onkeydown = null; unlocked = true; toast(change ? 'PIN changed ✓' : 'PIN saved ✓'); renderMain(); if (!change) sync();
  }, change ? '<button class="gh" style="margin-top:18px" id="pcancel">Cancel</button>' : '');
  if (change) $('pcancel').onclick = () => { document.onkeydown = null; renderMain(); };
}
function renderLock() {
  unlocked = false;
  const api = pinPad(`Hi, ${me.name} 👋`, 'Enter your PIN to open the app.', async (v, a) => {
    const r = pinRec(); if (!r) { renderPinSetup(); return; }
    if (await hashPin(v, r.salt) === r.hash) { r.tries = 0; LS.set(K('pin'), r); document.onkeydown = null; unlocked = true; loadLocal(); renderMain(); sync(); return; }
    r.tries = (r.tries || 0) + 1; LS.set(K('pin'), r);
    if (r.tries >= MAX_TRIES) { document.onkeydown = null; toast('Too many wrong PINs. Please sign in again.'); logout(true); return; }
    a.reset(`Wrong PIN. ${MAX_TRIES - r.tries} tries left.`);
  }, '<button class="gh s" style="margin-top:18px" id="pforgot">Forgot PIN? Sign in again</button>');
  $('pforgot').onclick = () => { if (confirm('Sign out and sign in again with your password? Offline data on this phone will be cleared.')) logout(true); };
  return api;
}

/* ---------- sync with the Torocrest system ---------- */
let syncing = false;
async function hasSession() { try { const { data } = await sb.auth.getSession(); return !!(data && data.session); } catch (_) { return false; } }
async function fetchCol(c) { const out = []; for (let i = 0; ; i += 1000) { const { data, error } = await sb.from('bw_docs').select('id,data').eq('collection', c).range(i, i + 999); if (error) throw error; out.push(...data); if (data.length < 1000) break; } return out; }
async function sync(quiet = true) {
  if (syncing || !me || !unlocked || !online()) return;
  if (!(await hasSession())) { if (!quiet) toast('Please sign in again to sync.'); return; }
  syncing = true; setSyncLabel('Syncing…');
  try {
    const [th, sc, my] = await Promise.all([fetchCol('threads'), fetchCol('scripts'), fetchCol('csr_scripts')]);
    threads = th.map((r) => slim(r.id, r.data || {}));
    teamScripts = sc.map((r) => ({ id: r.id, ...(r.data || {}) }));
    myScripts = my.map((r) => ({ id: r.id, ...(r.data || {}) })).filter((s) => s.owner === me.uid);
    syncedAt = Date.now(); saveCache();
    await processQueue();
    loadResetReqs();
    if (!quiet) toast('Up to date ✓');
  } catch (e) { console.error(e); if (!quiet) toast('Sync failed. Check your internet.'); }
  syncing = false; setSyncLabel(); if (unlocked) renderView();
}
function setSyncLabel(t) { const el = $('syncL'); if (el) el.textContent = t || (syncedAt ? 'Synced ' + ago(syncedAt) : 'Not synced yet'); }

async function callBrief(payload) {
  const { data, error } = await sb.functions.invoke('csr-brief', { body: payload });
  if (error) { let m = 'Could not reach Gemini. Try again.'; try { const j = await error.context.json(); if (j && j.error) m = j.error; } catch (_) {} throw new Error(m); }
  if (!data || !data.ok) throw new Error((data && data.error) || 'Gemini could not read this chat.');
  return { ...data.brief, offer: data.offer || null };
}
const existingFor = (id) => { const t = threads.find((x) => x.id === id); return t ? { name: t.name, brief: t.brief, summary: t.summary } : null; };
async function processQueue() {
  if (!queue.length) return;
  let n = 0;
  for (const q of [...queue]) {
    try {
      const brief = await callBrief({ text: q.text, images: q.images.map((d) => ({ mime: 'image/jpeg', data: d.split(',')[1] })), existing: q.clientId ? existingFor(q.clientId) : null });
      drafts.unshift({ id: q.id, at: q.at, text: q.text, clientId: q.clientId, brief, imgCount: q.images.length });
      queue = queue.filter((x) => x.id !== q.id); n++;
    } catch (e) { console.error('queue item failed', e); break; }
  }
  saveQueue(); saveDrafts();
  if (n) toast(`${n} queued chat${n > 1 ? 's are' : ' is'} ready to review`);
}


/* ---------- password reset (needs the admin's approval) ---------- */
const resetCall = async (body) => { const { data, error } = await sb.functions.invoke('csr-reset', { body }); if (error) { let m = 'Could not reach the server. Check your internet.'; try { const j = await error.context.json(); if (j && j.error) m = j.error; } catch (_) {} throw new Error(m); } return data; };
function renderResetRequest(msg = '') {
  shell(`<h1>Forgot password?</h1><p class="mute sm" style="margin:0 0 18px">Send a reset request to the admin. When Jay Jay approves it, you can set a new password on <b>this phone</b>.</p>
  <form id="rf"><label class="f">Your username<input id="ru" autocomplete="username" autocapitalize="none" placeholder="e.g. rizza_csr" required></label>
  <p class="err" id="re">${esc(msg)}</p><button class="btn block" id="rb">Send reset request</button></form>
  <div style="text-align:center;margin-top:12px"><button class="gh s" id="rback">Back to sign in</button></div>
  <p class="mute sm" style="margin-top:18px">Signing in with an email or Google? Use Forgot password on the Torocrest system sign-in page instead.</p>`);
  $('rback').onclick = () => renderLogin();
  $('rf').onsubmit = async (e) => {
    e.preventDefault(); const u = $('ru').value.trim().toLowerCase().replace('@' + USER_DOMAIN, '');
    if (!online()) { $('re').textContent = 'You are offline. Connect to the internet first.'; return; }
    if (u.includes('@')) { $('re').textContent = 'Email accounts: use Forgot password on the Torocrest system sign-in page.'; return; }
    const code = [...crypto.getRandomValues(new Uint8Array(24))].map((b) => b.toString(16).padStart(2, '0')).join('');
    $('rb').disabled = true; $('re').textContent = 'Sending…';
    try { const r = await resetCall({ action: 'request', username: u, code, device: navigator.userAgent.replace(/.*?\(([^)]*)\).*/, '$1').slice(0, 100) }); LS.set('tc_csr_reset', { id: r.id, code, username: u, at: Date.now() }); renderResetWait(); }
    catch (err) { $('rb').disabled = false; $('re').textContent = err.message; }
  };
}
let resetPoll;
function renderResetWait() {
  const rq = LS.get('tc_csr_reset', null); if (!rq) { renderResetRequest(); return; }
  clearInterval(resetPoll);
  shell(`<h1>Waiting for approval</h1><p class="mute sm" style="margin:0 0 18px">Your reset request for <b>${esc(rq.username)}</b> was sent ${esc(ago(rq.at))}. Ask Jay Jay to approve it in the Torocrest CSR app (Me tab) or on the system Dashboard.</p>
  <div class="card" style="text-align:center"><div style="font-size:34px">⏳</div><b id="rs">Checking…</b></div>
  <button class="btn block" id="rcheck">Check again</button>
  <div style="text-align:center;margin-top:12px"><button class="gh s" id="rcancel">Cancel request</button> <button class="gh s" id="rback">Back to sign in</button></div>`);
  const check = async () => {
    if (!$('rs')) { clearInterval(resetPoll); return; }
    if (!online()) { $('rs').textContent = 'You are offline.'; return; }
    try {
      const r = await resetCall({ action: 'status', id: rq.id, code: rq.code });
      if (r.status === 'approved') { clearInterval(resetPoll); renderResetNew(rq); }
      else if (r.status === 'denied') { clearInterval(resetPoll); LS.del('tc_csr_reset'); renderResetRequest('Your request was denied. Talk to Jay Jay, then try again.'); }
      else if (r.status === 'expired' || r.status === 'done') { clearInterval(resetPoll); LS.del('tc_csr_reset'); renderResetRequest('That request expired. Send a new one.'); }
      else if ($('rs')) $('rs').textContent = 'Not approved yet. This page checks every 10 seconds.';
    } catch (e) { if ($('rs')) $('rs').textContent = e.message; }
  };
  $('rcheck').onclick = check; $('rback').onclick = () => { clearInterval(resetPoll); renderLogin(); };
  $('rcancel').onclick = () => { clearInterval(resetPoll); LS.del('tc_csr_reset'); renderLogin(); };
  check(); resetPoll = setInterval(check, 10000);
}
function renderResetNew(rq) {
  shell(`<h1>Approved ✓</h1><p class="mute sm" style="margin:0 0 18px">Choose a new password for <b>${esc(rq.username)}</b>. Only you will know it.</p>
  <form id="nf"><label class="f">New password<input id="n1" type="password" autocomplete="new-password" required></label>
  <label class="f">Type it again<input id="n2" type="password" autocomplete="new-password" required></label>
  <p class="err" id="ne"></p><button class="btn block" id="nb">Save new password</button></form>`);
  $('nf').onsubmit = async (e) => {
    e.preventDefault(); const a = $('n1').value, b2 = $('n2').value;
    if (a.length < 8) { $('ne').textContent = 'Use at least 8 characters.'; return; }
    if (a !== b2) { $('ne').textContent = 'The passwords do not match.'; return; }
    $('nb').disabled = true; $('ne').textContent = 'Saving…';
    try { await resetCall({ action: 'complete', id: rq.id, code: rq.code, password: a }); LS.del('tc_csr_reset'); renderLogin(); $('lu').value = rq.username; toast('Password changed ✓ Sign in with your new password.'); }
    catch (err) { $('nb').disabled = false; $('ne').textContent = err.message; }
  };
}

/* ---------- admin: approve reset requests ---------- */
let resetReqs = [], isOwner = LS.get('tc_csr_owner', false);
async function loadResetReqs() {
  if (!online() || !(await hasSession())) return;
  try { const r = await resetCall({ action: 'list' }); resetReqs = r.requests || []; isOwner = true; }
  catch (_) { resetReqs = []; isOwner = false; }
  LS.set('tc_csr_owner', isOwner);
  if (unlocked) { badges(); if (view === 'more') renderMore(); }
}
async function decideReset(id, approve) {
  const r = resetReqs.find((x) => x.id === id); if (!r) return;
  if (!confirm(approve ? `Approve the password reset for ${r.username}? Only the phone that sent the request can then set a new password.` : `Deny the password reset for ${r.username}?`)) return;
  try { await resetCall({ action: 'decide', id, approve }); toast(approve ? 'Approved ✓' : 'Denied'); } catch (e) { toast(e.message); }
  loadResetReqs();
}

/* ---------- main layout ---------- */
function renderMain() {
  $('root').innerHTML = `<div id="app"><div id="view"></div></div>
  <nav class="tabs" aria-label="Main"><div class="in">
  ${[['paste', 'Paste Chat'], ['clients', 'Clients'], ['ask', 'Ask AI'], ['scripts', 'Scripts'], ['more', 'Me']].map(([k, l]) => `<button data-tab="${k}" class="${view === k ? 'on' : ''}" aria-label="${l}">${ICON[k]}<span>${l}</span><em class="badge hide" id="b_${k}"></em></button>`).join('')}
  </div></nav>`;
  $('root').querySelector('.tabs').onclick = (e) => { const b = e.target.closest('[data-tab]'); if (b) go(b.dataset.tab); };
  renderView();
}
function go(v) { view = v; if (v === 'more') loadResetReqs(); document.querySelectorAll('.tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === v)); renderView(); window.scrollTo(0, 0); }
const mine = () => threads.filter((t) => t.csr && t.csr.uid === me.uid);
const needsFU = (t) => !['won', 'lost'].includes(t.status) && Date.now() - (t.updatedAt || 0) > FU_DAYS * 864e5;
function badges() {
  const set = (k, n) => { const b = $('b_' + k); if (!b) return; b.textContent = n; b.classList.toggle('hide', !n); };
  set('paste', drafts.length + queue.length); set('clients', mine().filter(needsFU).length); set('more', resetReqs.filter((r) => r.status === 'pending').length);
}
function renderView() {
  if (!$('view')) return;
  ({ paste: renderPaste, clients: renderClients, ask: renderAsk, scripts: renderScripts, more: renderMore })[view]();
  badges();
}
const offBanner = () => (online() ? '' : '<div class="banner">📴 You are offline. You can still view clients, copy scripts and queue pasted chats. Gemini will read them when you are back online.</div>');

/* ---------- Paste Chat ---------- */
function renderPaste() {
  const my = mine(), fu = my.filter(needsFU).length, week = my.filter((t) => Date.now() - (t.createdAt || 0) < 7 * 864e5).length;
  const opts = [...threads].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)).map((t) => `<option value="${esc(t.id)}" ${pasteFor === t.id ? 'selected' : ''}>${esc(t.name)}${t.brief && t.brief.biz ? ' · ' + esc(t.brief.biz) : ''}</option>`).join('');
  $('view').innerHTML = `<div class="top"><div><h1>Hi, ${esc(me.name)} 👋</h1><p class="mute sm" style="margin:2px 0 0" id="syncL"></p></div><span class="sp"></span><button class="gh s" id="syncB" aria-label="Sync now">⟳ Sync</button></div>
  ${offBanner()}
  <div class="stats"><button class="stat" data-go="fu"><b>${fu}</b><span>Follow up</span></button><button class="stat" data-go="mine"><b>${week}</b><span>New this week</span></button><button class="stat" data-go="drafts"><b>${drafts.length + queue.length}</b><span>To review</span></button></div>
  ${drafts.length || queue.length ? `<div class="card" id="draftBox"><h2>Ready to review</h2>${drafts.map((d) => `<button class="client" data-draft="${esc(d.id)}"><div class="av" style="background:${colorOf(d.brief.name)}">${esc(initials(d.brief.name))}</div><div class="t"><b>${esc(d.brief.name || 'Unknown client')}</b><p>${esc(d.brief.summary || '')}</p></div><span class="tag t-brief">Review</span></button>`).join('')}${queue.map((q) => `<div class="client"><div class="av" style="background:var(--panel2);color:var(--mute)">⏳</div><div class="t"><b>Waiting for internet</b><p>${esc((q.text || q.images.length + ' screenshot(s)').slice(0, 80))}</p></div><button class="gh s danger" data-unq="${esc(q.id)}">Remove</button></div>`).join('')}</div>` : ''}
  <button class="btn block" id="pNew" style="margin-bottom:12px">➕ Add a new client</button>
  <div class="card"><h2>Paste a conversation</h2>
  <p class="mute sm" style="margin:-4px 0 12px">Copy the chat from Messenger and paste it here, or add screenshots. Gemini will write the brief.</p>
  <label class="f">Client<select id="pFor"><option value="">➕ New client</option>${opts}</select></label>
  <label class="f">Conversation<textarea id="pText" rows="8" placeholder="Paste the Messenger conversation here…">${esc(pasteText)}</textarea></label>
  <div class="thumbs" id="pThumbs">${pasteImgs.map((d, i) => `<div class="thumb"><img src="${d}" alt="Screenshot ${i + 1}"><button data-rm="${i}" aria-label="Remove screenshot">✕</button></div>`).join('')}</div>
  <div class="row" style="gap:8px;margin-bottom:14px"><label class="gh" style="flex:1"><input type="file" id="pFile" accept="image/*" multiple class="hide">🖼️ Add screenshots</label><button class="gh" id="pClip">📋 Paste text</button></div>
  <button class="btn block" id="pGo">${online() ? '✨ Create brief with Gemini' : '⏳ Save to queue (offline)'}</button></div>`;
  setSyncLabel();
  $('syncB').onclick = () => (online() ? sync(false) : toast('You are offline.'));
  $('pFor').onchange = (e) => (pasteFor = e.target.value);
  $('pText').oninput = (e) => (pasteText = e.target.value);
  $('pClip').onclick = async () => { try { const t = await navigator.clipboard.readText(); if (t) { pasteText = (pasteText ? pasteText + '\n' : '') + t; $('pText').value = pasteText; toast('Pasted'); } else toast('Clipboard is empty'); } catch (_) { toast('Long-press the box and tap Paste'); $('pText').focus(); } };
  $('pFile').onchange = async (e) => { const files = [...e.target.files].slice(0, 6 - pasteImgs.length); for (const f of files) { try { pasteImgs.push(await shrink(f)); } catch (_) { toast('Could not read an image'); } } if (e.target.files.length > files.length) toast('Up to 6 screenshots per chat'); renderPaste(); };
  $('pThumbs').onclick = (e) => { const b = e.target.closest('[data-rm]'); if (b) { pasteImgs.splice(+b.dataset.rm, 1); renderPaste(); } };
  $('pGo').onclick = submitPaste;
  $('pNew').onclick = openNewClient;
  $('view').querySelectorAll('[data-draft]').forEach((b) => (b.onclick = () => openReview(drafts.find((d) => d.id === b.dataset.draft))));
  $('view').querySelectorAll('[data-unq]').forEach((b) => (b.onclick = () => { queue = queue.filter((q) => q.id !== b.dataset.unq); saveQueue(); renderView(); }));
  $('view').querySelectorAll('[data-go]').forEach((b) => (b.onclick = () => { const g = b.dataset.go; if (g === 'drafts') { const el = $('draftBox'); if (el) el.scrollIntoView({ behavior: 'smooth' }); else toast('Nothing to review'); return; } clientScope = 'mine'; clientFilter = g === 'fu' ? 'fu' : 'all'; go('clients'); }));
}
function shrink(file) {
  return new Promise((res, rej) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => { const max = 1400, s = Math.min(1, max / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', 0.72)); };
    img.onerror = () => { URL.revokeObjectURL(url); rej(); }; img.src = url;
  });
}
async function submitPaste() {
  if (busy) return;
  const text = pasteText.trim();
  if (!text && !pasteImgs.length) { toast('Paste the conversation or add a screenshot first'); return; }
  const item = { id: uid36('q'), at: Date.now(), text, images: [...pasteImgs], clientId: pasteFor || null };
  if (!online() || !(await hasSession())) {
    queue.push(item); if (!saveQueue()) { queue.pop(); return; }
    pasteText = ''; pasteImgs = []; pasteFor = ''; toast(online() ? 'Saved. Sign in again to let Gemini read it.' : 'Saved to queue. Gemini will read it when you are online.'); renderView(); return;
  }
  busy = true; const b = $('pGo'); b.disabled = true; b.innerHTML = '<span class="loading"></span> Gemini is reading the chat…';
  try {
    const brief = await callBrief({ text, images: item.images.map((d) => ({ mime: 'image/jpeg', data: d.split(',')[1] })), existing: item.clientId ? existingFor(item.clientId) : null });
    const d = { id: item.id, at: item.at, text, clientId: item.clientId, brief, imgCount: item.images.length };
    drafts.unshift(d); saveDrafts(); pasteText = ''; pasteImgs = []; pasteFor = ''; busy = false; renderView(); openReview(d);
  } catch (e) { busy = false; b.disabled = false; b.textContent = '✨ Create brief with Gemini'; toast(e.message); }
}


/* ---------- add a new client (name only) ---------- */
function openNewClient() {
  const el = document.createElement('div'); el.className = 'sheet';
  el.innerHTML = `<div class="box" role="dialog" aria-label="New client"><div class="row" style="margin-bottom:6px"><h2 style="margin:0">New client</h2><span class="sp"></span><button class="gh s" data-x>Close</button></div>
  <p class="mute sm" style="margin:0 0 14px">Type the client's name as it shows on Facebook. Next, paste your chat with them and Gemini will fill in the rest.</p>
  <form id="ncf"><label class="f">Client name<input id="nName" placeholder="e.g. Ana Cruz" maxlength="80" autocomplete="off" required></label>
  <button class="btn block" id="ncb">Add client</button></form></div>`;
  document.body.appendChild(el);
  el.onclick = (e) => { if (e.target === el || e.target.closest('[data-x]')) el.remove(); };
  setTimeout(() => el.querySelector('#nName').focus(), 50);
  el.querySelector('#ncf').onsubmit = async (e) => {
    e.preventDefault(); const name = el.querySelector('#nName').value.trim(); if (!name) return;
    const dup = threads.find((t) => t.name.toLowerCase() === name.toLowerCase());
    if (dup && !confirm(`${dup.name} is already a client. Add another client with the same name?`)) { el.remove(); openClient(dup.id); return; }
    if (!online() || !(await hasSession())) { toast(online() ? 'Please sign in again first.' : 'You are offline. Connect to the internet to add a client.'); return; }
    const btn = el.querySelector('#ncb'); btn.disabled = true; btn.innerHTML = '<span class="loading"></span> Adding…';
    const now = Date.now(), id = uid36('c');
    const doc = { name, page: '', status: 'new', source: 'csr', messages: [], brief: {}, summary: '', nextStep: '', package: '', csr: { uid: me.uid, name: me.name }, history: [{ at: now, by: me.name, status: 'new', note: 'Client added' }], createdAt: now, updatedAt: now };
    const { error } = await sb.from('bw_docs').upsert({ collection: 'threads', id, data: doc }, { onConflict: 'collection,id' });
    if (error) { btn.disabled = false; btn.textContent = 'Add client'; toast('Could not add the client. Check your internet or sign in again.'); return; }
    threads.unshift(slim(id, doc)); saveCache(); el.remove();
    pasteFor = id; go('paste'); toast(`${name} added ✓ Now paste your chat with them.`);
    setTimeout(() => { const t = $('pText'); if (t) { t.focus(); t.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }, 80);
    sync();
  };
}


/* ---------- Gemini sales help: services, quote, spiels ---------- */
const peso = (n) => (n < 0 ? '−₱' : '₱') + Math.abs(Math.round(n)).toLocaleString('en-PH');
const quoteText = (name, o) => { const q = o.quote; return [`Quotation for ${name}`, ...q.items.map((i) => `• ${i.label}: ${peso(i.price)}`), `Total: ${peso(q.total)}`, `50% down payment: ${peso(q.down)} · balance on completion`, q.delivery ? `Delivery: ${q.delivery}` : '', q.carePlan ? 'Optional care plan: from ₱800/month' : '', 'Base prices. Final price is confirmed after a free 15-minute consultation.'].filter(Boolean).join('\n'); };
function offerHTML(o, name) {
  if (!o || !o.quote) return '';
  const q = o.quote;
  return `${o.fallback ? '<div class="banner">⚙️ Gemini was busy, so these are automatic suggestions from the system. Check them before sending. You can paste the chat again later for a more exact Gemini offer.</div>' : ''}<div class="card" style="border-color:#6B4A14"><h2>💡 What to offer</h2>${(o.services || []).map((x) => `<div style="margin-bottom:10px"><b>${esc(x.name)}</b><div class="mute sm">${esc(x.why)}</div></div>`).join('')}</div>
  <div class="card"><div class="row"><h2 style="margin:0;flex:1">🧾 Quotation (base price)</h2><button class="gh s" data-cq>📋 Copy</button></div>
  <div style="margin-top:10px">${q.items.map((i) => `<div class="row" style="padding:6px 0;border-bottom:1px solid var(--line)"><span style="flex:1">${esc(i.label)}</span><b>${peso(i.price)}</b></div>`).join('')}
  <div class="row" style="padding:10px 0 2px"><b style="flex:1">Total</b><b style="font-size:20px;color:var(--accent)">${peso(q.total)}</b></div>
  <div class="mute sm">50% down: ${peso(q.down)}${q.delivery ? ' · ' + esc(q.delivery) : ''}${q.carePlan ? ' · Care plan from ₱800/mo' : ''}</div>${o.quoteNote ? `<p class="sm" style="margin:8px 0 0">📝 ${esc(o.quoteNote)}</p>` : ''}</div></div>
  ${(o.spiels || []).length ? `<div class="card"><h2>💬 Spiels to hook the client</h2>${o.spiels.map((x, i) => `<div style="margin-bottom:12px"><div class="row"><span class="tag t-brief" style="flex:none">${esc(x.when)}</span><span class="sp"></span><button class="gh s" data-cs="${i}">📋 Copy</button></div><p style="margin:6px 0 0;white-space:pre-wrap">${esc(x.say)}</p></div>`).join('')}</div>` : ''}`;
}
function wireOffer(root, o, name) {
  if (!o || !o.quote) return;
  const cq = root.querySelector('[data-cq]'); if (cq) cq.onclick = () => copyText(quoteText(name, o));
  root.querySelectorAll('[data-cs]').forEach((b) => (b.onclick = () => copyText(o.spiels[+b.dataset.cs].say)));
}

/* ---------- review & save ---------- */
function openReview(d) {
  if (!d) return;
  const b = d.brief, ex = d.clientId ? threads.find((t) => t.id === d.clientId) : null;
  const F = (id, label, val, area) => `<label class="f">${label}${area ? `<textarea id="${id}" rows="3">${esc(val)}</textarea>` : `<input id="${id}" value="${esc(val)}">`}</label>`;
  const el = document.createElement('div'); el.className = 'sheet';
  el.innerHTML = `<div class="box" role="dialog" aria-label="Review brief"><div class="row" style="margin-bottom:6px"><h2 style="margin:0">${ex ? 'Update ' + esc(ex.name) : 'New client brief'}</h2><span class="sp"></span><button class="gh s" data-x>Close</button></div>
  <p class="mute sm" style="margin:0 0 14px">Check what Gemini found. Fix anything wrong, then save it to the system.</p>
  ${offerHTML(b.offer, b.name)}${b.offer ? '<h2 style="margin:18px 0 10px">📋 Client brief</h2>' : ''}
  ${F('rName', 'Full name', b.name)}${F('rBiz', 'Business / company', b.biz)}${F('rType', 'Type of business', b.bizType)}${F('rNeeds', 'What they want made', b.needs, 1)}
  ${F('rContact', 'Contact number / email', b.contact)}${F('rBudget', 'Budget', b.budget)}${F('rDeadline', 'Deadline', b.deadline)}${F('rLoc', 'Location', b.location)}
  ${F('rQ', 'Questions to answer', b.questions, 1)}${F('rSum', 'Summary', b.summary, 1)}${F('rNext', 'Next step', b.nextStep)}${F('rPkg', 'Suggested package', b.package)}
  <label class="f">Status<select id="rSt">${STATUS.map(([k, l]) => `<option value="${k}" ${b.status === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
  ${b.ind && b.ind.length ? `<p class="mute sm">Industry: ${esc(b.ind.map((i) => IND[i] || i).join(', '))}</p>` : ''}
  <div class="row" style="gap:8px;margin-top:8px"><button class="gh danger" data-del>Discard</button><button class="btn" style="flex:1" data-save>${ex ? 'Update client' : 'Save to system'}</button></div></div>`;
  document.body.appendChild(el);
  wireOffer(el, b.offer, b.name);
  const close = () => el.remove();
  el.onclick = (e) => { if (e.target === el || e.target.closest('[data-x]')) close(); };
  el.querySelector('[data-del]').onclick = () => { if (!confirm('Discard this brief?')) return; drafts = drafts.filter((x) => x.id !== d.id); saveDrafts(); close(); renderView(); };
  el.querySelector('[data-save]').onclick = async (e) => {
    const v = (id) => el.querySelector('#' + id).value.trim();
    const edited = { ...b, name: v('rName') || 'Client', biz: v('rBiz'), bizType: v('rType'), needs: v('rNeeds'), contact: v('rContact'), budget: v('rBudget'), deadline: v('rDeadline'), location: v('rLoc'), questions: v('rQ'), summary: v('rSum'), nextStep: v('rNext'), package: v('rPkg'), status: v('rSt') };
    if (!online()) { d.brief = edited; saveDrafts(); toast('Saved on phone. Tap Save again when you are online.'); return; }
    const btn = e.currentTarget; btn.disabled = true; btn.innerHTML = '<span class="loading"></span> Saving…';
    try { const id = await saveThread(d, edited); drafts = drafts.filter((x) => x.id !== d.id); saveDrafts(); close(); toast('Saved to the system ✓'); await sync(); view = 'clients'; renderMain(); openClient(id); }
    catch (err) { console.error(err); btn.disabled = false; btn.textContent = 'Try again'; toast('Save failed. Check your internet or sign in again.'); }
  };
}
async function saveThread(d, b) {
  const now = Date.now();
  if (b.offer && b.offer.quote) b.package = b.offer.quote.items[0].label + ' · ' + peso(b.offer.quote.total);
  const notes = [b.bizType && 'Business type: ' + b.bizType, b.needs && 'Wants: ' + b.needs, b.questions && 'Questions: ' + b.questions, b.nextStep && 'Next step: ' + b.nextStep, b.package && 'Suggested package: ' + b.package].filter(Boolean).join('\n');
  const brief = { biz: b.biz, bizType: b.bizType, needs: b.needs, budget: b.budget, deadline: b.deadline, contact: b.contact, loc: b.location, questions: b.questions, notes, ind: b.ind || [], sty: b.sty || [], feat: b.feat || [], indOverride: (b.ind || [])[0] || '' };
  const msgText = d.manual ? `📝 Client added by ${me.name} (CSR app):\n${d.text}` : `📋 Chat pasted by ${me.name} (CSR app)${d.imgCount ? ` · ${d.imgCount} screenshot(s)` : ''}:\n${d.text || b.summary}`;
  const hist = { at: now, by: me.name, summary: b.summary, status: b.status };
  let id = d.clientId, doc;
  if (id) {
    const { data, error } = await sb.from('bw_docs').select('data').eq('collection', 'threads').eq('id', id).maybeSingle();
    if (error) throw error;
    const old = (data && data.data) || {};
    const keep = Object.fromEntries(Object.entries(brief).filter(([, v]) => (Array.isArray(v) ? v.length : v)));
    doc = { ...old, name: b.name || old.name, status: b.status || old.status, brief: { ...(old.brief || {}), ...keep }, summary: b.summary, nextStep: b.nextStep, package: b.package || old.package || '', offer: b.offer || old.offer || null, messages: [...(old.messages || []), { from: 'client', text: msgText, at: now }], history: [...(old.history || []), hist], csr: old.csr || { uid: me.uid, name: me.name }, updatedAt: now };
  } else {
    id = uid36('c');
    doc = { name: b.name, page: '', status: b.status, source: 'csr', messages: [{ from: 'client', text: msgText, at: now }], brief, summary: b.summary, nextStep: b.nextStep, package: b.package, offer: b.offer || null, csr: { uid: me.uid, name: me.name }, history: [hist], createdAt: now, updatedAt: now };
  }
  if (doc.status === 'won' && !doc.wonAt) doc.wonAt = now;
  const { error } = await sb.from('bw_docs').upsert({ collection: 'threads', id, data: doc }, { onConflict: 'collection,id' });
  if (error) throw error;
  return id;
}

/* ---------- Clients ---------- */
function renderClients() {
  const base = clientScope === 'mine' ? mine() : threads;
  const q = clientQuery.toLowerCase();
  const list = base.filter((t) => (clientFilter === 'all' || (clientFilter === 'fu' ? needsFU(t) : t.status === clientFilter)) && (!q || [t.name, t.brief.biz, t.brief.contact, t.brief.bizType].join(' ').toLowerCase().includes(q))).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  const cnt = (f) => base.filter((t) => (f === 'fu' ? needsFU(t) : t.status === f)).length;
  $('view').innerHTML = `<div class="top"><h1>Clients</h1><button class="btn" style="min-height:36px;padding:6px 12px;font-size:13px" id="cNew">+ New</button><span class="sp"></span><div class="seg" style="width:170px"><button data-scope="mine" class="${clientScope === 'mine' ? 'on' : ''}">Mine</button><button data-scope="all" class="${clientScope === 'all' ? 'on' : ''}">Team</button></div></div>
  ${offBanner()}<input id="cq" type="search" placeholder="Search name, business or number" value="${esc(clientQuery)}" aria-label="Search clients">
  <div class="chips">${[['all', 'All'], ['fu', `Follow up (${cnt('fu')})`], ...STATUS.map(([k, l]) => [k, `${l} (${cnt(k)})`])].map(([k, l]) => `<button class="chip ${clientFilter === k ? 'on' : ''}" data-f="${k}">${esc(l)}</button>`).join('')}</div>
  <div id="cl">${list.length ? list.map((t) => `<button class="client" data-open="${esc(t.id)}"><div class="av" style="background:${colorOf(t.name)}">${esc(initials(t.name))}</div><div class="t"><b>${esc(t.name)}</b><p>${esc([t.brief.biz, t.brief.bizType].filter(Boolean).join(' · ') || t.summary || 'No details yet')}</p><p>${esc(ago(t.updatedAt))}${clientScope === 'all' && t.csr ? ' · ' + esc(t.csr.name) : ''}</p></div><div style="display:grid;gap:4px;justify-items:end"><span class="tag t-${esc(t.status)}">${esc(SN[t.status] || 'New')}</span>${needsFU(t) ? '<span class="tag t-fu">Follow up</span>' : ''}</div></button>`).join('') : `<p class="empty">${clientScope === 'mine' && !mine().length ? 'No clients yet. Paste your first chat in Paste Chat.' : 'No clients match.'}</p>`}</div>`;
  $('cNew').onclick = openNewClient;
  $('view').querySelectorAll('[data-scope]').forEach((b) => (b.onclick = () => { clientScope = b.dataset.scope; renderClients(); }));
  $('view').querySelectorAll('[data-f]').forEach((b) => (b.onclick = () => { clientFilter = b.dataset.f; renderClients(); }));
  $('cq').oninput = (e) => { clientQuery = e.target.value; const pos = e.target.selectionStart; renderClients(); const i = $('cq'); i.focus(); i.setSelectionRange(pos, pos); };
  $('cl').onclick = (e) => { const b = e.target.closest('[data-open]'); if (b) openClient(b.dataset.open); };
}
function openClient(id) {
  const t = threads.find((x) => x.id === id); if (!t) return;
  const b = t.brief || {}, phone = (String(b.contact || '').match(/(\+?63\s?9\d{2}[\s-]?\d{3}[\s-]?\d{4}|09\d{2}[\s-]?\d{3}[\s-]?\d{4})/) || [])[1];
  const rows = [['Business', b.biz], ['Type', b.bizType], ['Wants', b.needs], ['Contact', b.contact], ['Budget', b.budget], ['Deadline', b.deadline], ['Location', b.loc], ['Questions', b.questions], ['Package', t.package]].filter(([, v]) => v);
  const el = document.createElement('div'); el.className = 'sheet';
  el.innerHTML = `<div class="box" role="dialog" aria-label="${esc(t.name)}"><div class="row" style="margin-bottom:12px"><div class="av" style="background:${colorOf(t.name)}">${esc(initials(t.name))}</div><div style="flex:1;min-width:0"><h2 style="margin:0">${esc(t.name)}</h2><p class="mute sm" style="margin:0">Updated ${esc(ago(t.updatedAt))}${t.csr ? ' · by ' + esc(t.csr.name) : ''}</p></div><button class="gh s" data-x>Close</button></div>
  <label class="f">Status<select id="cSt">${STATUS.map(([k, l]) => `<option value="${k}" ${t.status === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
  ${t.nextStep ? `<div class="banner" style="background:#123F3A;border-color:#1E6B61;color:#9FF5E3">👉 Next step: ${esc(t.nextStep)}</div>` : ''}
  <div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:14px">${phone ? `<a class="gh s" href="tel:${esc(phone.replace(/[\s-]/g, ''))}">📞 Call</a>` : ''}${b.contact ? '<button class="gh s" data-copyc>📋 Copy contact</button>' : ''}<button class="gh s" data-copyb>📋 Copy brief</button><button class="btn" style="min-height:36px;padding:7px 14px;font-size:13px" data-more>➕ Paste new chat</button></div>
  ${rows.length ? `<div class="card"><dl class="kv">${rows.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl></div>` : ''}
  ${offerHTML(t.offer, t.name)}
  ${t.summary ? `<div class="card"><h2>Summary</h2><p style="margin:0">${esc(t.summary)}</p></div>` : ''}
  <div class="card"><h2>History</h2>${(t.history || []).length ? `<div class="tl">${[...t.history].reverse().map((h) => `<div class="it"><small>${esc(fmtDate(h.at))} · ${esc(h.by || '')}${h.status ? ' · ' + esc(SN[h.status] || h.status) : ''}</small><div>${esc(h.summary || h.note || '')}</div></div>`).join('')}</div>` : `<p class="mute sm" style="margin:0">${t.lastMsg ? 'Last message: ' + esc(t.lastMsg.slice(0, 200)) : 'No history yet.'}</p>`}
  <div class="row" style="gap:8px;margin-top:10px"><input id="cNote" placeholder="Add a note (e.g. Called, will pay Friday)"><button class="gh" data-note>Add</button></div></div></div>`;
  document.body.appendChild(el);
  const close = () => el.remove();
  el.onclick = (e) => { if (e.target === el || e.target.closest('[data-x]')) close(); };
  wireOffer(el, t.offer, t.name);
  const q = (s) => el.querySelector(s);
  q('[data-copyb]').onclick = () => copyText([`Client: ${t.name}`, ...rows.map(([k, v]) => `${k}: ${v}`), t.summary && `Summary: ${t.summary}`, `Status: ${SN[t.status] || t.status}`].filter(Boolean).join('\n'));
  if (q('[data-copyc]')) q('[data-copyc]').onclick = () => copyText(b.contact);
  q('[data-more]').onclick = () => { close(); pasteFor = t.id; go('paste'); setTimeout(() => $('pText') && $('pText').focus(), 50); };
  q('#cSt').onchange = async (e) => { const s = e.target.value; if (!(await patchThread(t, (d) => { d.status = s; if (s === 'won' && !d.wonAt) d.wonAt = Date.now(); d.history = [...(d.history || []), { at: Date.now(), by: me.name, status: s, note: 'Status changed to ' + (SN[s] || s) }]; }))) e.target.value = t.status; else { close(); openClient(t.id); } };
  q('[data-note]').onclick = async () => { const n = q('#cNote').value.trim(); if (!n) return; if (await patchThread(t, (d) => { d.history = [...(d.history || []), { at: Date.now(), by: me.name, note: n }]; })) { close(); openClient(t.id); } };
}
async function patchThread(t, fn) {
  if (!online()) { toast('You are offline. Try again when you are online.'); return false; }
  try {
    const { data, error } = await sb.from('bw_docs').select('data').eq('collection', 'threads').eq('id', t.id).maybeSingle(); if (error || !data) throw error || new Error('missing');
    const d = data.data; fn(d); d.updatedAt = Date.now();
    const { error: e2 } = await sb.from('bw_docs').upsert({ collection: 'threads', id: t.id, data: d }, { onConflict: 'collection,id' }); if (e2) throw e2;
    Object.assign(t, slim(t.id, d)); saveCache(); toast('Saved ✓'); renderView(); return true;
  } catch (e) { console.error(e); toast('Save failed. Check your internet or sign in again.'); return false; }
}


/* ---------- Ask AI (Gemini answers questions about Torocrest) ---------- */
let askBusy = false, askDraft = '';
const askLog = () => LS.get(K('ask'), []);
const saveAsk = (l) => LS.set(K('ask'), l.slice(-40));
const SUGGEST = ['Magkano ang website na may online ordering?', 'What does the client need to give us for a booking system?', 'Ano ang kasama sa ₱999 landing page?', 'Paano ang payment terms natin?', 'Gaano katagal gawin ang online store?', 'Ano ang pagkakaiba ng Enhanced at Admin Panel?'];
function replyPart(t) { const i = t.search(/reply to client:/i); return i < 0 ? '' : t.slice(i).replace(/^reply to client:\s*/i, '').trim(); }
function renderAsk() {
  const log = askLog();
  $('view').innerHTML = `<div class="top"><div><h1>Ask AI</h1><p class="mute sm" style="margin:2px 0 0">Ask about Torocrest services, prices and requirements.</p></div><span class="sp"></span>${log.length ? '<button class="gh s" id="aNew" style="white-space:nowrap">New chat</button>' : ''}</div>
  ${offBanner()}
  <div id="aLog" style="padding-bottom:120px">${log.length ? log.map((m, i) => m.role === 'user'
    ? `<div style="display:flex;justify-content:flex-end;margin:10px 0"><div style="background:linear-gradient(135deg,var(--accent),var(--accent2));color:#1B0F05;font-weight:500;padding:10px 14px;border-radius:18px 18px 4px 18px;max-width:85%;white-space:pre-wrap">${esc(m.text)}</div></div>`
    : `<div style="margin:10px 0"><div class="card" style="margin:0;border-radius:18px 18px 18px 4px;white-space:pre-wrap;${m.err ? 'border-color:var(--bad)' : ''}">${esc(m.text)}</div>${m.err ? '' : `<div class="row" style="gap:6px;margin-top:6px"><button class="gh s" data-ac="${i}">📋 Copy</button>${replyPart(m.text) ? `<button class="gh s" data-ar="${i}">💬 Copy reply to client</button>` : ''}</div>`}</div>`).join('')
    : `<div class="card"><p style="margin:0 0 10px">👋 Hi ${esc(me.name)}! Ask me anything about Torocrest: packages, prices, what's included, what the client needs to provide, payment terms and timelines.</p><p class="mute sm" style="margin:0 0 10px">Try one:</p><div style="display:grid;gap:8px">${SUGGEST.map((q) => `<button class="gh" style="justify-content:flex-start;text-align:left" data-sg="${esc(q)}">${esc(q)}</button>`).join('')}</div></div>`}
  ${askBusy ? '<div class="card" style="border-radius:18px 18px 18px 4px;display:inline-flex;gap:10px;align-items:center"><span class="loading" style="border-color:#F5A63A55;border-top-color:#F5A63A"></span> Gemini is thinking…</div>' : ''}</div>
  <form id="aF" style="position:fixed;left:0;right:0;bottom:calc(var(--safe-b) + 66px);padding:10px 16px;background:linear-gradient(transparent,var(--bg) 30%);z-index:15"><div class="row" style="max-width:608px;margin:0 auto;gap:8px;align-items:flex-end">
  <textarea id="aQ" rows="1" placeholder="Ask about services, prices, requirements…" style="min-height:48px;max-height:140px;resize:none">${esc(askDraft)}</textarea><button class="btn" id="aS" style="min-width:64px" ${askBusy ? 'disabled' : ''} aria-label="Send">Send</button></div></form>`;
  const L = askLog();
  $('view').querySelectorAll('[data-sg]').forEach((b) => (b.onclick = () => sendAsk(b.dataset.sg)));
  $('view').querySelectorAll('[data-ac]').forEach((b) => (b.onclick = () => copyText(L[+b.dataset.ac].text)));
  $('view').querySelectorAll('[data-ar]').forEach((b) => (b.onclick = () => copyText(replyPart(L[+b.dataset.ar].text))));
  if ($('aNew')) $('aNew').onclick = () => { if (confirm('Start a new chat? This clears the current conversation.')) { saveAsk([]); renderAsk(); } };
  const q = $('aQ'); const grow = () => { q.style.height = 'auto'; q.style.height = Math.min(140, q.scrollHeight) + 'px'; }; grow();
  q.oninput = () => { askDraft = q.value; grow(); };
  q.onkeydown = (e) => { if (e.key === 'Enter' && !e.shiftKey && !/Android|iPhone|iPad/i.test(navigator.userAgent)) { e.preventDefault(); $('aF').requestSubmit(); } };
  $('aF').onsubmit = (e) => { e.preventDefault(); sendAsk(q.value); };
  window.scrollTo(0, document.body.scrollHeight);
}
async function sendAsk(text) {
  text = String(text || '').trim(); if (!text || askBusy) return;
  if (!online()) { toast('You are offline. Ask AI needs internet.'); return; }
  if (!(await hasSession())) { toast('Please sign in again first.'); return; }
  const log = askLog(); log.push({ role: 'user', text, at: Date.now() }); saveAsk(log);
  askDraft = ''; askBusy = true; if (view === 'ask') renderAsk();
  try {
    const { data, error } = await sb.functions.invoke('csr-ask', { body: { messages: log.filter((m) => !m.err).map((m) => ({ role: m.role, text: m.text })) } });
    if (error) { let m = 'Could not reach Gemini. Try again.'; try { const j = await error.context.json(); if (j && j.error) m = j.error; } catch (_) {} throw new Error(m); }
    if (!data || !data.ok) throw new Error((data && data.error) || 'No answer. Try again.');
    log.push({ role: 'model', text: data.reply, at: Date.now() });
  } catch (e) { log.push({ role: 'model', text: '⚠️ ' + e.message, err: true, at: Date.now() }); }
  saveAsk(log); askBusy = false; if (view === 'ask') renderAsk();
}

/* ---------- Scripts ---------- */
function renderScripts() {
  const list = (scriptTab === 'mine' ? myScripts : teamScripts).filter((s) => !scriptQuery || (s.title + ' ' + s.text + ' ' + (s.cat || '')).toLowerCase().includes(scriptQuery.toLowerCase())).sort((a, b) => (a.order ?? a.createdAt ?? 0) - (b.order ?? b.createdAt ?? 0));
  $('view').innerHTML = `<div class="top"><h1>Scripts</h1><span class="sp"></span>${scriptTab === 'mine' ? '<button class="btn" style="min-height:40px;padding:8px 14px" id="sAdd">+ Add</button>' : ''}</div>
  <div class="seg" style="margin-bottom:10px"><button data-st="mine" class="${scriptTab === 'mine' ? 'on' : ''}">My scripts (${myScripts.length})</button><button data-st="team" class="${scriptTab === 'team' ? 'on' : ''}">Team scripts (${teamScripts.length})</button></div>
  <input id="sq" type="search" placeholder="Search scripts" value="${esc(scriptQuery)}" aria-label="Search scripts" style="margin-bottom:12px">
  ${list.length ? list.map((s) => `<div class="card script"><div class="row"><b style="flex:1">${esc(s.title)}</b>${s.cat ? `<span class="tag t-quoted">${esc(s.cat)}</span>` : ''}</div><pre>${esc(s.text)}</pre><div class="row" style="gap:8px"><button class="btn" style="min-height:40px;padding:8px 16px;flex:1" data-cp="${esc(s.id)}">📋 Copy</button>${scriptTab === 'mine' ? `<button class="gh s" data-ed="${esc(s.id)}">Edit</button><button class="gh s danger" data-dl="${esc(s.id)}">Delete</button>` : ''}</div></div>`).join('')
    : `<p class="empty">${scriptTab === 'mine' ? 'No personal scripts yet. Tap + Add to save your own replies — only you see them in this app.' : 'No team scripts yet. Jay Jay adds them in the Torocrest system.'}</p>`}
  ${scriptTab === 'team' ? '<p class="mute sm">Team scripts are edited in the Torocrest system (Scripts page).</p>' : ''}`;
  $('view').querySelectorAll('[data-st]').forEach((b) => (b.onclick = () => { scriptTab = b.dataset.st; renderScripts(); }));
  $('sq').oninput = (e) => { scriptQuery = e.target.value; const p = e.target.selectionStart; renderScripts(); const i = $('sq'); i.focus(); i.setSelectionRange(p, p); };
  const all = scriptTab === 'mine' ? myScripts : teamScripts;
  $('view').querySelectorAll('[data-cp]').forEach((b) => (b.onclick = () => { const s = all.find((x) => x.id === b.dataset.cp); if (s) copyText(s.text); }));
  $('view').querySelectorAll('[data-ed]').forEach((b) => (b.onclick = () => editScript(myScripts.find((x) => x.id === b.dataset.ed))));
  $('view').querySelectorAll('[data-dl]').forEach((b) => (b.onclick = async () => {
    const s = myScripts.find((x) => x.id === b.dataset.dl); if (!s || !confirm(`Delete "${s.title}"?`)) return;
    if (!online()) { toast('You are offline. Try again when you are online.'); return; }
    const { error } = await sb.from('bw_docs').delete().eq('collection', 'csr_scripts').eq('id', s.id);
    if (error) { toast('Delete failed'); return; } myScripts = myScripts.filter((x) => x.id !== s.id); saveCache(); toast('Deleted'); renderScripts();
  }));
  if ($('sAdd')) $('sAdd').onclick = () => editScript(null);
}
function editScript(s) {
  const el = document.createElement('div'); el.className = 'sheet';
  el.innerHTML = `<div class="box" role="dialog" aria-label="Script"><div class="row" style="margin-bottom:12px"><h2 style="margin:0">${s ? 'Edit script' : 'New script'}</h2><span class="sp"></span><button class="gh s" data-x>Close</button></div>
  <label class="f">Title<input id="eT" maxlength="80" placeholder="e.g. Explaining the price" value="${esc(s ? s.title : '')}"></label>
  <label class="f">Category<input id="eC" maxlength="40" placeholder="e.g. Pricing, Closing, Follow-up" value="${esc(s ? s.cat || '' : '')}"></label>
  <label class="f">Script text<textarea id="eX" rows="9" maxlength="4000" placeholder="Type the message you want to copy and paste…">${esc(s ? s.text : '')}</textarea></label>
  <button class="btn block" data-s>Save script</button></div>`;
  document.body.appendChild(el);
  el.onclick = (e) => { if (e.target === el || e.target.closest('[data-x]')) el.remove(); };
  el.querySelector('[data-s]').onclick = async () => {
    const title = el.querySelector('#eT').value.trim(), cat = el.querySelector('#eC').value.trim(), text = el.querySelector('#eX').value.replace(/\s+$/, '');
    if (!title || !text.trim()) { toast('Title and text are required'); return; }
    if (!online()) { toast('You are offline. Try again when you are online.'); return; }
    const id = s ? s.id : uid36('m'), data = { ...(s || {}), title, cat, text, owner: me.uid, ownerName: me.name, createdAt: (s && s.createdAt) || Date.now(), updatedAt: Date.now() }; delete data.id;
    const { error } = await sb.from('bw_docs').upsert({ collection: 'csr_scripts', id, data }, { onConflict: 'collection,id' });
    if (error) { toast('Save failed. Sign in again if this keeps happening.'); return; }
    myScripts = [...myScripts.filter((x) => x.id !== id), { id, ...data }]; saveCache(); el.remove(); toast('Script saved ✓'); renderScripts();
  };
}

/* ---------- Me ---------- */
function renderMore() {
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent), standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  $('view').innerHTML = `<div class="top"><h1>Me</h1></div>
  <div class="card"><div class="row"><div class="av" style="background:${colorOf(me.name)}">${esc(initials(me.name))}</div><div style="flex:1;min-width:0"><b>${esc(me.name)}</b><p class="mute sm" style="margin:0;overflow:hidden;text-overflow:ellipsis">${esc((me.email || '').replace('@' + USER_DOMAIN, ''))}</p></div></div>
  <label class="f" style="margin:14px 0 0">Display name<div class="row" style="gap:8px"><input id="mName" value="${esc(me.name)}" maxlength="30"><button class="gh" id="mNameB">Save</button></div></label></div>
  <div class="card"><h2>My numbers</h2><div class="stats" style="margin:0">${[['Clients', mine().length], ['Won', mine().filter((t) => t.status === 'won').length], ['Follow up', mine().filter(needsFU).length]].map(([l, n]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join('')}</div></div>
  ${standalone || IN_APP ? '' : `<div class="card"><h2>Install the app</h2>${installEvt ? '<button class="btn block" id="mInstall">Install Torocrest CSR</button>' : ios ? '<p class="sm" style="margin:0">On iPhone: open this page in <b>Safari</b>, tap the <b>Share</b> button, then <b>Add to Home Screen</b>.</p>' : '<p class="sm" style="margin:0">On Android: open the Chrome menu <b>⋮</b>, then tap <b>Install app</b> or <b>Add to Home screen</b>.</p>'}</div>`}
  ${isOwner ? `<div class="card"><h2>Password reset requests</h2>${resetReqs.filter((r) => ['pending', 'approved'].includes(r.status)).length ? resetReqs.filter((r) => ['pending', 'approved'].includes(r.status)).map((r) => `<div class="client" style="cursor:default"><div class="av" style="background:${colorOf(r.username)}">${esc(initials(r.username))}</div><div class="t"><b>${esc(r.username)}</b><p>${esc(ago(Date.parse(r.created_at)))}${r.device ? ' · ' + esc(r.device) : ''}</p></div>${r.status === 'pending' ? `<div style="display:grid;gap:6px"><button class="btn" style="min-height:34px;padding:6px 12px;font-size:13px" data-ap="${esc(r.id)}">Approve</button><button class="gh s danger" data-dn="${esc(r.id)}">Deny</button></div>` : '<span class="tag t-won">Approved</span>'}</div>`).join('') : '<p class="mute sm" style="margin:0">No requests right now.</p>'}<p class="mute sm" style="margin:10px 0 0">Only approve a request you know your teammate sent. After approval, only the phone that asked can set the new password (valid for 24 hours).</p></div>` : ''}
  <div class="card"><h2>Security</h2><div style="display:grid;gap:8px"><button class="gh" id="mLock">🔒 Lock now</button><button class="gh" id="mPin">🔢 Change PIN</button><button class="gh" id="mSync">⟳ Sync now</button><button class="gh danger" id="mOut">Sign out and clear this phone</button></div>
  <p class="mute sm" style="margin:12px 0 0">The app locks after ${LOCK_AFTER / 60000} minutes away. Your PIN stays on this phone only. Sign out if you lose the phone or hand it to someone else.</p></div>
  <p class="mute sm" style="text-align:center">Torocrest CSR · v9 · <span id="syncL"></span></p>`;
  setSyncLabel();
  $('mNameB').onclick = () => { const n = $('mName').value.trim(); if (!n) return; me.name = n; LS.set('tc_csr_me', me); toast('Name saved ✓'); renderMore(); };
  $('view').querySelectorAll('[data-ap]').forEach((b) => (b.onclick = () => decideReset(b.dataset.ap, true)));
  $('view').querySelectorAll('[data-dn]').forEach((b) => (b.onclick = () => decideReset(b.dataset.dn, false)));
  $('mLock').onclick = () => renderLock();
  $('mPin').onclick = () => renderPinSetup(true);
  $('mSync').onclick = () => (online() ? sync(false) : toast('You are offline.'));
  $('mOut').onclick = () => { if (confirm('Sign out? Saved clients, drafts and your PIN will be removed from this phone. Anything already saved to the system stays there.')) logout(true); };
  if ($('mInstall')) $('mInstall').onclick = async () => { installEvt.prompt(); await installEvt.userChoice; installEvt = null; renderMore(); };
}

/* ---------- boot ---------- */
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; });
window.addEventListener('online', () => { if (unlocked) { renderView(); sync(); } });
window.addEventListener('offline', () => { if (unlocked) renderView(); });
document.addEventListener('visibilitychange', () => {
  if (!me || !unlocked) return;
  if (document.hidden) hiddenAt = Date.now();
  else if (hiddenAt && Date.now() - hiddenAt > LOCK_AFTER) { document.querySelectorAll('.sheet').forEach((s) => s.remove()); renderLock(); }
  else sync();
});
if (!IN_APP && 'serviceWorker' in navigator) { navigator.serviceWorker.register('sw.js').then((r) => r.update()).catch(() => {}); let reloaded = false; navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloaded && !unlocked) { reloaded = true; location.reload(); } }); }

(async function boot() {
  const returning = /[?&]code=/.test(location.search);
  if (returning) { // back from Google sign-in
    shell('<p class="mute">Signing you in…</p>');
    for (let i = 0; i < 20; i++) { const { data } = await sb.auth.getSession(); if (data && data.session) { history.replaceState(null, '', location.pathname); const m = await afterLogin(data.session.user); if (m) renderLogin(m); return; } await new Promise((r) => setTimeout(r, 300)); }
    history.replaceState(null, '', location.pathname); renderLogin('Google sign-in did not finish. Try again.'); return;
  }
  if (!me) { renderLogin(); return; }
  loadLocal();
  if (!pinRec()) { if (online() && (await hasSession())) renderPinSetup(); else logout(true); return; }
  renderLock();
})();
})();
