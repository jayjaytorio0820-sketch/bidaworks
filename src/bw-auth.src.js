(()=>{
const SB_URL='https://fuwrgdsshamoostqelnx.supabase.co',SB_KEY='sb_publishable_k-roJuYyTx5nJ9T4lVBBww_lpuKRcSm';
const DOMAIN='bidaworks.invalid';
const sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{flowType:'pkce',detectSessionInUrl:true,persistSession:true}});window.bwSupabase=sb;
let resolveDb;const dbReady=new Promise(r=>resolveDb=r);
window.claude={use:async n=>n==='db'?dbReady:null};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const isUserAcct=e=>(e||'').toLowerCase().endsWith('@'+DOMAIN);
const uname=e=>isUserAcct(e)?e.split('@')[0]:e;

/* ---------- data layer (same API as the artifact db) ---------- */
const cache={},subs={};
const snap=c=>({docs:[...(cache[c]||new Map()).entries()].map(([id,d])=>({id,data:()=>d}))});
const fire=c=>(subs[c]||[]).forEach(f=>{try{f(snap(c))}catch(e){console.error(e)}});
async function load(c){const all=[];for(let from=0;;from+=1000){const{data,error}=await sb.from('bw_docs').select('id,data').eq('collection',c).range(from,from+999);if(error)throw error;all.push(...data);if(data.length<1000)break}cache[c]=new Map(all.map(r=>[r.id,r.data]));fire(c)}
const warn=m=>{const t=document.getElementById('toast');if(t){t.textContent=m;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),2600)}else alert(m)};
const db={
  collection:c=>({onSnapshot(cb,err){(subs[c]=subs[c]||[]).push(cb);load(c).catch(e=>{console.error(e);err&&err(e)})}}),
  doc:p=>{const i=p.indexOf('/'),c=p.slice(0,i),id=p.slice(i+1);return{
    async get(){const{data,error}=await sb.from('bw_docs').select('data').eq('collection',c).eq('id',id).maybeSingle();if(error)throw error;return{exists:!!data,data:()=>data&&data.data}},
    async set(d){(cache[c]=cache[c]||new Map()).set(id,d);fire(c);const{error}=await sb.from('bw_docs').upsert({collection:c,id,data:d});if(error){warn('Could not save. Check your connection.');load(c).catch(()=>{})}},
    async delete(){cache[c]&&cache[c].delete(id);fire(c);const{error}=await sb.from('bw_docs').delete().eq('collection',c).eq('id',id);if(error){warn('Could not delete.');load(c).catch(()=>{})}}
  }}
};
function live(){sb.channel('bw-docs').on('postgres_changes',{event:'*',schema:'public',table:'bw_docs'},p=>{const r=(p.new&&p.new.collection)?p.new:p.old;if(!r||!cache[r.collection])return;if(p.eventType==='DELETE')cache[r.collection].delete(r.id);else cache[r.collection].set(r.id,p.new.data);fire(r.collection)}).subscribe()}

/* ---------- styles ---------- */
const BADGE=document.currentScript.dataset.badge||'';
const css=`#gate{position:fixed;inset:0;z-index:999;background:var(--bg,#f6f5f1);display:flex;align-items:center;justify-content:center;padding:20px;overflow:auto}
#gate .gbox{width:100%;max-width:400px;background:var(--card,#fff);border:1px solid var(--line,#e6e2d9);border-radius:28px;padding:32px;display:flex;flex-direction:column;gap:14px}
#gate .glogo{display:flex;align-items:center;gap:12px;margin-bottom:6px}#gate .glogo b{font-size:24px;font-weight:800;letter-spacing:-.03em}#gate .glogo b span{font-weight:500}#gate .glogo small{display:block;font-size:12px;color:var(--mute);font-weight:600}
#gate h1{font-size:26px;margin:0}#gate p{margin:0;color:var(--mute);font-size:14px;line-height:1.5}
#gate label,.bw-team label{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600}
#gate input,.bw-team input{min-height:44px;border:1px solid var(--line);border-radius:12px;padding:0 12px;background:var(--bg);color:var(--ink);font:inherit;width:100%;box-sizing:border-box}
.gerr{color:light-dark(#b42318,#ff9b8f);font-size:13px;min-height:18px}
.gok{color:var(--ok);font-size:13px}
#gate .glink{background:none;border:0;color:var(--ink);text-decoration:underline;font:inherit;font-size:13px;cursor:pointer;padding:4px 0;align-self:flex-start}
#gate .btn{width:100%;justify-content:center}
#gate .gor{display:flex;align-items:center;gap:10px;color:var(--mute);font-size:12px}#gate .gor::before,#gate .gor::after{content:'';flex:1;height:1px;background:var(--line)}
#gate .gbtn{display:flex;align-items:center;justify-content:center;gap:10px;min-height:46px;border:1px solid var(--line);border-radius:99px;background:var(--card);color:var(--ink);font:inherit;font-weight:700;cursor:pointer}#gate .gbtn:hover{background:var(--soft)}
.bw-team{position:fixed;inset:0;z-index:998;background:rgba(14,12,31,.45);display:flex;align-items:center;justify-content:center;padding:16px}
.bw-team .tbox{width:100%;max-width:480px;background:var(--card);border-radius:24px;padding:24px;display:flex;flex-direction:column;gap:12px;max-height:90vh;overflow:auto}
.bw-team .trow{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 0;border-top:1px solid var(--line);font-size:14px}
.bw-team .trow .t{min-width:0}.bw-team .trow .t b{display:block;font-weight:600}.bw-team .trow .t small{color:var(--mute);font-size:12px}
.bw-team .acts{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.bw-team fieldset{border:1px solid var(--line);border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:10px;margin:0}
.bw-team legend{font-weight:700;font-size:14px;padding:0 6px}
.bw-team .pwrow{display:flex;gap:8px}.bw-team .pwrow input{flex:1}
.bw-team .cred{background:var(--soft);border-radius:12px;padding:12px;font-size:14px;line-height:1.6}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- gate ---------- */
let mode='in',started=false,me=null,recovering=false;
function gate(html){let g=document.getElementById('gate');if(!g){g=document.createElement('div');g.id='gate';document.body.appendChild(g)}g.innerHTML=`<div class="gbox"><div class="glogo">${BADGE}<div><b>TORO<span style="font-weight:300">CREST</span></b><small>STUDIO</small></div></div>${html}</div>`;return g}
function showLogin(msg=''){
  const up=mode==='up',rs=mode==='reset';
  const g=gate(`<h1>${rs?'Reset password':up?'Create account':'Sign in'}</h1><p>${rs?'For email accounts. We will email you a link to set a new password. Teammates with a username: ask your admin.':up?'Use the email your admin added to the team.':'Sign in with your username or email.'}</p>
  <form id="gform" style="display:flex;flex-direction:column;gap:12px" novalidate>
   <label>${rs||up?'Email':'Username or email'}<input id="gemail" type="${rs||up?'email':'text'}" autocomplete="username" autocapitalize="none" spellcheck="false" aria-describedby="gerr"></label>
   ${rs?'':`<label>Password<input id="gpass" type="password" autocomplete="${up?'new-password':'current-password'}" aria-describedby="gerr"></label>`}
   <div class="gerr" id="gerr" aria-live="polite">${esc(msg)}</div>
   <button class="btn" type="submit">${rs?'Send reset link':up?'Create account':'Sign in'}</button></form>
  ${!rs&&!up?`<div class="gor"><span>or</span></div><button class="gbtn" type="button" id="ggoogle"><svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.8 6C12.3 13.5 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4 7.1-10 7.1-17.5z"/><path fill="#FBBC05" d="M10.4 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.3.8-4.7l-7.8-6C1 16.5 0 20.1 0 24s1 7.5 2.6 10.7l7.8-6z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.8 2.3-8.4 2.3-6.3 0-11.7-4-13.6-9.6l-7.8 6C6.6 42.6 14.6 48 24 48z"/></svg><span>Continue with Google</span></button>`:''}
  ${rs?'<button class="glink" data-m="in">Back to sign in</button>':up?'<button class="glink" data-m="in">I already have an account</button>':'<button class="glink" data-m="reset">Forgot password?</button><button class="glink" data-m="up">Create an account with email</button>'}`);
  g.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{mode=b.dataset.m;showLogin()});
  const gg=g.querySelector('#ggoogle');if(gg)gg.onclick=async()=>{gg.disabled=true;const er=g.querySelector('#gerr');er.textContent='Opening Google…';const{error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+'/'}});if(error){er.textContent=error.message;gg.disabled=false}};
  g.querySelectorAll('input').forEach(i=>i.oninput=()=>{g.querySelector('#gerr').textContent=''});
  g.querySelector('#gform').onsubmit=async e=>{e.preventDefault();let id=g.querySelector('#gemail').value.trim();const pw=g.querySelector('#gpass')?.value||'',er=g.querySelector('#gerr');
    if(!id){er.textContent=rs||up?'Enter your email.':'Enter your username or email.';return}
    if(rs||up){if(!/^\S+@\S+\.\S+$/.test(id)){er.textContent='Enter a valid email.';return}}
    else if(!id.includes('@'))id=id.toLowerCase()+'@'+DOMAIN;
    if(!rs&&pw.length<8){er.textContent='Password must be at least 8 characters.';return}
    er.textContent='Please wait…';
    if(rs){const{error}=await sb.auth.resetPasswordForEmail(id,{redirectTo:location.origin});er.textContent=error?error.message:'Check your email for the reset link.';return}
    if(up){const{data,error}=await sb.auth.signUp({email:id,password:pw,options:{emailRedirectTo:location.origin}});if(error){er.textContent=error.message;return}if(!data.session){mode='in';showLogin('Account created. Check your email to confirm it, then sign in.')}return}
    const{error}=await sb.auth.signInWithPassword({email:id,password:pw});
    if(error)er.textContent=error.message==='Email not confirmed'?'Confirm your email first. Check your inbox.':/invalid/i.test(error.message)?'Wrong username, email or password.':error.message;};
}
function showNewPassword(first){const g=gate(`<h1>${first?'Choose your password':'Set a new password'}</h1><p>${first?'Your admin gave you a temporary password. Choose your own so only you know it.':'Enter a new password for your account.'}</p><form id="gform" style="display:flex;flex-direction:column;gap:12px" novalidate><label>New password<input id="gpass" type="password" autocomplete="new-password" aria-describedby="gerr"></label><label>Type it again<input id="gpass2" type="password" autocomplete="new-password" aria-describedby="gerr"></label><div class="gerr" id="gerr" aria-live="polite"></div><button class="btn" type="submit">Save password</button></form>`);
  g.querySelectorAll('input').forEach(i=>i.oninput=()=>{g.querySelector('#gerr').textContent=''});
  g.querySelector('#gform').onsubmit=async e=>{e.preventDefault();const pw=g.querySelector('#gpass').value,pw2=g.querySelector('#gpass2').value,er=g.querySelector('#gerr');
    if(pw.length<8){er.textContent='Password must be at least 8 characters.';return}
    if(pw!==pw2){er.textContent='The two passwords don’t match.';return}
    er.textContent='Saving…';const{error}=await sb.auth.updateUser({password:pw,data:{must_change:false}});if(error){er.textContent=error.message;return}recovering=false;check()}}
function noAccess(email){const g=gate(`<h1>No access yet</h1><p>You're signed in as <b>${esc(uname(email))}</b>, but this account isn't on the Torocrest team. Ask your admin to add you.</p><button class="btn" id="gout">Sign out</button>`);g.querySelector('#gout').onclick=()=>sb.auth.signOut()}

async function check(){
  const{data:{session}}=await sb.auth.getSession();
  if(recovering)return showNewPassword(false);
  if(!session){if(started)location.reload();return showLogin()}
  const u=session.user;
  if(u.user_metadata&&u.user_metadata.must_change)return showNewPassword(true);
  const{data:ok}=await sb.rpc('bw_can');
  if(!ok)return noAccess(u.email);
  const{data:m}=await sb.from('inspo_members').select('role,name').eq('email',u.email.toLowerCase()).maybeSingle();
  me={email:u.email,role:(m&&m.role)||'member',name:(m&&m.name)||(u.user_metadata&&u.user_metadata.name)||''};
  document.getElementById('gate')?.remove();
  paintMe();
  if(!started){started=true;live();resolveDb(db)}
}
function paintMe(){const nm=me.name||uname(me.email).split('@')[0],av=document.getElementById('meAv');if(!av)return;
  document.getElementById('meName').textContent=nm;av.textContent=nm.replace(/[^A-Za-z0-9 ]/g,'').split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase()||'BW';document.getElementById('meRole').textContent=me.role==='owner'?'Admin':'Member'}

/* ---------- team panel ---------- */
const genPw=()=>{const a='abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789';const r=crypto.getRandomValues(new Uint32Array(10));return [...r].map(x=>a[x%a.length]).join('')};
async function callTeam(body){const{data,error}=await sb.functions.invoke('bw-team',{body});if(error){let msg=error.message;try{const j=await error.context.json();if(j&&j.error)msg=j.error}catch(_){}throw new Error(msg)}if(data&&data.error)throw new Error(data.error);return data}
function team(){
  const box=document.createElement('div');box.className='bw-team';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Team');document.body.appendChild(box);
  const close=()=>box.remove();box.onclick=e=>{if(e.target===box)close()};box.onkeydown=e=>{if(e.key==='Escape')close()};
  let note='';
  async function paint(){
    const{data}=await sb.from('inspo_members').select('email,role,name').order('added_at');const own=me.role==='owner';
    box.innerHTML=`<div class="tbox"><div style="display:flex;justify-content:space-between;align-items:center"><h3 style="margin:0;font-size:20px">Team</h3><button class="gh sm" data-x>Close</button></div>
    <p class="muted" style="margin:0;font-size:13px">Signed in as ${esc(uname(me.email))}</p>
    ${note}
    <div>${(data||[]).map(r=>{const ua=isUserAcct(r.email);return `<div class="trow"><div class="t"><b>${esc(r.name||uname(r.email))}</b><small>${ua?'Username: '+esc(uname(r.email)):esc(r.email)}</small></div><div class="acts"><span class="chip">${r.role==='owner'?'Admin':'Member'}</span>${own&&r.role!=='owner'?`${ua?`<button class="gh sm" data-reset="${esc(uname(r.email))}">Reset password</button>`:''}<button class="gh sm" data-rm="${esc(r.email)}" data-ua="${ua?1:''}">Remove</button>`:''}</div></div>`}).join('')}</div>
    ${own?`<form id="tadd" novalidate><fieldset><legend>Add a teammate</legend>
      <label>Username<input id="tuser" type="text" autocapitalize="none" spellcheck="false" placeholder="e.g. ana" aria-describedby="terr"></label>
      <label>Name<input id="tname" type="text" placeholder="e.g. Ana Lim"></label>
      <label>Temporary password<div class="pwrow"><input id="tpw" type="text" autocomplete="off" spellcheck="false" aria-describedby="terr"><button class="gh sm" type="button" id="tgen">Generate</button></div></label>
      <div class="gerr" id="terr" aria-live="polite"></div>
      <button class="btn sm" type="submit">Create account</button>
      <p class="muted" style="margin:0;font-size:12px">They sign in with the username and temporary password, then choose their own password.</p>
    </fieldset></form>`:''}
    <button class="btn" data-out style="background:#E4572E;color:#fff;box-shadow:0 3px 0 #9E3519;width:100%">Sign out</button></div>`;
    box.querySelector('[data-x]').onclick=close;box.querySelector('[data-out]').onclick=()=>sb.auth.signOut();
    box.querySelectorAll('[data-rm]').forEach(b=>b.onclick=async()=>{if(!b.dataset.c){b.dataset.c=1;b.textContent='Tap again to remove';return}b.disabled=true;b.textContent='Removing…';try{if(b.dataset.ua)await callTeam({action:'remove',username:uname(b.dataset.rm)});else{const{error}=await sb.from('inspo_members').delete().eq('email',b.dataset.rm);if(error)throw error}note='';paint()}catch(e){note=`<div class="gerr">${esc(e.message)}</div>`;paint()}});
    box.querySelectorAll('[data-reset]').forEach(b=>b.onclick=async()=>{const pw=genPw();if(!b.dataset.c){b.dataset.c=1;b.textContent='Tap again to reset';return}b.disabled=true;b.textContent='Resetting…';try{await callTeam({action:'reset',username:b.dataset.reset,password:pw});note=`<div class="cred">New temporary password for <b>${esc(b.dataset.reset)}</b>: <b>${esc(pw)}</b><br><span class="muted" style="font-size:12px">Send it to them privately. They'll choose a new one when they sign in.</span></div>`;paint()}catch(e){note=`<div class="gerr">${esc(e.message)}</div>`;paint()}});
    const f=box.querySelector('#tadd');if(f){const er=f.querySelector('#terr');f.querySelectorAll('input').forEach(i=>i.oninput=()=>{er.textContent=''});
      f.querySelector('#tgen').onclick=()=>{f.querySelector('#tpw').value=genPw();er.textContent=''};
      f.onsubmit=async e=>{e.preventDefault();const u=f.querySelector('#tuser').value.trim().toLowerCase(),n=f.querySelector('#tname').value.trim(),pw=f.querySelector('#tpw').value;
        if(!/^[a-z0-9][a-z0-9._-]{2,29}$/.test(u)){er.textContent='Username must be 3 to 30 characters: letters, numbers, dots, dashes or underscores.';return}
        if(pw.length<8){er.textContent='Temporary password must be at least 8 characters. Tap Generate.';return}
        const btn=f.querySelector('button[type=submit]');btn.disabled=true;er.textContent='Creating…';
        try{await callTeam({action:'create',username:u,name:n,password:pw});note=`<div class="cred">Account created. Send these to <b>${esc(n||u)}</b> privately:<br>Site: ${esc(location.origin)}<br>Username: <b>${esc(u)}</b><br>Temporary password: <b>${esc(pw)}</b></div>`;paint()}catch(err){er.textContent=err.message;btn.disabled=false}}}
  }
  paint();
}
document.addEventListener('click',e=>{if(e.target.closest('#meBtn'))team()});
sb.auth.onAuthStateChange(ev=>{if(ev==='PASSWORD_RECOVERY'){recovering=true;showNewPassword(false);return}if(ev==='SIGNED_IN'||ev==='SIGNED_OUT')check()});
const boot=()=>{gate('<p>Loading…</p>');check()};
if(document.body){gate('<p>Loading…</p>');if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',check);else check()}else document.addEventListener('DOMContentLoaded',boot);
})();
