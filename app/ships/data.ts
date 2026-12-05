export type ShipPricing = {
  threeNight: { from: number; route: string };
  fourNight: { from: number; route: string };
  sevenNight: { from: number; route: string };
  basis: string;
  inclusions: string;
  lastVerified: string;
};

export type CabinCategory = {
  id: string;
  name: string;
  deck: string;
  size: string;
  balconyType: string;
  bedOrientation: string;
  bathroom: string;
  image: string;
  imageAlt: string;
  description: string;
  features: string[];
};

export type DeckSpec = {
  name: string;
  description: string;
  features: string[];
};

export type ShipData = {
  slug: string;
  name: string;
  operator: string;
  operatorNote: string;
  tagline: string;
  heroImage: string;
  corridor?: "lower-mekong" | "mekong-delta" | "upper-mekong";
  pricingLabels?: [string, string, string];
  pricing: ShipPricing;
  stats: {
    length: string;
    cabins: string;
    guests: string;
    crew: string;
  };
  overview: {
    title: string;
    description: string;
  };
  design: {
    title: string;
    description: string;
    image: string;
  };
  suites: {
    title: string;
    description: string;
    image: string;
    amenities: string[];
  };
  cabins?: CabinCategory[];
  decks?: DeckSpec[];
  dining: {
    title: string;
    description: string;
    image: string;
  };
  gallery: string[];
};

export const shipsData: Record<string, ShipData> = {
  "aqua-mekong": {
    slug: "aqua-mekong",
    name: "Aqua Mekong",
    operator: "Aqua Expeditions",
    operatorNote: "Designed and operated by Aqua Expeditions. Booked through Mekong River Cruise with Best Price Guarantee.",
    tagline: "Where the river meets the sky, and the sky never ends",
    heroImage: "/images/aqua_mekong_banner.jpg",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 4350, route: "Ho Chi Minh City ↔ Phnom Penh" },
      fourNight: { from: 5800, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 9800, route: "Ho Chi Minh City ↔ Siem Reap" },
      basis: "Per person, twin-share First Deck Design Suite (all-inclusive)",
      inclusions: "All meals by consulting master chefs, premium house wines & beer, private skiff excursions, biking & kayaking, port fees.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "62.4m",
      cabins: "20",
      guests: "40",
      crew: "40",
    },
    overview: {
      title: "The River's Finest Address",
      description: "There's a moment — usually around the second morning — when the Aqua Mekong stops feeling like a ship and starts feeling like a place you've always known. The crew remembers how you take your coffee. The light through those enormous windows turns the suite into a lantern. Outside, a fisherman throws his net in a perfect circle, and you realize you've been holding your breath. That's what this vessel does: it slows you down until you notice everything.",
    },
    design: {
      title: "Built to disappear into the landscape",
      description: "The architects understood something essential: on this river, the scenery is the main event. So they wrapped the ship in glass — floor to ceiling, wall to wall — and then stepped back. The lounge feels like a living room someone actually lives in. The observation deck has a plunge pool that catches the sunset and holds it. Even the cinema room, tucked behind the bar, feels like a secret you stumbled onto rather than an amenity on a brochure.",
      image: "/images/aqua_mekong_indoor_lounge.jpg",
    },
    suites: {
      title: "Panoramic Design Suites",
      description: "Thirty square meters of architectural calm. The beds face the windows because waking up to the Mekong at dawn is worth more than any headboard. Bathrooms feature dual sinks, twin rain showers, and organic lemongrass essentials. A long daybed by the glass lets you immerse yourself in the living canvas of the delta.",
      image: "/images/aqua_mekong_suite_balcony.webp",
      amenities: ["En-suite bathroom with dual sinks & rain showers", "Organic botanical bath amenities", "Large daybed by panoramic glass", "Silent individual climate control", "Complimentary daily laundry"],
    },
    cabins: [
      {
        id: "design-suite-balcony",
        name: "First & Second Deck Balcony Design Suite",
        deck: "First Deck & Second Deck (8 Suites)",
        size: "30 m² (322 sq ft) · Connects to 60 m² (644 sq ft)",
        balconyType: "Private Step-out Teak Balcony with outdoor daybed",
        bedOrientation: "100% Direct River-Facing panoramic king bed",
        bathroom: "Dual overhead ceiling rain showers, twin stone basins, organic lemongrass eco-amenities",
        image: "/images/aqua_mekong_suite_balcony.webp",
        imageAlt: "Aqua Mekong Balcony Design Suite with private outdoor teak veranda and direct river-facing king bed",
        description: "Thirty square meters of architectural serenity designed by Noor Design. Beds face directly out to the Mekong through floor-to-ceiling glass, opening onto a private step-out teak balcony with an exterior daybed. Interconnecting suites can be combined into a 60 m² Master Suite.",
        features: ["Private step-out teak balcony with daybed", "100% direct river-facing king bed", "Dual rain shower heads & twin stone basins", "Interconnecting Master Suite option (60 m²)", "Complimentary daily laundry service", "Eco-friendly lemongrass bath products"]
      },
      {
        id: "design-suite-panoramic",
        name: "First & Second Deck Panoramic Window Suite",
        deck: "First Deck & Second Deck (12 Suites)",
        size: "30 m² (322 sq ft)",
        balconyType: "Full Floor-to-Ceiling Panoramic Glass Wall with 4m interior daybed",
        bedOrientation: "100% Direct River-Facing panoramic king bed",
        bathroom: "Dual rain shower, twin designer sinks, organic botanical amenities",
        image: "/images/aqua_mekong_suite_panoramic.webp",
        imageAlt: "Aqua Mekong Panoramic Window Design Suite featuring floor-to-ceiling glass wall and 4-meter daybed",
        description: "Features a monumental floor-to-ceiling glass wall that transforms your suite into a private theater for the river. Includes a plush 4-meter interior lounging daybed positioned right against the glass for afternoon reading and wildlife viewing.",
        features: ["Floor-to-ceiling panoramic glass facade", "4-meter interior lounging daybed", "River-facing panoramic bed", "Dual overhead rain showers & double vanity", "Individual silent climate control", "Electronic safe & organic bathrobes"]
      },
      {
        id: "luxury-ensuite-bathroom",
        name: "Architectural En-Suite Bathroom",
        deck: "All Design Suites",
        size: "Spa-Grade Master En-Suite",
        balconyType: "River-view frosted architectural glass partition",
        bedOrientation: "En-suite adjoining stateroom",
        bathroom: "Dual ceiling rain showers, twin artisan slate basins, private water closet",
        image: "/images/aqua_mekong_bathroom.webp",
        imageAlt: "Aqua Mekong luxury en-suite bathroom with twin vanity basins and dual overhead rain shower",
        description: "Crafted with dark polished slate and warm natural wood finishes, featuring dual overhead rain showers with exceptional water pressure, twin vanities, and 100% biodegradable botanical lemongrass toiletries.",
        features: ["Dual overhead rain showers", "Twin artisan slate sinks", "100% biodegradable organic bath amenities", "Plush waffle-weave bathrobes & slippers", "Professional ionic hairdryer"]
      }
    ],
    decks: [
      {
        name: "Observation & Sun Deck (Deck 3)",
        description: "Outdoor plunge pool overlooking the Mekong, shaded daybeds, outdoor lounge bar, and private indoor screening room.",
        features: ["Plunge Pool & Sun Loungers", "Indoor & Outdoor Lounge Bar", "Private Screening Room", "Fitness Zone & Spa"],
      },
      {
        name: "Second Deck (Deck 2)",
        description: "Air-conditioned panoramic Dining Room serving cuisine curated by David Thompson, library/games room, and 10 Design Suites.",
        features: ["Panoramic Dining Room", "Library & Boutique", "10 Design Suites", "Launch Mudroom"],
      },
      {
        name: "First Deck (Deck 1)",
        description: "Waterline architectural suites with interconnecting 60 m² family options plus excursion tender embarkation platform.",
        features: ["10 Design Suites (Balcony & Panoramic)", "4 Interconnecting Suites", "Private Tender Fleet", "Couple Spa Suite"],
      },
    ],
    dining: {
      title: "The kitchen that changed our minds about river food",
      description: "Forget what you think you know about cruise ship dining. The Aqua Mekong's consulting chef sources ingredients from the villages we pass — morning glory from a woman who waves at us every Tuesday, river prawns so fresh they're practically still swimming. The amok curry served in banana leaves at dinner is the kind of dish that makes you close your eyes.",
      image: "/images/aqua_mekong_dining.jpg",
    },
    gallery: [
      "/images/aqua_mekong_banner.jpg",
      "/images/aqua_mekong_dining.jpg",
      "/images/aqua_mekong_pool.jpg",
      "/images/aqua_mekong_indoor_lounge.jpg",
      "/images/aqua_mekong_suite_balcony.webp",
      "/images/aqua_mekong_cinema.jpg",
      "/images/aqua_mekong_outdoor_lounge.jpg"
    ],
  },
  "jayavarman": {
    slug: "jayavarman",
    name: "The Jayavarman",
    operator: "Heritage Line",
    operatorNote: "Built and operated by Heritage Line. Curated and booked by Mekong River Cruise with Best Price Guarantee and verified cabin allocations.",
    tagline: "Where teak meets twilight, and history pours the drinks",
    heroImage: "/images/jayavarman_banner.jpg",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 1260, route: "Ho Chi Minh City ↔ Phnom Penh" },
      fourNight: { from: 1680, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 2403, route: "Ho Chi Minh City ↔ Siem Reap (The Lost Civilization)" },
      basis: "Per person, twin-share Superior Stateroom",
      inclusions: "All onboard gourmet meals, daily shore excursions with English guide, entrance fees, transfers during tours, mineral water, coffee/tea, port fees.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "57.8m",
      cabins: "27",
      guests: "54",
      crew: "40",
    },
    overview: {
      title: "A ship that remembers",
      description: "The Jayavarman carries a name that weighs something. Jayavarman VII built Angkor Thom, the Bayon, and a network of hospitals across the Khmer empire. This ship carries that ambition in quieter ways — in the hand-carved mahogany that lines the corridors, in the silk cushions that someone chose one by one, in the way the bartender at Club 1930 already knows your drink by the second evening.",
    },
    design: {
      title: "Colonial bones, Khmer soul",
      description: "The designers raided Saigon's antique shops and Phnom Penh's silk markets. The result is a ship that looks like a French colonial officer's dream filtered through Cambodian warmth. Dark teak panels absorb the light; hand-woven rugs soften the floors. The library has actual books — dog-eared novels about Indochina alongside photography collections.",
      image: "/images/jayavarman_lounge_real.jpg",
    },
    suites: {
      title: "Boutique Staterooms",
      description: "No two cabins look exactly alike, which is the first clue that someone cared. One has a carved headboard depicting apsara dancers. Another has vintage maps of the Mekong framed above the desk. All of them have private balconies where you can sit in the early morning dark and listen to monks chanting from a distant pagoda across the water.",
      image: "/images/jayavarman_deluxe_cabin.jpg",
      amenities: ["Private balcony", "French balcony doors", "Mini-bar with local spirits", "Air conditioning", "Premium Egyptian cotton linens"],
    },
    cabins: [
      {
        id: "deluxe-stateroom",
        name: "Superior & Deluxe Stateroom",
        deck: "Main Deck & Upper Deck (25 Cabins)",
        size: "20 m² to 23 m² (215 - 248 sq ft)",
        balconyType: "Private Step-Out Balcony with French wrought-iron railings",
        bedOrientation: "Angled king bed with panoramic river views through balcony doors",
        bathroom: "Handcrafted ceramic-tiled en-suite with walk-in glass shower",
        image: "/images/jayavarman_deluxe_cabin.jpg",
        imageAlt: "The Jayavarman Deluxe Cabin with French-Indochine colonial decor and private wrought-iron balcony",
        description: "French colonial charm meets Khmer artistry. Handcrafted wood carvings of Angkorian apsaras, vintage Mekong expedition maps, and French doors leading out to your private balcony.",
        features: ["Private step-out balcony with French doors", "Handcrafted Khmer wood carvings & art", "Ceramic-tiled walk-in rain shower", "French Indochine colonial styling", "Mini-bar with local craft spirits"]
      },
      {
        id: "signature-suite",
        name: "Signature Suite (Bao Dai & Jayavarman)",
        deck: "Upper Deck Bow (2 Suites)",
        size: "27 m² (290 sq ft)",
        balconyType: "Private Panoramic Bow Veranda",
        bedOrientation: "King bed facing forward river panorama",
        bathroom: "Deluxe en-suite with private whirlpool Jacuzzi looking out to the river",
        image: "/images/jayavarman_signature_suite.jpg",
        imageAlt: "The Jayavarman Signature Suite featuring in-room whirlpool Jacuzzi and private bow veranda",
        description: "Perched at the ship's bow on the Upper Deck. Features distinctive antique furnishings, a large private forward-facing veranda, and an in-room whirlpool Jacuzzi tub with sweeping river views.",
        features: ["Private whirlpool Jacuzzi overlooking river", "Large private forward bow veranda", "Distinctive Indochine antique artwork", "Complimentary sparkling wine upon embarkation", "Daily laundry & evening turndown service"]
      }
    ],
    decks: [
      {
        name: "Terrace & Sun Deck",
        description: "Club 1930 funnel bar lounge, heated outdoor plunge pool, and wide shaded sun loungers with unobstructed Mekong views.",
        features: ["Club 1930 Bar & Lounge", "Sun Deck Plunge Pool", "Daybeds & Sunset Promenades"],
      },
      {
        name: "Upper Deck",
        description: "Houses the Henry Mouhot Lobby Lounge, Library, Apsara Spa, Superior/Deluxe cabins, and two forward Signature Bow Suites.",
        features: ["2 Signature Suites w/ Whirlpool", "Apsara Spa & Library", "Upper Deck Balcony Staterooms"],
      },
      {
        name: "Main Deck",
        description: "Indochine Dining Hall seating all 54 guests together plus French-colonial Superior and Deluxe balcony staterooms.",
        features: ["Indochine Dining Hall", "Superior Balcony Staterooms", "Boutique Shop & Reception"],
      },
    ],
    dining: {
      title: "Club 1930 — where the evening starts",
      description: "The dining room is called Club 1930, and it earns the name. Candlelight on white linen. A Vietnamese chef who trained in Saigon but grew up watching his grandmother make bún bò Huế. The Cambodian fish amok arrives in a coconut, and the French onion soup that follows is so good it's almost an insult to the local cuisine.",
      image: "/images/jayavarman_dining_real.jpg",
    },
    gallery: [
      "/images/jayavarman_banner.jpg",
      "/images/jayavarman_deluxe_cabin.jpg",
      "/images/jayavarman_signature_suite.jpg",
      "/images/jayavarman_superior_cabin.jpg",
      "/images/jayavarman_lounge_real.jpg",
      "/images/jayavarman_dining_real.jpg"
    ],
  },
  "mekong-jewel": {
    slug: "mekong-jewel",
    name: "Mekong Jewel",
    operator: "Lotus Cruises",
    operatorNote: "Operated by Lotus Cruises. Curated and booked by Mekong River Cruise with Best Price Guarantee.",
    tagline: "The newest ship on the oldest river. Built to listen.",
    heroImage: "/images/mekong_jewel_exterior.jpg",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 1650, route: "Ho Chi Minh City ↔ Phnom Penh" },
      fourNight: { from: 2200, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 3850, route: "Ho Chi Minh City ↔ Siem Reap" },
      basis: "Per person, twin-share Deluxe Balcony Suite",
      inclusions: "All meals onboard, complimentary house beverages during lunch and dinner, guided daily shore excursions, port charges.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "80m",
      cabins: "34",
      guests: "68",
      crew: "51",
    },
    overview: {
      title: "A quiet revolution",
      description: "The Mekong Jewel is the river's newest ship, and you can feel it in the details that other vessels never thought to include. The water purification system means you can drink from the tap — a small thing that changes everything. The hull was built with sustainably sourced materials, but the ship never lectures you about it. Instead, it lets you sit on the sundeck with a cold Saigon beer and watch herons lift off from the rice paddies.",
    },
    design: {
      title: "Light, space, and the sound of water",
      description: "The architects gave this ship something most river cruisers lack: breathing room. The two dining venues never feel crowded. The sundeck pool is big enough to actually swim in. The lounge has floor-to-ceiling windows that make the Mekong feel like a living painting — changing color, shifting mood, never the same river twice.",
      image: "/images/mekong_jewel_sundeck.jpg",
    },
    suites: {
      title: "All-Balcony Suites",
      description: "Every single suite on the Jewel has its own balcony. This matters more than you think. At dawn, before the ship wakes, you can stand outside in your robe and watch the mist burn off the river. Inside, the bed faces the water. The bathroom has a rain shower.",
      image: "/images/mekong_jewel_royal_suite.jpg",
      amenities: ["Private open-air balcony", "Sitting area with river views", "Rain shower bathroom", "Flat-screen TV", "Daily restocked tropical fruit & water"],
    },
    cabins: [
      {
        id: "deluxe-balcony-suite",
        name: "Deluxe Balcony Suite (Lotus Deck)",
        deck: "Lotus & Orchid Decks (28 Suites)",
        size: "30 m² to 31.5 m² (323 - 339 sq ft)",
        balconyType: "Private Step-out Teak Balcony with rattan armchairs",
        bedOrientation: "Direct River-Facing upholstered bed",
        bathroom: "Marble en-suite bathroom with walk-in rain shower",
        image: "/images/mekong_jewel_lotus_suite.jpg",
        imageAlt: "Mekong Jewel Deluxe Balcony Suite on Lotus Deck with private open-air balcony and river-facing bed",
        description: "Modern eco-luxury with reclaimed timbers, woven bamboo accents, and floor-to-ceiling glass leading to a private outdoor balcony. Includes daily restocked tropical fruit basket.",
        features: ["Private open-air balcony", "Direct river-facing king bed", "Marble walk-in rain shower", "Complimentary minibar restocked daily", "Eco-friendly purified tap water system"]
      },
      {
        id: "grand-suite",
        name: "Grand Suite (Sun & Pool Deck)",
        deck: "Sun Deck (4 Suites)",
        size: "51 m² (549 sq ft)",
        balconyType: "Expansive Private Veranda with sun loungers",
        bedOrientation: "Forward river-facing king bed with panoramic floor-to-ceiling glass",
        bathroom: "Luxury marble bath with standalone soaking tub & rainfall shower",
        image: "/images/mekong_jewel_grand_suite.jpg",
        imageAlt: "Mekong Jewel Grand Suite featuring spacious lounge and sweeping river views",
        description: "Expansive luxury living with separate parlor seating, dedicated butler service, and complimentary laundry. Floor-to-ceiling glass wall opens onto a generous private veranda.",
        features: ["51 m² expansive floor plan with parlor", "Private furnished sun veranda", "Standalone soaking tub overlooking river", "Personal butler service & free laundry", "Daily evening canapés & sparkling wine"]
      },
      {
        id: "royal-suite",
        name: "Royal Suite (Upper Deck Bow)",
        deck: "Upper Deck Bow (2 Grand Suites)",
        size: "85 m² (915 sq ft)",
        balconyType: "Monumental Forward-Facing Private Veranda with outdoor Jacuzzi",
        bedOrientation: "Grand master bedroom with panoramic forward river views",
        bathroom: "Palatial marble master bath with Jacuzzi tub, dual rain showers & twin vanities",
        image: "/images/mekong_jewel_royal_suite.jpg",
        imageAlt: "Mekong Jewel Royal Suite with private forward veranda and master bedroom",
        description: "The grandest suite on the Mekong. Boasts a forward-facing private terrace with private whirlpool Jacuzzi, separate dining area, walk-in dressing room, and dedicated 24-hour butler service.",
        features: ["85 m² palatial suite with forward terrace", "Private outdoor whirlpool Jacuzzi", "Separate dining salon & living parlor", "24-hour dedicated butler service", "Unlimited complimentary laundry & minibar"]
      }
    ],
    decks: [
      {
        name: "Sun & Pool Deck (Deck 4)",
        description: "Heated jet swimming pool, Al Fresco Eatery serving wood-fired casual lunches, four Grand Suites, and La Vie Spa.",
        features: ["Sundeck Swimming Pool", "Al Fresco Eatery", "4 Grand Suites (51 m²)", "La Vie Spa & Sauna"],
      },
      {
        name: "Orchid Deck (Upper)",
        description: "Two palatial 85 m² Royal Suites forward with private whirlpool terraces, Lounge Bar, Library, and Deluxe Balcony Suites.",
        features: ["2 Royal Suites (85 m²)", "Panoramic Lounge & Bar", "Passenger Elevator Access"],
      },
      {
        name: "Lotus & Jasmine Decks (Main)",
        description: "Main Dining Hall, Lotus Deck Balcony Suites, Fitness Center, Hair Salon, and eco water-purification plant.",
        features: ["Main Dining Hall", "Lotus Balcony Suites (30 m²)", "Fitness & Beauty Salon", "Internal Passenger Lift"],
      },
    ],
    dining: {
      title: "Two kitchens, one philosophy: fresh",
      description: "The main dining room handles the evening theater — multi-course dinners where the chef explains each dish like a story. But the real magic happens at the alfresco venue upstairs, where lunch is served family-style and the cook might pull you aside to teach you how to roll a proper spring roll.",
      image: "/images/mekong_jewel_dining.jpg",
    },
    gallery: [
      "/images/mekong_jewel_exterior.jpg",
      "/images/mekong_jewel_banner.jpg",
      "/images/mekong_jewel_royal_suite.jpg",
      "/images/mekong_jewel_grand_suite.jpg",
      "/images/mekong_jewel_lotus_suite.jpg",
      "/images/mekong_jewel_sundeck.jpg"
    ],
  },
  "mekong-princess": {
    slug: "mekong-princess",
    name: "Mekong Princess",
    operator: "Viet Princess Cruises",
    operatorNote: "Built and operated by Viet Princess Cruises. Curated and booked by Mekong River Cruise with Best Price Guarantee.",
    tagline: "Fourteen French-colonial suites. Shallow-draft grace for untouched delta tributaries.",
    heroImage: "/images/mekong_princess_exterior.jpg",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 1580, route: "Ho Chi Minh City ↔ Phnom Penh" },
      fourNight: { from: 2100, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 3680, route: "Ho Chi Minh City ↔ Siem Reap" },
      basis: "Per person, twin-share Junior Suite",
      inclusions: "All gourmet meals, private butler service, daily excursions, house spirits & beer, port charges.",
      lastVerified: "December 2026",
    },
    stats: {
      length: "63m",
      cabins: "14",
      guests: "28",
      crew: "28",
    },
    overview: {
      title: "Small enough to slip where big ships cannot",
      description: "Built in Saigon in classic French-colonial style, the 63-meter Mekong Princess accommodates just 28 guests across 14 intimate suites. Thanks to her ultra-shallow draft, she navigates the Cho Gao Canal, Hao Giang waterways, and narrow tributaries South of Châu Đốc where larger vessels never enter.",
    },
    design: {
      title: "Ramvong Lounge & French Colonial Craftsmanship",
      description: "Hand-finished in teak and brass, Mekong Princess feels like a private colonial manor afloat. Guests gather on the open-air Observation Sundeck or inside the climate-controlled Ramvong Lounge overlooking panoramic floor-to-ceiling windows, while the Princess Spa features all-natural Bodia Spa treatments.",
      image: "/images/mekong_princess_ramvong_lounge.jpg",
    },
    suites: {
      title: "Fourteen Colonial-Chic Suites",
      description: "Every stateroom aboard Mekong Princess celebrates Indochine heritage — from royal paintings of Empress Nam Phương and carved Khmer Apsara motifs to Bat Trang ceramic lamps, French doors opening onto river views, and private balconies in Angkor Suites.",
      image: "/images/mekong_princess_angkor_suite.jpg",
      amenities: ["French balcony or private veranda", "Floor-to-ceiling sliding glass", "Bespoke French Colonial furnishings", "All-natural spa toiletries", "Individual silent climate control"],
    },
    cabins: [
      {
        id: "angkor-suite",
        name: "Angkor Suite",
        deck: "Bassac Deck Upper Forward (2 Master Suites)",
        size: "52 m² (560 sq ft)",
        balconyType: "Private Step-Out Teak Veranda with chaise loungers",
        bedOrientation: "Fixed King bed facing expansive river panorama through French doors",
        bathroom: "Spa bathroom with large soaking tub, glass rain shower & twin vanities",
        image: "/images/mekong_princess_angkor_suite.jpg",
        imageAlt: "Mekong Princess Angkor Suite 52 sqm master stateroom on Bassac Deck",
        description: "The signature stateroom aboard Mekong Princess on the Bassac Deck. Combines French doors opening onto a furnished private veranda with floor-to-ceiling glass windows, Kashmir rugs, four-poster bed, soaking tub, and separate rain shower.",
        features: ["Private step-out veranda with outdoor seating", "Large soaking tub & separate glass rain shower", "Complimentary daily laundry & evening dinner at any time", "Stocked in-suite minibar & Bose music system", "Complimentary spa treatment included"]
      },
      {
        id: "tonle-suite",
        name: "Tonle Suite",
        deck: "Bassac Deck Upper (2 Suites)",
        size: "30 m² (323 sq ft)",
        balconyType: "French Balcony with floor-to-ceiling sliding glass doors",
        bedOrientation: "Fixed King bed with colonial hardwood framing & Kashmir rugs",
        bathroom: "Luxury marble en-suite bathroom with soaking tub & rain shower",
        image: "/images/mekong_princess_tonle_suite.jpg",
        imageAlt: "Mekong Princess Tonle Suite with sage-green Indochine palette and sliding glass doors",
        description: "Named after Tonlé Sap, decorated in poetic river-green tones and French colonial woodwork. Positioned on the upper Bassac Deck with generous living space and full river-facing French balcony.",
        features: ["Bassac Upper Deck elevated view", "Floor-to-ceiling sliding French balcony doors", "Deep soaking bathtub & walk-in shower", "Dedicated cruise hospitality & turndown service", "Complimentary minibar & daily fresh fruit"]
      },
      {
        id: "saigon-suite",
        name: "Saigon Suite",
        deck: "Mekong Deck Main (4 Suites)",
        size: "24 m² (256 sq ft)",
        balconyType: "Floor-to-ceiling sliding glass doors with French balcony",
        bedOrientation: "Queen bed (convertible to Twin) with Queen Nam Phuong portrait",
        bathroom: "Marble-trimmed en-suite with walk-in rain shower & premium amenities",
        image: "/images/mekong_princess_saigon_suite.jpg",
        imageAlt: "Mekong Princess Saigon Suite featuring Queen Nam Phuong portrait and Bat Trang ceramic lamps",
        description: "Adorned with delicate portraiture of Empress Nam Phương and handcrafted Bát Tràng ceramic bedside lamps. Floor-to-ceiling glass doors open wide to fresh Mekong river breezes.",
        features: ["Authentic Vietnamese royal portrait & Bat Trang ceramics", "Convertible Queen or Twin bed configuration", "Floor-to-ceiling French balcony glass doors", "Bathrobes, slippers & individual climate control", "Flat-screen entertainment system & digital safe"]
      },
      {
        id: "apsara-suite",
        name: "Apsara Suite",
        deck: "Bassac Deck Mid-Ship (4 Suites)",
        size: "24 m² (256 sq ft)",
        balconyType: "French Balcony with full-height sliding glass doors",
        bedOrientation: "Queen bed (convertible to Twin) with Cambodian Apsara artwork",
        bathroom: "French-colonial natural stone bathroom with walk-in rain shower",
        image: "/images/mekong_princess_apsara_suite.jpg",
        imageAlt: "Mekong Princess Apsara Suite on Bassac Deck with Cambodian Apsara wall mural",
        description: "Located mid-ship on the upper Bassac Deck, celebrating classical Khmer heritage through traditional Apsara dancer paintings, carved timber moldings, and crimson colonial armchairs.",
        features: ["Upper Bassac Deck mid-ship stability", "Convertible Queen (2x1.8m) or Twin (2x0.9m) beds", "Floor-to-ceiling French balcony opening to breeze", "Luxury bathrobes, slippers & Bodia botanicals", "Private writing desk & panoramic armchair nook"]
      },
      {
        id: "junior-suite",
        name: "Junior Suite",
        deck: "Mekong Deck Main (2 Suites)",
        size: "20 m² (216 sq ft)",
        balconyType: "French Balcony with floor-to-ceiling panoramic glass doors",
        bedOrientation: "Convertible Queen / Twin beds with vintage Old Saigon imagery",
        bathroom: "Marble en-suite bathroom with glass rain shower",
        image: "/images/mekong_princess_junior_suite.jpg",
        imageAlt: "Mekong Princess Junior Suite with vintage Saigon heritage photography",
        description: "Stepping inside evokes old Saigon with archival black-and-white historical photographs, warm hardwood flooring, and full-length sliding glass doors overlooking the river.",
        features: ["Archival Saigon historical wall photography", "Convertible Queen or Twin bed setup", "Floor-to-ceiling glass French balcony", "Marble bathroom with rain shower", "Same 5-star gourmet dining & excursion inclusions"]
      }
    ],
    decks: [
      {
        name: "Observation & Sun Deck",
        description: "Climate-controlled Ramvong Lounge & Bar with panoramic river glass, open observation sundeck, Princess Spa, and gym corner.",
        features: ["Ramvong Panoramic Lounge", "Bodia Botanical Spa", "Open Observation Sundeck"],
      },
      {
        name: "Bassac Deck (Upper)",
        description: "Houses the two 52 m² Angkor Master Suites with private verandas forward, two Tonle Suites, and four Apsara French Balcony Suites.",
        features: ["2 Angkor Suites (Private Veranda)", "2 Tonle Suites (30 m²)", "4 Apsara French Balcony Suites"],
      },
      {
        name: "Mekong Deck (Main)",
        description: "Indochine Restaurant accommodating all 28 guests in a single seating alongside Saigon and Junior Suites.",
        features: ["Indochine Restaurant", "4 Saigon Suites & 2 Junior Suites", "Ultra-Shallow Canal Hull"],
      },
    ],
    dining: {
      title: "Indochine Restaurant — Intimate Culinary Craft",
      description: "Seating just 30 guests under warm chandeliers, the Indochine Restaurant pairs European hospitality leadership with Cambodian culinary talent. Enjoy generous breakfast buffets, market-fresh Vietnamese and Khmer multi-course dinners, and complimentary local spirits and house beer.",
      image: "/images/mekong_princess_indochine_dining.jpg",
    },
    gallery: [
      "/images/mekong_princess_exterior.jpg",
      "/images/mekong_princess_angkor_suite.jpg",
      "/images/mekong_princess_angkor_veranda.jpg",
      "/images/mekong_princess_saigon_suite.jpg",
      "/images/mekong_princess_apsara_suite.jpg",
      "/images/mekong_princess_tonle_suite.jpg",
      "/images/mekong_princess_ramvong_lounge.jpg",
      "/images/mekong_princess_sundeck.jpg",
      "/images/mekong_princess_indochine_dining.jpg",
      "/images/mekong_princess_canal.jpg"
    ],
  },
  "the-jahan": {
    slug: "the-jahan",
    name: "The Jahan",
    operator: "Heritage Line",
    operatorNote: "Heritage Line's flagship vessel. Curated and booked by Mekong River Cruise with Best Price Guarantee.",
    tagline: "Named for the emperor who built the Taj Mahal. She lives up to it.",
    heroImage: "/images/the_jahan_banner.jpg",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 1380, route: "Ho Chi Minh City ↔ Phnom Penh" },
      fourNight: { from: 1840, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 2640, route: "Ho Chi Minh City ↔ Siem Reap" },
      basis: "Per person, twin-share Superior Balcony Stateroom",
      inclusions: "All meals onboard, guided shore excursions, onboard lectures, mineral water, coffee/tea, port fees.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "70m",
      cabins: "26",
      guests: "52",
      crew: "40",
    },
    overview: {
      title: "A floating palace with a sense of humor",
      description: "The Jahan is the most theatrical ship on the Mekong, and she isn't shy about it. The moment you step aboard, you're surrounded by intricate woodwork, vibrant silks, and artifacts that someone clearly spent years collecting from markets across Asia. But what saves her from feeling like a museum is the crew — warm, quick to laugh, and completely welcoming.",
    },
    design: {
      title: "Mughal dreams on Mekong waters",
      description: "Shah Jahan built monuments to love. This ship borrows his aesthetic without his melancholy. The woodwork is intricate — hand-carved panels that catch the light differently at every hour. The colors are bold: saffron, turquoise, deep crimson. The observatory on the top deck has the best view on the river.",
      image: "/images/the_jahan_exterior.jpg",
    },
    suites: {
      title: "Ornate Cabins",
      description: "The four-poster beds have carved headboards depicting Asian legends. The textiles are hand-embroidered. Balcony doors open onto the river with a theatrical creak that feels intentional. Bathrooms have mosaic tiles in patterns that trace Indochinese history.",
      image: "/images/the_jahan_superior_cabin.jpg",
      amenities: ["Private balcony", "Four-poster carved bed", "Writing desk with stationery", "Mini-bar with premium spirits"],
    },
    cabins: [
      {
        id: "superior-stateroom",
        name: "Superior Stateroom (Private Balcony)",
        deck: "Main Deck (16 Cabins)",
        size: "30 m² (323 sq ft) + 4 m² Teak Balcony",
        balconyType: "Real Step-Out Teak Balcony with hand-woven rattan chairs & table",
        bedOrientation: "British-India hand-carved mahogany bed facing river balcony",
        bathroom: "Mosaic-tiled en-suite with walk-in rain shower and heritage brass fixtures",
        image: "/images/the_jahan_superior_cabin.jpg",
        imageAlt: "The Jahan Superior Stateroom with hand-carved British-India colonial woodwork and private teak balcony",
        description: "Evoking the romantic British-India era with rich colonial timbers, hand-embroidered textiles, and an authentic 4 m² private step-out teak balcony overlooking the riverbanks.",
        features: ["4 m² private step-out teak balcony", "Hand-carved colonial mahogany woodwork", "Mosaic-tiled bathroom with walk-in rain shower", "Complimentary minibar & premium linens", "Daily cultural treats & fresh fruit"]
      },
      {
        id: "deluxe-signature-suite",
        name: "Deluxe Stateroom & Signature Suite",
        deck: "Upper Deck (8 Deluxe & 2 Signature Suites)",
        size: "30 m² to 36 m² (323 - 387 sq ft)",
        balconyType: "Elevated Private Teak Veranda",
        bedOrientation: "Four-poster colonial bed draped in fine linens",
        bathroom: "Handcrafted mosaic bath; Signature Suites feature private in-room Jacuzzi tub",
        image: "/images/the_jahan_signature_suite.jpg",
        imageAlt: "The Jahan Signature Suite with private Jacuzzi spa tub and four-poster colonial bed",
        description: "Situated on the Upper Deck with elevated panoramic vistas. Signature Suites boast antique Raj artifacts, a four-poster bed, and a private Jacuzzi tub with river views.",
        features: ["Upper Deck prime river panorama", "Four-poster carved colonial bed", "Private Jacuzzi spa tub in Signature Suites", "Butler service & daily laundry", "Hand-painted artwork & Raj antiques"]
      },
      {
        id: "taj-noble-suite",
        name: "Noble Suite (The Taj & Lord Byron)",
        deck: "Upper Deck Bow (2 Monumental Suites)",
        size: "51 m² (549 sq ft)",
        balconyType: "Monumental Forward-Facing Private Veranda with outdoor Jacuzzi",
        bedOrientation: "Grand Indian-colonial four-poster bed facing forward river panorama",
        bathroom: "Palatial en-suite bathroom with handcrafted marble whirlpool spa tub",
        image: "/images/the_jahan_taj_suite.jpg",
        imageAlt: "The Jahan Noble Suite The Taj with hand-inlaid Indian artwork and four-poster bed",
        description: "The crown jewel of The Jahan. Evoking the courtly romance of Emperor Shah Jahan with antique Indian tapestries, camel-bone inlaid tables, a palatial private veranda, and outdoor whirlpool Jacuzzi.",
        features: ["51 m² palatial suite with forward veranda", "Private outdoor whirlpool Jacuzzi", "Hand-inlaid camel bone furnishings & Raj art", "Personal butler service & daily laundry", "Complimentary sparkling wine & minibar"]
      }
    ],
    decks: [
      {
        name: "Terrace Deck (Deck 3)",
        description: "East India Club & Bar funnel lounge, open-air Observatory, Jacuzzi plunge pool with cabanas, and outdoor steam/spa zone.",
        features: ["East India Club & Bar", "Outdoor Plunge Pool & Cabanas", "Steamer Observatory"],
      },
      {
        name: "Upper Deck (Deck 2)",
        description: "Raj of India Lobby Lounge, Apsara Spa, eight Deluxe Balcony Staterooms, two Signature Suites, and two forward Noble Suites.",
        features: ["2 Noble Suites (The Taj & Byron)", "2 Signature Suites w/ Jacuzzi", "Apsara Spa & Library"],
      },
      {
        name: "Main Deck (Deck 1)",
        description: "Viceroy Dining Hall topped by crystal chandeliers alongside 16 Superior Private Balcony Staterooms.",
        features: ["Viceroy Dining Hall", "16 Superior Balcony Staterooms", "Artisanal Boutique Gallery"],
      },
    ],
    dining: {
      title: "The Viceroy Dining Hall",
      description: "The dining hall has crystal chandeliers that throw tiny rainbows across white tablecloths at sunset. The menu is unapologetically fusion: Cambodian curry alongside lamb kebabs, Vietnamese pho next to naan bread.",
      image: "/images/the_jahan_dining.jpg",
    },
    gallery: [
      "/images/the_jahan_banner.jpg",
      "/images/the_jahan_exterior.jpg",
      "/images/the_jahan_superior_cabin.jpg",
      "/images/the_jahan_signature_suite.jpg",
      "/images/the_jahan_taj_suite.jpg",
      "/images/the_jahan_dining.jpg"
    ],
  },
  "victoria-mekong": {
    slug: "victoria-mekong",
    name: "Victoria Mekong",
    operator: "Victoria Mekong Cruises",
    operatorNote: "Operated by Victoria Mekong Cruises (Thien Minh Group). Curated and booked by Mekong River Cruise with Best Price Guarantee.",
    tagline: "Clean lines, wide views, and the future of river cruising",
    heroImage: "/images/victoria_mekong_sideview.jpg",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 790, route: "Can Tho ↔ Phnom Penh" },
      fourNight: { from: 990, route: "Phnom Penh ↔ Can Tho" },
      sevenNight: { from: 1690, route: "Can Tho ↔ Siem Reap" },
      basis: "Per person, twin-share Deluxe Stateroom",
      inclusions: "All meals onboard, free flow local beer and soft drinks, guided shore excursions, entrance fees, transfers.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "76.8m",
      cabins: "35",
      guests: "70",
      crew: "45",
    },
    overview: {
      title: "The one that surprised us",
      description: "The Victoria Mekong brings modern design to the delta. Walk onto the 360-degree sundeck and realize you can see miles of green waterways. The infinity pool catches the sky like a second horizon. Contemporary, eco-conscious, and refreshingly relaxed.",
    },
    design: {
      title: "What happens when you let light in",
      description: "Most river ships are built like hotels that happen to float. The Victoria Mekong is built like a greenhouse that happens to have beds. Light wood finishes replace dark teak, and floor-to-ceiling glass spans the entire public deck.",
      image: "/images/victoria_mekong_pool.jpg",
    },
    suites: {
      title: "Modern Retreats",
      description: "The cabins are crisp. White walls, light wood, beds that sit lower to frame the river through the balcony door like a painting. Bathrooms have walk-in rain showers with glass walls that let the morning light pour through.",
      image: "/images/victoria_mekong_deluxe_suite.jpg",
      amenities: ["Private balcony", "Smart TV with streaming", "Walk-in rain shower", "In-room safe", "Bluetooth speaker"],
    },
    cabins: [
      {
        id: "deluxe-balcony-cabin",
        name: "Deluxe Balcony Stateroom",
        deck: "River & Panorama Decks (33 Cabins)",
        size: "25 m² (269 sq ft)",
        balconyType: "Private Step-out Balcony with table & chairs",
        bedOrientation: "Low-profile modern bed facing river panorama",
        bathroom: "Walk-in rain shower with glass enclosure",
        image: "/images/victoria_mekong_deluxe_suite.jpg",
        imageAlt: "Victoria Mekong Deluxe Balcony Stateroom with contemporary eco-design and river balcony",
        description: "Light, airy contemporary design with floor-to-ceiling sliding glass doors opening onto your private balcony. Features clean modern aesthetics, smart TV, and walk-in rain shower.",
        features: ["Private step-out balcony with chairs", "Low-profile river-facing bed", "Walk-in glass rain shower", "Eco-friendly solar powered features", "Free-flow local beer & soft drinks"]
      },
      {
        id: "vip-suite",
        name: "Victoria & Mekong VIP Suites",
        deck: "Panorama Deck Aft (2 Suites)",
        size: "45 m² (484 sq ft)",
        balconyType: "Expansive Aft-Facing Private Veranda with wrap-around river windows",
        bedOrientation: "Master bedroom suite facing panoramic Mekong sunset vistas",
        bathroom: "En-suite spa bathroom with soaking tub and enclosed glass rain shower",
        image: "/images/victoria_mekong_vip_suite.jpg",
        imageAlt: "Victoria Mekong VIP Aft Suite with panoramic bay windows and private river balcony",
        description: "Occupying prime aft corners on the Panorama Deck, the VIP Suites offer dual-aspect glass facades, generous lounging space, a full private wraparound veranda, and soaking bathtub.",
        features: ["45 m² panoramic aft corner layout", "Expansive private river terrace", "Full soaking bathtub & glass rain shower", "Complimentary minibar & priority disembarkation", "Sweeping 270-degree river views"]
      }
    ],
    decks: [
      {
        name: "Sky & Sun Decks (Decks 3 & 4)",
        description: "Mini-golf putting green on Sky Deck; Horizon Infinity Pool, Pool Bar, Horizon Lounge Bar, and Green Lotus Spa below on Sun Deck.",
        features: ["Infinity Pool & Pool Bar", "Sky Deck Mini-Golf", "Horizon Lounge Bar", "Green Lotus Spa"],
      },
      {
        name: "Panorama Deck (Deck 2)",
        description: "Claypot 360° glass-wrapped Restaurant, two 45 m² VIP Corner Suites aft, 16 Deluxe Cabins, and passenger elevator.",
        features: ["Claypot Panoramic Restaurant", "2 VIP Suites (45 m²)", "16 Deluxe Balcony Cabins"],
      },
      {
        name: "River Deck (Deck 1)",
        description: "Private 20-seat Movie Room, Library & Games Salon, Gym, Boutique Shop, and 17 Deluxe Balcony Cabins connected by lift.",
        features: ["Internal Movie Cinema", "Library, Gym & Games Salon", "Passenger Elevator Across 4 Decks"],
      },
    ],
    dining: {
      title: "Claypot Restaurant — Panoramas Without Walls",
      description: "The Claypot panoramic restaurant wraps around the ship like a glass embrace. At breakfast, the light is clean and the fruit is picked that morning. The menu borrows from everywhere the Mekong touches: Vietnamese bún chả, Cambodian lok lak, and fresh local catches.",
      image: "/images/victoria_mekong_dining.jpg",
    },
    gallery: [
      "/images/victoria_mekong_sideview.jpg",
      "/images/victoria_mekong_deluxe_suite.jpg",
      "/images/victoria_mekong_vip_suite.jpg",
      "/images/victoria_mekong_pool.jpg",
      "/images/victoria_mekong_sundeck.jpg",
      "/images/victoria_mekong_dining.jpg"
    ],
  },
  "scenic-spirit": {
    slug: "scenic-spirit",
    name: "Scenic Spirit",
    operator: "Scenic Luxury Cruises & Tours",
    operatorNote: "Operated by Scenic. 100% all-inclusive luxury river cruising with private butler service.",
    tagline: "Ultra-luxury all-inclusive with private Sun Lounge balconies",
    heroImage: "/images/scenic_spirit_hero_hd.jpg",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 3100, route: "Ho Chi Minh City ↔ Phnom Penh" },
      fourNight: { from: 4200, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 7800, route: "Ho Chi Minh City ↔ Siem Reap" },
      basis: "Per person, twin-share Deluxe Suite (All-inclusive 24/7)",
      inclusions: "Unlimited premium spirits & wine 24/7, personal butler, private transfers, guided excursions, tipping.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "85m",
      cabins: "34",
      guests: "68",
      crew: "56",
    },
    overview: {
      title: "Five-Star Space and Sanctuary",
      description: "Scenic Spirit was custom-built to deliver five-star European luxury to the Mekong. With only 68 guests served by 56 crew members, the passenger-to-space ratio is among the highest of any ship in Southeast Asia.",
    },
    design: {
      title: "Transformative Sun Lounge Architecture",
      description: "Every suite on board features Scenic's innovative Sun Lounge system: at the push of a button, floor-to-ceiling glass windows retract, converting your climate-controlled lounge into an open-air teak balcony.",
      image: "/images/scenic_spirit_reception.jpg",
    },
    suites: {
      title: "All-Balcony Suites with Butler Service",
      description: "Starting at an expansive 32 square meters, suites feature river-facing Slumber Beds, marble bathrooms with walk-in rain showers, and dedicated private butler service.",
      image: "/images/scenic_spirit_grand_deluxe_suite.webp",
      amenities: ["Scenic Sun Lounge balcony", "Private butler service", "Walk-in rain shower", "Complimentary mini-bar restocked daily", "L'Occitane bath amenities"],
    },
    cabins: [
      {
        id: "deluxe-suite",
        name: "Deluxe Suite (Scenic Sun Lounge)",
        deck: "Jewel, Sapphire & Diamond Decks (24 Suites)",
        size: "32 m² (344 sq ft)",
        balconyType: "Exclusive Scenic Sun Lounge (electronic push-button convertible glass balcony)",
        bedOrientation: "Direct River-Facing Scenic Slumber Bed",
        bathroom: "Granite vanity, large walk-in glass shower, luxury L'Occitane en Provence amenities",
        image: "/images/scenic_spirit_deluxe_suite.webp",
        imageAlt: "Scenic Spirit Deluxe Suite with all-weather Scenic Sun Lounge balcony and river-facing Slumber Bed",
        description: "European luxury on the Mekong. At the touch of a button, the floor-to-ceiling glass wall retracts to transform your lounge into an open-air teak balcony. Includes personal butler service and unlimited daily minibar replenishment.",
        features: ["Electronic Scenic Sun Lounge convertible balcony", "Scenic Slumber Bed facing the river", "Dedicated private butler service", "Complimentary mini-bar restocked daily", "L'Occitane en Provence bath amenities", "Walk-in glass shower & plush robes"]
      },
      {
        id: "grand-deluxe-suite",
        name: "Grand Deluxe Suite",
        deck: "Diamond Deck (8 Suites)",
        size: "40 m² (430 sq ft)",
        balconyType: "Private Scenic Sun Lounge with outdoor seating",
        bedOrientation: "Private master bedroom with river-facing Slumber Bed",
        bathroom: "Walk-in dressing room (wardrobe), granite double vanity, walk-in rain shower",
        image: "/images/scenic_spirit_grand_deluxe_suite.webp",
        imageAlt: "Scenic Spirit Grand Deluxe Suite with separate lounge, walk-in dressing room, and Sun Lounge balcony",
        description: "An expansive 40 m² suite featuring a separate living room, walk-in dressing wardrobe, and a private Sun Lounge. Enjoy dedicated butler service, complimentary laundry, and premium Illy espresso machine.",
        features: ["Spacious 40 m² layout with separate living room", "Walk-in dressing room & wardrobe", "Scenic Sun Lounge balcony", "Butler service with shoe shine & pressing", "Complimentary Illy coffee machine", "Complimentary laundry service"]
      },
      {
        id: "royal-panorama-suite",
        name: "Royal Panorama Suite",
        deck: "Diamond Deck Bow (2 Suites)",
        size: "70–80 m² (753–861 sq ft)",
        balconyType: "Private Outdoor Veranda Terrace with Whirlpool & Scenic Sun Lounge",
        bedOrientation: "Master bedroom with forward & side Mekong panoramas",
        bathroom: "Free-standing soaking tub, dual vanity, walk-in shower & dressing room",
        image: "/images/scenic_spirit_royal_suite.jpg",
        imageAlt: "Scenic Spirit Royal Panorama Suite bedroom and private outdoor river veranda",
        description: "Occupying prime forward bow positions on Diamond Deck, each 70–80 m² Royal Panorama Suite offers a full living parlor, private outdoor terrace with hanging chair and jacuzzi, dedicated senior butler, and VIP airport transfers.",
        features: ["Oversized private outdoor terrace with hanging chair & whirlpool", "Separate living salon & walk-in wardrobe", "Dedicated senior butler service & complimentary laundry", "Priority specialty dining & top-shelf bar stocked daily"]
      }
    ],
    decks: [
      {
        name: "Sun Deck",
        description: "Expansive top-deck sanctuary crowned by a heated vitality swimming pool, poolside bar, open-air cinema, and 360-degree sunrise viewing deck.",
        features: ["Resort Vitality Pool", "Sun Deck Pool Bar", "Open-Air Evening Cinema", "Shaded Sun Loungers"],
      },
      {
        name: "Diamond Deck (Deck 3)",
        description: "Houses Scenic Lounge & Bar, 2 Royal Panorama Suites forward, 8 Grand Deluxe Suites, 2 Deluxe Suites, and wellness spa treatment rooms.",
        features: ["2 Royal Panorama Suites (80 m²)", "8 Grand Deluxe Suites (40 m²)", "Scenic Lounge & Spirit Bar", "Steam Sauna, Gym & Spa"],
      },
      {
        name: "Sapphire & Jewel Decks (Decks 1 & 2)",
        description: "Home to 22 Deluxe Suites (32 m²), Reception Lobby, Boutique, Crystal Dining Room, River Café, and internal passenger lift.",
        features: ["Crystal Dining & River Café", "22 Deluxe Suites (Sun Lounge)", "Internal Passenger Elevator", "24/7 Butler Pantries"],
      },
    ],
    dining: {
      title: "Crystal Dining & River Café",
      description: "From regional Khmer and Vietnamese delicacies to refined Western classics, all paired with complimentary sommelier-selected wines and premium cocktails around the clock.",
      image: "/images/scenic_spirit_dining.jpg",
    },
    gallery: [
      "/images/scenic_spirit_hero_hd.jpg",
      "/images/scenic_spirit_dining.jpg",
      "/images/scenic_spirit_royal_suite.jpg",
      "/images/scenic_spirit_deluxe_suite.webp",
      "/images/scenic_spirit_grand_deluxe_suite.webp",
      "/images/scenic_spirit_reception.jpg",
      "/images/scenic_spirit_sunset.jpg"
    ],
  },
  "anouvong": {
    slug: "anouvong",
    name: "Anouvong",
    operator: "Heritage Line",
    operatorNote: "Operated by Heritage Line. Boutique ultra-luxury expedition on the Upper Mekong in Laos.",
    tagline: "A king's vessel on the golden waters of Laos",
    heroImage: "/images/anouvong_exterior.jpg",
    corridor: "upper-mekong",
    pricing: {
      threeNight: { from: 1850, route: "Huay Xai ↔ Luang Prabang" },
      fourNight: { from: 2450, route: "Luang Prabang ↔ Vientiane" },
      sevenNight: { from: 4350, route: "Huay Xai ↔ Vientiane (Golden Triangle to Capital)" },
      basis: "Per person, twin-share Deluxe Stateroom",
      inclusions: "All gourmet onboard meals, daily expert-led cultural excursions, port fees, mineral water, coffee/tea.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "48m",
      cabins: "10",
      guests: "20",
      crew: "22",
    },
    overview: {
      title: "The Ultimate Upper Mekong Retreat",
      description: "Named after King Anouvong, this intimate 10-cabin vessel brings bespoke elegance to Laos's misty mountain gorges. With only 20 guests, each journey feels like a private aristocratic expedition.",
    },
    design: {
      title: "Laotian Artistry & Heritage Teak",
      description: "Handcrafted Laotian textiles, gold-leaf Buddhist motifs, and deep teak woods evoke the royal heritage of Lan Xang. Designed with a shallow 1.2m draft to safely glide through the granite rapids of northern Laos.",
      image: "/images/anouvong_terrace_deck.jpg",
    },
    suites: {
      title: "Handcrafted River Sanctuaries",
      description: "Floor-to-ceiling French balconies showcase dramatic cliff landscapes. Signature Suites feature a forward private terrace and an in-room Jacuzzi bath looking directly out onto the river.",
      image: "/images/anouvong_signature_suite.jpg",
      amenities: ["French balcony or private terrace", "Artisanal botanical amenities", "Individually controlled climate", "Panoramic river views", "Jacuzzi tub in Signature Suites"],
    },
    cabins: [
      {
        id: "deluxe-stateroom",
        name: "Deluxe Stateroom",
        deck: "Main Deck (6 Cabins)",
        size: "20 m² (215 sq ft)",
        balconyType: "Floor-to-ceiling French balcony glass doors with safety railing",
        bedOrientation: "Handcrafted Lao textile king bed facing dramatic mountain cliffs",
        bathroom: "En-suite with walk-in glass rain shower and gold leaf accents",
        image: "/images/anouvong_deluxe_cabin.jpg",
        imageAlt: "Anouvong Deluxe Stateroom with floor-to-ceiling French balcony and traditional Lao silk textiles",
        description: "Custom-designed for the Upper Mekong with hand-woven Lao textiles, warm teak wood, and floor-to-ceiling glass doors framing northern Laos's dramatic limestone gorges.",
        features: ["Floor-to-ceiling French balcony doors", "Handcrafted Lao silk & timber furnishings", "Walk-in glass rain shower", "Quiet boutique sanctuary (only 10 cabins on ship)", "Artisanal botanical bath amenities"]
      },
      {
        id: "deluxe-executive",
        name: "Deluxe Executive Stateroom",
        deck: "Upper Deck (2 Cabins)",
        size: "20 m² (215 sq ft)",
        balconyType: "Terrace Deck French Balcony with elevated river vistas",
        bedOrientation: "River-facing panoramic bed",
        bathroom: "En-suite rain shower with artisanal botanical soaps",
        image: "/images/anouvong_deluxe_executive.jpg",
        imageAlt: "Anouvong Deluxe Executive Stateroom on Terrace Deck with elevated Upper Mekong views",
        description: "Located on the upper Terrace Deck for unobstructed views of the misty Lao mountain ranges. Just steps away from the outdoor observation lounge and Bodhi Spa.",
        features: ["Terrace Deck elevated panoramic position", "Steps away from open-air observation lounge", "Artisanal botanical bath amenities", "French balcony opening to river breezes", "Complimentary laundry service"]
      },
      {
        id: "signature-suite",
        name: "Signature Suite (Champa & Nam Khan)",
        deck: "Upper Deck Bow (2 Suites)",
        size: "30 m² (323 sq ft)",
        balconyType: "Private Step-out Bow Veranda with sun loungers",
        bedOrientation: "Forward-facing king bed with 180° river views",
        bathroom: "Glass-walled en-suite with in-room scenic Jacuzzi tub facing the river",
        image: "/images/anouvong_signature_suite.jpg",
        imageAlt: "Anouvong Signature Suite with private step-out bow veranda and glass Jacuzzi tub overlooking Upper Mekong",
        description: "The crown jewels of Anouvong. Features a private forward veranda, royal Lao gold-leaf decor, and an in-room glass Jacuzzi tub with 180-degree views of the Upper Mekong wilderness.",
        features: ["Private step-out bow veranda", "In-room scenic Jacuzzi tub with river view", "Royal Lao gold-leaf artwork", "Complimentary sparkling wine & mini-bar", "Private butler service & daily laundry"]
      }
    ],
    decks: [
      {
        name: "Terrace Deck (Deck 3)",
        description: "Open-air sun loungers, shaded Observation Café-Bar, infinity plunge pool, and Bodhi Spa treatment rooms.",
        features: ["Plunge Pool & Sun Deck", "Café-Bar Observation Lounge", "Bodhi Spa Suite"],
      },
      {
        name: "Upper Deck (Deck 2)",
        description: "De Lagree Gallery Lounge & Bar, 2 Deluxe Executive Staterooms, and 2 forward Signature Suites with private bow verandas.",
        features: ["2 Signature Suites (In-Room Tub)", "2 Deluxe Executive Cabins", "Upper Panoramic Lounge"],
      },
      {
        name: "Main Deck (Deck 1)",
        description: "De Lagree Dining Hall serving Royal Lao cuisine alongside 6 Deluxe French Balcony Staterooms and shallow-draft bow.",
        features: ["De Lagree Dining Hall", "6 Main Deck Deluxe Cabins", "Shallow 1.2m Rapids Hull"],
      },
    ],
    dining: {
      title: "De-Dining & Mountain Terrace",
      description: "Savor aromatic Laotian cuisine — fresh river fish with fragrant lemongrass, sticky rice in bamboo baskets, and French colonial-influenced fine dining under the stars.",
      image: "/images/anouvong_dining.jpg",
    },
    gallery: [
      "/images/anouvong_exterior.jpg",
      "/images/anouvong_signature_suite.jpg",
      "/images/anouvong_deluxe_cabin.jpg",
      "/images/anouvong_deluxe_executive.jpg",
      "/images/anouvong_terrace_deck.jpg",
      "/images/anouvong_lounge.jpg"
    ],
  },
  "bassac-pandaw": {
    slug: "bassac-pandaw",
    name: "RV Bassac Pandaw",
    operator: "Pandaw Expeditions",
    operatorNote: "Operated by Pandaw Expeditions. Classic teak river exploration.",
    tagline: "Handcrafted teak, brass fittings, and the pure romance of the river",
    heroImage: "/images/bassac_pandaw_header.webp",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 1350, route: "Ho Chi Minh City ↔ Phnom Penh" },
      fourNight: { from: 1800, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 2950, route: "Ho Chi Minh City ↔ Siem Reap" },
      basis: "Per person, twin-share Standard Stateroom",
      inclusions: "All meals onboard, local transfers, English-speaking guide, entrance fees, crew gratuities.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "54.5m",
      cabins: "28",
      guests: "56",
      crew: "32",
    },
    overview: {
      title: "Pure River Expedition",
      description: "Built to the classic 1947 Irrawaddy Flotilla blueprints, RV Bassac Pandaw is wrapped in rich Burmese teak and polished maritime brass. There are no televisions and no stiff dress codes — only the river, fine dining, and unhurried exploration.",
    },
    design: {
      title: "Promenade Deck Living",
      description: "Pandaw's signature open-plan promenade decks wrap completely around the vessel. French doors open directly onto wide wooden decks where guests can sit outside their stateroom in handcrafted rattan chairs.",
      image: "/images/bassac_pandaw_gallery_4.webp",
    },
    suites: {
      title: "Teak & Brass Staterooms",
      description: "Clad in native teak with traditional brass fittings, comfortable twin or double beds, air conditioning, and en-suite bathrooms with powerful hot-water showers.",
      image: "/images/bassac_pandaw_premium_cabin.webp",
      amenities: ["French doors to promenade deck", "En-suite teak bathroom", "Pandaw eco-flask & kimonos", "Air conditioning", "Nightly turndown service"],
    },
    cabins: [
      {
        id: "premium-bow-stateroom",
        name: "Premium Bow Stateroom",
        deck: "Upper Deck Bow",
        size: "19.2 m² (205 sq ft)",
        balconyType: "French doors opening to covered teak promenade deck with private rattan chairs",
        bedOrientation: "Wraparound panoramic forward & side river views",
        bathroom: "En-suite with maritime brass fixtures and walk-in power shower",
        image: "/images/bassac_pandaw_premium_cabin.webp",
        imageAlt: "RV Bassac Pandaw Premium Bow Stateroom with brass nautical fittings and teak promenade access",
        description: "Positioned at the forward bow of the Upper Deck with wraparound windows. Finished in handcrafted Burmese teak and maritime brass, with French doors stepping directly onto the shaded teak promenade.",
        features: ["Forward bow wraparound panoramic windows", "Direct access to covered teak promenade deck", "Handcrafted teak woodwork throughout", "Colonial maritime brass hardware", "All-inclusive local beer, soft drinks & excursions"]
      },
      {
        id: "standard-stateroom",
        name: "Main & Upper Deck Teak Stateroom",
        deck: "Upper Deck (18) & Main Deck (10) Staterooms",
        size: "16 m² (170 sq ft)",
        balconyType: "Promenade Veranda (direct walk-out access to shaded teak deck)",
        bedOrientation: "Twin or double bed with sliding glass windows",
        bathroom: "En-suite teak bathroom with hot power shower and eco-toiletry kit",
        image: "/images/bassac_pandaw_twin_cabin.webp",
        imageAlt: "RV Bassac Pandaw handcrafted teak twin stateroom with French doors and brass fittings",
        description: "Classic colonial expedition cabin with French doors opening to the 360-degree teak promenade deck. Features individual air conditioning, kimono bathrobes, and Pandaw refillable water flasks.",
        features: ["French doors opening to teak promenade deck", "Dedicated rattan chairs outside your cabin", "Ultra-low 1.5m draft reaching remote canals", "Informal, authentic expedition atmosphere", "Nightly turndown service & briefing"]
      }
    ],
    decks: [
      {
        name: "Observation & Sun Deck",
        description: "Open-air fan-cooled Saloon Bar, shaded dining tables under canvas canopies, and teak deck chairs overlooking the delta.",
        features: ["Open-Air Bistro Dining", "Bar Saloon & Library", "Tea/Coffee 24h Station"],
      },
      {
        name: "Upper Deck",
        description: "18 handcrafted Burmese teak staterooms with French doors stepping onto the continuous 360° shaded promenade deck.",
        features: ["18 Upper Deck Staterooms", "360° Teak Promenade Walkway", "Small Onboard Spa Room"],
      },
      {
        name: "Main Deck",
        description: "10 Main Deck Teak Staterooms (16 m²) along the lower promenade close to the riverbank market action, plus mountain bikes.",
        features: ["10 Main Deck Staterooms", "Complimentary Shore Bicycles", "1.5m Ultra-Shallow Draft"],
      },
    ],
    dining: {
      title: "Al-Fresco Dining on the Upper Deck",
      description: "Bistro-style dining featuring locally sourced river fish, tropical fruits, and Vietnamese-Cambodian curries served on open-air shaded decks.",
      image: "/images/bassac_pandaw_dining.webp",
    },
    gallery: [
      "/images/bassac_pandaw_header.webp",
      "/images/bassac_pandaw_dining.webp",
      "/images/bassac_pandaw_double_cabin.webp",
      "/images/bassac_pandaw_twin_cabin.webp",
      "/images/bassac_pandaw_gallery_4.webp",
      "/images/pandaw_promenade_veranda.webp"
    ],
  },
  "viking-saigon": {
    slug: "viking-saigon",
    name: "Viking Saigon",
    operator: "Viking River Cruises",
    operatorNote: "Operated by Viking River Cruises. Purpose-built Scandinavian luxury river cruiser.",
    tagline: "Understated Scandinavian elegance on the storied Mekong",
    heroImage: "/images/viking_saigon_exterior.jpg",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 1899, route: "Ho Chi Minh City ↔ Phnom Penh" },
      fourNight: { from: 2499, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 4299, route: "Ho Chi Minh City ↔ Siem Reap" },
      basis: "Per person, twin-share Veranda Stateroom",
      inclusions: "All meals onboard, beer and wine with lunch and dinner, daily guided shore excursions, free Wi-Fi, port charges.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "79m",
      cabins: "40",
      guests: "80",
      crew: "58",
    },
    overview: {
      title: "Nordic Serenity on Tropical Waters",
      description: "Custom-built in 2021, Viking Saigon reflects the clean lines and understated serenity of Scandinavian design. Hosting just 80 guests in all-outside staterooms, the ship offers passenger elevator access across all residential decks and an open-air infinity plunge pool at the stern.",
    },
    design: {
      title: "Clean Scandinavian Architecture",
      description: "Blonde woods, neutral textiles, and expansive floor-to-ceiling glass define every interior space. The ship blends Nordic serenity with local Southeast Asian artisanal crafts.",
      image: "/images/viking_saigon_lounge.jpg",
    },
    suites: {
      title: "All-Outside Staterooms & Suites",
      description: "All 40 staterooms feature hotel-style beds, private verandas or French balconies, and heated bathroom floors — an exclusive Viking amenity on the Mekong.",
      image: "/images/viking_saigon_veranda_stateroom.jpg",
      amenities: ["Private step-out veranda", "Heated bathroom floor", "Anti-fog mirror", "Freyja bath amenities", "Passenger elevator access"],
    },
    cabins: [
      {
        id: "veranda-stateroom",
        name: "Veranda Stateroom (Cat A)",
        deck: "Upper Deck Cat A (12 Staterooms)",
        size: "28.3 m² (305 sq ft)",
        balconyType: "Private Step-out Teak Veranda with armchairs",
        bedOrientation: "Direct River-Facing hotel bed",
        bathroom: "Heated bathroom floors, anti-fog mirror, walk-in glass shower & Freyja amenities",
        image: "/images/viking_saigon_veranda_stateroom.jpg",
        imageAlt: "Viking Saigon Veranda Stateroom with private step-out teak balcony and Scandinavian hotel bed",
        description: "Features a full step-out teak veranda with river views, premium Scandinavian hotel bedding, and Viking's signature heated bathroom floors.",
        features: ["Private step-out veranda with armchairs", "Heated bathroom floors (unique on Mekong)", "Anti-fog mirrors & Freyja amenities", "Elevator access across all three decks", "Direct river-facing king bed"]
      },
      {
        id: "french-balcony",
        name: "French Balcony Stateroom (Cat B & C)",
        deck: "Main & Middle Decks Cat B & C (26 Staterooms)",
        size: "28.3 m² (305 sq ft)",
        balconyType: "Floor-to-ceiling sliding glass doors with French balcony",
        bedOrientation: "River-facing king or twin beds",
        bathroom: "Heated tile bathroom floors, glass shower stall, plush robes",
        image: "/images/viking_saigon_french_balcony.jpg",
        imageAlt: "Viking Saigon French Balcony Stateroom with floor-to-ceiling sliding glass doors",
        description: "Floor-to-ceiling sliding glass doors bring river breezes and views right into your stateroom. Equipped with individual climate control, mini-fridge, and heated bathroom floors.",
        features: ["Floor-to-ceiling sliding glass doors", "Heated bathroom floor & anti-fog mirror", "Individual silent climate control", "Hotel-style bed with luxury linens", "Daily housekeeping & shoe shine"]
      },
      {
        id: "explorer-suite",
        name: "Explorer Suite",
        deck: "Upper Deck Forward (2 Master Suites)",
        size: "68 m² (735 sq ft)",
        balconyType: "Wrap-Around Veranda with private sundeck loungers",
        bedOrientation: "Master bedroom suite with panoramic river view",
        bathroom: "Master bathroom with soaking tub, heated floors, walk-in shower & Freyja cosmetics",
        image: "/images/viking_saigon_explorer_suite.jpg",
        imageAlt: "Viking Saigon Explorer Suite with wrap-around private veranda and Scandinavian living room",
        description: "Two-room suite with separate living area, expansive wrap-around teak veranda, complimentary laundry, and daily in-room champagne service.",
        features: ["Two-room suite with private parlor", "Expansive wrap-around veranda", "Heated bathroom floor & anti-fog mirror", "Complimentary laundry & minibar replenishment", "Priority excursion reservations"]
      }
    ],
    decks: [
      {
        name: "Sun & Sky Bar Deck (Deck 4)",
        description: "Open-air Sky Bar, Infinity Plunge Pool at the stern, shaded al fresco tables, and panoramic sunset promenade.",
        features: ["Sky Bar Outdoor Terrace", "Infinity Plunge Pool", "Al Fresco Dining Area", "Fitness Center & Nordic Spa"],
      },
      {
        name: "Upper & Middle Decks (Decks 2 & 3)",
        description: "Explorer Suites and Veranda Staterooms on Upper Deck; Viking Lounge & Bar, Shop, Library, and French Balcony Staterooms on Middle Deck.",
        features: ["Viking Lounge & Bar", "The Library & Shop", "2 Explorer Suites + 12 Verandas", "Passenger Elevator Access"],
      },
      {
        name: "Main Deck (Deck 1)",
        description: "The Restaurant with wrap-around panoramic river windows, Guest Services lobby, and Main Deck French Balcony Staterooms.",
        features: ["The Restaurant (Single Seating)", "Guest Services Atrium", "Cat C French Balcony Staterooms", "Elevator to All Residential Decks"],
      },
    ],
    dining: {
      title: "The Restaurant & Aquavit Terrace",
      description: "Regional Vietnamese-Cambodian dishes and familiar Western classics prepared with fresh ingredients sourced from ports along the river.",
      image: "/images/viking_saigon_dining.jpg",
    },
    gallery: [
      "/images/viking_saigon_exterior.jpg",
      "/images/viking_saigon_dining.jpg",
      "/images/viking_saigon_lounge.jpg",
      "/images/viking_saigon_sky_bar.jpg",
      "/images/viking_saigon_explorer_suite.jpg",
      "/images/viking_saigon_french_balcony.jpg"
    ],
  },
  "emerald-harmony": {
    slug: "emerald-harmony",
    name: "Emerald Harmony",
    operator: "Emerald Cruises",
    operatorNote: "Operated by Emerald Cruises. Modern river cruiser docking in central Ho Chi Minh City.",
    tagline: "Purpose-built modern luxury that sails straight into central Saigon",
    heroImage: "/images/emerald_harmony_exterior.jpg",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 1450, route: "Ho Chi Minh City ↔ Phnom Penh" },
      fourNight: { from: 1950, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 3450, route: "Ho Chi Minh City ↔ Siem Reap" },
      basis: "Per person, twin-share Panorama Balcony Suite",
      inclusions: "All meals onboard, complimentary wine and beer with lunch and dinner, guided daily excursions, airport transfers, tipping.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "73m",
      cabins: "42",
      guests: "84",
      crew: "40",
    },
    overview: {
      title: "Urban Arrival & Modern Comfort",
      description: "Unlike most larger Mekong vessels that must dock 1.5 to 2 hours south in Mỹ Tho, Emerald Harmony was custom engineered with low air draft to sail directly up the Saigon River to dock at central Saigon (District 4 / Nhà Rồng).",
    },
    design: {
      title: "Low-Profile Engineering & Open Sun Decks",
      description: "Sleek contemporary design featuring an aft swimming pool on the Pool Deck, Horizon Bar & Lounge, Lotus Lounge, Walking Track, and Wellness Spa.",
      image: "/images/emerald_harmony_horizon_bar.jpg",
    },
    suites: {
      title: "All-Balcony Living",
      description: "Featuring Emerald's innovative all-weather balcony system with drop-down glass windows, premium ESPA toiletries, and hotel bedding.",
      image: "/images/emerald_harmony_panorama_suite.jpg",
      amenities: ["Electronic drop-down balcony window", "ESPA bath products", "Infotainment system", "Individual climate control", "Aft swimming pool access"],
    },
    cabins: [
      {
        id: "panorama-balcony-suite",
        name: "Panorama Balcony Suite",
        deck: "Vista, Horizon & Pool Decks (32 Suites)",
        size: "25.4 m² (273 sq ft)",
        balconyType: "Electronic push-button drop-down balcony window",
        bedOrientation: "Direct River-Facing hotel bed",
        bathroom: "Walk-in glass shower, luxury ESPA amenities, plush bathrobes",
        image: "/images/emerald_harmony_panorama_suite.jpg",
        imageAlt: "Emerald Harmony Panorama Balcony Suite with electronic drop-down balcony window and river views",
        description: "Features Emerald's signature drop-down glass window that converts your seating area into an open-air riverfront balcony at the press of a button.",
        features: ["Push-button drop-down balcony window", "ESPA luxury bath amenities", "Direct river-facing hotel bed", "Complimentary Wi-Fi & minibar", "Infotainment system with movies"]
      },
      {
        id: "grand-balcony-suite",
        name: "Grand Balcony Suite",
        deck: "Pool Deck (4 Suites)",
        size: "37 m² (398 sq ft)",
        balconyType: "Private step-out balcony & drop-down panoramic window",
        bedOrientation: "King hotel bed with sweeping river views",
        bathroom: "Spacious bathroom with walk-in shower & premium ESPA cosmetics",
        image: "/images/emerald_harmony_grand_suite.jpg",
        imageAlt: "Emerald Harmony Grand Balcony Suite with private veranda and separate sitting area",
        description: "Spacious Pool Deck suite featuring a separate sitting area, private step-out veranda, Nespresso coffee machine, and complimentary daily laundry service.",
        features: ["Spacious 37 m² layout with separate sitting area", "Private step-out balcony", "Complimentary daily laundry service", "Continental breakfast served in suite", "Welcome bottle of champagne"]
      },
      {
        id: "owners-suite",
        name: "Owner's One-Bedroom Suite",
        deck: "Pool Deck Forward (2 Suites)",
        size: "72 m² Total (42 m² Suite + 30 m² Terrace)",
        balconyType: "Wrap-Around Private Teak Terrace with Whirlpool Tub",
        bedOrientation: "Private master bedroom opening onto wrap-around terrace",
        bathroom: "Full spa bathroom with soaking tub, glass rain shower & ESPA amenities",
        image: "/images/emerald_harmony_owners_suite.webp",
        imageAlt: "Emerald Harmony Owner's One-Bedroom Suite living salon opening to expansive private terrace",
        description: "The largest suites aboard Emerald Harmony, spanning 72 m² combined interior lounge, separate bedroom, and a private wrap-around terrace with hot tub — plus 4 midship Emerald Staterooms (25 m²) on Riviera Deck.",
        features: ["42 m² interior + 30 m² wrap-around terrace with hot tub", "Separate bedroom and expansive living lounge", "Complimentary minibar & daily pressed laundry", "Emerald Staterooms (4 cabins, 25 m²) on Riviera Deck"]
      }
    ],
    decks: [
      {
        name: "Sun & Pool Decks (Decks 4 & 5)",
        description: "Putting green & walking track up top on Sun Deck; outdoor swimming pool, Pool Bar, 2 Owner's Suites & 4 Grand Balcony Suites below on Pool Deck.",
        features: ["Outdoor Swimming Pool & Pool Bar", "Putting Green & Walking Track", "2 Owner's Suites + 4 Grand Suites", "Central Saigon Low-Bridge Hull"],
      },
      {
        name: "Horizon & Vista Decks (Decks 2 & 3)",
        description: "Horizon Bar & Lounge, Lotus Lounge, Reflections Restaurant, Reception Lobby, and 32 Panorama Balcony Suites.",
        features: ["Reflections Restaurant", "Horizon Bar & Lotus Lounge", "Reception & Games Library", "32 Panorama Balcony Suites"],
      },
      {
        name: "Riviera Deck (Deck 1)",
        description: "Houses the Wellness Area & Spa, Gym, Hairdresser, and 4 quiet midship Emerald Staterooms with picture windows.",
        features: ["Wellness Spa & Gym", "Hairdresser & Boutique", "4 Emerald Staterooms (25 m²)"],
      },
    ],
    dining: {
      title: "Reflections Restaurant & Horizon Bar",
      description: "Enjoy chef-crafted Asian and European menus in Reflections Restaurant paired with complimentary wines, followed by cocktails in the Horizon Bar & Lounge.",
      image: "/images/emerald_harmony_dining.jpg",
    },
    gallery: [
      "/images/emerald_harmony_exterior.jpg",
      "/images/emerald_harmony_dining.jpg",
      "/images/emerald_harmony_horizon_bar.jpg",
      "/images/emerald_harmony_owners_suite.webp",
      "/images/emerald_harmony_panorama_suite.jpg",
      "/images/emerald_harmony_pool.jpg",
      "/images/emerald_harmony_stateroom.jpg"
    ],
  },
  "amadara": {
    slug: "amadara",
    name: "AmaDara",
    operator: "AmaWaterways",
    operatorNote: "Operated by AmaWaterways. Renowned for culinary excellence and Twin Balcony staterooms.",
    tagline: "French colonial grace with AmaWaterways' signature Twin Balconies",
    heroImage: "/images/amadara_exterior.jpg",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 1699, route: "Ho Chi Minh City ↔ Phnom Penh" },
      fourNight: { from: 2299, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 3999, route: "Ho Chi Minh City ↔ Siem Reap" },
      basis: "Per person, twin-share Twin Balcony Stateroom",
      inclusions: "All meals onboard, complimentary wine, beer and soft drinks with lunch/dinner, daily excursions, Wi-Fi.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "92m",
      cabins: "62",
      guests: "124",
      crew: "52",
    },
    overview: {
      title: "French Colonial Charm on the Grand Mekong",
      description: "Custom-built in Vietnam in 2015, AmaDara marries French colonial elegance with rich wood carvings and woven textiles. Featuring AmaWaterways' signature Twin Balconies — both a French balcony and an outside step-out balcony in every stateroom.",
    },
    design: {
      title: "Twin-Balcony Innovation & Carved Woods",
      description: "Spacious staterooms adorned with authentic local wood crafts, a Sun Deck pool with bar, fitness room, hair salon, and two distinct dining venues including The Chef's Table.",
      image: "/images/amadara_saigon_lounge.jpg",
    },
    suites: {
      title: "Signature Twin Balcony Accommodations",
      description: "Enjoy fresh river air on your private step-out balcony while keeping a climate-controlled French balcony sitting nook inside.",
      image: "/images/amadara_twin_balcony_stateroom.webp",
      amenities: ["Signature Twin Balconies", "Separate tub & rain shower", "Complimentary Wi-Fi", "Individually controlled A/C", "Bathrobes & slippers"],
    },
    cabins: [
      {
        id: "twin-balcony-stateroom",
        name: "Twin Balcony Stateroom (Cat A, B & C)",
        deck: "Tonle, Saigon & Sadec Decks (56 Cabins)",
        size: "23.3 m² (251 sq ft)",
        balconyType: "Signature Twin Balcony (French Balcony + Outside Step-out Balcony)",
        bedOrientation: "River-facing hotel bed",
        bathroom: "Full bathroom with separate bathtub and multi-jet rain shower",
        image: "/images/amadara_twin_balcony_stateroom.webp",
        imageAlt: "AmaDara Twin Balcony Stateroom with French balcony and private outside veranda",
        description: "Features AmaWaterways' trademark Twin Balcony design with both a French balcony and a private step-out balcony offering unhindered Mekong views across 56 staterooms plus 4 spacious 34 m² Junior Suites on Sadec Deck.",
        features: ["Signature Twin Balconies (French + Step-out)", "Separate bathtub & multi-jet rain shower", "Complimentary Wi-Fi & movie infotainment", "4 Junior Suites (34 m²) available on Sadec Deck"]
      },
      {
        id: "luxury-suite",
        name: "Luxury Suite",
        deck: "Sadec Deck Forward (2 Master Suites)",
        size: "46.6 m² (502 sq ft)",
        balconyType: "Extended Private Veranda & French Balcony",
        bedOrientation: "King master bedroom with French balcony river views",
        bathroom: "Full bath with whirlpool bathtub, separate shower & double sinks",
        image: "/images/amadara_suite_living.jpg",
        imageAlt: "AmaDara Luxury Suite with spacious parlor living room and French colonial woodwork",
        description: "The grandest suite aboard AmaDara. Offers a separate living room parlor, whirlpool bath, extended private step-out veranda, and complimentary daily laundry.",
        features: ["Spacious 46.6 m² layout with living room", "Whirlpool tub & separate multi-jet shower", "Extended private step-out veranda", "Complimentary laundry & butler attention", "French colonial artisanal carved woodwork"]
      }
    ],
    decks: [
      {
        name: "Sun Deck",
        description: "Open-air mosaic-tiled swimming pool with swim-up bar, shaded loungers, and outdoor fitness pavilion.",
        features: ["Sun Deck Pool & Bar", "Shaded Sun Loungers", "Folklore Cultural Evenings"],
      },
      {
        name: "Sadec & Saigon Decks (Upper & Middle)",
        description: "Saigon Lounge, Reception Lobby, The Chef's Table specialty restaurant, Spa, Hair Salon, Fitness Room, Luxury Suites, Junior Suites, and Cat A/B Twin Balcony Staterooms.",
        features: ["The Chef's Table Specialty Dining", "Saigon Lounge & Gift Shop", "Fitness Room, Salon & Spa", "2 Luxury + 4 Junior Suites"],
      },
      {
        name: "Tonle Deck (Main)",
        description: "Home to the grand Mekong Restaurant, spa suites, and Category C Twin Balcony Staterooms.",
        features: ["Mekong Main Restaurant", "Twin Balcony Staterooms", "Dual-Balcony Architecture"],
      },
    ],
    dining: {
      title: "The Mekong Restaurant & The Chef's Table",
      description: "Fine dining featuring regional Vietnamese and Cambodian specialties alongside Chaîne des Rôtisseurs Western menus and intimate Chef's Table tasting courses with complimentary wine.",
      image: "/images/amadara_fusion_restaurant.jpg",
    },
    gallery: [
      "/images/amadara_exterior.jpg",
      "/images/amadara_fusion_restaurant.jpg",
      "/images/amadara_saigon_lounge.jpg",
      "/images/amadara_twin_balcony_stateroom.webp",
      "/images/amadara_suite_living.jpg",
      "/images/amadara_pool.jpg",
      "/images/amadara_chefs_table.jpg"
    ],
  },
  "avalon-saigon": {
    slug: "avalon-saigon",
    name: "Avalon Saigon",
    operator: "Avalon Waterways",
    operatorNote: "Operated by Avalon Waterways. Featuring Suite Ship design with beds facing the river view.",
    tagline: "Signature Open-Air Balconies with wall-to-wall river views",
    heroImage: "/images/avalon_saigon_exterior.jpg",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 1750, route: "Ho Chi Minh City ↔ Phnom Penh" },
      fourNight: { from: 2350, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 4100, route: "Ho Chi Minh City ↔ Siem Reap" },
      basis: "Per person, twin-share Panorama Suite",
      inclusions: "All meals onboard, regional wines and beers with meals, certified Avalon local guides, all shore excursions.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "60m",
      cabins: "18",
      guests: "36",
      crew: "24",
    },
    overview: {
      title: "Intimate Suite-Ship Architecture",
      description: "Hosting just 36 guests, Avalon Saigon is an intimate boutique ship designed specifically for the Mekong. Features 14-foot wall-to-wall, floor-to-ceiling panoramic windows that slide open 9 feet to turn your entire suite into an Open-Air Balcony.",
    },
    design: {
      title: "Beds Facing the View & Open-Air Lounging",
      description: "Unlike conventional cruise cabins where beds face interior walls, Avalon's Comfort-Collection beds are oriented 100% outward to watch the river unfold.",
      image: "/images/avalon_saigon_lounge.jpg",
    },
    suites: {
      title: "All-Panorama Suite Comfort",
      description: "245 sq ft of living space with marble bathroom, large glass shower, and motorized wall-to-wall open-air sliding doors.",
      image: "/images/avalon_saigon_panorama_suite.jpg",
      amenities: ["Motorized Open-Air Balcony", "Direct river-facing beds", "Marble bathroom", "L'Occitane bath amenities", "Nightly turndown"],
    },
    cabins: [
      {
        id: "panorama-suite",
        name: "Panorama Suite (Tonle & Mekong Decks)",
        deck: "Tonle (Cat A) & Mekong (Cat B) Decks (18 Suites)",
        size: "22.8 m² (245 sq ft)",
        balconyType: "Avalon Open-Air Balcony (9-foot motorized panoramic opening)",
        bedOrientation: "100% Direct River-Facing bed (Beds Face the View)",
        bathroom: "Full marble bathroom with walk-in shower & L'Occitane toiletries",
        image: "/images/avalon_saigon_panorama_suite.jpg",
        imageAlt: "Avalon Saigon Panorama Suite with direct river-facing beds and wall-to-wall Open-Air Balcony",
        description: "Avalon's revolutionary Suite Ship concept: comfort-collection beds oriented directly towards the river, with giant sliding glass doors creating an open-air pavilion.",
        features: ["Motorized 9-foot wall-to-wall Open-Air Balcony", "Direct river-facing Comfort-Collection beds", "Marble bathroom with premium L'Occitane amenities", "Only 36 guests onboard for ultimate intimacy", "Nightly port lectures & cultural entertainment"]
      },
      {
        id: "comfort-stateroom-bed",
        name: "Comfort Collection Bed & View",
        deck: "Tonle & Mekong Decks",
        size: "Panorama Suite Interior View",
        balconyType: "Direct outward facing panoramic window",
        bedOrientation: "River-facing Comfort Collection bed",
        bathroom: "Adjoining marble en-suite bathroom",
        image: "/images/avalon_saigon_stateroom_bed.jpg",
        imageAlt: "Avalon Saigon Comfort Collection hotel bed oriented towards the panoramic Mekong River",
        description: "Beds face the view: Avalon placed the beds directly facing the 14-foot wall-to-wall windows so you wake up to the river and drifting floating markets every morning.",
        features: ["100% river-facing orientation", "Egyptian super-combed cotton linens", "Choice of firm or soft pillows", "Individual bedside USB charging", "Writing desk & reading lighting"]
      },
      {
        id: "marble-ensuite-bathroom",
        name: "Designer Marble En-Suite Bathroom",
        deck: "All Panorama Suites",
        size: "Full Marble Stateroom Bathroom",
        balconyType: "Contemporary glass-enclosed bathroom",
        bedOrientation: "En-suite bathroom layout",
        bathroom: "Spacious glass-door shower with overhead rain showerhead and L'Occitane bath essentials",
        image: "/images/avalon_saigon_bathroom.jpg",
        imageAlt: "Avalon Saigon full marble bathroom with glass-enclosed shower and premium L'Occitane amenities",
        description: "Contemporary styling with polished marble tiles, premium vanity mirrors, spacious walk-in shower stall, and luxury French L'Occitane en Provence soaps and lotions.",
        features: ["Polished marble surfaces", "Large glass-door shower stall", "L'Occitane en Provence amenities", "Plush bathrobes and extra-thick towels", "Heated mirror & hairdryer"]
      }
    ],
    decks: [
      {
        name: "Observation Deck",
        description: "Covered Open-Air Observation Lounge with padded wicker armchairs, shaded sun awnings, and 360-degree river vistas (no pool/lift).",
        features: ["Covered Open-Air Observation Lounge", "Uninterrupted 360° Horizon", "Intimate 36-Guest Capacity"],
      },
      {
        name: "Tonle Deck (Upper)",
        description: "Forward indoor Panorama Lounge & Bar, library lounge, and Category A Panorama Suites with 9-ft sliding Open-Air Balconies.",
        features: ["Panorama Lounge & Bar", "Cat A Panorama Suites (245 sq ft)", "Beds Facing the River"],
      },
      {
        name: "Mekong Deck (Main)",
        description: "Aft open-seating Dining Room, small Fitness & Spa room, reception desk, and Category B Panorama Suites.",
        features: ["Open-Seating Dining Room", "Fitness Center & Spa Room", "Cat B Panorama Suites"],
      },
    ],
    dining: {
      title: "Panoramic Dining Room & Panorama Lounge",
      description: "Fresh local ingredients prepared by executive chefs, paired with complimentary wines, beer, and soft drinks with lunch and dinner.",
      image: "/images/avalon_saigon_dining.jpg",
    },
    gallery: [
      "/images/avalon_saigon_exterior.jpg",
      "/images/avalon_saigon_dining.jpg",
      "/images/avalon_saigon_lounge.jpg",
      "/images/avalon_saigon_observation_lounge.jpg",
      "/images/avalon_saigon_panorama_suite.jpg",
      "/images/avalon_saigon_stateroom_bed.jpg",
      "/images/avalon_saigon_bathroom.jpg"
    ],
  },
  "mekong-navigator": {
    slug: "mekong-navigator",
    name: "Mekong Navigator",
    operator: "Lotus Cruises",
    operatorNote: "Operated by Lotus Cruises. French colonial grandeur inspired by Old Saigon aristocrats.",
    tagline: "Timeless French Indochine grandeur with boutique all-suite service",
    heroImage: "/images/mekong_navigator_exterior.jpg",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 1550, route: "Ho Chi Minh City ↔ Phnom Penh" },
      fourNight: { from: 2050, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 3600, route: "Ho Chi Minh City ↔ Siem Reap" },
      basis: "Per person, twin-share Superior / Vista Suite",
      inclusions: "All meals onboard, regional beer and house spirits, daily guided excursions, passenger elevator access.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "70m",
      cabins: "34",
      guests: "68",
      crew: "42",
    },
    overview: {
      title: "Old Saigon Nobility on the Water",
      description: "Evoking the romance of 1930s French Indochina with rich mahogany wood, French balconies, clawfoot soaking tubs in Grand Suites, and an internal passenger elevator connecting cabin decks.",
    },
    design: {
      title: "Colonial Manor Architecture & Passenger Lift",
      description: "Atmospheric interior salons, Le Salon lounge, La Vie spa, and an onboard passenger elevator serving residential decks.",
      image: "/images/mekong_navigator_lounge.webp",
    },
    suites: {
      title: "Grand & Prestige Suites",
      description: "Opulent suites with French double doors, individual climate control, and dedicated butler attention in premium categories.",
      image: "/images/mekong_navigator_prestige_suite.jpg",
      amenities: ["French balcony", "Passenger elevator access", "En-suite marble bathroom", "Butler service (select suites)", "Pillow menu"],
    },
    cabins: [
      {
        id: "prestige-suite",
        name: "Prestige Suite",
        deck: "Lotus Deck (16 Suites)",
        size: "36 m² (387 sq ft)",
        balconyType: "French Balcony with double opening doors",
        bedOrientation: "Boutique Indochine queen/twin beds facing river",
        bathroom: "Custom marble bathroom with clawfoot tub & separate walk-in shower",
        image: "/images/mekong_navigator_prestige_suite.jpg",
        imageAlt: "Mekong Navigator Prestige Suite with French colonial mahogany furnishings and French balcony",
        description: "Handcrafted Indochine furnishings, French double doors opening to river panoramas, clawfoot soaking tub, and personalized white-glove service.",
        features: ["French balcony with river views", "Clawfoot soaking tub & walk-in shower", "Internal passenger elevator between residential decks", "Butler service & daily laundry", "Fine dining at Le Marché restaurant"]
      },
      {
        id: "signature-suite",
        name: "Signature Suite",
        deck: "Orchid Deck (14 Suites)",
        size: "27 m² (291 sq ft)",
        balconyType: "French Balcony with panoramic glass doors",
        bedOrientation: "Colonial wood bed facing river breeze",
        bathroom: "Polished marble bathroom with rainfall shower",
        image: "/images/mekong_navigator_signature_suite.jpg",
        imageAlt: "Mekong Navigator Signature Suite with French balcony and colonial decor",
        description: "Spacious colonial sanctuary with floor-to-ceiling French windows, antique French Indochina artwork, and elevator access.",
        features: ["Floor-to-ceiling French balcony", "Polished marble rainfall shower", "Elevator access across decks", "Individually controlled climate", "Complimentary daily laundry"]
      },
      {
        id: "grande-suite",
        name: "Grande Suite (Upper Deck Bow)",
        deck: "Orchid Deck Bow (2 Grand Suites)",
        size: "54 m² (581 sq ft)",
        balconyType: "Monumental Private Veranda with sun loungers",
        bedOrientation: "King master bedroom with forward-facing river panorama",
        bathroom: "Palatial marble bath with clawfoot bathtub and separate shower",
        image: "/images/mekong_navigator_grand_suite.webp",
        imageAlt: "Mekong Navigator Grande Suite with expansive private veranda and forward river views",
        description: "The premier stateroom aboard Mekong Navigator. Features a separate sitting parlor, extended private step-out veranda, in-suite dining, and 24-hour butler service.",
        features: ["54 m² layout with separate parlor", "Expansive private step-out veranda", "Clawfoot soaking tub overlooking the river", "Dedicated 24-hour butler service", "Complimentary sparkling wine & minibar"]
      }
    ],
    decks: [
      {
        name: "Sun Deck",
        description: "Expansive open-air sun deck with red parasols, padded loungers, outdoor observation seating, and La Vie Spa.",
        features: ["Sun Deck Lounge & Parasols", "La Vie Wellness Spa", "No Swimming Pool Onboard"],
      },
      {
        name: "Orchid Deck (Upper)",
        description: "Houses the two 54 m² Grande Suites bow, Signature Suites, Prestige Suites, and wood-paneled La Bibliothèque library.",
        features: ["2 Grande Suites (54 m²)", "La Bibliothèque & Internet Nook", "Orchid French Balcony Suites"],
      },
      {
        name: "Lotus & Jasmine Decks",
        description: "Le Marché Dining Room, Le Salon Lounge & Bar, Superior & Vista Suites, Fitness Room, and Passenger Elevator.",
        features: ["Le Marché Restaurant & Le Salon", "Internal Passenger Elevator", "Jasmine Fitness Room"],
      },
    ],
    dining: {
      title: "Le Marché Restaurant",
      description: "Fine dining featuring multi-course French-Indochinese culinary creations alongside Western standards, paired with regional beverages.",
      image: "/images/mekong_navigator_dining.jpg",
    },
    gallery: [
      "/images/mekong_navigator_exterior.jpg",
      "/images/mekong_navigator_dining.jpg",
      "/images/mekong_navigator_lounge.webp",
      "/images/mekong_navigator_grand_suite.webp",
      "/images/mekong_navigator_sundeck.webp",
      "/images/mekong_navigator_library.webp"
    ],
  },
  "toum-tiou-ii": {
    slug: "toum-tiou-ii",
    name: "RV Toum Tiou II",
    operator: "CF Mekong / CroisiEurope",
    operatorNote: "Operated by CF Mekong & CroisiEurope. Shallow-draft pioneer navigating direct to Siem Reap.",
    tagline: "Authentic teak charm and shallow draft reaching remote waterways",
    heroImage: "/images/toum_tiou_ii_vessel.jpg",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 890, route: "Ho Chi Minh City ↔ Phnom Penh" },
      fourNight: { from: 1190, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 1990, route: "Ho Chi Minh City ↔ Siem Reap" },
      basis: "Per person, twin-share Main/Upper Deck Cabin",
      inclusions: "All meals onboard, guided excursions with local experts, entrance fees, authentic small-group touring.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "38m",
      cabins: "14",
      guests: "28",
      crew: "18",
    },
    overview: {
      title: "Boutique Riverboat Pioneer",
      description: "Crafted from noble tropical woods, RV Toum Tiou II is a low-draft boutique vessel capable of crossing Tonle Sap lake directly into Siem Reap harbor during high-water season, avoiding long coach transfers.",
    },
    design: {
      title: "Noble Wood Craft & Shallow Draft",
      description: "Traditional riverboat aesthetic with teak decks, open-air observation lounge, and friendly, personalized crew hospitality.",
      image: "/images/toum_tiou_ii_lounge.jpg",
    },
    suites: {
      title: "Authentic Teak Wood Cabins",
      description: "14 cozy cabins paneled in exotic hardwoods, with large opening picture windows and en-suite private bathrooms.",
      image: "/images/toum_tiou_ii_double_cabin.jpg",
      amenities: ["En-suite bathroom with shower", "Individual climate control", "Panoramic river window", "Direct promenade deck access"],
    },
    cabins: [
      {
        id: "upper-deck-cabin",
        name: "Upper Deck Boutique Cabin",
        deck: "Upper Deck (6 Cabins) & Main Deck (8 Cabins)",
        size: "11 m² - 12 m² (120 - 130 sq ft)",
        balconyType: "Panoramic River Windows / Teak Promenade Access",
        bedOrientation: "Twin or double bed with riverside window",
        bathroom: "Private en-suite bathroom with shower and amenities",
        image: "/images/toum_tiou_ii_double_cabin.jpg",
        imageAlt: "RV Toum Tiou II wood-paneled cabin with picture window overlooking the Mekong",
        description: "Cozy, authentic wood-paneled cabin with polished teak walls, large riverview picture windows, and air conditioning.",
        features: ["Direct access to open teak promenade deck", "Polished natural wood construction", "Shallow draft navigation into remote tributaries", "Individual air conditioning & en-suite shower", "Intimate family-style hospitality for 28 guests"]
      }
    ],
    decks: [
      {
        name: "Sun & Panoramic Deck",
        description: "Covered open-air lounge & bar with rattan seating at the bow and open-air sundeck loungers aft.",
        features: ["Open-Air Rattan Lounge", "Panoramic Observation Bow", "No Pool / No Elevator"],
      },
      {
        name: "Upper Cabin & Dining Deck",
        description: "Panoramic indoor/open restaurant overlooking the stern plus 6 hardwood river-view cabins with opening picture windows.",
        features: ["Panoramic River Restaurant", "6 Upper Deck Window Cabins", "Shared Teak Exterior Walkway"],
      },
      {
        name: "Main Deck",
        description: "8 Main Deck hardwood cabins (11–12 m²) plus ultra-shallow 1.1m draft hull sailing direct into Siem Reap port.",
        features: ["8 Main Deck Cabins", "Direct Tonle Sap Lake Access", "28-Guest Family Atmosphere"],
      },
    ],
    dining: {
      title: "Panoramic Indoor & Outdoor Restaurant",
      description: "Delicious French-Khmer fusion dishes prepared with market-fresh vegetables and local river fish, served in a relaxed communal setting.",
      image: "/images/toum_tiou_ii_dining.jpg",
    },
    gallery: [
      "/images/toum_tiou_ii_vessel.jpg",
      "/images/toum_tiou_ii_dining.jpg",
      "/images/toum_tiou_ii_lounge.jpg",
      "/images/toum_tiou_ii_sundeck.jpg",
      "/images/toum_tiou_ii_double_cabin.jpg",
      "/images/toum_tiou_ii_twin_cabin.jpg"
    ],
  },
  "lan-diep": {
    slug: "lan-diep",
    name: "RV Lan Diep",
    operator: "CF Mekong / CroisiEurope",
    operatorNote: "Operated by CF Mekong & CroisiEurope. Traditional Cambodian river design with wood craftsmanship.",
    tagline: "Traditional Asian craftsmanship with colonial river heritage",
    heroImage: "/images/lan_diep_exterior.jpg",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 950, route: "Ho Chi Minh City ↔ Phnom Penh" },
      fourNight: { from: 1250, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 2100, route: "Ho Chi Minh City ↔ Siem Reap" },
      basis: "Per person, twin-share Main/Upper Deck Cabin",
      inclusions: "All meals onboard, guided excursions, entrance fees, local cultural performances.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "50m",
      cabins: "22",
      guests: "44",
      crew: "22",
    },
    overview: {
      title: "Cambodian Wood Architecture on the Delta",
      description: "Built in 2007 in traditional colonial styling, RV Lan Diep accommodates 44 guests with warm teak and mahogany paneling, open sundecks, and panoramic river cruising.",
    },
    design: {
      title: "Rich Teakwood Heritage & Open Promenade",
      description: "Traditional Southeast Asian riverboat architecture with broad wooden sun decks, bar lounge, and shaded wicker loungers.",
      image: "/images/lan_diep_sundeck.webp",
    },
    suites: {
      title: "Warm Wood River Staterooms",
      description: "All 22 outside cabins feature authentic handcrafted woods, brass nautical fixtures, individual A/C, and en-suite bathrooms.",
      image: "/images/lan_diep_double_cabin.webp",
      amenities: ["En-suite bathroom with hot shower", "Opening picture windows", "Air conditioning", "Safe & wardrobe"],
    },
    cabins: [
      {
        id: "colonial-river-cabin",
        name: "Colonial Riverview Cabin",
        deck: "Upper & Main Decks (22 Cabins)",
        size: "15 m² (161 sq ft)",
        balconyType: "Panoramic Riverview Windows & Teak Walkway",
        bedOrientation: "Handcrafted wooden beds facing riverside",
        bathroom: "Private en-suite bathroom with hot shower",
        image: "/images/lan_diep_double_cabin.webp",
        imageAlt: "RV Lan Diep handcrafted colonial twin cabin with polished wood finishes and large windows",
        description: "Richly grained wood paneling, brass fittings, and panoramic windows opening to the Mekong delta scenery.",
        features: ["Authentic colonial wood aesthetic", "Large opening picture windows", "Open-air panoramic dining and lounge", "Traditional riverboat navigation into narrow canals", "En-suite bathroom with hot water & toiletries"]
      }
    ],
    decks: [
      {
        name: "Sun Deck",
        description: "Open teak solarium with loungers, shaded awning chairs, morning tai chi space, and stationary outdoor fitness bikes.",
        features: ["Teak Sun Deck Solarium", "Shaded Sunset Observation", "No Pool / No Elevator"],
      },
      {
        name: "Upper Deck",
        description: "Panoramic air-conditioned dining restaurant and bar salon alongside 10 exotic-wood picture-window staterooms.",
        features: ["Panoramic Dining Restaurant", "10 Upper Deck Cabins", "Bar & Lounge Salon"],
      },
      {
        name: "Main Deck",
        description: "Reception desk and 12 Main Deck exterior cabins finished in gleaming mahogany and brass fixtures.",
        features: ["12 Main Deck Cabins", "Large Opening River Windows", "Traditional Wood Craftsmanship"],
      },
    ],
    dining: {
      title: "Colonial Dining Hall & Sun Deck",
      description: "Family-style French and Indochinese meals served with warmth and genuine Cambodian hospitality.",
      image: "/images/lan_diep_dining.webp",
    },
    gallery: [
      "/images/lan_diep_exterior.jpg",
      "/images/lan_diep_dining.webp",
      "/images/lan_diep_sundeck.webp",
      "/images/lan_diep_double_cabin.webp",
      "/images/lan_diep_twin_cabin.webp",
      "/images/lan_diep_dining_buffet.webp"
    ],
  },
  "boheme": {
    slug: "boheme",
    name: "Bohème",
    operator: "Mekong Kingdoms",
    operatorNote: "Operated by Mekong Kingdoms (Minor Hotels). Ultra-luxury bespoke boutique cruiser on the Upper Mekong in Laos.",
    tagline: "Pure bespoke luxury gliding through the mountain gorges of Laos",
    heroImage: "/images/boheme_drone_exterior.jpg",
    corridor: "upper-mekong",
    pricing: {
      threeNight: { from: 1950, route: "Luang Prabang ↔ Chiang Khong" },
      fourNight: { from: 2600, route: "Luang Prabang ↔ Vientiane" },
      sevenNight: { from: 4800, route: "Chiang Khong ↔ Vientiane (Golden Triangle to Capital)" },
      basis: "Per person, twin-share Deluxe Suite",
      inclusions: "All gourmet onboard dining, guided shore excursions, premium wines & house spirits, private transfers.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "50m",
      cabins: "13",
      guests: "26",
      crew: "20",
    },
    overview: {
      title: "Bohemian Elegance on the Wild Mekong",
      description: "With only 13 bespoke suites accommodating 26 discerning travelers, Bohème delivers private yacht-style exploration through northern Laos's dramatic limestone gorges and sacred riverside caves.",
    },
    design: {
      title: "Quiet Luxury & Natural Teak Craftsmanship",
      description: "Rich blonde wood parquet, custom Laotian silk Ikat throws, floor-to-ceiling panoramic sliding doors, and open-air riverside observation salons designed by Minor Hotels.",
      image: "/images/boheme_bar_lounge.jpg",
    },
    suites: {
      title: "Bespoke Suites with Private Balconies",
      description: "Every suite aboard Bohème features direct river-facing beds, expansive private balconies with daybeds, and en-suite bathrooms equipped with rain showers or freestanding soaking tubs.",
      image: "/images/boheme_bedroom_suite.jpg",
      amenities: ["Private step-out balcony with daybed", "Direct river-facing king bed", "Rain shower & luxury toiletries", "Nespresso machine & high-end sound system", "Complimentary laundry & butler attention"],
    },
    cabins: [
      {
        id: "deluxe-suite",
        name: "Deluxe Suite (Private Balcony)",
        deck: "Explorer Lower Deck (6 Suites)",
        size: "30 m² (323 sq ft)",
        balconyType: "Private Step-out Teak Balcony with exterior daybed",
        bedOrientation: "100% Direct River-Facing king bed",
        bathroom: "Designer en-suite with walk-in glass rain shower and luxury amenities",
        image: "/images/boheme_bedroom_suite.jpg",
        imageAlt: "Bohème Deluxe Suite with private outdoor balcony daybed and river-facing king bed",
        description: "Thirty square meters of bohemian sophistication on the Explorer Deck. Features warm teak floors, floor-to-ceiling sliding doors opening onto a private wooden veranda directly overlooking the waters of Laos.",
        features: ["Private step-out balcony with daybed", "100% direct river-facing bed", "Walk-in glass rain shower", "Nespresso coffee machine & premium minibar"]
      },
      {
        id: "premier-view-suite",
        name: "Premier View Suite",
        deck: "Legend Upper Deck (6 Suites)",
        size: "26 m² (280 sq ft)",
        balconyType: "Elevated Upper-Deck French Juliet Balcony & Panoramic Daybed",
        bedOrientation: "River-facing king or twin bed beside full-height glass doors",
        bathroom: "Handcrafted en-suite bathroom with glass rainfall shower",
        image: "/images/boheme_premier_suite.jpg",
        imageAlt: "Bohème Premier View Suite on Legend Deck framing Laos mountain gorges",
        description: "Six elevated sanctuaries on the Legend Deck boasting dramatic cliffside angles through floor-to-ceiling glass and Juliet balconies, pairs perfectly with quiet salon evenings.",
        features: ["Elevated Legend Upper Deck panoramas", "Juliet balcony & plush window seating nook", "Bespoke Lao silk accents & Nespresso brewer", "Immediate steps to Top-Deck Bar Lounge"]
      },
      {
        id: "royal-suite",
        name: "Royal Suite",
        deck: "Legend Upper Deck Bow (1 Exclusive Suite)",
        size: "60 m² (646 sq ft)",
        balconyType: "Expansive Private Veranda Terrace with outdoor lounge",
        bedOrientation: "King master bedroom with panoramic wrap-around river views",
        bathroom: "Freestanding luxury bathtub next to full window with scenic river panorama",
        image: "/images/boheme_royal_suite.jpg",
        imageAlt: "Bohème Royal Suite 60 sqm grand sanctuary with private terrace",
        description: "The singular pinnacle suite aboard Bohème. Boasts an expansive private terrace, freestanding soaking bathtub overlooking forested river bends, separate parlor lounge, and dedicated butler service.",
        features: ["One-of-a-kind 60 m² grand suite on Legend Deck", "Freestanding window soaking bathtub", "Private butler service & priority shore trips", "Complimentary laundry & unlimited top-shelf bar"]
      }
    ],
    decks: [
      {
        name: "Sun Deck",
        description: "Top-deck open-air Bar Lounge, two serene Spa treatment rooms, shaded sofas, and uninterrupted gorge panoramas.",
        features: ["Top-Deck Cocktail Bar & Lounge", "Dual Spa Treatment Rooms", "No Pool / No Elevator"],
      },
      {
        name: "Legend Deck (Upper)",
        description: "Home to the exclusive 60 m² Royal Suite and six 26 m² Premier View Suites with Juliet balconies and window daybeds.",
        features: ["1 Royal Suite (60 m²)", "6 Premier View Suites (26 m²)", "Elevated Gorge Views"],
      },
      {
        name: "Explorer Deck (Main)",
        description: "Artisanal teak Dining Salon alongside six 30 m² Deluxe Suites opening onto private exterior river verandas.",
        features: ["Artisanal Dining Salon", "6 Deluxe Balcony Suites (30 m²)", "Private Step-Out Daybeds"],
      },
    ],
    dining: {
      title: "Artisan Dining Salon & River Lounge Bar",
      description: "Gourmet French-Lao fusion dining crafted from regional organic farm produce, enjoyed in the open-air dining pavilion or riverside bar salon.",
      image: "/images/boheme_dining_area.jpg",
    },
    gallery: [
      "/images/boheme_drone_exterior.jpg",
      "/images/boheme_dining_area.jpg",
      "/images/boheme_bar_lounge.jpg",
      "/images/boheme_royal_suite.jpg",
      "/images/boheme_premier_suite.jpg",
      "/images/boheme_sundeck.jpg",
      "/images/boheme_spa.jpg"
    ],
  },
  "mekong-pearl": {
    slug: "mekong-pearl",
    name: "Mekong Pearl",
    operator: "Lernidee Erlebnisreisen",
    operatorNote: "Operated by Lernidee Erlebnisreisen. German-engineered boutique expedition vessel on the Upper Mekong in Laos.",
    tagline: "Boutique luxury cruising the untamed waters of northern Laos",
    heroImage: "/images/mekong_pearl_exterior.jpg",
    corridor: "upper-mekong",
    pricing: {
      threeNight: { from: 1650, route: "Huay Xai ↔ Luang Prabang" },
      fourNight: { from: 2150, route: "Luang Prabang ↔ Vientiane" },
      sevenNight: { from: 3850, route: "Golden Triangle ↔ Vientiane (Laos Explorer)" },
      basis: "Per person, twin-share Superior Cabin",
      inclusions: "All meals onboard, expert German/English-speaking tour director, shore excursions, entrance fees.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "44m",
      cabins: "15",
      guests: "29",
      crew: "18",
    },
    overview: {
      title: "German Engineering Meets Laotian Charm",
      description: "Custom-built in 2017 to navigate the Upper Mekong's challenging granite rapids and wild river landscapes between the Golden Triangle and Vientiane with shallow draft and exceptional stability.",
    },
    design: {
      title: "Noble Teak Wood & Modern Comfort",
      description: "Classic riverboat design incorporating rich teak and rosewood paneling, open observation deck, spa treatment room, and panoramic indoor/outdoor dining lounge.",
      image: "/images/mekong_pearl_bar.jpg",
    },
    suites: {
      title: "Boutique Teak Cabins with River Views",
      description: "All 15 cabins feature outside river views, authentic teak and rosewood interior woodwork, individual silent air conditioning, and en-suite private bathrooms.",
      image: "/images/mekong_pearl_deluxe_cabin.jpg",
      amenities: ["Private balcony (Deluxe)", "French balcony (Superior)", "En-suite bathroom with shower", "Individual climate control", "Safe & wardrobe"],
    },
    cabins: [
      {
        id: "deluxe-balcony-cabin",
        name: "Deluxe Cabin with Private Balcony",
        deck: "Upper Deck (2 Cabins)",
        size: "20 m² (215 sq ft)",
        balconyType: "Private Step-out Teak Balcony",
        bedOrientation: "Direct River-Facing twin or double bed",
        bathroom: "Private en-suite bathroom with walk-in shower",
        image: "/images/mekong_pearl_deluxe_cabin.jpg",
        imageAlt: "Mekong Pearl Deluxe Cabin with private step-out teak balcony overlooking northern Laos",
        description: "The two premier cabins on the Upper Deck feature private step-out teak balconies, panoramic windows, and fine Laotian silk accents.",
        features: ["Private step-out teak balcony", "Elevated Upper Deck panorama", "En-suite bathroom with shower", "Individual silent air conditioning", "Minibar & safe"]
      },
      {
        id: "superior-cabin",
        name: "Superior Cabin (French Balcony)",
        deck: "Main & Upper Deck (13 Cabins)",
        size: "16 m² (172 sq ft)",
        balconyType: "French Balcony with panoramic opening windows",
        bedOrientation: "Riverside twin or double bed",
        bathroom: "Private en-suite bathroom with hot shower",
        image: "/images/mekong_pearl_superior_cabin.jpg",
        imageAlt: "Mekong Pearl Superior Cabin with authentic teak paneling and panoramic opening window",
        description: "Finished in warm native teak with French balcony opening windows bringing the crisp morning air of the Lao highlands directly into your stateroom.",
        features: ["French balcony opening windows", "Warm teakwood craftsmanship", "En-suite bathroom with hot shower", "Quiet boutique atmosphere", "Daily bottled drinking water"]
      }
    ],
    decks: [
      {
        name: "Sun Deck",
        description: "Padded teak deck loungers protected by a clever retractable canopy engineered to glide beneath Lao bridges.",
        features: ["Retractable Shade Canopy", "360° Rapids Viewing Deck", "No Pool / No Elevator"],
      },
      {
        name: "Upper Deck",
        description: "Teak-paneled Panoramic Restaurant, Bar Lounge, two Deluxe Private Balcony cabins, and six Superior French-balcony cabins.",
        features: ["Dining Hall & Lounge Bar", "2 Deluxe Balcony Cabins (20 m²)", "6 Upper Superior Cabins"],
      },
      {
        name: "Main Deck",
        description: "7 classic Superior cabins (16 m²), boutique Spa room, and shallow-draft granite-rapids hull.",
        features: ["7 Main Deck Superior Cabins", "Main Deck Spa Room", "Upper Mekong Shallow Hull"],
      },
    ],
    dining: {
      title: "Panoramic Restaurant & Sun Deck Bar",
      description: "Authentic Laotian specialties, French culinary touches, and Western dishes prepared with fresh ingredients and served in a relaxed, convivial setting.",
      image: "/images/mekong_pearl_dining.jpg",
    },
    gallery: [
      "/images/mekong_pearl_exterior.jpg",
      "/images/mekong_pearl_dining.jpg",
      "/images/mekong_pearl_bar.jpg",
      "/images/mekong_pearl_deck.jpg",
      "/images/mekong_pearl_deluxe_cabin.jpg",
      "/images/mekong_pearl_superior_cabin.jpg"
    ],
  },
  "mekong-sun": {
    slug: "mekong-sun",
    name: "Mekong Sun",
    operator: "Mekong River Cruises",
    operatorNote: "Operated by Mekong River Cruises. The legendary pioneer boutique river cruiser of northern Laos.",
    tagline: "The iconic boutique riverboat of the Upper Mekong in Laos",
    heroImage: "/images/mekong_sun_exterior.jpg",
    corridor: "upper-mekong",
    pricing: {
      threeNight: { from: 1550, route: "Huay Xai ↔ Luang Prabang" },
      fourNight: { from: 2050, route: "Luang Prabang ↔ Vientiane" },
      sevenNight: { from: 3650, route: "Golden Triangle ↔ Vientiane" },
      basis: "Per person, twin-share Classic Cabin",
      inclusions: "All meals onboard, English/German-speaking cruise director, guided daily shore excursions, port charges.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "40m",
      cabins: "14",
      guests: "28",
      crew: "16",
    },
    overview: {
      title: "The Pioneer of Upper Mekong Exploration",
      description: "Launched in 2006 as the very first boutique river vessel built to navigate the wild upper reaches of the Mekong in Laos. Mekong Sun combines classic colonial charm with intimate 14-cabin exclusivity.",
    },
    design: {
      title: "Authentic Teak Cruiser Architecture",
      description: "Two-deck timber construction featuring a shaded sun deck, panoramic restaurant salon, open-air bar, and authentic handcrafted teakwood throughout.",
      image: "/images/mekong_sun_lounge.jpg",
    },
    suites: {
      title: "Classic & Superior Teak Cabins",
      description: "14 outside-facing staterooms with polished hardwood walls, individual air conditioning, and private en-suite bathrooms with hot water showers.",
      image: "/images/mekong_sun_superior_cabin.jpg",
      amenities: ["Private balcony (Superior)", "Opening French window (Classic)", "En-suite bathroom with shower", "Individual climate control", "Daily housekeeping"],
    },
    cabins: [
      {
        id: "superior-balcony-cabin",
        name: "Superior Cabin with Private Balcony",
        deck: "Upper Deck (3 Cabins)",
        size: "18 m² (194 sq ft)",
        balconyType: "Private Step-out Teak Balcony",
        bedOrientation: "Direct River-Facing double or twin bed",
        bathroom: "Private en-suite bathroom with shower and amenities",
        image: "/images/mekong_sun_superior_cabin.jpg",
        imageAlt: "Mekong Sun Superior Cabin with private step-out teak balcony overlooking Lao riverbanks",
        description: "Situated on the Upper Deck with a private step-out wooden balcony, floor-to-ceiling glass doors, and warm teakwood wainscoting.",
        features: ["Private step-out teak balcony", "Floor-to-ceiling glass doors", "En-suite bathroom with hot shower", "Upper deck elevated views", "Individual climate control"]
      },
      {
        id: "classic-cabin",
        name: "Classic Riverview Cabin",
        deck: "Main Deck (11 Cabins)",
        size: "14 m² (151 sq ft)",
        balconyType: "Panoramic French Window",
        bedOrientation: "Riverside twin or double bed",
        bathroom: "Private en-suite bathroom with shower",
        image: "/images/mekong_sun_classic_cabin.jpg",
        imageAlt: "Mekong Sun Classic Cabin with opening French window and authentic teakwood paneling",
        description: "Cozy and authentic, featuring large opening French windows that bring river breezes and views of misty Laotian hills into your stateroom.",
        features: ["Opening French windows", "Handcrafted teakwood finishes", "En-suite bathroom with shower", "Individual air conditioning", "Daily bottled drinking water"]
      }
    ],
    decks: [
      {
        name: "Sun Deck",
        description: "Expansive hardwood sun deck furnished with reclining steamer chairs, bar service, and open canopy seating.",
        features: ["Open Teak Sun Deck", "Bow Rapids Observation Area", "No Pool / No Elevator"],
      },
      {
        name: "Upper Deck",
        description: "Indoor/outdoor teak Dining Restaurant, Bar Lounge, Boutique Library, and 3 Upper Deck Superior Balcony Cabins.",
        features: ["Teak Restaurant & Bar Lounge", "3 Superior Balcony Cabins", "Library & Relaxation Nook"],
      },
      {
        name: "Main Deck",
        description: "11 Main Deck Classic cabins with large opening windows plus onboard massage studio.",
        features: ["11 Classic River-View Cabins", "Small Onboard Massage Room", "Granite Rapids Navigation"],
      },
    ],
    dining: {
      title: "Riverside Dining Salon",
      description: "Flavorful Lao, Thai, and European meals served in the panoramic indoor restaurant or on the open-air covered sun deck.",
      image: "/images/mekong_sun_dining.jpg",
    },
    gallery: [
      "/images/mekong_sun_exterior.jpg",
      "/images/mekong_sun_dining.jpg",
      "/images/mekong_sun_lounge.jpg",
      "/images/mekong_sun_deck.jpg",
      "/images/mekong_sun_superior_cabin.jpg",
      "/images/mekong_sun_classic_cabin.jpg"
    ],
  },
  "mekong-star": {
    slug: "mekong-star",
    name: "Mekong Star",
    operator: "Mekong River Cruises",
    operatorNote: "Operated by Mekong River Cruises. Bespoke sister vessel to Mekong Sun cruising remote northern Laos.",
    tagline: "Navigating the hidden rapids and mountain gorges of northern Laos",
    heroImage: "/images/mekong_star_exterior.jpg",
    corridor: "upper-mekong",
    pricing: {
      threeNight: { from: 1620, route: "Huay Xai ↔ Luang Prabang" },
      fourNight: { from: 2150, route: "Luang Prabang ↔ Vientiane" },
      sevenNight: { from: 3790, route: "Golden Triangle ↔ Vientiane" },
      basis: "Per person, twin-share Main Deck Stateroom",
      inclusions: "All meals onboard, bilingual cruise director, daily guided excursions, port charges.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "42m",
      cabins: "12",
      guests: "24",
      crew: "16",
    },
    overview: {
      title: "Engineered for the Remote Upper Mekong",
      description: "Built specifically for the turbulent channels between the Golden Triangle and Vientiane, Mekong Star hosts just 24 guests across 12 spacious suites (up to 39 m²) with gleaming teak interiors, dual bars, and a shaded observation sundeck.",
    },
    design: {
      title: "Open-Air Observation & Teak Dining Deck",
      description: "Features wraparound teak walkways, an airy upper-deck restaurant opening to mountain breezes, and shallow-draft stability.",
      image: "/images/mekong_star_bar.jpg",
    },
    suites: {
      title: "All-Exterior Teak Staterooms",
      description: "Hand-finished mahogany and teak cabins with French balconies or oversized picture windows facing forested banks.",
      image: "/images/mekong_star_signature_suite.jpg",
      amenities: ["Private balcony (Executive/Superior)", "Panoramic opening windows", "En-suite hot shower", "Individual air conditioning"],
    },
    cabins: [
      {
        id: "signature-suite",
        name: "Signature Suite (Private Veranda)",
        deck: "Upper Deck Forward",
        size: "39 m² (420 sq ft)",
        balconyType: "Private Wrap-Around Teak Terrace with Loungers",
        bedOrientation: "King master bedroom facing mountain river gorges",
        bathroom: "En-suite teak-trimmed bathroom with rain shower",
        image: "/images/mekong_star_signature_suite.jpg",
        imageAlt: "Mekong Star Signature Suite with teak ceiling coffered trim and private terrace",
        description: "Spanning 39 m² on the Upper Deck, the Signature Suites pair handcrafted Lao woodworking with a spacious sitting lounge and sweeping outdoor terrace.",
        features: ["Expansive 39 m² boutique suite layout", "Private outdoor teak terrace", "Coffered timber ceiling & silk cushions", "Stocked minibar & priority excursions"]
      },
      {
        id: "executive-cabin",
        name: "Executive Balcony Stateroom",
        deck: "Upper Deck",
        size: "22 m² (237 sq ft)",
        balconyType: "Private Step-Out Teak Balcony",
        bedOrientation: "Direct river-facing king/twin configuration",
        bathroom: "En-suite bathroom with glass shower & toiletries",
        image: "/images/mekong_star_executive_cabin.jpg",
        imageAlt: "Mekong Star Executive Stateroom with river-view sliding doors",
        description: "Elevated on the Upper Deck with private balcony access overlooking limestone karst hills and tranquil Laotian hamlets.",
        features: ["Private step-out wooden balcony", "Solid teakwood walls & floors", "Individual silent A/C", "En-suite private bathroom"]
      },
      {
        id: "deluxe-stateroom",
        name: "Deluxe Stateroom",
        deck: "Main Deck",
        size: "18 m² (194 sq ft)",
        balconyType: "Panoramic Picture Window & French Balcony",
        bedOrientation: "Riverside queen or twin beds",
        bathroom: "En-suite hot water shower & botanicals",
        image: "/images/mekong_star_deluxe_cabin.jpg",
        imageAlt: "Mekong Star Deluxe Stateroom with warm timber interior",
        description: "Spacious Main Deck stateroom crafted in fine Lao hardwoods with oversized river windows close to the waterline.",
        features: ["Oversized panoramic river window", "Handcrafted Lao timber furniture", "Individual air conditioning", "Daily housekeeping"]
      }
    ],
    decks: [
      {
        name: "Sun Deck",
        description: "Shaded outdoor observation seating, open-air stargazing loungers, and upper-deck bar overlooking remote northern Laos.",
        features: ["Stargazing Observation Deck", "Covered Bar Terrace", "No Pool / No Elevator"],
      },
      {
        name: "Upper Deck",
        description: "Signature Suites (39 m²), Executive Balcony Staterooms (22 m²), panoramic bar salon, and covered aft terrace.",
        features: ["Signature & Executive Suites", "Indoor Bar Lounge", "Private Step-Out Balconies"],
      },
      {
        name: "Main Deck",
        description: "Panoramic Restaurant hosting all 24 guests in intimate seating alongside Deluxe picture-window staterooms.",
        features: ["Panoramic Dining Restaurant", "Deluxe River-View Suites", "Small-Group Bow Access"],
      },
    ],
    dining: {
      title: "Panoramic Restaurant & Upper Bar",
      description: "Fresh Laotian river specialities, BBQ evenings beside quiet sandbanks, and Continental breakfast favorites paired across the indoor dining salon and two lounge bars.",
      image: "/images/mekong_star_dining.jpg",
    },
    gallery: [
      "/images/mekong_star_exterior.jpg",
      "/images/mekong_star_dining.jpg",
      "/images/mekong_star_bar.jpg",
      "/images/mekong_star_signature_suite.jpg",
      "/images/mekong_star_executive_cabin.jpg",
      "/images/mekong_star_deluxe_cabin.jpg"
    ],
  },
  "mekong-pandaw": {
    slug: "mekong-pandaw",
    name: "RV Mekong Pandaw",
    operator: "Pandaw Expeditions",
    operatorNote: "Operated by Pandaw Expeditions. Traditional teak river vessel with 360-degree promenade decks.",
    tagline: "Classic colonial river expeditions on the waterways of Indochina",
    heroImage: "/images/mekong_pandaw_header.webp",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 1350, route: "Ho Chi Minh City ↔ Phnom Penh" },
      fourNight: { from: 1800, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 2950, route: "Ho Chi Minh City ↔ Siem Reap" },
      basis: "Per person, twin-share Upper/Main Deck Stateroom",
      inclusions: "All meals onboard, local transfers, English-speaking guide, entrance fees, crew gratuities.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "60m",
      cabins: "24",
      guests: "48",
      crew: "28",
    },
    overview: {
      title: "The Spirit of Irrawaddy Flotilla on the Mekong",
      description: "Finished with hand-rubbed native teak, maritime brass, and open promenade decks, RV Mekong Pandaw offers an authentic river expedition experience with ultra-shallow draft navigation.",
    },
    design: {
      title: "Promenade Deck Living",
      description: "Signature wraparound teak decks where French doors open directly to private rattan chairs outside your cabin.",
      image: "/images/pandaw_promenade_veranda.webp",
    },
    suites: {
      title: "Handcrafted Teak Staterooms",
      description: "Clad in native teak with traditional brass hardware, individual climate control, and en-suite private bathrooms with hot power showers.",
      image: "/images/bassac_pandaw_twin_cabin.webp",
      amenities: ["French doors to promenade deck", "En-suite teak bathroom", "Pandaw eco-flask & kimonos", "Air conditioning", "Nightly turndown service"],
    },
    cabins: [
      {
        id: "twin-stateroom",
        name: "Main & Upper Deck Teak Stateroom",
        deck: "Main Deck & Upper Deck (24 Cabins)",
        size: "16 m² (170 sq ft)",
        balconyType: "Promenade Veranda (direct walk-out access to shaded teak deck)",
        bedOrientation: "Twin or double bed with sliding glass windows",
        bathroom: "En-suite teak bathroom with hot power shower and eco-toiletry kit",
        image: "/images/mekong_pandaw_upper_cabin.jpg",
        imageAlt: "RV Mekong Pandaw handcrafted teak twin stateroom with French doors and brass fittings",
        description: "Classic colonial expedition cabin with French doors opening to the 360-degree teak promenade deck. Features individual air conditioning, kimono bathrobes, and Pandaw refillable water flasks.",
        features: ["French doors opening to teak promenade deck", "Dedicated rattan chairs outside your cabin", "Ultra-low draft reaching remote canals", "Informal, authentic expedition atmosphere", "Nightly turndown service & briefing"]
      },
      {
        id: "premium-bow-cabin",
        name: "Premium Bow Stateroom",
        deck: "Upper Deck Bow",
        size: "19.2 m² (205 sq ft)",
        balconyType: "French doors opening to covered teak promenade deck with private rattan chairs",
        bedOrientation: "Wraparound panoramic forward & side river views",
        bathroom: "En-suite with maritime brass fixtures and walk-in power shower",
        image: "/images/bassac_pandaw_premium_cabin.webp",
        imageAlt: "RV Mekong Pandaw Premium Bow Stateroom with brass nautical fittings and teak promenade access",
        description: "Positioned at the forward bow of the Upper Deck with wraparound windows. Finished in handcrafted Burmese teak and maritime brass, with French doors stepping directly onto the shaded teak promenade.",
        features: ["Forward bow wraparound panoramic windows", "Direct access to covered teak promenade deck", "Handcrafted teak woodwork throughout", "Colonial maritime brass hardware", "All-inclusive local beer, soft drinks & excursions"]
      }
    ],
    decks: [
      {
        name: "Observation & Sun Deck",
        description: "Expansive upper observation saloon with library, outdoor dining under sail-cloth canopies, bar, gym, and spa.",
        features: ["Refitted Spa, Gym & Library", "Open-Air & Bistro Saloon", "No Pool / No Elevator"],
      },
      {
        name: "Upper Deck",
        description: "18 Upper Deck Teak Staterooms (16 m²) with French doors stepping onto the classic wraparound Pandaw promenade.",
        features: ["18 Upper Deck Staterooms", "360° Shaded Teak Promenade", "24h Tea & Espresso Station"],
      },
      {
        name: "Main Deck",
        description: "6 Main Deck Teak Staterooms alongside the lower promenade deck built for tributary landings.",
        features: ["6 Main Deck Staterooms", "Mountain Bikes Included", "1947 Blueprint Hull"],
      },
    ],
    dining: {
      title: "Al-Fresco Dining on the Upper Deck",
      description: "Bistro-style dining featuring locally sourced river fish, tropical fruits, and Vietnamese-Cambodian curries served on open-air shaded decks.",
      image: "/images/mekong_pandaw_dining.jpg",
    },
    gallery: [
      "/images/mekong_pandaw_header.webp",
      "/images/mekong_pandaw_dining.jpg",
      "/images/mekong_pandaw_upper_cabin.jpg",
      "/images/pandaw_stateroom_double.jpg",
      "/images/pandaw_promenade_veranda.webp",
      "/images/pandaw_stateroom_detail.jpg"
    ],
  },
  "tonle-pandaw": {
    slug: "tonle-pandaw",
    name: "RV Tonle Pandaw",
    operator: "Pandaw Expeditions",
    operatorNote: "Operated by Pandaw Expeditions. Built to the classic 1947 Irrawaddy Flotilla blueprint.",
    tagline: "Timeless colonial expeditions across Vietnam and Cambodia's hidden lakes",
    heroImage: "/images/tonle_pandaw_header.webp",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 1380, route: "Ho Chi Minh City ↔ Phnom Penh" },
      fourNight: { from: 1820, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 3050, route: "Ho Chi Minh City ↔ Siem Reap" },
      basis: "Per person, twin-share Upper/Main Deck Stateroom",
      inclusions: "All meals, guided shore excursions, local spirits/beer, bikes, port fees, crew gratuities.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "54.8m",
      cabins: "24",
      guests: "48",
      crew: "30",
    },
    overview: {
      title: "Built to Explore Cambodia's Great Lake",
      description: "Named for the Tonlé Sap river and lake, RV Tonle Pandaw merges shallow-draft engineering with hand-rubbed teakwood decks, a vast upper saloon, 20 classic cabins, and 4 expansive 40 m² Upper Deck Suites.",
    },
    design: {
      title: "1947 Irrawaddy Heritage Promenade",
      description: "Classic open-deck Pandaw architecture lined in Burmese teak and polished brass, encouraging outdoor living along the riverbanks.",
      image: "/images/pandaw_promenade_veranda.webp",
    },
    suites: {
      title: "Handcrafted Colonial Staterooms",
      description: "Finished in solid teak with twin French doors opening directly onto the continuous promenade veranda.",
      image: "/images/bassac_pandaw_twin_cabin.webp",
      amenities: ["Direct promenade veranda", "En-suite teak shower", "Kimono robes & eco-flasks", "Air conditioning"],
    },
    cabins: [
      {
        id: "tonle-suite",
        name: "Upper Deck Tonle Suite (40 m²)",
        deck: "Upper Deck (4 Double Suites)",
        size: "40 m² (430 sq ft)",
        balconyType: "Oversized Private Teak Promenade Seating & Panoramic Louvers",
        bedOrientation: "Fixed King bed with separate teakwood living parlor",
        bathroom: "Spacious teak-and-brass en-suite bathroom with soaking comfort",
        image: "/images/tonle_pandaw_suite.webp",
        imageAlt: "RV Tonle Pandaw 40 sqm Upper Deck Suite with seating parlor and Burmese teak paneling",
        description: "Rare on the Mekong among heritage flotilla vessels, the 4 Tonle Suites span 40 m² on the Upper Deck with private seating salons, butler attention, and direct promenade access.",
        features: ["40 m² expansive teak suite with sofa salon", "Butler service & fresh fruit restocked daily", "Complimentary laundry & Nespresso coffee", "Reserved promenade teak seating outside doors"]
      },
      {
        id: "promenade-stateroom",
        name: "Main & Upper Deck Teak Stateroom",
        deck: "Upper (10) & Main (10) Decks (20 Cabins)",
        size: "16 m² (170 sq ft)",
        balconyType: "360-degree Covered Teak Promenade Veranda",
        bedOrientation: "Convertible twin/king beds with panoramic wooden shutters",
        bathroom: "Teak & brass en-suite bathroom with hot rain shower",
        image: "/images/pandaw_stateroom_twin.jpg",
        imageAlt: "RV Tonle Pandaw handcrafted teak stateroom interior",
        description: "Signature Pandaw teak-lined stateroom with French doors stepping straight onto your covered promenade seating area.",
        features: ["Direct French-door access to promenade deck", "Hand-crafted Burmese teak finish", "Complimentary bikes & daily excursions", "Boutique spa & upper saloon access"]
      }
    ],
    decks: [
      {
        name: "Sun & Saloon Deck",
        description: "Vast Upper Deck observation saloon, indoor air-conditioned library corner, formal dining room, and sun loungers.",
        features: ["Upper Deck Saloon Lounge", "Formal Teak Dining Room", "No Pool / No Elevator"],
      },
      {
        name: "Upper Deck",
        description: "4 rare 40 m² Upper Deck Tonle Suites plus 10 classic 16 m² Promenade Staterooms opening to teak deck seating.",
        features: ["4 Upper Suites (40 m²)", "10 Upper Deck Staterooms", "Wraparound Teak Promenade"],
      },
      {
        name: "Main Deck",
        description: "10 Main Deck Teak Staterooms (16 m²) plus 1.2m shallow draft for Tonle Sap Lake access.",
        features: ["10 Main Deck Staterooms", "Ultra-Shallow 1.2m Draft", "Boutique Spa Facility"],
      },
    ],
    dining: {
      title: "Formal Teak Dining Room & Saloon",
      description: "Locally sourced seasonal menus combining Khmer flavors, Vietnamese street classics, and European bistro dishes.",
      image: "/images/mekong_pandaw_dining.jpg",
    },
    gallery: [
      "/images/tonle_pandaw_header.webp",
      "/images/tonle_pandaw_suite.webp",
      "/images/mekong_pandaw_dining.jpg",
      "/images/pandaw_stateroom_twin.jpg",
      "/images/pandaw_promenade_veranda.webp",
      "/images/bassac_pandaw_gallery_4.webp"
    ],
  },
  "champa-pandaw": {
    slug: "champa-pandaw",
    name: "RV Champa Pandaw",
    operator: "Pandaw Expeditions",
    operatorNote: "Operated by Pandaw Expeditions for intimate Upper Mekong Laos expeditions.",
    tagline: "Intimate 14-cabin teak cruiser built for Laos's mist-wrapped rapids",
    heroImage: "/images/champa_pandaw_header.webp",
    corridor: "upper-mekong",
    pricing: {
      threeNight: { from: 1650, route: "Vientiane ↔ Luang Prabang" },
      fourNight: { from: 2200, route: "Luang Prabang ↔ Huay Xai" },
      sevenNight: { from: 3950, route: "Vientiane ↔ Golden Triangle (10 Nights)" },
      basis: "Per person, twin-share Stateroom",
      inclusions: "All meals onboard, local beer & spirits, shore excursions, bikes, entrance fees.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "54.6m",
      cabins: "14",
      guests: "28",
      crew: "16",
    },
    overview: {
      title: "Grace Among the Laotian Gorges",
      description: "Named after Laos's fragrant national blossom, RV Champa Pandaw carries just 28 guests into wild upper Mekong tributaries inaccessible to standard cruise liners.",
    },
    design: {
      title: "Shallow-Draft Brass & Teak Vessel",
      description: "Double-deck colonial design with generous covered observation deck, open-air lounge bar, and signature wraparound teak walkways.",
      image: "/images/laos_pandaw_lounge_bar.jpg",
    },
    suites: {
      title: "Boutique Expedition Staterooms",
      description: "14 teak-paneled cabins featuring French doors onto the promenade deck, individual A/C, and bespoke Laotian textile touches.",
      image: "/images/bassac_pandaw_twin_cabin.webp",
      amenities: ["Direct promenade deck doors", "Air conditioning", "En-suite bathroom", "Complimentary daily laundry"],
    },
    cabins: [
      {
        id: "champa-stateroom",
        name: "Upper & Main Deck Stateroom",
        deck: "Main (12) & Upper (2) Decks (14 Cabins)",
        size: "14 m² (150 sq ft)",
        balconyType: "Private Seating along Teak Promenade Deck",
        bedOrientation: "Twin or queen beds with full river-view glass",
        bathroom: "En-suite bathroom with hot power shower & organic toiletries",
        image: "/images/pandaw_stateroom_double.jpg",
        imageAlt: "RV Champa Pandaw classic teak stateroom",
        description: "Crafted in dark teak and brass with French doors opening to uninterrupted mountain and river vistas along the Laotian Mekong.",
        features: ["Shallow draft conquering Northern Laos rapids", "Only 14 cabins onboard", "Included excursions & bikes", "Wraparound shaded teak walkways"]
      }
    ],
    decks: [
      {
        name: "Saloon & Sun Deck",
        description: "Al-fresco bistro dining canopy, indoor saloon bar, and mountain viewing loungers tailored for Northern Laos gorges.",
        features: ["Al-Fresco Bistro & Bar Saloon", "Upper Rapids Viewing Bow", "No Pool / No Elevator"],
      },
      {
        name: "Upper Deck",
        description: "Only 2 privileged Upper Deck Promenade Staterooms overlooking the teak bow promenade and library.",
        features: ["2 Upper Deck Staterooms", "Panoramic Teak Veranda", "Boutique Spa Room"],
      },
      {
        name: "Main Deck",
        description: "12 Main Deck Teak Staterooms (14 m² / 150 sq ft) with French sliding windows along the main promenade.",
        features: ["12 Main Deck Staterooms", "Shallow K-Class Hull", "Maximum 28 Guests"],
      },
    ],
    dining: {
      title: "Laotian Open-Deck Dining",
      description: "Fresh grilled river fish, fragrant Lao herbs, sticky rice specialties, and curated wines beneath the sunset sky.",
      image: "/images/laos_pandaw_deck_dining.jpg",
    },
    gallery: [
      "/images/champa_pandaw_header.webp",
      "/images/laos_pandaw_deck_dining.jpg",
      "/images/laos_pandaw_lounge_bar.jpg",
      "/images/pandaw_stateroom_double.jpg",
      "/images/laos_pandaw_sundeck.jpg",
      "/images/pandaw_stateroom_twin.jpg"
    ],
  },
  "laos-pandaw": {
    slug: "laos-pandaw",
    name: "RV Laos Pandaw",
    operator: "Pandaw Expeditions",
    operatorNote: "Operated by Pandaw Expeditions. Pioneering 10-cabin vessel for remote Upper Mekong routes.",
    tagline: "Teak decks, brass fixtures, and northern Laos routes few travelers see",
    heroImage: "/images/laos_pandaw_header.webp",
    corridor: "upper-mekong",
    pricing: {
      threeNight: { from: 1750, route: "Luang Prabang ↔ Chiang Saen" },
      fourNight: { from: 2300, route: "Vientiane ↔ Luang Prabang" },
      sevenNight: { from: 4150, route: "Full Laos Mekong Expedition (10 Nights)" },
      basis: "Per person, twin-share Stateroom",
      inclusions: "All meals, excursions, transfers, local spirits, soft drinks, port dues.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "45.2m",
      cabins: "10",
      guests: "20",
      crew: "14",
    },
    overview: {
      title: "Ten Cabins Beyond the Map",
      description: "With only 10 staterooms and an extraordinary shallow draft, RV Laos Pandaw explores remote tribal villages, limestone gorges, and tranquil river reaches north toward the Golden Triangle.",
    },
    design: {
      title: "1947 Flotilla Craftsmanship",
      description: "Wrapped completely in Burmese teak with open promenade decks and breezy indoor/outdoor lounge spaces.",
      image: "/images/laos_pandaw_lounge_bar.jpg",
    },
    suites: {
      title: "Intimate Teak Staterooms",
      description: "Ten serene riverfront cabins opening onto shaded rattan veranda seating outside every door.",
      image: "/images/laos_pandaw_double_cabin.jpg",
      amenities: ["Teak promenade access", "Air conditioning", "En-suite shower", "Complimentary laundry"],
    },
    cabins: [
      {
        id: "laos-stateroom",
        name: "Classic Teak Promenade Stateroom",
        deck: "Main Deck (All 10 Staterooms)",
        size: "14 m² (150 sq ft)",
        balconyType: "Covered Teak Promenade Deck",
        bedOrientation: "Twin or double beds with French doors",
        bathroom: "Teak bathroom with brass shower",
        image: "/images/laos_pandaw_double_cabin.jpg",
        imageAlt: "RV Laos Pandaw Upper Deck teak cabin",
        description: "Designed to let the Laotian mountain air flow straight through your cabin with authentic wooden louvers and sliding doors.",
        features: ["Maximum 20 guests onboard", "Shallow-draft Northern Laos reach", "Handcrafted Burmese teak throughout", "Included guided shore expeditions"]
      }
    ],
    decks: [
      {
        name: "Upper Saloon & Sun Deck",
        description: "Entire upper level dedicated to breezy covered dining, indoor air-con saloon bar, and panoramic deck chairs.",
        features: ["Dedicated Upper Dining Saloon", "Indoor Bar Lounge & Library", "No Pool / No Elevator"],
      },
      {
        name: "Main Deck",
        description: "All 10 compact 14 m² teak staterooms lined along the waterline promenade to maximize stability through rapids.",
        features: ["All 10 Main Deck Cabins", "Low-Profile Rapids Design", "Maximum 20 Guests Only"],
      },
    ],
    dining: {
      title: "Upper Deck Al-Fresco Salon",
      description: "Enjoy freshly prepared regional Lao dishes, market produce, and international dining overlooking misty peaks.",
      image: "/images/laos_pandaw_deck_dining.jpg",
    },
    gallery: [
      "/images/laos_pandaw_header.webp",
      "/images/laos_pandaw_deck_dining.jpg",
      "/images/laos_pandaw_lounge_bar.jpg",
      "/images/laos_pandaw_sundeck.jpg",
      "/images/laos_pandaw_double_cabin.jpg",
      "/images/pandaw_stateroom_twin.jpg"
    ],
  },
  "sabaidee-pandaw": {
    slug: "sabaidee-pandaw",
    name: "RV Sabaidee Pandaw",
    operator: "Pandaw Expeditions",
    operatorNote: "Operated by Pandaw Expeditions across Laos and Thailand borderlands.",
    tagline: "Handcrafted hospitality across the Golden Triangle and Luang Prabang",
    heroImage: "/images/sabaidee_pandaw_header.webp",
    corridor: "upper-mekong",
    pricing: {
      threeNight: { from: 1750, route: "Luang Prabang ↔ Chiang Saen" },
      fourNight: { from: 2300, route: "Vientiane ↔ Luang Prabang" },
      sevenNight: { from: 4100, route: "Upper Mekong Laos Voyage" },
      basis: "Per person, twin-share Stateroom",
      inclusions: "All meals, excursions, transfers, local spirits, port fees, crew gratuities.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "52m",
      cabins: "14",
      guests: "28",
      crew: "16",
    },
    overview: {
      title: "Warmth on the Northern Mekong",
      description: "Named for Laos's warmest greeting, RV Sabaidee Pandaw navigates gracefully between Vientiane, Luang Prabang, and Northern Thailand with just 28 guests.",
    },
    design: {
      title: "Colonial Teak & Observation Lounging",
      description: "Two decks of timeless teak construction, open sun deck seating, and Pandaw's signature promenade verandas.",
      image: "/images/laos_pandaw_lounge_bar.jpg",
    },
    suites: {
      title: "Teak Promenade Cabins",
      description: "Warm timber staterooms with French doors stepping straight onto open promenade walkways.",
      image: "/images/bassac_pandaw_twin_cabin.webp",
      amenities: ["Teak promenade access", "Air conditioning", "En-suite shower", "Refillable flasks"],
    },
    cabins: [
      {
        id: "sabaidee-stateroom",
        name: "Promenade Teak Stateroom",
        deck: "Upper (6) & Main (8) Decks (14 Cabins)",
        size: "16 m² (170 sq ft)",
        balconyType: "Wraparound Covered Teak Promenade",
        bedOrientation: "River-facing convertible beds",
        bathroom: "Teak & brass en-suite shower",
        image: "/images/pandaw_stateroom_double.jpg",
        imageAlt: "RV Sabaidee Pandaw teak stateroom interior",
        description: "Cozy and airy teak cabins crafted for slow cruising through Laos's sacred gorges.",
        features: ["Promenade French doors", "Traditional Lao hospitality", "Included dawn alms-giving visits", "Full Upper Mekong access"]
      }
    ],
    decks: [
      {
        name: "Sun Deck",
        description: "Elevated open-air teak observation deck with cushioned loungers and shaded mountain-viewing chairs.",
        features: ["360° Gorge Viewing Deck", "Shaded Recliner Chairs", "No Pool / No Elevator"],
      },
      {
        name: "Upper Deck",
        description: "Open-plan Bistro dining room (flexible indoor AC & open air) alongside 6 Upper Deck Teak Staterooms.",
        features: ["AC Bistro Dining & Outdoor Terrace", "6 Upper Deck Staterooms", "Teak Promenade Verandas"],
      },
      {
        name: "Main Deck",
        description: "8 Main Deck Teak Staterooms (16 m² / 170 sq ft) finished in classic mahogany & brass.",
        features: ["8 Main Deck Staterooms", "Panoramic French Windows", "Northern Thailand Crossings"],
      },
    ],
    dining: {
      title: "Mekong Riverside Salon",
      description: "Authentic Laotian, Thai, and Western menus served fresh under the shaded deck canopy.",
      image: "/images/laos_pandaw_deck_dining.jpg",
    },
    gallery: [
      "/images/sabaidee_pandaw_header.webp",
      "/images/laos_pandaw_deck_dining.jpg",
      "/images/laos_pandaw_lounge_bar.jpg",
      "/images/laos_pandaw_sundeck.jpg",
      "/images/pandaw_stateroom_double.jpg",
      "/images/pandaw_stateroom_twin.jpg"
    ],
  },
  "indochina-pandaw": {
    slug: "indochina-pandaw",
    name: "RV Indochina Pandaw",
    operator: "Pandaw Expeditions",
    operatorNote: "Operated by Pandaw Expeditions between Saigon and Siem Reap.",
    tagline: "Iconic colonial rivercraft sailing the heart of the Lower Mekong",
    heroImage: "/images/indochina_pandaw_header.webp",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 1350, route: "Ho Chi Minh City ↔ Phnom Penh" },
      fourNight: { from: 1800, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 2950, route: "Ho Chi Minh City ↔ Siem Reap" },
      basis: "Per person, twin-share Stateroom",
      inclusions: "All meals, excursions, transfers, local beer & soft drinks, gratuities.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "54.5m",
      cabins: "28",
      guests: "56",
      crew: "28",
    },
    overview: {
      title: "Heritage Expedition Style Across Borders",
      description: "Blending authentic Irrawaddy colonial craftsmanship with modern stabilization and eco-design, RV Indochina Pandaw delivers classic Lower Mekong immersion.",
    },
    design: {
      title: "Two-Deck Teak & Brass Promenade",
      description: "Wide shaded observation decks, indoor/outdoor bistro dining, and tranquil teakwood stateroom promenades.",
      image: "/images/pandaw_promenade_veranda.webp",
    },
    suites: {
      title: "Classic Colonial Staterooms",
      description: "28 airy staterooms (18 Upper Deck, 10 Main Deck) wrapped in warm teak with direct veranda walkway access.",
      image: "/images/bassac_pandaw_twin_cabin.webp",
      amenities: ["Promenade veranda doors", "Individual climate control", "En-suite shower", "Bathrobes & flasks"],
    },
    cabins: [
      {
        id: "indochina-stateroom",
        name: "Teak Promenade Stateroom",
        deck: "Upper (18) & Main (10) Decks (28 Cabins)",
        size: "16 m² (170 sq ft)",
        balconyType: "Continuous Teak Promenade Veranda",
        bedOrientation: "Twin or double beds with French doors",
        bathroom: "Teak bathroom with power shower",
        image: "/images/pandaw_stateroom_double.jpg",
        imageAlt: "RV Indochina Pandaw teak cabin interior",
        description: "Refined colonial travel stripped of ostentation, letting guests wake directly to floating markets and river villages.",
        features: ["French doors to teak deck", "Ultra-shallow delta navigation", "Mountain bikes onboard", "Included crew gratuities"]
      }
    ],
    decks: [
      {
        name: "Observation & Saloon Deck",
        description: "Open-air fan-cooled saloon bar, shaded dining bistro tables, and uninterrupted teak observation promenade.",
        features: ["Open-Air Bistro & Bar Saloon", "Full-Length Sun Deck", "No Pool / No Elevator"],
      },
      {
        name: "Upper Deck",
        description: "18 Upper Deck Burmese Teak Staterooms with French doors to private rattan veranda seating.",
        features: ["18 Upper Deck Staterooms", "Private Promenade Chairs", "Boutique Spa & Gym Nook"],
      },
      {
        name: "Main Deck",
        description: "10 Main Deck Teak Staterooms closest to the waterline with complimentary bikes for village excursions.",
        features: ["10 Main Deck Staterooms", "Included Excursion Bicycles", "56-Guest Intimate Scale"],
      },
    ],
    dining: {
      title: "Al-Fresco Bistro & Sundeck",
      description: "Fresh regional cuisine served indoors or outdoors beside the passing Indochinese delta.",
      image: "/images/mekong_pandaw_dining.jpg",
    },
    gallery: [
      "/images/indochina_pandaw_header.webp",
      "/images/mekong_pandaw_dining.jpg",
      "/images/pandaw_stateroom_double.jpg",
      "/images/pandaw_stateroom_twin.jpg",
      "/images/pandaw_promenade_veranda.webp",
      "/images/bassac_pandaw_gallery_4.webp"
    ],
  },
  "indochine-i": {
    slug: "indochine-i",
    name: "RV Indochine I",
    operator: "CF Mekong / CroisiEurope",
    operatorNote: "Operated by CF Mekong & CroisiEurope. Classic wooden-clad colonial pioneer ship.",
    tagline: "Authentic French-colonial charm with intimate wood interiors",
    heroImage: "/images/indochine_i_exterior.jpg",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 1120, route: "Ho Chi Minh City ↔ Phnom Penh" },
      fourNight: { from: 1490, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 2490, route: "Ho Chi Minh City ↔ Siem Reap" },
      basis: "Per person, twin-share Main/Upper Deck Cabin",
      inclusions: "All gourmet meals, local beverages & select wines, shore excursions, transfers.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "51m",
      cabins: "24",
      guests: "48",
      crew: "24",
    },
    overview: {
      title: "The Original Colonial Pioneer",
      description: "Crafted with noble exotic woods in classic colonial lines, RV Indochine I navigates deep into the Mekong Delta and Tonlé Sap with warm French hospitality and just 48 guests.",
    },
    design: {
      title: "Warm Hardwood Decks & Sundeck Solarium",
      description: "Features an expansive teak sun deck, panoramic restaurant lounge serving French-Indochinese gastronomy, and exterior cabin promenades.",
      image: "/images/indochine_i_sundeck.webp",
    },
    suites: {
      title: "Wood-Paneled River Cabins",
      description: "24 all-exterior staterooms with large picture windows, rich mahogany finishes, air conditioning, and en-suite bathrooms.",
      image: "/images/indochine_i_cabin.webp",
      amenities: ["Large riverview picture window", "Solid hardwood interior", "En-suite shower", "Individual A/C", "In-room safe"],
    },
    cabins: [
      {
        id: "indochine-i-cabin",
        name: "Upper & Main Deck River Cabin",
        deck: "Main & Upper Decks (24 Cabins)",
        size: "16 m² (172 sq ft)",
        balconyType: "Large Opening Picture Window onto Exterior Walkway",
        bedOrientation: "Twin or queen beds wrapped in exotic hardwood paneling",
        bathroom: "Private en-suite bathroom with hot rain shower",
        image: "/images/indochine_i_cabin.webp",
        imageAlt: "RV Indochine I wood-paneled stateroom overlooking Mekong River",
        description: "Cozy colonial staterooms clad in gleaming tropical wood with large windows and immediate access to the open exterior decks.",
        features: ["Exotic hardwood colonial paneling", "Large scenic river window", "Direct access to shaded outdoor walkway", "Individual air conditioning"]
      },
      {
        id: "indochine-i-twin",
        name: "Twin Configuration Cabin",
        deck: "Main & Upper Decks",
        size: "16 m² (172 sq ft)",
        balconyType: "Exterior Promenade Window",
        bedOrientation: "Two single beds beside panoramic window",
        bathroom: "En-suite with tiled shower & French amenities",
        image: "/images/indochine_i_double_cabin.webp",
        imageAlt: "RV Indochine I twin stateroom with bright panoramic river view",
        description: "Flexible twin sleeping configuration flooded with natural daylight across the delta channels.",
        features: ["Bright panoramic window", "Convertible twin beds", "En-suite shower bathroom", "Full CroisiEurope culinary inclusions"]
      }
    ],
    decks: [
      {
        name: "Sun Deck",
        description: "Broad wooden teak solarium with loungers, shade awning, bar service, and open-air viewing rail.",
        features: ["Teak Solarium Loungers", "Open Observation Terrace", "No Pool / No Elevator"],
      },
      {
        name: "Upper Deck",
        description: "Panoramic dining restaurant serving French-Indochinese gastronomy, air-con lounge bar, and upper picture-window cabins.",
        features: ["Panoramic Dining Restaurant", "Air-Con Lounge Bar", "Upper Deck River Cabins"],
      },
      {
        name: "Main Deck",
        description: "Reception desk and Main Deck hardwood cabins with large picture windows opening onto the exterior promenade.",
        features: ["Main Deck River Cabins", "Opening Picture Windows", "Exotic Hardwood Interiors"],
      },
    ],
    dining: {
      title: "French-Indochinese Panoramic Restaurant",
      description: "Refined culinary blend marrying French gastronomy with vibrant Vietnamese and Khmer dishes.",
      image: "/images/indochine_i_dining.webp",
    },
    gallery: [
      "/images/indochine_i_exterior.jpg",
      "/images/indochine_i_dining.webp",
      "/images/indochine_i_sundeck.webp",
      "/images/indochine_i_cabin.webp",
      "/images/indochine_i_double_cabin.webp",
      "/images/indochine_i_twilight.webp"
    ],
  },
  "indochine-ii": {
    slug: "indochine-ii",
    name: "RV Indochine II",
    operator: "CF Mekong / CroisiEurope",
    operatorNote: "Operated by CF Mekong & CroisiEurope. 5-anchor modern colonial cruiser with private balconies and sundeck pool.",
    tagline: "All-balcony French luxury with top-deck swimming pool across Vietnam & Cambodia",
    heroImage: "/images/indochine_ii_exterior.jpg",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 1320, route: "Ho Chi Minh City ↔ Phnom Penh" },
      fourNight: { from: 1750, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 2990, route: "Ho Chi Minh City ↔ Siem Reap" },
      basis: "Per person, twin-share Balcony Cabin",
      inclusions: "All gourmet meals, house wines & beer, daily guided shore excursions, port dues.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "65m",
      cabins: "31",
      guests: "62",
      crew: "29",
    },
    overview: {
      title: "Contemporary Colonial Five-Anchor Luxury",
      description: "Launched as a modern evolution of Indochine I, RV Indochine II offers 31 spacious staterooms every single one with private outdoor balconies or terraces, plus a refreshing sun deck pool.",
    },
    design: {
      title: "Airy Balcony Decks & Plunge Pool",
      description: "Sleek French-colonial hull crowned by an open-air sun deck with swimming pool, panoramic lounge bar, and wide teak rails.",
      image: "/images/indochine_ii_aerial.jpg",
    },
    suites: {
      title: "100% Private Balcony Cabins",
      description: "Warm colonial wood tones combined with floor-to-ceiling sliding glass opening directly onto private riverside verandas.",
      image: "/images/indochine_ii_cabin.jpg",
      amenities: ["Private balcony or terrace", "Sundeck swimming pool", "French culinary program", "Individual air conditioning"],
    },
    cabins: [
      {
        id: "balcony-stateroom",
        name: "Main & Upper Deck Private Balcony Cabin",
        deck: "Main & Upper Decks (31 Cabins)",
        size: "18 m² (194 sq ft)",
        balconyType: "Private Step-Out Balcony with outdoor table & armchairs",
        bedOrientation: "Direct river-facing sliding glass wall beside queen/twin bed",
        bathroom: "Contemporary en-suite bathroom with glass rain shower",
        image: "/images/indochine_ii_cabin.jpg",
        imageAlt: "RV Indochine II private balcony stateroom overlooking twilight Mekong River",
        description: "Each of the 31 staterooms opens via wide sliding doors onto a furnished private veranda for effortless sunset viewing.",
        features: ["100% private outdoor balcony", "Floor-to-ceiling sliding glass doors", "Sun deck swimming pool access", "Gourmet French-Indochinese dining"]
      }
    ],
    decks: [
      {
        name: "Sun Deck",
        description: "Outdoor swimming pool with panoramic loungers, open-air bar seating, and shaded solarium canopy.",
        features: ["Sundeck Swimming Pool", "Poolside Sun Loungers", "No Passenger Elevator"],
      },
      {
        name: "Upper Deck",
        description: "120 m² Panoramic Restaurant at the stern, 110 m² Panoramic Bar Lounge, and Upper Deck private balcony staterooms.",
        features: ["120 m² Panoramic Restaurant", "110 m² Lounge Bar", "Private Balcony Cabins"],
      },
      {
        name: "Main Deck",
        description: "Main Deck staterooms with private balconies plus four coveted aft Terrace Staterooms (6 m² terraces).",
        features: ["100% Private Balcony Cabins", "4 Terrace Staterooms (6 m²)", "Colonial Five-Anchor Design"],
      },
    ],
    dining: {
      title: "Indochine Restaurant & Bistro",
      description: "Generous international and Southeast Asian buffet lunches paired with refined waiter-served dinners.",
      image: "/images/indochine_ii_dining.jpg",
    },
    gallery: [
      "/images/indochine_ii_exterior.jpg",
      "/images/indochine_ii_cabin.jpg",
      "/images/indochine_ii_aerial.jpg",
      "/images/indochine_ii_dining.jpg"
    ],
  },
  "mekong-symphony": {
    slug: "mekong-symphony",
    name: "Mekong Symphony",
    operator: "Lotus Cruises",
    operatorNote: "Operated by Lotus Cruises. Next-generation all-suite boutique vessel on the Lower Mekong.",
    tagline: "All-suite French-Indochine artistry crafted for serene cross-border voyages",
    heroImage: "/images/mekong_symphony_exterior.jpg",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 1620, route: "Ho Chi Minh City ↔ Phnom Penh" },
      fourNight: { from: 2150, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 3780, route: "Ho Chi Minh City ↔ Siem Reap" },
      basis: "Per person, twin-share Suite",
      inclusions: "All gourmet meals, house wines & regional beverages, daily guided shore excursions, port charges.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "69.2m",
      cabins: "24",
      guests: "48",
      crew: "36",
    },
    overview: {
      title: "Harmonic Luxury Between Saigon & Angkor",
      description: "From Lotus Cruises comes Mekong Symphony — combining boutique scale with contemporary French-Indochine interiors, spacious balcony suites, an elegant piano bar salon, spa sanctuary, and panoramic sundeck.",
    },
    design: {
      title: "Artisanal Lounges & Sun Deck Bar",
      description: "Emerald and champagne botanical motifs anchor the lounge bar, library sanctuary, wellness spa, and open-air observation decks.",
      image: "/images/mekong_symphony_lounge.jpg",
    },
    suites: {
      title: "All-Suite Balcony Staterooms",
      description: "Expansive light-filled suites featuring bespoke floral headboards, separate vanity desks, and private outdoor verandas.",
      image: "/images/mekong_symphony_prestige_suite.webp",
      amenities: ["Private step-out veranda", "En-suite rain shower", "Concierge & spa access", "Botanical bath essentials"],
    },
    cabins: [
      {
        id: "prestige-suite",
        name: "Prestige Balcony Suite",
        deck: "Upper Deck Forward",
        size: "55–56 m² (592–603 sq ft)",
        balconyType: "Expansive Private Step-Out Veranda Balcony",
        bedOrientation: "King master bedroom framed by Indochine murals",
        bathroom: "Spa bathroom with jacuzzi tub & walk-in rainfall shower",
        image: "/images/mekong_symphony_prestige_suite.webp",
        imageAlt: "Mekong Symphony Prestige Balcony Suite with private veranda and botanical mural headboard",
        description: "Commanding premier forward Upper Deck positions with 55–56 m² of living space, expansive private veranda, in-suite spa tub, and dedicated butler service.",
        features: ["55–56 m² premier suite layout", "Private step-out veranda balcony", "En-suite jacuzzi soaking tub", "Dedicated butler & complimentary laundry"]
      },
      {
        id: "signature-suite",
        name: "Signature Suite",
        deck: "Bridge / Upper Deck",
        size: "28 m² (301 sq ft)",
        balconyType: "Floor-to-Ceiling French Balcony Glass Doors",
        bedOrientation: "Convertible king or twin bed facing panoramic doors",
        bathroom: "Marble-trimmed spa bathroom with rainfall shower",
        image: "/images/mekong_symphony_signature_suite.webp",
        imageAlt: "Mekong Symphony Signature Suite with turquoise lounge seating and panoramic glass balcony",
        description: "Bright Indochine atelier styling with lounge seating, writing vanity, and full-height French balcony sliding glass doors.",
        features: ["28 m² bright atelier interior", "Floor-to-ceiling French balcony", "Marble rainfall shower bathroom", "Access to Sun Deck pool, spa & gym"]
      },
      {
        id: "vista-suite",
        name: "Vista Suite",
        deck: "Main Deck",
        size: "28 m² (301 sq ft)",
        balconyType: "Floor-to-Ceiling French Balcony Window",
        bedOrientation: "Convertible twin/king beds facing the river",
        bathroom: "Contemporary en-suite with walk-in rainfall shower",
        image: "/images/mekong_symphony_vista_suite.webp",
        imageAlt: "Mekong Symphony Vista Suite with panoramic river window and cream botanical decor",
        description: "Close-to-water Main Deck suites pairing botanical paneling with tranquil French-balcony panoramic views across the Delta.",
        features: ["Waterline panoramic window views", "Botanical Indochine handcrafted decor", "Walk-in rainfall shower", "Steps from Tonle Sap Restaurant & Spa"]
      }
    ],
    decks: [
      {
        name: "Sun Deck",
        description: "Swimming pool, whirlpool Jacuzzi, mini-golf putting deck, open bar lounge, and shaded sunset loungers.",
        features: ["Swimming Pool & Jacuzzi", "Sun Deck Mini-Golf", "Open Observation Bar"],
      },
      {
        name: "Bridge / Upper Deck",
        description: "Houses the 55–56 m² Prestige Balcony Suites with spa tubs, Signature Suites (28 m²), Lounge Bar, Library & Boutique.",
        features: ["Prestige Suites (55–56 m²)", "Emerald Velvet Lounge Bar", "Signature Suites (28 m²)"],
      },
      {
        name: "Main Deck",
        description: "Tonle Sap panoramic Dining Restaurant, Main Deck Vista Suites (28 m²), Wellness Spa, and Fitness Center.",
        features: ["Tonle Sap Restaurant", "Vista French Balcony Suites", "Spa & Fitness Center"],
      },
    ],
    dining: {
      title: "Tonle Sap Restaurant & Emerald Lounge Bar",
      description: "Multi-course Vietnamese, Khmer, and Continental dining in Tonle Sap Restaurant paired with cocktails in the emerald velvet Lounge Bar.",
      image: "/images/mekong_symphony_dining.jpg",
    },
    gallery: [
      "/images/mekong_symphony_exterior.jpg",
      "/images/mekong_symphony_dining.jpg",
      "/images/mekong_symphony_lounge.jpg",
      "/images/mekong_symphony_prestige_suite.webp",
      "/images/mekong_symphony_signature_suite.webp",
      "/images/mekong_symphony_vista_suite.webp",
      "/images/mekong_symphony_spa.webp"
    ],
  },

  "apt-mekong-serenity": {
    slug: "apt-mekong-serenity",
    name: "APT Mekong Serenity",
    operator: "APT Luxury Travel",
    operatorNote: "Authorized partner rate for APT Luxury Travel's flagship 2023-built dual-balcony suite ship (88 guests max, 1:1 crew ratio).",
    tagline: "Every suite features an indoor panoramic balcony and private outside terrace.",
    heroImage: "/images/apt_mekong_serenity_exterior.jpg",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 2190, route: "Ho Chi Minh City ↔ Phnom Penh" },
      fourNight: { from: 2790, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 4195, route: "Ho Chi Minh City ↔ Siem Reap (7N Cruise / 9D Package)" },
      basis: "Per person, twin-share Deluxe Twin Balcony Suite (APT 9-day Vietnam–Cambodia cruise package from A$6,195 / approx. US$4,195 pp)",
      inclusions: "All dining across Lemongrass & Indochine private dining, house wines/local beers/spirits, daily shore excursions, port charges, transfers, gratuities & Wi-Fi.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "92m",
      cabins: "44",
      guests: "88",
      crew: "44",
    },
    overview: {
      title: "Boutique Dual-Balcony Elegance",
      description: "Purpose-built for APT Luxury Travel along the Lower Mekong between Vietnam and Cambodia, the 92-meter Mekong Serenity delivers 1:1 hospitality across 44 dual-balcony suites arranged around a sunlit grand spiral atrium and central passenger elevator.",
    },
    design: {
      title: "French-Indochine Craft & Atrium Lift",
      description: "Across four spacious passenger decks, colonial brass filigree meets local Cambodian and Vietnamese artistry. A spiral staircase winds around the central elevator shaft connecting Lily, Orchid, and Lotus decks, crowned by a pool and Horizon Pool Bar.",
      image: "/images/apt_mekong_serenity_foyer_elevator.jpg",
    },
    suites: {
      title: "44 Twin-Balcony Suites with Butler Service",
      description: "Every stateroom features both a floor-to-ceiling enclosed indoor panoramic lounge window and an open-air sit-out terrace, topped by two 63 m² Angkor two-room owner suites.",
      image: "/images/apt_mekong_serenity_angkor_suite.jpg",
      amenities: ["Indoor panoramic lounge & private step-out balcony", "Personal butler service for all suites", "Central elevator connecting accommodation decks", "Spa bath & dual vanity in Lotus Deck suites"],
    },
    cabins: [
      {
        id: "angkor-suite",
        name: "Angkor Two-Room Suite (Lotus Deck)",
        deck: "Lotus Deck (Deck 3)",
        size: "63 m² (677 sq ft)",
        balconyType: "Twin Balcony + oversized private terrace with sun loungers",
        bedOrientation: "Separate bedroom with king bed & private salon",
        bathroom: "Marble-trimmed bathroom with freestanding spa bath & rain shower",
        image: "/images/apt_mekong_serenity_angkor_suite.jpg",
        imageAlt: "APT Mekong Serenity Angkor Two-Room Suite living salon",
        description: "Flagship Lotus Deck sanctuary with a separate lounge, expansive balcony terrace, walk-in robe, and spa tub.",
        features: ["Butler service", "Separate bedroom & living room", "Spa bath & shower", "Complimentary laundry"]
      },
      {
        id: "bayon-suite",
        name: "Bayon Suite (Lotus Deck)",
        deck: "Lotus Deck (Deck 3)",
        size: "43 m² (460 sq ft)",
        balconyType: "Private Twin Balcony (indoor sunroom + outdoor terrace)",
        bedOrientation: "Queen/king bed facing the river",
        bathroom: "En-suite with deep soaking spa bath & walk-in shower",
        image: "/images/apt_mekong_serenity_deluxe_king.jpg",
        imageAlt: "APT Mekong Serenity King Twin-Balcony Suite overlooking river",
        description: "Generous Lotus Deck suite near the Harmony Lounge and Horizon Pool, upgraded with oversized terrace seating and spa bath.",
        features: ["King-size bed", "Indoor & outdoor twin balconies", "Spa tub", "Butler service"]
      },
      {
        id: "deluxe-twin-balcony",
        name: "Deluxe Twin Balcony Suite (Cat A–E)",
        deck: "Lily & Orchid Decks",
        size: "28 m² (300 sq ft)",
        balconyType: "Panoramic sunroom window + private outdoor balcony",
        bedOrientation: "Convertible King or twin bedding overlooking water",
        bathroom: "Contemporary walk-in rain shower with botanical toiletries",
        image: "/images/apt_mekong_serenity_deluxe_twin.jpg",
        imageAlt: "APT Mekong Serenity Deluxe Twin Balcony Suite",
        description: "Light-filled signature suite spanning Lily and Orchid decks with convertible bedding, writing desk, and twin balcony doors.",
        features: ["Twin Balcony configuration", "Sofa & reading chair", "Individual climate control", "Butler service"]
      }
    ],
    decks: [
      {
        name: "Sun Deck",
        description: "Open-air observation deck with shaded daybeds and 360-degree Mekong panoramas.",
        features: ["Observation Loungers", "Twilight Sunset Deck", "Open-Air Tai Chi Area"]
      },
      {
        name: "Lotus Deck",
        description: "Premier deck hosting Angkor and Bayon suites, outdoor swimming pool, Horizon Pool Bar & Grill, fitness room, and Serenity Spa.",
        features: ["Angkor & Bayon Suites", "Swimming Pool & Horizon Pool Bar", "Serenity Spa & Gym"]
      },
      {
        name: "Orchid Deck",
        description: "Midship reception atrium with spiral staircase and central elevator, Harmony Lounge & Bar, and Indochine Private Dining.",
        features: ["Harmony Lounge & Bar", "Indochine Private Dining", "Central Lift Access"]
      },
      {
        name: "Lily Deck",
        description: "Deluxe Twin Balcony Suites and the main Lemongrass Restaurant serving regional and Western cuisine.",
        features: ["Lemongrass Restaurant", "Deluxe Twin Balcony Suites", "Reception Stair & Lift"]
      }
    ],
    dining: {
      title: "Lemongrass Restaurant & Indochine Private Dining",
      description: "Dine on Mekong river delicacies crafted from fresh market produce in Lemongrass Restaurant, savor intimate tasting menus at Indochine, or grill poolside at Horizon Pool Bar.",
      image: "/images/apt_mekong_serenity_dining.jpg",
    },
    gallery: [
      "/images/apt_mekong_serenity_exterior.jpg",
      "/images/apt_mekong_serenity_foyer_elevator.jpg",
      "/images/apt_mekong_serenity_dining.jpg",
      "/images/apt_mekong_serenity_sundeck.jpg",
      "/images/apt_mekong_serenity_lounge.jpg",
      "/images/apt_mekong_serenity_angkor_suite.jpg",
      "/images/apt_mekong_serenity_deluxe_king.jpg",
      "/images/apt_mekong_serenity_deluxe_twin.jpg",
      "/images/apt_mekong_serenity_culture.jpg",
      "/images/apt_mekong_serenity_breakfast.jpg"
    ],
  },

  "viking-tonle": {
    slug: "viking-tonle",
    name: "Viking Tonle",
    operator: "Viking River Cruises",
    operatorNote: "Sister ship to Viking Saigon (launched 2025/2026) — adults-only (18+) purpose-built Mekong vessel with midship elevator and infinity pool.",
    tagline: "Scandinavian serenity sails deeper into the heart of Vietnam and Cambodia.",
    heroImage: "/images/viking_tonle_exterior.jpg",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 1899, route: "Ho Chi Minh City ↔ Phnom Penh" },
      fourNight: { from: 2499, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 4299, route: "Ho Chi Minh City ↔ Siem Reap (15D Magnificent Mekong Pkg from $6,999)" },
      basis: "Per person, twin-share (cruise segment equivalent; Viking markets 15-day Hanoi–Saigon 'Magnificent Mekong' land-and-cruise packages from US$6,999 pp)",
      inclusions: "Outside staterooms with veranda or French balcony, all meals, beer & wine at lunch/dinner, daily shore excursions, Wi-Fi, port taxes.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "79m",
      cabins: "40",
      guests: "80",
      crew: "58",
    },
    overview: {
      title: "Purpose-Built Sister to Viking Saigon",
      description: "Inaugurated in 2025 as an identical sister ship to Viking Saigon, Viking Tonle doubles Viking's intimate 80-guest capacity along the Lower Mekong. Designed with clean Nordic blond-wood geometry, a midship passenger elevator connecting all three guest decks, and heated bathroom floors.",
    },
    design: {
      title: "Midship Elevator & Three-Deck Atrium",
      description: "Across Main, Middle, and Upper decks, guests enjoy panoramic floor-to-ceiling glass in The Restaurant, a shaded Infinity Pool beside the Sky Bar, quiet library lounges, and a dedicated Nordic Spa.",
      image: "/images/viking_tonle_skybar.jpg",
    },
    suites: {
      title: "40 Outside Staterooms — Explorer Suites to French Balconies",
      description: "Every room offers river views, Viking Explorer Beds with luxury linens, 24-hour room service, heated bathroom floors, and tranquil understated Scandinavian styling.",
      image: "/images/viking_tonle_explorer_suite.jpg",
      amenities: ["Midship elevator linking all 3 passenger decks", "Heated bathroom floors & anti-fog mirrors", "Infinity Pool & open-air Sky Bar", "Adults-only 18+ serene environment"],
    },
    cabins: [
      {
        id: "explorer-suite",
        name: "Explorer Suite (Upper Deck)",
        deck: "Upper Deck",
        size: "68 m² (732 sq ft)",
        balconyType: "Private wraparound veranda balcony + separate living area",
        bedOrientation: "King bed facing sweeping panoramic glass sliders",
        bathroom: "Spa-grade marble bath with heated floor & complimentary laundry",
        image: "/images/viking_tonle_explorer_suite.jpg",
        imageAlt: "Viking Tonle Explorer Suite with king bed and wraparound glass balcony",
        description: "Flagship Upper Deck two-room suite with complimentary laundry, priority shore excursion embarkation, and wide private veranda.",
        features: ["Two-room suite layout", "Wraparound veranda", "Heated bathroom floor", "Priority onboarding"]
      },
      {
        id: "veranda-stateroom",
        name: "Veranda Stateroom (Category A)",
        deck: "Upper & Middle Decks",
        size: "24–27 m² (260–290 sq ft)",
        balconyType: "Private step-out veranda balcony",
        bedOrientation: "Hotel-style queen bed or twins facing river glass",
        bathroom: "Walk-in shower, Freyja toiletries & heated tile floor",
        image: "/images/viking_tonle_veranda_stateroom.jpg",
        imageAlt: "Viking Tonle Veranda Stateroom overlooking Mekong riverbanks",
        description: "Floor-to-ceiling sliding glass opens directly onto a furnished private veranda for effortless dawn coffee overlooking Cambodia.",
        features: ["Step-out veranda", "Elevator access nearby", "Heated bathroom floor", "Mini-bar & 42-inch TV"]
      },
      {
        id: "french-balcony",
        name: "French Balcony Stateroom (Cat B/C)",
        deck: "Main & Middle Decks",
        size: "24 m² (258 sq ft)",
        balconyType: "Floor-to-ceiling French balcony sliding door",
        bedOrientation: "Queen/twin bed adjacent to sliding panoramic window",
        bathroom: "Glass walk-in shower with heated floor",
        image: "/images/viking_tonle_french_balcony.jpg",
        imageAlt: "Viking Tonle French Balcony Stateroom with wooden desk and river window",
        description: "Bright Nordic sanctuary featuring an opening French balcony, desk console, generous closet storage, and silent climate control.",
        features: ["Floor-to-ceiling sliding glass", "220V universal sockets", "Daily housekeeping", "No inside cabins"]
      }
    ],
    decks: [
      {
        name: "Pool & Sky Bar Deck",
        description: "Shaded Infinity Pool overlooking the stern wake, Sky Bar sofas, and breezy al-fresco relaxation.",
        features: ["Infinity Plunge Pool", "Sky Bar & Covered Lounge", "Sun Deck Seating"]
      },
      {
        name: "Upper & Middle Decks",
        description: "Explorer Suites, Veranda and French Balcony cabins, panoramic Lounge, and Nordic Spa & Fitness Center connected by elevator.",
        features: ["Explorer Suites & Verandas", "Midship Passenger Elevator", "Viking Lounge & Library"]
      },
      {
        name: "Main Deck",
        description: "French Balcony staterooms alongside The Restaurant and main Guest Services Atrium.",
        features: ["The Restaurant", "Main Deck French Balconies", "Guest Services"]
      }
    ],
    dining: {
      title: "The Restaurant & Open-Air Sky Bar",
      description: "Savor regionally sourced Vietnamese noodles, Khmer amok curries, and timeless European classics inside The Restaurant, accompanied by house wines, beers, and soft drinks at every meal.",
      image: "/images/viking_tonle_restaurant.jpg",
    },
    gallery: [
      "/images/viking_tonle_exterior.jpg",
      "/images/viking_tonle_explorer_suite.jpg",
      "/images/viking_tonle_veranda_stateroom.jpg",
      "/images/viking_tonle_french_balcony.jpg",
      "/images/viking_tonle_restaurant.jpg",
      "/images/viking_tonle_lounge.jpg",
      "/images/viking_tonle_skybar.jpg",
      "/images/viking_tonle_pool.jpg",
      "/images/viking_tonle_spa.jpg",
      "/images/viking_tonle_library.jpg"
    ],
  },

  "ama-maya": {
    slug: "ama-maya",
    name: "AmaMaya",
    operator: "AmaWaterways",
    operatorNote: "AmaWaterways' newest Mekong vessel debuting January 2027 (twin sister capacity to AmaDara) — 60 twin-balcony suites across Indochine decks.",
    tagline: "Inspired by Southeast Asian artistry — twin balconies in every stateroom from January 2027.",
    heroImage: "/images/ama_maya_exterior.jpg",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 1490, route: "Ho Chi Minh City ↔ Phnom Penh" },
      fourNight: { from: 1790, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 2029, route: "Ho Chi Minh City (My Tho) ↔ Kampong Cham (Charms & Riches of the Mekong)" },
      basis: "Per person, twin-share (verified partner promotion from $2,029; official 2027 rack fare from $3,400 pp; port charges ~$280 pp extra)",
      inclusions: "All meals in Main Restaurant & The Chef's Table, unlimited house wine/beer/local spirits, daily shore excursions, Wellness Host classes & Wi-Fi.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "135m",
      cabins: "60",
      guests: "120",
      crew: "54",
    },
    overview: {
      title: "Brand-New 2027 Indochine Sanctuary",
      description: "Debuting January 2027 alongside sister ship AmaDara on AmaWaterways' Charms and Riches of the Mekong routes, AmaMaya welcomes 120 guests across 60 generously proportioned twin-balcony staterooms and suites crafted with regional hardwoods and contemporary Indochine motifs.",
    },
    design: {
      title: "Three Decks & Two Gourmet Dining Venues",
      description: "Spanning Tonle Main Deck, Saigon Upper Deck, and Sadec Sun Deck (stair access only), AmaMaya adds a refreshed Saigon Lounge, sun-deck swimming pool, Sadec Spa with three massage suites, fitness studio, and dedicated Chef's Table tasting venue.",
      image: "/images/ama_maya_lounge.jpg",
    },
    suites: {
      title: "60 Twin-Balcony Staterooms & Suites (Up to 502 sq ft)",
      description: "Every accommodation features both an indoor French balcony and private outside step-out veranda, rich wooden furnishings, and marble-trimmed baths.",
      image: "/images/ama_maya_luxury_suite.jpg",
      amenities: ["Signature French & step-out Twin Balconies", "Specialty The Chef's Table included", "Sadec Sun Deck pool & Wellness Host", "3 Sadec Spa treatment rooms"],
    },
    cabins: [
      {
        id: "luxury-suite",
        name: "Luxury Suite (Cat LS — Sadec Deck)",
        deck: "Sadec Sun Deck",
        size: "46.6 m² (502 sq ft)",
        balconyType: "Twin Balcony (French balcony + private step-out veranda)",
        bedOrientation: "King bed with expansive lounge parlor overlooking river",
        bathroom: "Marble-trimmed master bath with soaking tub & walk-in shower",
        image: "/images/ama_maya_luxury_suite.jpg",
        imageAlt: "AmaMaya Luxury Suite (502 sq ft) with twin balconies",
        description: "Corner owner-grade sanctuary on the Sadec Sun Deck with separate lounge seating, oversized balconies, and marble soaking tub.",
        features: ["Largest suites on board", "Soaking bathtub & shower", "Unlimited local spirits & wine", "Twin balconies"]
      },
      {
        id: "suite-cat-s",
        name: "Suite (Category S — Sadec Deck)",
        deck: "Sadec Sun Deck",
        size: "34 m² (366 sq ft)",
        balconyType: "Private Twin Balconies",
        bedOrientation: "Queen/king bed facing river glass",
        bathroom: "Spacious glass-enclosed rain shower & twin vanity",
        image: "/images/ama_maya_suite.jpg",
        imageAlt: "AmaMaya Category S Suite (366 sq ft)",
        description: "Top-deck suite combining a roomy indoor sitting corner with dual French and step-out balcony doors.",
        features: ["366 sq ft footprint", "Dedicated seating salon", "Individual air conditioning", "Mini-fridge & safe"]
      },
      {
        id: "veranda-stateroom",
        name: "Veranda Stateroom (Categories A, B & C)",
        deck: "Tonle, Saigon & Sadec Decks",
        size: "23.3 m² (251 sq ft)",
        balconyType: "French balcony + step-out outside balcony",
        bedOrientation: "Convertible queen or twin bedding overlooking water",
        bathroom: "En-suite walk-in shower with botanical toiletries",
        image: "/images/ama_maya_veranda_stateroom.jpg",
        imageAlt: "AmaMaya 251 sq ft Twin-Balcony Veranda Stateroom",
        description: "Standard riverview staterooms across all three decks boasting genuine step-out balconies plus French doors at an industry-leading 251 sq ft.",
        features: ["251 sq ft even in entry category", "Twin balconies in all rooms", "Marble-trimmed bathroom", "Sip & Sail daily cocktails"]
      }
    ],
    decks: [
      {
        name: "Sadec Sun Deck",
        description: "Top deck with Luxury & Category S Suites, Sun Deck Pool, Fitness Room, and Sadec Spa.",
        features: ["Swimming Pool & Loungers", "Sadec Spa (3 Rooms)", "Luxury Suites"]
      },
      {
        name: "Saigon Upper Deck",
        description: "Features Category A & B Veranda Staterooms plus the panoramic Saigon Lounge & The Chef's Table.",
        features: ["Saigon Lounge & Bar", "The Chef's Table", "Category A & B Staterooms"]
      },
      {
        name: "Tonle Main Deck",
        description: "Houses the Main Restaurant alongside Category C Veranda Staterooms.",
        features: ["The Mekong Main Restaurant", "Category C Twin-Balcony Rooms"]
      }
    ],
    dining: {
      title: "Main Restaurant & The Chef's Table",
      description: "AmaWaterways pairs Vietnamese pho, Cha Ca fish, and Khmer dishes alongside Western fine dining inside the Main Restaurant and an intimate complimentary multi-course tasting evening at The Chef's Table.",
      image: "/images/ama_maya_restaurant.jpg",
    },
    gallery: [
      "/images/ama_maya_exterior.jpg",
      "/images/ama_maya_luxury_suite.jpg",
      "/images/ama_maya_suite.jpg",
      "/images/ama_maya_veranda_stateroom.jpg",
      "/images/ama_maya_restaurant.jpg",
      "/images/ama_maya_lounge.jpg"
    ],
  },

  "avalon-siem-reap": {
    slug: "avalon-siem-reap",
    name: "Avalon Siem Reap",
    operator: "Avalon Waterways",
    operatorNote: "Twin sister ship to Avalon Saigon — 18 all-suite Open-Air Balcony vessel (36 guests max), Pandaw-built to sail end-to-end without motorcoach delays when water permits.",
    tagline: "All-suite open-air riverbeds, built shallow to sail further toward Angkor.",
    heroImage: "/images/avalon_siem_reap_exterior.jpg",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 1750, route: "Ho Chi Minh City ↔ Phnom Penh" },
      fourNight: { from: 2350, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 3889, route: "Ho Chi Minh City ↔ Siem Reap" },
      basis: "Per person, twin-share Panorama Suite",
      inclusions: "All meals onboard, complimentary regional beer, wine & spirits with meals, guided excursions, port charges & Wi-Fi.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "59.4m",
      cabins: "18",
      guests: "36",
      crew: "24",
    },
    overview: {
      title: "36-Guest Sister to Avalon Saigon",
      description: "Custom-crafted to navigate shallow Mekong tributaries directly between Ho Chi Minh City and Cambodia, the 36-passenger Avalon Siem Reap shares identical boutique Open-Air Balcony suite engineering with Avalon Saigon across two intimate suite decks.",
    },
    design: {
      title: "Wide-Angle Windows & Colonial Teak Craft",
      description: "With 24 crew serving a maximum of 36 guests, public areas feel like a private club—combining an air-conditioned Panorama Lounge, breezy Observation Lounge with shaded daybeds, intimate dining salon, fitness room, and spa.",
      image: "/images/avalon_siem_reap_sundeck.jpg",
    },
    suites: {
      title: "18 Panorama Suites (245 sq ft Open-Air Balcony)",
      description: "Every guest sleeps facing wide river scenery rather than an interior wall, thanks to signature 14-foot wall-to-wall windows that slide open 9 feet.",
      image: "/images/avalon_siem_reap_panorama_suite.jpg",
      amenities: ["River-facing Comfort Collection Beds", "9-foot retractable Open-Air Balcony", "Boutique 36-guest intimacy", "24/7 complimentary espresso & tea"],
    },
    cabins: [
      {
        id: "panorama-suite-upper",
        name: "Upper Deck Panorama Suite (Tonle Deck)",
        deck: "Tonle Upper Deck",
        size: "22.8 m² (245 sq ft)",
        balconyType: "Wall-to-wall retractable Open-Air Balcony",
        bedOrientation: "Bed directly facing sliding panoramic glass",
        bathroom: "Marble-countered shower bath with L'Occitane bath products",
        image: "/images/avalon_siem_reap_panorama_suite.jpg",
        imageAlt: "Avalon Siem Reap Upper Deck Panorama Suite with red love-seat & river windows",
        description: "Elevated Tonle Deck suites featuring Avalon's open-air screen windows, seated window lounge, and signature memory-foam mattress toppers.",
        features: ["245 sq ft open concept", "14ft panoramic slider", "Individual climate control", "Flat-screen TV"]
      },
      {
        id: "panorama-suite-main",
        name: "Main Deck Panorama Suite (Mekong Deck)",
        deck: "Mekong Main Deck",
        size: "22.8 m² (245 sq ft)",
        balconyType: "Wall-to-wall Open-Air Balcony",
        bedOrientation: "Bed directly facing sliding river glass",
        bathroom: "Spacious shower bathroom with hairdryer & plush robes",
        image: "/images/avalon_saigon_stateroom_bed.jpg",
        imageAlt: "Avalon Siem Reap Main Deck Panorama Suite",
        description: "Same 245 sq ft layout on the main Mekong Deck—steps from the Panorama Dining Room for effortless single-level dining.",
        features: ["Identical 245 sq ft footprint", "Same-level restaurant access", "Ample wardrobe storage", "Free Wi-Fi"]
      }
    ],
    decks: [
      {
        name: "Observation Deck",
        description: "Open-air bow and stern lounge deck with cushioned wicker seating, shade umbrellas, and sunset skyline views.",
        features: ["Open-Air Sky Lounge", "Shaded Bar Service", "360° River Views"]
      },
      {
        name: "Tonle Upper Deck",
        description: "Upper Panorama Suites, glass-lined Panorama Lounge & Bar, library corner, and onboard spa treatment suite.",
        features: ["Panorama Lounge & Bar", "Upper Deck Suites", "Spa & Fitness Room"]
      },
      {
        name: "Mekong Main Deck",
        description: "Hosts the intimate Panorama Dining Room and Main Deck Panorama Suites without stair climbs to meals.",
        features: ["Panorama Dining Room", "Main Deck Suites", "Reception Lobby"]
      }
    ],
    dining: {
      title: "Avalon Dining Room & Panorama Bar",
      description: "Chef-prepared four-course à la carte dinners pair vibrant Vietnamese street-food flavors with Western staples in a single seating dining salon alongside local wines and beers.",
      image: "/images/avalon_siem_reap_dining.jpg",
    },
    gallery: [
      "/images/avalon_siem_reap_exterior.jpg",
      "/images/avalon_siem_reap_panorama_suite.jpg",
      "/images/avalon_siem_reap_dining.jpg",
      "/images/avalon_siem_reap_lounge.jpg",
      "/images/avalon_siem_reap_sundeck.jpg",
      "/images/avalon_siem_reap_observation.jpg",
      "/images/avalon_siem_reap_spa.jpg"
    ],
  },

  "la-marguerite": {
    slug: "la-marguerite",
    name: "RV La Marguerite",
    operator: "Mekong River Cruises / European Charter",
    operatorNote: "Classic 46-cabin French-colonial vessel popular with European small-ship charters (Riviera/Plantours), featuring Sun Deck pool and 41 m² Terrace Suites.",
    tagline: "Timeless French-colonial grace — teak galleries, sunlit pool, and 46 private havens.",
    heroImage: "/images/la_marguerite_exterior.jpg",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 1150, route: "Ho Chi Minh City ↔ Phnom Penh" },
      fourNight: { from: 1420, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 1904, route: "Ho Chi Minh City ↔ Siem Reap" },
      basis: "Per person, twin-share Main Deck Superior Cabin (early-bird seasonal promotions from $1,904; rack from $2,800 pp)",
      inclusions: "Full board in Panoramic Restaurant, onboard guided excursions, entrance fees, morning tai chi & cultural performances.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "71m",
      cabins: "46",
      guests: "92",
      crew: "38",
    },
    overview: {
      title: "French-Colonial Steel-Hulled Pioneer",
      description: "Named after French novelist Marguerite Duras, the 71-meter RV La Marguerite blends Indochinese dark-teak craftsmanship with international stability across four passenger decks. Hosting 92 guests in 46 outside cabins, she delivers exceptional value for 7-night Vietnam–Cambodia sailings.",
    },
    design: {
      title: "Sun Deck Swimming Pool & Saigon Lounge",
      description: "Warm herringbone hardwood walls, Art Deco brass sconces, a full-beam Panoramic Restaurant, breezy Saigon Lounge, tranquil spa suites, and an open-air swimming pool atop the Sun Deck.",
      image: "/images/la_marguerite_pool.jpg",
    },
    suites: {
      title: "46 Outside Cabins & 41 m² Sun Deck Terrace Suites",
      description: "Accommodations scale from cozy 20 m² picture-window cabins on the Main Deck to private French balconies on Upper/Panorama decks and spa-tub Terrace Suites atop the vessel.",
      image: "/images/la_marguerite_suite.jpg",
      amenities: ["Outdoor swimming pool on Sun Deck", "Full spa, massage & gym facilities", "Saigon Lounge library & cultural shows", "En-suite showers & whirlpool tubs in Terrace Suites"],
    },
    cabins: [
      {
        id: "terrace-suite",
        name: "Terrace / Indochina Suite (Sun Deck)",
        deck: "Sun Deck",
        size: "41 m² (441 sq ft)",
        balconyType: "Expansive private open-air balcony terrace",
        bedOrientation: "King bed overlooking private veranda terrace",
        bathroom: "Large marble bath with whirlpool jacuzzi & separate shower",
        image: "/images/la_marguerite_suite.jpg",
        imageAlt: "RV La Marguerite teak Terrace Suite with king bed",
        description: "Top-deck corner residences with private terrace loungers, generous sofa salon, and whirlpool bathtub.",
        features: ["Whirlpool tub & shower", "Private outdoor terrace", "King bed & lounge", "Mini-bar & bathrobes"]
      },
      {
        id: "deluxe-balcony",
        name: "Deluxe French Balcony Cabin (Upper & Panorama)",
        deck: "Upper & Panorama Decks",
        size: "21 m² (226 sq ft)",
        balconyType: "Sliding French balcony glass door",
        bedOrientation: "Twin or queen bed facing private French balcony",
        bathroom: "Tiled en-suite bathroom with glass shower & hairdryer",
        image: "/images/la_marguerite_deluxe_cabin.jpg",
        imageAlt: "RV La Marguerite Deluxe herringbone teak cabin",
        description: "Traditional dark herringbone teak interiors with tall French doors opening onto river breezes.",
        features: ["French balcony doors", "Individual AC & TV", "Writing vanity & safe", "Tea/coffee station"]
      }
    ],
    decks: [
      {
        name: "Sun Deck",
        description: "Houses two Terrace Suites alongside the outdoor swimming pool, shaded pool bar, gym, and spa massage rooms.",
        features: ["Swimming Pool & Loungers", "Sun Deck Bar", "Spa & Fitness Room"]
      },
      {
        name: "Panorama Deck",
        description: "Home to the Saigon Lounge & Bar, library, boutique shop, Junior Suites, and Deluxe balcony staterooms.",
        features: ["Saigon Lounge & Bar", "Library & Boutique", "Deluxe Balcony Cabins"]
      },
      {
        name: "Upper Deck",
        description: "Features Deluxe French Balcony staterooms with quiet midship corridors.",
        features: ["Deluxe Balcony Staterooms", "Promenade Walkway"]
      },
      {
        name: "Main Deck",
        description: "Main Reception Lobby, Panoramic Dining Restaurant, and Superior river-window staterooms.",
        features: ["Panoramic Dining Restaurant", "Main Deck Picture-Window Cabins"]
      }
    ],
    dining: {
      title: "Panoramic Restaurant & Saigon Lounge",
      description: "Open-seating dining room accommodating all guests together for themed Asian buffets, regional Khmer specialities, and classic continental dinners.",
      image: "/images/la_marguerite_dining.jpg",
    },
    gallery: [
      "/images/la_marguerite_exterior.jpg",
      "/images/la_marguerite_pool.jpg",
      "/images/la_marguerite_sundeck.jpg",
      "/images/la_marguerite_dining.jpg",
      "/images/la_marguerite_spa.jpg",
      "/images/la_marguerite_deluxe_cabin.jpg",
      "/images/la_marguerite_suite.jpg"
    ],
  },

  "mekong-prestige": {
    slug: "mekong-prestige",
    name: "RV Mekong Prestige II",
    operator: "Mekong River Cruises / Riviera Travel Charter",
    operatorNote: "Refined 32-cabin French-balcony sister cruiser operating classic 7-night Vietnam–Cambodia routes (frequently chartered by Riviera Travel & European operators).",
    tagline: "Sixty-four guests max, French balconies in every room, and panoramic sun-deck calm.",
    heroImage: "/images/mekong_prestige_exterior.jpg",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 2085, route: "Ho Chi Minh City ↔ Phnom Penh" },
      fourNight: { from: 2309, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 4182, route: "Ho Chi Minh City ↔ Siem Reap" },
      basis: "Per person, twin-share Main Deck Stateroom",
      inclusions: "Full board in Upper Deck restaurant, guided excursions & entrance fees, coffee/tea, onboard cultural briefings.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "68m",
      cabins: "32",
      guests: "64",
      crew: "30",
    },
    overview: {
      title: "French-Balcony Boutique Comfort",
      description: "Launched in late 2013 with 32 spacious outside suites for just 64 passengers, RV Mekong Prestige II balances refined Indochinese dark-teak charm with bright sunlit living areas, a tranquil top-deck whirlpool/plunge pool, and dedicated wellness facilities.",
    },
    design: {
      title: "Spacious Lounges & Sun Deck Plunge Pool",
      description: "All three decks emphasize uncrowded public space—featuring a single-seating panoramic Upper Deck restaurant, wraparound teak Salon Lounge, gym, spa massage suites, and an open shaded terrace bar.",
      image: "/images/mekong_prestige_sundeck_pool.jpg",
    },
    suites: {
      title: "Terrace Suites, Junior Suites & French-Balcony Staterooms",
      description: "All 32 staterooms measure 20 to 28 m² and feature opening French balconies or private terraces, twin or double bedding, sitting corners, and tiled en-suite showers.",
      image: "/images/mekong_prestige_terrace_suite.jpg",
      amenities: ["French balconies in all 32 cabins", "Whirlpool plunge pool & sun terrace", "30 crew serving max 64 guests", "Single-seating Upper Deck restaurant"],
    },
    cabins: [
      {
        id: "terrace-suite",
        name: "Terrace Suite (Upper Deck)",
        deck: "Upper Deck",
        size: "28 m² (301 sq ft)",
        balconyType: "Private furnished outside terrace + French balcony",
        bedOrientation: "Queen/king bed facing private sun terrace",
        bathroom: "En-suite bathroom with whirlpool bath & walk-in shower",
        image: "/images/mekong_prestige_terrace_suite.jpg",
        imageAlt: "RV Mekong Prestige II Terrace Suite with panoramic terrace doors",
        description: "Two forward-facing Upper Deck flagship suites enjoying generous private outdoor balconies and upgraded marble bathrooms.",
        features: ["28 m² floor plan", "Private outdoor terrace", "Sofa seating & writing desk", "Satellite TV & mini-bar"]
      },
      {
        id: "junior-suite",
        name: "Junior Suite (Main Deck)",
        deck: "Main Deck",
        size: "24–25 m² (260 sq ft)",
        balconyType: "Private French balcony slider",
        bedOrientation: "King bed facing river panorama",
        bathroom: "Private bath with upgraded shower/tub amenities",
        image: "/images/mekong_prestige_junior_suite.jpg",
        imageAlt: "RV Mekong Prestige II Junior Suite",
        description: "Two oversized suites on Main Deck offering extra sitting space and wide river views right at waterline.",
        features: ["25 m² generous space", "French balcony", "Individual air-conditioning", "Daily turndown"]
      },
      {
        id: "stateroom-cabin",
        name: "Stateroom Cabin (Main & Upper Deck)",
        deck: "Main & Upper Decks",
        size: "20–22 m² (215–237 sq ft)",
        balconyType: "Floor-to-ceiling sliding French balcony",
        bedOrientation: "Twin or queen beds overlooking river",
        bathroom: "En-suite walk-in shower & hairdryer",
        image: "/images/mekong_prestige_main_twin.jpg",
        imageAlt: "RV Mekong Prestige II Twin Stateroom with French balcony",
        description: "Clean, sunlit outside staterooms with twin/queen configuration, armchair seating, and writing console.",
        features: ["French balcony in every room", "Writing desk & wardrobe", "Safety box & hairdryer", "Low density 64-guest ship"]
      }
    ],
    decks: [
      {
        name: "Sun Deck",
        description: "Shaded loungers, open-air whirlpool plunge pool, and al-fresco terrace bar plus compact fitness studio and spa.",
        features: ["Whirlpool Plunge Pool", "Open Terrace Bar", "Fitness Room & Spa"]
      },
      {
        name: "Upper Deck",
        description: "Home to the two Terrace Suites, Upper Staterooms, Panoramic Lounge, and main single-seating dining restaurant.",
        features: ["Panoramic Salon & Lounge", "Upper Deck Restaurant", "Terrace Suites & Cabins"]
      },
      {
        name: "Main Deck",
        description: "Features Reception Desk, Junior Suites, and 14 Main Deck Staterooms.",
        features: ["Reception Lobby", "Junior Suites", "Main Deck Cabins"]
      }
    ],
    dining: {
      title: "Panoramic Restaurant & Terrace Bar",
      description: "Elevated on the Upper Deck with panoramic windows on both sides, serving freshly prepared Asian fusion dinners alongside European breakfast and lunch menus.",
      image: "/images/mekong_prestige_salon.jpg",
    },
    gallery: [
      "/images/mekong_prestige_exterior.jpg",
      "/images/mekong_prestige_sundeck_pool.jpg",
      "/images/mekong_prestige_salon.jpg",
      "/images/mekong_prestige_terrace_bar.jpg",
      "/images/mekong_prestige_terrace_suite.jpg",
      "/images/mekong_prestige_junior_suite.jpg",
      "/images/mekong_prestige_upper_double.jpg",
      "/images/mekong_prestige_main_twin.jpg",
      "/images/mekong_prestige_upper_suite.jpg"
    ],
  },

  "toum-tiou-i": {
    slug: "toum-tiou-i",
    name: "RV Toum Tiou I",
    operator: "CF Mekong / CroisiEurope",
    operatorNote: "Sibling to RV Toum Tiou II — ultra-intimate 10-cabin pioneer built with a 1.7m shallow draft to sail all the way to Siem Reap port.",
    tagline: "Ten cabins, shallow draft, and uninterrupted navigation across Lake Tonle Sap.",
    heroImage: "/images/toum_tiou_i_exterior.jpg",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 1250, route: "Phnom Penh ↔ Koh Kong / Delta" },
      fourNight: { from: 1590, route: "Phnom Penh ↔ Siem Reap" },
      sevenNight: { from: 2299, route: "Ho Chi Minh City ↔ Siem Reap" },
      basis: "Per person, twin-share (Promotional rates from $2,299; standard 7N rack $3,065 pp)",
      inclusions: "Full-board Asian & French-inspired dining, guided village excursions, entrance fees & onboard cultural briefings.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "38m",
      cabins: "10",
      guests: "20",
      crew: "14",
    },
    overview: {
      title: "Pioneer Expedition for 20 Guests",
      description: "Launched in 2002 as Cambodia's first international-standard overnight river ship, RV Toum Tiou I carries just 20 travelers across 10 outside cabins. Its shallow 1.7m draft navigates narrow canals and crosses Tonle Sap lake during high/shoulder months where large 90-passenger vessels cannot.",
    },
    design: {
      title: "No Crowds, Direct Dockings & Teak Patios",
      description: "Intimate proportions eliminate elevators, spas, and big-ship formality in favor of an open shaded sun deck, panoramic bar lounge, and warm river-level hospitality from 14 devoted crew.",
      image: "/images/toum_tiou_i_sundeck.jpg",
    },
    suites: {
      title: "10 Outside Staterooms Opening to River Air",
      description: "All 10 cabins sit on Main and Upper decks with big sliding windows, teak trim, individual climate control, and private showers.",
      image: "/images/toum_tiou_i_upper_cabin.jpg",
      amenities: ["Max 20 guests (10 cabins total)", "Shallow 1.7m draft crosses Tonle Sap", "Open-air Roof Patio & Bar", "No elevators (two compact decks)"],
    },
    cabins: [
      {
        id: "upper-deck-cabin",
        name: "Upper Deck Outside Cabin",
        deck: "Upper Deck",
        size: "11 m² (118 sq ft)",
        balconyType: "Large panoramic picture window",
        bedOrientation: "Double or twin bedding with wood paneling",
        bathroom: "En-suite shower & toilet",
        image: "/images/toum_tiou_i_upper_cabin.jpg",
        imageAlt: "RV Toum Tiou I Upper Deck Cabin",
        description: "Elevated staterooms with sweeping daylight views and quiet access directly out toward the bar lounge.",
        features: ["Panoramic opening window", "Air-conditioning", "Teak cabinetry", "Daily housekeeping"]
      },
      {
        id: "main-deck-cabin",
        name: "Main Deck Outside Cabin",
        deck: "Main Deck",
        size: "10 m² (108 sq ft)",
        balconyType: "River-view window opening to side promenade",
        bedOrientation: "Double bed or twin bunks",
        bathroom: "Private hot shower bathroom",
        image: "/images/toum_tiou_i_main_cabin.jpg",
        imageAlt: "RV Toum Tiou I Main Deck Cabin",
        description: "Traditional colonial wood cabin sitting just above waterline steps from the main dining salon.",
        features: ["Close to dining room", "Private en-suite bath", "Safety deposit box", "Shore-access level"]
      }
    ],
    decks: [
      {
        name: "Roof Sun Deck",
        description: "Canopy-shaded teak observation deck with cushioned loungers and cocktail tables.",
        features: ["Shaded Observation Patio", "Sun Loungers", "360° Horizon Views"]
      },
      {
        name: "Upper Deck",
        description: "Houses the Bar Lounge and Upper Deck Outside Cabins.",
        features: ["Panorama Bar Lounge", "Upper Deck Cabins"]
      },
      {
        name: "Main Deck",
        description: "Indoor air-conditioned Restaurant Salon and Main Deck cabins.",
        features: ["Dining Salon", "Main Deck Cabins", "Gangway Access"]
      }
    ],
    dining: {
      title: "Intimate Dining Salon & Bar",
      description: "Family-style Cambodian and Vietnamese menus cooked fresh from local morning markets alongside French café breakfasts.",
      image: "/images/toum_tiou_i_dining.jpg",
    },
    gallery: [
      "/images/toum_tiou_i_exterior.jpg",
      "/images/toum_tiou_i_sundeck.jpg",
      "/images/toum_tiou_i_dining.jpg",
      "/images/toum_tiou_i_lounge.jpg",
      "/images/toum_tiou_i_upper_cabin.jpg",
      "/images/toum_tiou_i_main_cabin.jpg"
    ],
  },

  "mekong-eyes-explorer": {
    slug: "mekong-eyes-explorer",
    name: "Mekong Eyes Explorer",
    operator: "Mekong Eyes",
    operatorNote: "Newest Indochine wood cruiser from Mekong Eyes — bridging short 2–3D Mekong Delta cruises and cross-border Vietnam–Cambodia routes (16 cabins).",
    tagline: "Hardwood Indochine craftsmanship scaled for hidden Mekong Delta arteries.",
    heroImage: "/images/mekong_eyes_explorer_exterior.jpg",
    corridor: "lower-mekong",
    pricing: {
      threeNight: { from: 950, route: "Saigon ↔ Can Tho / Chau Doc (3N Delta & Border)" },
      fourNight: { from: 1380, route: "Can Tho ↔ Phnom Penh" },
      sevenNight: { from: 2290, route: "Ho Chi Minh City ↔ Phnom Penh / Siem Reap" },
      basis: "Per person, twin-share (2D/1N Mekong Delta voyages also operate from US$485 pp)",
      inclusions: "All meals onboard, bilingual local guide, sampan & cycling excursions, floating market boat trip, mineral water.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "55m",
      cabins: "16",
      guests: "32",
      crew: "16",
    },
    overview: {
      title: "Flexible Delta & Cross-Border Wooden Ship",
      description: "Launched in 2016/2017 by Mekong Eyes, the 55-meter Mekong Eyes Explorer blends polished tropical hardwood, wide teak sundecks, and shallow-water flexibility across 16 staterooms—sailing both vibrant Mekong Delta 2–3 day circuits and longer border voyages.",
    },
    design: {
      title: "Sail-Canopy Dining & Upper Veranda Lounges",
      description: "Designed for breezy open-air living: an upper sail-shaded observation bar, panoramic indoor dining room, wooden lounge salon, and four upper-deck suites featuring private balconies.",
      image: "/images/mekong_eyes_explorer_sundeck.jpg",
    },
    suites: {
      title: "12 Superior Picture-Window Cabins & 4 Balcony Suites",
      description: "Clean wooden cabins dressed in crisp white cotton and brass lamps, pairing cool AC comfort with sliding windows or upper balcony views.",
      image: "/images/mekong_eyes_explorer_balcony.jpg",
      amenities: ["4 Upper Deck Balcony Suites with daybeds", "12 Superior river-window cabins", "Twin open-air canopy decks", "16 crew serving max 32 guests"],
    },
    cabins: [
      {
        id: "upper-balcony-suite",
        name: "Upper Deck Private Balcony Suite",
        deck: "Upper Deck",
        size: "22 m² (237 sq ft)",
        balconyType: "Private furnished balcony with daybed",
        bedOrientation: "Double bed facing floor-to-ceiling balcony doors",
        bathroom: "En-suite walk-in shower & toiletries",
        image: "/images/mekong_eyes_explorer_balcony.jpg",
        imageAlt: "Mekong Eyes Explorer Upper Deck private balcony overlooking sunset river",
        description: "Four sought-after Upper Deck suites offering private outside café seating and uninterrupted sunset vistas.",
        features: ["Private step-out balcony", "Panoramic daybed", "Individual AC", "En-suite hot shower"]
      },
      {
        id: "superior-cabin",
        name: "Superior Riverview Cabin",
        deck: "Main Deck",
        size: "17 m² (183 sq ft)",
        balconyType: "Large panoramic picture windows",
        bedOrientation: "Double or twin bedding facing river windows",
        bathroom: "Private en-suite shower room",
        image: "/images/mekong_eyes_explorer_cabin.jpg",
        imageAlt: "Mekong Eyes Explorer Superior Double Cabin",
        description: "Twelve Main Deck hardwood cabins featuring crisp linen, brass bedside sconces, and big picture windows.",
        features: ["Large panoramic window", "Timber paneling", "Climate control", "Daily housekeeping"]
      }
    ],
    decks: [
      {
        name: "Top Sun & Canopy Deck",
        description: "White sail-canopy shade over teak bar stools, loungers, and open-air twilight cocktails.",
        features: ["Canopy Sun Deck", "Open-Air Bar", "Sunset Daybeds"]
      },
      {
        name: "Upper Deck",
        description: "Four Private Balcony Suites, breezy indoor Salon Lounge, and Upper Dining Terrace.",
        features: ["Private Balcony Suites", "Hardwood Lounge Salon", "Al-Fresco Terrace"]
      },
      {
        name: "Main Deck",
        description: "Main Restaurant Hall and 12 Superior Picture-Window Cabins.",
        features: ["Panoramic Restaurant", "Superior Cabins"]
      }
    ],
    dining: {
      title: "Panoramic Hardwood Dining Hall",
      description: "Southern Vietnamese clay-pot delicacies, crispy Elephant Ear fish, fresh Delta tropical fruits, and Western breakfast favorites served with wide window views.",
      image: "/images/mekong_eyes_explorer_dining.jpg",
    },
    gallery: [
      "/images/mekong_eyes_explorer_exterior.jpg",
      "/images/mekong_eyes_explorer_sunrise.jpg",
      "/images/mekong_eyes_explorer_sundeck.jpg",
      "/images/mekong_eyes_explorer_dining.jpg",
      "/images/mekong_eyes_explorer_lounge.jpg",
      "/images/mekong_eyes_explorer_balcony.jpg",
      "/images/mekong_eyes_explorer_cabin.jpg"
    ],
  },

  "mekong-dawn": {
    slug: "mekong-dawn",
    name: "Mekong Dawn",
    operator: "Mekong Dawn / Neang Neakii Cruises",
    operatorNote: "Intimate 8-cabin traditional Cambodian hardwood cruiser operating off-the-beaten-path Tonle Sap & Phnom Penh–Siem Reap overnight voyages.",
    tagline: "Eight Khmer hardwood cabins drifting quietly between Phnom Penh and Angkor.",
    heroImage: "/images/mekong_dawn_exterior.jpg",
    corridor: "lower-mekong",
    pricingLabels: ["1 Night (2D/1N)", "2 Nights (3D/2N)", "3 Nights (4D/3N)"],
    pricing: {
      threeNight: { from: 450, route: "Phnom Penh Local Loop / Oudong (2D/1N)" },
      fourNight: { from: 694, route: "Phnom Penh ↔ Kampong Chhnang / Siem Reap (3D/2N)" },
      sevenNight: { from: 842, route: "Phnom Penh ↔ Siem Reap (4D/3N Classic Cambodia)" },
      basis: "Per person, twin-share Main Deck Superior Cabin",
      inclusions: "Full board Cambodian gastronomy, private boat excursions to silver & pottery villages, cycling, local guides & national park entry.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "36m",
      cabins: "8",
      guests: "16",
      crew: "10",
    },
    overview: {
      title: "Boutique Cambodian Timber Riverboat",
      description: "Hand-built in Cambodia in 2014 from local hardwoods (also chartered regionally as Neang Neakii), Mekong Dawn hosts no more than 16 guests across 8 cabins—offering serene 2- to 4-day Cambodian cultural immersion along the Tonle Sap and Upper Cambodian Mekong.",
    },
    design: {
      title: "Shaded Teak Lounge & Open Upper Terrace",
      description: "Warm timber decking, daybeds overlooking floating hamlets, an intimate air-conditioned restaurant salon, and direct boat-level boarding into Cambodian rural islands.",
      image: "/images/mekong_dawn_sundeck.jpg",
    },
    suites: {
      title: "8 Handcrafted Hardwood Staterooms",
      description: "Six 13.5 m² Main Deck Superior cabins plus two Upper Deck Deluxe cabins opening onto elevated viewing decks.",
      image: "/images/mekong_dawn_upper_cabin.jpg",
      amenities: ["Strict 16-guest max capacity", "Cambodian-built local timber hull", "All outside openable windows", "Silent night moorings away from city noise"],
    },
    cabins: [
      {
        id: "upper-deluxe",
        name: "Upper Deck Deluxe Cabin",
        deck: "Upper Deck",
        size: "14.5 m² (156 sq ft)",
        balconyType: "Openable panoramic windows & shared upper teak promenade",
        bedOrientation: "Double bed looking onto open teak deck",
        bathroom: "En-suite walk-in hot shower & basin",
        image: "/images/mekong_dawn_upper_cabin.jpg",
        imageAlt: "Mekong Dawn Upper Deck Double Cabin",
        description: "Two quiet Upper Deck cabins steps from sun loungers and outdoor cocktail seating.",
        features: ["Upper Deck vantage", "Double bed layout", "Air-conditioning", "Openable river windows"]
      },
      {
        id: "main-superior",
        name: "Main Deck Superior Cabin",
        deck: "Main Deck",
        size: "13.5 m² (145 sq ft)",
        balconyType: "Twin openable wood-shuttered windows",
        bedOrientation: "Twin single beds or double setup",
        bathroom: "En-suite modern hot shower bathroom",
        image: "/images/mekong_dawn_main_cabin.jpg",
        imageAlt: "Mekong Dawn Main Deck Twin Cabin",
        description: "Six cozy timber cabins along the Main Deck with natural river ventilation, AC, and direct access to dining.",
        features: ["Twin or double bedding", "Natural wood interior", "Above-waterline cabins", "Direct salon access"]
      }
    ],
    decks: [
      {
        name: "Upper Deck",
        description: "Open-air bow and stern sun loungers, two Deluxe Cabins, and sheltered bar lounge.",
        features: ["Sun Loungers", "Bar Lounge", "2 Upper Cabins"]
      },
      {
        name: "Main Deck",
        description: "Indoor Khmer dining room alongside six Main Deck Superior Cabins and embarkation deck.",
        features: ["Cambodian Dining Hall", "6 Main Cabins", "Quiet Night Mooring"]
      }
    ],
    dining: {
      title: "Khmer River Kitchen",
      description: "Traditional Khmer family feasts featuring fresh Mekong river fish, green mango salads, lemongrass platters, and rice paper spring rolls.",
      image: "/images/mekong_dawn_dining.jpg",
    },
    gallery: [
      "/images/mekong_dawn_exterior.jpg",
      "/images/mekong_dawn_sundeck.jpg",
      "/images/mekong_dawn_lounge.jpg",
      "/images/mekong_dawn_dining.jpg",
      "/images/mekong_dawn_upper_cabin.jpg",
      "/images/mekong_dawn_main_cabin.jpg"
    ],
  },

  "mekong-saga": {
    slug: "mekong-saga",
    name: "Mekong Saga",
    operator: "Indochina Sails",
    operatorNote: "New 24-suite Indochine boutique river resort vessel from Indochina Sails sailing Vietnam's Mekong Delta (Cai Be ↔ Can Tho) with rooftop infinity pool.",
    tagline: "Viet-Champa heritage artistry with an onboard infinity pool and mini-golf in the Delta.",
    heroImage: "/images/mekong_saga_exterior.jpg",
    corridor: "mekong-delta",
    pricingLabels: ["1 Night (2D/1N)", "2 Nights (3D/2N)", "Private Charter"],
    pricing: {
      threeNight: { from: 239, route: "Cai Be ↔ Can Tho (2 Days / 1 Night)" },
      fourNight: { from: 540, route: "Saigon – Cai Be – Can Tho – Vinh Long (3 Days / 2 Nights)" },
      sevenNight: { from: 0, route: "Full-Vessel Private Delta Charter" },
      basis: "Per person, twin-share Mekong Suite (introductory seasonal packages from $239–$301 pp)",
      inclusions: "Gourmet Mekong Delta & international meals, infinity pool, rooftop mini-golf, floating market excursions & shuttle transfers optional.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "60m",
      cabins: "24",
      guests: "48",
      crew: "24",
    },
    overview: {
      title: "Resort-Style Boutique Luxury in the Delta",
      description: "Bringing three decades of Indochina Sails maritime craft to Southern Vietnam, the 60-meter Mekong Saga introduces rare resort-grade indulgence to 1- and 2-night Delta voyages: an elevated infinity swimming pool, rooftop putting green, Horizon Bar, and 24 Indochine-painted suites.",
    },
    design: {
      title: "Viet-Champa Motifs & Horizon Bar",
      description: "Bold emerald-lacquer wainscoting, warm brass wall lanterns, lotus artwork inside Horizon Bar & Lounge, and an open 360-degree top leisure deck designed specifically for Mekong Delta sunrises.",
      image: "/images/mekong_saga_horizon_bar.jpg",
    },
    suites: {
      title: "24 Suites: Mekong, Indochine Grand & 40 m² Royal Suites",
      description: "Expansive suites ranging from 24 m² picture-window rooms to 28 m² balcony Grand Suites and 40 m² Saga Royal Suites crowned with standalone soaking tubs facing the river.",
      image: "/images/mekong_saga_royal_suite.jpg",
      amenities: ["Onboard infinity swimming pool", "Rooftop mini-golf & sundeck lounge", "Standalone brass bathtub in Royal Suites", "Private balconies on Grand & Royal Suites"],
    },
    cabins: [
      {
        id: "saga-royal-suite",
        name: "Saga Royal Suite (Top Accommodation)",
        deck: "Upper Deck",
        size: "40 m² (430 sq ft)",
        balconyType: "Private furnished balcony terrace",
        bedOrientation: "Hand-painted mural headboard & king bed facing river",
        bathroom: "Emerald mosaic vanity & standalone brass clawfoot tub overlooking river",
        image: "/images/mekong_saga_royal_suite.jpg",
        imageAlt: "Mekong Saga Royal Suite with king bed and river view",
        description: "Two lavish flagship residences offering private living lounges, custom Viet-Champa murals, and freestanding river-view bathtubs.",
        features: ["Standalone river-view bathtub", "Private terrace balcony", "Butler welcome & amenities", "40 m² floor plan"]
      },
      {
        id: "indochine-grand-suite",
        name: "Indochine Grand Suite",
        deck: "Upper Deck",
        size: "28 m² (301 sq ft)",
        balconyType: "Private step-out balcony",
        bedOrientation: "Double or twin configuration overlooking veranda",
        bathroom: "Mosaic-tiled shower bathroom with brass fittings",
        image: "/images/mekong_saga_grand_suite.jpg",
        imageAlt: "Mekong Saga Indochine Grand Suite with balcony",
        description: "Eight Upper Deck suites pairing rich dark hardwood parquetry with private outdoor seating.",
        features: ["Private step-out balcony", "Custom lacquer furnishings", "Air conditioning", "Writing vanity"]
      },
      {
        id: "mekong-suite",
        name: "Mekong Suite (Main Deck)",
        deck: "Main Deck",
        size: "24 m² (258 sq ft)",
        balconyType: "Large panoramic picture-view window",
        bedOrientation: "Twin or king bed overlooking passing delta palms",
        bathroom: "Emerald-tiled walk-in shower suite",
        image: "/images/mekong_saga_mekong_suite_twin.jpg",
        imageAlt: "Mekong Saga Twin Suite with panoramic windows",
        description: "Fourteen Main Deck suites offering unusually large 24 m² footprints for an overnight Delta vessel.",
        features: ["Generous 24 m² size", "Large river picture window", "Double or twin bed setup", "In-room safe & minibar"]
      }
    ],
    decks: [
      {
        name: "Sun & Infinity Pool Deck",
        description: "Elevated plunge/infinity pool, putting green mini-golf, shaded loungers, and open Horizon viewing.",
        features: ["Infinity Pool", "Mini-Golf Green", "Sunrise Sundeck"]
      },
      {
        name: "Upper Deck",
        description: "Houses Horizon Bar & Lounge, Saga Royal Suites, and Indochine Grand Balcony Suites.",
        features: ["Horizon Bar & Lounge", "Royal & Grand Suites"]
      },
      {
        name: "Main Deck",
        description: "Main Restaurant, Grand Foyer atrium, and fourteen 24 m² Mekong Suites.",
        features: ["Indochine Dining Hall", "Reception Foyer", "14 Mekong Suites"]
      }
    ],
    dining: {
      title: "Mekong Saga Restaurant & Horizon Bar",
      description: "Dine beneath warm red lacquer arches and glowing lanterns on refined Mekong Delta delicacies paired with cocktails from the Horizon Bar.",
      image: "/images/mekong_saga_dining.jpg",
    },
    gallery: [
      "/images/mekong_saga_exterior.jpg",
      "/images/mekong_saga_sunset.jpg",
      "/images/mekong_saga_horizon_bar.jpg",
      "/images/mekong_saga_dining.jpg",
      "/images/mekong_saga_foyer.jpg",
      "/images/mekong_saga_royal_suite.jpg",
      "/images/mekong_saga_grand_suite.jpg",
      "/images/mekong_saga_mekong_suite_twin.jpg",
      "/images/mekong_saga_bath_tub.jpg"
    ],
  },

  "mekong-eyes-classic": {
    slug: "mekong-eyes-classic",
    name: "Mekong Eyes Classic",
    operator: "Mekong Eyes",
    operatorNote: "Iconic 14-cabin converted Mekong rice barge offering the river's most accessible overnight Cai Be – Can Tho floating market journeys.",
    tagline: "Traditional converted rice barge, wide upper timber deck, and dawn delta stillness.",
    heroImage: "/images/mekong_eyes_classic_exterior.jpg",
    corridor: "mekong-delta",
    pricingLabels: ["1 Night (2D/1N)", "2 Nights (3D/2N)", "Delta Charter"],
    pricing: {
      threeNight: { from: 244, route: "Cai Be ↔ Can Tho (2 Days / 1 Night)" },
      fourNight: { from: 450, route: "Saigon – Cai Be – Can Tho – Ben Tre (3 Days / 2 Nights)" },
      sevenNight: { from: 0, route: "14-Cabin Private Delta Charter" },
      basis: "Per person, twin-share (2D/1N cruise program; rack from $344)",
      inclusions: "Full board meals aboard, guided cycling & orchard walks, morning Cai Rang floating market sampan trip.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "39m",
      cabins: "14",
      guests: "28",
      crew: "14",
    },
    overview: {
      title: "Authentic Rice Barge Architecture",
      description: "Measuring 39 meters with an 8.5-meter beam, Mekong Eyes Classic transforms a historic Southern Vietnamese wooden rice barge into a comfortable 14-cabin floating inn sailing quiet tributaries between Cai Be, Mang Thit brick kilns, and Can Tho's Cai Rang floating market.",
    },
    design: {
      title: "Dual Open Lounge & Starlit Sundeck",
      description: "Wide polished wood galleries host shaded open-air cocktail loungers at dusk, an open-sided bar lounge, and a warm wooden restaurant overlooking passing sampans.",
      image: "/images/mekong_eyes_classic_sundeck.jpg",
    },
    suites: {
      title: "14 Double & Twin Deluxe Hardwood Cabins",
      description: "Warm varnished timber cabins on Main and Upper decks with big windows, cool air-conditioning, and private showers.",
      image: "/images/mekong_eyes_classic_double_cabin.jpg",
      amenities: ["Converted classic rice barge", "Large open-air sundeck with loungers", "Cai Rang market sampan excursion included", "Air-conditioned cabins with private bath"],
    },
    cabins: [
      {
        id: "deluxe-double",
        name: "Deluxe Double Cabin",
        deck: "Main & Upper Deck",
        size: "16 m² (172 sq ft)",
        balconyType: "Large wood-trimmed river windows",
        bedOrientation: "Queen bed facing delta panorama",
        bathroom: "En-suite walk-in hot shower",
        image: "/images/mekong_eyes_classic_double_cabin.jpg",
        imageAlt: "Mekong Eyes Classic Deluxe Double Cabin",
        description: "Cozy tropical hardwood cabin dressed in white linen with natural breeze windows and silent overnight anchoring.",
        features: ["Queen bed", "Air-conditioning", "Large river window", "Private bathroom"]
      },
      {
        id: "deluxe-twin",
        name: "Deluxe Twin Cabin",
        deck: "Main & Upper Deck",
        size: "16 m² (172 sq ft)",
        balconyType: "Twin wide wood windows",
        bedOrientation: "Two single beds overlooking shoreline",
        bathroom: "En-suite hot shower & basin",
        image: "/images/mekong_eyes_classic_twin_cabin.jpg",
        imageAlt: "Mekong Eyes Classic Deluxe Twin Cabin",
        description: "Identical comfortable 16 m² cabin configured with twin single beds ideal for friends or family companions.",
        features: ["Twin single beds", "Wood cabinetry", "Climate control", "Daily housekeeping"]
      }
    ],
    decks: [
      {
        name: "Top Sundeck",
        description: "Expansive top sun terrace with reclining loungers and canopy shade.",
        features: ["Reclining Sun Loungers", "Sunset View Terrace", "Morning Breezes"]
      },
      {
        name: "Upper & Main Decks",
        description: "Sheltered hardwood Lounge Bar, open-sided Restaurant, and 14 air-conditioned outside cabins.",
        features: ["Open Restaurant", "Lounge Bar", "14 Rice-Barge Cabins"]
      }
    ],
    dining: {
      title: "Mekong River Kitchen & Candlelit Deck",
      description: "Traditional Vietnamese family dishes cooked fresh aboard from orchard and floating-market produce.",
      image: "/images/mekong_eyes_classic_dining.jpg",
    },
    gallery: [
      "/images/mekong_eyes_classic_exterior.jpg",
      "/images/mekong_eyes_classic_sundeck.jpg",
      "/images/mekong_eyes_classic_lounge.jpg",
      "/images/mekong_eyes_classic_dining.jpg",
      "/images/mekong_eyes_classic_double_cabin.jpg",
      "/images/mekong_eyes_classic_twin_cabin.jpg"
    ],
  },

  "bassac": {
    slug: "bassac",
    name: "Bassac Fleet (Bassac I, II & III)",
    operator: "TransMékong",
    operatorNote: "Venerable Mekong Delta timber cruise pioneers since 2005 — operating converted Phung Hiep rice barges (6 to 12 cabins) along Mang Thit and Cai Be.",
    tagline: "Traditional Phung Hiep rice barges crafted from Sao hardwood for unhurried Delta discovery.",
    heroImage: "/images/bassac_exterior.jpg",
    corridor: "mekong-delta",
    pricingLabels: ["1 Night (2D/1N)", "2 Nights (3D/2N)", "Private Charter"],
    pricing: {
      threeNight: { from: 283, route: "Cai Be ↔ Can Tho (2 Days / 1 Night)" },
      fourNight: { from: 520, route: "Vinh Long – Cai Be – Can Tho (3 Days / 2 Nights)" },
      sevenNight: { from: 0, route: "Exclusive Whole-Barge Charter (6 or 12 Cabins)" },
      basis: "Per person, twin-share (2D/1N Bassac cruise; rack from $373)",
      inclusions: "All meals onboard, guided island bicycle or walking tours, morning Cai Rang floating market sampan excursion & tea/coffee.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "32m",
      cabins: "12",
      guests: "24",
      crew: "14",
    },
    overview: {
      title: "Pioneer TransMékong Hardwood Barges",
      description: "Constructed in local Mekong shipyards following Phung Hiep rice barge blueprints, the TransMékong Bassac fleet (6-cabin Bassac I plus 12-cabin Bassac II & III) specializes in immersive 1- and 2-night overnight circuits through coconut waterways, brick kilns, and rural islands.",
    },
    design: {
      title: "Arched Timber Canopy & Sunset Sunbed Deck",
      description: "Distinguished by deep cobalt cushions across a curved open-air stern upper deck, warm timber hallways, and an open bar lounge.",
      image: "/images/bassac_sundeck.jpg",
    },
    suites: {
      title: "12 Air-Conditioned Wood Cabins (Main & Upper Deck)",
      description: "Honest, cozy ~14–15 m² Sao-wood rooms with shuttered windows, en-suite showers, and silent river anchoring away from town traffic.",
      image: "/images/bassac_double_cabin.jpg",
      amenities: ["Constructed from local Sao tropical timber", "Open-air bow & upper lounge decks", "Private cycling & local rowboat excursions", "Choice of 6-cabin or 12-cabin vessels"],
    },
    cabins: [
      {
        id: "bassac-double",
        name: "Double Riverview Cabin",
        deck: "Main & Upper Deck",
        size: "15 m² (161 sq ft)",
        balconyType: "Louvered tropical timber windows",
        bedOrientation: "Double bed tucked beside wood-framed windows",
        bathroom: "En-suite shower & modern basin",
        image: "/images/bassac_double_cabin.jpg",
        imageAlt: "Bassac Double Timber Cabin with soft lighting",
        description: "Intimate wood-paneled stateroom combining minimalist colonial warmth with quiet air-conditioning.",
        features: ["Sao hardwood construction", "Openable wooden shutters", "Air conditioning", "En-suite bathroom"]
      },
      {
        id: "bassac-twin",
        name: "Twin Riverview Cabin",
        deck: "Main & Upper Deck",
        size: "15 m² (161 sq ft)",
        balconyType: "Openable side promenade window",
        bedOrientation: "Twin single beds with center nightstand",
        bathroom: "En-suite hot shower room",
        image: "/images/bassac_twin_cabin.jpg",
        imageAlt: "Bassac Twin Cabin inside wooden hull",
        description: "Cozy twin-bedded stateroom favored by friends and family groups exploring Cai Be and Can Tho.",
        features: ["Two single beds", "Warm brass sconces", "Under-bed luggage storage", "Climate control"]
      }
    ],
    decks: [
      {
        name: "Upper Sun & Lounge Deck",
        description: "Canopy-shaded cobalt sunbeds facing the sunset plus Bar Lounge and Main Salon.",
        features: ["Cobalt Sun Loungers", "Bar Lounge", "Dining Terrace"]
      },
      {
        name: "Main Deck",
        description: "Stateroom corridors leading cleanly forward to excursion embarkation decks.",
        features: ["Main Deck Cabins", "Hardwood Promenades", "Gangway"]
      }
    ],
    dining: {
      title: "Mekong Dining Salon",
      description: "Three-course Delta menus starring caramel clay-pot pork, elephant-ear fish, and crisp morning market fruit.",
      image: "/images/bassac_lounge.jpg",
    },
    gallery: [
      "/images/bassac_exterior.jpg",
      "/images/bassac_sundeck.jpg",
      "/images/bassac_observation.jpg",
      "/images/bassac_lounge.jpg",
      "/images/bassac_double_cabin.jpg",
      "/images/bassac_twin_cabin.jpg"
    ],
  },

  "le-cochinchine": {
    slug: "le-cochinchine",
    name: "Le Cochinchine",
    operator: "Le Cochinchine Cruises",
    operatorNote: "Heritage French-Indochinese wooden riverboat hosting classic 2- and 3-day Mekong Delta itineraries across Cai Be, Sa Dec, and Can Tho.",
    tagline: "Old-world Indochine teak floating hotel exploring the side-streams of Cochinchina.",
    heroImage: "/images/le_cochinchine_exterior.jpg",
    corridor: "mekong-delta",
    pricingLabels: ["1 Night (2D/1N)", "2 Nights (3D/2N)", "Private Charter"],
    pricing: {
      threeNight: { from: 412, route: "Cai Be ↔ Can Tho (2 Days / 1 Night)" },
      fourNight: { from: 892, route: "My Tho – Cai Be – Sa Dec – Can Tho (3 Days / 2 Nights)" },
      sevenNight: { from: 0, route: "12-Cabin Private Barge Charter" },
      basis: "Per person, twin-share (2D/1N $412–$479 pp; 3D/2N $892 pp)",
      inclusions: "All meals aboard, Cai Rang floating market sampan ride, village cycling, foot massage & English/French speaking guides.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "33m",
      cabins: "12",
      guests: "24",
      crew: "12",
    },
    overview: {
      title: "Charming French-Colonial Wooden Riverboat",
      description: "Crafted in oak and traditional Vietnamese hardwoods at 33 meters overall, Le Cochinchine carries 24 passengers across 8 to 12 cozy cabins. Renowned among French and European travelers for slow canal navigation, open-air dining decks, and authentic orchard excursions.",
    },
    design: {
      title: "Twin Hardwood Decks & Panoramic Lounge",
      description: "Dark lacquered balustrades surround a sheltered open-air upper dining deck and cushioned sun terrace overlooking river ferries and coconut palms.",
      image: "/images/le_cochinchine_sundeck.jpg",
    },
    suites: {
      title: "12 Hardwood Cabins & Interconnecting Family Units",
      description: "Cozy ~12 m² air-conditioned staterooms with double/twin setups, shuttered wood windows, fans, and private en-suite bathrooms.",
      image: "/images/le_cochinchine_double_cabin.jpg",
      amenities: ["8 to 12 cozy oak/hardwood cabins", "Open-air panoramic dining salon", "Family interconnecting cabin options", "French & English guided itineraries"],
    },
    cabins: [
      {
        id: "deluxe-double-family",
        name: "Deluxe Double Cabin",
        deck: "Main & Upper Deck",
        size: "12 m² (129 sq ft)",
        balconyType: "Louvered wooden windows opening to river air",
        bedOrientation: "Double bed facing wood-trimmed windows",
        bathroom: "En-suite hot shower & organic toiletries",
        image: "/images/le_cochinchine_double_cabin.jpg",
        imageAlt: "Le Cochinchine Deluxe Double Hardwood Cabin",
        description: "Intimate timber cabin with ceiling fan, quiet AC, bathrobes, and classic Vietnamese silk runners.",
        features: ["King/double bedding", "Air conditioning & fan", "Bathrobes & slippers", "In-room safety box"]
      },
      {
        id: "deluxe-twin",
        name: "Deluxe Twin Cabin",
        deck: "Main Deck",
        size: "12 m² (129 sq ft)",
        balconyType: "Wood shuttered river windows",
        bedOrientation: "Two single beds beneath reading lamps",
        bathroom: "Private hot shower room",
        image: "/images/le_cochinchine_twin_cabin.jpg",
        imageAlt: "Le Cochinchine Deluxe Twin Cabin",
        description: "Practical twin layout with overhead AC, louvered shutters, and easy access to excursion sampans.",
        features: ["Two twin beds", "Shuttered ventilation", "En-suite bathroom", "Botanical amenities"]
      }
    ],
    decks: [
      {
        name: "Upper Sun & Lounge Deck",
        description: "Open-air timber railing terrace with lounge armchairs, cocktail bar service, and twilight river breeze.",
        features: ["Open-Air Sundeck", "Armchair Veranda", "Sunset Cocktails"]
      },
      {
        name: "Main Deck",
        description: "Covered teak restaurant hall alongside Main Deck cabins and small boat embarkation platform.",
        features: ["Covered Restaurant", "12 Hardwood Cabins", "Sampan Embarkation"]
      }
    ],
    dining: {
      title: "Open-Air Teak Restaurant",
      description: "Five-course Vietnamese Delta meals and cooking demonstrations served outdoors under open wooden eaves.",
      image: "/images/le_cochinchine_dining.jpg",
    },
    gallery: [
      "/images/le_cochinchine_exterior.jpg",
      "/images/le_cochinchine_sundeck.jpg",
      "/images/le_cochinchine_dining.jpg",
      "/images/le_cochinchine_boarding.jpg",
      "/images/le_cochinchine_double_cabin.jpg",
      "/images/le_cochinchine_twin_cabin.jpg"
    ],
  },

  "song-xanh-sampan": {
    slug: "song-xanh-sampan",
    name: "Song Xanh Sampans",
    operator: "Victoria Hotels & Resorts (TMG)",
    operatorNote: "Flagship private charter fleet of 1-, 2-, and 3-cabin luxury bamboo & teak sampans operated by Victoria Can Tho Resort.",
    tagline: "Your own handcrafted bamboo and teak sampan slipping into arroyos no ship can enter.",
    heroImage: "/images/song_xanh_exterior.jpg",
    corridor: "mekong-delta",
    pricingLabels: ["1 Night Charter (2D/1N)", "2 Nights Charter (3D/2N)", "3+ Night Extended Delta"],
    pricing: {
      threeNight: { from: 493, route: "Cai Be – Sa Dec – Can Tho (2 Days / 1 Night)" },
      fourNight: { from: 850, route: "Cai Be – Sa Dec – Long Xuyen – Can Tho (3 Days / 2 Nights)" },
      sevenNight: { from: 0, route: "Custom 4–5 Day Rach Gia / Phu Quoc Connection" },
      basis: "Per person based on private charter twin-share (1–3 bedroom sampans available)",
      inclusions: "Exclusive private sampan, captain, chef & guide crew, gourmet meals aboard (incl. candlelight villa dinner at Le Longanier), cycling & rowboat fees.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "18m",
      cabins: "1–3",
      guests: "2–6",
      crew: "4",
    },
    overview: {
      title: "Bespoke Private Charter Heritage Sampans",
      description: "Operated by Victoria Hotels (TMG) and styled after historic Mekong mandarin trading sampans, the Song Xanh fleet spans one-, two-, and three-cabin private boats tailored strictly for one couple, family, or friend group at a time—including candlelit private mansion dinners at Le Longanier.",
    },
    design: {
      title: "Hand-Woven Bamboo Canopy & Breezy Stern Deck",
      description: "Arched natural bamboo roofing frames open rattan living rooms right at water level, opening aft onto sunlit teak loungers and open dining views.",
      image: "/images/song_xanh_lounge.jpg",
    },
    suites: {
      title: "Private Bamboo Bedrooms & Convertible River Salons",
      description: "Quiet air-conditioned bamboo sleeping chambers with king or twin beds, mosquito gauze nets, crisp linens, and warm slate-and-teak private showers.",
      image: "/images/song_xanh_master_bedroom.jpg",
      amenities: ["100% private charter (never shared with strangers)", "Dedicated 4-person onboard crew + guide", "Passes under low rural delta bridges", "Candlelit dinner at colonial Le Longanier villa"],
    },
    cabins: [
      {
        id: "master-sampan-suite",
        name: "Private Master Bedroom Suite",
        deck: "Main Level",
        size: "15 m² (161 sq ft)",
        balconyType: "Open-air bow/stern lounge terrace",
        bedOrientation: "Double king bed draped beneath arched bamboo ceiling",
        bathroom: "Modern slate & bamboo walk-in rain shower",
        image: "/images/song_xanh_master_bedroom.jpg",
        imageAlt: "Song Xanh Sampan private arched bamboo master bedroom",
        description: "Signature romantic chamber wrapped in woven bamboo, air conditioning, cotton drapery, and private shower bath.",
        features: ["Woven bamboo architecture", "King bed & mosquito net", "Private en-suite bath", "Direct bow lounge access"]
      },
      {
        id: "convertible-twin-salon",
        name: "Twin Guest Cabin / Convertible Lounge",
        deck: "Main Level",
        size: "15 m² (161 sq ft)",
        balconyType: "Panoramic open sides onto rear teak sundeck",
        bedOrientation: "Twin single beds or daytime rattan salon",
        bathroom: "Shared or secondary private shower",
        image: "/images/song_xanh_twin_bedroom.jpg",
        imageAlt: "Song Xanh Sampan Bamboo Twin Room",
        description: "Versatile second sleeping space aboard 2- and 3-cabin sampans—perfect for families traveling with children.",
        features: ["Twin or lounge conversion", "Full breeze ventilation + AC", "Handcrafted rattan seats", "Tailored meal times"]
      }
    ],
    decks: [
      {
        name: "Main Sampan Deck & Bow Lounge",
        description: "Single-level seamless living linking the shaded open-air Rattan Living Room, bedroom cabins, kitchen, and rear sundeck.",
        features: ["Open-Side Living Salon", "Aft Sunbed Deck", "Galley Kitchen"]
      }
    ],
    dining: {
      title: "Onboard Private Chef & Le Longanier Villa Dinner",
      description: "Meals are cooked privately to your timing, complemented by a signature candlelit feast inside Victoria's 1930s colonial Le Longanier orchard mansion.",
      image: "/images/song_xanh_dining.jpg",
    },
    gallery: [
      "/images/song_xanh_exterior.jpg",
      "/images/song_xanh_lounge.jpg",
      "/images/song_xanh_dining.jpg",
      "/images/song_xanh_master_bedroom.jpg",
      "/images/song_xanh_twin_bedroom.jpg",
      "/images/song_xanh_bathroom.jpg"
    ],
  },

  "dragon-eyes": {
    slug: "dragon-eyes",
    name: "Dragon Eyes (I & II)",
    operator: "Mekong Eyes",
    operatorNote: "Matched pair of 2-cabin shallow-hull luxury canal boats ideal for families or couples wanting boutique Mekong Delta privacy.",
    tagline: "Two cabins, shallow draft, and private canal passages to Cai Rang at first light.",
    heroImage: "/images/dragon_eyes_exterior.jpg",
    corridor: "mekong-delta",
    pricingLabels: ["1 Night (2D/1N)", "2 Nights (3D/2N)", "Private Barge Buyout"],
    pricing: {
      threeNight: { from: 373, route: "Cai Be ↔ Can Tho (2 Days / 1 Night)" },
      fourNight: { from: 690, route: "Saigon – Cai Be – Mang Thit – Can Tho (3 Days / 2 Nights)" },
      sevenNight: { from: 0, route: "Full Boat Exclusive Buyout (Max 4–6 Guests)" },
      basis: "Per person, twin-share (2D/1N seasonal rate from $373; rack $525 pp)",
      inclusions: "All meals onboard, dedicated local guide, morning Cai Rang floating market sampan trip & village visits.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "25m",
      cabins: "2",
      guests: "4",
      crew: "4",
    },
    overview: {
      title: "Shallow-Draft Two-Cabin Delta Sister Vessels",
      description: "Slimmer and more nimble than 14-cabin barges, Dragon Eyes I & II measure 25m by 4.5m to glide quietly down narrow canals around Ben Tre and Mang Thit—housing two bright French-balcony cabins (up to 4–6 guests) with open-air canopy dining.",
    },
    design: {
      title: "100 m² Open Living & Sun Deck",
      description: "Generous outdoor teak decks link an open bar lounge, starlit upper sundeck with turquoise sun loungers, and scenic riverfront breakfast table.",
      image: "/images/dragon_eyes_sundeck.jpg",
    },
    suites: {
      title: "Two Bright 14–16 m² Cabins with French Windows",
      description: "Configured as one Queen room and one Twin room overlooking the water—easily booked per cabin or together as a seamless 2-cabin family charter.",
      image: "/images/dragon_eyes_double_cabin.jpg",
      amenities: ["Max 2 cabins (4–6 guests) per vessel", "Bookable privately or per cabin", "Open-air cocktail deck & dining salon", "En-suite showers & air-conditioning"],
    },
    cabins: [
      {
        id: "double-cabin",
        name: "Dragon Double Cabin",
        deck: "Main Deck",
        size: "16 m² (172 sq ft)",
        balconyType: "Opening French window overlooking water",
        bedOrientation: "Queen bed facing panoramic window",
        bathroom: "Private hot shower bathroom",
        image: "/images/dragon_eyes_double_cabin.jpg",
        imageAlt: "Dragon Eyes Double Riverview Cabin",
        description: "Air-conditioned queen suite accented in turquoise river tones with wide openable side windows.",
        features: ["Queen bed", "Air-conditioning", "Wide window view", "Private shower bath"]
      },
      {
        id: "twin-cabin",
        name: "Dragon Twin Cabin",
        deck: "Main Deck",
        size: "14 m² (151 sq ft)",
        balconyType: "Riverfront sliding window",
        bedOrientation: "Two single beds overlooking delta trees",
        bathroom: "Private hot shower & basin",
        image: "/images/dragon_eyes_twin_cabin.jpg",
        imageAlt: "Dragon Eyes Twin Cabin",
        description: "Cozy twin cabin sharing equal river views and instant access onto the sheltered lounge deck.",
        features: ["Two twin beds", "Turquoise linen accents", "Silent AC", "En-suite bathroom"]
      }
    ],
    decks: [
      {
        name: "Top Sundeck & Bar Lounge",
        description: "Canopy-shaded upper relaxation zone above the wooden restaurant & bar area.",
        features: ["Shaded Canopy Sundeck", "Bar Lounge", "Sunrise Coffee Terrace"]
      },
      {
        name: "Main Deck",
        description: "Houses both cabins alongside open-sided dining overlooking the river current.",
        features: ["2 Staterooms", "Open Dining Room", "Sampan Boarding Deck"]
      }
    ],
    dining: {
      title: "Open-Air Canal Dining",
      description: "Freshly wok-seared river prawns, sour Mekong tamarind soup, and vibrant local tropical fruits served al-fresco on the water.",
      image: "/images/dragon_eyes_dining.jpg",
    },
    gallery: [
      "/images/dragon_eyes_exterior.jpg",
      "/images/dragon_eyes_sundeck.jpg",
      "/images/dragon_eyes_bar_lounge.jpg",
      "/images/dragon_eyes_dining.jpg",
      "/images/dragon_eyes_double_cabin.jpg",
      "/images/dragon_eyes_twin_cabin.jpg"
    ],
  },

  "gecko-eyes": {
    slug: "gecko-eyes",
    name: "Gecko Eyes",
    operator: "Mekong Eyes",
    operatorNote: "Exclusive 1-cabin private houseboat fashioned after An Giang wooden fishing boats — chartered solely for one couple or intimate family.",
    tagline: "A single 40 m² river villa crafted from an An Giang houseboat — wholly yours.",
    heroImage: "/images/gecko_eyes_exterior.jpg",
    corridor: "mekong-delta",
    pricingLabels: ["1 Night Private Charter", "2 Nights Private Charter", "Extended Delta Stay"],
    pricing: {
      threeNight: { from: 675, route: "Cai Be ↔ Can Tho Private Houseboat (2D/1N)" },
      fourNight: { from: 1250, route: "Ben Tre – Cai Be – Can Tho Private Charter (3D/2N)" },
      sevenNight: { from: 0, route: "Custom Honeymoon / Family Private Charter" },
      basis: "Per person based on twin-share 100% exclusive charter (max 2–4 guests)",
      inclusions: "Exclusive boat buyout, dedicated captain, chef & private English/French/German guide, all meals & sunrise Cai Rang boat trip.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "19.8m",
      cabins: "1",
      guests: "4",
      crew: "3",
    },
    overview: {
      title: "One Master Bedroom, Endless Private Horizon",
      description: "Modeled after traditional An Giang wooden houseboats at 19.8 meters long, Gecko Eyes provides approximately 40 m² of private indoor/outdoor guest space dedicated strictly to two guests (or a family of four using the convertible daybeds) with private crew.",
    },
    design: {
      title: "Convertible Honeymoon Veranda & Bow Sun Deck",
      description: "Features an open bow relaxation platform, sheltered crimson-cushioned sofa lounge, private table for two overlooking the water, and warm wooden timber framing throughout.",
      image: "/images/gecko_eyes_veranda.jpg",
    },
    suites: {
      title: "Exclusive Master Hardwood Suite",
      description: "Air-conditioned teak sleeping sanctuary opening onto your private riverside lounge and timber bathroom.",
      image: "/images/gecko_eyes_master_cabin.jpg",
      amenities: ["100% Private Boat Charter", "Dedicated private guide & chef", "Honeymoon floral turndown available", "Accesses narrow Delta canals"],
    },
    cabins: [
      {
        id: "master-suite",
        name: "Exclusive Master Stateroom",
        deck: "Main Deck",
        size: "40 m² (430 sq ft guest area)",
        balconyType: "Bow sundeck + convertible riverside panorama lounge",
        bedOrientation: "Queen bed facing private shuttered river windows",
        bathroom: "Full hardwood en-suite bathroom with hot shower",
        image: "/images/gecko_eyes_master_cabin.jpg",
        imageAlt: "Gecko Eyes exclusive wooden Master Suite",
        description: "Romantic master stateroom anchored peacefully beside palm islands, backed by convertible panorama daybeds for optional children.",
        features: ["100% exclusive charter", "King/queen bedroom", "Private sun veranda", "Custom honeymoon dining"]
      }
    ],
    decks: [
      {
        name: "Bow Sundeck & Canopy",
        description: "Two white reclining loungers sheltered under a detachable canvas canopy right on the prow.",
        features: ["Private Bow Sun Deck", "Convertible Sun Loungers"]
      },
      {
        name: "Main Houseboat Deck",
        description: "Links the open dining deck, convertible panorama lounge, Master Stateroom, and teak bathroom.",
        features: ["Master Suite", "Lounge Daybeds", "Private Dining Table"]
      }
    ],
    dining: {
      title: "Candlelit Table for Two",
      description: "Your dedicated chef prepares private Vietnamese lunches and multi-course romantic dinners served just meters from the water.",
      image: "/images/gecko_eyes_dining.jpg",
    },
    gallery: [
      "/images/gecko_eyes_exterior.jpg",
      "/images/gecko_eyes_sundeck.jpg",
      "/images/gecko_eyes_veranda.jpg",
      "/images/gecko_eyes_lounge.jpg",
      "/images/gecko_eyes_dining.jpg",
      "/images/gecko_eyes_master_cabin.jpg",
      "/images/gecko_eyes_bathroom.jpg"
    ],
  },

  "mango-mekong": {
    slug: "mango-mekong",
    name: "Mango Cruise",
    operator: "Mango Cruises",
    operatorNote: "Off-the-beaten-path Ben Tre heritage specialist operating boutique 2–4 cabin wooden rice barges away from Cai Be crowds.",
    tagline: "Slip past the coconut groves of Ben Tre on an unhurried private boutique barge.",
    heroImage: "/images/mango_cruise_exterior.jpg",
    corridor: "mekong-delta",
    pricingLabels: ["1 Night Charter (2D/1N)", "2 Nights Charter (3D/2N)", "Custom Delta Charter"],
    pricing: {
      threeNight: { from: 1621, route: "Ben Tre – Mo Cay – Can Tho (2 Days / 1 Night Private)" },
      fourNight: { from: 2850, route: "Ben Tre – Tra Vinh – Can Tho (3 Days / 2 Nights Private)" },
      sevenNight: { from: 0, route: "Private Group Expedition Charter" },
      basis: "Verified package tariff (private charter / bespoke small-group pricing varies by guest count 2–8)",
      inclusions: "Exclusive use of vessel & crew, bespoke Ben Tre coconut-factory & brickyard excursions, local sampans, bicycles & full-board gastronomy.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "22m",
      cabins: "4",
      guests: "8",
      crew: "5",
    },
    overview: {
      title: "Ben Tre Off-Radar Canal Specialist",
      description: "Unlike tourist crowds near My Tho, Mango Cruises bases its traditional 22-meter flat-bottomed hardwood craft deep in Ben Tre province—weaving through sleepy Mo Cay coconut canals, artisan brick kilns, and quiet country markets with up to 4 cozy staterooms.",
    },
    design: {
      title: "Shaded Bow Terrace & Lime-Green Sunbeds",
      description: "Low-bridge clearance geometry opens up remote arroyos while an elevated forward terrace provides cushioned lounging under the Mekong sky.",
      image: "/images/mango_cruise_sundeck.jpg",
    },
    suites: {
      title: "Four Timber Cabins for Intimate Charters",
      description: "Hand-finished timber guest chambers featuring air-conditioning, large picture windows overlooking green orchards, and en-suite hot showers.",
      image: "/images/mango_cruise_master_cabin.jpg",
      amenities: ["Operates deep in non-touristy Ben Tre", "2 to 4 air-conditioned cabins", "Freshly baked breakfast on deck", "Bespoke bicycle & tuk-tuk excursions"],
    },
    cabins: [
      {
        id: "master-cabin",
        name: "Mango Master Timber Cabin",
        deck: "Main Deck",
        size: "14.5 m² (156 sq ft)",
        balconyType: "Large orchard-view sliding windows",
        bedOrientation: "Queen bed facing riverside trees",
        bathroom: "Private hot shower & vanity",
        image: "/images/mango_cruise_master_cabin.jpg",
        imageAlt: "Mango Cruise Master Bedroom",
        description: "Warm natural wood paneling and crisp linens tucked peacefully aft for restorative sleep.",
        features: ["Queen bed", "Air-conditioning", "Wide opening windows", "En-suite bath"]
      },
      {
        id: "guest-cabin",
        name: "Mango Guest Twin / Double Cabin",
        deck: "Main Deck",
        size: "13 m² (140 sq ft)",
        balconyType: "Openable canal window",
        bedOrientation: "Queen or twin beds beside river windows",
        bathroom: "Private en-suite shower",
        image: "/images/mango_cruise_guest_cabin.jpg",
        imageAlt: "Mango Cruise Guest Cabin",
        description: "Clean wooden guest cabin ideal for children or travel companions on private multi-cabin journeys.",
        features: ["Flexible bedding", "Air-conditioning", "Daily fresh flowers", "En-suite bathroom"]
      }
    ],
    decks: [
      {
        name: "Forward Observation Terrace",
        description: "Breezy open-air prow with bright yellow-cushioned sun loungers and shaded indoor salon behind.",
        features: ["Bow Sun Loungers", "Panorama Lounge", "Ben Tre Waterway Access"]
      },
      {
        name: "Main Cabin Deck",
        description: "Open-air dining table for breakfast spreads followed by up to four comfortable timber staterooms.",
        features: ["Al-Fresco Breakfast Table", "2–4 Staterooms", "Private Galley"]
      }
    ],
    dining: {
      title: "Homemade Delta Breakfast & Coconut Country Dining",
      description: "Wake up to eggs, fresh dragon fruit, mango platters, and strong Vietnamese iced coffee served outside before hopping ashore to family farms.",
      image: "/images/mango_cruise_dining.jpg",
    },
    gallery: [
      "/images/mango_cruise_exterior.jpg",
      "/images/mango_cruise_sundeck.jpg",
      "/images/mango_cruise_lounge.jpg",
      "/images/mango_cruise_dining.jpg",
      "/images/mango_cruise_master_cabin.jpg",
      "/images/mango_cruise_guest_cabin.jpg"
    ],
  },

  "vat-phou": {
    slug: "vat-phou",
    name: "RV Vat Phou",
    operator: "Asian Oasis",
    operatorNote: "Only overnight heritage cruise ship operating Southern Laos (Pakse ↔ UNESCO Wat Phou Temple ↔ 4,000 Islands Si Phan Don).",
    tagline: "Twelve teak cabins drifting past UNESCO Wat Phou ruins and Southern Laos's 4,000 Islands.",
    heroImage: "/images/vat_phou_exterior.jpg",
    corridor: "upper-mekong",
    pricingLabels: ["2 Nights (3D/2N Circuit)", "3N Pakse + Falls Ext.", "Private Ship Charter"],
    pricing: {
      threeNight: { from: 590, route: "Pakse ↔ Wat Phou ↔ 4,000 Islands (3 Days / 2 Nights)" },
      fourNight: { from: 950, route: "Pakse – Wat Phou – Khone Phapheng – Bolaven (4D/3N)" },
      sevenNight: { from: 0, route: "Private Southern Laos Full-Ship Charter" },
      basis: "Per person, twin-share (2-night / 3-day classic Pakse–4,000 Islands cruise from US$590–$700 pp seasonally; single supplement ~$200+)",
      inclusions: "All meals onboard, multilingual local Laos guide, longtail boat & coach excursions, UNESCO Wat Phou & Khone Falls entry fees.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "34m",
      cabins: "12",
      guests: "24",
      crew: "14",
    },
    overview: {
      title: "The Pioneer of Southern Laos Cruising",
      description: "Operating out of Pakse and Champasak—far south of Luang Prabang—the classic 34-meter teak cruiser RV Vat Phou offers Southeast Asia's signature 3-day/2-night voyage past the pre-Angkorian hilltop ruins of UNESCO Wat Phou, ancient Khmer Oum Muong forest temples, Don Daeng island, and the mighty cascades of Khone Phapheng in Si Phan Don (4,000 Islands).",
    },
    design: {
      title: "Golden Teak Decks & Open-Air Starlight Bar",
      description: "Rebuilt in warm Lao hardwood across two intimate levels (stair access only), featuring covered and sunny upper lounge decks stocked with cane armchairs and cold Beerlao.",
      image: "/images/vat_phou_lounge_deck.jpg",
    },
    suites: {
      title: "12 Renovated Teak Cabins Across Two Decks",
      description: "Ten Lower Deck twin/double cabins plus two sought-after Upper Deck staterooms—each compact (~12 m²) yet charmingly fitted with silent AC, crisp white cotton, Lao silk runners, and private hot showers.",
      image: "/images/vat_phou_upper_cabin.jpg",
      amenities: ["Only overnight boat in 4,000 Islands Southern Laos", "Visits UNESCO Wat Phou & Khone Falls", "Open-air bow lounge deck & bar", "Stair access between 2 decks (no lift/pool)"],
    },
    cabins: [
      {
        id: "upper-deck-cabin",
        name: "Upper Deck Teak Cabin (2 Units)",
        deck: "Upper Deck",
        size: "12 m² (129 sq ft)",
        balconyType: "Openable shutter window beside Upper Lounge",
        bedOrientation: "Double queen setup wrapped in Lao teak",
        bathroom: "Renovated modern hot shower & Western WC",
        image: "/images/vat_phou_upper_cabin.jpg",
        imageAlt: "RV Vat Phou Upper Deck Double Teak Cabin",
        description: "Two peaceful Upper Deck double cabins stepping straight out toward the open-air bar and sofa terraces.",
        features: ["Prime Upper Deck position", "Individual air-conditioning", "Traditional Lao woven runner", "En-suite shower room"]
      },
      {
        id: "lower-deck-cabin",
        name: "Lower Deck Cabin (10 Units)",
        deck: "Lower Deck",
        size: "12 m² (129 sq ft)",
        balconyType: "Twin wide river-level windows",
        bedOrientation: "Twin single beds or double layout",
        bathroom: "Renovated hot-water shower & basin",
        image: "/images/vat_phou_lower_cabin.jpg",
        imageAlt: "RV Vat Phou Lower Deck Twin Cabin",
        description: "Ten well-proportioned teak cabins sitting on the same deck level as the air-conditioned Dining Salon.",
        features: ["Twin or double bedding", "Same-level dining hall", "Climate control", "Reading lamps & wardrobe"]
      }
    ],
    decks: [
      {
        name: "Upper Lounge & Bar Deck",
        description: "Spacious shaded bar salon, sun loungers, fore & aft conversation sofas, and 2 Upper Deck Cabins.",
        features: ["Open-Air Sundeck", "Full Service Bar", "2 Upper Deck Cabins"]
      },
      {
        name: "Lower Deck",
        description: "Ten passenger cabins alongside the air-conditioned Dining Room and onboard kitchen.",
        features: ["Indoor Restaurant Salon", "10 Lower Deck Cabins", "Embarkation Gangway"]
      }
    ],
    dining: {
      title: "Lao Traditional Cuisine & Open-Air Bar",
      description: "Sample crispy riverweed, fragrant Lao laap salads, sticky rice, and Mekong fish grilled fresh beside the historic ruins of Champasak.",
      image: "/images/vat_phou_bar.jpg",
    },
    gallery: [
      "/images/vat_phou_exterior.jpg",
      "/images/vat_phou_river_view.jpg",
      "/images/vat_phou_lounge_deck.jpg",
      "/images/vat_phou_bar.jpg",
      "/images/vat_phou_upper_cabin.jpg",
      "/images/vat_phou_lower_cabin.jpg",
      "/images/vat_phou_sunset.jpg"
    ],
  },

  "gypsy": {
    slug: "gypsy",
    name: "Mekong Kingdoms Gypsy",
    operator: "Mekong Kingdoms (Minor Hotels)",
    operatorNote: "Ultra-exclusive 2-suite private floating villa operating bespoke Upper Mekong voyages between Golden Triangle (Chiang Khong) and Luang Prabang.",
    tagline: "Just two suites on opposite ends of the vessel — the Upper Mekong's pinnacle private villa.",
    heroImage: "/images/gypsy_exterior.jpg",
    corridor: "upper-mekong",
    pricingLabels: ["2 Nights Private (3D/2N)", "3 Nights Private (4D/3N)", "7-Night Grand Laos Charter"],
    pricing: {
      threeNight: { from: 5387, route: "Chiang Khong (Golden Triangle) ↔ Luang Prabang (2N / 3D)" },
      fourNight: { from: 7482, route: "Huay Xai ↔ Pakbeng ↔ Luang Prabang (3N / 4D)" },
      sevenNight: { from: 12900, route: "Extended Upper Mekong Private Villa Expedition" },
      basis: "Per person based on full-vessel private charter (100% exclusive 4-guest yacht; daily charter rates start around $3,500+/night for whole boat)",
      inclusions: "100% private yacht buyout, dedicated crew with private chef, sommelier wines, cocktails, Pak Ou caves & weaving village excursions.",
      lastVerified: "November 2026",
    },
    stats: {
      length: "41m",
      cabins: "2",
      guests: "4",
      crew: "6",
    },
    overview: {
      title: "The Floating Villa of the Golden Triangle",
      description: "Created by Minor Hotels' Mekong Kingdoms sister brand to Bohème, the 41-meter Gypsy reinvents the Upper Mekong expedition as a completely private floating sanctuary for up to four guests. Two expansive 30 m² suites stand at opposite ends of the hardwood barge for total serenity.",
    },
    design: {
      title: "Private Prow Sundeck & Bespoke Bar Lounge",
      description: "Local rosewood cabinetry, woven thatch roofing, a forward-facing open terrace sofa deck, custom cocktail bar, and museum-quality Laotian textiles curated without another stranger aboard.",
      image: "/images/gypsy_sundeck.jpg",
    },
    suites: {
      title: "Two Opposing 30 m² Hardwood Suites (King & Twin)",
      description: "Each suite pairs king or twin bedding framed in golden teak planking with generous wardrobes, vanity tables, and sunlit marble bathrooms overlooking misty gorges.",
      image: "/images/gypsy_king_suite.jpg",
      amenities: ["100% exclusive private yacht charter (4 guests max)", "Two opposing 30 m² private suites", "Private Executive Chef & Bartender aboard", "Custom pace across Chiang Khong ↔ Luang Prabang"],
    },
    cabins: [
      {
        id: "deluxe-king-suite",
        name: "Deluxe King Suite (Forward Bow)",
        deck: "Main Living Level",
        size: "30 m² (323 sq ft)",
        balconyType: "Private forward veranda & panoramic hardwood windows",
        bedOrientation: "King bed wrapped in golden Lao timber planking",
        bathroom: "Full hardwood & porcelain double vanity bath with rain shower",
        image: "/images/gypsy_king_suite.jpg",
        imageAlt: "Mekong Kingdoms Gypsy Deluxe King Hardwood Suite",
        description: "Positioned toward the serene prow for private morning views through towering Northern Laos limestone cliffs.",
        features: ["30 m² private suite", "Bespoke teak joinery", "Double vanity bathroom", "Direct veranda access"]
      },
      {
        id: "deluxe-twin-suite",
        name: "Deluxe Twin Suite (Aft Stern)",
        deck: "Main Living Level",
        size: "30 m² (323 sq ft)",
        balconyType: "Panoramic river-level windows & private seating nook",
        bedOrientation: "Twin single beds at the tranquil stern end",
        bathroom: "Full en-suite rain shower & artisanal Lao bath amenities",
        image: "/images/gypsy_bathroom.jpg",
        imageAlt: "Mekong Kingdoms Gypsy en-suite rosewood & stone bathroom",
        description: "Set at the opposite end of Gypsy for total acoustic separation, comfortably welcoming two adults (and optional child).",
        features: ["Opposite-end privacy", "Two twin beds", "AC & ceiling ventilation", "Bespoke chef service"]
      }
    ],
    decks: [
      {
        name: "Main Villa Deck",
        description: "Single-level seamless flow linking the open bow Sundeck Sofa, Bar Lounge, indoor dining table, and two opposing suites.",
        features: ["Forward Panorama Sundeck", "Bar & Wine Lounge", "2 Private 30 m² Suites"]
      }
    ],
    dining: {
      title: "Private Chef & Sommelier Bar",
      description: "Custom tasting menus tailored around local sticky rice dishes, grilled freshwater herbs, organic coffee, and chilled Champagne in the wild limestone gorges.",
      image: "/images/gypsy_dining.jpg",
    },
    gallery: [
      "/images/gypsy_exterior.jpg",
      "/images/gypsy_sundeck.jpg",
      "/images/gypsy_lounge.jpg",
      "/images/gypsy_dining.jpg",
      "/images/gypsy_king_suite.jpg",
      "/images/gypsy_veranda.jpg",
      "/images/gypsy_bathroom.jpg"
    ],
  },

  "rv-lotus": {
    slug: "rv-lotus",
    name: "RV Lotus",
    operator: "Travelmarvel (APT Travel Group)",
    operatorNote: "APT Travelmarvel's dedicated 54-suite premium Mekong river cruiser operating weekly 7-night Vietnam–Cambodia sailings across the 2026–2029 seasons.",
    tagline: "Twin balconies in every suite across four intimate Indochine decks.",
    heroImage: "/images/rv_lotus_exterior.jpg",
    corridor: "lower-mekong",
    pricingLabels: ["3 Nights (Saigon Segment)", "4 Nights (Cambodia Segment)", "8D/7N Majestic Mekong"],
    pricing: {
      threeNight: { from: 1290, route: "Ho Chi Minh City ↔ Phnom Penh (Seasonal Split)" },
      fourNight: { from: 1590, route: "Phnom Penh ↔ Siem Reap (Seasonal Split)" },
      sevenNight: { from: 2585, route: "Ho Chi Minh City ↔ Siem Reap (8 Days / 7 Nights)" },
      basis: "Per person, twin-share Deluxe Twin Balcony Suite (cruise-only equivalent)",
      inclusions: "21 gourmet meals onboard, selected international wine, local beer & soft drinks at lunch and dinner, shore excursions, Tour Director & port fees.",
      lastVerified: "December 2026",
    },
    stats: {
      length: "92.5m",
      cabins: "54",
      guests: "108",
      crew: "50",
    },
    overview: {
      title: "Travelmarvel's Twin-Balcony Mekong Flagship",
      description: "Purpose-built for shallow-water Vietnam and Cambodia cruising (launched 2011, extensively refitted 2016), the 92.5-meter RV Lotus welcomes up to 108 guests across 54 outside suites—every single stateroom fitted with both an indoor French balcony and a private step-out veranda.",
    },
    design: {
      title: "Teak & Lacquer Craftsmanship with Four Scenic Decks",
      description: "Inspired by French-colonial Mekong estates, RV Lotus blends dark tropical hardwood trim, bright panoramic dining salons, the forward Saigon Lounge & Bar, Le Việt Nam Café, and an open-air Sun Deck pool.",
      image: "/images/rv_lotus_lounge.jpg",
    },
    suites: {
      title: "54 All-Outside Suites Featuring Dual French & Outside Balconies",
      description: "Accommodations span 21 m² Deluxe Twin Balcony Suites across Tonle and Sadec decks, 26.9 m² Sadec Suites with whirlpool tubs, and sprawling 58 m² forward Mekong Suites with private terraces.",
      image: "/images/rv_lotus_deluxe_suite.jpg",
      amenities: [
        "Every suite includes twin indoor & outdoor balconies",
        "Sun Deck outdoor pool & loungers",
        "Lotus Spa, Fitness Centre & Activity Room",
        "Complimentary wine, beer & soft drinks with meals"
      ],
    },
    cabins: [
      {
        id: "deluxe-twin-balcony-tonle",
        name: "Deluxe Twin Balcony Suite (Tonle Deck · Cat. B/C)",
        deck: "Tonle Deck (Main)",
        size: "21 m² (226 sq ft)",
        balconyType: "Indoor French balcony + private step-out outside balcony",
        bedOrientation: "Convertible king or twin beds angled toward dual glass doors",
        bathroom: "En-suite walk-in shower with Vietnamese botanical toiletries",
        image: "/images/rv_lotus_deluxe_suite.jpg",
        imageAlt: "RV Lotus Travelmarvel Deluxe Twin Balcony Suite with twin indoor-outdoor balconies",
        description: "Generous entry-level stateroom close to the Mekong Restaurant and reception with both an indoor viewing salon and an open-air veranda.",
        features: ["Twin indoor/outdoor balconies", "Climate control & minibar", "Writing desk & wardrobe", "Flat-screen infotainment"]
      },
      {
        id: "deluxe-twin-balcony-saigon",
        name: "Superior Twin Balcony Suite (Saigon/Sadec Deck · Cat. A/B+)",
        deck: "Sadec & Saigon Decks",
        size: "21 m² (226 sq ft)",
        balconyType: "Elevated indoor French balcony + outdoor teak veranda",
        bedOrientation: "Convertible king or twin river-facing bed setup",
        bathroom: "Private en-suite bathroom with glass-enclosed rain shower",
        image: "/images/rv_lotus_river_view.jpg",
        imageAlt: "RV Lotus gliding along palm-lined Mekong tributaries in Cambodia and Vietnam",
        description: "Elevated midship positioning near the Saigon Lounge & Bar and Le Việt Nam Café, offering heightened panoramic perspectives along the riverbanks.",
        features: ["Prime midship elevation", "Easy lounge & café access", "Private step-out balcony", "In-room safe & hairdryer"]
      },
      {
        id: "sadec-twin-balcony-suite",
        name: "Sadec Twin Balcony Suite (Cat. S)",
        deck: "Sadec Deck (Upper)",
        size: "26.9 m² (290 sq ft)",
        balconyType: "Expanded French balcony + private outside veranda with chairs",
        bedOrientation: "Queen or twin bedding overlooking Sadec & Tonle vistas",
        bathroom: "Upgraded bathroom featuring full shower and separate spa bath",
        image: "/images/rv_lotus_sadec_suite.jpg",
        imageAlt: "RV Lotus Sadec Twin Balcony Suite spacious lounge and balcony",
        description: "Substantially wider upper-deck suite offering extra lounge seating, bespoke teak joinery, and a soaking whirlpool tub for unwinding after excursions.",
        features: ["26.9 m² expanded layout", "En-suite spa bath & shower", "Separate sitting lounge", "Upper-deck river views"]
      },
      {
        id: "mekong-suite-lotus",
        name: "Mekong Suite (Cat. MK)",
        deck: "Mekong Deck (Deck 3)",
        size: "58 m² (624 sq ft)",
        balconyType: "Massive private outdoor wrap terrace with sun loungers",
        bedOrientation: "Fixed king bed inside dedicated forward/aft master suite",
        bathroom: "Dual en-suite washrooms with luxury whirlpool spa tub & rain shower",
        image: "/images/rv_lotus_mekong_suite.jpg",
        imageAlt: "RV Lotus 58 sqm Mekong Suite private balcony terrace lifestyle",
        description: "The pinnacle suite aboard RV Lotus featuring a separate indoor entertainment salon, two full bathrooms, whirlpool spa bath, and private open-air lounging terrace.",
        features: ["58 m² flagship suite", "Separate lounge & entertainment zone", "Private outdoor sun loungers", "Whirlpool spa tub & twin en-suites"]
      }
    ],
    decks: [
      {
        name: "Sun Deck (Deck 4)",
        description: "Open-air observation terrace crowned with a refreshing swimming pool, cushioned sun loungers, and wheelhouse vistas.",
        features: ["Outdoor Swimming Pool", "Panoramic Sun Loungers", "Open-Air Viewing Terrace"]
      },
      {
        name: "Mekong Deck (Deck 3)",
        description: "Home to the 58 m² Mekong Suites, tranquil Lotus Spa & Wellness Centre, and Fitness Centre.",
        features: ["Mekong Suites", "Lotus Spa Centre", "Fitness Studio"]
      },
      {
        name: "Sadec Deck (Deck 2)",
        description: "Elevated social hub housing the forward Saigon Lounge & Bar, Le Việt Nam Café, and Sadec Twin Balcony Suites.",
        features: ["Saigon Lounge & Bar", "Le Việt Nam Café", "Sadec Balcony Suites"]
      },
      {
        name: "Tonle Deck (Deck 1)",
        description: "Waterline arrival deck containing Reception, Gift Shop, Activity Room, Mekong Restaurant, and Deluxe Twin Balcony Suites.",
        features: ["Mekong Restaurant", "Reception & Activity Room", "Deluxe Twin Balcony Suites"]
      }
    ],
    dining: {
      title: "Mekong Restaurant & Le Việt Nam Café",
      description: "Fresh regional specialties prepared daily with Mekong market produce alongside Western classics inside the panoramic Mekong Restaurant, paired with complimentary wines and local beers at lunch and dinner.",
      image: "/images/rv_lotus_dining.jpg",
    },
    gallery: [
      "/images/rv_lotus_exterior.jpg",
      "/images/rv_lotus_pool.jpg",
      "/images/rv_lotus_dining.jpg",
      "/images/rv_lotus_lounge.jpg",
      "/images/rv_lotus_cafe_bar.jpg",
      "/images/rv_lotus_deluxe_suite.jpg",
      "/images/rv_lotus_sadec_suite.jpg",
      "/images/rv_lotus_mekong_suite.jpg",
      "/images/rv_lotus_bathroom.jpg",
      "/images/rv_lotus_river_view.jpg"
    ],
  },

  "mekong-romance": {
    slug: "mekong-romance",
    name: "Mekong Romance",
    operator: "Focus Travel Group / Rivages du Monde",
    operatorNote: "Vietnam's landmark 93.3-meter domestically engineered 5-star Mekong ship (launched Sept 2026 in HCMC by SSIC; debuting 2027 in partnership with Rivages du Monde).",
    tagline: "Vietnamese-built Indochine luxury with an infinity pool and solar hybrid power.",
    heroImage: "/images/mekong_romance_exterior.jpg",
    corridor: "lower-mekong",
    pricingLabels: ["Lower Mekong (On Request)", "Cambodia Segment (On Request)", "2027 Launch Programme"],
    pricing: {
      threeNight: { from: 0, route: "Ho Chi Minh City ↔ Phnom Penh (2027 Schedule)" },
      fourNight: { from: 0, route: "Phnom Penh ↔ Siem Reap / Tonle Sap" },
      sevenNight: { from: 0, route: "Ho Chi Minh City ↔ Siem Reap (Full Voyage)" },
      basis: "Upcoming 2027 launch fares — request specialist quote for Rivages du Monde & Focus Travel departures",
      inclusions: "All meals across three panoramic restaurants, private-balcony suite accommodation, guided Indochina shore excursions, Sky Deck & infinity pool access.",
      lastVerified: "December 2026",
    },
    stats: {
      length: "93.3m",
      cabins: "32",
      guests: "64",
      crew: "46",
    },
    overview: {
      title: "Indochine Heritage Architecture Meets Low-Emission Marine Engineering",
      description: "Designed by VISEC and constructed at Saigon Shipbuilding Industry Company (SSIC) in Ho Chi Minh City (launched September 2026), the 93.3m × 14.1m Mekong Romance draws direct inspiration from Sa Dec's historic Huynh Thuy Le Ancient House—combining IMO Tier II eco-engines and solar power with an expansive rooftop infinity pool.",
    },
    design: {
      title: "Huynh Thuy Le Colonial Motifs & Rooftop Infinity Pool",
      description: "Sculpted teak paneling, blue-and-white Indochine botanical porcelain art, arched panoramic salons, and an open-air Sky Deck crowned by a 40 m² infinity-edge swimming pool overlooking sunset riverbanks.",
      image: "/images/mekong_romance_pool.jpg",
    },
    suites: {
      title: "32 Oversized Balcony Suites Starting at 30 m²",
      description: "Every single stateroom exceeds 30 m² with floor-to-ceiling windows and a private river-facing balcony—spanning Deluxe Balcony Staterooms, Junior Balcony Suites, and corner Armateur Owner's Suites with clawfoot river-view soaking tubs.",
      image: "/images/mekong_romance_armateur_suite.jpg",
      amenities: [
        "All cabins 30 m²+ with private balconies",
        "40 m² rooftop infinity swimming pool & Sky Deck",
        "Three 4-star Asian & European restaurants",
        "Solar power system & IMO Tier II low-emission engines"
      ],
    },
    cabins: [
      {
        id: "deluxe-balcony-romance",
        name: "Deluxe Balcony Cabin",
        deck: "Main & Upper Decks",
        size: "30 m² (323 sq ft)",
        balconyType: "Private furnished river balcony with floor-to-ceiling sliding glass",
        bedOrientation: "Convertible king or twin bed set opposite botanical crane murals",
        bathroom: "Marble-and-teak en-suite walk-in shower with Indochine vanity",
        image: "/images/mekong_romance_deluxe.jpg",
        imageAlt: "Mekong Romance Deluxe Balcony Cabin with crane botanical headboard",
        description: "Generous entry-level sanctuary styled in deep walnut tones, porcelain lamps, and tranquil Vietnamese crane artwork opening straight onto your private veranda.",
        features: ["Minimum 30 m² footprint", "Private step-out balcony", "Quiet AC & bedside charging", "Botanical porcelain accents"]
      },
      {
        id: "junior-suite-romance",
        name: "Junior Suite Balcony",
        deck: "Upper Deck",
        size: "38 m² (409 sq ft)",
        balconyType: "Elevated private upper-deck balcony with outdoor lounge seating",
        bedOrientation: "Elevated king or twin suite with separate window sitting lounge",
        bathroom: "Spacious tiled en-suite rain shower & dual vanity basins",
        image: "/images/mekong_romance_junior_suite.jpg",
        imageAlt: "Mekong Romance Junior Suite Balcony with river-view lounge seating",
        description: "Expansive upper-deck suites adding an extended riverside reading lounge, writing desk, and uninterrupted sightlines along the Tien and Tonle Sap rivers.",
        features: ["Elevated Upper Deck vantage", "Expanded river-view sofa salon", "Private furnished balcony", "Priority shore tenders"]
      },
      {
        id: "suite-armateur-romance",
        name: "Suite Armateur (Owner's Suite)",
        deck: "Upper Deck Bow / Stern",
        size: "52 m²+ (560 sq ft+)",
        balconyType: "Expansive private corner terrace with shaded daybeds",
        bedOrientation: "Private master bedroom separate from colonial parlor living room",
        bathroom: "Signature arched window salon housing a freestanding clawfoot soaking tub",
        image: "/images/mekong_romance_armateur_suite.jpg",
        imageAlt: "Mekong Romance Suite Armateur Owner Living Parlor and Sofa Salon",
        description: "The ship's architectural centerpiece—featuring a separate French-Indochine parlor salon, wraparound river windows, and a dramatic freestanding porcelain bath framed in carved timber arches.",
        features: ["Separate bedroom & living salon", "Clawfoot bathtub facing river", "Complimentary laundry & pressing", "Dedicated concierge care"]
      }
    ],
    decks: [
      {
        name: "Sky & Pool Deck",
        description: "Open-air leisure sanctuary anchored by the Mekong's landmark rooftop infinity pool, shaded sunbeds, cocktail service, and Spa & Fitness pavilion.",
        features: ["40 m² Infinity Swimming Pool", "Sky Deck Loungers", "Wellness Spa & Fitness Room"]
      },
      {
        name: "Upper Deck",
        description: "Home to the signature Suite Armateur, Junior Balcony Suites, panoramic Salon Lounge Bar, and sunset observation bow terrace.",
        features: ["Armateur & Junior Suites", "Bar Salon Lounge", "Panoramic Observation Windows"]
      },
      {
        name: "Main Heritage Deck",
        description: "Features Deluxe Balcony Cabins (30 m²+), colonial Foyer & Reception Atrium, boutique gallery, and three 4-star Asian & European dining salons.",
        features: ["Grand Foyer & Reception", "Indochine Fine Dining Restaurants", "Deluxe Balcony Cabins"]
      }
    ],
    dining: {
      title: "Three Indochine Asian & European Restaurants",
      description: "Set beneath dark coffered teak ceilings and lotus brass chandeliers, Mekong Romance showcases multi-course French-Indochine gastronomy and Delta seafood across three curated dining venues.",
      image: "/images/mekong_romance_dining.jpg",
    },
    gallery: [
      "/images/mekong_romance_exterior.jpg",
      "/images/mekong_romance_pool.jpg",
      "/images/mekong_romance_dining.jpg",
      "/images/mekong_romance_lounge.jpg",
      "/images/mekong_romance_bar.jpg",
      "/images/mekong_romance_foyer.jpg",
      "/images/mekong_romance_deluxe.jpg",
      "/images/mekong_romance_junior_suite.jpg",
      "/images/mekong_romance_armateur_suite.jpg",
      "/images/mekong_romance_bathroom.jpg"
    ],
  },

  "riviera-alba": {
    slug: "riviera-alba",
    name: "Riviera Alba",
    operator: "Riviera Travel",
    operatorNote: "Riviera Travel's first ship built outside Europe (maiden voyage September 2027), custom-designed for 50 guests sailing between Saigon and Siem Reap.",
    tagline: "Fifty guests across twenty-five suites — Riviera Travel's boutique Mekong debut.",
    heroImage: "/images/riviera_alba_exterior.jpg",
    corridor: "lower-mekong",
    pricingLabels: ["Short Cruise Split (Quote)", "Cambodia Split (Quote)", "13–15D Vietnam & Cambodia Package"],
    pricing: {
      threeNight: { from: 0, route: "Included in 13N / 15D Riviera Programme" },
      fourNight: { from: 0, route: "Included in 13N / 15D Riviera Programme" },
      sevenNight: { from: 5049, route: "Ho Chi Minh City ↔ Siem Reap (13N / 15D Package Rate)" },
      basis: "Per person package rate (from US$5,049 USD / £5,339 UK incl. flights) on inaugural 2027 sailings",
      inclusions: "All meals onboard (buffet breakfast, set-menu lunch & dinner), complimentary local wine, beer & soft drinks at meals, daily sundowners, excursions & transfers.",
      lastVerified: "December 2026",
    },
    stats: {
      length: "69.5m",
      cabins: "25",
      guests: "50",
      crew: "32",
    },
    overview: {
      title: "All-Suite Low-Draft Intimacy Designed Outside Europe for the First Time",
      description: "Debuting in September 2027, the 69.5-meter Riviera Alba carries at most 50 guests in 25 suites backed by 32 crew (a standout 1.56:1 guest-to-crew ratio). Engineered with an ultra-shallow draft for low-water Mekong tributaries, it blends contemporary light timber comfort with a Sun Deck jet pool, Jacuzzi, Saigon Bar, and complimentary drinks with meals.",
    },
    design: {
      title: "Contemporary Light Woods, Saigon Lounge Bar & Dusk Sun Deck",
      description: "Flooded with natural Mekong light through floor-to-ceiling glass in the Main Restaurant, Saigon Lounge Bar, and quiet library, transitioning effortlessly outdoors to a landscaped walking track and jet-pool deck.",
      image: "/images/riviera_alba_sundeck.jpg",
    },
    suites: {
      title: "25 Spacious All-Suite Retreats (27 m² to 55 m²)",
      description: "Divided into French-balcony Main and Upper Deck Vista Suites (27 m² / 290 sq ft) and two grand 55 m² (592 sq ft) Upper Deck Prestige Suites complete with private walk-out terraces, spa tubs, and daily butler service.",
      image: "/images/riviera_alba_vista_suite.jpg",
      amenities: [
        "All-suite ship with minimum 27 m² Vista Suites",
        "Sun Deck jet pool, Jacuzzi & walking track",
        "Complimentary wine, beer & soft drinks with meals",
        "Daily butler service in 55 m² Prestige Suites"
      ],
    },
    cabins: [
      {
        id: "vista-suite-main",
        name: "Vista Suite (Main Deck · Cat. MV)",
        deck: "Main Deck (Midship)",
        size: "27 m² (290 sq ft)",
        balconyType: "Floor-to-ceiling sliding glass doors opening to a French balcony",
        bedOrientation: "Queen or convertible twin beds with dedicated sitting lounge",
        bathroom: "Contemporary walk-in rain shower with luxury botanical bath products",
        image: "/images/riviera_alba_vista_suite.jpg",
        imageAlt: "Riviera Alba Vista Suite with woven rattan headboard and panoramic river window",
        description: "Bright 27 m² midship suite steps away from the Main Restaurant and Spa, dressed in pale oak, woven cane headboards, and unobstructed panoramic glass.",
        features: ["27 m² generous footprint", "French-style sliding balcony", "Individual AC, TV & minibar", "Complimentary Wi-Fi & safe"]
      },
      {
        id: "vista-suite-upper",
        name: "Vista Suite (Upper Deck · Cat. UV)",
        deck: "Upper Deck",
        size: "27 m² (290 sq ft)",
        balconyType: "Elevated floor-to-ceiling French balcony with river seating corner",
        bedOrientation: "Queen or convertible twin beds aligned for high-bank vistas",
        bathroom: "Modern en-suite walk-in shower, dressing mirror & luxury robes",
        image: "/images/riviera_alba_upper_vista.jpg",
        imageAlt: "Riviera Alba Upper Deck Vista Suite river-view dressing desk and lounge",
        description: "Set cleanly along the quiet forward Upper Deck adjacent to Reception, Library Café, and Saigon Bar Lounge for sweeping elevated Mekong horizons.",
        features: ["Elevated Upper Deck quietness", "Direct Saigon Bar & Library access", "French balcony river views", "Dedicated desk & lounge chair"]
      },
      {
        id: "prestige-suite-alba",
        name: "Prestige Suite (Upper Deck · Cat. PS)",
        deck: "Upper Deck",
        size: "55 m² (592 sq ft)",
        balconyType: "Private sit-out exterior balcony furnished with outdoor table & chairs",
        bedOrientation: "Master king/twin sleeping sanctuary plus separate private lounge parlor",
        bathroom: "Grand en-suite spa bathtub, separate walk-in rain shower & double vanity",
        image: "/images/riviera_alba_prestige_lounge.jpg",
        imageAlt: "Riviera Alba 55 sqm Prestige Suite private living lounge parlor",
        description: "Limited to just two suites aboard Riviera Alba—doubling the footprint to 55 m² with a separate lounge, private outdoor veranda, whirlpool bath, and attentive daily butler service.",
        features: ["Limited to only 2 suites onboard", "Daily private butler service", "Separate living room & spa tub", "Private furnished outdoor balcony"]
      }
    ],
    decks: [
      {
        name: "Sun Deck",
        description: "Open-air sanctuary equipped with a refreshing jet pool, outdoor Jacuzzi, perimeter walking track, and shaded day loungers.",
        features: ["Jet Pool & Outdoor Jacuzzi", "Open-Air Walking Track", "Shaded Sunset Loungers"]
      },
      {
        name: "Upper Deck",
        description: "Houses the ship's two 55 m² Prestige Suites and Upper Vista Suites forward of Reception, Coffee/Tea Lounge, Library, Gift Shop, Spa, and Saigon Bar.",
        features: ["Saigon Bar & Lounge", "Spa, Library & Coffee Lounge", "Prestige & Upper Vista Suites"]
      },
      {
        name: "Main Deck",
        description: "Features the light-filled Main Panoramic Restaurant aft and quiet midship Main Deck Vista Suites at waterline level.",
        features: ["Panoramic Main Restaurant", "Midship Vista Suites", "Medical & Guest Services"]
      }
    ],
    dining: {
      title: "Main Panoramic Restaurant & Complimentary Wine Pairings",
      description: "Start the day with an expansive breakfast buffet before seated regional Asian specialties and European classics for lunch and dinner—accompanied by complimentary local wines, beer, and soft drinks.",
      image: "/images/riviera_alba_restaurant.jpg",
    },
    gallery: [
      "/images/riviera_alba_exterior.jpg",
      "/images/riviera_alba_aerial.jpg",
      "/images/riviera_alba_sundeck.jpg",
      "/images/riviera_alba_restaurant.jpg",
      "/images/riviera_alba_bistro.jpg",
      "/images/riviera_alba_vista_suite.jpg",
      "/images/riviera_alba_upper_vista.jpg",
      "/images/riviera_alba_prestige_lounge.jpg",
      "/images/riviera_alba_evening.jpg"
    ],
  },

  "mekong-mystique": {
    slug: "mekong-mystique",
    name: "Mekong Mystique",
    operator: "Uniworld Boutique River Cruises / Lotus Cruises",
    operatorNote: "Uniworld's next-generation 34-suite French-Indochine Super Ship (debuting September 2028) designed by Madame Diep Ngoc Le alongside sister ship Mekong Jewel.",
    tagline: "Botanical 1930s Indochine opulence with Uniworld's first two-story mosaic pool deck.",
    heroImage: "/images/mekong_mystique_exterior.jpg",
    corridor: "lower-mekong",
    pricingLabels: ["Short Split (On Request)", "Cambodia Split (On Request)", "15D All-Inclusive Timeless Wonders"],
    pricing: {
      threeNight: { from: 0, route: "Included in 15D Uniworld Timeless Wonders" },
      fourNight: { from: 0, route: "Included in 15D Uniworld Timeless Wonders" },
      sevenNight: { from: 7199, route: "Ho Chi Minh City ↔ Siem Reap ↔ Hanoi (15D All-Inclusive)" },
      basis: "Per person all-inclusive 15-day Vietnam & Cambodia package starting fare (2028 season)",
      inclusions: "All dining, unlimited premium spirits & wines, guided shore excursions, onboard gratuities, spa/laundry in top suites & airport transfers.",
      lastVerified: "December 2026",
    },
    stats: {
      length: "79.8m",
      cabins: "34",
      guests: "68",
      crew: "51",
    },
    overview: {
      title: "Uniworld's 2028 Botanical & French-Indochine River Sanctuary",
      description: "Custom-crafted in Ho Chi Minh City (1,150 GT, 79.8m × 12.8m) and debuting in September 2028, RV Mekong Mystique expands Uniworld's flagship Mekong presence alongside the Mekong Jewel. Highlights include a dramatic central spiral-staircase atrium, hand-painted botanical vanities, and Uniworld's first two-story Sun Deck anchored by a floral mosaic swimming pool.",
    },
    design: {
      title: "1930s Saigon Salon Glamour & Floral Mosaic Pool Deck",
      description: "Curated with custom silk toile wallpapers, hand-gilded mirrors, sculpted plaster ceilings, Sapphire Lounge & Bar, Jade Spirit Sky Lounge, and a sunlit two-tier open garden terrace above the Mekong.",
      image: "/images/mekong_mystique_sundeck.jpg",
    },
    suites: {
      title: "34 All-Outside Residential Suites (32 m² to 82.6 m²)",
      description: "Every guest resides in an expansive suite—ranging from 32.2 m² (347 sq ft) French/step-out balcony Signature & Vista Suites to 61 m² Grand Suites and two palatial 82.6 m² (889 sq ft) Royal Suites with outdoor Jacuzzis and private butlers.",
      image: "/images/mekong_mystique_royal_suite.jpg",
      amenities: [
        "All-suite ship (min 347 sq ft / 32.2 m²)",
        "Two-story Sun Deck & floral mosaic swimming pool",
        "Butler service, laundry & spa in Grand/Royal Suites",
        "All-inclusive spirits, gourmet dining & gratuities"
      ],
    },
    cabins: [
      {
        id: "signature-vista-suite-mystique",
        name: "Signature & Vista Suite (Cat. A / AB / B)",
        deck: "Orchid & Lotus Decks",
        size: "32.2 m² (347 sq ft)",
        balconyType: "Arched floor-to-ceiling sliding French balcony or full step-out balcony",
        bedOrientation: "Uniworld handcrafted Savoy king or twin bed facing arched river doors",
        bathroom: "Botanical hand-painted double vanity with marble shower & toile accents",
        image: "/images/mekong_mystique_vista_suite.jpg",
        imageAlt: "Uniworld Mekong Mystique Signature Suite arched French balcony and botanical decor",
        description: "Exceptionally spacious standard accommodations draped in custom Indochine woodwork, arched French-colonial casements, and artist-painted botanical cabinetry.",
        features: ["Generous 347 sq ft floorplan", "Hand-painted botanical bath vanity", "Marble shower & Savoir linen", "Unlimited wine & spirits included"]
      },
      {
        id: "grand-suite-mystique",
        name: "Grand Suite",
        deck: "Upper Sun / Lotus Deck",
        size: "61 m² (657 sq ft)",
        balconyType: "Large furnished private step-out veranda overlooking the Mekong",
        bedOrientation: "Separate master bedroom adjacent to full parlor living room",
        bathroom: "Expansive double-vanity bath with free-standing soaking tub & glass rain shower",
        image: "/images/mekong_mystique_grand_suite.jpg",
        imageAlt: "Uniworld Mekong Mystique Grand Suite terrace and lounge parlor",
        description: "Nearly twice the size of standard suites, offering residential-style seating, private veranda dining, complimentary daily laundry service, and dedicated butler service.",
        features: ["657 sq ft residential suite", "Dedicated butler & laundry service", "Soaking tub & dual vanities", "Complimentary spa treatment perk"]
      },
      {
        id: "royal-suite-mystique",
        name: "Royal Suite",
        deck: "Forward Sun Deck Bow",
        size: "82.6 m² (889 sq ft)",
        balconyType: "Wraparound private terrace outfitted with private outdoor hot tub / Jacuzzi",
        bedOrientation: "Grand forward master bedroom & separate formal entertaining salon",
        bathroom: "Signature French-toile bathroom suite with deep tub, double sinks & rain shower",
        image: "/images/mekong_mystique_royal_suite.jpg",
        imageAlt: "Uniworld Mekong Mystique 889 sq ft Royal Suite botanical salon",
        description: "Crowning the forward bow on the top passenger level, only two 889 sq ft Royal Suites exist—boasting wraparound views, a private outdoor Jacuzzi, full butler care, and inclusive spa wellness.",
        features: ["889 sq ft flagship bow suite", "Wraparound terrace & private hot tub", "Dedicated Uniworld butler", "Inclusive laundry & sauna/spa perks"]
      }
    ],
    decks: [
      {
        name: "Two-Story Sun & Sky Deck",
        description: "Uniworld's first dual-level top deck pairing the mosaic-tiled floral swimming pool, shaded outdoor garden terrace, and Jade Spirit Sky Lounge.",
        features: ["Two-Story Floral Mosaic Pool", "Jade Spirit Sky Lounge", "Shaded Garden Terrace"]
      },
      {
        name: "Sun & Royal Suite Level",
        description: "Houses the forward Royal & Grand Suites alongside upper-deck Signature Suites, Diamond Alfresco open-air restaurant, and Wellness Spa.",
        features: ["Royal & Grand Bow Suites", "Diamond Alfresco Restaurant", "Cochinchine Spa, Salon & Nail Bar"]
      },
      {
        name: "Orchid Deck",
        description: "Elevated accommodation level centered around the ornate spiral staircase foyer, Sapphire Lounge & Bar, and upper Signature Suites.",
        features: ["Sapphire Lounge & Bar", "Grand Spiral Stair Atrium", "Orchid Deck Suites"]
      },
      {
        name: "Lotus & Main Deck",
        description: "Contains Main Deck Vista Suites alongside the flagship Emerald Dining Room and Boutique Library.",
        features: ["Emerald Dining Room", "Reception & Library", "Vista Balcony Suites"]
      }
    ],
    dining: {
      title: "Emerald Dining Room & Diamond Alfresco",
      description: "Enjoy locally sourced Southeast Asian tasting menus and European classics in the formal Emerald Dining Room or al fresco under lanterns at Diamond Dining—always accompanied by unlimited fine wines, craft cocktails, and spirits.",
      image: "/images/mekong_mystique_lounge.jpg",
    },
    gallery: [
      "/images/mekong_mystique_exterior.jpg",
      "/images/mekong_mystique_sundeck.jpg",
      "/images/mekong_mystique_lobby.jpg",
      "/images/mekong_mystique_lounge.jpg",
      "/images/mekong_mystique_vista_suite.jpg",
      "/images/mekong_mystique_grand_suite.jpg",
      "/images/mekong_mystique_royal_suite.jpg",
      "/images/mekong_mystique_bathroom.jpg",
      "/images/mekong_mystique_suite_bath.jpg"
    ],
  },
};

// Fallback data for any other ships
export const defaultShipData = (slug: string, name: string): ShipData => ({
  slug,
  name,
  operator: "Official Partner Vessel",
  operatorNote: "Curated and booked by Mekong River Cruise with Best Price Guarantee.",
  tagline: "An unforgettable journey on the Mekong",
  heroImage: "/images/aqua_mekong_banner.jpg",
  pricing: {
    threeNight: { from: 1250, route: "Ho Chi Minh City ↔ Phnom Penh" },
    fourNight: { from: 1750, route: "Phnom Penh ↔ Siem Reap" },
    sevenNight: { from: 2850, route: "Ho Chi Minh City ↔ Siem Reap" },
    basis: "Per person, twin-share basis",
    inclusions: "All meals onboard, guided excursions, entrance fees, and port charges.",
    lastVerified: "November 2026",
  },
  stats: {
    length: "60m",
    cabins: "20",
    guests: "40",
    crew: "30",
  },
  overview: {
    title: "Discover the River",
    description: `Experience the majesty of the Mekong aboard the ${name}. Enjoy unparalleled comfort, exceptional service, and an itinerary designed to immerse you in the local culture.`,
  },
  design: {
    title: "Thoughtful Design",
    description: `The ${name} is designed to maximize your connection with the river, featuring open decks and panoramic windows.`,
    image: "/images/the_jahan_exterior.jpg",
  },
  suites: {
    title: "Comfortable Suites",
    description: "Relax in your private sanctuary after a day of exploring. All suites are designed for maximum comfort.",
    image: "/images/the_jahan_superior_cabin.jpg",
    amenities: ["En-suite bathroom", "Air conditioning", "Premium bedding"],
  },
  cabins: [
    {
      id: "deluxe-stateroom",
      name: "Deluxe Riverview Stateroom",
      deck: "Main & Upper Deck",
      size: "22 m² (236 sq ft)",
      balconyType: "Panoramic River Window / French Balcony",
      bedOrientation: "River-facing panoramic view",
      bathroom: "En-suite bathroom with walk-in hot shower & premium amenities",
      image: "/images/the_jahan_superior_cabin.jpg",
      imageAlt: `${name} Deluxe Riverview Stateroom with panoramic Mekong River views`,
      description: `Spacious, air-conditioned stateroom featuring custom woodwork, fine linens, and sweeping river views aboard ${name}.`,
      features: ["Individual climate control", "En-suite bathroom with hot shower", "Panoramic river views", "Daily housekeeping & turndown"]
    }
  ],
  corridor: "lower-mekong",
  decks: [
    {
      name: "Sun & Observation Deck",
      description: "Open-air observation lounge, shaded sun loungers, and panoramic viewing deck.",
      features: ["Panoramic Sun Deck", "Open-Air Bar Lounge", "Shaded Daybeds"],
    },
    {
      name: "Upper & Main Cabin Decks",
      description: "Air-conditioned dining room, lounge library, and river-facing staterooms.",
      features: ["Panoramic Dining Hall", "River-Facing Staterooms", "Boutique Spa"],
    },
  ],
  dining: {
    title: "Local and International Flavors",
    description: "Enjoy a variety of dishes prepared by our expert chefs, using the freshest ingredients.",
    image: "/images/amadara_fusion_restaurant.jpg",
  },
  gallery: [
    "/images/the_jahan_superior_cabin.jpg",
    "/images/amadara_fusion_restaurant.jpg",
    "/images/scenic_spirit_deluxe_suite.webp",
    "/images/aqua_mekong_suite_balcony.webp"
  ],
});
