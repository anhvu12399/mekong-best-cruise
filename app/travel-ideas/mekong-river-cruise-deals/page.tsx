import { Metadata } from "next"
import { buildTitle } from "@/lib/seo"
import { LeadArticle, buildLeadArticleJsonLd, SITE_URL, type LeadArticleData } from "@/components/lead-article"

const title = "Mekong River Cruise Deals 2027: Real Promo Fares vs Rack Rates"
const description =
  "Affordable Mekong river cruises: verified promotional fares against rack rates (AmaMaya $2,029 vs $3,400), the cheapest 7-night ships, short 1–4 night options and five ways to pay less."

const data: LeadArticleData = {
  slug: "mekong-river-cruise-deals",
  headline: "Mekong River Cruise Deals: Where the Real Savings Are",
  eyebrow: "Deals & Value · Updated December 2026",
  intro:
    "Most 'deals' are just rack fares with a banner. These are the promotional fares we have checked against each operator's published price, and the cheapest ways onto the river.",
  image: "/images/victoria_mekong_sideview.jpg",
  imageAlt: "Victoria Mekong river cruise ship sailing the Mekong",
  specialistId: "emily",
  datePublished: "2026-12-05",
  readingTime: "6 min read",
  shortAnswerLabel: "The Short Answer",
  shortAnswer:
    "The best Mekong cruise deals in our November 2026 check were AmaMaya at $2,029 per person for 7 nights (rack $3,400) and La Marguerite at $1,904 (rack $2,800). The cheapest 7-night ship overall is Victoria Mekong from $1,690. For a short taste, one-night Mekong Delta cruises start near $239. Promotions are date-specific, so quote your exact month.",
  stats: [
    { value: "$1,690", label: "Cheapest 7 nights" },
    { value: "~40%", label: "AmaMaya promo vs rack" },
    { value: "$239", label: "1-night Delta from" },
    { value: "$790", label: "3-night Lower Mekong from" },
  ],
  sections: [
    {
      h2: "Verified promotions against rack fares",
      paragraphs: [
        "Each row is a per-person twin-share fare from our November 2026 check, set against the operator's own published rack rate. These promotions apply to specific departures and cabin grades, so availability changes week to week.",
      ],
      table: {
        headers: ["Ship", "Cruise", "Promo from", "Rack from", "Saving"],
        rows: [
          ["AmaMaya", "7 nights My Tho–Kampong Cham", "$2,029", "$3,400", "~40%"],
          ["La Marguerite", "7 nights Ho Chi Minh City–Siem Reap", "$1,904", "$2,800", "~32%"],
          ["Bassac", "1 night Cai Be–Can Tho", "$283", "$373", "~24%"],
          ["Mekong Eyes Classic", "1 night Cai Be–Can Tho", "$244", "$344", "~29%"],
        ],
      },
    },
    {
      h2: "The cheapest 7-night Mekong cruises",
      paragraphs: [
        "On the full Vietnam–Cambodia route, these ships start lowest. 'Cheapest' does not mean basic: Victoria Mekong is one of only seven Lower Mekong ships with an elevator.",
      ],
      table: {
        headers: ["Ship", "Route", "7 nights from", "Notes"],
        rows: [
          ["Victoria Mekong", "Can Tho ↔ Siem Reap", "$1,690", "Elevator; local beer and soft drinks included"],
          ["La Marguerite", "Ho Chi Minh City ↔ Siem Reap", "$1,904", "Early-bird promotion; 92 guests"],
          ["Toum Tiou II", "Ho Chi Minh City ↔ Siem Reap", "$1,990", "28 guests; entrance fees included"],
          ["AmaMaya", "My Tho ↔ Kampong Cham", "$2,029", "Partner promotion; drinks included"],
        ],
      },
    },
    {
      h2: "Short cruises when budget or time is tight",
      paragraphs: [
        "You do not need a full week. The Lower Mekong route splits into a 3-night Vietnam leg and a 4-night Cambodia leg, and the Mekong Delta has one- and two-night boats.",
      ],
      bullets: [
        "1 night, Cai Be–Can Tho: Mekong Saga from $239, Mekong Eyes Classic from $244, Bassac from $283.",
        "3 nights, Can Tho–Phnom Penh: Victoria Mekong from $790.",
        "3 nights, Ho Chi Minh City–Phnom Penh: Toum Tiou II from $890.",
        "4 nights, Phnom Penh–Can Tho: Victoria Mekong from $990.",
      ],
    },
    {
      h2: "Five ways to pay less without a worse trip",
      paragraphs: [],
      bullets: [
        "Be flexible by a week or two: promotional fares are attached to specific departures.",
        "Compare what is included, not the headline fare: drinks, tips and transfers can add several hundred dollars per person.",
        "Consider a 3- or 4-night leg instead of the full 7 nights.",
        "Pick a heritage or boutique ship over the big-brand ships on the same route.",
        "Ask a specialist to check partner allocations, which are not always on the operator's own site.",
      ],
    },
  ],
  faqs: [
    {
      q: "What is the cheapest Mekong river cruise?",
      a: "For 7 nights, Victoria Mekong from about $1,690 per person twin-share (Can Tho to Siem Reap). For a short trip, one-night Mekong Delta cruises start near $239.",
    },
    {
      q: "Are there Mekong river cruise deals for 2027?",
      a: "Yes. In our November 2026 check, AmaMaya was on partner promotion from $2,029 against a $3,400 rack fare, and La Marguerite from $1,904 against $2,800. Promotions are tied to specific departures.",
    },
    {
      q: "How can I get an affordable Mekong river cruise?",
      a: "Travel on a promotional departure, choose a heritage or boutique ship, take a 3- or 4-night leg instead of a full week, and compare inclusions rather than headline fares.",
    },
    {
      q: "Do cheap Mekong cruises still include excursions?",
      a: "Usually yes. Victoria Mekong, La Marguerite and Toum Tiou II all include meals and guided excursions; check drinks, tips and transfers, which vary by ship.",
    },
  ],
  sources: [
    { label: "Mekong River Commission: the Mekong basin", href: "https://www.mrcmekong.org" },
    { label: "Vietnam National Authority of Tourism", href: "https://vietnamtourism.gov.vn" },
    { label: "UNESCO World Heritage Centre: Angkor", href: "https://whc.unesco.org/en/list/668" },
  ],
  about: [
    { name: "Mekong River", sameAs: "https://en.wikipedia.org/wiki/Mekong" },
    { name: "Mekong Delta", sameAs: "https://en.wikipedia.org/wiki/Mekong_Delta" },
    { name: "River cruise", sameAs: "https://en.wikipedia.org/wiki/River_cruise" },
  ],
  cta: {
    heading: "Get this week's promotions for your dates",
    body: "Tell us your month, group size and budget. We check live promotional fares across the fleet and send the three best-value options.",
    button: "Plan my cruise",
    href: "/plan-your-journey",
  },
  quoteShips: ["Best value 7-night cruise", "AmaMaya promotion", "La Marguerite promotion", "Victoria Mekong", "Short 1–4 night cruise", "Not sure, please suggest"],
  related: [
    { label: "Cruise cost breakdown", href: "/travel-ideas/mekong-cruise-cost" },
    { label: "Price comparison", href: "/mekong-cruise-cost-comparison" },
    { label: "AmaWaterways on the Mekong", href: "/travel-ideas/amawaterways-mekong-river-cruise" },
    { label: "3 vs 7 days", href: "/travel-ideas/3-days-vs-7-days" },
    { label: "How to book", href: "/travel-ideas/how-to-book-a-mekong-river-cruise" },
  ],
}

export const metadata: Metadata = {
  title: buildTitle(title),
  description,
  keywords: ["mekong river cruise deals", "affordable mekong river cruise", "mekong river cruise packages", "cheap mekong river cruise", "mekong cruise promotion 2027"],
  alternates: { canonical: `${SITE_URL}/travel-ideas/${data.slug}` },
  openGraph: { title, description, type: "article", url: `${SITE_URL}/travel-ideas/${data.slug}`, images: [{ url: `${SITE_URL}${data.image}`, width: 1200, height: 630, alt: data.imageAlt }] },
}

export default function Page() {
  return <LeadArticle data={data} jsonLd={buildLeadArticleJsonLd(data, title, description)} />
}
