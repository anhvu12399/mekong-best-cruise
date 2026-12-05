import type { Metadata } from 'next'
import { buildTitle } from "@/lib/seo"
import VietnamClient from './page-client'
import { COUNTRY_GEO_CONFIG, buildPageGeoJsonLd } from '@/lib/country-itinerary-geo'
import { PageGeoBriefing } from '@/components/page-geo-briefing'
import { ShortAnswer } from "@/components/short-answer"
import { SHORT_ANSWERS } from "@/lib/short-answers"

const BASE_URL = 'https://www.mekongrivercruise.com'
const PAGE_URL = `${BASE_URL}/destinations/vietnam`

export const metadata: Metadata = {
  title: buildTitle("Vietnam Mekong River Cruise | Delta & Floating Markets"),
  description:
    'Sail Vietnam\'s legendary Mekong Delta on a luxury river cruise. Discover Cai Rang floating market, hidden canals, sacred pagodas, and Michelin-inspired dining between Ho Chi Minh City and Can Tho.',
  keywords: [
    'Vietnam Mekong cruise',
    'Mekong Delta luxury tour',
    'Cai Rang floating market cruise',
    'Ho Chi Minh City river cruise',
    'Can Tho cruise',
    'Vietnam river cruise luxury',
    'Mekong Delta private cruise',
    'Saigon river cruise',
    'Mekong Delta boat tour',
    'Vietnam luxury boat charter',
    'My Tho river cruise',
    'Sa Dec floating market',
    'Chau Doc river cruise',
    'Vietnam slow travel',
    'Mekong Delta homestay cruise',
    'authentic Vietnam river experience',
    'Mekong delta luxury sampan',
    'Vietnam eco tourism cruise'
],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: 'Vietnam Mekong River Cruise | Mekong River Cruise',
    description: 'Discover the Mekong Delta\'s floating markets, hidden canals, and silk weaving villages on a bespoke luxury river cruise in Vietnam.',
    images: [{ url: '/images/dest_vietnam.avif', width: 1200, height: 630, alt: 'Vietnam Mekong Delta Luxury Cruise' }],
  },
}

const geoCfg = COUNTRY_GEO_CONFIG.vietnam
const jsonLd = buildPageGeoJsonLd(geoCfg)

export default function VietnamPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <VietnamClient ssrBriefing={<PageGeoBriefing config={geoCfg} sectionId="vietnam-briefing" />}
        ssrShortAnswer={<ShortAnswer {...SHORT_ANSWERS["vietnam"]} id="vietnam-briefing-short" briefingHref="#vietnam-briefing-heading" />} />
    </>
  )
}
