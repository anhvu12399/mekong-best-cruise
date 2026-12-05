import { Metadata } from "next"
import { buildTitle } from "@/lib/seo"
import { LeadArticle, buildLeadArticleJsonLd, SITE_URL, type LeadArticleData } from "@/components/lead-article"

const title = "Viking Mekong River Cruise: Ships, 2027 Fares & Alternatives"
const description =
  "Viking Saigon and Viking Tonle compared: size, elevator, what the $4,299 fare includes, the 15-day Magnificent Mekong package, and four ships that rival them."

const data: LeadArticleData = {
  slug: "viking-mekong-river-cruise",
  headline: "Viking Mekong River Cruise: Ships, Fares and the Alternatives",
  eyebrow: "Independent Ship Guide · Viking on the Mekong",
  intro:
    "Viking runs two identical 80-guest ships between Ho Chi Minh City and Siem Reap. Here is what you get for the fare, where Viking is strong, and which ships beat it on price, size or docking.",
  image: "/images/viking_saigon_exterior.jpg",
  imageAlt: "Viking Saigon river cruise ship on the Mekong",
  specialistId: "emily",
  datePublished: "2026-12-05",
  readingTime: "6 min read",
  shortAnswerLabel: "The Short Answer",
  shortAnswer:
    "Viking sails the Mekong on two sister ships, Viking Saigon and Viking Tonle: 79 m, 40 staterooms, 80 guests and an elevator. The 7-night Ho Chi Minh City–Siem Reap cruise starts near $4,299 per person twin-share, with meals, beer and wine at lunch and dinner, daily excursions and Wi-Fi included. Viking mostly sells it inside a 15-day Magnificent Mekong package from $6,999.",
  stats: [
    { value: "2 ships", label: "Viking Saigon & Tonle" },
    { value: "80", label: "Guests per ship" },
    { value: "$4,299+", label: "7 nights, twin share" },
    { value: "Yes", label: "Elevator on board" },
  ],
  sections: [
    {
      h2: "The two Viking Mekong ships",
      paragraphs: [
        "Viking Saigon and Viking Tonle are sister ships built to the same plan: 79 metres long, 40 outside staterooms with veranda or French balcony, 80 guests and 58 crew. That is close to three crew for every four guests, high for a ship of this size.",
        "Both have an elevator, which matters on the Mekong: most ships in the Lower Mekong fleet have stairs only, so guests with limited mobility have a short list to choose from.",
      ],
      table: {
        headers: ["", "Viking Saigon", "Viking Tonle"],
        rows: [
          ["Length", "79 m", "79 m"],
          ["Staterooms / guests", "40 / 80", "40 / 80"],
          ["Crew", "58", "58"],
          ["Elevator", "Yes", "Yes"],
          ["7-night fare from", "$4,299 pp", "$4,299 pp"],
        ],
      },
    },
    {
      h2: "What the Viking fare includes",
      paragraphs: [
        "The cruise fare covers all meals on board, beer and wine with lunch and dinner, a guided shore excursion each day, Wi-Fi and port charges. Flights, the Cambodia visa, gratuities and drinks outside meal times are extra.",
        "Viking markets the Mekong mainly as the 15-day Magnificent Mekong programme, which adds hotel nights in Hanoi, Siem Reap and Ho Chi Minh City to the 7-night cruise, from about $6,999 per person.",
      ],
      bullets: [
        "Included: meals, beer and wine with lunch and dinner, daily excursions, Wi-Fi, port charges.",
        "Not included: international flights, Cambodia visa, gratuities, premium drinks.",
        "Like every ship except Emerald Harmony, Viking embarks outside central Saigon, so expect a coach transfer on day one.",
      ],
    },
    {
      h2: "Viking vs the ships it competes with",
      paragraphs: [
        "On the same Ho Chi Minh City–Siem Reap route, four ships sit in Viking's price band or just below it. Fares are 'from' per person twin-share, last checked November 2026; operators change them often, so ask for a live quote.",
      ],
      table: {
        headers: ["Ship", "Guests", "Elevator", "7 nights from", "Worth a look if…"],
        rows: [
          ["Viking Saigon / Tonle", "80", "Yes", "$4,299", "You want Viking's land package and an elevator"],
          ["APT Mekong Serenity", "88", "Yes", "$4,195", "You want an elevator and gratuities included"],
          ["AmaDara (AmaWaterways)", "124", "No", "$3,999", "You want twin balconies and a pool"],
          ["Avalon Saigon / Siem Reap", "36", "No", "$3,889–$4,100", "You want a much smaller ship"],
          ["Emerald Harmony", "84", "No", "$3,450", "You want to board in central Saigon"],
        ],
      },
    },
    {
      h2: "Who Viking suits, and who should look elsewhere",
      paragraphs: [
        "Viking suits travellers who want a known brand, a full land-and-cruise package and an elevator. It is less of a fit if you want only the cruise, a ship under 40 guests, or all drinks and tips included; for those, a smaller boutique ship or an all-inclusive ship such as Scenic Spirit usually fits better.",
      ],
    },
  ],
  faqs: [
    {
      q: "How much is a Viking Mekong river cruise?",
      a: "The 7-night cruise portion starts near $4,299 per person twin-share. Viking's 15-day Magnificent Mekong package, which adds hotels in Hanoi, Siem Reap and Ho Chi Minh City, starts around $6,999 per person.",
    },
    {
      q: "Which ships does Viking use on the Mekong?",
      a: "Viking Saigon and Viking Tonle, two 79 m sister ships with 40 outside staterooms, 80 guests, 58 crew and an elevator.",
    },
    {
      q: "Do Viking Mekong ships have an elevator?",
      a: "Yes. Both Viking ships have an elevator. The other Lower Mekong ships with one are APT Mekong Serenity, Scenic Spirit, Mekong Jewel, Mekong Navigator and Victoria Mekong; the rest have stairs only.",
    },
    {
      q: "What is a good alternative to Viking on the Mekong?",
      a: "APT Mekong Serenity is the closest match (elevator, similar fare, gratuities included). Avalon's 36-guest ships are much smaller, and Emerald Harmony is the only ship that boards in central Saigon.",
    },
  ],
  sources: [
    { label: "Viking River Cruises: official site", href: "https://www.vikingrivercruises.com" },
    { label: "Mekong River Commission: the Mekong basin", href: "https://www.mrcmekong.org" },
    { label: "UNESCO World Heritage Centre: Angkor", href: "https://whc.unesco.org/en/list/668" },
  ],
  about: [
    { name: "Viking (cruise line)", sameAs: "https://en.wikipedia.org/wiki/Viking_(cruise_line)" },
    { name: "Mekong River", sameAs: "https://en.wikipedia.org/wiki/Mekong" },
    { name: "River cruise", sameAs: "https://en.wikipedia.org/wiki/River_cruise" },
  ],
  cta: {
    heading: "Compare Viking with the ships that rival it",
    body: "Tell us your month and group size. A specialist sends live cabin availability and a side-by-side quote for Viking-class ships on your dates.",
    button: "Plan my cruise",
    href: "/plan-your-journey?itinerary=vietnam-cambodia",
  },
  quoteShips: ["Viking Saigon / Viking Tonle", "APT Mekong Serenity", "AmaDara", "Avalon Saigon / Siem Reap", "Emerald Harmony", "Not sure, please suggest"],
  related: [
    { label: "Viking Saigon", href: "/ships/viking-saigon" },
    { label: "Viking Tonle", href: "/ships/viking-tonle" },
    { label: "AmaWaterways on the Mekong", href: "/travel-ideas/amawaterways-mekong-river-cruise" },
    { label: "Scenic on the Mekong", href: "/travel-ideas/scenic-mekong-river-cruise" },
    { label: "All ships ranked", href: "/travel-ideas/mekong-river-cruise-ships-compared-ranking" },
  ],
}

export const metadata: Metadata = {
  title: buildTitle(title),
  description,
  keywords: ["viking mekong river cruise", "viking mekong cruise", "viking mekong cruise ship", "viking magnificent mekong", "viking mekong river cruise reviews"],
  alternates: { canonical: `${SITE_URL}/travel-ideas/${data.slug}` },
  openGraph: { title, description, type: "article", url: `${SITE_URL}/travel-ideas/${data.slug}`, images: [{ url: `${SITE_URL}${data.image}`, width: 1200, height: 630, alt: data.imageAlt }] },
}

export default function Page() {
  return <LeadArticle data={data} jsonLd={buildLeadArticleJsonLd(data, title, description)} />
}
