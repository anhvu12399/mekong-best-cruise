import type { Metadata } from 'next'
import { buildTitle } from "@/lib/seo"
import DiscoverClient from './page-client'
import { TRUST_GEO_CONFIG, buildPageGeoJsonLd } from '@/lib/country-itinerary-geo'
import { PageGeoBriefing } from '@/components/page-geo-briefing'
import { ShortAnswer } from "@/components/short-answer"
import { SHORT_ANSWERS } from "@/lib/short-answers"

const BASE_URL = 'https://www.mekongrivercruise.com'
const PAGE_URL = `${BASE_URL}/discover`

export const metadata: Metadata = {
  title: buildTitle("Discover the Mekong | River Highlights"),
  description:
    'Explore the lifeblood of Southeast Asia. Discover floating markets, ancient temples, riverside villages, and the authentic pulse of the Mekong River on a luxury cruise.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: 'Discover the Mekong | Mekong River Cruise',
    description: 'Explore floating markets, ancient temples, and riverside villages on a luxury Mekong cruise.',
    images: [{ url: '/images/about-mekong-bg.avif', width: 1200, height: 630, alt: 'Discover the Mekong River' }],
  },
}

const geoCfg = TRUST_GEO_CONFIG.discover
const jsonLd = buildPageGeoJsonLd(geoCfg)

export default function DiscoverPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <DiscoverClient ssrBriefing={<PageGeoBriefing config={geoCfg} sectionId="discover-briefing" />}
        ssrShortAnswer={<ShortAnswer {...SHORT_ANSWERS["discover"]} id="discover-briefing-short" briefingHref="#discover-briefing-heading" />} />
    </>
  )
}
