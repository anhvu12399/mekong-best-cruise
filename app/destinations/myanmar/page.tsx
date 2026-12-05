import type { Metadata } from 'next'
import { buildTitle } from "@/lib/seo"
import MyanmarClient from './page-client'
import { COUNTRY_GEO_CONFIG, buildPageGeoJsonLd } from '@/lib/country-itinerary-geo'
import { PageGeoBriefing } from '@/components/page-geo-briefing'
import { ShortAnswer } from "@/components/short-answer"
import { SHORT_ANSWERS } from "@/lib/short-answers"

const BASE_URL = 'https://www.mekongrivercruise.com'
const PAGE_URL = `${BASE_URL}/destinations/myanmar`

export const metadata: Metadata = {
  title: buildTitle("Myanmar Irrawaddy & Mekong River Cruise | Bagan & Mandalay"),
  description:
    'Sail Myanmar\'s legendary waterways on a luxury river cruise. Discover Bagan\'s ancient temples, Mandalay\'s royal palaces, and the sacred monasteries of the Irrawaddy River.',
  keywords: [
    'Myanmar river cruise',
    'Irrawaddy river cruise',
    'Bagan luxury boat tour',
    'Mandalay to Bagan cruise',
    'Chindwin river expedition',
    'Myanmar luxury travel',
    'Upper Mekong Myanmar',
    'Thanlwin river cruise',
    'Bagan sunset cruise',
    'Myanmar private boat charter',
    'boutique river cruise Myanmar',
    'slow travel Burma'
],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: 'Myanmar Luxury River Cruise | Mekong River Cruise',
    description: 'Discover Bagan\'s 2,000 ancient temples and Mandalay\'s royal courts on a bespoke luxury river cruise through Myanmar.',
    images: [{ url: '/images/dest_myanmar.avif', width: 1200, height: 630, alt: 'Bagan Myanmar Luxury River Cruise' }],
  },
}

const geoCfg = COUNTRY_GEO_CONFIG.myanmar
const jsonLd = buildPageGeoJsonLd(geoCfg)

export default function MyanmarPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <MyanmarClient ssrBriefing={<PageGeoBriefing config={geoCfg} sectionId="myanmar-briefing" />}
        ssrShortAnswer={<ShortAnswer {...SHORT_ANSWERS["myanmar"]} id="myanmar-briefing-short" briefingHref="#myanmar-briefing-heading" />} />
    </>
  )
}
