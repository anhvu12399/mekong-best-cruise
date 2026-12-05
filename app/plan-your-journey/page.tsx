import type { Metadata } from "next"
import PlanYourJourneyClient from "./page-client"
import { SITE_URL, VERIFIED_SHIPS } from "@/lib/mekong-catalog"
import { buildTitle } from "@/lib/seo"
import { TRUST_GEO_CONFIG, buildPageGeoJsonLd } from "@/lib/country-itinerary-geo"
import { PageGeoBriefing } from "@/components/page-geo-briefing"
import { ShortAnswer } from "@/components/short-answer"
import { SHORT_ANSWERS } from "@/lib/short-answers"

export const metadata: Metadata = {
  title: buildTitle("Plan Your Mekong River Cruise — Free Verified Quote"),
  description:
    `Request live cabin availability and verified USD quotes across ${VERIFIED_SHIPS.length} active Mekong River cruise vessels. Only your name and email are required; Ho Chi Minh City specialists reply within 24 hours.`,
  alternates: { canonical: `${SITE_URL}/plan-your-journey` },
  openGraph: {
    url: `${SITE_URL}/plan-your-journey`,
    title: "Plan Your Mekong River Cruise — Free Verified Quote",
    description:
      `Check live cabin availability and verified tariffs across ${VERIFIED_SHIPS.length} Lower Mekong, Delta, and Laos ships with our local Ho Chi Minh City specialists.`,
  },
}

const geoCfg = TRUST_GEO_CONFIG["plan-your-journey"]
const baseGeo = buildPageGeoJsonLd(geoCfg)["@graph"]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      name: "Plan Your Mekong River Cruise",
      url: `${SITE_URL}/plan-your-journey`,
      mainEntity: { "@id": `${SITE_URL}/#organization` },
      about: (baseGeo[0] as Record<string, unknown>).about,
      mentions: (baseGeo[0] as Record<string, unknown>).mentions,
      citation: (baseGeo[0] as Record<string, unknown>).citation,
    },
    ...baseGeo.slice(1),
  ],
}

export default function PlanYourJourneyPage() {
  const shipOptions = VERIFIED_SHIPS.map((s) => ({
    slug: s.slug,
    name: s.name,
    operator: s.operator,
    corridor: s.corridorLabel,
    sevenNightFrom: s.pricing.sevenNight.from > 0 ? s.pricing.sevenNight.from : (s.pricing.fourNight.from || s.pricing.threeNight.from),
    tariffTag:
      s.pricing.sevenNight.from > 0
        ? "7N"
        : s.corridor === "mekong-delta"
          ? "1–2N"
          : "2–3N",
  }))

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PlanYourJourneyClient
        shipOptions={shipOptions}
        ssrBriefing={<PageGeoBriefing config={geoCfg} sectionId="plan-journey-briefing" />}
        ssrShortAnswer={<ShortAnswer {...SHORT_ANSWERS["plan-your-journey"]} id="plan-journey-briefing-short" briefingHref="#plan-journey-briefing-heading" />}
      />
    </>
  )
}
