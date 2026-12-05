import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const voyages = [
  {
    numeral: "I",
    title: "The Boutique Expedition",
    duration: "5 days",
    route: "Small-ship Mekong",
    blurb: "An intimate ship, few guests, and the quiet tributaries larger vessels cannot reach.",
    image: "/images/banner_1.avif",
    alt: "Mekong Sun river cruise ship moored at Luang Prabang, Laos",
    href: "/itineraries/small-ship",
  },
  {
    numeral: "II",
    title: "Saigon to Angkor",
    duration: "7–8 days",
    route: "Vietnam ↔ Cambodia",
    blurb: "The classic crossing: floating markets, Phnom Penh's palaces, and dawn at Angkor Wat.",
    image: "/images/hero-1.avif",
    alt: "Wooden river boats on the Mekong under an evening sky",
    href: "/itineraries/vietnam-cambodia",
  },
  {
    numeral: "III",
    title: "The Full Mekong Story",
    duration: "10 days",
    route: "Delta · Cambodia · Laos",
    blurb: "From the delta's coconut canals to the temple towns upstream, told in one journey.",
    image: "/images/hero-4.avif",
    alt: "Morning trade at Cai Rang floating market, Can Tho",
    href: "/itineraries/full-mekong-story",
  },
  {
    numeral: "IV",
    title: "Rivers of Indochina",
    duration: "15 days",
    route: "Vietnam · Cambodia · Laos",
    blurb: "A grand tour across three kingdoms, pairing river nights with the region's great cities.",
    image: "/images/dest_cambodia_hero.avif",
    alt: "Angkor Wat temple reflected in its pond at sunrise",
    href: "/itineraries/rivers-of-indochina",
  },
]

export function SignatureVoyages() {
  return (
    <section id="voyages" aria-labelledby="voyages-heading" className="relative bg-ink text-ivory py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.05] lux-grain pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14 lg:mb-20">
          <div className="max-w-2xl">
            <p className="text-[10px] md:text-[11px] tracking-[0.3em] md:tracking-[0.45em] uppercase text-gold mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-gold/60" />
              Signature Voyages
            </p>
            <h2 id="voyages-heading" className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
              Four ways to know <span className="italic text-gold-light">the Mekong</span>
            </h2>
          </div>
          <p className="max-w-sm text-ivory/60 text-sm leading-relaxed">
            Every voyage can be tailored — ship, cabin, direction and pace — by a specialist based in Can Tho,
            Phnom Penh or Siem Reap — on the river itself.
          </p>
        </div>

        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {voyages.map((v) => (
            <li key={v.href}>
              <Link
                href={v.href}
                className="group relative block aspect-[3/4.4] overflow-hidden bg-ink-soft"
              >
                <Image
                  src={v.image}
                  alt={v.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/10 transition-opacity duration-700 group-hover:from-ink/95" />
                <div className="absolute inset-3 border border-ivory/0 group-hover:border-gold/50 transition-colors duration-700" />

                <div className="absolute top-6 left-6 right-6 flex items-start justify-between">
                  <span className="font-serif italic text-gold text-2xl">{v.numeral}</span>
                  <span className="text-[10px] tracking-[0.3em] uppercase text-ivory/80 border border-ivory/30 px-3 py-1.5 backdrop-blur-sm">
                    {v.duration}
                  </span>
                </div>

                <div className="absolute bottom-0 inset-x-0 p-6">
                  <p className="text-[10px] tracking-[0.3em] uppercase text-gold/90 mb-3">{v.route}</p>
                  <h3 className="font-serif text-2xl lg:text-[1.65rem] leading-tight">{v.title}</h3>
                  <p className="mt-3 text-sm text-ivory/70 leading-relaxed max-h-0 opacity-0 group-hover:max-h-32 group-hover:opacity-100 transition-all duration-700 overflow-hidden">
                    {v.blurb}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-ivory/80 group-hover:text-gold transition-colors">
                    View voyage <ArrowUpRight size={14} />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-14 text-center">
          <Link
            href="/cruises"
            className="inline-flex items-center gap-3 border border-gold/50 text-gold hover:bg-gold hover:text-ink px-10 py-4 text-[11px] font-semibold tracking-[0.3em] uppercase transition-colors duration-500"
          >
            All Mekong cruises & ships
          </Link>
        </div>
      </div>
    </section>
  )
}
