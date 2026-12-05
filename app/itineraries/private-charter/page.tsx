import type { Metadata } from 'next'
import { buildTitle } from "@/lib/seo"
import { PrivateCharterClient } from './page-client'
import { Header } from "@/components/header"
import { ITINERARY_GEO_CONFIG, buildPageGeoJsonLd } from '@/lib/country-itinerary-geo'
import { PageGeoBriefing } from '@/components/page-geo-briefing'
import { ShortAnswer } from "@/components/short-answer"
import { SHORT_ANSWERS } from "@/lib/short-answers"

const BASE_URL = 'https://www.mekongrivercruise.com'
const PAGE_URL = `${BASE_URL}/itineraries/private-charter`

export const metadata: Metadata = {
  title: buildTitle("Private Mekong River Cruise Charter | Bespoke Luxury"),
  keywords: [
    'private Mekong charter',
    'charter a boat Mekong river',
    'Mekong luxury yacht charter',
    'private river cruise Southeast Asia',
    'exclusive use Mekong cruise',
    'family Mekong charter',
    'corporate retreat Mekong cruise',
    'bespoke private boat Vietnam',
    'custom Mekong itinerary'
  ],
  description: 'Absolute privacy and unscripted freedom. Claim an entire luxury vessel for your family or inner circle, with a dedicated crew and bespoke itinerary.',
  alternates: { canonical: PAGE_URL },
}

const geoCfg = ITINERARY_GEO_CONFIG['private-charter']
const jsonLd = buildPageGeoJsonLd(geoCfg)

export default function PrivateCharterItinerary() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <PrivateCharterClient ssrShortAnswer={<ShortAnswer {...SHORT_ANSWERS["private-charter"]} id="private-charter-short" briefingHref="#itinerary-charter-briefing-heading" />} />
        <PageGeoBriefing config={geoCfg} sectionId="itinerary-charter-briefing" />
      </main>
    </>
  )
}
