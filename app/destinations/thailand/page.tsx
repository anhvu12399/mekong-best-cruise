import type { Metadata } from 'next'
import { buildTitle } from "@/lib/seo"
import ThailandClient from './page-client'
import { COUNTRY_GEO_CONFIG, buildPageGeoJsonLd } from '@/lib/country-itinerary-geo'
import { PageGeoBriefing } from '@/components/page-geo-briefing'
import { ShortAnswer } from "@/components/short-answer"
import { SHORT_ANSWERS } from "@/lib/short-answers"

const BASE_URL = 'https://www.mekongrivercruise.com'
const PAGE_URL = `${BASE_URL}/destinations/thailand`

export const metadata: Metadata = {
  title: buildTitle("Thailand Mekong River Cruise | Chiang Rai & Golden Triangle"),
  description:
    'Discover northern Thailand\'s Mekong River by luxury cruise. Explore Chiang Rai, the Golden Triangle, opium-free hill-tribe villages, and serene jungle riverscapes.',
  keywords: [
    'Thailand Mekong cruise',
    'Golden Triangle river cruise',
    'Chiang Rai Mekong boat tour',
    'Isan river cruise',
    'Nakhon Phanom boat tour',
    'Thailand Laos border cruise',
    'Upper Mekong expedition Thailand',
    'luxury boat Golden Triangle',
    'Mekong river cruise Thailand',
    'Chiang Saen river cruise',
    'Thailand off the beaten path',
    'Mekong slow travel Thailand'
],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: 'Thailand Mekong River Cruise | Mekong River Cruise',
    description: 'Explore Chiang Rai and the legendary Golden Triangle on a bespoke luxury Mekong River cruise through northern Thailand.',
    images: [{ url: '/images/dest_thailand.avif', width: 1200, height: 630, alt: 'Chiang Rai Golden Triangle Mekong Cruise' }],
  },
}

const geoCfg = COUNTRY_GEO_CONFIG.thailand
const jsonLd = buildPageGeoJsonLd(geoCfg)

export default function ThailandPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ThailandClient ssrBriefing={<PageGeoBriefing config={geoCfg} sectionId="thailand-briefing" />}
        ssrShortAnswer={<ShortAnswer {...SHORT_ANSWERS["thailand"]} id="thailand-briefing-short" briefingHref="#thailand-briefing-heading" />} />
    </>
  )
}
