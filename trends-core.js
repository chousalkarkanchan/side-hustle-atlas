/* Live skill trends, shared by the server (api/trends.js) and the browser (trends.js).
   Signals, both free and public:
   - Wikipedia pageviews: how many people are reading about each skill, per day.
   - Hacker News: how many new stories mention it (tech skills only).
   For each skill it compares the latest day, week and month with the period just before,
   and tags it Hot, Rising, Steady or Cooling. Nothing here is hand-edited: it moves with the data. */
(function(root, factory){
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.TrendsCore = factory();
})(typeof self !== "undefined" ? self : this, function(){
  /* id, name, Wikipedia articles, Hacker News search (or ""), side hustles it drives */
  const SKILLS = [
    ["aivideo","AI video","Text-to-video_model","AI video",["aivideo","aiavatar","aidubbing"]],
    ["agents","AI agents & automation","AI_agent|N8n","AI agent",["agents","h-agents","ai","agenttemplates","finagent"]],
    ["vibe","Building apps with AI","Vibe_coding","vibe coding",["aibuild","microsaas","nocode"]],
    ["rag","AI chatbots & RAG","Retrieval-augmented_generation","RAG",["ragbots","llmdev","whatsappbots"]],
    ["prompts","Prompt engineering","Prompt_engineering","prompt engineering",["prompts","aitraining"]],
    ["aiimage","AI images","Text-to-image_model|Midjourney","image generation",["aiart","aiphotoshoot"]],
    ["voice","AI voice","Speech_synthesis","text to speech",["voiceagents","voiceover"]],
    ["geo","AI search optimisation (GEO)","Generative_engine_optimization","",["aicontent"]],
    ["annotate","AI training data","Labeled_data","",["annotate","rater"]],
    ["video","Video editing","Video_editing","",["video","h-video","motion"]],
    ["ugc","UGC & creator content","User-generated_content|YouTuber","",["ugc","creator","faceless","streaming"]],
    ["design","Graphic design","Graphic_design|Canva","",["design","h-design","templates","print"]],
    ["uiux","UI/UX design","User_experience_design","",["uiux","usertest"]],
    ["web","Web development","Web_development","web development",["web","appdev","themes"]],
    ["data","Data & Excel","Data_analysis|Microsoft_Excel","",["dataanalysis","finmodel","h-finance"]],
    ["seo","SEO","Search_engine_optimization","SEO",["seo","blog"]],
    ["social","Social media & influencer marketing","Social_media_marketing|Influencer_marketing","",["smm","linkedin","themepage"]],
    ["leads","Lead generation & email","Lead_generation|Email_marketing","",["leadgen","emailmkt","adsmgmt"]],
    ["ecom","E-commerce","Shopify|Dropshipping","Shopify",["shopify","dropship","socialshop","marketplace"]],
    ["pod","Print on demand","Print_on_demand","",["pod"]],
    ["affiliate","Affiliate marketing","Affiliate_marketing","",["affiliate"]],
    ["copy","Copywriting","Copywriting","",["writing","h-writer","newsletter","techwriting"]],
    ["threed","3D & Blender","Blender_(software)","Blender",["threed","cad"]],
    ["security","Bug bounty & security","Bug_bounty_program","bug bounty",["bugbounty","qa"]],
    ["podcast","Podcasting","Podcast","",["podcast","audioedit","audioseries"]]
  ].map(([id, name, wiki, hn, hustles]) => ({id, name, wiki: wiki.split("|"), hn, hustles}));

  const DAY = 864e5;
  const ymd = d => d.toISOString().slice(0, 10).replace(/-/g, "");
  const sum = a => a.reduce((x, y) => x + y, 0);
  const median = a => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length ? (s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2) : 0; };
  const pct = (cur, prev) => prev > 0 ? Math.round((cur - prev) / prev * 100) : null;

  /* Minimum readers in the earlier period before a % change counts: tiny numbers swing wildly */
  const MIN = {day: 60, week: 400, month: 1500};
  const tagOf = (chg, win) => {
    if (chg == null) return "Steady";
    const hot = win === "day" ? 35 : win === "week" ? 20 : 25, up = win === "day" ? 12 : 6, down = win === "day" ? -15 : -10;
    return chg >= hot ? "Hot" : chg >= up ? "Rising" : chg <= down ? "Cooling" : "Steady";
  };

  /* fetchJson(url) -> parsed JSON. The caller supplies it so the server can set a User-Agent. */
  async function compute(fetchJson, now = Date.now()){
    const end = new Date(now - DAY), start = new Date(now - 61 * DAY);    // Wikipedia data runs to yesterday
    const wikiOne = async t => {
      try {
        const j = await fetchJson(`https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/en.wikipedia/all-access/user/${encodeURIComponent(t)}/daily/${ymd(start)}/${ymd(end)}`);
        return (j.items || []).map(i => ({d: i.timestamp.slice(0, 8), v: i.views}));
      } catch(e){ return null; }
    };
    const hnCount = async (q, from, to) => {
      try {
        const j = await fetchJson(`https://hn.algolia.com/api/v1/search?query=${encodeURIComponent('"' + q + '"')}&tags=story&hitsPerPage=0&numericFilters=${encodeURIComponent(`created_at_i>${Math.floor(from / 1000)},created_at_i<=${Math.floor(to / 1000)}`)}`);
        return j.nbHits || 0;
      } catch(e){ return null; }
    };

    /* Wikipedia, a few at a time to stay polite */
    const titles = [...new Set(SKILLS.flatMap(s => s.wiki))], series = {};
    for (let i = 0; i < titles.length; i += 6)
      await Promise.all(titles.slice(i, i + 6).map(async t => { series[t] = await wikiOne(t); }));

    const t = now, W = 7 * DAY, M = 30 * DAY;
    const out = [];
    for (const s of SKILLS){
      /* daily totals across the skill's articles */
      const byDay = {};
      s.wiki.forEach(a => (series[a] || []).forEach(p => byDay[p.d] = (byDay[p.d] || 0) + p.v));
      const days = Object.keys(byDay).sort(), v = days.map(d => byDay[d]);
      /* a typical day times the number of days: one viral spike can't swing a whole week or month */
      const last = (n, skip = 0) => Math.round(median(v.slice(Math.max(0, v.length - n - skip), v.length - skip)) * n);
      const wiki = v.length >= 60 ? {
        day:   {cur: v[v.length - 1], prev: v[v.length - 8]},             // same weekday a week earlier
        week:  {cur: last(7), prev: last(7, 7)},
        month: {cur: last(30), prev: last(30, 30)},
        spark: v.slice(-30)
      } : null;

      let hn = null;
      if (s.hn){
        const [d1, d0, w1, w0, m1, m0] = await Promise.all([
          hnCount(s.hn, t - DAY, t), hnCount(s.hn, t - 8 * DAY, t - 7 * DAY),
          hnCount(s.hn, t - W, t), hnCount(s.hn, t - 2 * W, t - W),
          hnCount(s.hn, t - M, t), hnCount(s.hn, t - 2 * M, t - M)]);
        if ([d1, d0, w1, w0, m1, m0].every(x => x != null))
          hn = {day: {cur: d1, prev: d0}, week: {cur: w1, prev: w0}, month: {cur: m1, prev: m0}};
      }

      const win = {};
      for (const k of ["day", "week", "month"]){
        const parts = [];
        const wp = wiki && wiki[k].prev >= MIN[k] ? pct(wiki[k].cur, wiki[k].prev) : null;
        if (wp != null && wp <= 200 && wp >= -70) parts.push([wp, 0.7]);   // bigger jumps are almost always bot traffic, not people
        if (parts.length && hn && hn[k].prev >= (k === "day" ? 5 : k === "week" ? 12 : 30)) parts.push([pct(hn[k].cur, hn[k].prev), 0.3]);
        const w = sum(parts.map(p => p[1]));
        const chg = parts.length ? Math.round(sum(parts.map(([c, x]) => c * x)) / w) : null;
        win[k] = {chg, tag: tagOf(chg, k), readers: wiki ? wiki[k].cur : null, posts: hn ? hn[k].cur : null};
      }
      if (!wiki) continue;                      // Hacker News alone is too jumpy to rank on
      out.push({id: s.id, name: s.name, hustles: s.hustles, wiki: s.wiki, spark: wiki ? wiki.spark : [], ...win});
    }
    return {
      updated: new Date(now).toISOString(),
      dataTo: end.toISOString().slice(0, 10),
      sources: [["Wikipedia pageviews", "https://pageviews.wmcloud.org/"], ["Hacker News (Algolia search)", "https://hn.algolia.com/"]],
      skills: out
    };
  }

  return {SKILLS, compute, tagOf};
});
