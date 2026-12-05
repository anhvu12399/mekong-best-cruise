import { Metadata } from "next"
import { AboutUsClient } from "./page-client"
import { TRUST_GEO_CONFIG, buildPageGeoJsonLd } from "@/lib/country-itinerary-geo"
import { PageGeoBriefing } from "@/components/page-geo-briefing"
import { ShortAnswer } from "@/components/short-answer"
import { SHORT_ANSWERS } from "@/lib/short-answers"

export const metadata: Metadata = {
  title: "About Us",
  alternates: { canonical: "https://www.mekongrivercruise.com/about-us" },
  keywords: [
    'about Mekong River Cruise',
    'Mekong river travel experts',
    'luxury travel agency Southeast Asia',
    'Mekong cruise specialists',
    'bespoke tour operator Vietnam',
    'sustainable travel Mekong',
    'our story Mekong River Cruise',
    'trusted Mekong operator'
],
  description: "We don't sell generic tours. We craft bespoke journeys through trusted cruise partners with local specialist guidance. Discover our story and philosophy.",
}

const geoCfg = TRUST_GEO_CONFIG["about-us"]
const jsonLd = buildPageGeoJsonLd(geoCfg)

export default function AboutUsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AboutUsClient ssrBriefing={<PageGeoBriefing config={geoCfg} sectionId="aboutus-briefing" />}
        ssrShortAnswer={<ShortAnswer {...SHORT_ANSWERS["about-us"]} id="aboutus-briefing-short" briefingHref="#aboutus-briefing-heading" />} />
    </>
  )
}
