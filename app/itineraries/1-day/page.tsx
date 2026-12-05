import { Metadata } from "next"
import { OneDayClient } from "./page-client"
import { ITINERARY_GEO_CONFIG, buildPageGeoJsonLd } from "@/lib/country-itinerary-geo"
import { PageGeoBriefing } from "@/components/page-geo-briefing"
import { ShortAnswer } from "@/components/short-answer"
import { SHORT_ANSWERS } from "@/lib/short-answers"

export const metadata: Metadata = {
  title: "1-Day Mindful Mekong Delta Cruise",
  alternates: { canonical: "https://www.mekongrivercruise.com/itineraries/1-day" },
  keywords: [
    '1 day Mekong cruise',
    'Mekong Delta day trip',
    'luxury day cruise Saigon',
    'one day Mekong delta tour',
    'private day boat Mekong',
    'Cai Be floating market day trip',
    'Ben Tre 1 day luxury tour',
    'Ho Chi Minh City river day trip',
    'Mekong sunset day cruise'
],
  description: "A slow-paced, deeply connected 1-day journey from Ho Chi Minh City into the quiet heart of the Mekong Delta.",
}

const geoCfg = ITINERARY_GEO_CONFIG["1-day"]
const jsonLd = buildPageGeoJsonLd(geoCfg)

export default function OneDayPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <OneDayClient ssrBriefing={<PageGeoBriefing config={geoCfg} sectionId="itinerary-1day-briefing" />}
        ssrShortAnswer={<ShortAnswer {...SHORT_ANSWERS["1-day"]} id="itinerary-1day-briefing-short" briefingHref="#itinerary-1day-briefing-heading" />} />
    </>
  )
}
