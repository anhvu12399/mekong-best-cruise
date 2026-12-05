import Image from "next/image"
import Link from "next/link"
import { WIKIMEDIA_IMAGES } from "@/lib/entity-grounding"

type Moment = {
  time: string
  title: string
  text: string
  href: string
  span: string
  /** Real, attributed Wikimedia Commons photo (used for named real-world places) */
  wiki?: string
  /** Own illustrative image (used for onboard moods that are not a specific place) */
  image?: string
  alt?: string
}

const moments: Moment[] = [
  {
    time: "Dawn",
    title: "A private sampan at first light",
    text: "Slip away before breakfast on a wooden sampan through mist-soft coconut canals.",
    image: "/images/exp_silent_drift.avif",
    alt: "Fisherman rowing a pirogue on the Mekong",
    href: "/travel-ideas/hidden-mekong",
    span: "lg:col-span-7 lg:row-span-2",
  },
  {
    time: "Sunrise",
    title: "Cái Răng floating market",
    text: "Wooden boats trade pomelo, pineapple and dragon fruit hull to hull on the Cần Thơ river.",
    wiki: "cai-rang",
    href: "/travel-ideas/floating-markets",
    span: "lg:col-span-5",
  },
  {
    time: "Morning",
    title: "The Pak Ou Caves by boat",
    text: "Thousands of Buddha figures in limestone grottoes above the Mekong, upstream of Luang Prabang.",
    wiki: "pak-ou",
    href: "/destinations/luang-prabang",
    span: "lg:col-span-5",
  },
  {
    time: "Afternoon",
    title: "Spa hours on the water",
    text: "Treatment rooms open to the river breeze on the Mekong's most refined ships.",
    image: "/images/jewel_spa.avif",
    alt: "Spa treatment room aboard the Mekong Symphony river ship",
    href: "/travel-ideas/luxury-cruises",
    span: "lg:col-span-4",
  },
  {
    time: "Golden hour",
    title: "Dinner as the sun sets",
    text: "Khmer and Vietnamese menus, a table on deck, and nothing between you and the river.",
    image: "/images/luxury_dining.avif",
    alt: "Dining tables set on the open deck of a Pandaw river ship",
    href: "/travel-ideas/redefining-luxury",
    span: "lg:col-span-4",
  },
  {
    time: "Before the crowds",
    title: "Angkor Wat at first light",
    text: "Your guide times the walk so the five towers rise over the reflecting pool as the sky turns gold.",
    wiki: "angkor-wat",
    href: "/destinations/siem-reap",
    span: "lg:col-span-4",
  },
]

export function LuxuryMoments() {
  return (
    <section aria-labelledby="moments-heading" className="bg-bone py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="lux-ornament text-[10px] md:text-[11px] tracking-[0.3em] md:tracking-[0.45em] uppercase mb-6">A Day on the River</p>
          <h2 id="moments-heading" className="font-serif text-4xl md:text-5xl lg:text-6xl text-ink leading-[1.05]">
            Rituals of <span className="italic text-lacquer">the Mekong</span>
          </h2>
          <p className="mt-6 text-ink/65 leading-relaxed">
            Luxury here is not marble and chandeliers. It is time, quiet and access — moments a large tour
            cannot give you. Availability varies by ship and itinerary; your specialist will tell you which
            voyages include each one.
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[260px] gap-4 lg:gap-5">
          {moments.map((m) => {
            const w = m.wiki ? WIKIMEDIA_IMAGES[m.wiki] : undefined
            const src = w?.src ?? m.image!
            const alt = w?.alt ?? m.alt ?? ""
            return (
              <li key={m.title} className={`${m.span} relative min-h-[280px] lg:min-h-0`}>
                <Link href={m.href} className="group relative block h-full min-h-[inherit] overflow-hidden bg-ink">
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                    className="object-cover opacity-90 transition-transform duration-[2200ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                  <div className="absolute inset-0 p-6 lg:p-8 flex flex-col justify-end text-ivory">
                    <span className="font-serif italic text-gold text-lg">{m.time}</span>
                    <h3 className="mt-1 font-serif text-2xl lg:text-[1.7rem] leading-tight">{m.title}</h3>
                    <p className="mt-2 text-sm text-ivory/75 leading-relaxed max-w-md">{m.text}</p>
                  </div>
                </Link>
                {w && (
                  <a
                    href={w.commonsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-3 right-3 z-10 max-w-[75%] truncate bg-ink/55 backdrop-blur-sm px-2 py-1 text-[9px] tracking-wide text-ivory/80 hover:text-gold transition-colors"
                  >
                    Photo: {w.author} · {w.license} · Wikimedia Commons
                  </a>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
