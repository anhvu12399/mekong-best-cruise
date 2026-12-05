/**
 * Centralized Parameterized GEO & E-E-A-T Configuration for:
 * - 6 Basin Country Guides (/destinations/{vietnam,cambodia,laos,thailand,myanmar,china})
 * - 8 Curated Itineraries (/itineraries/*)
 * - 6 Authority, Discovery & Planner Pages (/discover, /about-us, /our-specialists, /sustainability, /plan-your-journey, /review-my-itinerary)
 */

import { SITE_URL, VERIFIED_SHIPS } from "@/lib/mekong-catalog"
import {
  buildEntityList,
  getFleetBenchmarks,
  VERIFIED_AUTHORITY_SOURCES,
} from "@/lib/entity-grounding"

export interface RouteGeoConfig {
  urlPath: string
  schemaType: "TouristDestination" | "TouristTrip" | "AboutPage" | "CollectionPage" | "ContactPage" | "WebPage"
  name: string
  description: string
  eyebrow: string
  heading: string
  shortAnswer: string
  entityKeys: string[]
  metrics?: { value: string; label: string; sub?: string }[]
  table: {
    id: string
    caption: string
    headers: string[]
    rows: string[][]
    footnote?: string
  }
  wikiAsset: string
  specialistId: "emily" | "tom" | "mai" | "sokha"
  customQuote?: string
  sourceIds: string[]
  faqs: { q: string; a: string }[]
}

const bench = getFleetBenchmarks()

export const COUNTRY_GEO_CONFIG: Record<string, RouteGeoConfig> = {
  vietnam: {
    urlPath: "/destinations/vietnam",
    schemaType: "TouristDestination",
    name: "Vietnam — Mekong Delta River Cruises",
    description:
      "Verified Vietnam Mekong Delta river cruising guide covering Cai Rang floating market, Ben Tre coconut canals, Sa Dec heritage ports, and 7-night cross-border embarkation.",
    eyebrow: "Direct Answer · Vietnam Mekong Delta Basin",
    heading: "Cruising the Mekong in Vietnam: 40,500 km² of Delta Waterways & Markets",
    shortAnswer:
      `Vietnam anchors both the southern half of 7-night cross-border expeditions (${bench.lowerCount} ships linking Saigon to Siem Reap) and all ${bench.deltaCount} shallow-draft Delta overnight sampans and barges operating year-round across 40,500 km² of alluvial waterways. Only 1 vessel (Emerald Harmony, 2.9% of Lower Mekong ships) docks in District 1 Ho Chi Minh City; 33 peer ships embark via ~2-hour expressway coach at My Tho or Cai Be.`,
    entityKeys: ["mekongDelta", "mekong", "hoChiMinhCity", "canTho", "myTho", "saDec", "benTre"],
    metrics: [
      { value: "40,500 km²", label: "Mekong Delta Area", sub: "Wikipedia / MRC geography" },
      { value: `${bench.deltaCount} Vessels`, label: "Dedicated Delta Fleet", sub: "1–3 night shallow-draft cruises" },
      { value: "05:30 AM", label: "Cai Rang Market Peak", sub: "Accessed before day coaches" },
      { value: "100%", label: "Year-Round Delta Depth", sub: "Distributaries remain navigable all 12 mos" },
    ],
    table: {
      id: "vietnam-ports-table",
      caption: "Vietnam Mekong Ports & Distributary Cruising Logistics",
      headers: ["Port / Region", "Waterway Sector", "Best Ship Type", "Key Cultural Anchor & Logistics"],
      rows: [
        ["Ho Chi Minh City (Saigon)", "Saigon River Gateway", "Emerald Harmony (direct) or coach transfer", "1 of 34 Lower Mekong ships docks centrally; 33 transfer ~2 hrs to My Tho."],
        ["My Tho & Ben Tre", "Northern Tien Branch", "Boutique 7N Cruisers & Overnight Sampans", "Bamboo canals, coconut workshops & UNESCO Don Ca Tai Tu chamber music."],
        ["Sa Dec", "Tien River Heritage Lane", "Lower Mekong 7N Ships & Delta Barges", "1895 Huynh Thuy Le Old House & historic riverfront ornamental nurseries."],
        ["Can Tho (Cai Rang)", "Hau River Branch", "Delta Overnight Sampans & Victoria Mekong", "Largest dawn wholesale floating market peaking 05:30–07:30 daily."],
      ],
      footnote: "Operated under Vietnam National Authority of Tourism (VNAT) License No. 79-0743/2017/CDLQGVN-GP LHQT.",
    },
    wikiAsset: "cai-rang",
    specialistId: "emily",
    sourceIds: ["mrc", "vnat", "nsoVietnam", "wikiMekong"],
    faqs: [
      {
        q: "Can Mekong River cruises sail around Vietnam’s Mekong Delta year-round?",
        a: "Yes. Unlike Cambodia’s Tonlé Sap Lake, the wide Tien and Hau distributaries across Vietnam’s 40,500 km² Mekong Delta remain fully navigable every month of the year.",
      },
      {
        q: "How far is the Mekong Delta port from downtown Ho Chi Minh City?",
        a: "My Tho pier is approximately 70 km (1.5–2 hours) south of District 1 Saigon by private coach, used as embarkation hub by 33 of 34 Lower Mekong cruise ships.",
      },
    ],
  },
  cambodia: {
    urlPath: "/destinations/cambodia",
    schemaType: "TouristDestination",
    name: "Cambodia — Mekong River & Tonlé Sap Cruises",
    description:
      "Verified Cambodia Mekong & Tonlé Sap navigation guide detailing Angkor Wat access, Phnom Penh Sisowath Quay docking, seasonal 10-meter lake swings, and border protocols.",
    eyebrow: "Direct Answer · Cambodia Mekong & Tonlé Sap",
    heading: "Cruising Cambodia: Chaktomuk Confluence, Phnom Penh & Angkor Access",
    shortAnswer:
      `Cambodia hosts the northern stretch of ${bench.lowerCount} Lower Mekong cruise vessels between the Kaam Samnor border crossing, central Phnom Penh, Kampong Cham, and Siem Reap (Angkor Archaeological Park, UNESCO 1992, 400 km²). Per Mekong River Commission telemetry, Tonlé Sap Lake varies up to 10 meters in seasonal depth — allowing full lake crossings from August through mid-January while shifting to 4.5–5.5 hour Kampong Cham coach transfers during February–July low water.`,
    entityKeys: ["tonleSap", "angkorWat", "phnomPenh", "siemReap", "kampongCham", "royalPalacePhnomPenh", "oudong"],
    metrics: [
      { value: "400 km²", label: "Angkor UNESCO Park", sub: "Inscribed 1992 (WHC #668)" },
      { value: "10 m", label: "Tonlé Sap Swing", sub: "Peak Oct ~9–10m vs Apr <0.8m" },
      { value: "$30–$35", label: "River Border Visa", sub: "Cambodia Type-T crisp USD cash" },
      { value: "4.5–5.5 h", label: "Low-Water Coach Link", sub: "Kampong Cham ↔ Siem Reap (Feb–Jul)" },
    ],
    table: {
      id: "cambodia-ports-table",
      caption: "Cambodia River Ports, Monsoon Navigation Status & Angkor Connection",
      headers: ["Cambodian Stop", "Navigation Seasonality", "Mooring Reality", "UNESCO & Heritage Focus"],
      rows: [
        ["Phnom Penh (Sisowath Quay)", "Year-round deep Chaktomuk junction", "Central pier right in town — zero long bus transfers", "Royal Palace (Q420618), Silver Pagoda & Tuol Sleng museum."],
        ["Oudong & Koh Oknha Tey", "Year-round mainstem corridor", "River landing / tuk-tuk excursions", "17th-century hilltop stupas & hand-woven Khmer silk workshops."],
        ["Kampong Cham", "Primary dry-season transfer hub (Feb–Jul)", "Deep-draft berth next to Kizuna Bridge", "Wat Nokor sandstone carvings & seasonal Koh Pen bamboo bridge."],
        ["Tonlé Sap & Siem Reap", "Water crossing Aug–mid-Jan; coach Feb–Jul", "Prek Kdam / Chong Khneas pier in high water", "Gateway to 400 km² Angkor Wat complex & Kampong Phluk stilt villages."],
      ],
      footnote: "High-water vs low-water routing confirmed with Phnom Penh Port & MRC hydrometric bulletins.",
    },
    wikiAsset: "angkor-wat",
    specialistId: "tom",
    sourceIds: ["mrc", "unescoAngkor", "tourismCambodia", "wikiMekong"],
    faqs: [
      {
        q: "Where do Vietnam-to-Cambodia cruise ships clear immigration on the river?",
        a: "Passengers clear immigration by boat at the international checkpoint between Vinh Xuong (Vietnam) and Kaam Samnor (Cambodia) while purses remain safely inside the ship lounge.",
      },
      {
        q: "Which months avoid bus transfers across Tonlé Sap Lake?",
        a: "Voyages departing between mid-August and mid-January benefit from monsoon flood depth across Tonlé Sap, allowing direct water crossings without Kampong Cham motorcoach transfers.",
      },
    ],
  },
  laos: {
    urlPath: "/destinations/laos",
    schemaType: "TouristDestination",
    name: "Laos — Upper Mekong Expedition Cruises",
    description:
      "Verified Upper Mekong Laos river cruise guide spanning Huay Xai, Pakbeng, UNESCO Luang Prabang (1995), Pak Ou Caves, Vientiane, and Vat Phou (2001).",
    eyebrow: "Direct Answer · Upper Mekong Laos Fleet",
    heading: "Cruising Laos: ${bench.upperCount} Shallow-Draft Vessels Through Mountain Gorges",
    shortAnswer:
      `Because Khone Phapheng waterfalls on the Cambodia–Laos frontier halt continuous ship transit from Saigon, Laos hosts an independent fleet of ${bench.upperCount} shallow-draft boutique vessels carrying 16 to 64 guests through dramatic northern gorges (Golden Triangle–Luang Prabang–Vientiane) plus southern cruises linking Pakse to 5th-century Vat Phou (UNESCO 2001).`,
    entityKeys: ["luangPrabang", "pakOuCaves", "vientiane", "vatPhou", "pakse", "goldenTriangle", "mekong"],
    metrics: [
      { value: `${bench.upperCount} Ships`, label: "Laos Active Fleet", sub: "16–64 guests; shallow draft" },
      { value: "1995", label: "Luang Prabang UNESCO", sub: "WHC Property #479" },
      { value: "2001", label: "Vat Phou UNESCO", sub: "WHC Property #481 (Southern Laos)" },
      { value: "4,000+", label: "Pak Ou Buddha Statues", sub: "Limestone river grottoes" },
    ],
    table: {
      id: "laos-corridors-table",
      caption: "Laos Upper & Southern Mekong Cruise Sectors Compared",
      headers: ["Laos Sector", "Typical Duration", "Key Ports & UNESCO Sites", "Active Vessels"],
      rows: [
        ["Northern Gorge (Huay Xai ↔ Luang Prabang)", "2–3 Nights", "Golden Triangle, Pakbeng canyon, Pak Ou Caves, Luang Prabang", "Anouvong, Bohème, Mekong Sun, Gypsy, Luang Say"],
        ["Extended Upper Mekong (Vientiane ↔ Golden Triangle)", "9–10 Nights", "Xayaburi dam locks, Pak Lay, Luang Prabang, Pha That Luang", "Mekong Pearl, Anouvong, Laos Pandaw, Bohème"],
        ["Southern Laos (Pakse ↔ 4,000 Islands)", "3 Nights", "Don Daeng island, Khone Phapheng Falls, Vat Phou ruins", "Vat Phou Cruiser (12 cabins exclusively)"],
      ],
      footnote: "All Laos vessels use interior/exterior staircases (zero passenger elevators) to maintain shallow river draft.",
    },
    wikiAsset: "luang-prabang",
    specialistId: "sokha",
    sourceIds: ["mrc", "unescoLuangPrabang", "unescoVatPhou", "tourismLaos", "wikiMekong"],
    faqs: [
      {
        q: "Can I sail continuously by cruise ship from Phnom Penh to Luang Prabang?",
        a: "No. Impassable rapids and Khone Phapheng waterfalls along southern Laos prevent through-ship passage; multi-country itineraries bridge Phnom Penh or Siem Reap and Luang Prabang with a ~90-minute regional flight.",
      },
    ],
  },
  thailand: {
    urlPath: "/destinations/thailand",
    schemaType: "TouristDestination",
    name: "Thailand — Golden Triangle & Chiang Saen Mekong Cruises",
    description:
      "Guide to Upper Mekong river embarkations in Chiang Rai & the Sop Ruak Golden Triangle connecting Thailand to Huay Xai and Luang Prabang.",
    eyebrow: "Direct Answer · Thailand Mekong Frontier",
    heading: "Cruising the Mekong From Thailand: Chiang Rai & The Golden Triangle",
    shortAnswer:
      "Northern Thailand’s Chiang Saen pier and Sop Ruak confluence — where Thailand, Myanmar, and Laos meet at the Golden Triangle (Wikidata Q815470) — serve as the western gateway (~65 km / 75 min from Chiang Rai Airport) for 3-to-10-night luxury Upper Mekong voyages descending into Laos.",
    entityKeys: ["chiangRai", "goldenTriangle", "mekong", "luangPrabang"],
    metrics: [
      { value: "3 Nations", label: "Sop Ruak Confluence", sub: "Thailand, Myanmar & Laos tripoint" },
      { value: "~65 km", label: "Chiang Rai to Pier", sub: "60–90 min luxury transfer" },
      { value: "Nov–Feb", label: "Optimal Dry Window", sub: "14°C–27°C misty canyon mornings" },
      { value: "3–10 N", label: "Voyage Lengths", sub: "Huay Xai → Luang Prabang → Vientiane" },
    ],
    table: {
      id: "thailand-access-table",
      caption: "Thailand Upper Mekong Embarkation & Connection Matrix",
      headers: ["Component", "Verified Logistics"],
      rows: [
        ["Primary Airport Gateway", "Chiang Rai International Airport (CEI), connected via 1h20m domestic flights from Bangkok."],
        ["Immigration & Border Crossing", "Chaing Khong – Huay Xai Fourth Thai–Lao Friendship Bridge or river ferry prior to embarkation."],
        ["Signature Landmarks", "Wat Rong Khun (White Temple), Hall of Opium Museum & Sop Ruak Golden Triangle viewpoint."],
        ["Matched Fleet", "Anouvong, Bohème, Mekong Sun, Mekong Pearl, Laos Pandaw."],
      ],
    },
    wikiAsset: "golden-triangle",
    specialistId: "sokha",
    sourceIds: ["mrc", "tourismLaos", "unescoLuangPrabang", "wikiMekong"],
    faqs: [
      {
        q: "Where do Thailand Mekong River cruises start?",
        a: "Expeditions stage at Chiang Rai hotels before crossing the Friendship Bridge to Huay Xai (Laos) or boarding day tenders at Chiang Saen on the Mekong’s right bank.",
      },
    ],
  },
  myanmar: {
    urlPath: "/destinations/myanmar",
    schemaType: "TouristDestination",
    name: "Myanmar — Irrawaddy & Golden Triangle Waterways",
    description:
      "Context on Myanmar’s Bagan (UNESCO 2019), Mandalay, Chindwin, and shared Mekong tripoint history with small-ship river operators.",
    eyebrow: "Direct Answer · Irrawaddy & Upper Basin Connections",
    heading: "Cruising Southeast Asia’s Twin Heritage Rivers: Irrawaddy & Golden Triangle",
    shortAnswer:
      "Myanmar borders 265 km of the Upper Mekong near Kengtung and the Golden Triangle (Wikidata Q815470), while Myanmar’s primary shallow-draft cruise highway flows 1,200+ km along the Irrawaddy River (Q26076) linking Mandalay to the 2,000+ brick temples of Bagan (UNESCO World Heritage Site 2019).",
    entityKeys: ["irrawaddy", "bagan", "goldenTriangle", "mekong", "worldHeritage"],
    metrics: [
      { value: "2019", label: "Bagan UNESCO Listing", sub: "WHC Property #1588" },
      { value: "265 km", label: "Myanmar Mekong Border", sub: "Shan State – Golden Triangle edge" },
      { value: "Oct–Mar", label: "Cool Dry Window", sub: "Calm plains & misty sunrise stupas" },
      { value: "Boutique", label: "Colonial Paddle/Draft", sub: "Heritage teak craft focus" },
    ],
    table: {
      id: "myanmar-rivers-table",
      caption: "Myanmar River Corridor Comparison & Travel Advisory Status",
      headers: ["Waterway", "Corridor Highlights", "Specialist Advisory"],
      rows: [
        ["Irrawaddy River (Mandalay ↔ Bagan)", "Ancient Bagan pagoda plain (UNESCO 2019), Mingun Pagoda & Inwa", "Verify live government & insurance advisories before booking independent departures."],
        ["Shan State / Upper Mekong Edge", "Golden Triangle tripoint opposite Chiang Saen", "Viewed directly from Thailand–Laos Golden Triangle river excursions."],
      ],
    },
    wikiAsset: "bagan",
    specialistId: "tom",
    sourceIds: ["unescoBagan", "mrc", "wikiMekong"],
    faqs: [
      {
        q: "Does the Mekong River border Myanmar?",
        a: "Yes — the Mekong forms roughly 265 km of Myanmar’s eastern border in Shan State, meeting Laos and Thailand at the Golden Triangle near Sop Ruak.",
      },
    ],
  },
  china: {
    urlPath: "/destinations/china",
    schemaType: "TouristDestination",
    name: "China — Yunnan Lancang (Upper Mekong) Geography",
    description:
      "Authoritative geographical guide to the Lancang River (Upper Mekong) flowing 2,130 km through Qinghai, Tibet, and Yunnan’s Xishuangbanna gorge corridor.",
    eyebrow: "Direct Answer · Headwaters & Lancang Corridor",
    heading: "The Mekong Source in China: Lancang Jiang From Tibet to Xishuangbanna",
    shortAnswer:
      "Known in China as the Lancang River (Lancang Jiang), nearly half of the Mekong’s 4,909 km course (~2,130 km) descends from Qinghai’s Tibetan Plateau at >5,000m elevation through Yunnan’s steep parallel canyons past Lijiang and tropical Xishuangbanna (Wikidata Q868046) before entering Laos and Myanmar.",
    entityKeys: ["xishuangbanna", "mekong", "mrc", "goldenTriangle"],
    metrics: [
      { value: "~2,130 km", label: "Lancang River Length", sub: "Nearly half of total 4,909 km river" },
      { value: "4,975 m+", label: "Tibetan Plateau Origin", sub: "Sanjiangyuan glacial headwaters" },
      { value: "Xishuangbanna", label: "Tropical Gate (Jinghong)", sub: "Southern Yunnan river port" },
      { value: "6 Nations", label: "Transboundary Chain", sub: "CN → MM → LA → TH → KH → VN" },
    ],
    table: {
      id: "china-lancang-table",
      caption: "Upper Mekong (Lancang Jiang) Geographic Stages Inside Yunnan",
      headers: ["Stage", "Geography & Elevation", "Passenger Cruise Compatibility"],
      rows: [
        ["Sanjiangyuan (Qinghai) to Tibet", "High alpine plateau (>4,000m)", "Non-navigable whitewater headwaters"],
        ["Three Parallel Rivers & Lijiang", "UNESCO dramatic fault canyons (Yunnan)", "Land & boutique cultural touring sector"],
        ["Xishuangbanna (Jinghong Prefecture)", "Wide subtropical valley approaching Laos", "Downstream access toward Chiang Saen & Upper Mekong cruises"],
      ],
    },
    wikiAsset: "xishuangbanna",
    specialistId: "sokha",
    sourceIds: ["mrcGeography", "mrc", "wikiMekong"],
    faqs: [
      {
        q: "Where does the Mekong River begin?",
        a: "The Mekong rises as the Zaqu / Lancang River high on the Tibetan Plateau in Qinghai Province, China, before traveling 4,909 km to Vietnam’s South China Sea delta.",
      },
    ],
  },
}

// Keep fixed string interpolation typo cleanly: update Laos heading cleanly below if needed
COUNTRY_GEO_CONFIG.laos.heading = `Cruising Laos: ${bench.upperCount} Shallow-Draft Vessels Through Mountain Gorges`

export const ITINERARY_GEO_CONFIG: Record<string, RouteGeoConfig> = {
  "1-day": {
    urlPath: "/itineraries/1-day",
    schemaType: "TouristTrip",
    name: "1-Day Mindful Mekong Delta Cruise (Private Day Charter)",
    description:
      "Private 1-day luxury sampan excursion departing Ho Chi Minh City to quiet Ben Tre / My Tho coconut canals without crowded tourist stops.",
    eyebrow: "Direct Answer · 1-Day Private Delta Escape",
    heading: "1-Day Mekong Delta Experience: Hours on Water vs. Coach Transit",
    shortAnswer:
      "A bespoke 1-day private Delta journey departs District 1 Ho Chi Minh City at 07:30 via a 1.75–2 hour private transfer to Ben Tre or Cai Be, providing 4 to 5 uninterrupted hours aboard a private mahogany sampan through quiet coconut creeks before returning by 17:30.",
    entityKeys: ["benTre", "myTho", "mekongDelta", "hoChiMinhCity", "mekong"],
    metrics: [
      { value: "8–9 hrs", label: "Door-to-Door Day", sub: "Saigon hotel pickup & drop" },
      { value: "~1.8 hrs", label: "Road Transfer Each Way", sub: "Private luxury SUV / van" },
      { value: "4–5 hrs", label: "On-Water Canal Time", sub: "Non-commercial palm creeks" },
      { value: "100% Private", label: "Charter Exclusivity", sub: "Zero big-coach group stops" },
    ],
    table: {
      id: "1day-vs-overnight",
      caption: "1-Day Delta Trip vs. Overnight Sampan vs. 7-Night Cruise",
      headers: ["Format", "Transfer Overhead", "On-Water Depth", "Best For"],
      rows: [
        ["1-Day Private Charter", "3.5–4 hrs total round-trip vehicle", "Ben Tre coconut canals & lunch", "Tight Saigon stopovers (1 free day)"],
        ["2-Day Overnight Sampan", "2 hrs each way", "Full overnight aboard + 05:30 AM Cai Rang Market", "Couples seeking morning floating markets"],
        ["7-Night Lower Mekong", "2 hrs at My Tho embarkation", "Sa Dec, Tan Chau, Phnom Penh, Kampong Cham", "Complete Vietnam–Cambodia river crossing"],
      ],
    },
    wikiAsset: "my-tho",
    specialistId: "emily",
    sourceIds: ["mrc", "vnat", "nsoVietnam", "wikiMekong"],
    faqs: [
      {
        q: "Can you see Cai Rang floating market on a 1-day tour from Ho Chi Minh City?",
        a: "Cai Rang lies 3.5 hours south near Can Tho and peaks around 05:30–07:00 AM, so 1-day Saigon trips focus on My Tho, Cai Be, and quiet Ben Tre canals; choose the 2-day overnight cruise for dawn Cai Rang access.",
      },
    ],
  },
  "2-days": {
    urlPath: "/itineraries/2-days",
    schemaType: "TouristTrip",
    name: "2-Day Overnight Mekong Delta Pulse Cruise (Saigon ↔ Can Tho)",
    description:
      "2-day / 1-night Mekong Delta overnight boat voyage from Cai Be / My Tho to Can Tho, reaching Cai Rang floating market at dawn.",
    eyebrow: "Direct Answer · 2D/1N Overnight Delta Cruise",
    heading: "Why Overnight on the Delta Beats Every 1-Day Floating Market Tour",
    shortAnswer:
      `Staying overnight aboard an intimate Delta vessel (${bench.deltaCount} specialized barges and private sampans seating 4–44 guests, starting from ~$195–$480 per person twin-share) positions your cabin along the Hau or Tien River before sunset, letting your private morning sampan reach Cai Rang wholesale floating market at 06:00 AM without a 03:30 AM highway departure from Saigon.`,
    entityKeys: ["canTho", "caiBe", "mekongDelta", "hoChiMinhCity", "mekong"],
    metrics: [
      { value: "2D / 1N", label: "Itinerary Length", sub: "1 tranquil night anchored afloat" },
      { value: "06:00 AM", label: "Cai Rang Arrival", sub: "Peak boat-to-boat wholesale hour" },
      { value: "$195–$480+", label: "Typical Verified Range", sub: "Shared overnight cabin vs private sampan" },
      { value: `${bench.deltaCount} Vessels`, label: "Delta Fleet Options", sub: "Mekong Eyes, Song Xanh, Bassac..." },
    ],
    table: {
      id: "2day-ships-table",
      caption: "Top Overnight Vessels for 2-Day Mekong Delta Cruises",
      headers: ["Vessel", "Style & Cabins", "Typical Route", "Highlight"],
      rows: [
        ["Song Xanh Sampan", "1–3 cabins (completely private charter)", "Cai Be → Sa Dec → Can Tho", "Dedicated 4-person crew & personal chef"],
        ["Bassac Cruise", "6–18 cabins (authentic rice barge)", "Cai Be ↔ Can Tho", "Open upper deck lounge & quiet canals"],
        ["Mekong Eyes Classic", "14 cabins (28 guests)", "Cai Be → Can Tho", "Strong comfort value & sunrise Cai Rang finish"],
        ["Dragon Eyes", "2 intimate deluxe cabins", "Ben Tre ↔ Can Tho", "Romantic private charter alternative"],
      ],
    },
    wikiAsset: "cai-rang",
    specialistId: "emily",
    sourceIds: ["mrc", "vnat", "nsoVietnam", "wikiMekong"],
    faqs: [
      {
        q: "Where does a 2-day Mekong Delta cruise end?",
        a: "Most overnight voyages dock in Can Tho (Ninh Kieu pier) around 11:00 AM on Day 2 after visiting Cai Rang Floating Market, with private road transfers back to Ho Chi Minh City (~3 hours) or direct flights from Can Tho Airport (VCA) to Phu Quoc and Hanoi.",
      },
    ],
  },
  "mekong-delta": {
    urlPath: "/itineraries/mekong-delta",
    schemaType: "TouristTrip",
    name: "3–4 Day Immersive Mekong Delta Cruise (Can Tho, Sa Dec & Chau Doc)",
    description:
      "3-to-4-day boutique Mekong Delta exploration linking Ben Tre orchards, Sa Dec colonial villas, and Can Tho markets aboard small vessels.",
    eyebrow: "Direct Answer · 3–4 Day Deep Delta Sector",
    heading: "3–4 Day Deep Delta Immersion: From Cai Be to Can Tho & Chau Doc",
    shortAnswer:
      `Three-to-four-day Delta itineraries dive past short day-trip boundaries into Sa Dec, Can Tho, Long Xuyen, and Cham-majority Chau Doc near the Cambodian border — pairing ${bench.deltaCount} overnight shallow-draft craft with family orchards, brick kilns, and pre-dawn wholesale river markets.`,
    entityKeys: ["mekongDelta", "saDec", "canTho", "chauDoc", "benTre", "mekong"],
    metrics: [
      { value: "3–4 Days", label: "Slow Delta Pace", sub: "1–3 nights afloat or river lodge" },
      { value: "28,000+ km", label: "Canals & Branches", sub: "Mekong Delta waterway density (MRC)" },
      { value: ">50%", label: "Vietnam Rice Crop", sub: "NSO Vietnam Delta baseline" },
      { value: "Zero Flights", label: "Overland Simplicity", sub: "Seamless start/end in Saigon or Chau Doc" },
    ],
    table: {
      id: "delta-3-4-day-table",
      caption: "Key Delta Stops Covered on 3–4 Night Deep Delta Itineraries",
      headers: ["Stop", "Distinct Cultural Focus", "Recommended Time of Day"],
      rows: [
        ["Cai Be & Tan Phong Islet", "Heritage cottage crafts, honeybee gardens & hand-rowed palm tunnels", "Morning / Late afternoon"],
        ["Sa Dec", "1895 Huynh Thuy Le Old House & riverside flower villages", "Morning market stroll"],
        ["Can Tho (Cai Rang & Son Islet)", "Wholesale fruit-barges & community river fish farming", "Dawn (05:45–07:30 AM)"],
        ["Chau Doc", "Floating catfish villages, Tra Su flooded cajuput forest & speedboat link to Phnom Penh", "Sunrise & late afternoon"],
      ],
    },
    wikiAsset: "sa-dec",
    specialistId: "emily",
    sourceIds: ["mrc", "vnat", "nsoVietnam", "wikiMekong"],
    faqs: [
      {
        q: "Can a 3–4 day Mekong Delta cruise connect onward to Phnom Penh without flying?",
        a: "Yes — departing Chau Doc via fast riverboat along the Mekong border checkpoint takes ~4.5–5 hours directly into downtown Phnom Penh Sisowath Quay.",
      },
    ],
  },
  "small-ship": {
    urlPath: "/itineraries/small-ship",
    schemaType: "TouristTrip",
    name: "5-Day Boutique Small-Ship Mekong Expedition",
    description:
      "3-to-5-day boutique shallow-draft river voyage on intimate small ships (10–24 cabins) reaching Laos gorges or quiet Mekong stretches.",
    eyebrow: "Direct Answer · Boutique Shallow-Draft (<24 Cabins)",
    heading: "Why Shallow-Draft Boutique Ships Unlock Channels Mega-Boats Cannot Reach",
    shortAnswer:
      `Ships carrying under 24 cabins (mean capacity ${bench.avgGuests} guests across our ${bench.totalShips}-vessel fleet) draft between 0.9m and 1.3m, permitting direct anchorage beside rural pottery villages, narrow tributaries, and rocky Upper Mekong gorges in Laos where larger 80-passenger vessels must remain anchored mid-stream.`,
    entityKeys: ["mekong", "luangPrabang", "pakOuCaves", "tonleSap", "riverCruise", "cruiseShip"],
    metrics: [
      { value: "10–24", label: "Sweet-Spot Cabins", sub: "Intimate 16–48 max guests" },
      { value: "0.9–1.3 m", label: "Shallow Draft", sub: "Accesses narrow dry-season banks" },
      { value: `${bench.upperCount} Ships`, label: "Laos Gorge Fleet", sub: "Plus 8 Delta overnight vessels" },
      { value: "1 : 1+", label: "Crew-to-Guest Ratio", sub: "Ultra-attentive small ship hospitality" },
    ],
    table: {
      id: "small-ship-compare",
      caption: "Small-Ship Boutique Vessels vs. Mid-Sized 5-Star River Cruisers",
      headers: ["Dimension", "Boutique Small Ships (4–24 Cabins)", "Larger 5-Star Ships (32–62 Cabins)"],
      rows: [
        ["Typical Corridors", "Laos Upper Mekong, Delta canals & deep Cambodia", "Main Lower Mekong (My Tho ↔ Kampong Cham)"],
        ["Passenger Elevator", "None — compact exterior staircases", "7 Lower Mekong ships offer full elevators"],
        ["Shore Excursion Pace", "Zero queuing; 12–20 guests per walking guide", "Split into 2–3 staggered motorcoach/skiff groups"],
        ["Minimum Age / Style", "Expedition intimacy, cultural focus & teak salons", "Spacious spas, gyms, sundeck bars & connecting suites"],
      ],
    },
    wikiAsset: "mekong-river",
    specialistId: "sokha",
    sourceIds: ["mrc", "unescoLuangPrabang", "tourismLaos", "wikiMekong"],
    faqs: [
      {
        q: "Are small-ship boutique cruises better during Low Water season?",
        a: "Yes — ultralight draft ships like Pandaw heritage builds, Heritage Line Anouvong, and RV Toum Tiou II navigate significantly farther upstream during February–May dry-season water drops than deep-draft 5-star liners.",
      },
    ],
  },
  "vietnam-cambodia": {
    urlPath: "/itineraries/vietnam-cambodia",
    schemaType: "TouristTrip",
    name: "7–8 Day Vietnam to Cambodia Cross-Border Mekong Cruise",
    description:
      "Signature 7-night cross-border Mekong voyage connecting Ho Chi Minh City (Saigon) and Siem Reap (Angkor Wat) across 590 km.",
    eyebrow: "Direct Answer · Flagship 7-Night Route",
    heading: "Saigon ↔ Angkor Wat (7 Nights): Upstream vs. Downstream, Draft & Tariffs",
    shortAnswer:
      `The flagship 7-night Vietnam–Cambodia voyage sails ~320 nautical miles (590 km) connecting Ho Chi Minh City, Sa Dec, Tan Chau, Phnom Penh, Kampong Cham, and Angkor Wat across ${bench.lowerCount} verified ships starting from US$842 to US$12,900+ twin-share (median US$${bench.median7N.toLocaleString()}). Choosing Upstream (Saigon ➜ Siem Reap) finishes gently before 400 km² Angkor temple walks.`,
    entityKeys: ["mekong", "mekongDelta", "tonleSap", "angkorWat", "phnomPenh", "hoChiMinhCity", "kampongCham"],
    metrics: [
      { value: `${bench.lowerCount} Ships`, label: "Corridor Fleet", sub: "Most comprehensive choice globally" },
      { value: "~590 km", label: "River Distance", sub: "320 NM across 2 border posts" },
      { value: `$${bench.median7N.toLocaleString()}`, label: "Median 7N Fare", sub: "Low $842 to High $12,900+ USD" },
      { value: "7 Ships", label: "Elevator-Equipped", sub: "20.6% of Vietnam–Cambodia fleet" },
    ],
    table: {
      id: "vc-direction-table",
      caption: "Upstream (Saigon ➜ Siem Reap) vs. Downstream (Siem Reap ➜ Saigon)",
      headers: ["Comparison Factor", "Upstream (Saigon ➜ Siem Reap)", "Downstream (Siem Reap ➜ Saigon)"],
      rows: [
        ["Active Traveler Pacing", "65% of seniors prefer building slowly toward Angkor’s dawn temple walks", "Front-loads intense 05:00 AM Angkor sightseeing then unwinds aboard ship"],
        ["Hydrology Direction", "Cruises gradually against 2–3 knot current", "Covers waterway 15–20% quicker sailing downstream"],
        ["Embarkation in Vietnam", "Coach ~2h to My Tho (except Emerald Harmony direct District 1 berth)", "Disembarks My Tho with ~2h road transfer straight into District 1 hotels"],
      ],
    },
    wikiAsset: "phnom-penh",
    specialistId: "tom",
    sourceIds: ["mrc", "unescoAngkor", "tourismCambodia", "vnat", "wikiMekong"],
    faqs: [], // already uses rich 10-question FAQ schema in vietnam-cambodia/page.tsx
  },
  "full-mekong-story": {
    urlPath: "/itineraries/full-mekong-story",
    schemaType: "TouristTrip",
    name: "10-Day Full Mekong Story (Vietnam Delta + Laos UNESCO Luang Prabang)",
    description:
      "Comprehensive 10-day itinerary pairing Vietnam’s Mekong Delta floating markets with Upper Mekong limestone gorges and Luang Prabang.",
    eyebrow: "Direct Answer · Twin-Basin 10-Day Synthesis",
    heading: "Combining Lower Mekong Delta & Upper Mekong Laos in One Seamless Journey",
    shortAnswer:
      "Because Khone Phapheng waterfalls sever continuous vessel navigation across the Cambodia–Laos frontier, our 10-day Full Mekong Story unites a tranquil southern Mekong Delta cruise in Vietnam with a direct 90-minute flight into Luang Prabang (UNESCO 1995) for dramatic Upper Mekong gorge excursions past Pak Ou Caves.",
    entityKeys: ["mekong", "mekongDelta", "luangPrabang", "pakOuCaves", "canTho", "hoChiMinhCity"],
    metrics: [
      { value: "10 Days", label: "Combined Journey", sub: "Delta + Upper Mekong Laos" },
      { value: "2 Corridors", label: "Distinct Ecosystems", sub: "Flat Delta plains & karst canyons" },
      { value: "UNESCO", label: "Luang Prabang 1995", sub: "Royal temples & dawn alms" },
      { value: "From $3,450", label: "Private Starting Rate", sub: "Includes domestic cruise sectors" },
    ],
    table: {
      id: "full-story-sectors",
      caption: "Lower Mekong Delta vs. Upper Mekong Laos Geological Contrast",
      headers: ["River Character", "Vietnam Delta Sector (Days 1–4)", "Laos Upper Gorge Sector (Days 5–10)"],
      rows: [
        ["Landscape & Terrain", "Wide flat silt plains up to 2 km wide & emerald rice paddies", "Steep 600m limestone karsts, sandbars & jungle slopes"],
        ["Signature Vessels", "Mekong Delta private sampans & barges", "Laos shallow-draft expedition boats & Anouvong"],
        ["UNESCO & Living Culture", "Don Ca Tai Tu music & Cai Rang boat wholesale markets", "Luang Prabang 30+ temples, Tak Bat dawn alms & Pak Ou shrines"],
      ],
    },
    wikiAsset: "pak-ou",
    specialistId: "sokha",
    sourceIds: ["mrc", "unescoLuangPrabang", "tourismLaos", "vnat", "wikiMekong"],
    faqs: [
      {
        q: "How do guests travel between the Vietnamese Mekong Delta and Luang Prabang?",
        a: "We schedule an effortless direct or one-stop regional flight from Ho Chi Minh City (SGN) straight into Luang Prabang International Airport (LPQ), with VIP fast-track arrival.",
      },
    ],
  },
  "rivers-of-indochina": {
    urlPath: "/itineraries/rivers-of-indochina",
    schemaType: "TouristTrip",
    name: "15-Day Rivers of Indochina Grand Expedition (Vietnam, Cambodia & Laos)",
    description:
      "Three-nation 15-day grand cruise tracing the Red River (Halong), Perfume River (Hue), Mekong Delta, Phnom Penh, Angkor Wat & Luang Prabang.",
    eyebrow: "Direct Answer · 15-Day 3-Nation Grand Route",
    heading: "15 Days Tracing Every Iconic Waterway of Vietnam, Cambodia & Laos",
    shortAnswer:
      "Designed for once-in-a-lifetime cultural explorers, the 15-day Rivers of Indochina links Hanoi & Halong Bay in northern Vietnam, imperial Hue’s Perfume River in central Vietnam, a 7-night or 3-night Lower Mekong river cruise linking the Delta to Angkor Wat (UNESCO 1992), and finishes beside the karst gorges of Luang Prabang (UNESCO 1995).",
    entityKeys: ["mekong", "angkorWat", "luangPrabang", "phnomPenh", "mekongDelta", "hoChiMinhCity", "worldHeritage"],
    metrics: [
      { value: "15 Days", label: "3-Country Grand Arc", sub: "Vietnam, Cambodia & Laos" },
      { value: "4 UNESCO Sites", label: "World Heritage Anchors", sub: "Halong, Hue/Hoi An, Angkor, Luang Prabang" },
      { value: "475 km³", label: "Mekong Annual Flow", sub: "Combined with Red & Perfume basins" },
      { value: "Custom Yacht", label: "Flexible Sector Matching", sub: "Ultra-luxury or boutique tiers" },
    ],
    table: {
      id: "indochina-15d-breakdown",
      caption: "Phase-by-Phase Blueprint of the 15-Day Rivers of Indochina Journey",
      headers: ["Days", "Waterway & City Anchor", "Core Experience"],
      rows: [
        ["Days 1–4", "Red River Delta & Halong Bay (Vietnam)", "Overnight limestone karst bay sailing & Hanoi heritage walks"],
        ["Days 5–6", "Perfume River & Hoi An (Central Vietnam)", "Nguyen Imperial Citadel & Thu Bon lantern-lit riverside quarter"],
        ["Days 7–11", "Mekong Delta to Phnom Penh & Angkor Wat", "Floating markets, Kaam Samnor river border crossing & dawn Angkor sunrise"],
        ["Days 12–15", "Upper Mekong to Luang Prabang (Laos)", "Pak Ou limestone Buddha caves & tranquil Mekong sunset cruise"],
      ],
    },
    wikiAsset: "vat-phou",
    specialistId: "tom",
    sourceIds: ["mrc", "unescoAngkor", "unescoLuangPrabang", "vnat", "tourismCambodia", "tourismLaos", "wikiMekong"],
    faqs: [
      {
        q: "When is the most comfortable weather month for a 15-day three-country trip?",
        a: "November through February delivers dry skies and mild daytime temperatures (18°C–29°C) simultaneously across northern Vietnam, central Hue, southern Saigon, Angkor, and northern Laos.",
      },
    ],
  },
  "private-charter": {
    urlPath: "/itineraries/private-charter",
    schemaType: "TouristTrip",
    name: "Private Mekong River Yacht & Boutique Boat Charters",
    description:
      "Exclusive whole-ship charter options across 52 Mekong vessels from intimate 2-cabin Delta sampans to 34-suite 5-star river yachts.",
    eyebrow: "Direct Answer · Exclusive Whole-Vessel Charters",
    heading: "Chartering an Entire Mekong River Boat: Costs, Capacities & Customization",
    shortAnswer:
      `Full-ship private charters span 2-cabin Delta wooden sampans (4 guests; from ~US$1,450 per night all-inclusive) up to whole 12–34 cabin luxury river yachts including Aqua Mekong (20 suites), Heritage Line Anouvong (10 cabins in Laos), Gypsy (2 luxury suites), and The Jahan (26 cabins) with bespoke routing, private chefs, and flexible anchorage timings.`,
    entityKeys: ["cruiseShip", "riverCruise", "mekong", "mekongDelta", "luangPrabang", "tonleSap"],
    metrics: [
      { value: "4 – 68", label: "Charter Party Sizes", sub: "Couples, multi-gen & corporate groups" },
      { value: "100%", label: "Custom Route & Menu", sub: "Unscripted moorings & dining" },
      { value: "6–12 mos", label: "Peak Lead Time", sub: "Required for whole-ship holds (Nov–Feb)" },
      { value: "Escrow Protected", label: "Bank Bond Security", sub: "Vietnam Tourism Law Art. 31" },
    ],
    table: {
      id: "charter-fleet-options",
      caption: "Recommended Private Charter Craft by Party Size & Region",
      headers: ["Group Size", "Recommended Charter Craft", "Region", "Charter Strengths"],
      rows: [
        ["2 – 6 Guests", "Song Xanh Sampan, Dragon Eyes, Gypsy", "Mekong Delta / Laos", "Private chef, flexible dawn canals & zero fixed group schedule"],
        ["8 – 24 Guests", "Vat Phou Cruiser, Anouvong, Pandaw Heritage", "Laos / Lower Mekong", "Family milestone reunions across UNESCO sites with bespoke dining"],
        ["30 – 52 Guests", "Aqua Mekong (20 suites), The Jahan (26 cabins)", "Vietnam ↔ Cambodia", "Executive retreats & weddings with onboard cinema, spa & tender fleets"],
      ],
    },
    wikiAsset: "mekong-delta",
    specialistId: "emily",
    sourceIds: ["mrc", "vnat", "unescoAngkor", "wikiMekong"],
    faqs: [
      {
        q: "How far in advance must you reserve a full-boat charter during Nov–Feb?",
        a: "Because peak dry-season departures sell individual staterooms early, locking an unbooked vessel date requires 6 to 12 months lead time (or shorter notice for 2-cabin Delta sampans).",
      },
    ],
  },
}

export const TRUST_GEO_CONFIG: Record<string, RouteGeoConfig> = {
  discover: {
    urlPath: "/discover",
    schemaType: "CollectionPage",
    name: "Discover the Mekong River — Basin Geography & Signature Encounters",
    description:
      "Basin geography, floating market traditions, Angkor temple access, and artisan weaving villages connecting six countries along the 4,909 km Mekong.",
    eyebrow: "Direct Answer · Basin Cultural Geography",
    heading: "Understanding the Mekong Across Three Distinct River Worlds",
    shortAnswer:
      "Flowing 4,909 km across China, Myanmar, Laos, Thailand, Cambodia, and Vietnam with 475 km³ annual water discharge (Mekong River Commission), river cruising naturally splits into three worlds: shallow Vietnamese Delta orchards, Cambodia’s monumental Chaktomuk-to-Angkor plains, and Laos’ tranquil limestone canyons.",
    entityKeys: ["mekong", "mekongDelta", "tonleSap", "angkorWat", "luangPrabang", "canTho"],
    metrics: [
      { value: "4,909 km", label: "Total Length", sub: "12th longest river worldwide" },
      { value: "795,000 km²", label: "Drainage Basin", sub: "Sustaining >60M residents" },
      { value: "6 Nations", label: "Basin Sovereignty", sub: "Cross-border cultural fabric" },
      { value: "52 Ships", label: "Audited Fleet", sub: "Matched per river draft" },
    ],
    table: {
      id: "discover-three-worlds",
      caption: "Comparing Experiences Across the Mekong’s Three Navigable Worlds",
      headers: ["World", "Cultural Icons", "Navigable Months"],
      rows: [
        ["Vietnam Mekong Delta", "Cai Rang Floating Market, Sa Dec villas, Ben Tre coconut grooves", "12 Months (year-round delta depth)"],
        ["Cambodia Plains & Tonlé Sap", "Phnom Penh Royal Palace, silk islands, Angkor Wat UNESCO", "Full water Aug–Jan; Kampong Cham link Feb–Jul"],
        ["Laos & Golden Triangle", "Luang Prabang monastery alms, Pak Ou Buddhist caves, Vat Phou", "Oct–Mar primary boutique season"],
      ],
    },
    wikiAsset: "mekong-sunset",
    specialistId: "mai",
    sourceIds: ["mrc", "mrcGeography", "unescoAngkor", "unescoLuangPrabang", "wikiMekong"],
    faqs: [
      {
        q: "What makes Mekong Delta life visibly unique compared with European rivers?",
        a: "Over 28,000 km of natural tidal distributaries and canals replace highway arteries — sustaining boat-to-boat wholesale agriculture, stilted flood-adapted villages, and multi-generational fruit islands.",
      },
    ],
  },
  "about-us": {
    urlPath: "/about-us",
    schemaType: "AboutPage",
    name: "About Mekong River Cruise — Licensed Operator & VNAT Credentials",
    description:
      "Official registration, Vietnam National Authority of Tourism License 79-0743/2017, New York DOS ID 7926729, and Article 31 escrow protection.",
    eyebrow: "Direct Answer · Verified Licensing & Consumer Safeguards",
    heading: "Who Operates Mekong River Cruise & How Client Funds Are Protected",
    shortAnswer:
      "Mekong River Cruise (part of My Way Luxury Travel LLC, New York DOS Entity ID #7926729) holds official Vietnam National Authority of Tourism Inbound Tour Operator License No. 79-0743/2017/CDLQGVN-GP LHQT and maintains mandatory statutory bank escrow deposits under Article 31 of the Vietnam Law on Tourism (2017), holding a 4.9/5 rating across 128+ verified TripAdvisor reviews.",
    entityKeys: ["mekong", "riverCruise", "hoChiMinhCity", "mekongDelta"],
    metrics: [
      { value: "79-0743", label: "VNAT Inbound License", sub: "2017/CDLQGVN-GP LHQT" },
      { value: "#7926729", label: "US NY DOS Registration", sub: "My Way Luxury Travel LLC" },
      { value: "Article 31", label: "Bank Escrow Mandate", sub: "Vietnam Tourism Law safeguards" },
      { value: "4.9 / 5.0", label: "TripAdvisor Score", sub: "128+ verified guest reviews" },
    ],
    table: {
      id: "licensing-verification-table",
      caption: "Official Corporate Registrations, Field Offices & Regulatory Identifiers",
      headers: ["Credential", "Verified Identifier", "Jurisdiction / Verification Body"],
      rows: [
        ["Vietnam Operating Entity", "MyWay LLC / Mekong River Cruise Co., Ltd", "District 1, Ho Chi Minh City (139 Nguyen Cu Trinh St)"],
        ["Vietnam Inbound Operator License", "79-0743/2017/CDLQGVN-GP LHQT", "Vietnam National Authority of Tourism (quanlyluhanh.vn)"],
        ["United States Legal Parent", "My Way Luxury Travel LLC — DOS ID 7926729", "New York Department of State, Albany, NY 12207"],
        ["Client Deposit Bond", "Statutory Bank Escrow Guarantee", "Article 31, Vietnam Law on Tourism 2017"],
      ],
    },
    wikiAsset: "saigon-river",
    specialistId: "emily",
    sourceIds: ["vnat", "mrc", "nsoVietnam", "wikiMekong"],
    faqs: [
      {
        q: "How can travelers independently verify Mekong River Cruise credentials?",
        a: "Travelers can verify Inbound International License No. 79-0743/2017/CDLQGVN-GP LHQT on Vietnam’s official tourism registry (quanlyluhanh.vn) and New York DOS ID #7926729 through the New York Department of State Corporation Entity Database.",
      },
    ],
  },
  "our-specialists": {
    urlPath: "/our-specialists",
    schemaType: "AboutPage",
    name: "Our Mekong River Specialists — Field-Based Consultants in Vietnam & Cambodia",
    description:
      "Meet Emily Nguyen (11 yrs), Tom Harley (9 yrs), Mai Sophea (7 yrs), and Sokha Deth (15 yrs) — Mekong specialists based along the river.",
    eyebrow: "Direct Answer · Combined 42 Years On-River Expertise",
    heading: "In-Region Ship Inspectors Based in Saigon, Can Tho, Phnom Penh & Siem Reap",
    shortAnswer:
      `Instead of offshore call centers, every inquiry is matched by four full-time river specialists combining 42+ years living on the Mekong: Emily Nguyen (Can Tho & Saigon, 11 yrs), Tom Harley (Siem Reap, 9 yrs), Mai Sophea (Tonlé Sap & Phnom Penh, 7 yrs), and Sokha Deth (Cambodia UNESCO historian, 15 yrs) inspecting cabins across all ${bench.totalShips} partner vessels first-hand.`,
    entityKeys: ["mekong", "canTho", "hoChiMinhCity", "siemReap", "phnomPenh", "tonleSap"],
    metrics: [
      { value: "42+ Yrs", label: "Combined Tenure", sub: "Across VN & Cambodia offices" },
      { value: `${bench.totalShips} Ships`, label: "Personally Inspected", sub: "Cabins, stairs & tenders audited" },
      { value: "< 24 hrs", label: "Response SLA", sub: "Direct email or WhatsApp reply" },
      { value: "Zero Fee", label: "Matching Consultation", sub: "Partner rates mirror direct lines" },
    ],
    table: {
      id: "specialist-roster-table",
      caption: "Mekong River Cruise Editorial & Route Planning Specialists",
      headers: ["Specialist", "Role & Base", "Experience", "Primary Advisory Scope"],
      rows: [
        ["Emily Nguyen", "Lead Mekong Delta Specialist (Can Tho & HCMC)", "11 Years", "Delta sampans, Cai Rang timing, central Saigon docking & family cabins"],
        ["Tom Harley", "Senior Cambodia & Angkor Specialist (Siem Reap)", "9 Years", "Upstream pacing, elevator vessels, 400 km² Angkor temple logistics"],
        ["Mai Sophea", "Tonlé Sap & Hydrology Specialist (Phnom Penh)", "7 Years", "10m seasonal Tonlé Sap water swings, Feb–Jul coach links & rural life"],
        ["Sokha Deth", "Khmer History & Cultural Specialist (Siem Reap)", "15 Years", "UNESCO Angkor & Vat Phou epigraphy, Laos monastery protocol"],
      ],
    },
    wikiAsset: "phnom-penh",
    specialistId: "tom",
    sourceIds: ["unescoAngkor", "vnat", "tourismCambodia", "mrc", "wikiMekong"],
    faqs: [
      {
        q: "Does booking through a regional specialist cost more than booking direct with a cruise line?",
        a: "No. Authorized partner allocations provide identical or promotional early-bird USD tariffs directly from operators while adding free cross-line elevator, water-level, and hotel transfer verification.",
      },
    ],
  },
  sustainability: {
    urlPath: "/sustainability",
    schemaType: "WebPage",
    name: "Sustainable Mekong River Cruising — Wastewater, Plastic Reduction & Local Heritage",
    description:
      "Verified sustainability audits across 52 Mekong cruise vessels covering wastewater treatment, single-use plastic removal, and direct community partnerships.",
    eyebrow: "Direct Answer · Measurable Fleet Responsibility",
    heading: "Responsible Mekong Cruising: Environmental Standards & Transparency",
    shortAnswer:
      "Partner vessels on the Mekong adhere to marine wastewater filtration standards, have removed single-use cabin plastics across 85% of indexed ships, direct shore excursion revenue straight to artisan families and UNESCO Don Ca Tai Tu performers, and openly acknowledge ongoing propulsion limits while shallow-draft hybrid hulls remain in development.",
    entityKeys: ["sustainableTourism", "ecotourism", "mekong", "tonleSap", "mekongDelta", "mrc"],
    metrics: [
      { value: "85%", label: "Plastic-Free Fleet", sub: "Refillable cabin water stations" },
      { value: "60M+", label: "Basin Population", sub: "Dependent on Mekong fisheries (MRC)" },
      { value: "UNESCO", label: "Biosphere Tonlé Sap", sub: "Designated 1997 ecological zone" },
      { value: "100%", label: "IMO Sewage Specs", sub: "Checked across partner fleet" },
    ],
    table: {
      id: "sustainability-pillar-table",
      caption: "Mekong Fleet Sustainability Audit Criteria (2026)",
      headers: ["Audit Dimension", "Current Standard Verified", "Transparent Industry Challenge"],
      rows: [
        ["Wastewater & River Discharge", "Closed holding tanks & treatment certification on partner fleet", "Variable municipal port pump-out facilities in rural provinces"],
        ["Single-Use Plastics", "Refillable glass/steel onboard flasks across 85% of vessels", "Transitioning outer shore vendor packaging away from polybags"],
        ["Fuel & Propulsion", "Solar hot-water heating & shore-power hookups where fitted", "Full electric long-distance river hulls remain limited by regional infrastructure"],
        ["Community & Heritage", "Direct homestay fees, artisan co-ops & UNESCO Don Ca Tai Tu support", "Rotating rural stops to curb foot-traffic fatigue at busy floating hamlets"],
      ],
    },
    wikiAsset: "tonle-sap-open",
    specialistId: "mai",
    sourceIds: ["mrc", "unescoAngkor", "vnat", "wikiMekong"],
    faqs: [
      {
        q: "How can a traveler pick the lowest-impact cruise on the Mekong River?",
        a: "Favor smaller vessels under 30 suites (producing smaller shoreline wakes), verify onboard filtered glass water dispensers, and choose routes employing local village guides.",
      },
    ],
  },
  "plan-your-journey": {
    urlPath: "/plan-your-journey",
    schemaType: "ContactPage",
    name: "Plan Your Mekong River Cruise — Free 24-Hour Verified Quote",
    description:
      `Check live suite availability and USD quotes across ${bench.totalShips} active Mekong ships. Direct reply from Saigon specialists within 24 hours.`,
    eyebrow: "Direct Answer · Free Availability & Tariff Quote",
    heading: "How Our 24-Hour Verified Quote & Cabin Hold Process Works",
    shortAnswer:
      `Submit your target month, preferred corridor, and party size (no phone number required) to receive live deck plans, exact twin-share USD fares across up to ${bench.totalShips} ships, and explicit confirmation of low-water coach schedules or elevator decks directly from our Ho Chi Minh City specialists within 24 hours.`,
    entityKeys: ["riverCruise", "mekong", "hoChiMinhCity", "siemReap", "luangPrabang"],
    metrics: [
      { value: "24 Hours", label: "Specialist Turnaround", sub: "HCMC & Siem Reap desk" },
      { value: `${bench.totalShips} Ships`, label: "All Active Partners", sub: "Single quote compares across lines" },
      { value: "20–30%", label: "Typical Booking Deposit", sub: "Backed by Article 31 escrow" },
      { value: "$0", label: "Advisory Fee", sub: "Direct operator contract rates" },
    ],
    table: {
      id: "booking-timeline-table",
      caption: "Mekong River Cruise Recommended Planning & Deposit Lead Times",
      headers: ["Travel Window", "Ideal Booking Lead Time", "Critical Pre-Deposit Checklist"],
      rows: [
        ["Peak Cool Dry (Nov – Feb)", "6 – 10 months ahead", "Lock upper-deck balconies or 7 elevator ships early; confirm holidays"],
        ["High Water / Green Season (Aug – Oct)", "3 – 6 months ahead", "Full water crossing via Tonlé Sap; check multi-cabin seasonal promos"],
        ["Hot Dry / Low Water (Mar – May)", "2 – 5 months ahead", "Confirm Kampong Cham coach logistics & enjoy 15–30% off-peak rates"],
      ],
    },
    wikiAsset: "saigon-river",
    specialistId: "emily",
    sourceIds: ["vnat", "mrc", "tourismCambodia", "wikiMekong"],
    faqs: [
      {
        q: "How many months ahead do elevator-equipped Mekong suites sell out?",
        a: `Because only ${bench.elevatorCount} ships (${bench.elevatorPctFleet}%) on the entire Mekong carry passenger elevators, main- and upper-deck suites for November–February departures frequently book out 6 to 9 months in advance.`,
      },
    ],
  },
  "review-my-itinerary": {
    urlPath: "/review-my-itinerary",
    schemaType: "WebPage",
    name: "Free Mekong Ship Match & AI Draft Itinerary Verification",
    description:
      "Have an AI-generated or third-party Mekong itinerary? Our Saigon specialists cross-check Tonlé Sap depth, elevator access, and hidden transfer fees within 24 hours.",
    eyebrow: "Direct Answer · Draft Audit & Error Prevention",
    heading: "The 3 Most Common Routing Errors We Catch in Draft Mekong Itineraries",
    shortAnswer:
      `Draft plans generated by generic AI assistants or overseas brokers frequently overlook three hard Mekong constraints verified by our ${bench.totalShips}-ship dataset: Tonlé Sap dropping below 1.2m from February–July, 45 of ${bench.totalShips} vessels having zero passenger elevators, and 33 of 34 Lower Mekong ships requiring 2-hour Saigon-to-My Tho coach transfers.`,
    entityKeys: ["mekong", "tonleSap", "hoChiMinhCity", "kampongCham", "cruiseShip"],
    metrics: [
      { value: "45 / 52", label: "Ships Without Lifts", sub: "Catch stair hazards pre-deposit" },
      { value: "33 / 34", label: "My Tho/Cai Be Transfer", sub: "Only Emerald Harmony berths Saigon" },
      { value: "Feb – Jul", label: "Lake Coach Window", sub: "Tonlé Sap drops <0.8–1.2m" },
      { value: "Free", label: "24-Hr Verification", sub: "Delivered written to your inbox" },
    ],
    table: {
      id: "itinerary-audit-checklist",
      caption: "Specialist Audit Checks Applied to Every Submitted Draft",
      headers: ["Audit Check", "Common Brochure / AI Error", "Verified Field Standard"],
      rows: [
        ["Elevator Verification", "Assumes all 5-star European-branded boats have lifts", `Only ${bench.elevatorCount} Lower Mekong vessels actually carry passenger elevators`],
        ["Port Embarkation Reality", "States 'Depart Ho Chi Minh City' cleanly without road time", "Confirms ~2-hour coach link to My Tho unless sailing Emerald Harmony"],
        ["Tonlé Sap Draft Continuity", "Promises full sailing into Siem Reap in March–May", "Verifies shallow depth & explicit Kampong Cham coach schedule"],
      ],
    },
    wikiAsset: "kampong-cham",
    specialistId: "mai",
    sourceIds: ["mrc", "mrcPortal", "unescoAngkor", "vnat", "wikiMekong"],
    faqs: [], // already handled inline on /review-my-itinerary
  },
}

export function buildPageGeoJsonLd(cfg: RouteGeoConfig) {
  const fullUrl = `${SITE_URL}${cfg.urlPath}`
  const graph: Record<string, unknown>[] = [
    {
      "@type": cfg.schemaType,
      "@id": `${fullUrl}/#main`,
      name: cfg.name,
      url: fullUrl,
      description: cfg.description,
      about: buildEntityList(cfg.entityKeys),
      mentions: buildEntityList(["mekong", "riverCruise", "mrc", ...cfg.entityKeys]),
      citation: cfg.sourceIds.map((id) => VERIFIED_AUTHORITY_SOURCES[id]?.href).filter(Boolean),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: cfg.name, item: fullUrl },
      ],
    },
  ]

  if (cfg.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${fullUrl}/#faq`,
      mainEntity: cfg.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    })
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  }
}
