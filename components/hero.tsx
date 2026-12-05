"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight, ArrowRight, ArrowDown } from "lucide-react"

const heroSlides = [
  {
    image: "/images/mekong_princess_exterior.jpg",
    alt: "Mekong Princess, a boutique river cruise ship, passing a Cambodian village on the Mekong",
    position: "object-[58%_70%] md:object-center",
    eyebrow: "Voyage I · Cambodia by River",
    line: "Some journeys are taken. This one stays with you.",
    details: ["3–8 nights", "Vietnam & Cambodia", "Boutique ships"],
    link: "/cruises",
    linkLabel: "Discover the voyages",
  },
  {
    image: "/images/mekong_navigator_exterior.jpg",
    alt: "Mekong Navigator, a French-colonial style river cruise ship, moored on the Mekong",
    eyebrow: "Voyage II · Indochine Elegance",
    line: "French-colonial grace on the untamed river of nine dragons.",
    details: ["7–8 days", "Saigon ↔ Siem Reap", "Private-balcony suites"],
    link: "/itineraries/vietnam-cambodia",
    linkLabel: "View the Vietnam–Cambodia voyage",
  },
  {
    image: "/images/dest_vietnam_hero.avif",
    alt: "Woman rowing a boat of bananas to market in the Mekong Delta",
    eyebrow: "Voyage III · The Hidden Delta",
    line: "Where stillness becomes the rarest luxury of all.",
    details: ["Private waterways", "Bespoke charters", "Yours alone"],
    link: "/itineraries/private-charter",
    linkLabel: "Design a private charter",
  },
]

const SLIDE_MS = 9000

export function Hero() {
  const [current, setCurrent] = useState(0)

  const go = useCallback((dir: 1 | -1) => {
    setCurrent((prev) => (prev + dir + heroSlides.length) % heroSlides.length)
  }, [])

  useEffect(() => {
    const t = setTimeout(() => go(1), SLIDE_MS)
    return () => clearTimeout(t)
  }, [current, go])

  const slide = heroSlides[current]

  return (
    <section
      aria-label="Luxury Mekong River Cruises"
      className="relative flex flex-col min-h-[100svh] md:min-h-[680px] md:h-[100svh] md:max-h-[1080px] overflow-hidden bg-ink text-ivory"
    >
      {/* Cinematic image stack */}
      {heroSlides.map((s, index) => {
        const isActive = index === current
        return (
          <div
            key={s.image}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-[2200ms] ease-in-out ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
          >
            <div
              className={`relative w-full h-full transition-transform ease-linear ${
                isActive ? "scale-[1.08] duration-[12000ms]" : "scale-100 duration-0"
              }`}
            >
              <Image
                src={s.image}
                alt={s.alt}
                fill
                className={`object-cover ${"position" in s && s.position ? s.position : ""}`}
                priority={index === 0}
                fetchPriority={index === 0 ? "high" : "auto"}
                quality={85}
                sizes="100vw"
              />
            </div>
          </div>
        )
      })}

      {/* Lacquer-and-ink veils for legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/45 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/40" />
      <div className="absolute inset-0 opacity-[0.07] mix-blend-overlay pointer-events-none lux-grain" />

      {/* Fine gold frame */}
      <div className="pointer-events-none absolute inset-4 md:inset-6 border border-gold/20 hidden sm:block" />

      {/* Vertical credentials rail */}
      <div className="hidden xl:flex absolute right-12 top-1/2 -translate-y-1/2 flex-col items-center gap-6 z-20">
        <span className="h-20 w-px bg-gradient-to-b from-transparent to-gold/60" />
        <span className="[writing-mode:vertical-rl] text-[10px] tracking-[0.5em] uppercase text-ivory/60">
          Licensed Tour Operator · VNAT 79-0743/2017
        </span>
        <span className="h-20 w-px bg-gradient-to-t from-transparent to-gold/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 w-full mx-auto max-w-7xl px-6 lg:px-12 flex flex-col justify-center pt-28 pb-10 md:pt-24 md:pb-6">
        <div className="max-w-3xl">
          <p
            key={`eyebrow-${current}`}
            className="lux-rise flex items-center gap-3 md:gap-4 text-[10px] md:text-[11px] tracking-[0.28em] md:tracking-[0.45em] uppercase text-gold"
          >
            <span className="h-px w-6 md:w-10 bg-gold/70 shrink-0" />
            {slide.eyebrow}
          </p>

          <h1 className="mt-5 md:mt-7 font-serif font-normal leading-[0.98] tracking-tight text-[2.6rem] sm:text-6xl md:text-7xl lg:text-[5.6rem]">
            Luxury Mekong
            <br />
            <span className="italic text-gold-light">River Cruises</span>
          </h1>

          <p
            key={`line-${current}`}
            className="lux-rise mt-5 md:mt-7 max-w-xl font-serif text-lg md:text-2xl text-ivory/90 leading-snug"
          >
            {slide.line}
          </p>

          <ul
            key={`details-${current}`}
            className="lux-rise mt-5 md:mt-6 flex flex-wrap items-center gap-x-3 md:gap-x-5 gap-y-2 text-[10px] md:text-[11px] tracking-[0.2em] md:tracking-[0.3em] uppercase text-ivory/70"
          >
            {slide.details.map((d, i) => (
              <li key={d} className="flex items-center gap-3 md:gap-5">
                {i > 0 && <span className="w-1 h-1 rotate-45 bg-gold/80" aria-hidden="true" />}
                {d}
              </li>
            ))}
          </ul>

          <div className="mt-8 md:mt-10 flex flex-col sm:flex-row gap-3 md:gap-4">
            <Link
              href={slide.link}
              className="group inline-flex items-center justify-center gap-3 bg-gold text-ink px-6 md:px-8 py-3.5 md:py-4 text-[11px] font-semibold tracking-[0.2em] md:tracking-[0.3em] uppercase hover:bg-ivory transition-colors duration-500"
            >
              {slide.linkLabel}
              <ArrowRight size={15} className="transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/plan-your-journey"
              className="inline-flex items-center justify-center gap-3 border border-ivory/40 px-6 md:px-8 py-3.5 md:py-4 text-[11px] font-semibold tracking-[0.2em] md:tracking-[0.3em] uppercase text-ivory hover:border-gold hover:text-gold transition-colors duration-500 backdrop-blur-[2px]"
            >
              Speak to a specialist
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar: counter, scroll cue, controls */}
      <div className="relative z-20 w-full">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 pb-6 md:pb-10 flex items-end justify-between gap-6">
          <div className="flex items-center gap-4 font-serif text-ivory">
            <span className="text-2xl md:text-4xl text-gold">{String(current + 1).padStart(2, "0")}</span>
            <span className="h-px w-10 bg-ivory/40" />
            <span className="text-sm text-ivory/60">{String(heroSlides.length).padStart(2, "0")}</span>
          </div>

          <a
            href="#voyages"
            className="hidden md:flex flex-col items-center gap-3 text-[10px] tracking-[0.45em] uppercase text-ivory/60 hover:text-gold transition-colors"
          >
            Scroll
            <ArrowDown size={14} className="animate-bounce" />
          </a>

          <div className="flex items-center gap-3 mr-16 md:mr-0">
            <button
              onClick={() => go(-1)}
              aria-label="Previous slide"
              className="w-11 h-11 rounded-full border border-ivory/30 flex items-center justify-center text-ivory/80 hover:text-ink hover:bg-gold hover:border-gold transition-all duration-500"
            >
              <ChevronLeft size={18} strokeWidth={1.5} />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next slide"
              className="w-11 h-11 rounded-full border border-ivory/30 flex items-center justify-center text-ivory/80 hover:text-ink hover:bg-gold hover:border-gold transition-all duration-500"
            >
              <ChevronRight size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div className="w-full h-px bg-ivory/10">
          <div
            key={current}
            className="h-full bg-gold"
            style={{ animation: `progress ${SLIDE_MS}ms linear forwards` }}
          />
        </div>
      </div>
    </section>
  )
}
