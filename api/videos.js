/* Vercel serverless function: relevant videos from one YouTube channel.
   GET /api/videos?handle=CaseyFaris&q=video+editing+color+grading
   Needs the environment variable YOUTUBE_API_KEY (YouTube Data API v3). The key never reaches the browser.
   Quota care: the channel's latest uploads cost 1 unit and are filtered by the query's words; the 100-unit
   search is used only when too few uploads match. Responses are cached at Vercel's edge for a day. */

/* Only the channels the site lists can be looked up, so the key can't be used for anything else */
const ALLOWED = new Set(["JustinOdisho","CaseyFaris","PremiereGal","SchoolofMotion","BlenderGuru","Ducky3D","SatoriGraphics","thefutur","canva",
  "DesignCourse","FluxAcademy","Figma","piximperfect","PeterMcKinnon","SeanTucker","freecodecamp","CodeWithHarry","Fireship","AlexTheAnalyst",
  "LeilaGharani","KevinStratvert","AlexCattoni","JustinWelsh","aliabdaal","neilpatel","AhrefsCom","SurfsidePPC","nateherk","LiamOttley","n8n-io",
  "CuriousRefuge","mreflow","DeepLearningAI","anthropic-ai","GoogleCloudTech","ThinkMediaTV","ColinandSamir","creatorinsider","WholesaleTed",
  "Shopify","ThinkSchool","Upwork","fiverr","warikoo","preply","Skillshare","CARachanaRanade","LabourLawAdvisor","BoothJunkie","andrewhuang",
  "JeffNippard","yogawithadriene","FitTuber","NahamSec","LiveOverflow"]);
const API = "https://www.googleapis.com/youtube/v3/";
const STOP = new Set(["with","from","your","that","this","for","and","the","how","into","beginner","tutorial","tips","basics"]);

async function yt(path, params){
  const url = API + path + "?" + new URLSearchParams({...params, key: process.env.YOUTUBE_API_KEY});
  const r = await fetch(url);
  if (!r.ok) throw new Error("youtube_" + r.status);
  return r.json();
}
const shape = (id, s) => ({
  id, title: s.title, published: s.publishedAt,
  thumb: (s.thumbnails && (s.thumbnails.medium || s.thumbnails.default) || {}).url || `https://i.ytimg.com/vi/${id}/mqdefault.jpg`
});

module.exports = async (req, res) => {
  const handle = String(req.query.handle || "");
  const q = String(req.query.q || "").slice(0, 200);
  const max = Math.min(8, Math.max(1, parseInt(req.query.max, 10) || 6));
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (!process.env.YOUTUBE_API_KEY){ res.statusCode = 503; return res.end(JSON.stringify({error: "not_configured"})); }
  if (!ALLOWED.has(handle)){ res.statusCode = 400; return res.end(JSON.stringify({error: "unknown_channel"})); }
  try {
    const ch = await yt("channels", {part: "contentDetails", forHandle: "@" + handle});
    const item = ch.items && ch.items[0];
    if (!item){ res.statusCode = 404; return res.end(JSON.stringify({error: "channel_not_found"})); }
    const uploads = item.contentDetails.relatedPlaylists.uploads;
    const pl = await yt("playlistItems", {part: "snippet", playlistId: uploads, maxResults: 50});
    const all = (pl.items || []).filter(i => i.snippet && i.snippet.resourceId && i.snippet.title !== "Private video")
      .map(i => shape(i.snippet.resourceId.videoId, i.snippet));
    const words = [...new Set(q.toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length > 2 && !STOP.has(w)))];
    let videos = words.length ? all.filter(v => words.some(w => v.title.toLowerCase().includes(w))) : all;
    if (videos.length < 3 && words.length){
      const s = await yt("search", {part: "snippet", channelId: item.id, q: words.slice(0, 4).join(" "), type: "video", order: "relevance", maxResults: max});
      const found = (s.items || []).map(i => shape(i.id.videoId, i.snippet));
      const seen = new Set(videos.map(v => v.id));
      videos = videos.concat(found.filter(v => !seen.has(v.id)));
    }
    if (!videos.length) videos = all;
    res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=604800");
    res.end(JSON.stringify({channelId: item.id, videos: videos.slice(0, max)}));
  } catch (e) {
    res.statusCode = 502;
    res.end(JSON.stringify({error: String(e.message || "upstream_error")}));
  }
};
