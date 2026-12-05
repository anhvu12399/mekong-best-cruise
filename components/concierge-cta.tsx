import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SPECIALIST_QUOTES } from "@/lib/entity-grounding"

export function ConciergeCta() {
  const specialists = Object.values(SPECIALIST_QUOTES)

  return (
    <section aria-labelledby="concierge-heading" className="relative overflow-hidden bg-ink text-ivory">
      <Image
        src="/images/exp_astrology.avif"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/60" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-12 py-24 lg:py-32 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-[10px] md:text-[11px] tracking-[0.3em] md:tracking-[0.45em] uppercase text-gold mb-6 flex items-center gap-4">
            <span className="h-px w-10 bg-gold/60" />
            Private Concierge
          </p>
          <h2 id="concierge-heading" className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
            Begin with a conversation,
            <span className="block italic text-gold-light">not a booking form.</span>
          </h2>
          <p className="mt-8 text-ivory/70 leading-relaxed max-w-lg">
            Tell us when you would like to travel and how you like to travel. A specialist who lives on the
            Mekong will compare ships, cabins and water levels for your dates, then shape the journey around you.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link
              href="/plan-your-journey"
              className="group inline-flex items-center justify-center gap-3 bg-gold text-ink px-8 py-4 text-[11px] font-semibold tracking-[0.3em] uppercase hover:bg-ivory transition-colors duration-500"
            >
              Plan my journey
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/our-specialists"
              className="inline-flex items-center justify-center border border-ivory/35 px-8 py-4 text-[11px] font-semibold tracking-[0.3em] uppercase hover:border-gold hover:text-gold transition-colors duration-500"
            >
              Meet the specialists
            </Link>
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-4 lg:gap-6">
          {specialists.map((s, i) => (
            <li key={s.id} className={i % 2 === 1 ? "translate-y-8" : ""}>
              <Link href="/our-specialists" className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-ink-soft">
                  <Image
                    src={s.img}
                    alt={`${s.name}, ${s.role}`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 22vw"
                    className="object-cover grayscale-[35%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1500ms]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-3 md:p-4">
                    <p className="font-serif text-base md:text-lg leading-tight">{s.name}</p>
                    <p className="text-[9px] md:text-[10px] tracking-[0.15em] md:tracking-[0.2em] uppercase text-gold/90 mt-1 truncate">
                      {s.years ? `${s.years} yrs · ` : ""}{s.location.split(/[,&]/)[0].trim()}
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-xs text-ivory/55 leading-snug">{s.role}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
