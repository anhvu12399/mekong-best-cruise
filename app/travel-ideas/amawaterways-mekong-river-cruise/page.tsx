import { Metadata } from "next"
import { buildTitle } from "@/lib/seo"
import { LeadArticle, buildLeadArticleJsonLd, SITE_URL, type LeadArticleData } from "@/components/lead-article"

const title = "AmaWaterways Mekong River Cruise: AmaDara vs AmaMaya (2027)"
const description =
  "AmaDara or AmaMaya? Size, twin-balcony cabins, routes, what each fare includes and the 2027 prices, from $2,029 promotional to $3,999, explained by Mekong specialists."

const data: LeadArticleData = {
  slug: "amawaterways-mekong-river-cruise",
  headline: "AmaWaterways on the Mekong: AmaDara vs AmaMaya",
  eyebrow: "Independent Ship Guide · AmaWaterways",
  intro:
    "AmaWaterways runs two ships on the Lower Mekong. They share the twin-balcony idea but differ in size, route and price. Here is how to choose between them.",
  image: "/images/amadara_exterior.jpg",
  imageAlt: "AmaDara river cruise ship on the Mekong",
  specialistId: "emily",
  datePublished: "2026-12-05",
  readingTime: "6 min read",
  shortAnswerLabel: "The Short Answer",
  shortAnswer:
    "AmaWaterways sails the Mekong on AmaDara (62 staterooms, 124 guests) and AmaMaya (60 staterooms, 120 guests). AmaDara's 7-night Ho Chi Minh City–Siem Reap cruise starts near $3,999 per person twin-share. AmaMaya's 7-night 'Charms & Riches of the Mekong' runs My Tho–Kampong Cham, with partner promotions from $2,029 against a $3,400 rack fare. Neither ship has an elevator.",
  stats: [
    { value: "2 ships", label: "AmaDara & AmaMaya" },
    { value: "120–124", label: "Guests per ship" },
    { value: "$2,029+", label: "7 nights, promo fare" },
    { value: "No", label: "Elevator on board" },
  ],
  sections: [
    {
      h2: "AmaDara and AmaMaya side by side",
      paragraphs: [
        "Both ships are built around AmaWaterways' twin-balcony staterooms: a French balcony plus a full outside balcony in the same cabin. AmaMaya is adding twin balconies to every stateroom from January 2027.",
        "At 120 to 124 guests they are among the larger ships on the Lower Mekong, which means more dining and lounge space but busier excursions than on a 36- or 60-guest ship.",
      ],
      table: {
        headers: ["", "AmaDara", "AmaMaya"],
        rows: [
          ["Staterooms / guests", "62 / 124", "60 / 120"],
          ["Crew", "52", "54"],
          ["Elevator", "No", "No"],
          ["7-night route", "Ho Chi Minh City ↔ Siem Reap", "My Tho ↔ Kampong Cham"],
          ["7-night fare from", "$3,999 pp", "$2,029 promo · $3,400 rack"],
          ["Short options", "3N from $1,699 · 4N from $2,299", "3N from $1,490 · 4N from $1,790"],
        ],
      },
    },
    {
      h2: "What the fares include",
      paragraphs: [
        "AmaDara's fare includes all meals, wine, beer and soft drinks with lunch and dinner, daily excursions and Wi-Fi. AmaMaya goes further on drinks: unlimited house wine, beer and local spirits, plus meals in the main restaurant and The Chef's Table, daily excursions, Wellness Host classes and Wi-Fi.",
        "On AmaMaya, budget about $280 per person for port charges on top of the fare. Flights, the Cambodia visa and gratuities are extra on both ships.",
      ],
    },
    {
      h2: "Which AmaWaterways ship should you book?",
      paragraphs: [
        "Choose AmaDara if you want the full run to Siem Reap and the Angkor temples within the cruise. Choose AmaMaya if price matters most: the promotional fare is roughly 40% under rack, but the 7-night route ends at Kampong Cham, so plan the onward road transfer to Siem Reap.",
      ],
      bullets: [
        "Best value: AmaMaya on a partner promotion (from $2,029).",
        "Full route to Siem Reap: AmaDara (from $3,999).",
        "Need an elevator: neither; look at Viking, APT Mekong Serenity or Scenic Spirit instead.",
      ],
    },
    {
      h2: "How AmaWaterways compares on the same route",
      paragraphs: ["Fares are 'from' per person twin-share, checked November 2026. Ask for live prices on your dates."],
      table: {
        headers: ["Ship", "Guests", "Elevator", "7 nights from"],
        rows: [
          ["AmaMaya", "120", "No", "$2,029 (promo)"],
          ["AmaDara", "124", "No", "$3,999"],
          ["Emerald Harmony", "84", "No", "$3,450"],
          ["APT Mekong Serenity", "88", "Yes", "$4,195"],
          ["Viking Saigon / Tonle", "80", "Yes", "$4,299"],
        ],
      },
    },
  ],
  faqs: [
    {
      q: "How much is an AmaWaterways Mekong river cruise?",
      a: "AmaDara's 7-night Ho Chi Minh City–Siem Reap cruise starts near $3,999 per person twin-share. AmaMaya's 7-night My Tho–Kampong Cham cruise has partner promotions from $2,029 (rack fare from $3,400, plus about $280 port charges).",
    },
    {
      q: "What is the difference between AmaDara and AmaMaya?",
      a: "They are similar in size (124 and 120 guests). AmaDara sails all the way to Siem Reap; AmaMaya's 7-night route ends at Kampong Cham but includes more drinks and is often cheaper on promotion.",
    },
    {
      q: "Do AmaWaterways Mekong ships have twin balconies?",
      a: "Yes. AmaDara has twin-balcony staterooms, and AmaMaya is fitting twin balconies to every stateroom from January 2027.",
    },
    {
      q: "Do AmaDara or AmaMaya have an elevator?",
      a: "No. Travellers who need an elevator should compare Viking Saigon or Tonle, APT Mekong Serenity, Mekong Jewel, Mekong Navigator, Victoria Mekong or Scenic Spirit.",
    },
  ],
  sources: [
    { label: "AmaWaterways: official site", href: "https://www.amawaterways.com" },
    { label: "Mekong River Commission: the Mekong basin", href: "https://www.mrcmekong.org" },
    { label: "UNESCO World Heritage Centre: Angkor", href: "https://whc.unesco.org/en/list/668" },
  ],
  about: [
    { name: "AmaWaterways", sameAs: "https://en.wikipedia.org/wiki/AmaWaterways" },
    { name: "Mekong River", sameAs: "https://en.wikipedia.org/wiki/Mekong" },
    { name: "River cruise", sameAs: "https://en.wikipedia.org/wiki/River_cruise" },
  ],
  cta: {
    heading: "Check AmaWaterways promotions on your dates",
    body: "Promotional fares come and go by departure. Send your month and group size and we reply with live AmaDara and AmaMaya availability, plus two alternatives.",
    button: "Plan my cruise",
    href: "/plan-your-journey?itinerary=vietnam-cambodia",
  },
  quoteShips: ["AmaDara", "AmaMaya", "Either AmaWaterways ship", "Not sure, please suggest"],
  related: [
    { label: "AmaDara", href: "/ships/amadara" },
    { label: "AmaMaya", href: "/ships/ama-maya" },
    { label: "Viking on the Mekong", href: "/travel-ideas/viking-mekong-river-cruise" },
    { label: "Mekong cruise deals", href: "/travel-ideas/mekong-river-cruise-deals" },
    { label: "All ships ranked", href: "/travel-ideas/mekong-river-cruise-ships-compared-ranking" },
  ],
}

export const metadata: Metadata = {
  title: buildTitle(title),
  description,
  keywords: ["amawaterways mekong river cruise", "amawaterways mekong cruise", "amadara", "amamaya", "ama waterways mekong river cruise"],
  alternates: { canonical: `${SITE_URL}/travel-ideas/${data.slug}` },
  openGraph: { title, description, type: "article", url: `${SITE_URL}/travel-ideas/${data.slug}`, images: [{ url: `${SITE_URL}${data.image}`, width: 1200, height: 630, alt: data.imageAlt }] },
}

export default function Page() {
  return <LeadArticle data={data} jsonLd={buildLeadArticleJsonLd(data, title, description)} />
}
