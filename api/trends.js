/* Vercel serverless function: live skill trends for the whole site.
   GET /api/trends
   Built from Wikipedia pageviews and Hacker News mentions (see trends-core.js). No API keys needed.
   Vercel's edge keeps each result for 3 hours and then rebuilds it in the background, so the
   trends update themselves several times a day while the free data sources get only a few calls. */
const { compute } = require("../trends-core.js");

const UA = "SideHustleAtlas/1.0 (https://side-hustle-atlas.vercel.app; skill trends widget)";
async function fetchJson(url){
  const r = await fetch(url, { headers: { "User-Agent": UA, "Api-User-Agent": UA, "Accept": "application/json" } });
  if (!r.ok) throw new Error(String(r.status));
  return r.json();
}

module.exports = async (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  try {
    const data = await compute(fetchJson);
    if (!data.skills.length) throw new Error("no_data");
    res.setHeader("Cache-Control", "public, s-maxage=10800, stale-while-revalidate=86400");
    res.end(JSON.stringify(data));
  } catch (e) {
    res.statusCode = 502;
    res.setHeader("Cache-Control", "no-store");
    res.end(JSON.stringify({ error: "trends_unavailable" }));
  }
};
