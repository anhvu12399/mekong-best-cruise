import type { Metadata } from 'next'
import { buildTitle } from "@/lib/seo"
import LaosClient from './page-client'
import { COUNTRY_GEO_CONFIG, buildPageGeoJsonLd } from '@/lib/country-itinerary-geo'
import { PageGeoBriefing } from '@/components/page-geo-briefing'
import { ShortAnswer } from "@/components/short-answer"
import { SHORT_ANSWERS } from "@/lib/short-answers"

const BASE_URL = 'https://www.mekongrivercruise.com'
const PAGE_URL = `${BASE_URL}/destinations/laos`

export const metadata: Metadata = {
  title: buildTitle("Laos Mekong River Cruise | Luang Prabang & Golden Triangle"),
  description:
    'Cruise the Upper Mekong through Laos on a luxury river journey. Explore the UNESCO heritage city of Luang Prabang, the Golden Triangle, the Pak Ou Buddha Caves, and pristine Laotian villages.',
  keywords: [
    'Laos Mekong cruise',
    'Luang Prabang river cruise',
    'Upper Mekong luxury boat',
    'Slow boat to Luang Prabang',
    'Huay Xai to Luang Prabang cruise',
    'Laos river expedition',
    'Mekong river cruise Laos',
    'Pak Ou caves boat tour',
    'Laos luxury travel',
    'Mekong sunset cruise Luang Prabang',
    'boutique cruise Laos',
    'Laos private boat charter',
    'slow travel Laos',
    'authentic Laos river experience',
    'Vientiane to Luang Prabang cruise'
],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: 'Laos Mekong River Cruise | Mekong River Cruise',
    description: 'Discover Luang Prabang, Vientiane, and the Golden Triangle on a bespoke luxury Mekong cruise through the heart of Laos.',
    images: [{ url: '/images/dest_laos.avif', width: 1200, height: 630, alt: 'Luang Prabang Laos Mekong Cruise' }],
  },
}

const geoCfg = COUNTRY_GEO_CONFIG.laos
const jsonLd = buildPageGeoJsonLd(geoCfg)

export default function LaosPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LaosClient ssrBriefing={<PageGeoBriefing config={geoCfg} sectionId="laos-briefing" />}
        ssrShortAnswer={<ShortAnswer {...SHORT_ANSWERS["laos"]} id="laos-briefing-short" briefingHref="#laos-briefing-heading" />} />
    </>
  )
}
