import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { destinationsData } from '@/lib/destinations-data'
import { DestinationTemplate } from '@/components/destination-template'
import { buildTitle } from '@/lib/seo'
import { SITE_URL, VERIFIED_SHIPS } from '@/lib/mekong-catalog'
import { buildEntityList, VERIFIED_AUTHORITY_SOURCES } from '@/lib/entity-grounding'
import {
  DirectAnswerBox,
  StructuredDataTable,
  SpecialistVerdictQuote,
  WikimediaFigure,
  AuthoritativeSourcesBox,
} from '@/components/geo-blocks'

const BASE_URL = SITE_URL

const DEST_GEO: Record<
  string,
  {
    entityKeys: string[]
    wikiAsset: string
    country: string
    corridor: string
    portAccess: string
    bestSeason: string
    specialist: 'emily' | 'tom' | 'mai' | 'sokha'
    sources: string[]
    shortAnswer: string
    faq: { q: string; a: string }[]
  }
> = {
  'ho-chi-minh-city': {
    entityKeys: ['hoChiMinhCity', 'mekong', 'mekongDelta'],
    wikiAsset: 'saigon-river',
    country: 'Vietnam',
    corridor: 'Lower Mekong Southern Gateway',
    portAccess: 'Central District 1 (Emerald Harmony only, 2.9%) or ~2h coach to My Tho / Cai Be (33 peer vessels)',
    bestSeason: 'Dec–Apr (cool/dry 24°C–33°C); Aug–Nov (flooded delta green season)',
    specialist: 'emily',
    sources: ['mrc', 'vnat', 'nsoVietnam', 'wikiMekong'],
    shortAnswer:
      'Ho Chi Minh City (Saigon, Wikidata Q1854) is the embarkation/disembarkation gateway for all 34 Lower Mekong cruises and 8 Delta overnight vessels. Only 1 Lower Mekong vessel (Emerald Harmony, 2.9%) berths directly at District 1 quay; all 33 peer ships transfer passengers ~2 hours by air-conditioned coach to/from My Tho or Cai Be piers.',
    faq: [
      {
        q: 'Do Mekong River cruises depart directly from central Ho Chi Minh City?',
        a: 'Only Emerald Harmony has dimensions built to pass river bridges and berth directly at District 1 port in Ho Chi Minh City. The remaining 33 Lower Mekong ships transfer guests roughly 2 hours by highway coach to embark at My Tho or Cai Be.',
      },
      {
        q: 'How long should I stay in Ho Chi Minh City before or after my Mekong cruise?',
        a: 'Reserve at least 2 full nights in Ho Chi Minh City to inspect French-colonial landmarks, historic markets, and War Remnants Museum before transferring to the Delta.',
      },
    ],
  },
  'can-tho': {
    entityKeys: ['canTho', 'mekongDelta', 'mekong'],
    wikiAsset: 'cai-rang',
    country: 'Vietnam',
    corridor: 'Vietnam Mekong Delta (Hau River Branch)',
    portAccess: 'Accessible year-round via shallow-draft Delta sampans & boutique barges (max 22 cabins)',
    bestSeason: 'Nov–Feb (cool mornings); Jun–Aug (fruit harvest at peak wholesale volume)',
    specialist: 'emily',
    sources: ['mrc', 'vnat', 'nsoVietnam', 'wikiMekong'],
    shortAnswer:
      'Can Tho (Wikidata Q216075) anchors the Hau River distributary of Vietnam’s 40,500 km² Mekong Delta and hosts Cai Rang — the region’s largest century-old wholesale floating market active between 05:30 and 07:30 daily. Shallow-draft overnight vessels moor minutes upstream to reach the market ahead of highway day buses.',
    faq: [
      {
        q: 'When is the best hour to visit Cai Rang Floating Market in Can Tho?',
        a: 'Wholesale sampan trading peaks between 05:30 and 07:30 AM. Overnight Mekong Delta cruises allow small wooden sampans to slip among produce boats two hours before day-trippers arrive from Saigon.',
      },
      {
        q: 'Which Mekong cruise ships stop in Can Tho?',
        a: 'Delta-focused vessels including Victoria Mekong, Mekong Eyes Classic, Dragon Eyes, Bassac, Le Cochinchine, Song Xanh Sampan, and Mekong Saga sail Can Tho and Cai Rang.',
      },
    ],
  },
  'my-tho': {
    entityKeys: ['myTho', 'mekongDelta', 'mekong'],
    wikiAsset: 'my-tho',
    country: 'Vietnam',
    corridor: 'Northern Tien River Distributary',
    portAccess: '~70 km / 1.5–2 hours south of Ho Chi Minh City by expressway coach',
    bestSeason: 'Year-round navigation; driest months Dec–Apr',
    specialist: 'emily',
    sources: ['mrc', 'vnat', 'nsoVietnam', 'wikiMekong'],
    shortAnswer:
      'My Tho (Wikidata Q10806542), sitting 70 km southwest of Ho Chi Minh City where the Tien River splits toward the South China Sea, serves as the primary deep-channel embarkation pier for 33 of 34 Lower Mekong ships and gateway to Unicorn, Phoenix, Dragon, and Turtle alluvial islets.',
    faq: [
      {
        q: 'Why do luxury cruises start in My Tho instead of downtown Saigon?',
        a: 'Larger Mekong cruise ships cannot clear low bridges and narrow shipping channels entering downtown Saigon, making My Tho’s deep Tien River berth the safest year-round terminal.',
      },
      {
        q: 'What cultural traditions define My Tho & Ben Tre shore excursions?',
        a: 'Artisan coconut-candy workshops, palm-shaded rowing sampans, and live performances of UNESCO-recognized Don Ca Tai Tu southern chamber folk music.',
      },
    ],
  },
  'sa-dec': {
    entityKeys: ['saDec', 'mekongDelta', 'mekong'],
    wikiAsset: 'sa-dec',
    country: 'Vietnam',
    corridor: 'CentralTien River Heritage Port',
    portAccess: 'Direct tender landing for Lower Mekong 7N vessels and Delta barges',
    bestSeason: 'Nov–Feb (leading up to Tet flower village bloom in Jan/Feb)',
    specialist: 'emily',
    sources: ['mrc', 'vnat', 'nsoVietnam', 'wikiMekong'],
    shortAnswer:
      'Sa Dec (Wikidata Q136821381) is an uncrowded Delta river port celebrated for the 1895 Huynh Thuy Le Old House immortalized in Marguerite Duras’ novel The Lover, riverside produce markets, and century-old ornamental flower nurseries reaching full bloom before Lunar New Year.',
    faq: [
      {
        q: 'What makes Sa Dec different from commercial floating market stops?',
        a: 'Sa Dec showcases authentic brick merchant architecture, untouched wet-market waterfront lanes, and commercial flower nurseries without highway coach crowds.',
      },
      {
        q: 'Which cruises include a morning walking tour of Sa Dec?',
        a: 'Almost all 7-night Lower Mekong vessels sailing between Ho Chi Minh City and Phnom Penh — including Scenic Spirit, Aqua Mekong, Heritage Line Jayavarman, The Jahan, and Viking Saigon — stop in Sa Dec.',
      },
    ],
  },
  'phnom-penh': {
    entityKeys: ['phnomPenh', 'royalPalacePhnomPenh', 'mekong', 'tonleSap'],
    wikiAsset: 'phnom-penh',
    country: 'Cambodia',
    corridor: 'Chaktomuk Confluence (Lower Mekong)',
    portAccess: 'Central Sisowath Quay cruise passenger terminal within walking distance of Royal Palace',
    bestSeason: 'Nov–Mar (24°C–32°C dry season); Aug–Nov (high water at Chaktomuk)',
    specialist: 'tom',
    sources: ['mrc', 'tourismCambodia', 'unescoAngkor', 'wikiMekong'],
    shortAnswer:
      'Phnom Penh (Wikidata Q1850) sits directly at the Chaktomuk four-river junction where the Mekong meets the Tonlé Sap and Bassac rivers. Almost 100% of 7-night Lower Mekong vessels berth overnight right on Sisowath Quay, enabling private cyclo tours of the Royal Palace (Q420618), Silver Pagoda, and Tuol Sleng Genocide Museum.',
    faq: [
      {
        q: 'Where do Mekong River cruise ships dock in Phnom Penh?',
        a: 'Vessels moor directly at Phnom Penh Autonomous Port / Sisowath Quay steps from the Royal Palace, eliminating long highway transfers.',
      },
      {
        q: 'Why is Phnom Penh hydrologically unique along the Mekong?',
        a: 'Twice annually at Phnom Penh’s Chaktomuk junction, the Tonlé Sap tributary reverses direction — filling Cambodia’s great lake during monsoon flood and draining south during dry months.',
      },
    ],
  },
  'siem-reap': {
    entityKeys: ['siemReap', 'angkorWat', 'tonleSap', 'worldHeritage'],
    wikiAsset: 'angkor-wat',
    country: 'Cambodia',
    corridor: 'Northern Lower Mekong / Tonlé Sap Terminus',
    portAccess: 'High water (Aug–mid-Jan): Chong Khneas / Prek Kdam; Low water (Feb–Jul): ~4.5–5.5h AC coach from Kampong Cham',
    bestSeason: 'Nov–Feb for dry cool sunrise visits across Angkor’s 400 km² park',
    specialist: 'tom',
    sources: ['unescoAngkor', 'tourismCambodia', 'mrc', 'wikiMekong'],
    shortAnswer:
      'Siem Reap (Wikidata Q11711) is the gateway to Angkor Archaeological Park (Q43473), a 400 km² UNESCO World Heritage site inscribed in 1992. Due to Tonlé Sap’s 10-meter seasonal depth drop (<1.2m in Mar–Jul), most ocean-style river cruisers terminate nautical sailing at Kampong Cham during low water and complete the final stretch to Siem Reap by private coach.',
    faq: [
      {
        q: 'Do all Mekong cruises dock right in Siem Reap year-round?',
        a: 'No. When Tonlé Sap Lake depth drops below 1.2 meters between February and July, vessels with deeper drafts dock at Kampong Cham or Phnom Penh and transfer passengers 4.5–5.5 hours by luxury coach to Siem Reap.',
      },
      {
        q: 'Is Angkor Wat entrance included on a Lower Mekong cruise?',
        a: 'Most cruises pair hotel/land extensions before or after sailing in Siem Reap where local licensed archaeologists lead sunrise tours of Angkor Wat, Bayon, and Ta Prohm.',
      },
    ],
  },
  'kampong-cham': {
    entityKeys: ['kampongCham', 'mekong', 'tonleSap'],
    wikiAsset: 'kampong-cham',
    country: 'Cambodia',
    corridor: 'Central Cambodian Mekong (Upper-Lower Transition)',
    portAccess: 'Primary dry-season embarkation/disembarkation port for all major Lower Mekong fleets',
    bestSeason: 'Feb–Jul (critical low-water hub); Dec–Apr for bamboo-bridge & hill-temple walks',
    specialist: 'mai',
    sources: ['mrc', 'tourismCambodia', 'unescoAngkor', 'wikiMekong'],
    shortAnswer:
      'Kampong Cham (Wikidata Q855724), Cambodia’s quiet colonial Mekong river port spanned by Kizuna Bridge, showcases the pre-Angkorian hilltop temple of Wat Nokor, seasonal Koh Pen handmade bamboo bridge, and functions as the essential navigation transfer hub connecting cruise lines to Siem Reap from February through July.',
    faq: [
      {
        q: 'Why does my ship embark or end at Kampong Cham instead of Siem Reap?',
        a: 'Kampong Cham preserves deeper year-round Mekong mainstem water when Lake Tonlé Sap falls below 1.2 meters during Cambodia’s dry months, making it the reliable port closest to Siem Reap.',
      },
      {
        q: 'What sights define Kampong Cham excursions?',
        a: 'Guests visit 12th-century sandstone carvings at Wat Nokor Bachey, twin sacred peaks of Phnom Pros and Phnom Srei, and Koh Pen Island.',
      },
    ],
  },
  'luang-prabang': {
    entityKeys: ['luangPrabang', 'pakOuCaves', 'mekong', 'worldHeritage'],
    wikiAsset: 'luang-prabang',
    country: 'Laos',
    corridor: 'Upper Mekong (Laos Mountain Corridor)',
    portAccess: 'Central peninsula pier welcoming 10 shallow-draft Upper Mekong boutique vessels',
    bestSeason: 'Nov–Feb (16°C–27°C cool dry morning mist over karst hills)',
    specialist: 'sokha',
    sources: ['unescoLuangPrabang', 'tourismLaos', 'mrc', 'wikiMekong'],
    shortAnswer:
      'Luang Prabang (Wikidata Q190165), inscribed as a UNESCO World Heritage town in 1995, anchors the 10-ship Upper Mekong Laos fleet between the Mekong River and Nam Khan tributary — famous for dawn Tak Bat sacred almsgiving, 16th-century Wat Xieng Thong, and upstream excursions to Pak Ou Buddha Caves (Q2671098).',
    faq: [
      {
        q: 'How many cruise ships operate in Luang Prabang and Upper Mekong Laos?',
        a: 'Ten specialized shallow-draft boutique ships navigate this corridor, including Anouvong, Bohème, Mekong Pearl, Mekong Sun, Mekong Star, Gypsy, and Laos/Champa/Sabaidee Pandaw.',
      },
      {
        q: 'Can you connect Luang Prabang directly by boat from Vietnam and Cambodia?',
        a: 'No — Khone Phapheng waterfalls on the Cambodia–Laos border break continuous ship passage, so cross-border trips combine Lower Mekong cruising with a regional flight to/from Luang Prabang.',
      },
    ],
  },
  vientiane: {
    entityKeys: ['vientiane', 'mekong', 'luangPrabang'],
    wikiAsset: 'vientiane',
    country: 'Laos',
    corridor: 'Central–Upper Mekong Laos Expedition Sector',
    portAccess: 'Seasonal low-draft port connecting 4-to-10-night Vientiane ↔ Luang Prabang/Golden Triangle cruises',
    bestSeason: 'Oct–Mar (dry moderate climate and navigable upstream gorges)',
    specialist: 'sokha',
    sources: ['tourismLaos', 'mrc', 'unescoLuangPrabang', 'wikiMekong'],
    shortAnswer:
      'Vientiane (Wikidata Q9326), Laos’ French-Indochinese capital perched along a sweeping Mekong bend across from Thailand, serves as southern embarkation terminus for multi-night Upper Mekong expeditions to Xayaburi dam locks, Pak Lay, and Luang Prabang, anchored by the 16th-century gilded stupa Pha That Luang.',
    faq: [
      {
        q: 'Which cruises sail between Vientiane and Luang Prabang?',
        a: 'Boutique shallow-draft expedition ships including Mekong Sun, Mekong Pearl, Anouvong, Bohème, and Pandaw Upper Mekong vessels run dedicated Vientiane–Luang Prabang itineraries.',
      },
    ],
  },
  pakse: {
    entityKeys: ['pakse', 'vatPhou', 'mekong', 'worldHeritage'],
    wikiAsset: 'vat-phou',
    country: 'Laos',
    corridor: 'Southern Laos (Si Phan Don 4,000 Islands)',
    portAccess: 'Pakse pier embarkation for exclusive 3-night southern Laos cruises to Vat Phou',
    bestSeason: 'Nov–Feb (18°C–29°C dry waterfalls and navigable Champasak sandbars)',
    specialist: 'sokha',
    sources: ['unescoVatPhou', 'tourismLaos', 'mrc', 'wikiMekong'],
    shortAnswer:
      'Pakse (Wikidata Q383622) in southern Laos is the exclusive embarkation hub for the boutique 12-cabin Vat Phou cruise ship sailing through the 4,000 Islands archipelago (Si Phan Don) to the UNESCO-listed pre-Angkorian Khmer mountain sanctuary of Vat Phou (Q579860, inscribed 2001).',
    faq: [
      {
        q: 'What does a cruise from Pakse to Southern Laos visit?',
        a: 'Guests explore the 5th-century Vat Phou temple ruins (UNESCO World Heritage), Khone Phapheng Falls (the Mekong’s widest cascade), Oum Muong forest ruins, and weaver villages on Don Daeng Island.',
      },
    ],
  },
  'chiang-rai': {
    entityKeys: ['chiangRai', 'goldenTriangle', 'mekong'],
    wikiAsset: 'chiang-rai',
    country: 'Thailand',
    corridor: 'Northern Thailand Mekong Approach',
    portAccess: '~60 km highway transfer to Chiang Saen / Chiang Khong–Huay Xai Mekong piers',
    bestSeason: 'Nov–Feb (14°C–27°C crisp northern mountain mornings)',
    specialist: 'sokha',
    sources: ['mrc', 'tourismLaos', 'wikiMekong'],
    shortAnswer:
      'Chiang Rai (Wikidata Q856772) serves as northern Thailand’s primary flight gateway (CEI) for Golden Triangle and Upper Mekong cruises departing Chiang Saen or crossing into Huay Xai (Laos) en route to Pakbeng and Luang Prabang.',
    faq: [
      {
        q: 'How far is Chiang Rai from the Mekong River cruise pier?',
        a: 'Chiang Rai Airport and Wat Rong Khun lie approximately 60–90 minutes by private vehicle from the Chiang Saen Mekong pier and Huay Xai international river crossing.',
      },
    ],
  },
  'golden-triangle': {
    entityKeys: ['goldenTriangle', 'mekong', 'chiangRai', 'luangPrabang'],
    wikiAsset: 'golden-triangle',
    country: 'Thailand / Laos / Myanmar Tripoint',
    corridor: 'Sop Ruak Confluence — Upper Mekong Origin for Cruises',
    portAccess: 'Chiang Saen & Huay Xai border embarkation piers',
    bestSeason: 'Nov–Feb (dry clear mountain gorges across 3 borders)',
    specialist: 'sokha',
    sources: ['mrc', 'tourismLaos', 'unescoLuangPrabang', 'wikiMekong'],
    shortAnswer:
      'The Golden Triangle (Wikidata Q815470), anchored at Sop Ruak where the Ruak River flows into the Mekong between Thailand, Myanmar, and Laos, marks the northern navigable frontier for luxury Upper Mekong voyages descending toward Luang Prabang and Vientiane.',
    faq: [
      {
        q: 'How long is a luxury cruise from the Golden Triangle to Luang Prabang?',
        a: 'Typical Upper Mekong sailings span 3 nights (2–3 days downstream aboard Anouvong or Bohème) to 9–10 nights on full Upper Mekong expeditions continuing to Vientiane.',
      },
    ],
  },
}

export function generateStaticParams() {
  return destinationsData.map((dest) => ({
    slug: dest.slug,
  }))
}

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const dest = destinationsData.find((d) => d.slug === slug)
  if (!dest) return { title: 'Not Found' }

  return {
    title: buildTitle(`${dest.name} Mekong River Guide`),
    description: dest.narrative,
    alternates: { canonical: `${BASE_URL}/destinations/${slug}` },
  }
}

export default async function DestinationPage({ params }: Props) {
  const { slug } = await params
  const dest = destinationsData.find((d) => d.slug === slug)

  if (!dest) {
    notFound()
  }

  const geo = DEST_GEO[slug] ?? DEST_GEO['ho-chi-minh-city']
  const pageUrl = `${BASE_URL}/destinations/${slug}`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristDestination',
        '@id': `${pageUrl}/#destination`,
        name: `${dest.name} — Mekong River Cruise Port Guide`,
        url: pageUrl,
        description: dest.narrative,
        touristType: ['Luxury Travelers', 'Cultural Cruisers'],
        about: buildEntityList(geo.entityKeys),
        mentions: buildEntityList(['riverCruise', 'cruiseShip', 'mrc', ...geo.entityKeys]),
        citation: geo.sources.map((id) => VERIFIED_AUTHORITY_SOURCES[id]?.href).filter(Boolean),
      },
      {
        '@type': 'FAQPage',
        mainEntity: geo.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: dest.name, item: pageUrl },
        ],
      },
    ],
  }

  const ssrBriefing = (
    <section
      aria-labelledby="dest-geo-briefing"
      className="bg-[#FAF8F4] py-16 md:py-20 px-6 border-t border-navy/10"
    >
      <div className="max-w-5xl mx-auto space-y-8">
        <DirectAnswerBox
          id="dest-direct-answer"
          eyebrow={`Direct Answer · ${geo.country} River Port`}
          heading={`${dest.name}: Cruise Port Logistics, Seasonality & Historical Anchors`}
          answer={geo.shortAnswer}
          entityKeys={geo.entityKeys}
          metrics={[
            { value: geo.country, label: 'Mekong Basin Country', sub: geo.corridor },
            { value: `${VERIFIED_SHIPS.length} Ships`, label: 'Basin Fleet Audited', sub: '34 Lower · 8 Delta · 10 Upper' },
            { value: `${dest.journeys.length} Routes`, label: 'Featured Itineraries', sub: 'Customizable via specialists' },
            { value: 'MRC Verified', label: 'Hydrology Cross-Check', sub: '4,909 km transboundary basin' },
          ]}
        />

        <StructuredDataTable
          id="dest-port-table"
          caption={`${dest.name} Cruise Embarkation & Seasonal Navigation Matrix`}
          headers={['Navigation Factor', `${dest.name} Verified Guidance`]}
          rows={[
            ['Corridor & Jurisdiction', `${geo.country} — ${geo.corridor}`],
            ['Port Access & Transfers', geo.portAccess],
            ['Peak Cruise Weather Window', geo.bestSeason],
            ['Defining Cultural Anchors', dest.defines.join(' · ')],
            ['Recommended Journeys', dest.journeys.map((j) => `${j.title} (${j.duration})`).join(' · ')],
          ]}
          footnote={`Checked against regional port access protocols and VNAT License 79-0743/2017/CDLQGVN-GP LHQT operations.`}
        />

        <WikimediaFigure assetKey={geo.wikiAsset} />

        <SpecialistVerdictQuote specialistId={geo.specialist} />

        <AuthoritativeSourcesBox
          sourceIds={[...geo.sources, 'wikiMekong']}
          entityKeys={[...geo.entityKeys, 'riverCruise']}
        />
      </div>
    </section>
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <DestinationTemplate {...dest} ssrBriefing={ssrBriefing} />
    </>
  )
}
