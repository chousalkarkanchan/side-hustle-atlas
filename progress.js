/* My dashboard: records when the user joined and what they do after that, then shows progress by day.
   Everything is stored on this device (localStorage keys sha-joined and sha-log). */
(function(){
  const DAY = 864e5, MAX_LOG = 2000;
  const sod = t => { const d = new Date(t); d.setHours(0,0,0,0); return d.getTime(); };
  const fmt = t => new Date(t).toLocaleDateString("en-IN", {day:"numeric", month:"short", year:"numeric"});
  const short = t => new Date(t).toLocaleDateString("en-IN", {day:"numeric", month:"short"});

  let log = load("sha-log", []);
  let joined = load("sha-joined", null);
  const keep = () => { if (log.length > MAX_LOG) log = log.slice(-MAX_LOG); save("sha-log", log); };
  const add = (type, data = {}) => { log.push(Object.assign({t: Date.now(), type}, data)); keep(); };
  const dayNo = t => Math.floor((sod(t) - sod(joined)) / DAY) + 1;
  const loggedToday = (type, key) => log.some(e => e.type === type && (!key || e.id === key) && sod(e.t) === sod(Date.now()));

  /* First visit counts as joining. Older users who already have a plan get their join date set now. */
  if (!joined){ joined = Date.now(); save("sha-joined", joined); add("join"); }
  const visit = () => { if (!loggedToday("visit")) add("visit"); };
  visit();

  /* Watch saves so plan, step, quiz and assessment changes are logged wherever they happen */
  const baseSave = window.save;
  window.save = function(k, v){
    const before = load(k, null);
    baseSave(k, v);
    try {
      if (k === "sha-plan"){
        const b = new Set(before || []), a = new Set(v || []);
        a.forEach(id => { if (!b.has(id)) add("plan_add", {id}); });
        b.forEach(id => { if (!a.has(id)) add("plan_remove", {id}); });
      } else if (k === "sha-progress"){
        const b = before || {};
        Object.keys(v || {}).forEach(id => {
          const was = new Set(b[id] || []), now = new Set(v[id] || []);
          now.forEach(i => { if (!was.has(i)) add("step_done", {id, i}); });
          was.forEach(i => { if (!now.has(i)) add("step_undo", {id, i}); });
        });
      } else if (k === "sha-profile" && v){
        add("quiz");
      } else if (k === "sha-assess"){
        const b = before || {};
        Object.keys(v || {}).forEach(id => { if (!b[id] || b[id].at !== v[id].at) add("assess", {id, score: v[id].score, total: v[id].total}); });
      }
    } catch(e){}
  };

  /* Pages opened and lessons watched */
  const onRoute = () => {
    visit();
    const r = location.hash.slice(1);
    if (r.startsWith("hustle-") && !loggedToday("view", r.slice(7))) add("view", {id: r.slice(7)});
    if (r.startsWith("jobs-") && !loggedToday("jobs", r.slice(5))) add("jobs", {id: r.slice(5)});
  };
  addEventListener("hashchange", onRoute); onRoute();
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href*='youtube.com']"); if (!a) return;
    const r = location.hash.slice(1), id = r.startsWith("hustle-") ? r.slice(7) : null;
    add("video", {id});
  }, true);

  /* ---------- Dashboard ---------- */
  const nameOf = id => { const h = byId(id); return h ? h.name : "a side hustle"; };
  const stepOf = (id, i) => { const h = byId(id); return h && MILESTONES[h.cat] ? MILESTONES[h.cat][i] : "a step"; };
  const TEXT = {
    join: () => "Joined Side Hustle Atlas",
    signup: () => "Created your account",
    signin: () => "Signed in on this device",
    quiz: () => "Finished the Find my fit quiz",
    plan_add: e => `Added <b>${esc(nameOf(e.id))}</b> to the plan`,
    plan_remove: e => `Removed ${esc(nameOf(e.id))} from the plan`,
    step_done: e => `Completed “${esc(stepOf(e.id, e.i))}” in <b>${esc(nameOf(e.id))}</b>`,
    step_undo: e => `Unticked “${esc(stepOf(e.id, e.i))}” in ${esc(nameOf(e.id))}`,
    assess: e => `Scored <b>${e.score}/${e.total}</b> on the ${esc(nameOf(e.id))} assessment`,
    jobs: e => `Looked at openings for ${esc(nameOf(e.id))}`,
    video: e => e.id ? `Watched a lesson for ${esc(nameOf(e.id))}` : "Watched a lesson",
    view: e => `Explored ${esc(nameOf(e.id))}`
  };
  const KEY = new Set(["join","signup","quiz","plan_add","step_done","assess"]);   // shown in the timeline

  function streak(activeDays){
    let n = 0, d = sod(Date.now());
    if (!activeDays.has(d)) d -= DAY;          // today not active yet: count up to yesterday
    while (activeDays.has(d)){ n++; d -= DAY; }
    return n;
  }

  function acctNote(){
    const A = window.SHA_ACCOUNT;
    if (A && A.user) return `<p class="muted" style="font-size:12.5px">Saved to your account (${esc(A.user.email)}), so it's the same on every device you sign in on.</p>`;
    if (A) return `<div class="glass panel acctnote"><div><h3 style="font-size:16px;color:var(--ink)">Keep this progress safe</h3><p class="muted" style="margin:4px 0 0">Right now it's saved on this device only. Create a free account to keep it on every device.</p></div><button class="pill warm" type="button" data-auth="open">Create account</button></div>`;
    return `<p class="muted" style="font-size:12.5px">Saved on this device only. Clearing your browser data resets this dashboard.</p>`;
  }

  window.viewProgress = function(){
    const today = sod(Date.now()), dnum = dayNo(Date.now());
    const acts = log.filter(e => !["visit","join","signup","signin"].includes(e.type));
    const activeDays = new Set(log.filter(e => e.type !== "join").map(e => sod(e.t)));
    const steps = Object.values(S.progress).reduce((n, a) => n + a.length, 0);
    const best = load("sha-assess", {}), bestArr = Object.values(best);
    const bestTxt = bestArr.length ? Math.max(...bestArr.map(b => Math.round(b.score / b.total * 100))) + "%" : "—";

    /* last 30 days of actions */
    const days = [...Array(30)].map((_, i) => today - (29 - i) * DAY);
    const counts = days.map(d => acts.filter(e => sod(e.t) === d).length);
    const max = Math.max(4, ...counts);
    const bars = days.map((d, i) => {
      const before = d < sod(joined), c = counts[i];
      return `<div class="dbar${d === today ? " now" : ""}${before ? " pre" : ""}" title="${short(d)}: ${c} action${c === 1 ? "" : "s"}">
        <i style="height:${c ? Math.max(6, c / max * 100) : 0}%"></i><span>${i % 5 === 4 || d === today ? short(d) : ""}</span></div>`;
    }).join("");

    /* each hustle in the plan */
    const rows = S.plan.map(byId).filter(Boolean).map(h => {
      const ms = MILESTONES[h.cat], done = S.progress[h.id] || [], pct = Math.round(done.length / ms.length * 100);
      const mine = log.filter(e => e.id === h.id);
      const added = mine.find(e => e.type === "plan_add"), first = mine.find(e => e.type === "step_done");
      const last = mine.length ? mine[mine.length - 1].t : null;
      const idle = last ? Math.floor((today - sod(last)) / DAY) : null;
      const status = pct === 100 ? ["Done","ok"] : !done.length ? ["Not started","mid"] : idle !== null && idle >= 7 ? ["Stalled","warn"] : ["Moving","ok"];
      const next = ms.find((m, i) => !done.includes(i));
      return `<div class="glass drow">
        <div class="dname"><a href="#hustle-${h.id}">${esc(h.name)}</a><span class="dchip ${status[1]}">${status[0]}</span></div>
        <div class="pbar"><i style="width:${pct}%"></i></div>
        <div class="dmeta">
          <span><b>${done.length}/${ms.length}</b> steps · ${pct}%</span>
          <span>Added: <b>${added ? "Day " + dayNo(added.t) : "before tracking"}</b></span>
          <span>First step: <b>${first ? "Day " + dayNo(first.t) + (added ? ` (${Math.max(0, dayNo(first.t) - dayNo(added.t))} days after adding)` : "") : "not yet"}</b></span>
          <span>Last active: <b>${idle === null ? "—" : idle === 0 ? "today" : idle + (idle === 1 ? " day ago" : " days ago")}</b></span>
        </div>
        ${next ? `<div class="next">Next: <b style="color:var(--ink)">${esc(next)}</b></div>` : ""}
      </div>`;
    }).join("");

    const tl = log.filter(e => KEY.has(e.type)).slice(-30).reverse().map(e =>
      `<li><span class="dday">Day ${dayNo(e.t)}</span><div>${TEXT[e.type](e)}<small>${short(e.t)}</small></div></li>`).join("");

    return `<div class="dash">
      <div class="glass panel dhero">
        <div><span class="eyebrow">Your journey</span><h2>Day ${dnum}</h2><p class="muted">Joined on ${fmt(joined)}. Everything below is counted from that day.</p></div>
        <a class="pill warm" href="#plan">Open my plan →</a>
      </div>
      <div class="kpis4">${[["Days active", activeDays.size + " of " + dnum],["Current streak", streak(activeDays) + (streak(activeDays) === 1 ? " day" : " days")],["Steps completed", steps],["Best assessment", bestTxt]]
        .map(([a, b]) => `<div class="kpi4"><span>${a}</span><b>${b}</b></div>`).join("")}</div>
      <div class="glass panel"><div class="dhead"><h3>Activity, last 30 days</h3><span class="muted">Steps, plan changes, lessons, assessments and openings viewed</span></div>
        <div class="dbars" role="img" aria-label="Actions per day for the last 30 days, ${counts.reduce((a,b)=>a+b,0)} in total">${bars}</div></div>
      <div class="glass panel"><div class="dhead"><h3>Progress by side hustle</h3><span class="muted">From the day you added it</span></div>
        ${rows || `<p class="muted">Nothing in your plan yet. <a href="#explore" style="color:var(--peach)">Pick a side hustle</a> and add it to start tracking.</p>`}</div>
      <div class="glass panel"><div class="dhead"><h3>Timeline</h3><span class="muted">Key moments, newest first</span></div>
        <ul class="dtl">${tl}</ul></div>
      ${acctNote()}
    </div>`;
  };

  const css = document.createElement("style");
  css.textContent = `
.dash{display:grid;gap:16px}
.dhero{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
.dhero h2{font-family:var(--display);font-size:clamp(34px,5vw,52px);line-height:1.05;margin:4px 0 6px;color:var(--ink)}
.dhead{display:flex;align-items:baseline;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:14px}
.dhead h3{font-size:16px;color:var(--ink)}
.dbars{display:grid;grid-template-columns:repeat(30,1fr);gap:4px;height:150px;align-items:end}
.dbar{height:100%;display:flex;flex-direction:column;justify-content:flex-end;position:relative}
.dbar i{display:block;border-radius:4px 4px 0 0;background:var(--amber);opacity:.75;transition:height .6s}
.dbar.now i{opacity:1;background:var(--peach)}
.dbar.pre{opacity:.25}
.dbar span{position:absolute;bottom:-20px;left:50%;transform:translateX(-50%);font-size:10.5px;color:var(--faint);white-space:nowrap}
.dbars{margin-bottom:22px;border-bottom:1px solid var(--stroke)}
.drow{position:relative;cursor:pointer;transition:border-color .2s;padding:14px 16px;display:grid;gap:10px;margin-bottom:10px;background:var(--glass-2)}
.drow:last-child{margin-bottom:0}
.dname{display:flex;align-items:center;gap:10px;justify-content:space-between}
.dname a{color:var(--ink);font-weight:600;text-decoration:none}
.drow:hover{border-color:rgba(255,255,255,.26)}
.dname a:hover{text-decoration:underline}
.dchip{font-size:12px;padding:3px 10px;border-radius:999px;border:1px solid var(--stroke)}
.dchip.ok{color:var(--green)} .dchip.mid{color:var(--muted)} .dchip.warn{color:var(--warn);background:var(--warn-soft)}
.dmeta{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:13px;color:var(--muted)}
.dmeta b{color:var(--ink);font-weight:600}
.dtl{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.dtl li{display:flex;gap:14px;align-items:flex-start}
.dtl div{color:var(--muted);font-size:14px}
.dtl b{color:var(--ink);font-weight:600}
.dtl small{display:block;color:var(--faint);font-size:12px;margin-top:2px}
.dday{flex:none;min-width:62px;text-align:center;font-size:12.5px;font-weight:600;color:var(--pill-ink);background:var(--pill);border-radius:999px;padding:3px 8px}
@media (max-width:600px){.dbars{gap:2px;height:120px}.dbar span{display:none}}`;
  document.head.appendChild(css);

  if (location.hash === "#progress") render();
})();
