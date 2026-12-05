import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SHIPS_BY_DESTINATION } from '@/lib/ships-data'
import { VERIFIED_SHIP_MAP } from '@/lib/mekong-catalog'
import ShipsClient from './page-client'
import { buildTitle } from '@/lib/seo'
import { ShortAnswer } from '@/components/short-answer'
import { buildEntityList, VERIFIED_AUTHORITY_SOURCES } from '@/lib/entity-grounding'
import {
  DirectAnswerBox,
  StructuredDataTable,
  SpecialistVerdictQuote,
  WikimediaFigure,
  AuthoritativeSourcesBox,
} from '@/components/geo-blocks'

const BASE_URL = 'https://www.mekongrivercruise.com'

const LABELS: Record<string, string> = {
  vietnam: 'Vietnam',
  cambodia: 'Cambodia',
  laos: 'Laos',
}

type Props = { params: Promise<{ destination: string }> }

export async function generateStaticParams() {
  return ['vietnam', 'cambodia', 'laos'].map(d => ({ destination: d }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { destination } = await params
  const label = LABELS[destination]
  if (!label) return {}
  return {
    title: buildTitle(`${label} Mekong River Cruises | Boutique Ships & Routes`),
    description: `Discover the finest ${label} Mekong river cruise ships. Compare boutique vessels, cabin styles, and bespoke itineraries. No pricing pressure — just expert advice.`,
    alternates: { canonical: `${BASE_URL}/cruises/${destination}` },
    openGraph: {
      url: `${BASE_URL}/cruises/${destination}`,
      title: `${label} Mekong River Cruises`,
      description: `Boutique ships navigating the ${label} Mekong — intimate, curated, and never more than 28 guests.`,
      images: [{ url: SHIPS_BY_DESTINATION[destination]?.heroImage ?? '/images/enhanced_hero_1_sharp_optimized.avif', width: 1200, height: 630 }],
    },
  }
}

const DEST_GROUNDING: Record<string, {
  entityKeys: string[]
  wikiAsset: string
  specialist: 'emily' | 'tom' | 'sokha'
  sources: string[]
  routeSummary: string
}> = {
  vietnam: {
    entityKeys: ['mekongDelta', 'mekong', 'hoChiMinhCity', 'canTho', 'myTho', 'saDec'],
    wikiAsset: 'cai-rang',
    specialist: 'emily',
    sources: ['mrc', 'vnat', 'nsoVietnam'],
    routeSummary: 'Vietnam Mekong Delta sectors run 1–3 nights aboard shallow-draft vessels from Cai Be, Sa Dec, and Can Tho, while 7-night cross-border ships continue to Phnom Penh and Angkor.',
  },
  cambodia: {
    entityKeys: ['tonleSap', 'angkorWat', 'phnomPenh', 'kampongCham', 'siemReap', 'mekong'],
    wikiAsset: 'angkor-wat',
    specialist: 'tom',
    sources: ['mrc', 'unescoAngkor', 'tourismCambodia'],
    routeSummary: 'Cambodia voyages link the Chaktomuk river junction at Phnom Penh to Angkor Wat via Tonlé Sap Lake (Aug–Jan water crossing) or Kampong Cham luxury coach transfers (Feb–Jul dry season).',
  },
  laos: {
    entityKeys: ['luangPrabang', 'pakOuCaves', 'vientiane', 'vatPhou', 'pakse', 'goldenTriangle', 'mekong'],
    wikiAsset: 'luang-prabang',
    specialist: 'sokha',
    sources: ['mrc', 'unescoLuangPrabang', 'unescoVatPhou', 'tourismLaos'],
    routeSummary: 'Laos Upper Mekong expeditions navigate dramatic gorge frontiers from Huay Xai & Chiang Saen through Pakbeng to UNESCO Luang Prabang and southern Si Phan Don (Vat Phou).',
  },
}

export default async function DestinationCruisesPage({ params }: Props) {
  const { destination } = await params
  const data = SHIPS_BY_DESTINATION[destination]
  const label = LABELS[destination]
  if (!data || !label) notFound()

  const cfg = DEST_GROUNDING[destination] ?? DEST_GROUNDING.vietnam
  const pageUrl = `${BASE_URL}/cruises/${destination}`

  const rows = data.ships.map((s) => {
    const vm = VERIFIED_SHIP_MAP[s.id]
    const fare7 = vm?.pricing.sevenNight.from
    const fareShort = vm?.pricing.threeNight.from
    const fareStr = fare7 && fare7 > 0 ? `$${fare7.toLocaleString()}+ (7N)` : fareShort && fareShort > 0 ? `$${fareShort.toLocaleString()}+ (Short)` : 'On Request'
    return [
      s.name,
      `${s.cabins} cabins / ${s.guests} guests`,
      s.style,
      vm ? (vm.hasElevator ? 'Yes (Elevator)' : 'Stairs') : 'Verify per deck',
      fareStr,
    ]
  })

  const faqs = [
    {
      q: `How many Mekong cruise ships operate in ${label}?`,
      a: `This curated fleet directory features ${data.ships.length} active vessels sailing ${label} waterways, spanning capacities from ${Math.min(...data.ships.map((s) => Number(s.guests)))} to ${Math.max(...data.ships.map((s) => Number(s.guests)))} guests.`,
    },
    {
      q: `What routes do ${label} Mekong cruises follow?`,
      a: cfg.routeSummary,
    },
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: `${label} Mekong River Cruises (${data.ships.length} Ships)`,
        url: pageUrl,
        description: data.description,
        about: buildEntityList(cfg.entityKeys),
        mentions: buildEntityList(['riverCruise', 'cruiseShip', 'mrc']),
        citation: cfg.sources.map((id) => VERIFIED_AUTHORITY_SOURCES[id]?.href).filter(Boolean),
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: data.ships.length,
          itemListElement: data.ships.map((s, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: s.name,
            url: `${BASE_URL}/ships/${s.id}`,
          })),
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: 'Cruises', item: `${BASE_URL}/cruises` },
          { '@type': 'ListItem', position: 3, name: `${label} Cruises`, item: pageUrl },
        ],
      },
    ],
  }

  // Short answer: every figure computed from the same ship list the table uses
  const guestCounts = data.ships.map((s) => Number(s.guests)).filter((n) => n > 0)
  const verified = data.ships.map((s) => VERIFIED_SHIP_MAP[s.id]).filter(Boolean)
  const fares7 = verified.map((v) => v!.pricing.sevenNight.from).filter((n) => n > 0)
  const liftCount = verified.filter((v) => v!.hasElevator).length
  const shortAnswerText = [
    `${data.ships.length} ships sail in ${label}, carrying ${Math.min(...guestCounts)} to ${Math.max(...guestCounts)} guests each.`,
    cfg.routeSummary,
    fares7.length ? `Seven-night fares start at about US$${Math.min(...fares7).toLocaleString('en-US')} per person, twin share.` : '',
    liftCount > 0 ? `${liftCount} of them have a passenger elevator.` : 'None of them has a passenger elevator.',
  ]
    .filter(Boolean)
    .join(' ')

  const ssrBriefing = (
    <section key="dest-cruises-briefing" aria-labelledby="dest-cruises-briefing" className="bg-[#FAF8F4] py-16 md:py-20 px-6 border-t border-navy/10">
      <div className="max-w-6xl mx-auto space-y-8">
        <DirectAnswerBox
          id="dest-cruises-direct"
          eyebrow={`Direct Answer · ${label} Fleet Summary`}
          heading={`${label} Mekong River Cruises: ${data.ships.length} Ships Compared`}
          answer={`${data.ships.length} vessels in our curated registry operate in ${label}. ${cfg.routeSummary}`}
          entityKeys={cfg.entityKeys}
        />

        <StructuredDataTable
          id="dest-cruises-matrix"
          caption={`${label} Mekong Cruise Fleet Comparison Table (${data.ships.length} Vessels)`}
          headers={['Vessel', 'Capacity', 'Architectural Style', 'Accessibility', 'Starting USD Tariff']}
          rows={rows}
        />

        <WikimediaFigure assetKey={cfg.wikiAsset} />
        <SpecialistVerdictQuote specialistId={cfg.specialist} />
        <AuthoritativeSourcesBox sourceIds={[...cfg.sources, 'wikiMekong']} entityKeys={cfg.entityKeys} />
      </div>
    </section>
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ShipsClient
        destination={destination}
        ships={data.ships}
        heroImage={data.heroImage}
        description={data.description}
        label={label}
        ssrBriefing={ssrBriefing}
        ssrShortAnswer={
          <ShortAnswer
            question={`Which Mekong cruise ships sail in ${label}?`}
            answer={shortAnswerText}
            id="dest-cruises-short"
            briefingHref="#dest-cruises-direct-heading"
          />
        }
      />
    </>
  )
}
