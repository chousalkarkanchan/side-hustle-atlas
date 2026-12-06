/* Accounts: email + password sign-in through Supabase, and syncing of the user's plan and progress
   to their account so it follows them across devices. Only runs on the standalone site (not inside Claude)
   and only once SUPABASE_URL and SUPABASE_KEY below are filled in. The key is the public "anon" key:
   it is safe in the browser because the database only lets each user read and write their own row. */
(function(){
  const SUPABASE_URL = "";
  const SUPABASE_KEY = "";

  if (!SUPABASE_URL || !SUPABASE_KEY) return;
  if (!document.documentElement.classList.contains("standalone")) return;

  const SYNC = ["sha-profile","sha-plan","sha-progress","sha-assess","sha-steps","sha-joined","sha-log"];
  const raw = { get: k => localStorage.getItem(k), set: (k, v) => localStorage.setItem(k, v), del: k => localStorage.removeItem(k) };
  let sb = null, user = null, pushTimer = null;

  /* ---------- UI ---------- */
  const css = document.createElement("style");
  css.textContent = `
.acct{display:inline-flex;align-items:center;gap:8px}
.avatar{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-weight:700;background:var(--pill);color:var(--pill-ink);border:0;cursor:pointer;font:inherit;font-weight:700}
.amenu{position:absolute;right:0;top:44px;min-width:230px;padding:12px;z-index:60;display:grid;gap:8px;background:#1d1714;border:1px solid var(--stroke);border-radius:14px;box-shadow:0 18px 50px rgba(0,0,0,.45)}
.amenu small{color:var(--muted);word-break:break-all}
.authbg{position:fixed;inset:0;z-index:80;background:rgba(8,6,5,.66);backdrop-filter:blur(6px);display:grid;place-items:center;padding:16px}
.authbox{width:min(420px,100%);padding:26px;border-radius:var(--r);background:#1d1714;border:1px solid var(--stroke);box-shadow:0 30px 80px rgba(0,0,0,.5);display:grid;gap:14px;position:relative}
.authbox h2{font-family:var(--display);font-size:24px;color:var(--ink);margin:0}
.authbox p{margin:0;color:var(--muted);font-size:14px}
.authbox label{display:grid;gap:6px;font-size:13px;color:var(--muted)}
.authbox input{font:inherit;font-size:15px;color:var(--ink);background:var(--glass);border:1px solid var(--stroke);border-radius:12px;padding:11px 13px}
.authbox input:focus{outline:2px solid var(--peach);outline-offset:1px}
.authbox .pill{justify-content:center}
.authtabs{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;border-radius:999px;background:var(--glass);border:1px solid var(--stroke)}
.authtabs button{font:inherit;font-weight:600;font-size:14px;border:0;border-radius:999px;padding:8px;cursor:pointer;background:none;color:var(--muted)}
.authtabs button.on{background:var(--pill);color:var(--pill-ink)}
.authmsg{font-size:13.5px;padding:10px 12px;border-radius:12px}
.authmsg.err{background:rgba(238,122,156,.12);color:var(--rose)}
.authmsg.ok{background:rgba(107,216,168,.12);color:var(--green)}
.linkbtn{background:none;border:0;padding:0;font:inherit;font-size:13px;color:var(--peach);cursor:pointer;justify-self:start}
.authx{position:absolute;top:12px;right:12px;width:32px;height:32px;border-radius:50%;border:1px solid var(--stroke);background:var(--glass);color:var(--ink);cursor:pointer;font-size:18px;line-height:1}
.acctnote{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}`;
  document.head.appendChild(css);

  const slot = document.createElement("div");
  slot.className = "acct"; slot.style.position = "relative";
  document.getElementById("fitPill").after(slot);

  const esc2 = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const nameOf = u => (u.user_metadata && u.user_metadata.name) || u.email.split("@")[0];

  function drawSlot(){
    if (!user){ slot.innerHTML = `<button class="pill glass" type="button" data-auth="open">Sign in</button>`; return; }
    slot.innerHTML = `<button class="avatar" type="button" data-auth="menu" aria-haspopup="true" aria-expanded="false" title="Your account">${esc2(nameOf(user)[0].toUpperCase())}</button>`;
  }
  function toggleMenu(btn){
    const open = slot.querySelector(".amenu");
    if (open){ open.remove(); btn.setAttribute("aria-expanded","false"); return; }
    const m = document.createElement("div");
    m.className = "amenu";
    m.innerHTML = `<div><b style="color:var(--ink)">${esc2(nameOf(user))}</b><br><small>${esc2(user.email)}</small></div>
      <a class="pill glass" href="#progress">My dashboard</a>
      <button class="pill glass" type="button" data-auth="signout">Sign out</button>`;
    slot.appendChild(m); btn.setAttribute("aria-expanded","true");
  }

  let modal = null, mode = "signup";
  function openModal(m = "signup", msg){
    mode = m; closeModal();
    modal = document.createElement("div");
    modal.className = "authbg";
    modal.innerHTML = `<form class="authbox" novalidate role="dialog" aria-modal="true" aria-labelledby="authTitle">${formHTML(msg)}</form>`;
    document.body.appendChild(modal);
    modal.addEventListener("mousedown", e => { if (e.target === modal) closeModal(); });
    modal.querySelector("form").addEventListener("submit", onSubmit);
    const f = modal.querySelector("input"); f && f.focus();
  }
  function closeModal(){ if (modal){ modal.remove(); modal = null; } }
  function formHTML(msg){
    const m = msg ? `<div class="authmsg ${msg[0]}" role="status">${esc2(msg[1])}</div>` : "";
    const tabs = `<div class="authtabs"><button type="button" data-auth="tab-signup" class="${mode==="signup"?"on":""}">Create account</button><button type="button" data-auth="tab-signin" class="${mode==="signin"?"on":""}">Sign in</button></div>`;
    const x = `<button class="authx" type="button" data-auth="close" aria-label="Close">×</button>`;
    if (mode === "reset") return `${x}<h2 id="authTitle">Reset your password</h2><p>We'll email you a link to set a new one.</p>${m}
      <label>Email<input name="email" type="email" autocomplete="email" required></label>
      <button class="pill warm" type="submit">Send reset link</button><button class="linkbtn" type="button" data-auth="tab-signin">Back to sign in</button>`;
    if (mode === "newpass") return `${x}<h2 id="authTitle">Set a new password</h2>${m}
      <label>New password (at least 8 characters)<input name="password" type="password" autocomplete="new-password" minlength="8" required></label>
      <button class="pill warm" type="submit">Save password</button>`;
    if (mode === "signup") return `${x}<h2 id="authTitle">Save your progress</h2><p>Create a free account to keep your plan, steps and dashboard on every device.</p>${tabs}${m}
      <label>Your name<input name="name" type="text" autocomplete="name" required></label>
      <label>Email<input name="email" type="email" autocomplete="email" required></label>
      <label>Password (at least 8 characters)<input name="password" type="password" autocomplete="new-password" minlength="8" required></label>
      <button class="pill warm" type="submit">Create account</button>`;
    return `${x}<h2 id="authTitle">Welcome back</h2><p>Sign in to pick up where you left off.</p>${tabs}${m}
      <label>Email<input name="email" type="email" autocomplete="email" required></label>
      <label>Password<input name="password" type="password" autocomplete="current-password" required></label>
      <button class="pill warm" type="submit">Sign in</button><button class="linkbtn" type="button" data-auth="tab-reset">Forgot password?</button>`;
  }
  const say = (kind, text) => { const f = modal && modal.querySelector("form"); if (!f) return;
    const vals = Object.fromEntries(new FormData(f)); f.innerHTML = formHTML([kind, text]);
    Object.entries(vals).forEach(([k, v]) => { const i = f.querySelector(`[name="${k}"]`); if (i && k !== "password") i.value = v; }); };

  async function onSubmit(e){
    e.preventDefault();
    const f = e.target, v = Object.fromEntries(new FormData(f)), btn = f.querySelector("[type=submit]");
    const email = (v.email || "").trim(), pw = v.password || "";
    if (mode !== "newpass" && !/^\S+@\S+\.\S+$/.test(email)) return say("err", "Please enter a valid email address.");
    if ((mode === "signup" || mode === "newpass") && pw.length < 8) return say("err", "Your password needs at least 8 characters.");
    if (mode === "signup" && !(v.name || "").trim()) return say("err", "Please enter your name.");
    if (mode === "signin" && !pw) return say("err", "Please enter your password.");
    btn.disabled = true; btn.textContent = "Please wait…";
    try {
      if (mode === "signup"){
        const { data, error } = await sb.auth.signUp({ email, password: pw, options: { data: { name: v.name.trim() }, emailRedirectTo: location.origin + location.pathname } });
        if (error) throw error;
        if (data.user && data.user.identities && !data.user.identities.length) return say("err", "An account with this email already exists. Try signing in.");
        if (!data.session){ mode = "signin"; return say("ok", `Almost done. We sent a confirmation link to ${email}. Open it, then sign in here.`); }
      } else if (mode === "signin"){
        const { error } = await sb.auth.signInWithPassword({ email, password: pw });
        if (error) throw error;
      } else if (mode === "reset"){
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
        if (error) throw error;
        return say("ok", `If ${email} has an account, a reset link is on its way.`);
      } else if (mode === "newpass"){
        const { error } = await sb.auth.updateUser({ password: pw });
        if (error) throw error;
        closeModal(); toast("Password updated. You're signed in."); return;
      }
    } catch(err){
      const t = String(err.message || err);
      say("err", /invalid login/i.test(t) ? "That email and password don't match." :
                 /not confirmed/i.test(t) ? "Please confirm your email first: open the link we sent you." :
                 /rate limit|too many/i.test(t) ? "Too many tries. Please wait a few minutes and try again." :
                 /fetch|network/i.test(t) ? "Can't reach the server. Check your internet connection." : t);
    }
  }

  function toast(t){
    const d = document.createElement("div");
    d.className = "glass"; d.setAttribute("role","status");
    d.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);padding:12px 18px;border-radius:14px;z-index:90;color:var(--ink);background:#1d1714;font-size:14px";
    d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 4000);
  }

  document.addEventListener("click", e => {
    const b = e.target.closest("[data-auth]");
    if (!b){ const m = slot.querySelector(".amenu"); if (m && !slot.contains(e.target)) m.remove(); return; }
    const a = b.dataset.auth;
    if (a === "open") openModal("signup");
    else if (a === "signin") openModal("signin");
    else if (a === "close") closeModal();
    else if (a.startsWith("tab-")){ mode = a.slice(4); say(); modal.querySelector("input").focus(); }
    else if (a === "menu") toggleMenu(b);
    else if (a === "signout") signOut();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

  /* ---------- Sync ---------- */
  const readLocal = () => Object.fromEntries(SYNC.map(k => [k, (() => { try { return JSON.parse(raw.get(k)); } catch(e){ return null; } })()]));
  const writeLocal = d => SYNC.forEach(k => d[k] == null ? raw.del(k) : raw.set(k, JSON.stringify(d[k])));
  const hasLocal = d => (d["sha-plan"] || []).length || Object.keys(d["sha-progress"] || {}).length || d["sha-profile"] || Object.keys(d["sha-assess"] || {}).length;

  function merge(a, b){                       // a = account, b = this device; union, nothing lost
    const out = Object.assign({}, a);
    out["sha-plan"] = [...new Set([...(a["sha-plan"] || []), ...(b["sha-plan"] || [])])];
    const pr = Object.assign({}, a["sha-progress"] || {});
    Object.entries(b["sha-progress"] || {}).forEach(([id, arr]) => pr[id] = [...new Set([...(pr[id] || []), ...arr])].sort((x, y) => x - y));
    out["sha-progress"] = pr;
    const st = Object.assign({}, a["sha-steps"] || {});
    Object.entries(b["sha-steps"] || {}).forEach(([id, arr]) => st[id] = [...new Set([...(st[id] || []), ...arr])]);
    out["sha-steps"] = st;
    const as = Object.assign({}, a["sha-assess"] || {});
    Object.entries(b["sha-assess"] || {}).forEach(([id, r]) => { if (!as[id] || (r.at || 0) > (as[id].at || 0)) as[id] = r; });
    out["sha-assess"] = as;
    out["sha-profile"] = a["sha-profile"] || b["sha-profile"] || null;
    const j = [a["sha-joined"], b["sha-joined"]].filter(Boolean);
    out["sha-joined"] = j.length ? Math.min(...j) : Date.now();
    const seen = new Set(), log = [];
    [...(a["sha-log"] || []), ...(b["sha-log"] || [])].sort((x, y) => x.t - y.t).forEach(e => {
      const k = [e.t, e.type, e.id, e.i].join("|"); if (seen.has(k)) return; seen.add(k); log.push(e); });
    out["sha-log"] = log.slice(-2000);
    return out;
  }

  async function pull(){
    const { data, error } = await sb.from("user_state").select("data, updated_at").eq("user_id", user.id).maybeSingle();
    if (error) throw error;
    return data;
  }
  async function push(){
    clearTimeout(pushTimer); pushTimer = null;
    if (!user) return;
    const { data, error } = await sb.from("user_state").upsert({ user_id: user.id, data: readLocal(), updated_at: new Date().toISOString() }).select("updated_at").single();
    if (error){ console.warn("Sync failed", error.message); return; }
    raw.set("sha-synced", data.updated_at); raw.del("sha-dirty");
  }

  /* Bring this device and the account together. Returns true if the page needs a reload. */
  async function reconcile(isNewSignIn){
    const owner = raw.get("sha-owner"), local = readLocal(), row = await pull();
    const cloud = row ? row.data : null;
    let next = null;
    if (owner && owner !== user.id){            // another account's data on this device: start from this account
      next = cloud || { "sha-joined": Date.now(), "sha-log": [] };
    } else if (!cloud){                         // first sign-in ever: the account starts with this device's data
      next = local; if (!next["sha-joined"]) next["sha-joined"] = Date.now();
    } else if (!owner || raw.get("sha-dirty")){ // anonymous progress, or offline edits: combine both
      next = merge(cloud, local);
    } else if (row.updated_at !== raw.get("sha-synced")){
      next = cloud;                             // changed on another device
    }
    raw.set("sha-owner", user.id);
    if (isNewSignIn && !owner){
      next = next || local;
      next["sha-log"] = (next["sha-log"] || []).concat({ t: Date.now(), type: new Date(user.created_at) > Date.now() - 6e5 ? "signup" : "signin" });
    }
    if (!next){ if (!row) await push(); return false; }
    writeLocal(next); await push();
    return JSON.stringify(next) !== JSON.stringify(local);
  }

  async function signOut(){
    if (pushTimer || raw.get("sha-dirty")) await push();
    await sb.auth.signOut();
    SYNC.concat(["sha-owner","sha-synced","sha-dirty"]).forEach(raw.del);   // next person on this device starts fresh
    location.hash = "#home"; location.reload();
  }

  /* Push every change to the account a moment after it happens */
  const baseSave = window.save;
  window.save = function(k, v){
    baseSave(k, v);
    if (!SYNC.includes(k)) return;
    raw.set("sha-dirty", "1");
    if (user){ clearTimeout(pushTimer); pushTimer = setTimeout(push, 1500); }
  };
  addEventListener("pagehide", () => { if (pushTimer) push(); });

  /* ---------- Start ---------- */
  window.SHA_ACCOUNT = { get user(){ return user; }, open: openModal };
  drawSlot();
  const s = document.createElement("script");
  s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js";
  s.onerror = () => { slot.innerHTML = ""; };
  s.onload = async () => {
    sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { flowType: "pkce", detectSessionInUrl: true, persistSession: true } });
    const q = new URLSearchParams(location.search);
    const fromLink = q.has("code") || q.has("error_description");
    let handled = false;
    sb.auth.onAuthStateChange((event, session) => {
      const was = user; user = session ? session.user : null; drawSlot();
      if (event === "PASSWORD_RECOVERY") openModal("newpass");
      if (event === "SIGNED_IN" && !was && !handled){
        handled = true;
        setTimeout(async () => {                 // run outside the auth callback, as Supabase advises
          closeModal();
          try { if (await reconcile(true)){ location.reload(); return; } } catch(err){ console.warn(err); }
          if (window.render) render();
        }, 0);
      }
      if (event === "SIGNED_OUT") drawSlot();
    });
    const { data: { session } } = await sb.auth.getSession();
    if (fromLink){
      if (q.has("error_description")) setTimeout(() => openModal("signin", ["err", "That link has expired or was already used. Sign in, or ask for a new link."]), 0);
      else if (!session) setTimeout(() => openModal("signin", ["ok", "Your email is confirmed. Sign in to continue."]), 0);
      history.replaceState(null, "", location.pathname + location.hash);
    }
    if (session && !handled){
      handled = true; user = session.user; drawSlot();
      try { if (await reconcile(false)) location.reload(); } catch(err){ console.warn(err); }
      if (window.render) render();
    }
  };
  document.head.appendChild(s);
})();
