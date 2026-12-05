import { Metadata } from "next"
import { buildTitle } from "@/lib/seo"
import { VietnamCambodiaClient } from "./page-client"
import { Header } from "@/components/header"
import { ITINERARY_GEO_CONFIG } from "@/lib/country-itinerary-geo"
import { PageGeoBriefing } from "@/components/page-geo-briefing"
import { buildEntityList, VERIFIED_AUTHORITY_SOURCES } from "@/lib/entity-grounding"
import { ShortAnswer } from "@/components/short-answer"
import { SHORT_ANSWERS } from "@/lib/short-answers"

const BASE_URL = 'https://www.mekongrivercruise.com'
const PAGE_URL = `${BASE_URL}/itineraries/vietnam-cambodia`

export const metadata: Metadata = {
  title: buildTitle("Vietnam to Cambodia Mekong River Cruise | 7-Night Route"),
  keywords: [
    'Vietnam to Cambodia cruise itinerary',
    'Ho Chi Minh to Siem Reap boat',
    '7 night Mekong cruise',
    '8 day Mekong river cruise',
    'luxury cross border cruise',
    'Mekong expedition Vietnam Cambodia',
    'Siem Reap to Saigon river journey',
    'best Vietnam Cambodia cruise',
    'Mekong downstream cruise',
    'Mekong upstream cruise',
    'comprehensive Mekong river tour'
  ],
  description: "A 7-8 day luxury pilgrimage connecting the Mekong Delta to Angkor Wat. Experience deep spiritual connection, private masses, and meditative travel.",
  alternates: { canonical: PAGE_URL },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'TouristTrip',
      '@id': `${PAGE_URL}/#trip`,
      name: 'Vietnam to Cambodia Mekong River Cruise (7–8 Days)',
      description: 'A 7-8 day luxury river voyage connecting Ho Chi Minh City, the Mekong Delta, Phnom Penh, and Angkor Wat (Siem Reap). Curated by licensed Indochina specialists.',
      touristType: ['Luxury Travelers', 'Couples', 'Active Seniors', 'Culture Enthusiasts'],
      about: buildEntityList(ITINERARY_GEO_CONFIG['vietnam-cambodia'].entityKeys),
      mentions: buildEntityList(['riverCruise', 'cruiseShip', 'mrc', 'canTho', 'saDec']),
      citation: [
        VERIFIED_AUTHORITY_SOURCES.mrc.href,
        VERIFIED_AUTHORITY_SOURCES.unescoAngkor.href,
        VERIFIED_AUTHORITY_SOURCES.vnat.href,
      ],
      itinerary: [
        { '@type': 'TouristAttraction', name: 'My Tho Port & Tien River' },
        { '@type': 'TouristAttraction', name: 'Cai Be Floating Market' },
        { '@type': 'TouristAttraction', name: 'Sa Dec Ancient Town & Marguerite Duras House' },
        { '@type': 'TouristAttraction', name: 'Tan Chau Silk Island' },
        { '@type': 'TouristAttraction', name: 'Phnom Penh Royal Palace & Silver Pagoda' },
        { '@type': 'TouristAttraction', name: 'Oudong Mountain Buddhist Monastery' },
        { '@type': 'TouristAttraction', name: 'Kampong Tralach & Tonle Sap Waterways' },
        { '@type': 'TouristAttraction', name: 'Angkor Wat Temples (Siem Reap)' },
      ],
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'USD',
        lowPrice: '1690',
        highPrice: '14000',
        offerCount: '6',
        availability: 'https://schema.org/InStock',
        validFrom: '2026-01-01',
      },
      provider: {
        '@type': 'TravelAgency',
        name: 'Mekong River Cruise',
        url: BASE_URL,
        parentOrganization: {
          '@type': 'Organization',
          name: 'My Way Luxury Travel LLC',
          url: 'https://www.mywaytravel.com',
          identifier: 'New York DOS ID: 7926729',
        },
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
        { '@type': 'ListItem', position: 2, name: 'Itineraries', item: `${BASE_URL}/cruises` },
        { '@type': 'ListItem', position: 3, name: 'Vietnam to Cambodia', item: PAGE_URL },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}/#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is the classic Vietnam to Cambodia Mekong cruise route and duration?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The definitive Lower Mekong river cruise connects Ho Chi Minh City (Saigon) and Siem Reap (Angkor Wat) across 7 Nights / 8 Days (or 4 Nights for shortened sectors). The journey navigates through the Mekong Delta distributaries (My Tho, Cai Be, Sa Dec, Tan Chau), crosses the international water boundary into Cambodia to explore Phnom Penh and the Oudong monasteries, before traversing Tonle Sap Lake to Siem Reap.',
          },
        },
        {
          '@type': 'Question',
          name: 'Should I choose upstream (Saigon to Siem Reap) or downstream (Siem Reap to Saigon)?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Both directions offer identical shore excursions and cultural immersion. Upstream (Saigon to Siem Reap) builds a slow cinematic crescendo from the bustling urban energy of Vietnam toward the sacred, mystical silence of Angkor Wat. Downstream (Siem Reap to Saigon) is ideal for travelers who prefer starting with intensive temple explorations and winding down with relaxed sundeck cruising through the tranquil coconut canals of the delta.',
          },
        },
        {
          '@type': 'Question',
          name: 'How much does a 7 to 8-day Vietnam to Cambodia luxury Mekong cruise cost?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'All-inclusive twin-share fares range from $1,690 to $3,200 per guest aboard authentic boutique heritage vessels (such as Pandaw and Toum Tiou II), from $3,500 to $6,500 on luxury colonial ships (The Jahan and Jayavarman), and up to $9,800 to $14,000+ on ultra-luxury all-suite vessels (Aqua Mekong and Scenic Spirit). Fares encompass all onboard dining, guided daily shore excursions, local transfers, port fees, and select premium beverages.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does the riverway border crossing and visa process work between Vietnam and Cambodia?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Crossing between Vietnam and Cambodia occurs via the international river checkpoint at Song Tien / Vinh Xuong and Kaam Samnor. The vessel purser collects guests’ passports beforehand and handles all customs and immigration clearances on board while passengers relax in the lounge or enjoy lunch on deck. Travelers require an approved Cambodia e-Visa (Type T) or can obtain a visa on arrival processed by the ship staff.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the best time of year to take a Vietnam to Cambodia river cruise?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The prime cruising window spans from August to April. High-water season (August to November) brings full waterways, flourishing greenery, and allows ships to cruise directly across Tonle Sap Lake into Siem Reap. Dry season (December to April) provides pleasant temperatures, negligible rainfall, and crystal-clear sunrise conditions over Angkor Wat.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which luxury vessels operate the 7–8 day Vietnam-Cambodia route?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Top verified vessels operating this route include Aqua Mekong (ultra-luxury 20-suite design vessel with Michelin-consulted dining), The Jahan (26-cabin British-Indian colonial masterpiece with private balconies), Mekong Jewel (34-suite state-of-the-art eco-luxury ship with sundeck pool and butler service), and Jayavarman (27-stateroom French-Indochinese art-deco boutique vessel).',
          },
        },
        {
          '@type': 'Question',
          name: "What should I know before booking a Mekong River cruise?",
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Book a 7-night Saigon to Siem Reap sailing between August and April, confirm your Cambodia e-Visa, and compare what the fare includes. Most boutique fares cover meals, daily excursions, transfers and port fees; flights, tips and visas usually do not. Authorized specialists such as My Way Luxury Travel LLC (New York DOS ID 7926729) hold live cabin allocations and can confirm inclusions before you pay.",
          },
        },
        {
          '@type': 'Question',
          name: "How do Mekong river cruises compare on price and amenities?",
          acceptedAnswer: {
            '@type': 'Answer',
            text: "On this route, 7-night twin-share fares run from $1,690 on heritage teak vessels to $14,000+ on all-suite ships. Mid-range colonial ships cost $3,500 to $6,500. Higher fares add butler service, private balconies, a sundeck pool and a higher crew-to-guest ratio. Our fleet comparison table lists cabins, staff ratio and starting price for each ship.",
          },
        },
        {
          '@type': 'Question',
          name: "Which Mekong river cruise is best for couples, solo travelers, families or a budget?",
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Couples usually prefer The Jahan or Aqua Mekong for private balconies and quiet dining. Solo travelers should look at Pandaw, which often reduces single supplements. Families do well on larger ships with connecting cabins, such as Mekong Jewel. The lowest fares, from $1,690, are on heritage vessels. Tell a specialist your party and budget and they will shortlist two ships.",
          },
        },
        {
          '@type': 'Question',
          name: "How far is the Saigon to Siem Reap river route and how long does it take?",
          acceptedAnswer: {
            '@type': 'Answer',
            text: "The Saigon to Siem Reap river route is roughly 320 nautical miles (about 590 km). Actual time under way is around 42 hours of cruising spread across 7 nights, along the Tien River, past the Vietnam-Cambodia checkpoint at Vinh Xuong and Kaam Samnor, and across Tonle Sap. Remaining time goes to shore excursions in the delta, Phnom Penh and Angkor.",
          },
        },
        {
          '@type': 'Question',
          name: "Is a Mekong river cruise worth it compared with a land tour?",
          acceptedAnswer: {
            '@type': 'Answer',
            text: "For most travelers, yes. One cabin covers three countries' worth of stops, including Delta markets, Phnom Penh and Angkor Wat, without repacking. Meals and daily excursions are bundled, and ships dock close to villages that coaches reach slowly. A land tour costs less per night but adds hotel changes and long road transfers between Saigon and Siem Reap.",
          },
        },
        {
          '@type': 'Question',
          name: "How do I book a Mekong river cruise from the UK or US?",
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Send your travel month, group size and budget to a licensed specialist, who will return live cabin availability and a written quote. Fares are quoted in US dollars; UK guests pay at the booking-day exchange rate. Book 6 to 9 months ahead for August to November high-water sailings. Use the Consult a Specialist button on this page to start.",
          },
        },
      ],
    },
  ],
}

export default function VietnamCambodiaItineraryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        <VietnamCambodiaClient ssrShortAnswer={<ShortAnswer {...SHORT_ANSWERS["vietnam-cambodia"]} id="vietnam-cambodia-short" briefingHref="#itinerary-vc-briefing-heading" />} />
        <PageGeoBriefing config={ITINERARY_GEO_CONFIG['vietnam-cambodia']} sectionId="itinerary-vc-briefing" />
      </main>
    </>
  )
}
