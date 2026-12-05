import type { Metadata } from 'next'
import { buildTitle } from "@/lib/seo"
import ChinaClient from './page-client'
import { COUNTRY_GEO_CONFIG, buildPageGeoJsonLd } from '@/lib/country-itinerary-geo'
import { PageGeoBriefing } from '@/components/page-geo-briefing'
import { ShortAnswer } from "@/components/short-answer"
import { SHORT_ANSWERS } from "@/lib/short-answers"

const BASE_URL = 'https://www.mekongrivercruise.com'
const PAGE_URL = `${BASE_URL}/destinations/china`

export const metadata: Metadata = {
  title: buildTitle("China Upper Mekong River Cruise | Yunnan Luxury Journeys"),
  description:
    'Embark on a rare luxury cruise through Yunnan Province on the Upper Mekong (Lancang River). Explore Lijiang\'s ancient town, Tiger Leaping Gorge, and the untouched ethnic minority villages of southwest China.',
  keywords: [
    'China Mekong cruise',
    'Lancang river cruise',
    'Yunnan luxury river tour',
    'Tiger Leaping Gorge cruise',
    'Upper Mekong expedition China',
    'Xishuangbanna river cruise',
    'China to Laos boat journey',
    'Mekong source tour',
    'Yunnan slow travel',
    'Lancang Jiang luxury cruise',
    'China boutique river expedition'
],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: 'China Upper Mekong Cruise | Mekong River Cruise',
    description: 'Discover Yunnan\'s Lijiang Ancient Town, Tiger Leaping Gorge, and the Lancang River on an extraordinary luxury cruise through southwest China.',
    images: [{ url: '/images/dest_china.avif', width: 1200, height: 630, alt: 'Yunnan China Upper Mekong Luxury Cruise' }],
  },
}

const geoCfg = COUNTRY_GEO_CONFIG.china
const jsonLd = buildPageGeoJsonLd(geoCfg)

export default function ChinaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ChinaClient ssrBriefing={<PageGeoBriefing config={geoCfg} sectionId="china-briefing" />}
        ssrShortAnswer={<ShortAnswer {...SHORT_ANSWERS["china"]} id="china-briefing-short" briefingHref="#china-briefing-heading" />} />
    </>
  )
}
