import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SHIPS_BY_STYLE } from '@/lib/ships-data'
import { VERIFIED_SHIP_MAP } from '@/lib/mekong-catalog'
import ShipsClient from '@/app/cruises/[destination]/page-client'
import { buildTitle } from '@/lib/seo'
import { buildEntityList, VERIFIED_AUTHORITY_SOURCES } from '@/lib/entity-grounding'
import {
  DirectAnswerBox,
  StructuredDataTable,
  SpecialistVerdictQuote,
  WikimediaFigure,
  AuthoritativeSourcesBox,
} from '@/components/geo-blocks'

const BASE_URL = 'https://www.mekongrivercruise.com'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return Object.keys(SHIPS_BY_STYLE).map(s => ({ slug: s }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const data = SHIPS_BY_STYLE[slug]
  if (!data) return {}
  
  return {
    title: buildTitle(data.title),
    description: data.description,
    alternates: { canonical: `${BASE_URL}/cruises/styles/${slug}` },
    openGraph: {
      url: `${BASE_URL}/cruises/styles/${slug}`,
      title: `${data.title} | Mekong River Cruises`,
      description: data.description,
      images: [{ url: data.heroImage, width: 1200, height: 630 }],
    },
  }
}

export default async function StyleCruisesPage({ params }: Props) {
  const { slug } = await params
  const data = SHIPS_BY_STYLE[slug]
  if (!data) notFound()

  const label = data.title.replace(' Cruises', '')
  const pageUrl = `${BASE_URL}/cruises/styles/${slug}`
  const rows = data.ships.map((s) => {
    const vm = VERIFIED_SHIP_MAP[s.id]
    const fare7 = vm?.pricing.sevenNight.from
    const fareShort = vm?.pricing.threeNight.from
    const fareStr = fare7 && fare7 > 0 ? `$${fare7.toLocaleString()}+ (7N)` : fareShort && fareShort > 0 ? `$${fareShort.toLocaleString()}+ (Short)` : 'Private Charter / Quote'
    return [
      s.name,
      `${s.cabins} cabins / ${s.guests} guests`,
      s.style,
      vm ? (vm.hasElevator ? 'Yes (Elevator)' : 'Stairs') : 'Verify per ship',
      fareStr,
    ]
  })

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: data.title,
        url: pageUrl,
        description: data.description,
        about: buildEntityList(['riverCruise', 'cruiseShip', 'mekong', 'mekongDelta']),
        mentions: buildEntityList(['tonleSap', 'angkorWat', 'phnomPenh', 'luangPrabang', 'hoChiMinhCity']),
        citation: [
          VERIFIED_AUTHORITY_SOURCES.mrc.href,
          VERIFIED_AUTHORITY_SOURCES.vnat.href,
          VERIFIED_AUTHORITY_SOURCES.unescoAngkor.href,
        ],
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
        mainEntity: [
          {
            '@type': 'Question',
            name: `Which ships belong to the ${label} category on the Mekong River?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `${data.ships.length} ships operate under the ${label} category (${data.ships.map((s) => s.name).join(', ')}), featuring capacities between ${Math.min(...data.ships.map((s) => Number(s.guests)))} and ${Math.max(...data.ships.map((s) => Number(s.guests)))} guests.`,
            },
          },
          {
            '@type': 'Question',
            name: `What does ${label} Mekong cruising include?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: data.description,
            },
          },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: 'Cruises', item: `${BASE_URL}/cruises` },
          { '@type': 'ListItem', position: 3, name: data.title, item: pageUrl },
        ],
      },
    ],
  }

  const ssrBriefing = (
    <section aria-labelledby="style-cruises-briefing" className="bg-[#FAF8F4] py-16 md:py-20 px-6 border-t border-navy/10">
      <div className="max-w-6xl mx-auto space-y-8">
        <DirectAnswerBox
          id="style-cruises-direct"
          eyebrow={`Direct Answer · ${label} Fleet`}
          heading={`${data.title}: ${data.ships.length} Ships, Capacities & Tariff Matrix`}
          answer={`${data.description} Our audited registry lists ${data.ships.length} ${label.toLowerCase()} vessels holding ${data.ships.reduce((a, b) => a + Number(b.cabins), 0)} combined suites/cabins.`}
          entityKeys={['riverCruise', 'cruiseShip', 'mekong', 'mekongDelta', 'tonleSap']}
        />

        <StructuredDataTable
          id="style-cruises-matrix"
          caption={`${data.title} Side-by-Side Comparison (${data.ships.length} Vessels)`}
          headers={['Ship', 'Capacity', 'Vessel Style', 'Elevator Access', 'Starting USD Tariff']}
          rows={rows}
        />

        <WikimediaFigure assetKey="mekong-sunset" />
        <SpecialistVerdictQuote specialistId="emily" />
        <AuthoritativeSourcesBox sourceIds={['mrc', 'vnat', 'unescoAngkor', 'wikiMekong']} entityKeys={['mekong', 'riverCruise', 'cruiseShip']} />
      </div>
    </section>
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ShipsClient
        destination={slug}
        ships={data.ships}
        heroImage={data.heroImage}
        description={data.description}
        label={label}
        ssrBriefing={ssrBriefing}
      />
    </>
  )
}
