import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

/**
 * Editorial opening of the homepage. Server-rendered so crawlers and AI engines
 * read the brand statement, the figures and the named curator in raw HTML.
 */
export function HomeOverture({ totalShips }: { totalShips: number }) {
  const figures = [
    { value: "4,909", unit: "km", label: "of river, source to sea", note: "Mekong River Commission" },
    { value: String(totalShips), unit: "ships", label: "inspected & compared", note: "Lower, Delta & Upper Mekong" },
    { value: "6", unit: "nations", label: "one river, many worlds", note: "China to the Vietnamese delta" },
  ]

  return (
    <section id="overture" aria-labelledby="overture-heading" className="relative bg-ivory overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-12 py-24 lg:py-36 grid lg:grid-cols-12 gap-16 lg:gap-12 items-center">
        {/* Text */}
        <div className="lg:col-span-6 lg:pr-8">
          <p className="text-[10px] md:text-[11px] tracking-[0.3em] md:tracking-[0.45em] uppercase text-lacquer mb-8 flex items-center gap-4">
            <span className="h-px w-10 bg-lacquer/60" />
            The Art of Slow River Travel
          </p>
          <h2 id="overture-heading" className="font-serif text-4xl md:text-5xl lg:text-[3.6rem] text-ink leading-[1.05]">
            The river, at the pace
            <span className="italic text-gold-dark"> it asks for.</span>
          </h2>

          <p className="lux-dropcap mt-10 text-ink/75 text-base md:text-lg leading-[1.85]">
            The Mekong is not a backdrop. It is a character — fishermen casting before dawn, saffron robes at
            the morning alms, the bells of a Khmer pagoda drifting across the water at dusk. A Mekong river
            cruise lets you meet it slowly: a handful of suites, a crew that knows every bend, and days shaped
            around the light rather than a timetable.
          </p>
          <p className="mt-6 text-ink/70 text-base leading-[1.85]">
            We are a licensed Mekong specialist based in Ho Chi Minh City. We compare the ships we recommend
            cabin by cabin and deck by deck, and match each traveller to the right vessel, season and
            direction of travel — from three-night Delta escapes to fifteen-day journeys across Indochina.
          </p>

          {/* Named curator — E-E-A-T */}
          <div className="mt-10 flex items-center gap-4">
            <div className="relative w-14 h-14 rounded-full overflow-hidden ring-1 ring-gold/60 ring-offset-4 ring-offset-ivory">
              <Image src="/images/specialist_emily.png" alt="Emily Nguyen, Lead Mekong Delta Specialist" fill sizes="56px" className="object-cover" />
            </div>
            <div>
              <p className="font-serif italic text-xl text-ink">Emily Nguyen</p>
              <p className="text-[11px] tracking-[0.2em] uppercase text-ink/55">
                Lead Mekong Delta Specialist · 11 years on the river
              </p>
            </div>
          </div>

          <Link
            href="/about-us"
            className="group mt-10 inline-flex items-center gap-3 text-[11px] tracking-[0.3em] uppercase font-semibold text-ink border-b border-gold pb-2 hover:text-lacquer transition-colors"
          >
            Our story & credentials
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Image collage */}
        <div className="lg:col-span-6 relative h-[520px] md:h-[620px]">
          <div className="absolute top-0 right-0 w-[78%] h-[78%] overflow-hidden">
            <Image
              src="/images/luxury_sunset_balcony.avif"
              alt="Private veranda aboard the Gecko Eyes river ship"
              fill
              sizes="(max-width: 1024px) 80vw, 40vw"
              className="object-cover hover:scale-[1.04] transition-transform duration-[2500ms]"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-[52%] h-[48%] overflow-hidden border-[10px] border-ivory shadow-[0_30px_60px_-20px_rgba(11,28,36,0.45)]">
            <Image
              src="/images/fine-dining-deck.avif"
              alt="Dining room aboard the Mekong Saga river ship"
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover"
            />
          </div>
          {/* Gold frame offset */}
          <div className="absolute top-8 right-8 w-[78%] h-[78%] border border-gold/50 -z-0 translate-x-4 -translate-y-4 pointer-events-none" />
          <p className="absolute bottom-6 right-0 max-w-[40%] font-serif italic text-ink/60 text-sm leading-snug">
            Dinner on deck, as the sun touches the water.
          </p>
        </div>
      </div>

      {/* Figures */}
      <div className="border-t border-ink/10">
        <dl className="mx-auto max-w-7xl px-6 lg:px-12 grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-ink/10">
          {figures.map((f) => (
            <div key={f.label} className="py-10 sm:px-8 first:sm:pl-0 text-center sm:text-left">
              <dt className="sr-only">{f.label}</dt>
              <dd>
                <span className="font-serif text-5xl md:text-6xl text-ink">{f.value}</span>
                <span className="ml-2 font-serif italic text-xl text-gold-dark">{f.unit}</span>
                <span className="block mt-3 text-[11px] tracking-[0.3em] uppercase text-ink/70">{f.label}</span>
                <span className="block mt-1 text-xs text-ink/45">{f.note}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
