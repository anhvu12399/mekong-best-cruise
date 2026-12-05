import { Metadata } from "next"
import { buildTitle } from "@/lib/seo"
import { LeadArticle, buildLeadArticleJsonLd, SITE_URL, type LeadArticleData } from "@/components/lead-article"

const title = "Scenic Mekong River Cruise: Scenic Spirit Fares & Inclusions"
const description =
  "Scenic Spirit on the Mekong: 68 guests, butler service, elevator and true all-inclusive fares from $7,800. What you get, and how it compares with Aqua Mekong, Uniworld and Viking."

const data: LeadArticleData = {
  slug: "scenic-mekong-river-cruise",
  headline: "Scenic on the Mekong: Is Scenic Spirit Worth the Fare?",
  eyebrow: "Independent Ship Guide · Scenic",
  intro:
    "Scenic Spirit is one of three ultra-luxury ships on the Lower Mekong. It costs nearly twice a Viking fare, so here is exactly what the extra money buys.",
  image: "/images/scenic_spirit_hero_hd.jpg",
  imageAlt: "Scenic Spirit luxury river cruise ship on the Mekong",
  specialistId: "emily",
  datePublished: "2026-12-05",
  readingTime: "5 min read",
  shortAnswerLabel: "The Short Answer",
  shortAnswer:
    "Scenic sails the Mekong on Scenic Spirit: 85 m, 34 suites, 68 guests, 56 crew and an elevator. The 7-night Ho Chi Minh City–Siem Reap cruise starts near $7,800 per person twin-share and is genuinely all-inclusive: premium drinks around the clock, a personal butler, private transfers, excursions and tips. Shorter 3- and 4-night segments start near $3,100 and $4,200.",
  stats: [
    { value: "68", label: "Guests" },
    { value: "56", label: "Crew" },
    { value: "$7,800+", label: "7 nights, all-inclusive" },
    { value: "Yes", label: "Elevator on board" },
  ],
  sections: [
    {
      h2: "What makes Scenic Spirit different",
      paragraphs: [
        "With 56 crew for 68 guests, Scenic Spirit has close to one crew member per guest, the highest service level on the Lower Mekong alongside Aqua Mekong. Every suite has a private Sun Lounge balcony, and the ship has an elevator, which only seven Lower Mekong ships offer.",
      ],
      bullets: [
        "34 suites, all with private Sun Lounge balconies.",
        "Personal butler for every suite.",
        "Elevator between decks.",
        "Short segments: Ho Chi Minh City–Phnom Penh (3 nights) and Phnom Penh–Siem Reap (4 nights).",
      ],
    },
    {
      h2: "What 'all-inclusive' means on Scenic",
      paragraphs: [
        "The fare includes unlimited premium spirits and wine at any hour, butler service, private transfers, guided excursions and gratuities. On mid-range ships these extras typically add several hundred dollars per person over a week, which narrows the real gap between Scenic and cheaper fares.",
      ],
    },
    {
      h2: "Scenic vs the other top-tier Mekong ships",
      paragraphs: ["Fares are 'from' per person twin-share, checked November 2026. Ask for live prices on your dates."],
      table: {
        headers: ["Ship", "Guests", "Crew", "Elevator", "From"],
        rows: [
          ["Scenic Spirit", "68", "56", "Yes", "$7,800 (7N, all-inclusive)"],
          ["Aqua Mekong", "40", "—", "No", "$9,800 (7N, all-inclusive)"],
          ["Mekong Mystique (Uniworld)", "68", "51", "No", "$7,199 (15-day package)"],
          ["Viking Saigon / Tonle", "80", "58", "Yes", "$4,299 (7N, drinks with meals)"],
        ],
      },
    },
    {
      h2: "Is Scenic worth it?",
      paragraphs: [
        "Scenic Spirit is worth it if you want an elevator, a butler and nothing to sign for. If you would rather spend less and pay for drinks as you go, Viking or APT Mekong Serenity give you an elevator at roughly half the fare. If the smallest possible ship matters more than an elevator, Aqua Mekong carries only 40 guests.",
      ],
    },
  ],
  faqs: [
    {
      q: "How much is a Scenic Mekong river cruise?",
      a: "Scenic Spirit's 7-night Ho Chi Minh City–Siem Reap cruise starts near $7,800 per person twin-share. The 3-night Ho Chi Minh City–Phnom Penh segment starts near $3,100 and the 4-night Phnom Penh–Siem Reap segment near $4,200.",
    },
    {
      q: "Is Scenic Spirit all-inclusive?",
      a: "Yes. The fare covers premium drinks around the clock, a personal butler, private transfers, guided excursions and gratuities.",
    },
    {
      q: "Does Scenic Spirit have an elevator?",
      a: "Yes. On the Lower Mekong only seven ships have one: Scenic Spirit, Viking Saigon, Viking Tonle, APT Mekong Serenity, Mekong Jewel, Mekong Navigator and Victoria Mekong.",
    },
    {
      q: "Scenic or Aqua Mekong?",
      a: "Scenic Spirit has an elevator, 68 guests and a lower fare (from $7,800). Aqua Mekong is smaller at 40 guests and starts near $9,800 but has no elevator.",
    },
  ],
  sources: [
    { label: "Scenic Luxury Cruises & Tours: official site", href: "https://www.scenicusa.com" },
    { label: "Mekong River Commission: the Mekong basin", href: "https://www.mrcmekong.org" },
    { label: "UNESCO World Heritage Centre: Angkor", href: "https://whc.unesco.org/en/list/668" },
  ],
  about: [
    { name: "Mekong River", sameAs: "https://en.wikipedia.org/wiki/Mekong" },
    { name: "River cruise", sameAs: "https://en.wikipedia.org/wiki/River_cruise" },
  ],
  cta: {
    heading: "Ask for Scenic Spirit availability",
    body: "Suites on 68-guest ships sell out early. Send your month and we reply with live Scenic Spirit availability and the closest all-inclusive alternative.",
    button: "Plan my cruise",
    href: "/plan-your-journey?itinerary=vietnam-cambodia",
  },
  quoteShips: ["Scenic Spirit", "Aqua Mekong", "Mekong Mystique (Uniworld)", "Not sure, please suggest"],
  related: [
    { label: "Scenic Spirit", href: "/ships/scenic-spirit" },
    { label: "Aqua Mekong", href: "/ships/aqua-mekong" },
    { label: "Viking on the Mekong", href: "/travel-ideas/viking-mekong-river-cruise" },
    { label: "Luxury Mekong cruises", href: "/travel-ideas/luxury-cruises" },
    { label: "All ships ranked", href: "/travel-ideas/mekong-river-cruise-ships-compared-ranking" },
  ],
}

export const metadata: Metadata = {
  title: buildTitle(title),
  description,
  keywords: ["scenic mekong river cruise", "scenic spirit mekong", "scenic cruise mekong river", "scenic mekong river cruise reviews", "luxury mekong river cruise"],
  alternates: { canonical: `${SITE_URL}/travel-ideas/${data.slug}` },
  openGraph: { title, description, type: "article", url: `${SITE_URL}/travel-ideas/${data.slug}`, images: [{ url: `${SITE_URL}${data.image}`, width: 1200, height: 630, alt: data.imageAlt }] },
}

export default function Page() {
  return <LeadArticle data={data} jsonLd={buildLeadArticleJsonLd(data, title, description)} />
}
