import type { Metadata } from "next"
import { buildTitle } from "@/lib/seo"
import Link from "next/link"
import {
  ENTITY_FACTS,
  SITE_URL,
  VERIFIED_SHIPS,
  formatUsd,
} from "@/lib/mekong-catalog"
import {
  buildEntityList,
  getFleetBenchmarks,
  VERIFIED_AUTHORITY_SOURCES,
} from "@/lib/entity-grounding"
import {
  DirectAnswerBox,
  StructuredDataTable,
  SpecialistVerdictQuote,
  WikimediaFigure,
  AuthoritativeSourcesBox,
} from "@/components/geo-blocks"

export const metadata: Metadata = {
  title: buildTitle(`Mekong River Cruise Cost Comparison (${VERIFIED_SHIPS.length} Verified Ships)`),
  description:
    `Compare verified USD cabin tariffs across all ${VERIFIED_SHIPS.length} active Lower Mekong (Vietnam–Cambodia), Mekong Delta (1–3N), and Laos cruise ships, plus port fees, visas, and elevator access.`,
  alternates: { canonical: `${SITE_URL}/mekong-cruise-cost-comparison` },
  openGraph: {
    url: `${SITE_URL}/mekong-cruise-cost-comparison`,
    title: `Mekong River Cruise Cost Comparison (${VERIFIED_SHIPS.length} Verified Ships)`,
    description:
      `Data-driven Mekong cruise pricing table covering all ${VERIFIED_SHIPS.length} active partner ships, cabins, onboard elevators, and mandatory extras.`,
  },
}

export default function MekongCruiseCostComparisonPage() {
  const lowerShips = VERIFIED_SHIPS.filter((s) => s.corridor === "lower-mekong")
  const deltaShips = VERIFIED_SHIPS.filter((s) => s.corridor === "mekong-delta")
  const upperShips = VERIFIED_SHIPS.filter((s) => s.corridor === "upper-mekong")

  const sevenNightShips = VERIFIED_SHIPS.filter(
    (s) =>
      s.pricing.sevenNight.from > 0 &&
      s.slug !== "mekong-dawn" &&
      s.slug !== "gypsy" &&
      s.slug !== "riviera-alba" &&
      s.slug !== "mekong-mystique",
  ).sort((a, b) => a.pricing.sevenNight.from - b.pricing.sevenNight.from)
  const lowestShip = sevenNightShips[0]
  const highestShip = sevenNightShips[sevenNightShips.length - 1]
  const lowest7N = lowestShip.pricing.sevenNight.from
  const median7N = sevenNightShips[Math.floor(sevenNightShips.length / 2)].pricing.sevenNight.from
  const highest7N = highestShip.pricing.sevenNight.from
  const elevatorShips = VERIFIED_SHIPS.filter((s) => s.hasElevator)

  const upperPrices7N = upperShips
    .map((s) => s.pricing.sevenNight.from)
    .filter((p) => p > 0)
    .sort((a, b) => a - b)

  const faqs = [
    {
      q: "How much does a 7-night Mekong River cruise cost per person?",
      a: `Across our ${VERIFIED_SHIPS.length} verified vessels (reviewed November 2026), 7-night twin-share starting tariffs range from ${formatUsd(lowest7N)} (${lowestShip.name}) to ${formatUsd(highest7N)} (${highestShip.name}), with a median of ${formatUsd(median7N)} per person. Overnight Mekong Delta rice barges & sampans (1–2 nights) start from ${formatUsd(Math.min(...deltaShips.map((d) => d.pricing.threeNight.from)))} pp. International flights are excluded.`,
    },
    {
      q: "What mandatory extras are not included in the base cabin fare?",
      a: "Plan for port taxes of US$65–$120 per person (where not bundled), a Cambodia Type T visa of US$30–$35 in crisp USD cash (2013 or newer notes) for Lower Mekong crossings, and recommended crew gratuities of US$15–$20 per guest per day plus US$3–$5/day for local guides.",
    },
    {
      q: "Which Mekong ships have a passenger elevator?",
      a: `${elevatorShips.length} verified Lower Mekong vessels feature a passenger elevator: ${elevatorShips.map((s) => s.name).join(", ")}. Heritage vessels such as The Jahan, The Jayavarman, La Marguerite, and Pandaw ships rely on wooden stairs.`,
    },
    {
      q: "How much do Upper & Southern Laos Mekong cruises cost?",
      a: `Our ${upperShips.length} verified Laos vessels (${upperShips.map((s) => s.name).join(", ")}) range from ${formatUsd(Math.min(...upperShips.map((s) => s.pricing.threeNight.from)))} (2-night Southern Laos Vat Phou) up to ${formatUsd(upperPrices7N[upperPrices7N.length - 1] || highest7N)} per person for 7 nights between the Golden Triangle, Luang Prabang, and Vientiane.`,
    },
  ]

  const bench = getFleetBenchmarks()

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/mekong-cruise-cost-comparison/#webpage`,
        url: `${SITE_URL}/mekong-cruise-cost-comparison`,
        name: `Mekong River Cruise Cost Comparison (${VERIFIED_SHIPS.length} Verified Ships)`,
        about: buildEntityList(["mekong", "riverCruise", "cruiseShip", "mekongDelta", "tonleSap"]),
        mentions: buildEntityList([
          "hoChiMinhCity",
          "phnomPenh",
          "siemReap",
          "angkorWat",
          "luangPrabang",
          "canTho",
          "mrc",
        ]),
        citation: [
          VERIFIED_AUTHORITY_SOURCES.mrc.href,
          VERIFIED_AUTHORITY_SOURCES.vnat.href,
          VERIFIED_AUTHORITY_SOURCES.tourismCambodia.href,
          VERIFIED_AUTHORITY_SOURCES.tourismLaos.href,
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Mekong Cruise Cost Comparison",
            item: `${SITE_URL}/mekong-cruise-cost-comparison`,
          },
        ],
      },
      {
        "@type": "Dataset",
        name: `Mekong River Cruise Ship & Cabin Tariff Dataset (${VERIFIED_SHIPS.length} Verified Vessels)`,
        description:
          `Verified USD cabin tariffs, cabin capacities, operators, and accessibility specs across all ${VERIFIED_SHIPS.length} active Lower Mekong, Mekong Delta, and Laos cruise ships.`,
        url: `${SITE_URL}/mekong-cruise-cost-comparison`,
        dateModified: "2026-12-05",
        about: buildEntityList(["mekong", "riverCruise", "cruiseShip"]),
        creator: { "@id": `${SITE_URL}/#organization` },
        distribution: [
          {
            "@type": "DataDownload",
            encodingFormat: "application/json",
            contentUrl: `${SITE_URL}/api/ships`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="bg-[#FAF9F5] text-navy min-h-screen">
        {/* Hero */}
        <section className="bg-navy text-white pt-36 pb-16 px-6">
          <div className="max-w-6xl mx-auto">
            <p className="text-gold text-xs font-bold tracking-[0.25em] uppercase mb-4">
              Verified Partner Tariffs · Reviewed November 2026
            </p>
            <h1 className="font-serif text-3xl md:text-5xl leading-tight mb-5 max-w-4xl">
              Mekong River Cruise Cost Comparison ({VERIFIED_SHIPS.length} Verified Ships)
            </h1>
            <p className="text-white/80 text-base md:text-lg leading-relaxed max-w-3xl">
              Every rate below is a verified starting USD cabin tariff per person (twin-share), sourced directly from official operator schedules. International flights are excluded.
            </p>

            {/* Summary KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
              <div className="bg-white/5 border border-white/15 p-5">
                <p className="text-gold text-[11px] font-bold uppercase tracking-widest mb-1">Entry 7-Night Tariff</p>
                <p className="font-serif text-2xl md:text-3xl">{formatUsd(lowest7N)}</p>
                <p className="text-xs text-white/65 mt-1">{lowestShip.name} (per person)</p>
              </div>
              <div className="bg-white/5 border border-white/15 p-5">
                <p className="text-gold text-[11px] font-bold uppercase tracking-widest mb-1">Median 7-Night Tariff</p>
                <p className="font-serif text-2xl md:text-3xl">{formatUsd(median7N)}</p>
                <p className="text-xs text-white/65 mt-1">Across {VERIFIED_SHIPS.length} total fleet vessels</p>
              </div>
              <div className="bg-white/5 border border-white/15 p-5">
                <p className="text-gold text-[11px] font-bold uppercase tracking-widest mb-1">Ultra-Luxury Ceiling</p>
                <p className="font-serif text-2xl md:text-3xl">{formatUsd(highest7N)}+</p>
                <p className="text-xs text-white/65 mt-1">{highestShip.name} (7N twin-share)</p>
              </div>
              <div className="bg-white/5 border border-white/15 p-5">
                <p className="text-gold text-[11px] font-bold uppercase tracking-widest mb-1">Ships With Elevator</p>
                <p className="font-serif text-2xl md:text-3xl">{elevatorShips.length} Vessels</p>
                <p className="text-xs text-white/65 mt-1">Lower Mekong senior-friendly fleet</p>
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-6 py-14 space-y-16">
          <DirectAnswerBox
            id="cost-direct-answer"
            eyebrow="Direct Answer · 2026/2027 Verified Fleet Pricing"
            heading="How Much Does a Mekong River Cruise Cost per Person?"
            answer={`Across all ${bench.totalShips} audited ships, verified 7-night Lower Mekong river cruises between Ho Chi Minh City and Siem Reap start at ${formatUsd(lowest7N)} twin-share, carry a fleet median of ${formatUsd(median7N)}, and reach ${formatUsd(highest7N)}+ for ultra-luxury all-inclusive suites. Overnight Mekong Delta sampans start from $195–$480 per guest (1–2 nights), while Laos Upper Mekong sailings span $685–$5,690+. Only ${bench.elevatorCount} ships (${bench.elevatorPctFleet}%) carry elevators, and all but Emerald Harmony require 2-hour highway transfers from Saigon to My Tho or Cai Be.`}
            entityKeys={["mekong", "mekongDelta", "tonleSap", "angkorWat", "cruiseShip"]}
            metrics={[
              { value: `${formatUsd(lowest7N)}`, label: "Lowest 7N Tariff", sub: `${lowestShip.name}` },
              { value: `${formatUsd(median7N)}`, label: "7N Market Median", sub: `${bench.totalShips}-ship benchmark` },
              { value: `${formatUsd(highest7N)}+`, label: "Ultra-Luxury Ceiling", sub: `${highestShip.name}` },
              { value: `${bench.elevatorCount} (${bench.elevatorPctLower}%)`, label: "Lower Mekong Lifts", sub: "Senior-accessible decks" },
            ]}
          />

          <StructuredDataTable
            id="cost-tier-matrix"
            caption="Mekong Cruise Cost & Inclusion Breakdown by Vessel Class (7-Night Twin-Share USD)"
            headers={["Class Tier", "Typical 7N Tariff Range", "Passenger Capacity", "Ships With Elevators", "Representative Vessels & Key Inclusions"]}
            rows={[
              [
                "Accessible Comfort & Boutique",
                "$842 – $2,600 pp",
                "16 – 60 guests",
                "1 (Victoria Mekong)",
                "Mekong Dawn, Victoria Mekong, RV La Marguerite — shore excursions, local wine/beer at meals.",
              ],
              [
                "Heritage & Colonial Expedition",
                "$2,400 – $4,950 pp",
                "20 – 68 guests",
                "0 (wooden stairs)",
                "The Jahan, Jayavarman, Pandaw fleet, Mekong Princess — open-air dining, local guides, brass decor.",
              ],
              [
                "Modern 5-Star River Luxury",
                "$3,600 – $6,800 pp",
                "32 – 108 guests",
                "5 (Viking Saigon/Tonle, Navigator, Jewel, APT Serenity)",
                "Viking Saigon, Viking Tonle, Mekong Jewel, AmaDara, Mekong Navigator — multi-deck lifts & French balconies.",
              ],
              [
                "All-Inclusive Ultra-Luxury",
                "$6,200 – $12,900+ pp",
                "40 – 68 guests",
                "1 (Scenic Spirit)",
                "Aqua Mekong, Scenic Spirit, Emerald Harmony — free-flow spirits, private butlers, bike/kayak skiffs.",
              ],
            ]}
            footnote="Compiled directly from verified operator 2026/2027 published cruise tariff schedules indexed in /api/ships."
          />

          {/* Lower Mekong Table */}
          <section aria-labelledby="lower-heading">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
              <div>
                <p className="text-[#8B4A2A] text-xs font-bold uppercase tracking-[0.2em] mb-1">
                  Vietnam ↔ Cambodia ({lowerShips.length} Ships)
                </p>
                <h2 id="lower-heading" className="font-serif text-2xl md:text-3xl text-navy">
                  Lower Mekong River Cruise Tariffs
                </h2>
              </div>
              <Link
                href="/review-my-itinerary"
                className="text-xs font-bold uppercase tracking-wider bg-navy text-white px-5 py-3 hover:bg-gold hover:text-navy transition-colors"
              >
                Need Help Choosing? Free Ship Match →
              </Link>
            </div>

            <div className="overflow-x-auto bg-white border border-navy/15 shadow-sm">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-navy text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3.5 font-semibold">Ship &amp; Operator</th>
                    <th scope="col" className="px-4 py-3.5 font-semibold">Capacity</th>
                    <th scope="col" className="px-4 py-3.5 font-semibold">Key Distinction</th>
                    <th scope="col" className="px-4 py-3.5 font-semibold text-right">3 Nights</th>
                    <th scope="col" className="px-4 py-3.5 font-semibold text-right">4 Nights</th>
                    <th scope="col" className="px-4 py-3.5 font-semibold text-right">7 Nights</th>
                    <th scope="col" className="px-4 py-3.5 font-semibold text-right">Per Night (7N)</th>
                    <th scope="col" className="px-4 py-3.5 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy/10">
                  {lowerShips.map((s) => (
                    <tr key={s.slug} className="hover:bg-[#FAF9F5]">
                      <th scope="row" className="px-4 py-3.5 font-semibold">
                        <Link href={`/ships/${s.slug}`} className="text-navy hover:text-[#8B4A2A] underline underline-offset-2">
                          {s.name}
                        </Link>
                        <div className="text-xs font-normal text-navy/55">{s.operator}</div>
                      </th>
                      <td className="px-4 py-3.5 whitespace-nowrap text-navy/80">
                        {s.cabins} cabins · {s.guests} guests
                      </td>
                      <td className="px-4 py-3.5 text-xs text-navy/75">
                        {s.style}
                        {s.hasElevator && <span className="ml-1.5 inline-block bg-navy/10 text-navy font-semibold px-2 py-0.5">Elevator</span>}
                        {s.directSaigonDocking && <span className="ml-1.5 inline-block bg-gold/25 text-navy font-semibold px-2 py-0.5">Central Saigon Dock</span>}
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        {s.pricing.threeNight.from > 0
                          ? `${formatUsd(s.pricing.threeNight.from)}${s.slug === "mekong-dawn" ? " (1N)" : ""}`
                          : s.pricing.sevenNight.from > 0
                            ? "Package"
                            : "TBA"}
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        {s.pricing.fourNight.from > 0
                          ? `${formatUsd(s.pricing.fourNight.from)}${s.slug === "mekong-dawn" ? " (2N)" : ""}`
                          : s.pricing.sevenNight.from > 0
                            ? "Package"
                            : "TBA"}
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap font-bold text-navy">
                        {s.pricing.sevenNight.from > 0
                          ? `${formatUsd(s.pricing.sevenNight.from)}${s.slug === "mekong-dawn" ? " (3N)" : s.slug === "riviera-alba" ? " (13D Pkg)" : s.slug === "mekong-mystique" ? " (15D Pkg)" : ""}`
                          : "2027 Quote"}
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap text-navy/70">
                        {s.pricing.sevenNight.from > 0
                          ? `${formatUsd(Math.round(s.pricing.sevenNight.from / (s.slug === "mekong-dawn" ? 3 : s.slug === "riviera-alba" ? 13 : s.slug === "mekong-mystique" ? 14 : 7)))}/n`
                          : "TBA"}
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <Link
                          href={`/plan-your-journey?ship=${s.slug}&route=lower-mekong&nights=${s.slug === "mekong-dawn" ? 3 : 7}`}
                          className="inline-block text-xs font-bold uppercase tracking-wider text-[#8B4A2A] hover:text-navy underline"
                        >
                          Quote →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Mekong Delta Overnight Vessels */}
          <section aria-labelledby="delta-heading">
            <p className="text-[#8B4A2A] text-xs font-bold uppercase tracking-[0.2em] mb-1">
              Vietnam Mekong Delta ({deltaShips.length} Ships · 1–3 Nights)
            </p>
            <h2 id="delta-heading" className="font-serif text-2xl md:text-3xl text-navy mb-5">
              Mekong Delta Overnight Barges &amp; Private Sampans
            </h2>

            <div className="overflow-x-auto bg-white border border-navy/15 shadow-sm">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-navy text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3.5 font-semibold">Ship &amp; Operator</th>
                    <th scope="col" className="px-4 py-3.5 font-semibold">Capacity</th>
                    <th scope="col" className="px-4 py-3.5 font-semibold">Route</th>
                    <th scope="col" className="px-4 py-3.5 font-semibold text-right">1 Night (2D/1N)</th>
                    <th scope="col" className="px-4 py-3.5 font-semibold text-right">2 Nights (3D/2N)</th>
                    <th scope="col" className="px-4 py-3.5 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy/10">
                  {deltaShips.map((s) => (
                    <tr key={s.slug} className="hover:bg-[#FAF9F5]">
                      <th scope="row" className="px-4 py-3.5 font-semibold">
                        <Link href={`/ships/${s.slug}`} className="text-navy hover:text-[#8B4A2A] underline underline-offset-2">
                          {s.name}
                        </Link>
                        <div className="text-xs font-normal text-navy/55">{s.operator}</div>
                      </th>
                      <td className="px-4 py-3.5 whitespace-nowrap text-navy/80">
                        {s.cabins} cabins · {s.guests} guests
                      </td>
                      <td className="px-4 py-3.5 text-xs text-navy/75">{s.pricing.threeNight.route}</td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap font-bold text-navy">{formatUsd(s.pricing.threeNight.from)}</td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        {s.pricing.fourNight.from > 0 ? formatUsd(s.pricing.fourNight.from) : "Charter"}
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <Link
                          href={`/plan-your-journey?ship=${s.slug}&route=mekong-delta&nights=1`}
                          className="inline-block text-xs font-bold uppercase tracking-wider text-[#8B4A2A] hover:text-navy underline"
                        >
                          Quote →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Upper Mekong Table */}
          <section aria-labelledby="upper-heading">
            <p className="text-[#8B4A2A] text-xs font-bold uppercase tracking-[0.2em] mb-1">
              Laos &amp; Golden Triangle ({upperShips.length} Ships)
            </p>
            <h2 id="upper-heading" className="font-serif text-2xl md:text-3xl text-navy mb-5">
              Upper &amp; Southern Mekong Cruise Tariffs
            </h2>

            <div className="overflow-x-auto bg-white border border-navy/15 shadow-sm">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-navy text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3.5 font-semibold">Ship &amp; Operator</th>
                    <th scope="col" className="px-4 py-3.5 font-semibold">Capacity</th>
                    <th scope="col" className="px-4 py-3.5 font-semibold">Primary Route</th>
                    <th scope="col" className="px-4 py-3.5 font-semibold text-right">2–3 Nights</th>
                    <th scope="col" className="px-4 py-3.5 font-semibold text-right">3–4 Nights</th>
                    <th scope="col" className="px-4 py-3.5 font-semibold text-right">7 Nights / Ext.</th>
                    <th scope="col" className="px-4 py-3.5 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy/10">
                  {upperShips.map((s) => (
                    <tr key={s.slug} className="hover:bg-[#FAF9F5]">
                      <th scope="row" className="px-4 py-3.5 font-semibold">
                        <Link href={`/ships/${s.slug}`} className="text-navy hover:text-[#8B4A2A] underline underline-offset-2">
                          {s.name}
                        </Link>
                        <div className="text-xs font-normal text-navy/55">{s.operator}</div>
                      </th>
                      <td className="px-4 py-3.5 whitespace-nowrap text-navy/80">
                        {s.cabins} cabins · {s.guests} guests
                      </td>
                      <td className="px-4 py-3.5 text-xs text-navy/75">
                        {s.pricing.sevenNight.from > 0 ? s.pricing.sevenNight.route : s.pricing.threeNight.route}
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        {s.pricing.threeNight.from > 0 ? formatUsd(s.pricing.threeNight.from) : "Quote"}
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        {s.pricing.fourNight.from > 0 ? formatUsd(s.pricing.fourNight.from) : "Quote"}
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap font-bold text-navy">
                        {s.pricing.sevenNight.from > 0 ? formatUsd(s.pricing.sevenNight.from) : "Charter"}
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <Link
                          href={`/plan-your-journey?ship=${s.slug}&route=upper-mekong&nights=${s.pricing.sevenNight.from > 0 ? 7 : 2}`}
                          className="inline-block text-xs font-bold uppercase tracking-wider text-[#8B4A2A] hover:text-navy underline"
                        >
                          Quote →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Extras & Transparency */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-navy/15 p-7">
              <h2 className="font-serif text-xl text-navy mb-3">Mandatory Out-of-Pocket Costs</h2>
              <ul className="space-y-2.5 text-sm text-navy/80 leading-relaxed">
                <li><strong>Port Taxes:</strong> US$65 – US$120 per person on vessels where port fees are billed separately.</li>
                <li><strong>Cambodia Visa (Type T):</strong> US$30 – US$35 cash per person (crisp USD bills printed 2013 or newer), processed onboard at the Kaam Samnor river border.</li>
                <li><strong>Crew Gratuities:</strong> Recommended US$15 – US$20 per guest per day for ship crew, plus US$3 – US$5 per day for local shore guides.</li>
                <li><strong>Booking Deposit:</strong> Standard 20% – 30% deposit at confirmation; peak November–February cabins sell out 6–10 months ahead.</li>
              </ul>
            </div>

            <div className="bg-navy text-white p-7 flex flex-col justify-between">
              <div>
                <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">
                  Live Machine Feed &amp; Specialist Advice
                </p>
                <h2 className="font-serif text-2xl mb-3">Want a tailored 2-ship comparison for your exact month?</h2>
                <p className="text-white/75 text-sm leading-relaxed mb-6">
                  Our Ho Chi Minh City desk ({ENTITY_FACTS.legalName}, VNAT License {ENTITY_FACTS.vnatLicense}) checks real-time cabin inventory, seasonal Tonle Sap transfers, and early-booking offers within 24 hours.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/plan-your-journey" className="bg-gold text-navy px-5 py-3 text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors">
                  Request Live Quote
                </Link>
                <Link href="/review-my-itinerary" className="border border-white/30 text-white px-5 py-3 text-xs font-bold uppercase tracking-wider hover:border-gold hover:text-gold transition-colors">
                  Check My Draft Itinerary
                </Link>
                <a href="/api/ships" className="border border-white/20 text-white/80 px-4 py-3 text-xs uppercase tracking-wider hover:text-white transition-colors">
                  JSON Feed
                </a>
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section className="max-w-4xl">
            <h2 className="font-serif text-2xl md:text-3xl text-navy mb-5">Pricing &amp; Fleet FAQs</h2>
            <div className="divide-y divide-navy/15 border-t border-b border-navy/15">
              {faqs.map((f) => (
                <details key={f.q} className="py-4 group">
                  <summary className="font-semibold text-navy cursor-pointer list-none flex items-center justify-between gap-4">
                    <span>{f.q}</span>
                    <span className="text-gold text-lg group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-navy/75 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <div className="grid md:grid-cols-2 gap-6">
            <WikimediaFigure assetKey="my-tho" />
            <WikimediaFigure assetKey="tonle-sap" />
          </div>

          <SpecialistVerdictQuote specialistId="tom" />

          <AuthoritativeSourcesBox
            sourceIds={["mrc", "vnat", "nsoVietnam", "tourismCambodia", "tourismLaos", "unescoAngkor", "wikiMekong"]}
            entityKeys={["mekong", "mekongDelta", "tonleSap", "angkorWat", "phnomPenh", "luangPrabang", "hoChiMinhCity", "riverCruise"]}
          />
        </div>
      </main>
    </>
  )
}
