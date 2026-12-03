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
  corridor?: "lower-mekong" | "upper-mekong";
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
