import type { Metadata } from 'next'
import { buildTitle } from "@/lib/seo"
import CambodiaClient from './page-client'
import { COUNTRY_GEO_CONFIG, buildPageGeoJsonLd } from '@/lib/country-itinerary-geo'
import { PageGeoBriefing } from '@/components/page-geo-briefing'
import { ShortAnswer } from "@/components/short-answer"
import { SHORT_ANSWERS } from "@/lib/short-answers"

const BASE_URL = 'https://www.mekongrivercruise.com'
const PAGE_URL = `${BASE_URL}/destinations/cambodia`

export const metadata: Metadata = {
  title: buildTitle("Cambodia Mekong River Cruise | Angkor Wat & Phnom Penh"),
  description:
    'Sail the Mekong through Cambodia on a luxury river cruise. Explore Angkor Wat, Phnom Penh\'s Silver Pagoda, the floating villages of Tonle Sap Lake, and the ancient Khmer civilization.',
  keywords: [
    'Cambodia Mekong cruise',
    'Siem Reap to Phnom Penh boat',
    'Tonle Sap luxury cruise',
    'Angkor Wat river cruise',
    'Phnom Penh sunset cruise',
    'Cambodia river expedition',
    'luxury boat Cambodia',
    'Mekong river cruise Cambodia',
    'Kompong Khleang floating village',
    'Tonle Sap biosphere tour',
    'Cambodia slow travel',
    'Siem Reap boat tour',
    'Phnom Penh to Siem Reap ferry alternative',
    'Cambodia premium river cruise',
    'Khmer empire river journey'
],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: 'Cambodia Mekong Cruise | Mekong River Cruise',
    description: 'Explore Angkor Wat, Phnom Penh, and the floating villages of Tonle Sap on a bespoke luxury Mekong river cruise through Cambodia.',
    images: [{ url: '/images/dest_cambodia.avif', width: 1200, height: 630, alt: 'Cambodia Mekong Cruise — Angkor Wat' }],
  },
}

const geoCfg = COUNTRY_GEO_CONFIG.cambodia
const jsonLd = buildPageGeoJsonLd(geoCfg)

export default function CambodiaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CambodiaClient ssrBriefing={<PageGeoBriefing config={geoCfg} sectionId="cambodia-briefing" />}
        ssrShortAnswer={<ShortAnswer {...SHORT_ANSWERS["cambodia"]} id="cambodia-briefing-short" briefingHref="#cambodia-briefing-heading" />} />
    </>
  )
}
