import type { Metadata } from 'next'
import { buildTitle } from "@/lib/seo"
import CruisesClient from './page-client'
import { VERIFIED_SHIPS } from '@/lib/mekong-catalog'
import { buildEntityList, getFleetBenchmarks, VERIFIED_AUTHORITY_SOURCES } from '@/lib/entity-grounding'
import {
  DirectAnswerBox,
  StructuredDataTable,
  SpecialistVerdictQuote,
  WikimediaFigure,
  AuthoritativeSourcesBox,
} from '@/components/geo-blocks'
import { ShortAnswer } from "@/components/short-answer"
import { SHORT_ANSWERS } from "@/lib/short-answers"

const BASE_URL = 'https://www.mekongrivercruise.com'

export const metadata: Metadata = {
  title: buildTitle("Mekong River Cruises | Luxury Southeast Asia Voyages"),
  description:
    'Discover the finest Mekong River cruises through Vietnam, Cambodia, Laos & beyond. Intimate boutique vessels, bespoke itineraries, and 25 years of river expertise. Book your luxury voyage today.',
  keywords: [
    'Mekong cruise ships',
    'luxury Mekong fleet',
    'best boats on the Mekong',
    'Aqua Mekong',
    'Jayavarman',
    'Mekong Jewel',
    'Victoria Mekong',
    'Heritage Line',
    'Pandaw cruises',
    'compare Mekong cruises',
    'Mekong river cruise reviews',
    'top rated Mekong cruises',
    '5 star Mekong ships'
],
  alternates: {
    canonical: `${BASE_URL}/cruises`,
  },
  openGraph: {
    url: `${BASE_URL}/cruises`,
    title: 'Mekong River Cruises | Luxury Riverboat Voyages',
    description:
      'Boutique cruises on the legendary Mekong River. Explore Vietnam, Cambodia, Laos and more with never more than 28 guests aboard.',
    images: [{ url: '/images/enhanced_hero_1_sharp_optimized.avif', width: 1200, height: 630, alt: 'Mekong River Cruise' }],
  },
}

const bench = getFleetBenchmarks()

const cruiseFaqs = [
  {
    q: 'How many verified ships sail the Mekong River in 2026–2027?',
    a: `Our verified registry indexes ${bench.totalShips} ships totaling ${bench.totalCabins.toLocaleString()} cabins across three corridors: ${bench.lowerCount} ships on the Lower Mekong (Vietnam–Cambodia), ${bench.deltaCount} Vietnam Mekong Delta overnight vessels, and ${bench.upperCount} shallow-draft Laos Upper Mekong expedition ships.`,
  },
  {
    q: 'Which Mekong River cruise vessels include an elevator?',
    a: `Only ${bench.elevatorCount} of ${bench.totalShips} vessels (${bench.elevatorPctFleet}% fleet-wide) include passenger elevators connecting guest decks: Scenic Spirit, Viking Saigon, Viking Tonle, Victoria Mekong, APT Mekong Serenity, Mekong Jewel, and Mekong Navigator.`,
  },
  {
    q: 'What is the average capacity and price of a luxury Mekong cruise ship?',
    a: `The verified fleet averages ${bench.avgGuests} guests per vessel (from 4-guest private Delta sampans up to 124-guest expedition vessels), with 7-night Lower Mekong twin-share fares ranging from US$${bench.min7N.toLocaleString()} to US$${bench.max7N.toLocaleString()}+ (median US$${bench.median7N.toLocaleString()}).`,
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'TouristTrip',
      '@id': `${BASE_URL}/cruises/#trip`,
      name: `Mekong River Cruise Fleet (${bench.totalShips} Verified Ships)`,
      description:
        `Luxury boutique river cruises along the Mekong River through Vietnam, Cambodia, Laos, Thailand, Myanmar and China across ${bench.totalShips} verified ships.`,
      url: `${BASE_URL}/cruises`,
      touristType: ['Luxury Traveler', 'Cultural Tourist', 'Adventure Traveler'],
      about: buildEntityList(['mekong', 'riverCruise', 'cruiseShip', 'mekongDelta', 'tonleSap']),
      mentions: buildEntityList(['hoChiMinhCity', 'phnomPenh', 'angkorWat', 'luangPrabang', 'canTho', 'vatPhou', 'mrc']),
      citation: [
        VERIFIED_AUTHORITY_SOURCES.mrc.href,
        VERIFIED_AUTHORITY_SOURCES.unescoAngkor.href,
        VERIFIED_AUTHORITY_SOURCES.vnat.href,
      ],
      itinerary: {
        '@type': 'ItemList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Vietnam Mekong Delta' },
          { '@type': 'ListItem', position: 2, name: 'Cambodia & Angkor' },
          { '@type': 'ListItem', position: 3, name: 'Laos River Exploration' },
        ],
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: cruiseFaqs.map((f) => ({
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
      ],
    },
  ],
}

export default function CruisesPage() {
  const ssrBriefing = (
    <section aria-labelledby="cruises-fleet-briefing" className="bg-[#FAF8F4] py-16 md:py-20 px-6 border-t border-navy/10">
      <div className="max-w-6xl mx-auto space-y-8">
        <DirectAnswerBox
          id="cruises-direct-answer"
          eyebrow={`Direct Answer · All ${VERIFIED_SHIPS.length} Active Mekong Cruise Ships`}
          heading="Comparing Mekong Cruise Vessels Across Vietnam, Cambodia & Laos"
          answer={`Our fleet directory covers all ${bench.totalShips} verified active vessels operating across the Mekong basin (${bench.totalCabins.toLocaleString()} cabins; mean ${bench.avgGuests} guests per ship). Lower Mekong cross-border itineraries (7N median US$${bench.median7N.toLocaleString()}) operate between Ho Chi Minh City and Siem Reap, while shallow-draft Delta barges (1–3N from US$195) and Upper Mekong Laos ships (2–10N) access gorges and canals off-limits to larger ships.`}
          entityKeys={['mekong', 'riverCruise', 'cruiseShip', 'mekongDelta', 'tonleSap']}
          metrics={[
            { value: `${bench.totalShips} Ships`, label: 'Active Mekong Fleet', sub: `${bench.totalCabins.toLocaleString()} total cabins` },
            { value: `${bench.avgGuests} Guests`, label: 'Mean Ship Size', sub: 'Range 4 to 124 berths' },
            { value: `${bench.elevatorCount} Ships`, label: 'With Elevator', sub: `${bench.elevatorPctLower}% Lower Mekong` },
            { value: `$${bench.median7N.toLocaleString()}`, label: 'Median 7N Fare', sub: `$${bench.min7N.toLocaleString()}–$${bench.max7N.toLocaleString()}+ range` },
          ]}
        />

        <StructuredDataTable
          id="cruises-corridor-summary"
          caption="Verified Mekong Fleet Breakdown by Corridor, Access & Typical Guest Count"
          headers={['Cruise Region', 'Ships', 'Capacity Range', 'Accessibility & Embarkation', 'Representative Vessels']}
          rows={[
            ['Lower Mekong (Vietnam ↔ Cambodia)', `${bench.lowerCount} ships`, '22 – 124 guests', `${bench.elevatorCount} elevator ships; Emerald Harmony only central Saigon berth`, 'Scenic Spirit, Aqua Mekong, The Jahan, Viking Saigon, Victoria Mekong'],
            ['Vietnam Mekong Delta', `${bench.deltaCount} vessels`, '4 – 44 guests', 'Shallow draft for Sai/Tien fruit canals & 5:30 AM Cai Rang access', 'Mekong Eyes Classic, Dragon Eyes, Bassac, Le Cochinchine, Song Xanh'],
            ['Upper Mekong (Laos & Golden Triangle)', `${bench.upperCount} ships`, '16 – 64 guests', 'Karst mountain gorges; wooden/interior stairs; <1.1m river draft', 'Anouvong, Bohème, Vat Phou, Mekong Sun, Laos Pandaw'],
          ]}
        />

        <div className="grid md:grid-cols-2 gap-6">
          <WikimediaFigure assetKey="mekong-river" />
          <WikimediaFigure assetKey="phnom-penh" />
        </div>

        <SpecialistVerdictQuote specialistId="emily" />

        <AuthoritativeSourcesBox
          sourceIds={['mrc', 'unescoAngkor', 'unescoLuangPrabang', 'vnat', 'tourismCambodia', 'tourismLaos', 'wikiMekong']}
          entityKeys={['mekong', 'riverCruise', 'cruiseShip', 'tonleSap', 'mekongDelta', 'luangPrabang']}
        />
      </div>
    </section>
  )

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CruisesClient
        ssrBriefing={ssrBriefing}
        ssrShortAnswer={<ShortAnswer {...SHORT_ANSWERS.cruises} id="cruises-short" briefingHref="#cruises-direct-answer-heading" />}
      />
    </>
  )
}
