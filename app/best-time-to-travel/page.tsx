import { Metadata } from "next"
import { buildTitle } from "@/lib/seo"
import { BestTimeToTravelClient } from "./page-client"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { buildEntityList, VERIFIED_AUTHORITY_SOURCES } from "@/lib/entity-grounding"
import {
  DirectAnswerBox,
  StructuredDataTable,
  SpecialistVerdictQuote,
  WikimediaFigure,
  AuthoritativeSourcesBox,
} from "@/components/geo-blocks"
import { ShortAnswer } from "@/components/short-answer"
import { SHORT_ANSWERS } from "@/lib/short-answers"

const BASE_URL = 'https://www.mekongrivercruise.com'
const PAGE_URL = `${BASE_URL}/best-time-to-travel`

export const metadata: Metadata = {
  title: buildTitle("Best Time for a Mekong River Cruise | Monthly Weather Guide"),
  keywords: [
    'best time to travel mekong',
    'mekong river cruise weather',
    'mekong season guide',
    'vietnam cambodia laos monthly weather',
    'mekong high water season',
    'mekong low water season'
  ],
  description: "Discover the best time to cruise the Mekong River. Monthly guide to weather, Tonlé Sap water levels, festival seasons, and recommended itineraries for Vietnam, Cambodia, and Laos.",
  alternates: { canonical: PAGE_URL },
}

const hydrologyFaqs = [
  {
    q: "What is the single best time of year for a Mekong River cruise?",
    a: "November through February is optimal for cool temperatures (22°C–30°C) and dry skies across Vietnam, Cambodia, and Laos. November and early December uniquely combine dry weather with near-peak water depth on Tonlé Sap Lake (UNESCO Biosphere Reserve), allowing vessels to cruise uninterrupted.",
  },
  {
    q: "When is Low Water season on the Mekong River and does Tonlé Sap dry up for cruise ships?",
    a: "Per Mekong River Commission (MRC) and UNESCO Biosphere monitoring, Tonlé Sap depth fluctuates by up to 10 meters annually, dropping below 0.8–1.2 meters from mid-February through July. Ships with drafts above 1.2 meters dock at Kampong Cham or Phnom Penh and transfer passengers by air-conditioned motorcoach (4.5–5.5 hours) to Siem Reap.",
  },
  {
    q: "Is Green Season / High Water (August to October) worth cruising on the Mekong?",
    a: "Yes. High Water season (August–November) delivers maximum river depth for full water navigation right across Tonlé Sap, peak wholesale activity at floating markets, flooded cajuput forests in Vietnam, and 15%–30% lower seasonal suite rates compared with January–February.",
  },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${PAGE_URL}/#article`,
      headline: "Best Time to Cruise the Mekong River: Monthly Climate, Hydrology & Low-Water Reality",
      description:
        "Month-by-month hydrology, Tonlé Sap depth levels, temperature, and monsoon impact guide verified against Mekong River Commission telemetry.",
      mainEntityOfPage: PAGE_URL,
      about: buildEntityList(["mekong", "tonleSap", "mekongDelta", "riverCruise"]),
      mentions: buildEntityList(["phnomPenh", "kampongCham", "siemReap", "luangPrabang", "canTho", "mrc"]),
      citation: [
        VERIFIED_AUTHORITY_SOURCES.mrc.href,
        VERIFIED_AUTHORITY_SOURCES.mrcPortal.href,
        VERIFIED_AUTHORITY_SOURCES.mrcGeography.href,
        VERIFIED_AUTHORITY_SOURCES.unescoAngkor.href,
      ],
      author: { "@type": "Person", name: "Mai Sophea", url: `${BASE_URL}/our-specialists` },
      publisher: { "@id": `${BASE_URL}/#organization` },
      datePublished: "2026-11-15",
      dateModified: "2026-12-05",
    },
    {
      "@type": "FAQPage",
      mainEntity: hydrologyFaqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
        { "@type": "ListItem", position: 2, name: "Best Time to Travel", item: PAGE_URL },
      ],
    },
  ],
}

export default function BestTimeToTravelPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        <BestTimeToTravelClient ssrShortAnswer={<ShortAnswer {...SHORT_ANSWERS["best-time-to-travel"]} id="best-time-to-travel-short" briefingHref="#best-time-direct-answer-heading" />} />

        <section
          aria-labelledby="hydrology-briefing-heading"
          className="bg-[#FAF8F4] py-20 px-6 border-t border-navy/10"
        >
          <div className="max-w-6xl mx-auto space-y-10">
            <h2 id="hydrology-briefing-heading" className="font-serif text-3xl text-navy text-center">
              Hydrology Briefing &amp; Tonlé Sap Water-Depth Schedule
            </h2>

            <DirectAnswerBox
              id="best-time-direct-answer"
              eyebrow="Direct Answer · MRC Hydrology & Navigation Rules"
              heading="When Should You Book a Mekong Cruise for Cool Weather vs. 100% Water Navigation?"
              answer="November through February gives the driest, coolest cruising climate (22°C–30°C / 72°F–86°F). Because Tonlé Sap Lake depth shifts up to 10 meters vertically between monsoon high water (August–November) and dry-season low water (mid-February–July), vessels requiring >1.2m draft can sail all the way to Siem Reap's lake pier only from August through mid-January; through the low-water months (roughly February–July), operators dock at Kampong Cham or Phnom Penh and run 4.5–5.5 hour private coaches."
              entityKeys={["mekong", "tonleSap", "mekongDelta", "mrc"]}
              metrics={[
                { value: "Nov – Feb", label: "Peak Cool Weather", sub: "22°C–30°C, low humidity" },
                { value: "9 – 10 m", label: "Peak Tonlé Sap Depth", sub: "Aug–Nov high-water crossing" },
                { value: "< 0.8 m", label: "Low-Water Lake Depth", sub: "Mar–May (coach to Siem Reap)" },
                { value: "475 km³", label: "Annual River Discharge", sub: "Mekong River Commission data" },
              ]}
            />

            <StructuredDataTable
              id="hydrology-season-table"
              caption="Mekong River Seasonal Water Level, Weather & Cruise Navigation Matrix"
              headers={["Season Window", "Avg Temp (Delta / Laos)", "Rainfall Pattern", "Tonlé Sap Navigation Status", "Best For"]}
              rows={[
                [
                  "Aug – Oct (High Water / Green Season)",
                  "26°C–32°C / 24°C–30°C",
                  "Brief 45–90 min afternoon monsoon showers",
                  "100% water navigation across Tonlé Sap & flooded cajuput canals",
                  "Lowest fares (15–30% savings), emerald paddy views, full water route",
                ],
                [
                  "Nov – Dec (Post-Monsoon Sweet Spot)",
                  "24°C–30°C / 18°C–27°C",
                  "Transitioning dry & clear",
                  "Full Tonlé Sap lake crossing stays viable into Dec–early Jan",
                  "Best overall balance of dry sunshine, lush foliage & uninterrupted sailing",
                ],
                [
                  "Jan – Feb (Peak Cool & Dry)",
                  "22°C–31°C / 16°C–28°C",
                  "Minimal precipitation, clear blue skies",
                  "Receding levels; late Jan–Feb vessels frequently transition to Kampong Cham",
                  "Walking excursions at Angkor Wat & Luang Prabang in mild temperatures",
                ],
                [
                  "Mar – May (Hot Dry / Low Water)",
                  "29°C–38°C / 26°C–36°C",
                  "Dry, intense tropical sun; Pi Mai water festival in Apr",
                  "Lake depth <0.8m; ships dock at Phnom Penh/Kampong Cham with AC coach transfer",
                  "Value promotions, empty temples, Laos gorges in shallow-draft ships",
                ],
                [
                  "Jun – Jul (Early Monsoon Rise)",
                  "26°C–33°C / 25°C–32°C",
                  "Refreshing tropical showers, heavy Delta fruit harvest",
                  "River rises steadily; shallow-draft vessels resume transitional sailings",
                  "Tropical orchard harvests (durian, rambutan) & uncrowded sites",
                ],
              ]}
              footnote="Cross-verified against Mekong River Commission (MRC) hydrometric stations and 2026/2027 vessel draft restrictions across 52 river ships."
            />

            <div className="grid md:grid-cols-2 gap-6">
              <WikimediaFigure assetKey="tonle-sap" />
              <WikimediaFigure assetKey="cai-rang" />
            </div>

            <SpecialistVerdictQuote specialistId="mai" />

            <AuthoritativeSourcesBox
              sourceIds={["mrc", "mrcPortal", "mrcGeography", "unescoAngkor", "vnat", "wikiMekong"]}
              entityKeys={["mekong", "tonleSap", "mekongDelta", "kampongCham", "phnomPenh", "siemReap", "luangPrabang", "mrc"]}
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
