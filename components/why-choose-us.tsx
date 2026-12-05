import Link from "next/link"
import { Shield, Users, Landmark, Heart, Star, Headphones } from "lucide-react"

/**
 * Trust claims kept consistent with the rest of the site:
 * - licence year matches the VNAT credential in the TravelAgency JSON-LD (2017)
 * - specialist tenure comes from SPECIALIST_QUOTES (7–15 years)
 * - rating links to the public Tripadvisor listing
 */
const features = [
  {
    icon: Landmark,
    title: "Licensed & accountable",
    description:
      "An International Tour Operator licensed by the Vietnam National Authority of Tourism (79-0743/2017), with a registered US parent company in New York.",
  },
  {
    icon: Users,
    title: "Specialists who live on the river",
    description:
      "Our specialists are based in Can Tho, Phnom Penh and Siem Reap, with 7 to 15 years each guiding and planning Mekong journeys.",
  },
  {
    icon: Shield,
    title: "Independent ship comparison",
    description:
      "We compare every Mekong ship on cabins, decks, elevators, draft and tariffs — so the advice fits you, not a single cruise line.",
  },
  {
    icon: Heart,
    title: "Travel that gives back",
    description:
      "We favour operators and village partners who protect the river's ecology and keep income in the communities along its banks.",
  },
  {
    icon: Star,
    title: "4.9 / 5 from our guests",
    description:
      "Rated 4.9 out of 5 by travellers on Tripadvisor. Read the reviews in full — we link to them rather than paraphrase them.",
  },
  {
    icon: Headphones,
    title: "Before, during & after",
    description:
      "One specialist from first question to final transfer, with on-the-ground support in Vietnam and Cambodia while you travel.",
  },
]

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-heading" className="py-24 lg:py-32 bg-ivory">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-[10px] md:text-[11px] tracking-[0.3em] md:tracking-[0.45em] uppercase text-lacquer mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-lacquer/60" />
              Why Travel With Us
            </p>
            <h2 id="why-heading" className="font-serif text-4xl md:text-5xl text-ink leading-[1.08]">
              The Mekong deserves to be <span className="italic text-gold-dark">experienced well.</span>
            </h2>
            <p className="mt-8 text-ink/70 leading-[1.85] max-w-md">
              We are storytellers and planners, but above all people who know this river. Every journey carries
              that knowledge — and a deep respect for the land and the people who live along it.
            </p>

            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-ink/10 pt-8">
              <div>
                <dt className="text-[10px] tracking-[0.25em] uppercase text-ink/50">Licensed</dt>
                <dd className="font-serif text-3xl text-ink mt-2">2017</dd>
              </div>
              <div>
                <dt className="text-[10px] tracking-[0.25em] uppercase text-ink/50">Specialists</dt>
                <dd className="font-serif text-3xl text-ink mt-2">7–15<span className="text-base italic text-gold-dark"> yrs</span></dd>
              </div>
              <div>
                <dt className="text-[10px] tracking-[0.25em] uppercase text-ink/50">Tripadvisor</dt>
                <dd className="font-serif text-3xl text-ink mt-2">4.9<span className="text-base italic text-gold-dark"> / 5</span></dd>
              </div>
            </dl>

            <Link
              href="/about-us"
              className="mt-10 inline-block text-[11px] tracking-[0.3em] uppercase font-semibold text-ink border-b border-gold pb-2 hover:text-lacquer transition-colors"
            >
              Read our story →
            </Link>
          </div>

          <ul className="lg:col-span-7 grid sm:grid-cols-2 gap-px bg-ink/10 border border-ink/10">
            {features.map(({ icon: Icon, title, description }) => (
              <li key={title} className="bg-ivory p-8 group hover:bg-white transition-colors duration-500">
                <span className="inline-flex w-11 h-11 rotate-45 border border-gold/50 items-center justify-center mb-7 group-hover:bg-gold/10 transition-colors">
                  <Icon size={17} strokeWidth={1.5} className="-rotate-45 text-gold-dark" aria-hidden="true" />
                </span>
                <h3 className="font-serif text-xl text-ink leading-snug mb-3">{title}</h3>
                <p className="text-ink/60 text-sm leading-relaxed">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
