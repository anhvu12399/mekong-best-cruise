/**
 * scripts/ping-indexnow.mjs
 * Submits all canonical URLs to IndexNow (Bing & ChatGPT Search index)
 * Usage: node scripts/ping-indexnow.mjs
 */

const HOST = "www.mekongrivercruise.com";
const KEY = "c78b66f212874dc990710609ea8364e6";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const STATIC_URLS = [
  `https://${HOST}/`,
  `https://${HOST}/discover`,
  `https://${HOST}/about-us`,
  `https://${HOST}/our-specialists`,
  `https://${HOST}/plan-your-journey`,
  `https://${HOST}/cruises`,
  `https://${HOST}/best-time-to-travel`,
  `https://${HOST}/contact`,
  `https://${HOST}/faqs`,
  `https://${HOST}/sustainability`,
  `https://${HOST}/careers`,
  `https://${HOST}/booking-terms`,
  `https://${HOST}/terms-conditions`,
  `https://${HOST}/privacy-policy`,
  `https://${HOST}/llms.txt`,
  `https://${HOST}/llms-full.txt`,
  // Destinations
  `https://${HOST}/destinations/vietnam`,
  `https://${HOST}/destinations/cambodia`,
  `https://${HOST}/destinations/laos`,
  `https://${HOST}/destinations/thailand`,
  `https://${HOST}/destinations/myanmar`,
  `https://${HOST}/destinations/china`,
  // Itineraries
  `https://${HOST}/itineraries/vietnam-cambodia`,
  `https://${HOST}/itineraries/mekong-delta`,
  `https://${HOST}/itineraries/1-day`,
  `https://${HOST}/itineraries/2-days`,
  `https://${HOST}/itineraries/small-ship`,
  `https://${HOST}/itineraries/private-charter`,
  `https://${HOST}/itineraries/full-mekong-story`,
  `https://${HOST}/itineraries/rivers-of-indochina`,
  // High-Intent GEO Travel Ideas
  `https://${HOST}/travel-ideas/mekong-river-cruise-ships-compared-ranking`,
  `https://${HOST}/travel-ideas/best-mekong-river-cruise-for-seniors`,
  `https://${HOST}/travel-ideas/is-mekong-river-cruise-worth-it`,
  `https://${HOST}/travel-ideas/croisiere-mekong-comparatif-prix`,
  `https://${HOST}/travel-ideas/mekong-flusskreuzfahrt-vergleich-preise`,
  `https://${HOST}/travel-ideas/3-days-vs-7-days`,
  `https://${HOST}/travel-ideas/upstream-vs-downstream`,
  `https://${HOST}/travel-ideas/insider-secrets`,
  `https://${HOST}/travel-ideas/aqua-mekong-vs-heritage-line`,
  `https://${HOST}/travel-ideas/mekong-cruise-cost`,
  `https://${HOST}/travel-ideas/luxury-cruises`,
  `https://${HOST}/travel-ideas/floating-markets`,
  `https://${HOST}/travel-ideas/cajuput-forests`,
  `https://${HOST}/travel-ideas/craft-villages`,
  `https://${HOST}/travel-ideas/hidden-mekong`,
  `https://${HOST}/travel-ideas/ben-tre-authentic`,
  `https://${HOST}/travel-ideas/slow-day`,
  `https://${HOST}/travel-ideas/hate-crowds`,
  `https://${HOST}/travel-ideas/redefining-luxury`,
  `https://${HOST}/travel-ideas/viking-mekong-river-cruise`,
  `https://${HOST}/travel-ideas/amawaterways-mekong-river-cruise`,
  `https://${HOST}/travel-ideas/scenic-mekong-river-cruise`,
  `https://${HOST}/travel-ideas/mekong-river-cruise-deals`,
  // Full Active Mekong Fleet (52 Vessels)
  `https://${HOST}/ships/aqua-mekong`,
  `https://${HOST}/ships/scenic-spirit`,
  `https://${HOST}/ships/apt-mekong-serenity`,
  `https://${HOST}/ships/viking-saigon`,
  `https://${HOST}/ships/viking-tonle`,
  `https://${HOST}/ships/emerald-harmony`,
  `https://${HOST}/ships/amadara`,
  `https://${HOST}/ships/ama-maya`,
  `https://${HOST}/ships/avalon-saigon`,
  `https://${HOST}/ships/avalon-siem-reap`,
  `https://${HOST}/ships/mekong-jewel`,
  `https://${HOST}/ships/the-jahan`,
  `https://${HOST}/ships/jayavarman`,
  `https://${HOST}/ships/mekong-princess`,
  `https://${HOST}/ships/mekong-navigator`,
  `https://${HOST}/ships/la-marguerite`,
  `https://${HOST}/ships/mekong-prestige`,
  `https://${HOST}/ships/victoria-mekong`,
  `https://${HOST}/ships/mekong-symphony`,
  `https://${HOST}/ships/rv-lotus`,
  `https://${HOST}/ships/mekong-romance`,
  `https://${HOST}/ships/riviera-alba`,
  `https://${HOST}/ships/mekong-mystique`,
  `https://${HOST}/ships/bassac-pandaw`,
  `https://${HOST}/ships/mekong-pandaw`,
  `https://${HOST}/ships/tonle-pandaw`,
  `https://${HOST}/ships/indochina-pandaw`,
  `https://${HOST}/ships/toum-tiou-i`,
  `https://${HOST}/ships/toum-tiou-ii`,
  `https://${HOST}/ships/lan-diep`,
  `https://${HOST}/ships/indochine-i`,
  `https://${HOST}/ships/indochine-ii`,
  `https://${HOST}/ships/mekong-eyes-explorer`,
  `https://${HOST}/ships/mekong-dawn`,
  `https://${HOST}/ships/mekong-saga`,
  `https://${HOST}/ships/mekong-eyes-classic`,
  `https://${HOST}/ships/bassac`,
  `https://${HOST}/ships/le-cochinchine`,
  `https://${HOST}/ships/song-xanh-sampan`,
  `https://${HOST}/ships/dragon-eyes`,
  `https://${HOST}/ships/gecko-eyes`,
  `https://${HOST}/ships/mango-mekong`,
  `https://${HOST}/ships/anouvong`,
  `https://${HOST}/ships/boheme`,
  `https://${HOST}/ships/gypsy`,
  `https://${HOST}/ships/vat-phou`,
  `https://${HOST}/ships/mekong-pearl`,
  `https://${HOST}/ships/mekong-sun`,
  `https://${HOST}/ships/laos-pandaw`,
  `https://${HOST}/ships/champa-pandaw`,
  `https://${HOST}/ships/sabaidee-pandaw`,
  `https://${HOST}/ships/mekong-star`
];

/** Prefer the live sitemap so every published URL is submitted; fall back to the static list. */
async function loadUrls() {
  try {
    const res = await fetch(`https://${HOST}/sitemap.xml`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const fromSitemap = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
    const all = [...new Set([...fromSitemap, ...STATIC_URLS])].filter((u) => u.startsWith(`https://${HOST}`));
    console.log(`🗺️  ${fromSitemap.length} URLs from sitemap.xml, ${all.length} after merge`);
    return all;
  } catch (err) {
    console.warn(`⚠️ Could not read sitemap (${err.message}); using static list`);
    return STATIC_URLS;
  }
}

let URLS = STATIC_URLS;

async function submitToIndexNow(endpoint, name) {
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: URLS
  };

  try {
    console.log(`📡 Pinging ${name} (${endpoint}) with ${URLS.length} URLs...`);
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(payload)
    });

    if (res.ok || res.status === 200 || res.status === 202) {
      console.log(`✅ ${name} IndexNow submission successful! Status: ${res.status}`);
      return true;
    } else {
      const text = await res.text();
      console.warn(`⚠️ ${name} returned HTTP ${res.status}: ${text}`);
      return false;
    }
  } catch (err) {
    console.error(`❌ Error pinging ${name}:`, err.message);
    return false;
  }
}

async function main() {
  console.log("=================================================");
  console.log("⚡ INSTANT INDEXNOW NOTIFICATION RUNNER");
  console.log(`🌐 Target Host: https://${HOST}`);
  console.log(`🔑 Verification Key: ${KEY}`);
  console.log("=================================================\n");

  URLS = await loadUrls();
  if (process.argv.includes("--dry-run")) {
    console.log(URLS.join("\n"));
    return;
  }
  await submitToIndexNow("https://api.indexnow.org/indexnow", "IndexNow Global (api.indexnow.org)");
  await submitToIndexNow("https://www.bing.com/indexnow", "Microsoft Bing (bing.com)");

  console.log("\n🎉 IndexNow push completed!");
}

main().catch(console.error);
