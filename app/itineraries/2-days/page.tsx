import { Metadata } from "next"
import { TwoDaysClient } from "./page-client"
import { ITINERARY_GEO_CONFIG, buildPageGeoJsonLd } from "@/lib/country-itinerary-geo"
import { PageGeoBriefing } from "@/components/page-geo-briefing"
import { ShortAnswer } from "@/components/short-answer"
import { SHORT_ANSWERS } from "@/lib/short-answers"

export const metadata: Metadata = {
  title: "2-Day Mekong River Pulse Cruise",
  alternates: { canonical: "https://www.mekongrivercruise.com/itineraries/2-days" },
  keywords: [
    '2 days Mekong cruise',
    'overnight Mekong cruise',
    'Mekong Delta 2 day 1 night',
    'luxury overnight boat Mekong',
    'Can Tho 2 day tour',
    'Cai Rang floating market overnight',
    'Mekong delta weekend getaway',
    'private overnight sampan Mekong',
    '2 day Vietnam river cruise'
],
  description: "Sail overnight through the Mekong Delta from Saigon to Can Tho, pairing a quiet river evening with Cai Rang's dawn floating market.",
}

const geoCfg = ITINERARY_GEO_CONFIG["2-days"]
const jsonLd = buildPageGeoJsonLd(geoCfg)

export default function TwoDaysPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <TwoDaysClient ssrBriefing={<PageGeoBriefing config={geoCfg} sectionId="itinerary-2days-briefing" />}
        ssrShortAnswer={<ShortAnswer {...SHORT_ANSWERS["2-days"]} id="itinerary-2days-briefing-short" briefingHref="#itinerary-2days-briefing-heading" />} />
    </>
  )
}
