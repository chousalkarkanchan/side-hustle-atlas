/* Presentation layer, loaded last.
   Replaces the page layouts with journeys you scroll through: every step stacked vertically, a pinned rocket rail that
   follows the reader, a roadmap whose line fills as steps are ticked, a scroll-progress bar, and motion (all off under reduced motion).
   Data (data.js, catalogue.js), the chat assistant and the AI mentors are unchanged and reused here. */
(function(){
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  S.j = {}; S.jprev = {}; S.dir = 0; S.steps = load("sha-steps", {}); S.rmprev = {};
  const ROCKET = `<svg viewBox="0 0 48 24" aria-hidden="true"><path class="flame" d="M1 12 L12 7.5 L9.5 12 L12 16.5 Z" fill="#F2A65A"/><path d="M12 7h17c6 0 11 2.4 15 5-4 2.6-9 5-15 5H12z" fill="#F7E3D0"/><circle cx="30" cy="12" r="2.7" fill="#6CA8F0"/><path d="M16 7l-3.5-5h6l4.5 5zM16 17l-3.5 5h6l4.5-5z" fill="#E46A92"/></svg>`;
  const pctOf = (i, n) => n > 1 ? (i / (n - 1) * 100) : 0;
  const clamp = (v, n) => Math.max(0, Math.min(n - 1, v | 0));

  /* ---------- Photos (Unsplash, free under the Unsplash License; copies stored in img/) ---------- */
  const PHOTOS = {
    hero:{by:"Vitaly Gariev", id:"w7LtjYoS6Kk", alt:"Someone typing on a laptop at a wooden desk with a notebook and coffee"},
    services:{by:"Vitaly Gariev", id:"M9gGJqvAMGE", alt:"A man smiling while working on a laptop"},
    ai:{by:"Mohamed Nohassi", id:"-0xMiYQmk8g", alt:"A white robot with blue eyes beside a laptop"},
    agents:{by:"Gabriele Malaspina", id:"CjWsslYVnPI", alt:"A white humanoid robot against a black background"},
    genai:{by:"BoliviaInteligente", id:"GuNaO9kjSDY", alt:"Colourful flowing abstract shape on a dark background"},
    products:{by:"Kelly Sikkema", id:"Dx1b5ucschA", alt:"A person drawing on a tablet at a desk"},
    content:{by:"CHUTTERSNAP", id:"5NHG7XLmWoE", alt:"A person recording a video on a smartphone"},
    ecom:{by:"Claudio Schwarz", id:"a85IYeAXgxU", alt:"A stack of brown cardboard boxes"},
    teach:{by:"Vitaly Gariev", id:"MWdcDtDTq9E", alt:"A teacher instructing students in a classroom"},
    local:{by:"Zoshua Colah", id:"H5pw3LutKSc", alt:"Pakoras frying in a large wok at a street stall in Navi Mumbai"},
    micro:{by:"Joshua Hoehne", id:"RrPJ7LXGdjo", alt:"A close-up of hands holding a phone"},
    hybrid:{by:"Walls.io", id:"c48LB56I_qQ", alt:"A planner notebook next to a keyboard"},
    market:{by:"Yashowardhan Singh", id:"cGot2jFpKIM", alt:"A computer screen showing charts and data"},
    fit:{by:"Jakub Żerdzicki", id:"TB7aNN4blTQ", alt:"A hand ticking off a checklist in a notebook"},
    journey:{by:"Joris Beugels", id:"F27SYkqYzLA", alt:"A winding road through rocky mountains"},
    reality:{by:"Carolina Bonito", id:"iGAskcHIfVU", alt:"A pen beside a notebook and a cup of coffee"}
  };
  const UTM = "utm_source=side_hustle_atlas&utm_medium=referral";
  const credit = k => { const p = PHOTOS[k]; return `Photo: <a href="https://unsplash.com/photos/${p.id}?${UTM}" target="_blank" rel="noopener">${esc(p.by)}</a> on <a href="https://unsplash.com/?${UTM}" target="_blank" rel="noopener">Unsplash</a>`; };
  function photo(k, cls = "banner"){
    const p = PHOTOS[k]; if (!p) return "";
    return `<figure class="ph ${cls}"><img src="img/${k}.jpg" alt="${esc(p.alt)}" loading="lazy" decoding="async"><figcaption>${credit(k)}</figcaption></figure>`;
  }
  /* Hustle-specific photo, falling back to its category photo */
  function hphoto(h){
    const p = (window.HPHOTOS || {})[h.id]; if (!p) return photo(h.cat);
    const utm = "?utm_source=side_hustle_atlas&utm_medium=referral";
    return `<figure class="ph banner"><img src="img/h/${h.id}.jpg" alt="${esc(p.alt)}" loading="lazy" decoding="async"><figcaption>Photo: <a href="https://unsplash.com/@${p.u}${utm}" target="_blank" rel="noopener">${esc(p.by)}</a> on <a href="https://unsplash.com/${utm}" target="_blank" rel="noopener">Unsplash</a></figcaption></figure>`;
  }
  const bgImg = k => PHOTOS[k] ? `<img class="bgimg" src="img/${k}.jpg" alt="" loading="lazy" decoding="async">` : "";

  /* ---------- Components ---------- */
  function rocket(labels, cur, key, opts = {}){
    const n = labels.length, prev = S.jprev[key] ?? cur;
    S.jprev[key] = cur;
    const from = pctOf(prev, n), to = pctOf(cur, n);
    return `<div class="rocket" style="--p:${from}%" data-to="${to}%" role="list" aria-label="Progress: step ${cur+1} of ${n}">
      <div class="rail"><i class="fill"></i></div>
      ${labels.map((l,i) => `<button type="button" role="listitem" class="stn ${i<cur?"done":""} ${i===cur?"on":""}" style="left:${pctOf(i,n)}%"
        data-jgo="${key}" data-to="${i}" ${opts.lockAhead && i>cur ? "disabled" : ""} ${i===cur?'aria-current="step"':""} aria-label="Step ${i+1}: ${esc(l)}"><span class="dot"></span><span class="lbl">${esc(l)}</span></button>`).join("")}
      <span class="ship">${ROCKET}</span>
    </div>`;
  }
  /* A journey is one vertical scroll: every step is on the page, in order, and a pinned rocket rail
     follows the reader (scroll spy). Clicking a station scrolls to that step; there are no Next buttons. */
  function journey(key, chapters, endHtml, headHtml){
    const n = chapters.length, cur = clamp(S.j[key] || 0, n);
    S.jprev[key] = cur;
    return `<div class="journey" data-key="${key}" data-n="${n}">
      <div class="jrail">${headHtml || ""}${rocket(chapters.map(c => c.label), cur, key)}</div>
      ${chapters.map((c,i) => `<section class="glass jpanel jsec" id="j-${key}-${i}" data-i="${i}" aria-label="Step ${i+1}: ${esc(c.label)}">
        <span class="jstep">Step ${i+1} of ${n} · ${esc(c.label)}</span>${c.html}</section>`).join("")}
      ${endHtml ? `<div class="jend">${endHtml}</div>` : ""}
    </div>`;
  }
  /* Move the rocket to the step being read. Called on scroll and after each render. */
  function spy(animate){
    const j = document.querySelector(".journey[data-key]"); if (!j) return;
    const key = j.dataset.key, n = +j.dataset.n, rail = j.querySelector(".jrail"), r = j.querySelector(".rocket");
    if (!rail || !r) return;
    const line = rail.getBoundingClientRect().bottom + Math.min(140, innerHeight * 0.2);
    let idx = 0;
    j.querySelectorAll(".jsec").forEach((s, i) => { if (s.getBoundingClientRect().top <= line) idx = i; });
    if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) idx = n - 1;
    if (idx === S.j[key] && r.dataset.ready) return;
    const moved = r.dataset.ready && idx !== S.j[key];
    S.j[key] = idx; r.dataset.ready = "1";
    r.querySelectorAll(".stn").forEach((s, i) => {
      s.classList.toggle("done", i < idx); s.classList.toggle("on", i === idx);
      if (i === idx) s.setAttribute("aria-current", "step"); else s.removeAttribute("aria-current");
    });
    r.setAttribute("aria-label", `Progress: step ${idx+1} of ${n}`);
    if (!animate || !moved) r.classList.add("instant");
    r.style.setProperty("--p", pctOf(idx, n) + "%");
    if (moved && animate){ r.classList.add("flying"); clearTimeout(r._t); r._t = setTimeout(() => r.classList.remove("flying"), 950); }
    requestAnimationFrame(() => r.classList.remove("instant"));
  }
  const linkRow = k => { const [n,u] = link(k); const t = typeof k==="string" ? (INDIA_KEYS.has(k) ? `<span class="tag india">India</span>` : "") : `<span class="tag">Search</span>`; return `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)} ↗</a>${t}</li>`; };
  const planBtn = h => `<button class="pill ${inPlan(h.id)?"saved":"warm"}" type="button" data-act="plan" data-id="${h.id}">${inPlan(h.id)?"✓ In my plan":"+ Add to my plan"}</button>`;
  const countsLine = id => `<p class="why" data-needs-counts hidden><b style="color:var(--ink)"><span data-count="${id}" data-kind="learn">–</span> learning</b> · <b style="color:var(--green)"><span data-count="${id}" data-kind="paid">–</span> got paid</b> on Side Hustle Atlas</p>`;
  const msPct = h => { const ms = MILESTONES[h.cat], d = S.progress[h.id] || []; return Math.round(d.length / ms.length * 100); };

  /* Cards: shorter, with a quick plan button */
  card = function(h){
    const c = CAT[h.cat];
    return `<div class="hcw"><a class="hc glass" href="#hustle-${h.id}">
      <div class="row"><span class="cl"><i style="background:linear-gradient(${c.grad[0]},${c.grad[1]})"></i>${esc(c.short)}</span>${fitBadge(fitOf(h)) || (window.trendTag ? trendTag(h) : `<span class="tag ${h.trend}">${h.trend}</span>`)}</div>
      <h3>${esc(h.name)}</h3>
      <p class="clamp">${esc(h.blurb)}</p>
      <div class="meta"><span>First ₹ <b>${esc(h.speed)}</b></span><span>Start <b>${INVEST[h.invest]}</b></span></div>
    </a><button class="qadd ${inPlan(h.id)?"on":""}" type="button" data-act="plan" data-id="${h.id}" aria-label="${inPlan(h.id)?"Remove "+esc(h.name)+" from my plan":"Add "+esc(h.name)+" to my plan"}">${inPlan(h.id)?"✓ In plan":"+ Plan"}</button></div>`;
  };

  /* ---------- Home: one idea per scene ---------- */
  viewHome = function(){
    const total = H.length, growing = H.filter(h => h.trend==="Growing").length, free = H.filter(h => h.invest===0).length, fast = H.filter(h => h.wk<=4).length;
    const tr = trendingSkills();
    return `<section class="hero2">
      <div class="herogrid"><div>
      <span class="eyebrow">${total} side hustles · built for India</span>
      <h1>Find the side hustle that <span class="glowtxt">fits your life</span>.</h1>
      <p class="lead2">Answer 6 questions, see your best matches, then follow one clear step at a time.</p>
      <div class="chips"><a class="pill warm big" href="#quiz">${S.profile ? "Retake the quiz" : "Find my fit"} →</a><a class="pill glass big" href="#explore">Explore all</a></div>
      </div>${photo("hero","heroimg")}</div>
      <div class="counters">${[[total,"side hustles","all","c1"],[growing,"growing now","growing","c2"],[free,"start with ₹0","free","c3"],[fast,"pay within a month","fast","c4"]]
        .map(([n,l,p,c]) => `<a class="counter ${c}" href="#explore" data-preset="${p}"><b data-countup="${n}">${n}</b><span>${l}</span></a>`).join("")}</div>
    </section>
    <section class="scene"><span class="eyebrow">Trending now</span><h2>Learn fast, earn fast</h2>
      <div class="trend4">${tr.map((h,i) => `<a class="tcard" href="#hustle-${h.id}"><span class="rank">#${i+1}</span><h3>${esc(h.name)}</h3>
        <span class="muted" style="font-size:13px">First ₹ ${esc(h.speed)} · Start ${INVEST[h.invest]}</span>
        <p class="tcount" data-needs-counts hidden><b><span data-count="${h.id}" data-kind="learn">–</span></b> learning · <b style="color:var(--green)"><span data-count="${h.id}" data-kind="paid">–</span></b> got paid</p>
        <span class="go">Start →</span></a>`).join("")}</div></section>
    <section class="scene"><span class="eyebrow">Market pulse · Upwork 2026</span><h2>AI skills are growing fastest</h2>
      <div class="glass panel chart">${barChart(MARKET.growth.slice(0,6).map(g => ({label:g.short, value:g.pct})), {h:230, suffix:"%", label:"Year-over-year demand growth by skill"})}</div>
      <a class="more" href="#market">See top skills in the market →</a></section>
    <section class="scene"><span class="eyebrow">Pick a path</span><h2>${CATS.length} ways to earn</h2>
      <div class="ctiles">${CATS.map(c => `<a class="ctile imgtile" href="#explore-${c.id}">${bgImg(c.id)}<span class="sw" style="background:linear-gradient(135deg,${c.grad[0]},${c.grad[1]})"></span><b>${esc(c.name)}</b><span>${H.filter(h => h.cat===c.id).length}</span></a>`).join("")}</div></section>
    <section class="scene"><span class="eyebrow">New</span><h2>Work with AI</h2>
      <div class="duo">
        <a class="g1 imgtile" href="#genai">${bgImg("genai")}<span class="tag" style="align-self:flex-start">${H.filter(h => h.genai).length} hustles</span><h3>Gen AI</h3><p>Earn with AI that creates images, video, voice and text.</p></a>
        <a class="g2 imgtile" href="#agents">${bgImg("agents")}<span class="tag" style="align-self:flex-start">${H.filter(h => h.agentic).length} hustles</span><h3>Agentic AI</h3><p>Build AI agents that do real work for businesses.</p></a>
      </div></section>
    <details class="credits"><summary>Photo credits</summary>
      <p>Photos from Unsplash, free to use under the Unsplash License.</p>
      <ul>${Object.keys(PHOTOS).map(k => `<li>${credit(k)}</li>`).join("")}</ul></details>`;
  };

  /* ---------- Hustle page: seven steps ---------- */
  const baseDetail = viewDetail;
  viewDetail = function(id){
    const h = byId(id); if (!h) return baseDetail(id);
    const c = CAT[h.cat], r = fitOf(h), key = "h-" + id;
    const sd = S.steps[h.id] || [], n = h.steps.length, k = h.steps.filter((_,i) => sd.includes(i)).length;
    const fillTo = n ? k / n : 0, fillFrom = S.rmprev[id] ?? fillTo; S.rmprev[id] = fillTo;
    const ms = MILESTONES[h.cat], done = S.progress[h.id] || [], pct = msPct(h);
    const why = r ? (r.blockers.length ? r.blockers.map(x => `<span class="no">${esc(x)}</span>`).join(" · ") : r.reasons.slice(0,3).map(esc).join(" · ")) : `<a href="#quiz">Take the quiz</a> to see your fit.`;
    const similar = H.filter(x => x.cat===h.cat && x.id!==h.id).slice(0,3);
    const chapters = [
      {label:"Intro", html:`${hphoto(h)}<span class="eyebrow">${esc(c.name)} · ${esc(SK[h.sg].name)}</span>
        <div class="chips">${window.trendTag ? trendTag(h, true) : `<span class="tag ${h.trend}">${h.trend}</span>`}${fitBadge(r)}</div>
        <h1 class="bigname">${esc(h.name)}</h1>
        <p class="say" style="color:var(--muted)">${esc(h.blurb)}</p>
        <div class="kpis4">${[["First income",h.speed],["Typical earnings",h.earn],["Start cost",INVEST[h.invest]],["Time needed",hoursText(h.hours)]]
          .map(([a,b],i) => `<div class="kpi4" style="animation:pageIn .5s both;animation-delay:${.1+i*.07}s"><span>${a}</span><b>${esc(b)}</b></div>`).join("")}</div>
        <p class="why">${why}</p>${countsLine(h.id)}
        <span class="eyebrow" style="margin-top:22px">Scope of this field</span>
        ${Learn.scopeHtml(h)}
        <div class="statement amber" style="margin-top:14px"><span class="eyebrow">Reality check</span><p class="say">${esc(h.reality)}</p></div>
        ${h.flags ? `<div class="flag" style="margin-top:14px"><b>Watch out:</b> ${esc(h.flags)}</div>` : ""}`},
      {label:"Roadmap", html:`<div class="ghead" style="justify-content:space-between"><h2 style="margin:0">Your roadmap</h2><span class="tag">${k} of ${n} done</span></div>
        <p class="muted" style="margin:6px 0 18px">Tick each step when you finish it. The line fills as you go.</p>
        <ol class="rm" style="--fill:${fillFrom}" data-fill="${fillTo}"><span class="rmfill" aria-hidden="true"></span>
          ${h.steps.map(([w,t],i) => `<li class="${sd.includes(i)?"done":""}" style="--i:${i}"><button type="button" class="chk" data-stepdone="${h.id}" data-i="${i}" aria-pressed="${sd.includes(i)}" aria-label="${sd.includes(i)?"Mark not done":"Mark done"}: ${esc(w)}"></button><div><span class="when">${esc(w)}</span><span class="what">${esc(t)}</span></div></li>`).join("")}
        </ol>
        ${n && k===n ? `<div class="complete">Roadmap complete. Track your milestones in the last step.</div>` : ""}`},
      {label:"Learn", html:`<h2>Start learning</h2>
        ${Learn.channelsHtml(h)}
        ${h.tools.length ? `<span class="eyebrow" style="margin-top:24px">Tools you'll use</span><div class="toolchips" style="margin-bottom:20px">${h.tools.map(t => `<span>${esc(t)}</span>`).join("")}</div>` : ""}
        <span class="eyebrow" style="margin-top:6px">Free courses & references</span><ul class="links">${h.learn.map(linkRow).join("")}</ul>`},
      /* AI mentors need Claude, so the step is left out when the site runs standalone */
      ...(document.documentElement.classList.contains("standalone") ? [] :
        [{label:"Mentors", html: typeof mentorSection === "function" ? mentorSection(h) : `<p class="muted">Mentors are loading…</p>`}]),
      {label:"Assessment", html: Learn.assessHtml(h)},
      {label:"Get work", html: Learn.workHtml(h)},
      {label:"Progress", html:`<h2>Track your progress · ${pct}%</h2>
        <div class="pbar" style="height:10px;margin-bottom:16px"><i style="width:${pct}%"></i></div>
        <div class="progress">${ms.map((m,i) => `<label><input type="checkbox" id="ms-${h.id}-${i}" data-ms="${h.id}" value="${i}" ${done.includes(i)?"checked":""}>${esc(m)}</label>`).join("")}</div>
        ${similar.length ? `<span class="eyebrow" style="margin-top:26px">Similar hustles</span><div class="cards">${similar.map(card).join("")}</div>` : ""}`}
    ];
    return journey(key, chapters, `<a class="pill warm" href="#plan">Go to my plan →</a>`,
      `<div class="dtop">
        <div class="crumbs" style="margin:0"><a href="#explore">All hustles</a><span>/</span><a href="#explore-${h.cat}">${esc(c.short)}</a><span>/</span><span style="color:var(--ink)">${esc(h.name)}</span></div>
        ${planBtn(h)}
      </div>`);
  };

  /* ---------- Quiz: rocket instead of a bar ---------- */
  viewQuiz = function(){
    const q = QUESTIONS[S.qi], n = QUESTIONS.length, cur = S.draft[q.key];
    const labels = ["You","Time","Skill","Money","Goal","Camera"];
    return `<div class="journey">
      ${rocket(labels, S.qi, "quiz", {lockAhead:true})}
      <section class="glass jpanel ${S.dir>0?"from-right":S.dir<0?"from-left":""}">
        ${S.qi === 0 ? photo("fit","banner short") : ""}
        <div class="qtop" style="margin-bottom:14px"><span>Question ${S.qi+1} of ${n}</span>${S.qi>0?`<button class="linkbtn" type="button" data-act="qback">← Back</button>`:`<a href="#home" class="muted">Cancel</a>`}</div>
        <h2 style="font-size:clamp(22px,3vw,30px);margin-bottom:18px">${esc(q.q)}</h2>
        <div class="qopts" role="group" aria-label="${esc(q.q)}">${q.opts.map(([v,l,d],i) => `<button class="qopt" type="button" id="q-${q.key}-${v}" data-answer="${v}" aria-pressed="${cur===v}" style="animation:pageIn .45s both;animation-delay:${i*.06}s"><b>${esc(l)}</b><span>${esc(d)}</span></button>`).join("")}</div>
      </section></div>`;
  };

  /* ---------- Explore: filters tucked behind one button ---------- */
  const baseExplore = viewExplore;
  viewExplore = function(by, only){
    const active = ["time","cost","speed","trend"].filter(k => S[k] !== "any").length + (S.onlyMine ? 1 : 0);
    const html = baseExplore(by, only).replace('<div class="filters glass">', `<div class="filters glass" id="filters" ${S.showFilters ? "" : "hidden"}>`);
    return `<div class="ftoggle"><button class="pill glass" type="button" data-ui="filters" aria-expanded="${!!S.showFilters}" aria-controls="filters">Filters${active ? " · " + active : ""}</button>
      ${active ? `<button class="linkbtn" type="button" data-act="clear">Clear filters</button>` : ""}</div>` + html;
  };

  /* ---------- My plan: a header photo above the existing list ---------- */
  const basePlan = viewPlan;
  viewPlan = function(){ return photo("journey","banner short") + basePlan(); };

  /* ---------- Reality check ---------- */
  viewReality = function(){
    const employed = S.profile && S.profile.situation==="employed";
    const models = [["Clients pay you for work","Freelance services, AI work, local gigs. Fastest money."],["Customers buy what you made","Templates, guides, courses. Slow start, sells while you sleep."],
      ["An audience brings sponsors","Content and creators. Slowest, biggest upside."],["You sell physical products","Reselling and online shops. Needs money for stock."],
      ["People pay to learn from you","Tuition, coaching, workshops. Steady in India."],["Platforms pay per task","Testing and studies. Pocket money only."]];
    const fails = [["Waiting for clients to find you","Most income comes from reaching out every day."],["No proof","Make 3–5 samples before you pitch."],["Too broad","A narrow niche is easier to sell."],
      ["Quitting in month two","The first client usually takes 30–60 days."],["Chasing hype","Viral ideas are the most crowded markets."],["Jumping between ideas","Pick one hustle for 90 days."],["Paying for \"secret\" courses","Free courses cover the basics."]];
    const scams = [["Telegram \"tasks\"","Small payouts, then you're asked to \"invest\". The money never comes back."],["Data entry with a fee","Pay to register, then the work can never pass their checks."],
      ["Captcha or typing jobs","Almost no pay, often a deposit."],["MLM / network marketing","Buy stock, recruit friends. Most lose money."],["Trading tip groups","Not a side hustle. A common way to lose savings."],["\"₹1 lakh a month\" courses","The seller earns from the course, not the method."]];
    const tl = [["Weeks 1–4","Learning and making samples. No income yet."],["Weeks 5–8","Lots of outreach, few replies. Most people quit here."],["Days 30–60","First paying client, usually small."],["Months 3–6","Repeat clients and higher prices."],["Month 6+","Steady income. Add a product."]];
    const pts = arr => `<ul class="points">${arr.map(([a,b],i) => `<li style="--i:${i}"><i>${i+1}</i><div><b>${esc(a)}</b><span>${esc(b)}</span></div></li>`).join("")}</ul>`;
    return journey("reality", [
      {label:"Is it real?", html:`${photo("reality")}<span class="eyebrow">Yes, these are real</span><h2>Every hustle fits one of six money models</h2><div class="tiles">${models.map(([a,b],i) => `<div class="tile" style="--i:${i}"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join("")}</div>`},
      {label:"Why people fail", html:`<span class="eyebrow">And what to do instead</span><h2>Why most people don't make money</h2>${pts(fails)}`},
      {label:"Scams", html:`<span class="eyebrow">Red flags</span><h2>Real work never asks you to pay first</h2>${pts(scams)}<div class="flag" style="margin-top:14px"><b>Cheated?</b> Report it at cybercrime.gov.in or call 1930.</div>`},
      {label:"Your job", html:`<span class="eyebrow">${employed ? "This applies to you" : "If you're employed"}</span><h2>Check moonlighting rules first</h2>
        <p class="say" style="color:var(--muted)">Many Indian employers, IT firms especially, restrict side work. Read your offer letter's outside-employment clause, never use work devices or hours, and ask HR in writing if unsure.</p>`},
      {label:"Taxes", html:`<span class="eyebrow">Basics, not advice</span><h2>Taxes and payments</h2>${pts([["Side income is taxable","Declare it in your income tax return."],["GST","Usually needed once yearly service income crosses ₹20 lakh (₹10 lakh in some states)."],["Foreign clients","With GST registration, a LUT lets you bill without charging GST."],["Invoices","Send one for every payment. Refrens and Zoho Invoice are free."]])}<p class="muted" style="margin-top:12px">Speak to a chartered accountant early.</p>`},
      {label:"Timeline", html:`<span class="eyebrow">For a service hustle</span><h2>A realistic timeline</h2>${pts(tl)}`}
    ], `<a class="pill warm" href="#quiz">Find my fit →</a>`);
  };

  /* ---------- Gen AI ---------- */
  viewGenAI = function(){
    const list = H.filter(h => h.genai).sort((a,b) => a.wk-b.wk);
    const makes = [["Text","ChatGPT, Claude, Gemini"],["Images","Midjourney, Adobe Firefly, Ideogram, Flux"],["Video","Runway, Kling, Google Veo"],["Avatars & voice","HeyGen, Synthesia, ElevenLabs"],["Music","Suno, Udio"],["Code & apps","Claude Code, Cursor, LLM APIs"]];
    const flow = [["Brief","Understand what the client needs"],["Generate","Create drafts with AI tools"],["Edit","Fix and check everything by hand"],["Deliver","Hand over work they can use"]];
    return journey("genai", [
      {label:"What it is", html:`${photo("genai")}<span class="eyebrow">Generative AI</span><h2>AI that creates text, images, video, voice and code</h2>
        <p class="say" style="color:var(--muted);margin-bottom:20px">People earn by using it to deliver work faster, cheaper or in more languages than clients could manage themselves.</p>
        <div class="flow2">${flow.map(([a,b],i) => `<div style="--i:${i}"><b>${a}</b>${b}</div>`).join("")}</div>`},
      {label:"What it makes", html:`<h2>What it can make</h2><div class="tiles">${makes.map(([a,b],i) => `<div class="tile" style="--i:${i}"><b>${a}</b><span>${b}</span></div>`).join("")}</div>`},
      {label:"Rules", html:`<div class="two"><div class="statement amber"><span class="eyebrow">Reality check</span><p class="say">Clients pay for taste, editing and accuracy, not raw AI output.</p></div>
        <div class="statement"><span class="eyebrow">Rules to follow</span><ul class="points">${["Never copy a face or voice without written consent","Label AI people and voices clearly","Check each tool's licence","Keep client data private"].map((t,i) => `<li style="--i:${i}"><i>${i+1}</i><div><span style="color:var(--ink)">${t}</span></div></li>`).join("")}</ul></div></div>`},
      {label:"Learn free", html:`<h2>Free places to learn</h2><ul class="links">${["googlegenai","dlai","anthropiccourses"].map(linkRow).join("")}</ul>`},
      {label:"Hustles", html:`<h2>${list.length} gen AI hustles</h2><div class="cards">${list.map(card).join("")}</div>`}
    ], `<a class="pill warm" href="#agents">Agentic AI →</a>`);
  };

  /* ---------- Agentic AI ---------- */
  viewAgents = function(){
    const list = H.filter(h => h.agentic);
    const flow = [["Trigger","A customer sends a WhatsApp message"],["Think","The agent checks the order sheet"],["Act","It replies and updates the CRM"],["Check","Anything unusual goes to a human"]];
    const pays = ["Answering customer questions","Booking appointments","Qualifying leads and updating the CRM","Entering invoices into accounts","Sorting the inbox and drafting replies","Weekly reports from several tools"];
    const learn = [["An AI model","Claude or OpenAI API"],["A workflow tool","n8n or Make"],["Connections","Gmail, Sheets, WhatsApp, CRMs"],["Knowledge","Documents and FAQs"],["Monitoring","Logs and human approvals"]];
    return journey("agents", [
      {label:"What it is", html:`${photo("agents")}<span class="eyebrow">Agentic AI</span><h2>A chatbot answers. An agent finishes the job.</h2><div class="flow2">${flow.map(([a,b],i) => `<div style="--i:${i}"><b>${a}</b>${b}</div>`).join("")}</div>`},
      {label:"What pays", html:`<h2>What businesses pay for</h2><div class="tiles">${pays.map((t,i) => `<div class="tile" style="--i:${i}"><b>${t}</b></div>`).join("")}</div>`},
      {label:"What to learn", html:`<h2>What to learn</h2><div class="tiles">${learn.map(([a,b],i) => `<div class="tile" style="--i:${i}"><b>${a}</b><span>${b}</span></div>`).join("")}</div>`},
      {label:"Reality", html:`<div class="statement amber"><span class="eyebrow">Reality check</span><p class="say">Agents are in demand but hyped. Build narrow, reliable agents with a human approving anything risky, and charge monthly to keep them running.</p></div>`},
      {label:"Hustles", html:`<h2>${list.length} agentic hustles</h2><div class="cards">${list.map(card).join("")}</div>`}
    ], `<a class="pill warm" href="#genai">Gen AI →</a>`);
  };

  /* ---------- Market ---------- */
  viewMarket = function(){
    const hl = ids => ids.map(byId).filter(Boolean).map(h => `<a class="tag" style="text-decoration:none;color:var(--peach)" href="#hustle-${h.id}">${esc(h.name)} →</a>`).join("");
    return journey("market", [
      ...(window.liveTrendsHtml && (window.TRENDS_LIVE || document.documentElement.classList.contains("standalone")) ? [{label:"Right now", html: liveTrendsHtml()}] : []),
      {label:"Fastest growing", html:`${photo("market")}<span class="eyebrow">${esc(MARKET.source)}</span><h2>Fastest-growing freelance skills</h2>
        <div class="chart">${barChart(MARKET.growth.map(g => ({label:g.short, value:g.pct})), {h:260, suffix:"%", label:"Year-over-year demand growth by skill"})}</div>
        <p class="muted" style="margin-top:10px">${esc(MARKET.headline)}</p>`},
      {label:"Learn them", html:`<h2>Learn the top six here</h2><div class="tiles">${MARKET.growth.slice(0,6).map((g,i) => `<div class="tile" style="--i:${i}"><span class="tag Growing" style="align-self:flex-start">+${g.pct}%</span><b>${esc(g.name)}</b><div class="chips">${hl(g.hustles)}</div></div>`).join("")}</div>`},
      {label:"Most in demand", html:`<h2>Most in-demand overall</h2><div class="tiles">${MARKET.top.map((t,i) => `<div class="tile" style="--i:${i}"><b>${esc(t.area)}</b>${t.skills.map(([n,id]) => `<a href="#hustle-${id}" style="font-size:13.5px;text-decoration:none">${esc(n)}</a>`).join("")}</div>`).join("")}</div>`},
      {label:"Employers", html:`<span class="eyebrow">${esc(MARKET.linkedin.source)}</span><h2>Skills employers are hiring for</h2><div class="tiles">${MARKET.linkedin.themes.map(([a,b],i) => `<div class="tile" style="--i:${i}"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join("")}</div><p class="muted" style="margin-top:14px">${esc(MARKET.linkedin.india)}</p>`},
      {label:"Sources", html:`<h2>Sources</h2><p class="muted" style="margin-bottom:12px">Growth figures are changes in client demand, not earnings. Indian rates and demand can differ.</p><ul class="links">${MARKET.sources.map(([n,u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)} ↗</a></li>`).join("")}</ul>`}
    ], `<a class="pill warm" href="#explore">Explore hustles →</a>`);
  };

  /* ---------- After every render: animate what changed ---------- */
  let lastRoute = null;
  function countUp(el){
    const end = +el.dataset.countup; if (reduce || !end) return;
    const t0 = performance.now(), dur = 1000;
    const step = t => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    el.textContent = "0"; requestAnimationFrame(step);
  }
  function after(){
    const app = $("app"), route = location.hash.slice(1) || "home", fresh = route !== lastRoute;
    lastRoute = route;
    if (fresh && !reduce){ app.classList.remove("enter"); void app.offsetWidth; app.classList.add("enter"); app.querySelectorAll("[data-countup]").forEach(countUp); }
    else if (!fresh) app.classList.remove("enter");
    requestAnimationFrame(() => requestAnimationFrame(() => {
      app.querySelectorAll(".rocket[data-to]").forEach(r => {
        if (r.style.getPropertyValue("--p") !== r.dataset.to){ r.classList.add("flying"); r.style.setProperty("--p", r.dataset.to); setTimeout(() => r.classList.remove("flying"), 950); }
      });
      app.querySelectorAll(".rm[data-fill]").forEach(el => el.style.setProperty("--fill", el.dataset.fill));
      spy(false);
    }));
    S.dir = 0;
    updateScroll();
  }
  const prevRender = render;
  render = function(){ prevRender(); after(); };

  /* ---------- Scroll progress ---------- */
  const bar = document.createElement("div"); bar.className = "sprog"; bar.innerHTML = "<i></i>";
  const pctEl = document.createElement("div"); pctEl.className = "spct hide"; pctEl.setAttribute("aria-hidden", "true");
  document.body.append(bar, pctEl);
  let ticking = false, idle = null;
  function updateScroll(scrolling){
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 40 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    bar.firstChild.style.width = (p * 100) + "%";
    pctEl.innerHTML = `<b>${Math.round(p*100)}%</b> read · ${100 - Math.round(p*100)}% left`;
    /* the % label shows while scrolling a long page, then fades */
    if (scrolling === true && max > innerHeight * 0.25){
      pctEl.classList.remove("hide"); clearTimeout(idle); idle = setTimeout(() => pctEl.classList.add("hide"), 1400);
    } else if (scrolling !== true) pctEl.classList.add("hide");
  }
  addEventListener("scroll", () => { if (!ticking){ ticking = true; requestAnimationFrame(() => { updateScroll(true); spy(true); ticking = false; }); } }, {passive:true});
  addEventListener("resize", () => { updateScroll(); spy(false); });

  /* ---------- Cursor glow on cards ---------- */
  if (!reduce) document.addEventListener("pointermove", e => {
    const el = e.target.closest && e.target.closest(".hc,.tcard,.ctile,.mentor,.counter,.duo a");
    document.querySelectorAll(".glow-on").forEach(x => { if (x !== el) x.classList.remove("glow-on"); });
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", (e.clientX - r.left) + "px"); el.style.setProperty("--my", (e.clientY - r.top) + "px");
    el.classList.add("glow-on");
  }, {passive:true});

  /* ---------- Controls ---------- */
  function stepJourney(key, to){
    if (key === "quiz"){ if (to < S.qi){ S.dir = -1; S.qi = to; render(); } return; }
    const s = document.getElementById(`j-${key}-${to}`); if (!s) return;
    s.scrollIntoView({block:"start", behavior: reduce ? "auto" : "smooth"});
    s.setAttribute("tabindex", "-1"); s.focus({preventScroll:true});
  }
  document.addEventListener("click", e => {
    const b = e.target.closest("button,a"); if (!b) return;
    if (b.dataset.jgo){ stepJourney(b.dataset.jgo, +b.dataset.to); return; }
    if (b.dataset.ui === "filters"){ S.showFilters = !S.showFilters; render(); return; }
    if (b.dataset.stepdone){
      const id = b.dataset.stepdone, i = +b.dataset.i, cur = new Set(S.steps[id] || []);
      cur.has(i) ? cur.delete(i) : cur.add(i);
      S.steps[id] = [...cur]; save("sha-steps", S.steps);
      if (!inPlan(id)){ S.plan = [...S.plan, id]; save("sha-plan", S.plan); dispatchEvent(new Event("atlas:progress")); }
      const y = scrollY; render(); scrollTo(0, y);
      const nb = document.querySelector(`[data-stepdone="${id}"][data-i="${i}"]`); if (nb) nb.focus({preventScroll:true});
    }
  });
  /* quiz answers move the rocket forward; Back moves it back */
  document.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.answer && S.qi < QUESTIONS.length - 1) S.dir = 1;
    if (b.dataset.act === "qback") S.dir = -1;
  }, true);

  render();
})();

/* Whole plan cards and dashboard rows open their side hustle, not just the "Open" button or the name */
document.addEventListener("click", e => {
  const card = e.target.closest(".pl, .drow"); if (!card || e.target.closest("a, button, input, label")) return;
  if (window.getSelection && String(window.getSelection())) return;      // let people select text
  const a = card.querySelector('a[href^="#hustle-"]'); if (a) location.hash = a.getAttribute("href");
});
