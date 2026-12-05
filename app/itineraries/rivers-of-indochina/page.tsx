import { Metadata } from "next"
import { buildTitle } from "@/lib/seo"
import { RiversOfIndochinaClient } from "./page-client"
import { Header } from "@/components/header"
import { ITINERARY_GEO_CONFIG, buildPageGeoJsonLd } from "@/lib/country-itinerary-geo"
import { PageGeoBriefing } from "@/components/page-geo-briefing"
import { ShortAnswer } from "@/components/short-answer"
import { SHORT_ANSWERS } from "@/lib/short-answers"

const BASE_URL = 'https://www.mekongrivercruise.com'
const PAGE_URL = `${BASE_URL}/itineraries/rivers-of-indochina`

export const metadata: Metadata = {
  title: buildTitle("Rivers of Indochina | 15-Day Mekong River Cruise Tour"),
  keywords: [
    'Rivers of Indochina',
    'Vietnam Cambodia Laos grand tour',
    'Red River Hanoi',
    'Perfume River Hue',
    'Thu Bon Hoi An',
    'Mekong Delta Phnom Penh',
    'Angkor Wat Siem Reap',
    'Luang Prabang Golden Triangle',
    'cross border Indochina private tour'
  ],
  description: "An extraordinary 15-day private journey connecting the great rivers of Vietnam, Cambodia, and Laos. Traces the water from the Red River to the Mekong Delta, Tonle Sap, and the Upper Mekong gorges.",
  alternates: { canonical: PAGE_URL },
}

const geoCfg = ITINERARY_GEO_CONFIG["rivers-of-indochina"]
const jsonLd = buildPageGeoJsonLd(geoCfg)

export default function RiversOfIndochinaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <RiversOfIndochinaClient ssrShortAnswer={<ShortAnswer {...SHORT_ANSWERS["rivers-of-indochina"]} id="rivers-of-indochina-short" briefingHref="#itinerary-indochina-briefing-heading" />} />
        <PageGeoBriefing config={geoCfg} sectionId="itinerary-indochina-briefing" />
      </main>
    </>
  )
}
