"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Clock } from "lucide-react"
import { Bodoni_Moda } from "next/font/google"
import { getMekongCitation } from "@/lib/tour-citations"

const playfair = Bodoni_Moda({ subsets: ["latin"] })

const SHIPS_LIST = [
  {
    slug: "mekong-jewel",
    name: "Mekong Jewel",
    type: "Ultra-Luxury Suite Vessel",
    desc: "The pinnacle of contemporary luxury on the river, featuring all-suite accommodation, a swimming pool, spa, and private butler service.",
    image: "/images/mekong_jewel_exterior.jpg",
  },
  {
    slug: "the-jahan",
    name: "The Jahan",
    type: "Romantic Heritage Vessel",
    desc: "A work of art combining Indian-British colonial styling, hand-carved details, private balconies, and unparalleled on-board space.",
    image: "/images/the_jahan_banner.jpg",
  },
  {
    slug: "jayavarman",
    name: "Jayavarman",
    type: "Art-Deco Boutique Vessel",
    desc: "Marrying French-colonial elegance with traditional Indochinese artistry, featuring grand cabins and an open sun deck.",
    image: "/images/jayavarman_banner.jpg",
  }
]

const ITINERARIES_LIST = [
  {
    slug: "rivers-of-indochina",
    title: "Rivers of Indochina",
    duration: "15 Days / 14 Nights",
    route: "Hanoi → Halong Bay → Hue → Hoi An → Ho Chi Minh City → Mekong Delta → Phnom Penh → Siem Reap → Luang Prabang → Golden Triangle",
    desc: "Fifteen days tracking the organizing force behind everything worth seeing in Indochina: the great rivers.",
    image: "/images/indochina_rivers_hero.avif"
  },
  {
    slug: "vietnam-cambodia",
    title: "Vietnam to Cambodia Pilgrimage",
    duration: "8 Days / 7 Nights",
    route: "Saigon → My Tho → Cai Be → Sa Dec → Tan Chau → Phnom Penh → Kampong Chhnang → Tonle Sap → Siem Reap",
    desc: "Our signature route along the Lower Mekong. A pilgrimage between the vibrant delta and the ancient temples.",
    image: "/images/heritage_start.avif"
  },
  {
    slug: "small-ship",
    title: "Bespoke Small Ship Cruises",
    duration: "4–8 Days",
    route: "Saigon — Phnom Penh — Siem Reap",
    desc: "Glide through the waters of the Mekong on our handpicked luxury boutique vessels.",
    image: "/images/jayavarman_banner.jpg"
  },
  {
    slug: "private-charter",
    title: "Private Mekong River Charter",
    duration: "3–5 Days",
    route: "Saigon — Ben Tre Canals — Can Tho",
    desc: "For those who value privacy and custom routes. A private floating villa just for your family.",
    image: "/images/pulse_delta.avif"
  },
  {
    slug: "mekong-delta",
    title: "Immersive Mekong Delta",
    duration: "3–4 Days",
    route: "Ben Tre — Sa Dec — Can Tho",
    desc: "A deep dive into the local culture, craft villages, and floating markets of Vietnam's fertile delta.",
    image: "/images/vc_day1.avif"
  },
  {
    slug: "1-day",
    title: "1-Day Mindful Mekong",
    duration: "1 Day",
    route: "Saigon — Ben Tre Canals",
    desc: "A slow-paced, deeply connected private journey into the quiet heart of the delta's side canals.",
    image: "/images/1day_hero.avif"
  },
  {
    slug: "2-days",
    title: "2-Day River Pulse",
    duration: "2 Days",
    route: "Saigon — Can Tho",
    desc: "Experience the true contrast of the delta: a quiet local night followed by the bustling dawn market.",
    image: "/images/pulse_delta.avif"
  },
  {
    slug: "full-mekong-story",
    title: "The Full Mekong Story",
    duration: "10 Days",
    route: "Saigon — Can Tho — Vĩnh Long — Sadec — Chau Doc — Phnom Penh — Luang Prabang — Golden Triangle",
    desc: "A comprehensive journey tracking the Mekong River from the flat green delta in Vietnam to the mountainous borderlands of Laos.",
    image: "/images/full_mekong_hero.avif"
  }
]

interface ItineraryBottomSectionsProps {
  currentSlug: string
}

export function ItineraryBottomSections({ currentSlug }: ItineraryBottomSectionsProps) {
  // Deterministically select 3 other itineraries wrap-around
  const currentIndex = ITINERARIES_LIST.findIndex(item => item.slug === currentSlug)
  const relatedItineraries = []
  
  if (currentIndex !== -1) {
    for (let i = 1; i <= 3; i++) {
      const nextIndex = (currentIndex + i) % ITINERARIES_LIST.length
      relatedItineraries.push(ITINERARIES_LIST[nextIndex])
    }
  } else {
    // fallback
    relatedItineraries.push(ITINERARIES_LIST[0], ITINERARIES_LIST[1], ITINERARIES_LIST[2])
  }

  const citation = getMekongCitation(currentSlug)

  return (
    <div className="bg-[#faf8f5]">
      {/* ── VERIFIED EXPEDITION CITATIONS & MEKONG FACTS ── */}
      {citation && (
        <section className="py-20 border-t border-[#e0d9ce]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            {/* Quote Callout */}
            <figure className="bg-white border-l-4 border-[#8B4A2A] p-8 md:p-10 rounded-sm shadow-xs mb-10">
              <blockquote cite={citation.quote.sourceUrl} className="mb-4">
                <p className={`text-xl md:text-3xl text-navy italic leading-snug ${playfair.className}`}>
                  “{citation.quote.text}”
                </p>
              </blockquote>
              <figcaption className="text-xs md:text-sm text-navy/70 space-y-1">
                <div className="font-bold text-navy tracking-wide">— {citation.quote.author}</div>
                <div className="text-navy/60">{citation.quote.role}</div>
                <a
                  href={citation.quote.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-1 text-[#8B4A2A] hover:text-navy underline font-medium"
                >
                  Source: {citation.quote.source} ↗
                </a>
              </figcaption>
            </figure>

            {/* Verified Facts Card */}
            {citation.stats && citation.stats.length > 0 && (
              <div className="bg-white border border-[#e0d9ce] rounded-sm p-8 md:p-10 shadow-xs">
                <div className="flex flex-wrap items-baseline gap-3 pb-4 mb-6 border-b border-[#e0d9ce]">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8B4A2A]">
                    ✓ Verified River Expedition & Hydrological Records
                  </span>
                  <span className="text-xs text-navy/60 font-serif italic">
                    Official figures documented by UNESCO, Mekong River Commission (MRC) & IUCN
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {citation.stats.map((s, idx) => (
                    <div key={idx} className="bg-[#faf8f5] p-5 rounded-sm border-l-2 border-[#8B4A2A]">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-navy/60 mb-1">
                        {s.label}
                      </div>
                      <div className="text-sm font-semibold text-navy leading-relaxed mb-2">
                        {s.value}
                      </div>
                      <a
                        href={s.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] text-[#8B4A2A] hover:text-navy underline underline-offset-2"
                      >
                        Source: {s.source} ↗
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── FEATURED SHIPS SECTION ── */}
      <section className="py-24 border-t border-[#e0d9ce]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <span className="text-[#8B4A2A] text-[10px] tracking-[0.35em] uppercase font-bold block mb-4">
              Featured Fleet
            </span>
            <h2 className={`text-3xl md:text-5xl text-navy ${playfair.className}`}>
              Boutique Luxury Vessels
            </h2>
            <p className="text-navy/60 text-sm md:text-base max-w-xl mx-auto mt-4 font-serif italic">
              Choose your river sanctuary. Inspect cabin details, deck plans, and seasonal availability before planning your passage.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {SHIPS_LIST.map((ship) => (
              <article
                key={ship.slug}
                className="group flex flex-col bg-white border border-[#e0d9ce] hover:border-[#c9a962] hover:shadow-xl transition-all duration-500 overflow-hidden rounded-sm"
              >
                <Link href={`/ships/${ship.slug}`} className="relative aspect-[3/2] overflow-hidden bg-navy/5 block">
                  <Image
                    src={ship.image}
                    alt={ship.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 30vw"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
                </Link>
                <div className="p-8 flex-grow flex flex-col justify-between">
                  <div>
                    <span className="text-[#8B4A2A] text-[9px] tracking-[0.2em] uppercase font-bold block mb-2">
                      {ship.type}
                    </span>
                    <h3 className={`text-2xl text-navy mb-3 ${playfair.className}`}>
                      <Link href={`/ships/${ship.slug}`} className="hover:text-[#8B4A2A] transition-colors duration-300">
                        {ship.name}
                      </Link>
                    </h3>
                    <p className="text-navy/70 text-sm leading-relaxed mb-6 font-serif">
                      {ship.desc}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#e0d9ce]/70">
                    <Link
                      href={`/ships/${ship.slug}`}
                      className="inline-flex items-center gap-2 text-[10px] tracking-[0.22em] uppercase font-bold text-navy border-b border-navy/30 pb-0.5 hover:text-[#8B4A2A] hover:border-[#8B4A2A] transition-all"
                    >
                      <span>View Ship</span>
                      <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link
                      href={`/plan-your-journey?vessel=${ship.slug}`}
                      className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase font-semibold text-navy/60 hover:text-navy transition-colors"
                    >
                      <span>Enquire</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── RELATED ITINERARIES SECTION ── */}
      <section className="py-24 border-t border-[#e0d9ce] bg-[#f5f2eb]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <span className="text-[#8B4A2A] text-[10px] tracking-[0.35em] uppercase font-bold block mb-4">
              Explore More
            </span>
            <h2 className={`text-3xl md:text-5xl text-navy ${playfair.className}`}>
              Other Mekong Journeys
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {relatedItineraries.map((itinerary) => (
              <Link
                key={itinerary.slug}
                href={`/itineraries/${itinerary.slug}`}
                className="group flex flex-col bg-white border border-[#e0d9ce] hover:border-[#c9a962] hover:shadow-xl transition-all duration-500 overflow-hidden rounded-sm"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-navy/5">
                  <Image
                    src={itinerary.image}
                    alt={itinerary.title}
                    fill
                    className="object-cover transition-transform duration-750 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 30vw"
                  />
                  <div className="absolute top-4 left-4 bg-navy/80 backdrop-blur-sm px-3 py-1.5 border border-[#c9a962]/30 z-10">
                    <span className="text-[#c9a962] text-[9px] tracking-[0.2em] uppercase font-bold flex items-center gap-1.5">
                      <Clock size={10} className="stroke-[#c9a962]" />
                      {itinerary.duration}
                    </span>
                  </div>
                </div>
                <div className="p-8 flex-grow flex flex-col justify-between">
                  <div>
                    <span className="text-[#8B4A2A] text-[9px] tracking-[0.15em] uppercase font-bold block mb-2 line-clamp-1">
                      {itinerary.route}
                    </span>
                    <h3 className={`text-2xl text-navy group-hover:text-[#c9a962] transition-colors duration-300 mb-3 ${playfair.className}`}>
                      {itinerary.title}
                    </h3>
                    <p className="text-navy/70 text-sm leading-relaxed mb-6 font-serif">
                      {itinerary.desc}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase font-bold text-navy border-b border-navy/20 pb-0.5 group-hover:text-[#8B4A2A] group-hover:border-[#8B4A2A] transition-all self-start">
                    <span>Explore Route</span>
                    <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
