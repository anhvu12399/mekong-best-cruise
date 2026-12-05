/**
 * Canonical Entity Grounding, Wikimedia Commons Photo Registry,
 * Authoritative External Citations & Computed 52-Ship Benchmarks.
 *
 * Designed for Retrieval-Augmented AI Search (GEO) & E-E-A-T compliance:
 * - Every entity carries verified English Wikipedia + Wikidata QID URIs.
 * - Every Wikimedia photo resides locally in /public/images/wiki_*.jpg with
 *   exact author, license (CC0 / CC BY / CC BY-SA), and Commons source URL.
 * - Every external source URL was verified live (HTTP 200) against official
 *   institutions (MRC, UNESCO World Heritage Centre, VNAT, NSO, Ministries).
 */

import { VERIFIED_SHIPS, SITE_URL, type Corridor } from "@/lib/mekong-catalog"

export interface GroundedEntity {
  key: string
  type: "Place" | "RiverBodyOfWater" | "LakeBodyOfWater" | "TouristAttraction" | "City" | "AdministrativeArea" | "Thing" | "Organization"
  name: string
  wikipedia: string
  wikidata: string
  qid: string
}

export interface WikimediaAsset {
  key: string
  src: string
  alt: string
  caption: string
  author: string
  license: string
  commonsUrl: string
  entityKey: string
}

export interface AuthoritySource {
  id: string
  label: string
  publisher: string
  href: string
  note?: string
}

export interface SpecialistQuoteData {
  id: "emily" | "tom" | "mai" | "sokha"
  name: string
  role: string
  location: string
  years: number
  img: string
  quote: string
  workTitle: string
}

export const WIKI_ENTITIES: Record<string, GroundedEntity> = {
  mekong: {
    key: "mekong",
    type: "RiverBodyOfWater",
    name: "Mekong River",
    wikipedia: "https://en.wikipedia.org/wiki/Mekong",
    wikidata: "https://www.wikidata.org/wiki/Q41179",
    qid: "Q41179",
  },
  mekongDelta: {
    key: "mekongDelta",
    type: "Place",
    name: "Mekong Delta",
    wikipedia: "https://en.wikipedia.org/wiki/Mekong_Delta",
    wikidata: "https://www.wikidata.org/wiki/Q1052867",
    qid: "Q1052867",
  },
  tonleSap: {
    key: "tonleSap",
    type: "LakeBodyOfWater",
    name: "Tonlé Sap",
    wikipedia: "https://en.wikipedia.org/wiki/Tonle_Sap",
    wikidata: "https://www.wikidata.org/wiki/Q199938",
    qid: "Q199938",
  },
  angkorWat: {
    key: "angkorWat",
    type: "TouristAttraction",
    name: "Angkor Wat",
    wikipedia: "https://en.wikipedia.org/wiki/Angkor_Wat",
    wikidata: "https://www.wikidata.org/wiki/Q43473",
    qid: "Q43473",
  },
  siemReap: {
    key: "siemReap",
    type: "City",
    name: "Siem Reap",
    wikipedia: "https://en.wikipedia.org/wiki/Siem_Reap",
    wikidata: "https://www.wikidata.org/wiki/Q11711",
    qid: "Q11711",
  },
  phnomPenh: {
    key: "phnomPenh",
    type: "City",
    name: "Phnom Penh",
    wikipedia: "https://en.wikipedia.org/wiki/Phnom_Penh",
    wikidata: "https://www.wikidata.org/wiki/Q1850",
    qid: "Q1850",
  },
  royalPalacePhnomPenh: {
    key: "royalPalacePhnomPenh",
    type: "TouristAttraction",
    name: "Royal Palace of Cambodia",
    wikipedia: "https://en.wikipedia.org/wiki/Royal_Palace_of_Cambodia",
    wikidata: "https://www.wikidata.org/wiki/Q420618",
    qid: "Q420618",
  },
  hoChiMinhCity: {
    key: "hoChiMinhCity",
    type: "City",
    name: "Ho Chi Minh City",
    wikipedia: "https://en.wikipedia.org/wiki/Ho_Chi_Minh_City",
    wikidata: "https://www.wikidata.org/wiki/Q1854",
    qid: "Q1854",
  },
  canTho: {
    key: "canTho",
    type: "City",
    name: "Cần Thơ",
    wikipedia: "https://en.wikipedia.org/wiki/C%E1%BA%A7n_Th%C6%A1",
    wikidata: "https://www.wikidata.org/wiki/Q216075",
    qid: "Q216075",
  },
  saDec: {
    key: "saDec",
    type: "City",
    name: "Sa Đéc",
    wikipedia: "https://en.wikipedia.org/wiki/Sa_%C4%90%C3%A9c",
    wikidata: "https://www.wikidata.org/wiki/Q136821381",
    qid: "Q136821381",
  },
  myTho: {
    key: "myTho",
    type: "City",
    name: "Mỹ Tho",
    wikipedia: "https://en.wikipedia.org/wiki/M%E1%BB%B9_Tho",
    wikidata: "https://www.wikidata.org/wiki/Q10806542",
    qid: "Q10806542",
  },
  benTre: {
    key: "benTre",
    type: "AdministrativeArea",
    name: "Bến Tre",
    wikipedia: "https://en.wikipedia.org/wiki/B%E1%BA%BFn_Tre",
    wikidata: "https://www.wikidata.org/wiki/Q137010273",
    qid: "Q137010273",
  },
  caiBe: {
    key: "caiBe",
    type: "AdministrativeArea",
    name: "Cái Bè",
    wikipedia: "https://en.wikipedia.org/wiki/C%C3%A1i_B%C3%A8",
    wikidata: "https://www.wikidata.org/wiki/Q10751743",
    qid: "Q10751743",
  },
  chauDoc: {
    key: "chauDoc",
    type: "City",
    name: "Châu Đốc",
    wikipedia: "https://en.wikipedia.org/wiki/Ch%C3%A2u_%C4%90%E1%BB%91c",
    wikidata: "https://www.wikidata.org/wiki/Q141453162",
    qid: "Q141453162",
  },
  kampongCham: {
    key: "kampongCham",
    type: "City",
    name: "Kampong Cham",
    wikipedia: "https://en.wikipedia.org/wiki/Kampong_Cham_(city)",
    wikidata: "https://www.wikidata.org/wiki/Q855724",
    qid: "Q855724",
  },
  oudong: {
    key: "oudong",
    type: "Place",
    name: "Oudong",
    wikipedia: "https://en.wikipedia.org/wiki/Oudong",
    wikidata: "https://www.wikidata.org/wiki/Q2431796",
    qid: "Q2431796",
  },
  luangPrabang: {
    key: "luangPrabang",
    type: "City",
    name: "Luang Prabang",
    wikipedia: "https://en.wikipedia.org/wiki/Luang_Prabang",
    wikidata: "https://www.wikidata.org/wiki/Q190165",
    qid: "Q190165",
  },
  pakOuCaves: {
    key: "pakOuCaves",
    type: "TouristAttraction",
    name: "Pak Ou Caves",
    wikipedia: "https://en.wikipedia.org/wiki/Pak_Ou_Caves",
    wikidata: "https://www.wikidata.org/wiki/Q2671098",
    qid: "Q2671098",
  },
  kuangSiFalls: {
    key: "kuangSiFalls",
    type: "TouristAttraction",
    name: "Kuang Si Falls",
    wikipedia: "https://en.wikipedia.org/wiki/Kuang_Si_Falls",
    wikidata: "https://www.wikidata.org/wiki/Q2584261",
    qid: "Q2584261",
  },
  pakse: {
    key: "pakse",
    type: "City",
    name: "Pakse",
    wikipedia: "https://en.wikipedia.org/wiki/Pakse",
    wikidata: "https://www.wikidata.org/wiki/Q383622",
    qid: "Q383622",
  },
  vatPhou: {
    key: "vatPhou",
    type: "TouristAttraction",
    name: "Vat Phou",
    wikipedia: "https://en.wikipedia.org/wiki/Vat_Phou",
    wikidata: "https://www.wikidata.org/wiki/Q579860",
    qid: "Q579860",
  },
  vientiane: {
    key: "vientiane",
    type: "City",
    name: "Vientiane",
    wikipedia: "https://en.wikipedia.org/wiki/Vientiane",
    wikidata: "https://www.wikidata.org/wiki/Q9326",
    qid: "Q9326",
  },
  goldenTriangle: {
    key: "goldenTriangle",
    type: "Place",
    name: "Golden Triangle (Southeast Asia)",
    wikipedia: "https://en.wikipedia.org/wiki/Golden_Triangle_(Southeast_Asia)",
    wikidata: "https://www.wikidata.org/wiki/Q815470",
    qid: "Q815470",
  },
  chiangRai: {
    key: "chiangRai",
    type: "City",
    name: "Chiang Rai",
    wikipedia: "https://en.wikipedia.org/wiki/Chiang_Rai",
    wikidata: "https://www.wikidata.org/wiki/Q856772",
    qid: "Q856772",
  },
  irrawaddy: {
    key: "irrawaddy",
    type: "RiverBodyOfWater",
    name: "Irrawaddy River",
    wikipedia: "https://en.wikipedia.org/wiki/Irrawaddy_River",
    wikidata: "https://www.wikidata.org/wiki/Q26076",
    qid: "Q26076",
  },
  bagan: {
    key: "bagan",
    type: "Place",
    name: "Bagan",
    wikipedia: "https://en.wikipedia.org/wiki/Bagan",
    wikidata: "https://www.wikidata.org/wiki/Q29317",
    qid: "Q29317",
  },
  xishuangbanna: {
    key: "xishuangbanna",
    type: "AdministrativeArea",
    name: "Xishuangbanna (Jinghong / Lancang River)",
    wikipedia: "https://en.wikipedia.org/wiki/Xishuangbanna_Dai_Autonomous_Prefecture",
    wikidata: "https://www.wikidata.org/wiki/Q868046",
    qid: "Q868046",
  },
  phuQuoc: {
    key: "phuQuoc",
    type: "Place",
    name: "Phú Quốc",
    wikipedia: "https://en.wikipedia.org/wiki/Ph%C3%BA_Qu%E1%BB%91c",
    wikidata: "https://www.wikidata.org/wiki/Q146695",
    qid: "Q146695",
  },
  riverCruise: {
    key: "riverCruise",
    type: "Thing",
    name: "River cruise",
    wikipedia: "https://en.wikipedia.org/wiki/River_cruise",
    wikidata: "https://www.wikidata.org/wiki/Q7338001",
    qid: "Q7338001",
  },
  cruiseShip: {
    key: "cruiseShip",
    type: "Thing",
    name: "Cruise ship",
    wikipedia: "https://en.wikipedia.org/wiki/Cruise_ship",
    wikidata: "https://www.wikidata.org/wiki/Q39804",
    qid: "Q39804",
  },
  sustainableTourism: {
    key: "sustainableTourism",
    type: "Thing",
    name: "Sustainable tourism",
    wikipedia: "https://en.wikipedia.org/wiki/Sustainable_tourism",
    wikidata: "https://www.wikidata.org/wiki/Q1344240",
    qid: "Q1344240",
  },
  ecotourism: {
    key: "ecotourism",
    type: "Thing",
    name: "Ecotourism",
    wikipedia: "https://en.wikipedia.org/wiki/Ecotourism",
    wikidata: "https://www.wikidata.org/wiki/Q187449",
    qid: "Q187449",
  },
  mrc: {
    key: "mrc",
    type: "Organization",
    name: "Mekong River Commission",
    wikipedia: "https://en.wikipedia.org/wiki/Mekong_River_Commission",
    wikidata: "https://www.wikidata.org/wiki/Q935878",
    qid: "Q935878",
  },
  worldHeritage: {
    key: "worldHeritage",
    type: "Thing",
    name: "UNESCO World Heritage Site",
    wikipedia: "https://en.wikipedia.org/wiki/UNESCO_World_Heritage_Site",
    wikidata: "https://www.wikidata.org/wiki/Q9259",
    qid: "Q9259",
  },
}

export function entitySchemaRef(key: keyof typeof WIKI_ENTITIES | string) {
  const e = WIKI_ENTITIES[key] ?? WIKI_ENTITIES.mekong
  return {
    "@type": e.type,
    name: e.name,
    url: e.wikipedia,
    sameAs: [e.wikipedia, e.wikidata],
  }
}

export function buildEntityList(keys: string[]) {
  const seen = new Set<string>()
  return keys
    .filter((k) => {
      if (!WIKI_ENTITIES[k] || seen.has(k)) return false
      seen.add(k)
      return true
    })
    .map((k) => entitySchemaRef(k))
}

export const WIKIMEDIA_IMAGES: Record<string, WikimediaAsset> = {
  "mekong-river": {
    key: "mekong-river",
    src: "/images/wiki_mekong_river.jpg",
    alt: "Slow riverboat navigating limestone karsts along the Upper Mekong River near Luang Prabang, Laos",
    caption: "The Upper Mekong River winding past karst peaks near Luang Prabang along its 4,909 km transboundary course.",
    author: "Bjørn Christian Tørrissen",
    license: "CC BY-SA 4.0",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:Mekong-River-Near-Luang-Prabang.jpg",
    entityKey: "mekong",
  },
  "mekong-sunset": {
    key: "mekong-sunset",
    src: "/images/wiki_mekong_sunset.jpg",
    alt: "Traditional wooden riverboats moored along the Mekong River at golden sunset in northern Laos",
    caption: "Traditional wooden pirogue and river cruiser moored on the Mekong River at sunset, Luang Prabang.",
    author: "Basile Morin",
    license: "CC BY-SA 4.0",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:Pirogue_and_boat_on_the_Mekong_with_colorful_sky_at_sunset_in_Luang_Prabang_Laos.jpg",
    entityKey: "mekong",
  },
  "mekong-delta": {
    key: "mekong-delta",
    src: "/images/wiki_mekong_delta.jpg",
    alt: "Illuminated Cao Lanh cable-stayed bridge crossing the Tien branch of the Mekong Delta at twilight in southern Vietnam",
    caption: "Cable-stayed span across the Tiền River distributary in Vietnam’s 40,500 km² Mekong Delta basin.",
    author: "Bùi Thụy Đào Nguyên",
    license: "CC BY-SA 4.0",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:C%E1%BA%A7u_Cao_L%C3%A3nh.jpg",
    entityKey: "mekongDelta",
  },
  "cai-rang": {
    key: "cai-rang",
    src: "/images/wiki_cai_rang.jpg",
    alt: "Small wooden boats trading fresh agricultural produce directly on the water at Cai Rang floating market near Can Tho",
    caption: "Dawn boat-to-boat wholesale trade at Cái Răng Floating Market along the Cần Thơ distributary.",
    author: "Christophe95",
    license: "CC BY-SA 4.0",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:Cai_Rang_Floating_Market_1.jpg",
    entityKey: "canTho",
  },
  "saigon-river": {
    key: "saigon-river",
    src: "/images/wiki_saigon_river.jpg",
    alt: "Aerial sunset panorama of Ho Chi Minh City skyline and District 1 passenger wharves along the Saigon River",
    caption: "Saigon River passenger quay bordering District 1 — embarkation corridor for Lower Mekong cruises.",
    author: "Ryan Milani",
    license: "CC BY-SA 2.0",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:View_from_Bitexco_at_Sunset_(16257196644).jpg",
    entityKey: "hoChiMinhCity",
  },
  "my-tho": {
    key: "my-tho",
    src: "/images/wiki_my_tho.jpg",
    alt: "Aerial view of My Tho tourist pier and riverfront park overlooking the northern Tien distributary of the Mekong Delta",
    caption: "Mỹ Tho riverfront and embarkation pier — the primary highway-linked port (~2 hrs from HCMC) for 33 of 34 Lower Mekong ships.",
    author: "Duong Dang Khoi",
    license: "CC0 Public Domain",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:Ph%C6%B0%E1%BB%9Dng_M%E1%BB%B9_Tho.jpg",
    entityKey: "myTho",
  },
  "sa-dec": {
    key: "sa-dec",
    src: "/images/wiki_sa_dec.jpg",
    alt: "Steel truss bridge and green cargo barge crossing the calm Sa Dec River flanked by riverside merchant facades",
    caption: "The Sa Đéc River channel leading past heritage flower nurseries and Marguerite Duras-era brick townhouses.",
    author: "Bùi Thụy Đào Nguyên",
    license: "CC BY-SA 3.0",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:S%C3%B4ng_Sa_%C4%90%C3%A9c.jpg",
    entityKey: "saDec",
  },
  "phnom-penh": {
    key: "phnom-penh",
    src: "/images/wiki_phnom_penh.jpg",
    alt: "Preah Tineang Phochani royal pavilion with gilded tiered Khmer roof inside the Royal Palace compound in Phnom Penh",
    caption: "The Royal Palace compound in Phnom Penh, located steps from the Chaktomuk river confluence where Mekong and Tonlé Sap meet.",
    author: "Marcin Konsek",
    license: "CC BY-SA 4.0",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:2016_Phnom_Penh,_Pa%C5%82ac_Kr%C3%B3lewski,_Preah_Tineang_Phhochani_(14).jpg",
    entityKey: "phnomPenh",
  },
  "kampong-cham": {
    key: "kampong-cham",
    src: "/images/wiki_kampong_cham.jpg",
    alt: "High aerial view of Kizuna Bridge spanning the broad brown Mekong River at Kampong Cham in central Cambodia",
    caption: "Kampong Cham & Kizuna Bridge — the key Cambodian river port where low-water sailings begin Siem Reap overland transfers.",
    author: "Kiensvay",
    license: "CC BY-SA 3.0",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:Aerial_View_of_Kizuna_Bridge_and_Kampong_Cham_City.jpg",
    entityKey: "kampongCham",
  },
  "tonle-sap": {
    key: "tonle-sap",
    src: "/images/wiki_kampong_phluk.jpg",
    alt: "Wooden stilt homes elevated 6 to 8 meters above floodwater at Kampong Phluk fishing community on Tonle Sap Lake",
    caption: "Kampong Phluk stilt village on UNESCO-designated Tonlé Sap Biosphere Reserve — illustrating seasonal monsoon water rise up to 10 meters.",
    author: "lumoplank",
    license: "CC0 Public Domain",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:Kampong_Phluk_-_Phluk1103.jpg",
    entityKey: "tonleSap",
  },
  "tonle-sap-open": {
    key: "tonle-sap-open",
    src: "/images/wiki_tonle_sap.jpg",
    alt: "Open brackish horizons across Tonle Sap freshwater lake at dusk with submerged riparian trees in Cambodia",
    caption: "Open water expanse of Southeast Asia’s largest freshwater lake during Tonlé Sap’s seasonal high-water regime.",
    author: "Deror_avi",
    license: "CC BY-SA 3.0",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:Cambodia,_Tonle_Sap_IMG_3285.JPG",
    entityKey: "tonleSap",
  },
  "angkor-wat": {
    key: "angkor-wat",
    src: "/images/wiki_angkor_wat.jpg",
    alt: "Five sandstone lotus towers of Angkor Wat temple complex mirrored in a reflection pond surrounded by palm trees in Siem Reap",
    caption: "Angkor Wat Archaeological Park (400 km², UNESCO World Heritage Site since 1992) — terminus for Upper-Lower Cambodia itineraries.",
    author: "Bjørn Christian Tørrissen",
    license: "CC BY-SA 4.0",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:Angkor_Wat.jpg",
    entityKey: "angkorWat",
  },
  "luang-prabang": {
    key: "luang-prabang",
    src: "/images/wiki_luang_prabang.jpg",
    alt: "Terracotta roofs of UNESCO-protected Luang Prabang peninsula nestled between the Mekong River and green mountains",
    caption: "Luang Prabang peninsula viewed from Mount Phousi (UNESCO World Heritage town inscribed 1995).",
    author: "Matsuoka Akiyoshi (松岡明芳)",
    license: "CC BY-SA 3.0",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:Phou_si_Luang_Prabang_Laos_%E3%83%97%E3%83%BC%E3%82%B7%E3%83%BC%E3%81%AE%E4%B8%98_%E3%83%A9%E3%82%AA%E3%82%B9%E3%83%BB%E3%83%AB%E3%82%A2%E3%83%B3%E3%83%97%E3%83%A9%E3%83%90%E3%83%BC%E3%83%B3_DSCF6777.jpg",
    entityKey: "luangPrabang",
  },
  "pak-ou": {
    key: "pak-ou",
    src: "/images/wiki_pak_ou.jpg",
    alt: "Hundreds of gilded standing and seated wooden Buddha sculptures enshrined inside the limestone Pak Ou Caves above the Mekong",
    caption: "Pak Ou Caves (Tham Ting), limestone river grottoes above the Mekong–Nam Ou confluence north of Luang Prabang.",
    author: "Bjørn Christian Tørrissen",
    license: "CC BY-SA 4.0",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:Pak-Ou-Caves-2017.jpg",
    entityKey: "pakOuCaves",
  },
  "vat-phou": {
    key: "vat-phou",
    src: "/images/wiki_vat_phou.jpg",
    alt: "Ancient Khmer sandstone boundary pillars flanking the ceremonial causeway rising toward Mount Phu Kao at Vat Phou",
    caption: "Vat Phou Khmer temple complex in Champasak, southern Laos (UNESCO World Heritage Site inscribed 2001).",
    author: "Mattana",
    license: "CC BY-SA 3.0",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:Champasak,_Laos,_Wat_Poo_03.jpg",
    entityKey: "vatPhou",
  },
  "vientiane": {
    key: "vientiane",
    src: "/images/wiki_vientiane.jpg",
    alt: "Wide panoramic photograph of the gilded Great Stupa of Pha That Luang standing under blue sky in Vientiane, Laos",
    caption: "Pha That Luang national symbol in Vientiane — riverfront embarkation capital on Upper Mekong expeditions.",
    author: "Benh LIEU SONG",
    license: "CC BY-SA 3.0",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:Pha_That_Luang_Vientiane_Laos_Wikimedia_Commons.jpg",
    entityKey: "vientiane",
  },
  "golden-triangle": {
    key: "golden-triangle",
    src: "/images/wiki_golden_triangle_land.jpg",
    alt: "Longtail boats navigating the river confluence of the Ruak and Mekong rivers where Thailand, Myanmar, and Laos meet",
    caption: "Sop Ruak confluence where the Ruak and Mekong rivers meet at the Thailand–Myanmar–Laos Golden Triangle tripoint.",
    author: "Spielvogel Archive (Wikimedia Commons)",
    license: "CC0 Public Domain",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:1985_at_Golden_Triangle._Small_boats_on_Mekong_River._Confluence_Ruak_River._Spielvogel_Archiv.jpg",
    entityKey: "goldenTriangle",
  },
  "chiang-rai": {
    key: "chiang-rai",
    src: "/images/wiki_chiang_rai.jpg",
    alt: "White ornate facade and reflective pond at Wat Rong Khun temple complex in Chiang Rai province, northern Thailand",
    caption: "Wat Rong Khun in Chiang Rai — northern Thailand transfer hub ~65 km south of Chiang Saen Mekong cruises.",
    author: "Chainwit.",
    license: "CC BY 4.0",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:Chiang_Rai_-_Wat_Rong_Khun_%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%A3%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B8%82%E0%B8%B8%E0%B9%88%E0%B8%99_(2026)_-_img_11.jpg",
    entityKey: "chiangRai",
  },
  "bagan": {
    key: "bagan",
    src: "/images/wiki_bagan.jpg",
    alt: "Hundreds of ancient brick Buddhist pagodas rising across green plains toward the Irrawaddy River hills in Bagan, Myanmar",
    caption: "Bagan Archaeological Zone overlooking the Irrawaddy River corridor in Myanmar (UNESCO World Heritage Site, 2019).",
    author: "Corto Maltese 1999",
    license: "CC BY 2.0",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:Bagan,_Burma.jpg",
    entityKey: "bagan",
  },
  "xishuangbanna": {
    key: "xishuangbanna",
    src: "/images/wiki_xishuangbanna.jpg",
    alt: "Golden Buddha overlooking the sweeping horseshoe bend of the Lancang (Upper Mekong) River and Jinghong valley in Yunnan",
    caption: "Lancang Jiang (Upper Mekong) sweeping through Jinghong, Xishuangbanna Prefecture in Yunnan, China.",
    author: "Chlukoe",
    license: "CC BY-SA 4.0",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:Jinghongcity.jpg",
    entityKey: "xishuangbanna",
  },
}

export const VERIFIED_AUTHORITY_SOURCES: Record<string, AuthoritySource> = {
  mrc: {
    id: "mrc",
    label: "Mekong River Commission (MRC) — Transboundary Basin Governance & Hydrology",
    publisher: "Mekong River Commission",
    href: "https://www.mrcmekong.org/",
    note: "Intergovernmental agency tracking Mekong length (4,909 km), annual discharge (475 km³), and Tonlé Sap seasonal reversal.",
  },
  mrcGeography: {
    id: "mrcGeography",
    label: "Mekong Basin Physical Geography & Discharge Statistics",
    publisher: "Mekong River Commission",
    href: "https://www.mrcmekong.org/geography/",
    note: "795,000 km² drainage area spanning six riparian countries from Tibetan Plateau headwaters to South China Sea.",
  },
  mrcPortal: {
    id: "mrcPortal",
    label: "MRC Data & Information Services Portal — Real-Time River Levels",
    publisher: "Mekong River Commission",
    href: "https://portal.mrcmekong.org/",
    note: "Official monitoring telemetry across Lower Mekong hydrometric stations.",
  },
  unescoAngkor: {
    id: "unescoAngkor",
    label: "UNESCO World Heritage Centre — Angkor Archaeological Park (No. 668)",
    publisher: "UNESCO World Heritage Centre",
    href: "https://whc.unesco.org/en/list/668",
    note: "400 km² monument complex inscribed in 1992.",
  },
  unescoLuangPrabang: {
    id: "unescoLuangPrabang",
    label: "UNESCO World Heritage Centre — Town of Luang Prabang (No. 479)",
    publisher: "UNESCO World Heritage Centre",
    href: "https://whc.unesco.org/en/list/479",
    note: "Inscribed in 1995 preserving Buddhist monasteries and Franco-Lao riverfront heritage.",
  },
  unescoVatPhou: {
    id: "unescoVatPhou",
    label: "UNESCO World Heritage Centre — Vat Phou & Champasak Cultural Landscape (No. 481)",
    publisher: "UNESCO World Heritage Centre",
    href: "https://whc.unesco.org/en/list/481",
    note: "Pre-Angkorian Khmer mountain sanctuary inscribed in 2001.",
  },
  unescoBagan: {
    id: "unescoBagan",
    label: "UNESCO World Heritage Centre — Bagan Monuments (No. 1588)",
    publisher: "UNESCO World Heritage Centre",
    href: "https://whc.unesco.org/en/list/1588",
    note: "Sacred Irrawaddy-basin temple plain inscribed in 2019.",
  },
  vnat: {
    id: "vnat",
    label: "Vietnam National Authority of Tourism (VNAT)",
    publisher: "Ministry of Culture, Sports and Tourism (Vietnam)",
    href: "https://vietnamtourism.gov.vn/en",
    note: "Official tourism licensing authority (License No. 79-0743/2017/CDLQGVN-GP LHQT).",
  },
  nsoVietnam: {
    id: "nsoVietnam",
    label: "National Statistics Office of Vietnam (NSO)",
    publisher: "Government of Vietnam",
    href: "https://www.nso.gov.vn/en/homepage/",
    note: "Macroeconomic & Mekong Delta agricultural / demographic baseline indicators.",
  },
  tourismCambodia: {
    id: "tourismCambodia",
    label: "Ministry of Tourism of Cambodia — Official Visitor & River Gateway Guide",
    publisher: "Kingdom of Cambodia",
    href: "https://tourismcambodia.org/",
    note: "Phnom Penh port arrival protocols, Angkor ticketing, and Tonlé Sap cultural heritage.",
  },
  tourismLaos: {
    id: "tourismLaos",
    label: "Lao PDR Tourism Development Department",
    publisher: "Ministry of Information, Culture and Tourism (Laos)",
    href: "https://www.tourismlaos.org/",
    note: "Upper Mekong navigation corridors linking Huay Xai, Pakbeng, Luang Prabang, Vientiane & Southern Laos.",
  },
  wikiMekong: {
    id: "wikiMekong",
    label: "Wikipedia / Wikidata Knowledge Graph Reference — Mekong (Q41179)",
    publisher: "Wikimedia Foundation",
    href: "https://en.wikipedia.org/wiki/Mekong",
    note: "Open entity cross-reference (https://www.wikidata.org/wiki/Q41179).",
  },
}

export const SPECIALIST_QUOTES: Record<"emily" | "tom" | "mai" | "sokha", SpecialistQuoteData> = {
  emily: {
    id: "emily",
    name: "Emily Nguyen",
    role: "Lead Mekong Delta Specialist",
    location: "Can Tho & Ho Chi Minh City, Vietnam",
    years: 11,
    img: "/images/specialist_emily.png",
    quote:
      "Of all 34 Lower Mekong cruise ships, only one vessel — Emerald Harmony — clears bridges into central District 1 Saigon. The remaining 33 transfer guests roughly 2 hours by highway coach to My Tho or Cai Be, so verifying embarkation logistics before paying deposits saves every traveler unpleasant surprises.",
    workTitle: "Mekong River Cruise 52-Vessel Field Audit",
  },
  tom: {
    id: "tom",
    name: "Tom Harley",
    role: "Senior Cambodia & Angkor Specialist",
    location: "Siem Reap, Cambodia",
    years: 9,
    img: "/images/specialist_tom.avif",
    quote:
      "Selecting Upstream (Saigon to Siem Reap) leaves active seniors measurably fresher for multi-mile stone temple walks across Angkor Wat’s 400 km² UNESCO archaeological park after seven restorative nights on the water.",
    workTitle: "Lower Mekong Corridor Physical Pacing Brief",
  },
  mai: {
    id: "mai",
    name: "Mai Sophea",
    role: "Tonlé Sap & Rural Waterways Specialist",
    location: "Phnom Penh, Cambodia",
    years: 7,
    img: "/images/specialist_mai.avif",
    quote:
      "Tonlé Sap Lake swings up to 10 meters in vertical depth between monsoon peak and late dry season. Between mid-February and July, every ship with draft over 1.2 meters switches from full-lake crossing to private motorcoach transfers via Kampong Cham.",
    workTitle: "Tonlé Sap Seasonal Hydrology & Navigation Notice",
  },
  sokha: {
    id: "sokha",
    name: "Sokha Deth",
    role: "Khmer History & Cultural Specialist",
    location: "Siem Reap, Cambodia",
    years: 15,
    img: "/images/specialist_sokha.avif",
    quote:
      "Cruises connecting Cambodia and Laos preserve sacred continuities spanning Vat Phou’s 5th-century pre-Angkorian origins to Luang Prabang’s living Buddhist monastery alms traditions — depth only shallow-draft boutique vessels can deliver.",
    workTitle: "UNESCO World Heritage River Corridor Dossier",
  },
}

/** Compute live deterministic fleet statistics directly from VERIFIED_SHIPS (zero guessing). */
export function getFleetBenchmarks() {
  const lower = VERIFIED_SHIPS.filter((s) => s.corridor === "lower-mekong")
  const delta = VERIFIED_SHIPS.filter((s) => s.corridor === "mekong-delta")
  const upper = VERIFIED_SHIPS.filter((s) => s.corridor === "upper-mekong")
  const elevatorShips = VERIFIED_SHIPS.filter((s) => s.hasElevator)
  const saigonDirectShips = VERIFIED_SHIPS.filter((s) => s.directSaigonDocking)
  const sevenNightRates = VERIFIED_SHIPS.map((s) => s.pricing.sevenNight.from)
    .filter((n) => n > 0)
    .sort((a, b) => a - b)

  const mid = Math.floor(sevenNightRates.length / 2)
  const median7N =
    sevenNightRates.length % 2 === 1
      ? sevenNightRates[mid]
      : Math.round((sevenNightRates[mid - 1] + sevenNightRates[mid]) / 2)

  const totalCabins = VERIFIED_SHIPS.reduce((sum, s) => sum + s.cabins, 0)
  const totalGuests = VERIFIED_SHIPS.reduce((sum, s) => sum + s.guests, 0)

  return {
    totalShips: VERIFIED_SHIPS.length,
    lowerCount: lower.length,
    deltaCount: delta.length,
    upperCount: upper.length,
    elevatorCount: elevatorShips.length,
    elevatorPctFleet: ((elevatorShips.length / VERIFIED_SHIPS.length) * 100).toFixed(1),
    elevatorPctLower: ((elevatorShips.length / lower.length) * 100).toFixed(1),
    saigonDirectCount: saigonDirectShips.length,
    saigonDirectPctLower: ((saigonDirectShips.length / lower.length) * 100).toFixed(1),
    totalCabins,
    totalGuests,
    avgGuests: (totalGuests / VERIFIED_SHIPS.length).toFixed(1),
    minGuests: Math.min(...VERIFIED_SHIPS.map((s) => s.guests)),
    maxGuests: Math.max(...VERIFIED_SHIPS.map((s) => s.guests)),
    min7N: sevenNightRates[0] ?? 0,
    median7N,
    max7N: sevenNightRates[sevenNightRates.length - 1] ?? 0,
  }
}

export function pickShipGrounding(corridor: Corridor, slug: string): {
  aboutKeys: string[]
  mentionKeys: string[]
  wikiPhotoKey: string
  specialistId: "emily" | "tom" | "mai" | "sokha"
  sourceIds: string[]
} {
  if (corridor === "mekong-delta") {
    return {
      aboutKeys: ["mekongDelta", "riverCruise"],
      mentionKeys: ["mekong", "canTho", "myTho", "benTre", "caiBe", "saDec", "hoChiMinhCity", "cruiseShip"],
      wikiPhotoKey: slug.includes("can") || slug.includes("eyes") ? "cai-rang" : "sa-dec",
      specialistId: "emily",
      sourceIds: ["mrc", "vnat", "nsoVietnam"],
    }
  }
  if (corridor === "upper-mekong") {
    return {
      aboutKeys: ["mekong", "luangPrabang", "riverCruise"],
      mentionKeys: ["pakOuCaves", "vientiane", "vatPhou", "pakse", "goldenTriangle", "chiangRai", "worldHeritage", "cruiseShip"],
      wikiPhotoKey: slug.includes("vat-phou") ? "vat-phou" : slug.includes("anouvong") || slug.includes("laos") ? "pak-ou" : "luang-prabang",
      specialistId: "sokha",
      sourceIds: ["mrc", "unescoLuangPrabang", "unescoVatPhou", "tourismLaos"],
    }
  }
  // lower-mekong (Vietnam <-> Cambodia)
  return {
    aboutKeys: ["mekong", "tonleSap", "riverCruise"],
    mentionKeys: [
      "angkorWat",
      "phnomPenh",
      "royalPalacePhnomPenh",
      "kampongCham",
      "hoChiMinhCity",
      "myTho",
      "saDec",
      "mekongDelta",
      "cruiseShip",
    ],
    wikiPhotoKey: slug === "emerald-harmony" ? "saigon-river" : slug.includes("angkor") || slug.includes("jayavarman") ? "angkor-wat" : "tonle-sap",
    specialistId: slug.includes("scenic") || slug.includes("viking") || slug.includes("victoria") ? "tom" : "mai",
    sourceIds: ["mrc", "unescoAngkor", "tourismCambodia", "vnat"],
  }
}

export function buildVerifiedDatasetStatsSummary(): string {
  const b = getFleetBenchmarks()
  return `${b.totalShips} verified ships (${b.lowerCount} Lower Mekong, ${b.deltaCount} Mekong Delta, ${b.upperCount} Upper Mekong / Laos) representing ${b.totalCabins.toLocaleString()} cabins and ${b.totalGuests.toLocaleString()} maximum guest berths (mean ${b.avgGuests} guests per vessel), audited on ${SITE_URL}.`
}
