import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import { Hero } from "@/components/hero"
import { TrustBar } from "@/components/trust-bar"
import { HomeOverture } from "@/components/home-overture"
import { SignatureVoyages } from "@/components/signature-voyages"
import { LuxuryMoments } from "@/components/luxury-moments"
import { ConciergeCta } from "@/components/concierge-cta"
import { WhyChooseUs } from "@/components/why-choose-us"

// Below-the-fold client components: lazy loaded to reduce initial JS bundle
const ExploreMekong = dynamic(() => import("@/components/explore-mekong").then(m => ({ default: m.ExploreMekong })))
const FeaturedDestinations = dynamic(() => import("@/components/featured-destinations").then(m => ({ default: m.FeaturedDestinations })))
const ExpeditionCruises = dynamic(() => import("@/components/expedition-cruises").then(m => ({ default: m.ExpeditionCruises })))
const TripAdvisorReviews = dynamic(() => import("@/components/tripadvisor-reviews").then(m => ({ default: m.TripAdvisorReviews })))

import { buildEntityList, getFleetBenchmarks, VERIFIED_AUTHORITY_SOURCES } from "@/lib/entity-grounding"
import {
  DirectAnswerBox,
  StructuredDataTable,
  SpecialistVerdictQuote,
  WikimediaFigure,
  AuthoritativeSourcesBox,
} from "@/components/geo-blocks"

const BASE_URL = 'https://www.mekongrivercruise.com'

export const metadata: Metadata = {
  title: 'Mekong River Cruise | Luxury River Journeys in Southeast Asia',
  keywords: [
    'Mekong River Cruise',
    'luxury river cruise Southeast Asia',
    'Mekong luxury cruise',
    'best Mekong river cruise',
    '5 star Mekong river cruise',
    'Mekong river boat charter',
    'boutique Mekong cruise',
    'small ship Mekong cruise',
    'bespoke river cruise Asia',
    'tailor made Mekong tour',
    'private Mekong cruise charter',
    'Aqua Mekong cruise',
    'Jayavarman cruise',
    'Mekong Jewel',
    'Victoria Mekong',
    'Heritage Line Mekong',
    'Pandaw river expedition',
    'Vietnam to Cambodia river cruise',
    'Siem Reap to Ho Chi Minh cruise',
    'slow travel Southeast Asia',
    'Mekong sunset cruise',
    'Mekong floating market tour',
    'exclusive Mekong cruise deals',
    'Mekong cruise luxury suites',
    'Mekong river journey'
],
  description:
    'Discover the Mekong River on a bespoke luxury cruise through Vietnam, Cambodia, Laos, Thailand, Myanmar & China. Curated partner vessels, verified pricing, and dedicated local specialists.',
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Mekong River Cruise',
    url: BASE_URL,
    title: 'Mekong River Cruise | Luxury River Journeys in Southeast Asia',
    description:
      'Curated luxury river journeys through Vietnam, Cambodia, Laos, Thailand & China. Verified pricing, authorized partner ships, and bespoke travel design.',
    images: [{ url: '/images/the_jahan_banner.jpg', width: 1200, height: 630, alt: 'Mekong River Cruise', type: 'image/jpeg' }],
  },
}

const fleetBench = getFleetBenchmarks()

const homeFaqs = [
  {
    q: 'How many cruise ships operate on the Mekong River and what does a 7-night voyage cost?',
    a: `According to our verified ${fleetBench.totalShips}-vessel fleet audit, Mekong River cruises span ${fleetBench.lowerCount} Lower Mekong ships (Vietnam–Cambodia), ${fleetBench.deltaCount} Mekong Delta overnight sampans and barges, and ${fleetBench.upperCount} Upper Mekong vessels in Laos. Verified 7-night twin-share tariffs start from US$${fleetBench.min7N.toLocaleString()}, with a fleet median of US$${fleetBench.median7N.toLocaleString()} and ultra-luxury suites reaching US$${fleetBench.max7N.toLocaleString()}+.`,
  },
  {
    q: 'Which Mekong cruise ships have passenger elevators for seniors?',
    a: `Across all ${fleetBench.totalShips} Mekong ships, only ${fleetBench.elevatorCount} Lower Mekong vessels (${fleetBench.elevatorPctFleet}% of the fleet) feature passenger elevators connecting residential decks: Scenic Spirit, Viking Saigon, Viking Tonle, Victoria Mekong, APT Mekong Serenity, Mekong Jewel, and Mekong Navigator.`,
  },
  {
    q: 'How does Tonlé Sap Lake depth affect Mekong cruise itineraries?',
    a: 'Per Mekong River Commission (MRC) hydrology records, Tonlé Sap seasonal water levels fluctuate by up to 10 meters. Between mid-February and July, depth falls below 1.2 meters, so deep-draft vessels dock at Kampong Cham or Phnom Penh and transfer passengers 4.5–5.5 hours by private air-conditioned coach to Siem Reap.',
  },
  {
    q: 'Do Mekong River cruises dock directly in central Ho Chi Minh City (Saigon)?',
    a: `Only ${fleetBench.saigonDirectCount} of ${fleetBench.lowerCount} Lower Mekong cruise vessels (${fleetBench.saigonDirectPctLower}% — Emerald Harmony) is engineered to pass Saigon River bridges and dock in District 1. The remaining ${fleetBench.lowerCount - fleetBench.saigonDirectCount} ships transfer guests approximately 2 hours via private coach to embark at My Tho or Cai Be.`,
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${BASE_URL}/#webpage`,
      url: BASE_URL,
      name: 'Mekong River Cruise — Luxury River Journeys',
      isPartOf: { '@id': `${BASE_URL}/#website` },
      about: buildEntityList(['mekong', 'riverCruise', 'mekongDelta', 'tonleSap', 'angkorWat']),
      mentions: buildEntityList([
        'hoChiMinhCity',
        'phnomPenh',
        'siemReap',
        'luangPrabang',
        'canTho',
        'goldenTriangle',
        'mrc',
        'cruiseShip',
      ]),
      citation: [
        VERIFIED_AUTHORITY_SOURCES.mrc.href,
        VERIFIED_AUTHORITY_SOURCES.unescoAngkor.href,
        VERIFIED_AUTHORITY_SOURCES.unescoLuangPrabang.href,
        VERIFIED_AUTHORITY_SOURCES.vnat.href,
      ],
      description:
        'Curated luxury river cruises along the Mekong River through Vietnam, Cambodia, Laos, Thailand, Myanmar and China.',
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
        ],
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${BASE_URL}/#faq`,
      mainEntity: homeFaqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>
        <Hero />
        <TrustBar totalShips={fleetBench.totalShips} />
        <HomeOverture totalShips={fleetBench.totalShips} />
        <SignatureVoyages />
        <ExpeditionCruises />
        <LuxuryMoments />
        <FeaturedDestinations />
        <ExploreMekong />
        <WhyChooseUs />

        {/* ── The Mekong Almanac: answer-first, sourced GEO block ── */}
        <section
          id="mekong-almanac"
          aria-labelledby="river-intelligence-heading"
          className="relative bg-bone py-24 lg:py-32 px-6 border-t border-ink/10"
        >
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="text-center max-w-3xl mx-auto">
              <p className="lux-ornament text-[10px] md:text-[11px] tracking-[0.3em] md:tracking-[0.45em] uppercase mb-6">
                The Mekong Almanac
              </p>
              <h2 id="river-intelligence-heading" className="font-serif text-4xl md:text-5xl text-ink leading-[1.08] mb-6">
                Corridors, tariffs &amp; <span className="italic text-lacquer">river reality</span>
              </h2>
              <p className="text-base md:text-lg text-ink/70 leading-relaxed">
                Flowing 4,909 km (3,050 mi) through six countries with an annual discharge of about 475 km³ (Mekong River
                Commission), the Mekong has three distinct navigable cruise sectors — each needing the right ship draft,
                accessibility and season.
              </p>
            </div>

            <DirectAnswerBox
              id="home-direct-answer"
              eyebrow={`Direct Answer · ${fleetBench.totalShips}-Ship Audited Dataset`}
              heading="What does a Mekong River cruise include, where do ships sail, and what do they cost?"
              answer={`Across our verified ${fleetBench.totalShips}-ship directory (${fleetBench.totalCabins.toLocaleString()} cabins; ${fleetBench.totalGuests.toLocaleString()} berths; fleet average ${fleetBench.avgGuests} guests), 7-night Lower Mekong twin-share voyages start at US$${fleetBench.min7N.toLocaleString()} with a market median of US$${fleetBench.median7N.toLocaleString()} and ultra-luxury suites reaching US$${fleetBench.max7N.toLocaleString()}+. Exactly ${fleetBench.elevatorCount} vessels (${fleetBench.elevatorPctFleet}% fleet-wide, all on the Vietnam–Cambodia reach) offer passenger elevators, and only Emerald Harmony (${fleetBench.saigonDirectPctLower}% of Lower Mekong ships) docks directly in District 1, Saigon.`}
              entityKeys={['mekong', 'mekongDelta', 'tonleSap', 'angkorWat', 'riverCruise', 'mrc']}
              metrics={[
                { value: `${fleetBench.totalShips} Ships`, label: 'Verified Mekong Fleet', sub: `${fleetBench.lowerCount} Lower · ${fleetBench.deltaCount} Delta · ${fleetBench.upperCount} Laos` },
                { value: `$${fleetBench.median7N.toLocaleString()}`, label: 'Median 7-Night Tariff', sub: `Range $${fleetBench.min7N.toLocaleString()}–$${fleetBench.max7N.toLocaleString()}+ USD` },
                { value: `${fleetBench.elevatorCount} Vessels`, label: 'Elevator-Equipped', sub: `${fleetBench.elevatorPctLower}% of Lower Mekong ships` },
                { value: '4,909 km', label: 'Mekong River Length', sub: '795,000 km² basin (MRC)' },
              ]}
            />

            <StructuredDataTable
              id="home-corridor-table"
              caption="Comparison of the Three Navigable Mekong Cruise Corridors (2026/2027 Fleet Audit)"
              headers={['Corridor', 'Ships Audited', 'Typical Durations', 'Verified USD Range', 'Seasonal & Access Reality']}
              rows={[
                [
                  'Lower Mekong (Ho Chi Minh City ↔ Siem Reap)',
                  `${fleetBench.lowerCount} ships`,
                  '3–4N (Delta Sector) or 7N (Full Cross-Border)',
                  `$${fleetBench.min7N.toLocaleString()} – $${fleetBench.max7N.toLocaleString()}+ (7N twin-share)`,
                  `${fleetBench.elevatorCount} ships have elevators; from mid-February to July Tonlé Sap falls below 1.2 m, so larger ships transfer guests by coach via Kampong Cham.`,
                ],
                [
                  'Vietnam Mekong Delta (Cai Be, Sa Dec, Can Tho)',
                  `${fleetBench.deltaCount} vessels (1–22 cabins)`,
                  '1–3 Nights (2D/1N or 3D/2N)',
                  '$195 – $1,450+ (short sector)',
                  'Shallow-draft wooden sampans and boutique barges; navigable year-round including narrow coconut canals.',
                ],
                [
                  'Upper Mekong (Huay Xai, Luang Prabang, Vat Phou)',
                  `${fleetBench.upperCount} boutique ships`,
                  '2–3N, 4N, 6N, or 10N cross-border',
                  '$685 – $5,690+ (sectored/full)',
                  'Rocky mountain gorges & karst sanctuaries; no onboard elevators; dry season requires shallow <1.1m draft.',
                ],
              ]}
              footnote="Figures calculated from Mekong River Cruise verified operator tariffs and vessel technical sheets (December 2026). Port fees and Cambodian visas may apply per operator."
            />

            <div className="grid md:grid-cols-2 gap-6">
              <WikimediaFigure assetKey="mekong-sunset" />
              <WikimediaFigure assetKey="tonle-sap" />
            </div>

            <SpecialistVerdictQuote specialistId="emily" />

            {/* Visible FAQ: mirrors the FAQPage JSON-LD word for word */}
            <section aria-labelledby="home-faq-heading" className="bg-ivory border border-ink/10">
              <h2 id="home-faq-heading" className="font-serif text-2xl md:text-3xl text-ink px-6 md:px-10 pt-8 md:pt-10 pb-4">
                Mekong cruise questions, <span className="italic text-lacquer">answered</span>
              </h2>
              <div className="divide-y divide-ink/10 border-t border-ink/10">
                {homeFaqs.map((f, i) => (
                  <details key={f.q} className="group px-6 md:px-10" open={i === 0}>
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                      <h3 className="font-serif text-lg md:text-xl text-ink font-normal">{f.q}</h3>
                      <span aria-hidden="true" className="mt-1 shrink-0 text-gold-dark text-2xl leading-none transition-transform duration-300 group-open:rotate-45">+</span>
                    </summary>
                    <p className="pb-7 -mt-1 text-ink/70 leading-relaxed max-w-4xl">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>

            <AuthoritativeSourcesBox
              sourceIds={['mrc', 'mrcGeography', 'unescoAngkor', 'unescoLuangPrabang', 'vnat', 'nsoVietnam', 'wikiMekong']}
              entityKeys={['mekong', 'mekongDelta', 'tonleSap', 'angkorWat', 'phnomPenh', 'luangPrabang', 'hoChiMinhCity', 'riverCruise']}
            />
          </div>
        </section>

        <TripAdvisorReviews />
        <ConciergeCta />
      </main>
    </>
  )
}
