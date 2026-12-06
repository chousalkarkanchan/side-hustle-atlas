/* Live trends in the browser: fetches /api/trends (rebuilt every few hours on Vercel), re-tags every
   side hustle from it, and adds a "Right now" chapter to Top skills in the market with
   Today / This week / This month views. Falls back to computing in the browser if the API isn't there,
   and to the built-in tags if neither works. */
(function(){
  const KEY = "sha-trends", HOUR = 36e5;
  let data = null;
  S.twin = S.twin || "week";

  /* ---------- Apply to side hustles ---------- */
  H.forEach(h => { if (h.trend0 === undefined) h.trend0 = h.trend; });
  function apply(d){
    data = d; window.TRENDS_LIVE = d;
    const bySkill = {};
    d.skills.forEach(s => s.hustles.forEach(id => (bySkill[id] = bySkill[id] || []).push(s)));
    H.forEach(h => {
      const ss = (bySkill[h.id] || []).filter(s => s.week.chg != null);
      if (!ss.length){ h.pulse = null; h.trend = h.trend0; return; }
      const s = ss.sort((a, b) => b.week.chg - a.week.chg)[0];
      h.pulse = {tag: s.week.tag, chg: s.week.chg, month: s.month.tag, skill: s.name};
      const up = t => t === "Hot" || t === "Rising", w = s.week.tag, m = s.month.tag;
      /* "Crowded" is about competition, so only a Hot skill lifts it; otherwise rising interest makes it Growing,
         and it only drops when interest is falling this week and not rising over the month */
      if (h.trend0 === "Crowded") h.trend = w === "Hot" ? "Growing" : "Crowded";
      else if (up(w) || (w === "Steady" && up(m))) h.trend = "Growing";
      else if (w === "Cooling" && !up(m)) h.trend = "Steady";
      else h.trend = h.trend0;
    });
  }

  /* ---------- Tags on cards and hustle pages ---------- */
  window.trendTag = function(h, detail){
    const L = h.pulse;
    if (L && L.tag === "Hot") return `<span class="tag Hot" title="${esc(L.skill)}: ${L.chg > 0 ? "+" : ""}${L.chg}% interest this week">🔥 Hot${detail ? " this week" : ""}</span>`;
    const base = `<span class="tag ${h.trend}">${h.trend}</span>`;
    if (!detail || !L) return base;
    const note = L.tag === "Rising" ? `↑ Rising this week` : L.tag === "Cooling" ? `↓ Cooling this week` : `Steady this week`;
    return base + `<span class="tag ${L.tag === "Cooling" ? "Crowded" : L.tag === "Rising" ? "Growing" : "Steady"}" title="${esc(L.skill)}: ${L.chg > 0 ? "+" : ""}${L.chg}% interest vs last week">${note}</span>`;
  };

  /* ---------- "Right now" chapter on the market page ---------- */
  const WIN = [["day","Today"],["week","This week"],["month","This month"]];
  const ago = iso => { const h = Math.round((Date.now() - Date.parse(iso)) / HOUR); return h < 1 ? "just now" : h < 24 ? `${h} hour${h > 1 ? "s" : ""} ago` : `${Math.round(h / 24)} days ago`; };
  function spark(v){
    if (!v || v.length < 2) return "";
    const max = Math.max(...v), min = Math.min(...v), w = 90, h = 26;
    const pts = v.map((x, i) => `${(i / (v.length - 1) * w).toFixed(1)},${(h - (max === min ? h / 2 : (x - min) / (max - min) * h)).toFixed(1)}`).join(" ");
    return `<svg class="tspark" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
  }
  function liveHtml(){
    if (!data) return `<span class="eyebrow">Live</span><h2>Trending right now</h2><p class="muted">Live trends are loading. If they don't appear, the tags below use our last review of the market.</p>`;
    const k = S.twin, label = {day:"yesterday vs the same day last week", week:"the last 7 days vs the 7 before", month:"the last 30 days vs the 30 before"}[k];
    const rows = data.skills.filter(s => s[k].chg != null).sort((a, b) => b[k].chg - a[k].chg);
    const flat = data.skills.filter(s => s[k].chg == null);
    const row = (s, i) => {
      const w = s[k], up = w.chg > 0;
      const hs = s.hustles.map(byId).filter(Boolean).slice(0, 3).map(h => `<a class="tag" style="text-decoration:none;color:var(--peach)" href="#hustle-${h.id}">${esc(h.name)} →</a>`).join("");
      return `<li class="trow">
        <span class="trank">${i + 1}</span>
        <div class="tmain"><div class="tname"><b>${esc(s.name)}</b><span class="tag ${w.tag === "Hot" ? "Hot" : w.tag === "Rising" ? "Growing" : w.tag === "Cooling" ? "Crowded" : "Steady"}">${w.tag === "Hot" ? "🔥 " : ""}${w.tag}</span></div>
          <div class="chips">${hs}</div></div>
        <span class="tchg ${up ? "up" : w.chg < 0 ? "down" : ""}">${up ? "▲ +" : w.chg < 0 ? "▼ " : ""}${w.chg}%</span>
        <span class="tsp ${up ? "up" : "down"}">${spark(s.spark)}</span>
      </li>`;
    };
    return `<span class="eyebrow">Live · updated ${ago(data.updated)}</span><h2>Trending right now</h2>
      <p class="muted" style="margin:-4px 0 14px">How much interest each skill is getting: ${label}. Tags across the site follow these numbers and refresh on their own every few hours.</p>
      <div class="twin" role="tablist" aria-label="Time range">${WIN.map(([v, l]) => `<button type="button" role="tab" aria-selected="${v === k}" class="${v === k ? "on" : ""}" data-twin="${v}">${l}</button>`).join("")}</div>
      <ol class="tlist">${rows.map(row).join("")}</ol>
      ${flat.length ? `<p class="muted" style="font-size:12.5px;margin-top:10px">Not enough data ${k === "day" ? "today" : "in this range"} for: ${flat.map(s => esc(s.name)).join(", ")}.</p>` : ""}
      <p class="muted" style="font-size:12.5px;margin-top:10px">Based on Wikipedia readers worldwide and Hacker News posts (tech skills), up to ${esc(data.dataTo)}. Interest is an early signal of demand, not a promise of work or pay.</p>`;
  }
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-twin]"); if (!b) return;
    S.twin = b.dataset.twin;
    const box = document.getElementById("liveTrends"); if (box) box.innerHTML = liveHtml();
  });
  window.liveTrendsHtml = () => `<div id="liveTrends">${liveHtml()}</div>`;

  const css = document.createElement("style");
  css.textContent = `
.twin{display:inline-flex;gap:4px;padding:4px;border-radius:999px;background:var(--glass);border:1px solid var(--stroke);margin-bottom:14px}
.twin button{font:inherit;font-weight:600;font-size:13.5px;border:0;border-radius:999px;padding:7px 14px;cursor:pointer;background:none;color:var(--muted)}
.twin button.on{background:var(--pill);color:var(--pill-ink)}
.tlist{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.trow{display:grid;grid-template-columns:28px minmax(0,1fr) auto auto;align-items:center;gap:12px;padding:12px 14px;border-radius:14px;background:rgba(0,0,0,.2);border:1px solid var(--stroke)}
.trank{font-family:var(--display);font-weight:700;color:var(--faint);text-align:center}
.tname{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px}
.tname b{color:var(--ink)}
.tmain .chips{gap:6px}
.tchg{font-weight:700;font-variant-numeric:tabular-nums;color:var(--muted);white-space:nowrap}
.tchg.up{color:var(--green)} .tchg.down{color:var(--rose)}
.tsp.up{color:var(--green)} .tsp.down{color:var(--rose)}
.tspark{display:block;opacity:.85}
@media (max-width:640px){.trow{grid-template-columns:24px minmax(0,1fr) auto}.tsp{display:none}}`;
  document.head.appendChild(css);

  /* ---------- Load ---------- */
  const rerender = () => { if (window.render) render(); };
  let cached = null;
  try { cached = JSON.parse(localStorage.getItem(KEY)); } catch(e){}
  if (cached && cached.skills){ apply(cached); }
  const fresh = cached && Date.now() - Date.parse(cached.updated) < 3 * HOUR;

  async function viaBrowser(){
    if (!window.TrendsCore) return null;
    const fj = async u => { const r = await fetch(u); if (!r.ok) throw 0; return r.json(); };
    const d = await TrendsCore.compute(fj);
    return d.skills.length ? d : null;
  }
  async function refresh(){
    let d = null;
    if (/^https?:$/.test(location.protocol)){
      try { const r = await fetch("/api/trends"); if (r.ok) d = await r.json(); } catch(e){}
    }
    if (!d || !d.skills){ try { d = await viaBrowser(); } catch(e){ d = null; } }
    if (!d || !d.skills) return;
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch(e){}
    apply(d); rerender();
  }
  if (cached) rerender();
  if (!fresh) refresh();
  setInterval(() => { if (!data || Date.now() - Date.parse(data.updated) > 3 * HOUR) refresh(); }, 30 * 60 * 1000);
})();
