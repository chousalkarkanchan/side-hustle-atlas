/* Learn → assess → get work, for every hustle.
   - Learn: trending YouTube channels per skill track (handles checked to exist in Dec 2026). Opening a channel lists
     lessons; each lesson opens that channel's videos on the topic in a new YouTube tab.
   - Assessment: a quiz built from the hustle's own roadmap data (works everywhere), plus an AI skill quiz inside Claude.
   - Get work: platform cards → an openings page per platform with live search links, and live Indeed
     openings when the page runs inside Claude with the viewer's Indeed connector. */
(function(){
  const YT = h => "https://www.youtube.com/@" + h;

  /* ---------- Skill tracks: channels, lesson topics, job roles ---------- */
  const TRACKS = {
    video:{name:"Video editing", ch:[["JustinOdisho","Justin Odisho","Premiere Pro and After Effects tricks"],["CaseyFaris","Casey Faris","DaVinci Resolve tutorials"],["PremiereGal","Premiere Gal","Editing workflows for creators"]],
      topics:["beginner editing tutorial","transitions","color grading","sound design","shorts editing"], roles:["video editor","reels editor"]},
    motion3d:{name:"Motion & 3D", ch:[["SchoolofMotion","School of Motion","Motion design craft"],["BlenderGuru","Blender Guru","Blender for beginners"],["Ducky3D","ducky3d","3D motion and abstract renders"]],
      topics:["beginner","animation basics","motion design","lighting","render"], roles:["motion designer","3d artist"]},
    design:{name:"Graphic design", ch:[["SatoriGraphics","Satori Graphics","Logo and brand design"],["thefutur","The Futur","Design business and pricing"],["canva","Canva","Canva skills and templates"]],
      topics:["logo design","social media design","typography","colour","pricing clients"], roles:["graphic designer","social media designer"]},
    uiux:{name:"UI/UX design", ch:[["DesignCourse","DesignCourse","UI design and front-end"],["FluxAcademy","Flux Academy","Web design and freelancing"],["Figma","Figma","Official Figma tutorials"]],
      topics:["UI design","UX case study","Figma tutorial","portfolio","prototype"], roles:["ui ux designer","product designer"]},
    photo:{name:"Photography & photo editing", ch:[["piximperfect","PiXimperfect","Photoshop, by Unmesh Dinda"],["PeterMcKinnon","Peter McKinnon","Photography and editing"],["SeanTucker","Sean Tucker","Thoughtful photography"]],
      topics:["photoshop","retouching","product photography","lighting","editing"], roles:["photo editor","photographer"]},
    coding:{name:"Coding & web development", ch:[["freecodecamp","freeCodeCamp.org","Full free courses"],["CodeWithHarry","CodeWithHarry","Hindi coding tutorials"],["Fireship","Fireship","Fast modern web dev"]],
      topics:["full course","javascript","react","project","deploy"], roles:["web developer","frontend developer"]},
    data:{name:"Data, Excel & finance models", ch:[["AlexTheAnalyst","Alex The Analyst","Data analyst bootcamp"],["LeilaGharani","Leila Gharani","Excel and Power BI"],["KevinStratvert","Kevin Stratvert","Office and data tools"]],
      topics:["excel","power bi","dashboard","sql","data analyst"], roles:["data analyst","mis executive"]},
    writing:{name:"Writing & copy", ch:[["AlexCattoni","Alex Cattoni","Copywriting"],["JustinWelsh","Justin Welsh","LinkedIn writing and solo business"],["aliabdaal","Ali Abdaal","Writing, productivity, online business"]],
      topics:["copywriting","writing","linkedin","newsletter","clients"], roles:["content writer","copywriter"]},
    marketing:{name:"Digital marketing", ch:[["neilpatel","Neil Patel","SEO and marketing"],["AhrefsCom","Ahrefs","SEO tutorials"],["SurfsidePPC","Surfside PPC","Google and Meta ads"]],
      topics:["seo","google ads","facebook ads","email marketing","content strategy"], roles:["digital marketing executive","seo executive"]},
    aiauto:{name:"AI automation & agents", ch:[["nateherk","Nate Herk","AI automation with n8n"],["LiamOttley","Liam Ottley","AI agency and agents"],["n8n-io","n8n","Official n8n tutorials"]],
      topics:["n8n","ai agent","automation","whatsapp","clients"], roles:["ai automation","n8n developer"]},
    genai:{name:"Generative AI content", ch:[["CuriousRefuge","Curious Refuge","AI filmmaking and video"],["mreflow","Matt Wolfe","AI tools roundups"],["DeepLearningAI","DeepLearningAI","AI fundamentals"]],
      topics:["ai video","ai image","midjourney","prompt","tools"], roles:["ai content creator","ai video editor"]},
    llm:{name:"LLMs & AI engineering", ch:[["DeepLearningAI","DeepLearningAI","Short courses on LLMs"],["anthropic-ai","Anthropic","Claude and building with AI"],["GoogleCloudTech","Google Cloud Tech","Generative AI on Google Cloud"]],
      topics:["llm","rag","agents","prompt engineering","evaluation"], roles:["ai engineer","llm"]},
    creator:{name:"Content creation", ch:[["ThinkMediaTV","Think Media","Growing on YouTube"],["ColinandSamir","Colin and Samir","The creator economy"],["creatorinsider","Creator Insider","YouTube's own creator updates"]],
      topics:["grow youtube","thumbnails","shorts","monetization","algorithm"], roles:["content creator","ugc creator"]},
    ecom:{name:"E-commerce", ch:[["WholesaleTed","Wholesale Ted","Online stores and print-on-demand"],["Shopify","Shopify","Official Shopify tutorials"],["ThinkSchool","Think School","Indian business case studies"]],
      topics:["shopify store","product research","dropshipping","marketing","ecommerce"], roles:["ecommerce executive","shopify"]},
    freelance:{name:"Freelancing basics", ch:[["Upwork","Upwork","Official Upwork guides"],["fiverr","Fiverr","Official Fiverr guides"],["warikoo","warikoo","Careers and money in India"]],
      topics:["profile","proposal","first client","freelancing","pricing"], roles:["virtual assistant","freelancer"]},
    teach:{name:"Teaching & coaching", ch:[["preply","Preply","Teaching online"],["aliabdaal","Ali Abdaal","Building online courses"],["Skillshare","Skillshare","Creative teaching"]],
      topics:["online teaching","tutor","course","teaching tips","students"], roles:["online tutor","subject matter expert"]},
    finance:{name:"Tax, finance & legal", ch:[["CARachanaRanade","CA Rachana Phadke Ranade","Finance and tax, India"],["LabourLawAdvisor","Labour Law Advisor","Tax, jobs and law, India"],["LeilaGharani","Leila Gharani","Excel for finance"]],
      topics:["GST","income tax","ITR","accounting","excel"], roles:["accountant","tax assistant"]},
    voice:{name:"Voice, audio & music", ch:[["BoothJunkie","Booth Junkie","Voice-over and home studios"],["andrewhuang","Andrew Huang","Music production"],["PremiereGal","Premiere Gal","Audio for video"]],
      topics:["voice over","microphone","audio editing","home studio","mixing"], roles:["voice over artist","audio editor"]},
    fitness:{name:"Fitness & yoga", ch:[["JeffNippard","Jeff Nippard","Science-based training"],["yogawithadriene","Yoga With Adriene","Yoga classes"],["FitTuber","Fit Tuber","Fitness and food, India"]],
      topics:["beginner","workout","nutrition","yoga","coaching"], roles:["fitness trainer","yoga instructor"]},
    security:{name:"Security & testing", ch:[["NahamSec","NahamSec","Bug bounty hunting"],["LiveOverflow","LiveOverflow","Hacking explained"],["freecodecamp","freeCodeCamp.org","Full security and testing courses"]],
      topics:["bug bounty","web security","recon","testing","beginner"], roles:["security analyst","qa tester"]},
    local:{name:"Local business", ch:[["ThinkSchool","Think School","Indian business lessons"],["warikoo","warikoo","Money and careers"],["canva","Canva","Posters and Instagram posts"]],
      topics:["small business","marketing","instagram","pricing","customers"], roles:["delivery partner","sales executive"]}
  };
  const BY_ID = {
    uiux:"uiux", motion:"motion3d", threed:"motion3d", cad:"motion3d",
    photo:"photo", photoedit:"photo", aiphotoshoot:"photo",
    dataanalysis:"data", books:"data", finmodel:"data", "h-finance":"data",
    taxfiling:"finance", finagent:"finance", legal:"finance",
    seo:"marketing", emailmkt:"marketing", adsmgmt:"marketing", smm:"marketing", affiliate:"marketing", themepage:"marketing", community:"marketing", leadgen:"marketing",
    aicontent:"genai", aiart:"genai", aivideo:"genai", aiavatar:"genai", prompts:"genai", aimusic:"genai",
    llmdev:"llm", ragbots:"llm", annotate:"llm", rater:"llm", aitraining:"llm",
    ai:"aiauto", agents:"aiauto", voiceagents:"aiauto", whatsappbots:"aiauto", agenttemplates:"aiauto", "h-agents":"aiauto", nocode:"aiauto",
    aibuild:"coding", web:"coding", appdev:"coding", microsaas:"coding", themes:"coding", remotecontract:"coding",
    bugbounty:"security", qa:"security",
    creator:"creator", faceless:"creator", streaming:"creator", podcast:"creator", regional:"creator", ugc:"creator",
    linkedin:"writing", newsletter:"writing", blog:"writing", ebook:"writing", resume:"writing", techwriting:"writing", medwriting:"writing", audioseries:"writing", writing:"writing", "h-writer":"writing",
    voiceover:"voice", aidubbing:"voice", audioedit:"voice", music:"voice",
    fitness:"fitness",
    delivery:"local", ridehail:"local", homefood:"local", pet:"local", makeup:"local", homeservices:"local", rent:"local", tailoring:"local", tourguide:"local",
    shopify:"ecom", dropship:"ecom", pod:"ecom", marketplace:"ecom", socialshop:"ecom", reselling:"ecom", handmade:"ecom",
    tutor:"teach", course:"teach", lessons:"teach", consulting:"teach", englishteach:"teach", edcontent:"teach", "h-tutor":"teach",
    va:"freelance", support:"freelance", usertest:"freelance", research:"freelance", surveys:"freelance", subs:"freelance", fractional:"freelance", recruiting:"freelance",
    video:"video", "h-video":"video", design:"design", "h-design":"design", templates:"design", print:"design", stock:"design"
  };
  const BY_SG = {writing:"writing", design:"design", video:"video", tech:"coding", ai:"aiauto", business:"freelance", marketing:"marketing", teaching:"teach", selling:"ecom", none:"freelance"};
  const trackOf = h => TRACKS[BY_ID[h.id] || BY_SG[h.sg] || "freelance"];
  const shortName = h => h.name.split(/ (?:&|\(|→|for |with )/)[0].trim();

  /* ---------- Learn: channels → lessons → YouTube ---------- */
  function lessons(h, tr){
    const own = (h.tools[0] && !/^(phone|google|email)/i.test(h.tools[0])) ? [h.tools[0] + " tutorial"] : [];
    return [...new Set([...own, ...tr.topics])].slice(0, 6);
  }
  function channelsHtml(h){
    const tr = trackOf(h), ls = lessons(h, tr);
    return `<span class="eyebrow">Trending channels · ${esc(tr.name)}</span>
      <p class="muted" style="margin:-4px 0 14px">Pick a channel to see its lessons. Each lesson opens that channel's videos on YouTube in a new tab.</p>
      <div class="chlist">${tr.ch.map(([handle, name, focus], i) => `
        <div class="chcard" data-ch data-handle="${esc(handle)}" data-q="${esc([shortName(h), ...tr.topics].join(" "))}">
          <button type="button" class="chhead" aria-expanded="false" data-chtoggle>
            <span class="av" style="background:linear-gradient(135deg,${["#F2A65A,#E46A92","#8B7CF6,#5B4BD6","#6CA8F0,#3E6FC2"][i%3]})">${esc(name[0])}<img src="img/ch/${esc(handle)}.jpg" alt="" width="48" height="48" loading="lazy" decoding="async" onerror="this.remove()"></span>
            <span class="chmeta"><b>${esc(name)}</b><span class="muted">@${esc(handle)} · ${esc(focus)}</span></span>
            <span class="chgo">Lessons ▾</span>
          </button>
          <div class="chbody" hidden>
            <div class="vids" hidden></div>
            <ol class="lessons">${ls.map(t => `<li><a href="${YT(handle)}/search?query=${encodeURIComponent(t)}" target="_blank" rel="noopener"><span class="play" aria-hidden="true">▶</span><span>${esc(t.charAt(0).toUpperCase() + t.slice(1))}</span><small>Opens YouTube ↗</small></a></li>`).join("")}</ol>
            <a class="pill glass" style="margin-top:10px" href="${YT(handle)}/videos" target="_blank" rel="noopener">All videos from ${esc(name)} ↗</a>
          </div>
        </div>`).join("")}</div>`;
  }
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-chtoggle]"); if (!b) return;
    const card = b.closest("[data-ch]"), body = card.querySelector(".chbody"), open = body.hidden;
    body.hidden = !open; b.setAttribute("aria-expanded", open); card.classList.toggle("open", open);
    b.querySelector(".chgo").textContent = open ? "Close ▴" : "Lessons ▾";
    if (open) loadVideos(card);
  });

  /* Real videos from the channel, through the site's own /api/videos function (Vercel only; needs YOUTUBE_API_KEY).
     Inside Claude, or when the key isn't set, the lesson links above are shown on their own. */
  const vidCache = {};
  async function loadVideos(card){
    if (!document.documentElement.classList.contains("standalone") || !/^https?:$/.test(location.protocol)) return;
    const box = card.querySelector(".vids"); if (!box || box.dataset.state) return;
    const key = card.dataset.handle + "|" + card.dataset.q;
    box.dataset.state = "loading"; box.hidden = false;
    box.innerHTML = `<span class="eyebrow">Relevant videos</span><p class="muted" style="font-size:13.5px">Loading videos…</p>`;
    try {
      const data = vidCache[key] || await fetch(`/api/videos?handle=${encodeURIComponent(card.dataset.handle)}&q=${encodeURIComponent(card.dataset.q)}&max=6`).then(r => r.ok ? r.json() : Promise.reject(r.status));
      vidCache[key] = data;
      const vids = (data.videos || []).filter(v => /^[\w-]{6,20}$/.test(v.id));
      if (!vids.length) throw 0;
      box.dataset.state = "done";
      box.innerHTML = `<span class="eyebrow">Relevant videos from this channel</span><div class="vidgrid">${vids.map(v => `
        <a class="vid" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">
          <span class="thumb"><img src="${/^https:\/\/i\.ytimg\.com\//.test(v.thumb) ? esc(v.thumb) : `https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`}" alt="" loading="lazy"><span class="play" aria-hidden="true">▶</span></span>
          <b>${esc(v.title)}</b>${v.published ? `<small>${esc(new Date(v.published).toLocaleDateString("en-IN", {month:"short", year:"numeric"}))} · Opens YouTube ↗</small>` : ""}
        </a>`).join("")}</div><span class="eyebrow" style="margin-top:14px">Or browse by topic</span>`;
    } catch (e) {
      box.dataset.state = "off"; box.hidden = true; box.innerHTML = "";
    }
  }

  /* ---------- Scope ---------- */
  function scopeHtml(h){
    const g = MARKET.growth.find(x => x.hustles.includes(h.id));
    const path = H.find(x => x.cat === "hybrid" && x.sg === h.sg && x.id !== h.id);
    const tiles = [
      ["Demand", g ? `+${g.pct}% demand growth for ${g.name.toLowerCase()} (Upwork 2026)` : `${h.trend} demand`],
      ["Who pays", h.how],
      ["Earnings", h.earn],
      ["Where it leads", path ? path.name : `Retainers, then your own products in ${CAT[h.cat].name.toLowerCase()}`]
    ];
    return `<div class="tiles" style="margin-top:6px">${tiles.map(([a,b],i) => `<div class="tile" style="--i:${i}"><b>${a}</b><span>${esc(b)}</span></div>`).join("")}</div>`;
  }

  /* ---------- Assessment ---------- */
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const hashStr = s => [...s].reduce((a,c) => (a*31 + c.charCodeAt(0)) | 0, 17);
  function shuffle(arr, r){ const a = arr.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function pickOthers(h, get, n, r){
    const mine = get(h), pool = shuffle(H.filter(x => x.id !== h.id && x.cat !== h.cat), r).map(get).filter(v => v && v !== mine);
    return [...new Set(pool)].slice(0, n);
  }
  function mcq(q, correct, wrong, explain, r){
    const options = shuffle([correct, ...wrong.slice(0,3)], r);
    return {q, options, answer: options.indexOf(correct), explain};
  }
  /* Seven questions built from this hustle's own data, so they are always accurate to the roadmap shown on the page */
  function dataQuiz(h){
    const r = rng(hashStr(h.id)), qs = [];
    qs.push(mcq(`How do people usually earn from ${h.name}?`, h.how, pickOthers(h, x => x.how, 3, r), `From the Intro: ${h.how}`, r));
    if (h.tools.length){ const t = h.tools[Math.floor(r() * h.tools.length)];
      qs.push(mcq(`Which of these tools is commonly used for ${h.name}?`, t, pickOthers(h, x => x.tools.find(y => !h.tools.includes(y)), 3, r), `${t} is in this hustle's tool list.`, r)); }
    const plat = h.where.filter(w => typeof w === "string").map(w => link(w)[0]);
    if (plat.length){ const p = plat[0];
      qs.push(mcq(`Which platform is a good place to find work for ${h.name}?`, p, pickOthers(h, x => x.where.filter(w => typeof w === "string").map(w => link(w)[0]).find(n => !plat.includes(n)), 3, r), `${p} is listed under Get work for this hustle.`, r)); }
    qs.push(mcq(`What is the first step on the ${h.name} roadmap?`, h.steps[0][1], [h.steps[h.steps.length-1][1], ...pickOthers(h, x => x.steps[0][1], 2, r)], `Step 1 (${h.steps[0][0]}): ${h.steps[0][1]}`, r));
    qs.push(mcq(`How long does the first income usually take?`, h.speed, ["1–2 weeks","2–4 weeks","1–2 months","2–3 months","3–6 months","6+ months"].filter(x => x !== h.speed).slice(0,3), `Typical time to first income: ${h.speed}, if you work at it every week.`, r));
    qs.push(mcq(`Which statement is the honest reality check for ${h.name}?`, h.reality, pickOthers(h, x => x.reality, 3, r), h.reality, r));
    qs.push(mcq(`How much money do you need to start?`, INVEST[h.invest], INVEST.filter(x => x !== INVEST[h.invest]).concat(["₹50k+"]).slice(0,3), `Start cost: ${INVEST[h.invest]}.`, r));
    return qs;
  }
  async function aiQuiz(h){
    const s = (await Atlas.ready).sample; if (!s) throw {code:"not_granted"};
    const data = await s.json(`Write 8 multiple-choice questions that test practical, real-world knowledge of "${h.name}" for a beginner in India who has just studied it. Cover tools, techniques, client work, pricing and common mistakes. Avoid trick questions. Context: ${h.blurb} ${h.how}
Reply with only a JSON array of 8 objects: {"q": string, "options": [4 short strings], "answer": index 0-3 of the correct option, "explain": one sentence}.`, {modelTier:"quick", cache:{gcTime:86400000}});
    if (!Array.isArray(data)) throw {code:"invalid_json"};
    const qs = data.filter(x => x && typeof x.q === "string" && Array.isArray(x.options) && x.options.length === 4 && Number.isInteger(x.answer) && x.answer >= 0 && x.answer < 4)
      .map(x => ({q:String(x.q), options:x.options.map(String), answer:x.answer, explain:String(x.explain || "")}));
    if (qs.length < 4) throw {code:"invalid_json"};
    return qs;
  }
  S.assess = S.assess || {};
  const best = load("sha-assess", {});
  function assessHtml(h){
    const st = S.assess[h.id], prev = best[h.id], ai = !document.documentElement.classList.contains("standalone");
    if (!st) return `<span class="eyebrow">Check what you've learned</span><h2>Ready for a quick assessment?</h2>
      <p class="muted" style="margin-bottom:16px">Answer a few questions, then see the full answer sheet with explanations.${prev ? ` Your last score: <b style="color:var(--ink)">${prev.score}/${prev.total}</b>.` : ""}</p>
      <div class="chips"><button class="pill warm" type="button" data-assess="${h.id}" data-mode="data">Start assessment (7 questions)</button>
      ${ai ? `<button class="pill glass" type="button" data-assess="${h.id}" data-mode="ai">AI skill quiz (8 questions)</button>` : ""}
      <button class="pill glass" type="button" data-skip-assess="${h.id}">Not now</button></div>`;
    if (st.loading) return `<h2>Preparing your quiz…</h2><p class="muted">Claude is writing questions about ${esc(h.name)}.</p>`;
    if (st.error) return `<h2>Couldn't make the AI quiz</h2><p class="muted">${esc(st.error)}</p><div class="chips" style="margin-top:12px"><button class="pill warm" type="button" data-assess="${h.id}" data-mode="data">Take the standard assessment</button></div>`;
    if (st.skipped) return `<h2>No problem</h2><p class="muted">Come back to the assessment whenever you're ready.</p><div class="chips" style="margin-top:12px"><button class="pill glass" type="button" data-assess-reset="${h.id}">Show assessment</button></div>`;
    if (!st.submitted) return `<span class="eyebrow">${st.mode === "ai" ? "AI skill quiz" : "Assessment"} · ${st.qs.length} questions</span><h2>${esc(h.name)}</h2>
      <form class="quizform" data-quiz="${h.id}">${st.qs.map((q,i) => `<fieldset class="qq"><legend><span class="qn">${i+1}</span>${esc(q.q)}</legend>
        ${q.options.map((o,k) => `<label><input type="radio" name="q${i}" value="${k}" ${st.answers[i]===k?"checked":""}><span>${esc(o)}</span></label>`).join("")}</fieldset>`).join("")}
        <p class="muted qwarn" hidden>Answer every question to see your answer sheet.</p>
        <div class="chips"><button class="pill warm" type="submit">Submit answers</button><button class="pill glass" type="button" data-assess-reset="${h.id}">Cancel</button></div>
      </form>`;
    const score = st.qs.filter((q,i) => st.answers[i] === q.answer).length, pct = Math.round(score / st.qs.length * 100);
    return `<span class="eyebrow">Answer sheet</span>
      <div class="scorebox ${pct>=70?"good":"mid"}"><b>${score}/${st.qs.length}</b><span>${pct>=70 ? "Great work. You're ready to look for work." : "Review the steps and lessons above, then try again."}</span></div>
      <ol class="sheet">${st.qs.map((q,i) => { const ok = st.answers[i] === q.answer;
        return `<li class="${ok?"ok":"no"}"><b>${esc(q.q)}</b>
          <span>Your answer: ${esc(q.options[st.answers[i]] ?? "—")} ${ok ? "✓" : "✗"}</span>
          ${ok ? "" : `<span class="right">Correct answer: ${esc(q.options[q.answer])}</span>`}
          ${q.explain ? `<span class="muted">${esc(q.explain)}</span>` : ""}</li>`; }).join("")}</ol>
      <div class="chips"><button class="pill glass" type="button" data-assess-reset="${h.id}">Try again</button><button class="pill warm" type="button" data-jump="Get work">Find work →</button></div>`;
  }
  function rerender(){ const y = scrollY; render(); scrollTo(0, y); }
  document.addEventListener("click", async e => {
    const b = e.target.closest("[data-assess],[data-assess-reset],[data-skip-assess],[data-jump]"); if (!b) return;
    if (b.dataset.jump){ const el = [...document.querySelectorAll(".jsec")].find(s => (s.getAttribute("aria-label") || "").endsWith(b.dataset.jump)); if (el) el.scrollIntoView({behavior:"smooth", block:"start"}); return; }
    const id = b.dataset.assess || b.dataset.assessReset || b.dataset.skipAssess, h = byId(id); if (!h) return;
    if (b.dataset.assessReset){ delete S.assess[id]; return rerender(); }
    if (b.dataset.skipAssess){ S.assess[id] = {skipped:true}; return rerender(); }
    if (b.dataset.mode === "ai"){
      S.assess[id] = {loading:true}; rerender();
      try { const qs = await aiQuiz(h); S.assess[id] = {mode:"ai", qs, answers:[]}; }
      catch (err) { S.assess[id] = {error: (Atlas.COPY && Atlas.COPY[err && err.code]) || "The AI quiz isn't available right now."}; }
      return rerender();
    }
    S.assess[id] = {mode:"data", qs:dataQuiz(h), answers:[]}; rerender();
  });
  document.addEventListener("change", e => {
    const f = e.target.closest("form[data-quiz]"); if (!f || e.target.type !== "radio") return;
    const st = S.assess[f.dataset.quiz]; if (st) st.answers[+e.target.name.slice(1)] = +e.target.value;
  });
  document.addEventListener("submit", e => {
    const f = e.target.closest("form[data-quiz]"); if (!f) return;
    e.preventDefault();
    const id = f.dataset.quiz, st = S.assess[id];
    if (!st || st.qs.some((q,i) => st.answers[i] === undefined)){ f.querySelector(".qwarn").hidden = false; return; }
    st.submitted = true;
    const score = st.qs.filter((q,i) => st.answers[i] === q.answer).length;
    best[id] = {score, total: st.qs.length, at: Date.now()}; save("sha-assess", best);
    rerender();
  });

  /* ---------- Get work: platforms → openings page ---------- */
  const KIND = {
    jobs:["linkedinjobs","naukri","indeed","wwr","remoteok","wellfound","apna","internshala"],
    market:["upwork","fiverr","freelancer","contra","pph","truelancer","toptal","refrens","codementor","voices","proz"],
    sell:["gumroad","etsy","payhip","lemon","topmate","superprofile","cosmofeed","instamojo","graphy","printrove","spring","redbubble","amazonin","flipkart","meesho","envato","creativemarket","adobestock","shutterstock","lottie","notionmkt","canvacreators","chromestore","producthunt","kdp","substack","beatstars","distrokid","n8nflows","amazonaff","earnkaro","shopify"],
    teach:["preply","italki","superprof","urbanpro","chegg"]
  };
  const kindOf = k => Object.keys(KIND).find(x => KIND[x].includes(k)) || "apply";
  P.indeed = P.indeed || ["Indeed India", "https://in.indeed.com"];
  INDIA_KEYS.add("indeed");
  const slug = q => q.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const SEARCH = {
    upwork: q => `https://www.upwork.com/nx/search/jobs/?q=${encodeURIComponent(q)}`,
    fiverr: q => `https://www.fiverr.com/search/gigs?query=${encodeURIComponent(q)}`,
    linkedinjobs: q => `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(q)}&location=India`,
    naukri: q => `https://www.naukri.com/${slug(q)}-jobs`,
    indeed: q => `https://in.indeed.com/jobs?q=${encodeURIComponent(q)}&l=India`,
    wwr: q => `https://weworkremotely.com/remote-jobs/search?term=${encodeURIComponent(q)}`,
    remoteok: q => `https://remoteok.com/remote-${slug(q)}-jobs`,
    etsy: q => `https://www.etsy.com/search?q=${encodeURIComponent(q)}`,
    gumroad: q => `https://gumroad.com/discover?query=${encodeURIComponent(q)}`
  };
  const rolesOf = h => [...new Set([shortName(h).toLowerCase(), ...trackOf(h).roles])].slice(0, 3);
  function platformsOf(h){
    const own = h.where.filter(w => typeof w === "string" && P[w]);
    const boards = ["services","ai","teach"].includes(h.cat) || h.cat === "hybrid" ? ["indeed","linkedinjobs","naukri"] : [];
    return [...new Set([...boards, ...own])];
  }
  const KIND_LABEL = {jobs:"Job board", market:"Freelance marketplace", sell:"Sell your work", teach:"Teaching platform", apply:"Apply or sign up"};
  function workHtml(h){
    const plats = platformsOf(h), posts = h.where.filter(w => typeof w !== "string");
    return `<h2>Where to find paying work</h2>
      <p class="muted" style="margin:-4px 0 16px">Open a platform to see current openings for ${esc(shortName(h).toLowerCase())}.</p>
      <div class="platgrid">${plats.map(k => `<a class="plat" href="#jobs-${h.id}--${k}">
        <span class="kind">${KIND_LABEL[kindOf(k)]}</span><b>${esc(P[k][0])}</b>${INDIA_KEYS.has(k) ? `<span class="tag india" style="align-self:flex-start">India</span>` : ""}<span class="go">See openings →</span></a>`).join("")}</div>
      ${posts.length ? `<span class="eyebrow" style="margin-top:22px">People asking for help right now</span><ul class="links">${posts.map(([n,u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)} ↗</a><span class="tag">Live search</span></li>`).join("")}</ul>` : ""}
      <div class="statement" style="margin-top:18px"><span class="eyebrow">Getting paid</span><p style="color:var(--muted)">${esc(h.pay)}</p></div>`;
  }
  const TIPS = {
    jobs:["Filter for remote, part-time or contract roles.","Tailor your CV's top line to the role's title.","Apply within 48 hours of a posting; early applicants get read first."],
    market:["Complete your profile with 3 portfolio samples before applying.","Send short proposals that mention the client's exact problem.","Start with small fixed-price jobs to earn your first reviews."],
    sell:["Look at the best-sellers in your niche before you make anything.","Use clear titles and real screenshots or photos.","Promote every listing on social media; marketplaces rarely sell by themselves."],
    teach:["Record a friendly 1-minute intro video.","Price a little lower at first to collect reviews.","Offer a free or discounted trial lesson."],
    apply:["Read the eligibility rules for India before signing up.","Never pay a fee to join or to get work.","Keep your profile complete; it decides how much work you're offered."]
  };
  window.viewJobs = function(arg){
    const [hid, k] = arg.split("--"), h = byId(hid);
    if (!h || !P[k]) return `<div class="glass empty"><p>We couldn't find that platform.</p><a class="pill glass" href="#explore">Browse hustles</a></div>`;
    const [name, home] = P[k], kind = kindOf(k), roles = rolesOf(h);
    const live = k === "indeed" && !document.documentElement.classList.contains("standalone");
    if (live) setTimeout(() => loadLive(h, roles[0]), 0);
    return `<div class="journey">
      <div class="crumbs"><a href="#hustle-${h.id}">${esc(h.name)}</a><span>/</span><span style="color:var(--ink)">${esc(name)}</span></div>
      <section class="glass jpanel">
        <span class="eyebrow">${KIND_LABEL[kind]}${INDIA_KEYS.has(k) ? " · India" : ""}</span>
        <h1 class="bigname" style="margin-top:4px">${esc(name)}</h1>
        <p class="say" style="color:var(--muted)">Openings for ${esc(shortName(h).toLowerCase())}, live on ${esc(name)}.</p>
        ${live ? `<div id="liveJobs" class="livejobs"><p class="muted">Loading live openings from Indeed…</p></div>` : ""}
        <span class="eyebrow" style="margin-top:22px">${kind === "sell" ? "See what's selling" : kind === "teach" ? "Teach here" : "Search current openings"}</span>
        <ul class="links">${roles.map(q => { const u = SEARCH[k] ? SEARCH[k](q) : home;
          return `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(q.charAt(0).toUpperCase() + q.slice(1))} on ${esc(name)} ↗</a><span class="tag">${SEARCH[k] ? "Live results" : "Opens site"}</span></li>`; }).join("")}</ul>
        <a class="pill warm" style="margin-top:16px" href="${esc(home)}" target="_blank" rel="noopener">Open ${esc(name)} ↗</a>
        <span class="eyebrow" style="margin-top:26px">Tips for ${esc(name)}</span>
        <ul class="points">${TIPS[kind].map((t,i) => `<li style="--i:${i}"><i>${i+1}</i><div><span style="color:var(--ink)">${esc(t)}</span></div></li>`).join("")}</ul>
      </section>
      <div class="jend"><a class="pill glass" href="#hustle-${h.id}">← Back to ${esc(h.name)}</a></div>
    </div>`;
  };

  /* Live Indeed openings, through the viewer's own Indeed connector (Claude version only) */
  function parseIndeed(text){
    return String(text).split(/\*\*Job Title:\*\*/).slice(1).map(b => {
      const f = re => ((b.match(re) || [])[1] || "").trim();
      return {title: f(/^\s*([^\n]+)/), company: f(/\*\*Company:\*\*\s*([^\n]+)/), location: f(/\*\*Location:\*\*\s*([^\n]+)/),
        posted: f(/\*\*Posted on:\*\*\s*([^\n]+)/), type: f(/\*\*Job Type:\*\*\s*([^\n]+)/), url: f(/\*\*View Job URL:\*\*\s*(\S+)/)};
    }).filter(j => j.title && /^https:\/\//.test(j.url));
  }
  function payloadText(p){
    if (typeof p === "string") return p;
    if (p && typeof p.result === "string") return p.result;
    if (p && Array.isArray(p.content)) return p.content.map(c => c && c.text || "").join("\n");
    return JSON.stringify(p || "");
  }
  async function loadLive(h, query){
    const el = document.getElementById("liveJobs"); if (!el) return;
    const mcp = window.claude && window.claude.use ? await window.claude.use("mcp").catch(() => null) : null;
    if (!mcp){ el.innerHTML = `<p class="muted">Live openings appear here when your Indeed connector is connected in Claude. Use the search links below meanwhile.</p>`; return; }
    try {
      const res = await mcp.callTool("Indeed", "search_jobs", {search: query, location: "remote", country_code: "IN"});
      const jobs = parseIndeed(payloadText(res && res.payload !== undefined ? res.payload : res));
      const box = document.getElementById("liveJobs"); if (!box) return;
      box.innerHTML = jobs.length ? `<span class="eyebrow">Live on Indeed now · ${jobs.length} openings</span><ul class="jobs">${jobs.map(j => `<li><a href="${esc(j.url)}" target="_blank" rel="noopener"><b>${esc(j.title)}</b><span>${esc(j.company)} · ${esc(j.location)}${j.type ? " · " + esc(j.type) : ""}</span>${j.posted ? `<small>Posted ${esc(j.posted)}</small>` : ""}</a></li>`).join("")}</ul>`
        : `<p class="muted">No live openings found for "${esc(query)}" right now. Try the searches below.</p>`;
    } catch (err) {
      const box = document.getElementById("liveJobs");
      if (box) box.innerHTML = `<p class="muted">Couldn't load live openings${err && err.code ? " (" + esc(err.code) + ")" : ""}. Use the search links below.</p>`;
    }
  }

  window.Learn = { channelsHtml, scopeHtml, assessHtml, workHtml, trackOf, dataQuiz, TRACKS };
})();
