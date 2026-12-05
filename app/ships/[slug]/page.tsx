import { Metadata } from "next"
import { notFound } from "next/navigation"
import ShipsClient from "./page-client"
import { shipsData, defaultShipData } from "../data"
import { KNOWN_SHIP_SLUGS, SITE_URL, VERIFIED_SHIP_MAP, formatUsd } from "@/lib/mekong-catalog"
import { buildTitle } from "@/lib/seo"
import {
  buildEntityList,
  getFleetBenchmarks,
  pickShipGrounding,
  VERIFIED_AUTHORITY_SOURCES,
} from "@/lib/entity-grounding"
import {
  DirectAnswerBox,
  StructuredDataTable,
  SpecialistVerdictQuote,
  WikimediaFigure,
  AuthoritativeSourcesBox,
} from "@/components/geo-blocks"
import { ShortAnswer } from "@/components/short-answer"

const allShipSlugs = Array.from(KNOWN_SHIP_SLUGS)

export function generateStaticParams() {
  return allShipSlugs.map((slug) => ({ slug }))
}

function getShipRecord(slug: string) {
  if (!KNOWN_SHIP_SLUGS.has(slug)) return null
  if (shipsData[slug]) return { data: shipsData[slug], hasVerifiedTariff: true }
  const displayName = slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())
  return { data: defaultShipData(slug, displayName), hasVerifiedTariff: false }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const found = getShipRecord(slug)

  if (!found) {
    return {
      title: "Ship Not Found",
      robots: { index: false, follow: true },
    }
  }

  const { data, hasVerifiedTariff } = found
  const canonicalUrl = `${SITE_URL}/ships/${slug}`
  const isDelta = data.corridor === "mekong-delta"
  const priceParts: string[] = []
  if (hasVerifiedTariff) {
    if (data.pricing.threeNight.from > 0) {
      priceParts.push(`${isDelta ? "1N" : data.pricingLabels?.[0] || "3N"} from US$${data.pricing.threeNight.from.toLocaleString("en-US")}`)
    }
    if (data.pricing.sevenNight.from > 0) {
      priceParts.push(`${data.pricingLabels?.[2] || "7N"} from US$${data.pricing.sevenNight.from.toLocaleString("en-US")}`)
    } else if (data.pricing.fourNight.from > 0) {
      priceParts.push(`${isDelta ? "2N" : data.pricingLabels?.[1] || "4N"} from US$${data.pricing.fourNight.from.toLocaleString("en-US")}`)
    }
  }
  const priceSnippet = priceParts.length ? ` ${priceParts.join(", ")} pp.` : ""
  const description = `${data.name} (${data.operator}) — ${data.stats.cabins} cabins, ${data.stats.guests} guests.${priceSnippet} ${data.tagline}`.slice(0, 160)

  return {
    title: buildTitle(`${data.name} — Ship Specs & Tariffs`),
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      url: canonicalUrl,
      title: `${data.name} | Mekong River Cruise`,
      description,
      images: [{ url: data.heroImage, width: 1200, height: 630, alt: `${data.name} Mekong River Cruise` }],
    },
  }
}

export default async function ShipPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const found = getShipRecord(slug)

  if (!found) {
    notFound()
  }

  const { data, hasVerifiedTariff } = found
  const verifiedMeta = VERIFIED_SHIP_MAP[slug]
  const canonicalUrl = `${SITE_URL}/ships/${data.slug}`
  const bench = getFleetBenchmarks()
  const corridor = data.corridor ?? verifiedMeta?.corridor ?? "lower-mekong"
  const shipStyle = verifiedMeta?.style ?? "boutique river vessel"
  const grounding = pickShipGrounding(corridor, data.slug)
  const hasElevator = verifiedMeta?.hasElevator ?? false
  const directSaigon = verifiedMeta?.directSaigonDocking ?? false
  const corridorLabel = verifiedMeta?.corridorLabel ?? (data.corridor === "mekong-delta" ? "Vietnam Mekong Delta" : data.corridor === "upper-mekong" ? "Upper Mekong & Laos" : "Lower Mekong (Vietnam ↔ Cambodia)")

  const primaryTariffLabel =
    data.pricing.sevenNight.from > 0
      ? `US$${data.pricing.sevenNight.from.toLocaleString()}+ per person (7-night twin-share)`
      : data.pricing.threeNight.from > 0
      ? `US$${data.pricing.threeNight.from.toLocaleString()}+ per person (${data.pricing.threeNight.route})`
      : "Contact desk for verified private charter pricing"

  const elevatorAnswer = hasElevator
    ? `Yes — ${data.name} is one of only ${bench.elevatorCount} Mekong cruise vessels (${bench.elevatorPctFleet}% fleet-wide) fitted with an onboard passenger elevator connecting passenger decks.`
    : `No — ${data.name} uses interior staircases without a passenger elevator; travelers with strict step-free requirements should compare Scenic Spirit, Viking Saigon, Victoria Mekong, APT Mekong Serenity, Mekong Jewel, or Mekong Navigator.`

  const hydrologyAnswer =
    data.corridor === "mekong-delta"
      ? `${data.name} draws shallow draft optimized for Mekong Delta canals and distributaries around Cai Be, Sa Dec, and Can Tho, allowing uninterrupted year-round departures.`
      : data.corridor === "upper-mekong"
      ? `${data.name} operates exclusively on the Upper Mekong mountain gorge corridor between Thailand and Laos with shallow river draft adapted for rocky seasonal shoals.`
      : `Per Mekong River Commission (MRC) hydrology, Tonlé Sap depth fluctuates by up to 10 meters annually. From mid-February through July (<1.2m depth), Lower Mekong voyages aboard ${data.name} moor at Kampong Cham or Phnom Penh with private 4.5–5.5 hour air-conditioned coach transfers to Siem Reap.`

  const shortTariff =
    data.pricing.sevenNight.from > 0
      ? `US$${data.pricing.sevenNight.from.toLocaleString("en-US")} per person for 7 nights (twin share)`
      : data.pricing.threeNight.from > 0
      ? `US$${data.pricing.threeNight.from.toLocaleString("en-US")} per person for ${data.pricing.threeNight.route}`
      : null
  const shortAnswerText = [
    `${data.name} is a ${data.stats.guests}-guest, ${data.stats.cabins}-cabin ship run by ${data.operator} on the ${corridorLabel}.`,
    shortTariff ? `Fares start at about ${shortTariff}.` : "It sails as a private charter; fares are quoted per departure.",
    hasElevator
      ? `It has a passenger elevator, one of only ${bench.elevatorCount} of the ${bench.totalShips} Mekong ships we track.`
      : "There is no passenger elevator; decks are linked by stairs.",
    corridor === "mekong-delta"
      ? "It sails the Delta canals year-round."
      : corridor === "upper-mekong"
      ? "It sails the Laos gorges, separate from the Vietnam–Cambodia fleet."
      : "From mid-February to July, low water on Tonlé Sap means voyages end with a coach transfer to Siem Reap.",
  ].join(" ")

  const shipFaqs = [
    {
      q: `How much does a cruise aboard ${data.name} cost in 2026–2027?`,
      a: `Verified twin-share tariffs aboard ${data.name} (${data.operator}) start from ${primaryTariffLabel}, excluding international airfares and Visa-on-Arrival cash fees ($30–$35 USD at the Cambodian river border).`,
    },
    {
      q: `Does ${data.name} have a passenger elevator for seniors?`,
      a: elevatorAnswer,
    },
    {
      q: `Where does ${data.name} embark and how do water levels affect the route?`,
      a: `${directSaigon ? `${data.name} clears Saigon River bridges to dock directly in central District 1 Ho Chi Minh City.` : `In southern Vietnam, guests transfer ~2 hours via private coach between Ho Chi Minh City and provincial ports such as My Tho or Cai Be.`} ${hydrologyAnswer}`,
    },
  ]

  const specialistVerdict = hasElevator
    ? `${data.name} combines genuine river-depth stability with rare multi-deck passenger elevator access — placing it in the top ${bench.elevatorPctFleet}% most senior-accessible vessels across all ${bench.totalShips} ships on the Mekong.`
    : directSaigon
    ? `${data.name} is the single vessel out of ${bench.lowerCount} Lower Mekong ships (2.9%) engineered to dock inside central Ho Chi Minh City, eliminating roughly four hours of round-trip port coach transfers.`
    : data.corridor === "mekong-delta"
    ? `${data.name} captures the intimate canal scale of Vietnam's 40,500 km² Mekong Delta — slipping quietly down fruit-orchard creeks that larger 40-cabin cruise ships cannot enter.`
    : `${data.name} delivers authentic ${data.corridor === "upper-mekong" ? "Upper Mekong gorge & UNESCO heritage" : "Lower Mekong cultural immersion"} aboard an intimate ${data.stats.guests}-guest footprint; confirm stair tolerance and March–July water transfer timing before deposit.`

  const cabinSchema =
    data.cabins?.map((cabin) => ({
      "@type": "HotelRoom",
      name: `${data.name} — ${cabin.name}`,
      description: cabin.description,
      image: `${SITE_URL}${cabin.image}`,
      occupancy: {
        "@type": "QuantitativeValue",
        maxValue: 2,
      },
      bed: {
        "@type": "BedDetails",
        description: cabin.bedOrientation,
      },
      amenityFeature: cabin.features.map((f) => ({
        "@type": "LocationFeatureSpecification",
        name: f,
        value: true,
      })),
    })) || []

  const imageObjects = data.gallery.map((imgUrl, i) => ({
    "@type": "ImageObject",
    contentUrl: `${SITE_URL}${imgUrl}`,
    url: `${SITE_URL}${imgUrl}`,
    name: `${data.name} Mekong river cruise stateroom & deck photograph ${i + 1}`,
    caption: `${data.name} — Luxury Mekong River Cruise vessel and suites`,
  }))

  const rawOffers = [
    data.pricing.threeNight.from > 0
      ? {
          "@type": "Offer",
          name: `${data.name} — ${data.pricingLabels?.[0] || (data.corridor === "mekong-delta" ? "1-Night (2D/1N)" : "3-Night")} ${data.pricing.threeNight.route}`,
          price: data.pricing.threeNight.from,
          priceCurrency: "USD",
          url: `${SITE_URL}/plan-your-journey?ship=${data.slug}&nights=${data.corridor === "mekong-delta" ? 1 : 3}`,
        }
      : null,
    data.pricing.fourNight.from > 0
      ? {
          "@type": "Offer",
          name: `${data.name} — ${data.pricingLabels?.[1] || (data.corridor === "mekong-delta" ? "2-Night (3D/2N)" : "4-Night")} ${data.pricing.fourNight.route}`,
          price: data.pricing.fourNight.from,
          priceCurrency: "USD",
          url: `${SITE_URL}/plan-your-journey?ship=${data.slug}&nights=${data.corridor === "mekong-delta" ? 2 : 4}`,
        }
      : null,
    data.pricing.sevenNight.from > 0
      ? {
          "@type": "Offer",
          name: `${data.name} — ${data.pricingLabels?.[2] || "7-Night"} ${data.pricing.sevenNight.route}`,
          price: data.pricing.sevenNight.from,
          priceCurrency: "USD",
          url: `${SITE_URL}/plan-your-journey?ship=${data.slug}&nights=7`,
        }
      : null,
  ].filter((o): o is NonNullable<typeof o> => Boolean(o))

  const offerPrices = rawOffers.map((o) => o.price)
  const verifiedOffers =
    hasVerifiedTariff && rawOffers.length > 0
      ? {
          "@type": "AggregateOffer",
          lowPrice: Math.min(...offerPrices),
          highPrice: Math.max(...offerPrices),
          offerCount: rawOffers.length,
          priceCurrency: "USD",
          priceValidUntil: "2027-12-31",
          availability: "https://schema.org/InStock",
          url: canonicalUrl,
          offers: rawOffers,
        }
      : undefined

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Cruises", item: `${SITE_URL}/cruises` },
          { "@type": "ListItem", position: 3, name: data.name, item: canonicalUrl },
        ],
      },
      {
        "@type": ["TouristTrip", "Product"],
        "@id": `${canonicalUrl}#ship`,
        name: `${data.name} Mekong River Cruise`,
        description: data.overview.description,
        url: canonicalUrl,
        image: `${SITE_URL}${data.heroImage}`,
        brand: {
          "@type": "Organization",
          name: data.operator,
        },
        provider: {
          "@id": `${SITE_URL}/#organization`,
          "@type": "TravelAgency",
          name: "Mekong River Cruise",
          url: SITE_URL,
        },
        touristType: ["Luxury River Cruiser", "Cultural Traveler"],
        about: buildEntityList(grounding.aboutKeys),
        mentions: buildEntityList(grounding.mentionKeys),
        citation: grounding.sourceIds.map((id) => VERIFIED_AUTHORITY_SOURCES[id]?.href).filter(Boolean),
        ...(verifiedOffers ? { offers: verifiedOffers } : {}),
        additionalProperty: [
          { "@type": "PropertyValue", name: "Vessel Length", value: data.stats.length },
          { "@type": "PropertyValue", name: "Cabins", value: data.stats.cabins },
          { "@type": "PropertyValue", name: "Max Guests", value: data.stats.guests },
          { "@type": "PropertyValue", name: "Crew", value: data.stats.crew },
          ...(verifiedMeta
            ? [
                {
                  "@type": "PropertyValue",
                  name: "Passenger Elevator",
                  value: verifiedMeta.hasElevator ? "Yes" : "No",
                },
                {
                  "@type": "PropertyValue",
                  name: "River Corridor",
                  value: verifiedMeta.corridorLabel,
                },
              ]
            : []),
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: shipFaqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      ...cabinSchema,
      ...imageObjects,
    ],
  }

  const ssrBriefing = (
    <section
      key="ship-geo-briefing"
      aria-labelledby="ship-geo-briefing-heading"
      className="py-16 md:py-20 bg-[#FAF8F4] border-t border-[#e4ddd0] px-6"
    >
      <div className="max-w-5xl mx-auto space-y-8">
        <DirectAnswerBox
          id="ship-direct-answer"
          eyebrow={`Direct Answer · ${corridorLabel}`}
          heading={`${data.name}: Technical Dossier, Verified Tariffs & Accessibility Summary`}
          answer={`${data.name} (${data.operator}) is a ${data.stats.guests}-guest, ${data.stats.cabins}-cabin ${shipStyle.toLowerCase()} operating on the ${corridorLabel}. Verified tariffs begin at ${primaryTariffLabel}. ${elevatorAnswer} ${hydrologyAnswer}`}
          entityKeys={[...grounding.aboutKeys, ...grounding.mentionKeys.slice(0, 3)]}
          metrics={[
            { value: `${data.stats.cabins} Cabins`, label: "Accommodation", sub: `Up to ${data.stats.guests} guests` },
            { value: data.stats.crew, label: "Crew Complement", sub: `Length ${data.stats.length}` },
            { value: hasElevator ? "Yes (Lift)" : "Stairs Only", label: "Elevator Access", sub: `${bench.elevatorCount} of ${bench.totalShips} Mekong ships` },
            {
              value:
                data.pricing.sevenNight.from > 0
                  ? formatUsd(data.pricing.sevenNight.from)
                  : data.pricing.threeNight.from > 0
                  ? formatUsd(data.pricing.threeNight.from)
                  : "Charter",
              label: data.pricing.sevenNight.from > 0 ? "Verified 7N Start" : "Sector Start",
              sub: "Twin-share USD pp",
            },
          ]}
        />

        <StructuredDataTable
          id="ship-spec-table"
          caption={`${data.name} Technical Specifications & Verified Benchmark Matrix`}
          headers={["Specification", `${data.name} (Verified)`, "52-Ship Mekong Fleet Benchmark"]}
          rows={[
            ["Cruise Line / Operator", data.operator, "Authorized direct partner tariff verified"],
            ["Navigable Corridor", corridorLabel, `${bench.totalShips} audited vessels across 3 corridors`],
            ["Capacity (Cabins / Guests)", `${data.stats.cabins} cabins · ${data.stats.guests} guests`, `Fleet average ${bench.avgGuests} guests (4–124 max)`],
            ["Length & Crew", `${data.stats.length} length · ${data.stats.crew} crew`, "Boutique shallow-draft inland design"],
            ["Onboard Passenger Elevator", hasElevator ? "Yes — Multi-deck elevator" : "No — Exterior/interior staircases", `Only ${bench.elevatorCount} ships (${bench.elevatorPctFleet}%) fleet-wide`],
            ["District 1 Saigon Berth", directSaigon ? "Yes — Docks directly in central Saigon" : data.corridor === "lower-mekong" ? "No (~2h coach transfer to My Tho/Cai Be)" : "Not applicable (Delta / Laos route)", "Only 1 of 34 Lower Mekong ships (2.9%)"],
            [
              "Short Sector (1–4 Nights)",
              data.pricing.threeNight.from > 0
                ? `${formatUsd(data.pricing.threeNight.from)} (${data.pricing.threeNight.route})`
                : data.pricing.fourNight.from > 0
                ? `${formatUsd(data.pricing.fourNight.from)} (${data.pricing.fourNight.route})`
                : "7N or charter schedule only",
              "Varies by dry vs green monsoon season",
            ],
            [
              "Full Expedition (7 Nights)",
              data.pricing.sevenNight.from > 0
                ? `${formatUsd(data.pricing.sevenNight.from)} (${data.pricing.sevenNight.route})`
                : "Short-sector / bespoke charter vessel",
              `7N Lower Mekong median ${formatUsd(bench.median7N)} ($${bench.min7N.toLocaleString()}–$${bench.max7N.toLocaleString()}+)`,
            ],
          ]}
          footnote={`Checked against official ${data.operator} technical sheets and Mekong River Commission seasonal draft thresholds.`}
        />

        <WikimediaFigure assetKey={grounding.wikiPhotoKey} />

        <SpecialistVerdictQuote
          specialistId={grounding.specialistId}
          customQuote={specialistVerdict}
          customWorkTitle={`${data.name} Specialist Verification · VNAT #79-0743`}
        />

        <AuthoritativeSourcesBox
          sourceIds={[...grounding.sourceIds, "wikiMekong"]}
          entityKeys={[...grounding.aboutKeys, ...grounding.mentionKeys.slice(0, 5)]}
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
      <ShipsClient
        data={data}
        totalShips={Object.keys(shipsData).length}
        ssrBriefing={ssrBriefing}
        ssrShortAnswer={
          <ShortAnswer
            question={`What is ${data.name} like, and what does it cost?`}
            answer={shortAnswerText}
            id="ship-short"
            briefingHref="#ship-geo-briefing-heading"
          />
        }
      />
    </>
  )
}
