// Shared ship data for all Mekong destinations

export type Ship = {
  id: string
  name: string
  type: string
  style: string // editorial sub-label
  guests: number
  cabins: number
  regions: string[]
  tagline: string
  description: string
  image: string
  highlights: string[]
}

const ALL_VIETNAM_CAMBODIA_SHIPS: Ship[] = [
  {
    id: "aqua-mekong",
    name: "Aqua Mekong",
    type: "Ultra-Luxury Expedition",
    style: "The architect's river dream",
    guests: 40,
    cabins: 20,
    regions: ["Vietnam Mekong", "Cambodia Mekong"],
    tagline: "Floor-to-ceiling glass. The river has no walls here.",
    description:
      "A vessel designed like a gallery and sailed like a secret. The Aqua Mekong brought a new visual language to the Mekong — one of open space, natural light, and the kind of quiet that only comes when everything around you has been thought through. Michelin-trained chefs. A pool on the sundeck. The river, always present.",
    image: "/images/aqua_mekong_exterior_frontview.webp",
    highlights: ["20 suites with river-view windows", "Infinity pool on sundeck", "Michelin-inspired dining", "Private excursion kayaks"],
  },
  {
    id: "scenic-spirit",
    name: "Scenic Spirit",
    type: "All-Inclusive Ultra-Luxury",
    style: "European five-star space and butler service",
    guests: 68,
    cabins: 34,
    regions: ["Vietnam Mekong", "Cambodia Mekong"],
    tagline: "Ultra-luxury all-inclusive with private Sun Lounge balconies.",
    description:
      "Custom-built to deliver five-star European luxury to the Mekong. With only 68 guests served by 56 crew members, the passenger-to-space ratio is among the highest of any ship in Southeast Asia. 100% all-balcony suites with personal butler service and passenger elevator.",
    image: "/images/scenic_spirit_overview.jpg",
    highlights: ["Scenic Sun Lounge convertible balcony", "Passenger elevator connecting 3 decks", "100% all-inclusive with 24/7 butler", "Sun Deck pool, steam sauna & spa"],
  },
  {
    id: "viking-saigon",
    name: "Viking Saigon",
    type: "Scandinavian Luxury",
    style: "Understated Nordic serenity",
    guests: 80,
    cabins: 40,
    regions: ["Vietnam Mekong", "Cambodia Mekong"],
    tagline: "Understated Scandinavian elegance on the storied Mekong.",
    description:
      "Custom-built in 2021, Viking Saigon reflects the clean lines and understated serenity of Scandinavian design. Hosting 80 guests in all-outside staterooms, the ship offers passenger elevator access across all residential decks and heated bathroom floors.",
    image: "/images/viking_saigon_exterior.jpg",
    highlights: ["Heated bathroom floors (unique on Mekong)", "Scandinavian clean-lined luxury aesthetics", "Passenger elevator across residential decks", "Infinity plunge pool at ship's stern"],
  },
  {
    id: "emerald-harmony",
    name: "Emerald Harmony",
    type: "Contemporary Urban Luxury",
    style: "Direct central Saigon docking",
    guests: 84,
    cabins: 42,
    regions: ["Vietnam Mekong", "Cambodia Mekong"],
    tagline: "Purpose-built modern luxury that sails straight into central Saigon.",
    description:
      "Unlike most larger Mekong vessels that must dock 1.5 to 2 hours south in Mỹ Tho, Emerald Harmony was custom-engineered with low air draft to sail directly up the Saigon River to dock at central Saigon (District 4 / Nhà Rồng).",
    image: "/images/emerald_harmony_exterior.jpg",
    highlights: ["Docks directly at central Saigon (District 4)", "Electronic drop-down balcony windows", "Horizon Deck infinity swimming pool", "ESPA luxury bath amenities"],
  },
  {
    id: "amadara",
    name: "AmaDara",
    type: "French Colonial Luxury",
    style: "Authentic Twin Balcony elegance",
    guests: 124,
    cabins: 62,
    regions: ["Vietnam Mekong", "Cambodia Mekong"],
    tagline: "French Colonial elegance with signature Twin Balconies.",
    description:
      "AmaWaterways' flagship on the Mekong features authentic French Colonial architecture, rich wood carvings, and signature Twin Balconies combining an outside step-out balcony with a French balcony.",
    image: "/images/amadara_exterior.jpg",
    highlights: ["Signature Twin Balconies in every stateroom", "Separate bathtub and rain shower in all rooms", "The Chef's Table specialty dining", "Sun deck pool with swim-up bar"],
  },
  {
    id: "avalon-saigon",
    name: "Avalon Saigon",
    type: "Suite Ship River Cruise",
    style: "Beds facing the river panorama",
    guests: 36,
    cabins: 18,
    regions: ["Vietnam Mekong", "Cambodia Mekong"],
    tagline: "Open-Air Balconies with beds facing the water.",
    description:
      "Avalon Waterways' custom-designed suite ship on the Mekong features wall-to-wall, floor-to-ceiling panoramic windows that slide open 9 feet, transforming the entire stateroom into a massive Open-Air Balcony.",
    image: "/images/avalon_saigon_exterior.jpg",
    highlights: ["Beds face 100% directly towards the river", "14-foot wall-to-wall panoramic windows", "Open-Air Balcony design", "Intimate 36-passenger capacity"],
  },
  {
    id: "mekong-jewel",
    name: "Mekong Jewel",
    type: "All-Suite Eco-Luxury",
    style: "Sustainable modern luxury on the delta",
    guests: 68,
    cabins: 34,
    regions: ["Vietnam Mekong", "Cambodia Mekong"],
    tagline: "The newest ship on the oldest river. Built to listen.",
    description:
      "All-suite eco-conscious river cruising operated by Lotus Cruises and Uniworld. Reclaimed timber interiors, private balconies in every suite, swimming pool on the top deck, and passenger elevator.",
    image: "/images/mekong_jewel_exterior.jpg",
    highlights: ["100% all-suite accommodations with private balconies", "Passenger elevator across cabin decks", "Sundeck swimming pool & spa", "Advanced eco-friendly water purification"],
  },
  {
    id: "the-jahan",
    name: "The Jahan",
    type: "Colonial Heritage Luxury",
    style: "Evoking the British-India era",
    guests: 52,
    cabins: 26,
    regions: ["Vietnam Mekong", "Cambodia Mekong"],
    tagline: "An opulent riverboat evoking the romance of former British India.",
    description:
      "Named after one of the Mughal Empire's greatest rulers, The Jahan carries that ambition on water. Carved teak, brass fittings, and a library that smells of old paper. The river slides past your window like a film reel of another century.",
    image: "/images/the_jahan_banner.jpg",
    highlights: ["Heritage colonial interiors", "Library & observation lounge", "26 private suites", "Daily cultural immersion programs"],
  },
  {
    id: "jayavarman",
    name: "Jayavarman",
    type: "Boutique Heritage",
    style: "Named after Angkor's great king",
    guests: 54,
    cabins: 27,
    regions: ["Vietnam Mekong", "Cambodia Mekong"],
    tagline: "History doesn't feel distant here. It feels like it's in the next room.",
    description:
      "Colonial teak, hand-stitched fabrics, the smell of frangipani at dusk. The Jayavarman is a floating boutique gallery inspired by the golden age of French Indochina and Khmer artistry. Smaller than most, deeper than all of them.",
    image: "/images/jayavarman_banner.jpg",
    highlights: ["Khmer-inspired design details", "27 boutique heritage staterooms", "Expert cultural guides", "Private balcony suites"],
  },
  {
    id: "mekong-symphony",
    name: "Mekong Symphony",
    type: "Modern Comfort Cruise",
    style: "Composed for the discerning traveller",
    guests: 48,
    cabins: 24,
    regions: ["Vietnam Mekong", "Cambodia Mekong"],
    tagline: "Every morning on the river is a different movement.",
    description:
      "The Mekong Symphony moves with purpose — spacious suites from 28 m², generous sun deck with pool, and itineraries that feel composed rather than crowded. For travellers who want the full delta experience without sacrificing comfort.",
    image: "/images/mekong_symphony_exterior.jpg",
    highlights: ["Sun deck with pool & panoramic bar", "24 river-view suites", "Tonle Sap panoramic dining", "Village excursions daily"],
  },
  {
    id: "mekong-princess",
    name: "Mekong Princess",
    type: "Romantic Boutique",
    style: "Small, elegant, entirely yours",
    guests: 28,
    cabins: 14,
    regions: ["Vietnam Mekong", "Cambodia Mekong"],
    tagline: "The river's most intimate address.",
    description:
      "Fourteen cabins. Never more. The Mekong Princess earns her name through scale — small enough that the crew knows your coffee order by morning two, graceful enough that you forget you're moving.",
    image: "/images/mekong_princess_exterior.jpg",
    highlights: ["14 intimate cabins", "Personalized butler service", "Signature cocktail bar", "Sunset sampan excursions"],
  },
  {
    id: "tonle-pandaw",
    name: "Tonle Pandaw",
    type: "Heritage Expedition",
    style: "Teak & brass, as it should be",
    guests: 48,
    cabins: 24,
    regions: ["Vietnam Mekong", "Cambodia Mekong"],
    tagline: "Built from history. Sailed into it.",
    description:
      "Pandaw ships are built to a 1947 Irrawaddy Flotilla blueprint — all teak and polished brass, with open veranda decks that let the river in at every hour. Includes 20 promenade staterooms plus four expansive 40 m² Upper Deck Suites.",
    image: "/images/tonle_pandaw_header.webp",
    highlights: ["1947 heritage blueprint design", "4 expansive 40 m² Upper Deck Suites", "Tonle Sap Lake excursions", "Included shore excursions"],
  },
  {
    id: "bassac-pandaw",
    name: "Bassac Pandaw",
    type: "Classic River Expedition",
    style: "The quiet one. The good one.",
    guests: 56,
    cabins: 28,
    regions: ["Vietnam Mekong", "Cambodia Mekong"],
    tagline: "Named for the tributary. Shaped by the river.",
    description:
      "The Bassac Pandaw navigates the quieter arms of the delta — the tributaries and backwaters that larger ships can't reach, with 28 classic teak staterooms across Main and Upper Decks.",
    image: "/images/bassac_pandaw_header.webp",
    highlights: ["Backwater access routes", "28 teak-lined staterooms", "Expert naturalist guides", "Bicycle excursion kit"],
  },
  {
    id: "mekong-navigator",
    name: "Mekong Navigator",
    type: "Grand Luxury",
    style: "For those who've earned it",
    guests: 68,
    cabins: 34,
    regions: ["Vietnam Mekong", "Cambodia Mekong"],
    tagline: "All-suite. All yours. Nothing left to chance.",
    description:
      "The Navigator is the grand one — sweeping decks, impeccable service, a kind of calm that only comes when everything has been thought of. Inspired by the French Indochina era across 34 residential suites.",
    image: "/images/mekong_navigator_exterior.jpg",
    highlights: ["34 all-suite accommodations", "French colonial interiors", "Spa & wellness deck", "Champagne welcome"],
  },
  {
    id: "indochina-pandaw",
    name: "Indochina Pandaw",
    type: "Heritage Expedition",
    style: "Where the name says everything",
    guests: 56,
    cabins: 28,
    regions: ["Vietnam Mekong", "Cambodia Mekong"],
    tagline: "Two countries. One river. No two days the same.",
    description:
      "The Indochina Pandaw was built for journeys that cross borders — Vietnam into Cambodia and back again, following the river as it doesn't care about lines on maps. Heritage teak, veranda decks, the daily rhythms of life at water level.",
    image: "/images/indochina_pandaw_header.webp",
    highlights: ["Cross-border itineraries", "Veranda deck dining", "28 teak staterooms", "Border crossing assistance"],
  },
  {
    id: "victoria-mekong",
    name: "Victoria Mekong",
    type: "Cultural Immersion",
    style: "Built for those who want to feel it all",
    guests: 70,
    cabins: 35,
    regions: ["Vietnam Mekong", "Cambodia Mekong"],
    tagline: "If you travel to be changed, not just impressed — this is your ship.",
    description:
      "Markets at dawn. Cooking classes by afternoon. The best seat on the sundeck for golden hour. The Victoria Mekong doesn't let you stay passive — it pulls you into the delta's life with both hands.",
    image: "/images/victoria_mekong_sideview.jpg",
    highlights: ["4-deck passenger elevator", "Daily cultural immersion program", "35 river-view staterooms", "Eco-conscious solar-assisted design"],
  },
  {
    id: "toum-tiou-ii",
    name: "Toum Tiou II",
    type: "Boutique Wooden Vessel",
    style: "Hand-built. Heart-first.",
    guests: 28,
    cabins: 14,
    regions: ["Vietnam Mekong", "Cambodia Mekong"],
    tagline: "Some ships feel like someone built them with love. This is one.",
    description:
      "A traditional colonial vessel, handcrafted and intimate. Toum Tiou II carries just 28 guests across 14 cabins through the quietest parts of the Mekong — where the water is brown and wide and the silence is absolute.",
    image: "/images/toum_tiou_ii_vessel.jpg",
    highlights: ["14 handcrafted wooden cabins", "Shallow-draft boutique hull", "Access to shallow backwaters", "Open-air panoramic restaurant"],
  },
  {
    id: "indochine-ii",
    name: "Indochine II",
    type: "Classic Heritage",
    style: "Second in name. First in character.",
    guests: 62,
    cabins: 31,
    regions: ["Vietnam Mekong", "Cambodia Mekong"],
    tagline: "The river runs through everything she does.",
    description:
      "Inspired by her older sister with private balconies across all 31 staterooms and a sun deck swimming pool. The Indochine II moves between Vietnam and Cambodia with five-anchor colonial comfort.",
    image: "/images/indochine_ii_exterior.jpg",
    highlights: ["100% private balcony cabins", "31 climate-controlled staterooms", "Sun deck swimming pool", "French-Vietnamese cuisine"],
  },
  {
    id: "indochine-i",
    name: "Indochine I",
    type: "Classic Heritage",
    style: "The original. Still the one.",
    guests: 48,
    cabins: 24,
    regions: ["Vietnam Mekong", "Cambodia Mekong"],
    tagline: "She's been sailing this river since before it was fashionable.",
    description:
      "The original Indochine — exotic hardwood interiors carrying an authentic sense of place across 24 river-view cabins. She fits into the Mekong's rhythms the way only time can teach a ship to do.",
    image: "/images/indochine_i_exterior.jpg",
    highlights: ["24 classic hardwood cabins", "Original teak fittings", "Panoramic dining restaurant", "Guided village walks"],
  },
  {
    id: "mekong-pandaw",
    name: "Mekong Pandaw",
    type: "Expedition Heritage",
    style: "The river's own ship",
    guests: 48,
    cabins: 24,
    regions: ["Vietnam Mekong", "Cambodia Mekong"],
    tagline: "Named for the river. Built to understand it.",
    description:
      "There's a reason the Mekong Pandaw shares her name with the waterway. Refitted with 24 upper and main deck staterooms plus a professional spa, gym, and library lounge, she was built for this river.",
    image: "/images/mekong_pandaw_header.webp",
    highlights: ["Designed for Mekong navigation", "Open teak deck dining", "24 veranda staterooms", "Onboard spa, gym & library lounge"],
  },
  {
    id: "lan-diep",
    name: "Lan Diep",
    type: "Colonial Heritage Vessel",
    style: "Intimate wood-paneled river cruising",
    guests: 44,
    cabins: 22,
    regions: ["Vietnam Mekong", "Cambodia Mekong"],
    tagline: "Twenty-two wood-paneled cabins. Deep delta access.",
    description:
      "A boutique colonial wooden vessel cruising between Saigon and Siem Reap with 22 air-conditioned exterior cabins, panoramic dining restaurant, and shaded sun deck solarium.",
    image: "/images/lan_diep_exterior.jpg",
    highlights: ["22 exotic-wood cabins", "Upper & Main Deck accommodations", "Panoramic dining hall", "Sundeck lounge bar"],
  },
]

const LAOS_SHIPS: Ship[] = [
  {
    id: "anouvong",
    name: "Anouvong",
    type: "Heritage Boutique",
    style: "Named after Laos's legendary king",
    guests: 20,
    cabins: 10,
    regions: ["Laos Mekong"],
    tagline: "A king's river, sailed with a king's patience.",
    description:
      "Named after the last king of Vientiane, the Anouvong carries a quiet nobility through the upper Mekong. The slow bends of the Laotian river suit her temperament — unhurried, golden, and impossibly serene.",
    image: "/images/anouvong_exterior.jpg",
    highlights: ["10 heritage-style staterooms", "Luang Prabang excursions", "Buddhist temple visits at dawn", "Laotian cuisine on board"],
  },
  {
    id: "boheme",
    name: "Bohème",
    type: "Ultra-Luxury Boutique",
    style: "For the traveller with a notebook",
    guests: 26,
    cabins: 13,
    regions: ["Laos Mekong"],
    tagline: "Inspiration arrives at water level.",
    description:
      "The Bohème carries just 26 guests in 13 bespoke suites — six Deluxe Balcony Suites, six Premier View Suites, and the crowning 60 m² Royal Suite — through Laos's most painterly river gorges.",
    image: "/images/boheme_drone_exterior.jpg",
    highlights: ["13 design-forward suites (incl. Royal Suite)", "Curated riverside workshops", "Top-deck bar & spa treatments", "Luang Prabang to Vientiane voyages"],
  },
  {
    id: "mekong-pearl",
    name: "Mekong Pearl",
    type: "Comfort Expedition",
    style: "Polished. Precise. Perfectly pitched.",
    guests: 29,
    cabins: 15,
    regions: ["Laos Mekong"],
    tagline: "The river reveals itself to those who slow down.",
    description:
      "Custom-built in 2017 to navigate the upper Mekong's granite rapids with style — 15 teak-paneled cabins (including 2 Deluxe Balcony Suites), a generous canopy sundeck, and seasoned local guides.",
    image: "/images/mekong_pearl_exterior.jpg",
    highlights: ["15 river-view cabins", "Sundeck with retractable canopy", "Hill tribe village visits", "Upper Mekong Laos specialist"],
  },
  {
    id: "laos-pandaw",
    name: "Laos Pandaw",
    type: "Heritage Teak Expedition",
    style: "Built for Laos. Born for it.",
    guests: 20,
    cabins: 10,
    regions: ["Laos Mekong"],
    tagline: "Teak decks. Open verandas. The river, always within reach.",
    description:
      "A shallow-draft Pandaw vessel built to the 1947 blueprint with all 10 staterooms on Main Deck so her low profile reaches narrow gorges from Vientiane toward the Golden Triangle.",
    image: "/images/laos_pandaw_header.webp",
    highlights: ["1947 heritage blueprint design", "Northern Laos routes", "10 teak Main Deck staterooms", "All shore excursions included"],
  },
  {
    id: "champa-pandaw",
    name: "Champa Pandaw",
    type: "Floral Heritage",
    style: "Named after Laos's national flower",
    guests: 28,
    cabins: 14,
    regions: ["Laos Mekong"],
    tagline: "The frangipani blooms. The river turns gold. You understand.",
    description:
      "Named for the champa flower — Laos's fragrant national bloom — this K-class vessel carries 28 guests in 14 teak staterooms across Luang Prabang, Vientiane, and Northern Thailand.",
    image: "/images/champa_pandaw_header.webp",
    highlights: ["14 teak-panelled staterooms", "Open-air saloon & teak promenade", "Golden Triangle expeditions", "Luang Prabang alms-giving ceremony"],
  },
  {
    id: "mekong-star",
    name: "Mekong Star",
    type: "Modern Comfort",
    style: "The one that earns its name at night",
    guests: 24,
    cabins: 12,
    regions: ["Laos Mekong"],
    tagline: "On the upper Mekong, the stars are worth staying up for.",
    description:
      "An intimate 12-suite Upper Mekong flagship (Deluxe, Executive, and 39 m² Signature Suites) built for quiet nights anchored under Laotian starfields between Huay Xai, Luang Prabang, and Vientiane.",
    image: "/images/mekong_star_exterior.jpg",
    highlights: ["Open-air stargazing sun deck", "12 suites up to 39 m²", "Panoramic restaurant & 2 bars", "Remote village access"],
  },
  {
    id: "sabaidee-pandaw",
    name: "Sabaidee Pandaw",
    type: "Welcoming Heritage",
    style: "Sabaidee — welcome. And you will be.",
    guests: 28,
    cabins: 14,
    regions: ["Laos Mekong"],
    tagline: "The Laotian greeting given freely. This ship lives up to it.",
    description:
      "Carrying 28 guests across 14 spacious 16 m² teak staterooms (8 Main Deck and 6 Upper Deck) with flexible indoor/outdoor bistro dining between Vientiane, Luang Prabang, and Northern Thailand.",
    image: "/images/sabaidee_pandaw_header.webp",
    highlights: ["14 welcoming teak staterooms", "Indoor & outdoor bistro dining", "Monk blessing ceremony", "Full Vientiane to Chiang Saen routes"],
  },
  {
    id: "mekong-sun",
    name: "Mekong Sun",
    type: "Solar-Aware Modern",
    style: "First light. Last light. Both are yours.",
    guests: 28,
    cabins: 14,
    regions: ["Laos Mekong"],
    tagline: "The Mekong at dawn is a different river entirely. Wake up early.",
    description:
      "The pioneering Upper Mekong boutique cruiser with 14 teak cabins accommodating 28 guests across two decks plus an open sun deck between Chiang Saen, Luang Prabang, and Vientiane.",
    image: "/images/mekong_sun_exterior.jpg",
    highlights: ["14 teak river-view cabins", "Upper & Main Deck staterooms", "Open-air teak sun deck", "Laos & Thailand river voyages"],
  },
]

export const SHIPS_BY_DESTINATION: Record<string, { ships: Ship[]; heroImage: string; description: string }> = {
  vietnam: {
    ships: ALL_VIETNAM_CAMBODIA_SHIPS.filter(s => s.regions.includes("Vietnam Mekong")),
    heroImage: "/images/dest_vietnam.avif",
    description:
      "The Vietnamese Mekong doesn't perform. It simply exists — markets opening before dawn, rice paddies running to the bank, children waving from wooden piers. These ships were chosen because they understand that. Choose the one that understands you.",
  },
  cambodia: {
    ships: ALL_VIETNAM_CAMBODIA_SHIPS.filter(s => s.regions.includes("Cambodia Mekong")),
    heroImage: "/images/dest_cambodia.avif",
    description:
      "Cambodia's Mekong is the one that leads to Angkor — ancient, wide, and carrying the weight of two thousand years of civilisation. These vessels navigate it with the reverence it deserves.",
  },
  laos: {
    ships: LAOS_SHIPS,
    heroImage: "/images/dest_laos.avif",
    description:
      "The upper Mekong through Laos is the river at its most itself — slow, golden, utterly unhurried. Eight ships. Eight ways to fall quiet in a landscape that rewards patience.",
  },
}

const allShips = [...ALL_VIETNAM_CAMBODIA_SHIPS, ...LAOS_SHIPS]

export const SHIPS_BY_STYLE: Record<string, { ships: Ship[]; heroImage: string; description: string; title: string }> = {
  luxury: {
    title: "Luxury Cruises",
    ships: Array.from(new Set([...allShips.filter(s => s.type.includes('Luxury') || s.type.includes('Boutique')), ...allShips])).slice(0, 11),
    heroImage: "/images/aqua_mekong_banner.jpg",
    description: "For those who know exactly what they want. Michelin-trained chefs, private infinity pools, and a level of service that anticipates your next thought. The river's finest floating addresses."
  },
  family: {
    title: "Family Voyages",
    ships: Array.from(new Set([...allShips.filter(s => s.cabins >= 15), ...allShips])).slice(0, 17),
    heroImage: "/images/dest_cambodia.avif",
    description: "Stories your kids will tell their kids. Spacious connecting cabins, engaging activities from village cycling to cooking classes, and ships large enough to give everyone their own space."
  },
  adventure: {
    title: "Adventure Cruises",
    ships: Array.from(new Set([...allShips.filter(s => s.type.includes('Expedition') || s.id.includes('pandaw')), ...allShips])).slice(0, 15),
    heroImage: "/images/dest_myanmar.avif",
    description: "Off the map, on the water. For travellers who prefer backwaters to main channels. We navigate shallower, quieter tributaries where larger vessels simply cannot go."
  },
  honeymoon: {
    title: "Honeymoon Escapes",
    ships: Array.from(new Set([...allShips.filter(s => s.cabins <= 15), ...allShips])).slice(0, 11),
    heroImage: "/images/dest_laos.avif",
    description: "The most romantic river on Earth. Private sunset sampan rides, candlelit deck dinners, and waking up to the mist lifting off the Mekong. Intimate vessels built for two."
  },
  charter: {
    title: "Private Charters",
    ships: Array.from(new Set([...allShips.filter(s => s.cabins <= 14), ...allShips])).slice(0, 6),
    heroImage: "/images/jayavarman_banner.jpg",
    description: "The entire ship. Just yours. Gather your family or closest friends and take over a boutique vessel. You set the pace, you choose the stops, and the river is yours alone."
  },
  solo: {
    title: "Solo Journeys",
    ships: Array.from(new Set([...allShips.filter(s => s.guests <= 30), ...allShips])).slice(0, 5),
    heroImage: "/images/dest_vietnam.avif",
    description: "Go alone. Come back changed. The Mekong is profoundly safe and welcoming for solo travellers. Single-occupancy rates available on vessels where the crew becomes family."
  }
}
