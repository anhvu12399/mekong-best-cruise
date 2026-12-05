import { Metadata } from "next"
import { buildTitle } from "@/lib/seo"
import { FullMekongStoryClient } from "./page-client"
import { Header } from "@/components/header"
import { ITINERARY_GEO_CONFIG, buildPageGeoJsonLd } from "@/lib/country-itinerary-geo"
import { PageGeoBriefing } from "@/components/page-geo-briefing"
import { buildEntityList, VERIFIED_AUTHORITY_SOURCES } from "@/lib/entity-grounding"
import { ShortAnswer } from "@/components/short-answer"
import { SHORT_ANSWERS } from "@/lib/short-answers"

const BASE_URL = 'https://www.mekongrivercruise.com'
const PAGE_URL = `${BASE_URL}/itineraries/full-mekong-story`

export const metadata: Metadata = {
  title: buildTitle("10-Day Vietnam & Laos Mekong River Cruise | Full Story"),
  keywords: [
    '10 day Mekong journey',
    'Vietnam to Laos river tour',
    'Ho Chi Minh to Golden Triangle',
    'cross border Mekong cruise',
    'Mekong Delta and Luang Prabang',
    'custom Mekong river itinerary',
    'luxury overland Vietnam Laos'
  ],
  description: "A comprehensive 10-day private journey tracking the Mekong River from the flat green delta in Southern Vietnam to the mountainous borderlands of Laos.",
  alternates: { canonical: PAGE_URL },
}

const geoCfg = ITINERARY_GEO_CONFIG["full-mekong-story"]
const baseGeoGraph = buildPageGeoJsonLd(geoCfg)["@graph"]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'TouristTrip',
      '@id': `${PAGE_URL}/#trip`,
      name: 'The Full Mekong Story (10-Day Vietnam & Laos Expedition)',
      description: 'A 10-day luxury cross-border journey exploring both the Lower Mekong Delta and the mystical Upper Mekong river gorges in Luang Prabang, Laos.',
      touristType: ['Luxury Explorers', 'Cultural Travelers', 'Photographers'],
      about: buildEntityList(geoCfg.entityKeys),
      mentions: buildEntityList(['riverCruise', 'cruiseShip', 'mrc']),
      citation: [VERIFIED_AUTHORITY_SOURCES.mrc.href, VERIFIED_AUTHORITY_SOURCES.unescoLuangPrabang.href],
      itinerary: [
        { '@type': 'TouristAttraction', name: 'Ho Chi Minh City & Saigon River' },
        { '@type': 'TouristAttraction', name: 'Mekong Delta Channels & Cai Rang Market' },
        { '@type': 'TouristAttraction', name: 'Luang Prabang UNESCO World Heritage Center' },
        { '@type': 'TouristAttraction', name: 'Pak Ou Sacred Caves' },
        { '@type': 'TouristAttraction', name: 'Kuang Si Waterfalls & Golden Triangle' },
      ],
      offers: {
        '@type': 'Offer',
        priceCurrency: 'USD',
        price: '3450',
        availability: 'https://schema.org/InStock',
        validFrom: '2026-01-01',
      },
      provider: {
        '@type': 'TravelAgency',
        name: 'Mekong River Cruise',
        url: BASE_URL,
      },
    },
    ...baseGeoGraph.slice(1),
  ],
}

export default function FullMekongStoryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        <FullMekongStoryClient ssrShortAnswer={<ShortAnswer {...SHORT_ANSWERS["full-mekong-story"]} id="full-mekong-story-short" briefingHref="#itinerary-fullstory-briefing-heading" />} />
        <PageGeoBriefing config={geoCfg} sectionId="itinerary-fullstory-briefing" />
      </main>
    </>
  )
}
