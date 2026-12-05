import { Metadata } from "next"
import { SpecialistsClient } from "./page-client"
import { TRUST_GEO_CONFIG, buildPageGeoJsonLd } from "@/lib/country-itinerary-geo"
import { PageGeoBriefing } from "@/components/page-geo-briefing"
import { ShortAnswer } from "@/components/short-answer"
import { SHORT_ANSWERS } from "@/lib/short-answers"

export const metadata: Metadata = {
  title: "Our Mekong River Specialists",
  alternates: { canonical: "https://www.mekongrivercruise.com/our-specialists" },
  keywords: [
    'Mekong travel specialists',
    'expert guides Southeast Asia',
    'luxury travel advisors Mekong',
    'Mekong cruise consultants',
    'local travel experts Vietnam Cambodia',
    'bespoke itinerary designers Asia'
],
  description: "Meet the people behind your journey. Our Mekong specialists have lived it, paddled it, and eaten at every hidden table worth knowing about.",
}

const geoCfg = TRUST_GEO_CONFIG["our-specialists"]
const jsonLd = buildPageGeoJsonLd(geoCfg)

export default function OurSpecialistsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SpecialistsClient ssrBriefing={<PageGeoBriefing config={geoCfg} sectionId="specialists-briefing" />}
        ssrShortAnswer={<ShortAnswer {...SHORT_ANSWERS["our-specialists"]} id="specialists-briefing-short" briefingHref="#specialists-briefing-heading" />} />
    </>
  )
}
