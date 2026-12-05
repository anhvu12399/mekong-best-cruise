"use client"

import Image from "next/image"
import Link from "next/link"
import { useRef } from "react"


const destinations = [
  {
    id: "luang-prabang",
    coords: "19.89° N · 102.13° E",
    title: "Luang Prabang",
    location: "LAOS",
    subtitle: "SPIRITUAL SANCTUARY",
    image: "/images/dest_laos.avif",
    href: "/destinations/luang-prabang"
  },
  {
    id: "siem-reap",
    coords: "13.36° N · 103.86° E",
    title: "Siem Reap",
    location: "CAMBODIA",
    subtitle: "ANCIENT EMPIRE",
    image: "/images/dest_cambodia.avif",
    href: "/destinations/siem-reap"
  },
  {
    id: "phnom-penh",
    coords: "11.56° N · 104.92° E",
    title: "Phnom Penh",
    location: "CAMBODIA",
    subtitle: "PEARL OF ASIA",
    image: "/images/banner_1.avif",
    href: "/destinations/phnom-penh"
  },
  {
    id: "ho-chi-minh-city",
    coords: "10.82° N · 106.63° E",
    title: "Saigon",
    location: "VIETNAM",
    subtitle: "VIBRANT METROPOLIS",
    image: "/images/dest_vietnam.avif",
    href: "/destinations/ho-chi-minh-city"
  },
  {
    id: "can-tho",
    coords: "10.03° N · 105.78° E",
    title: "Can Tho",
    location: "VIETNAM",
    subtitle: "DELTA HEART",
    image: "/images/banner_2.avif",
    href: "/destinations/can-tho"
  },
  {
    id: "chiang-rai",
    coords: "19.91° N · 99.83° E",
    title: "Chiang Rai",
    location: "THAILAND",
    subtitle: "NORTHERN FRONTIER",
    image: "/images/dest_thailand.avif",
    href: "/destinations/chiang-rai"
  }
]

export function FeaturedDestinations() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current
      const scrollTo = direction === 'left' 
        ? scrollLeft - clientWidth * 0.75 
        : scrollLeft + clientWidth * 0.75
      scrollContainerRef.current.scrollTo({
        left: scrollTo,
        behavior: 'smooth'
      })
    }
  }

  return (
    <section className="py-24 lg:py-32 bg-ivory relative overflow-hidden">
      {/* Scrollbar hide styling */}
      <style dangerouslySetInnerHTML={{__html: `
        .scrollbar-none::-webkit-scrollbar { display: none; }
        .scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-8 mb-14">
          <div className="max-w-2xl">
            <p className="text-[10px] md:text-[11px] tracking-[0.3em] md:tracking-[0.45em] uppercase text-lacquer mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-lacquer/60" />
              Ports of Call
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-ink leading-[1.05]">
              Six cities, <span className="italic text-gold-dark">one river</span>
            </h2>
            <p className="mt-6 text-ink/65 leading-relaxed">
              From the royal city of Luang Prabang to the floating markets of Can Tho — the places your voyage
              will carry you, upstream or down.
            </p>
          </div>

          <div className="flex gap-3 items-center select-none">
            <button
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-full border border-ink/20 text-ink hover:bg-ink hover:text-ivory transition-colors flex items-center justify-center"
              aria-label="Previous destinations"
            >
              &#8592;
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-full border border-ink/20 text-ink hover:bg-ink hover:text-ivory transition-colors flex items-center justify-center"
              aria-label="Next destinations"
            >
              &#8594;
            </button>
          </div>
        </div>

        {/* Horizontal Slider */}
        <div 
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto scrollbar-none snap-x snap-mandatory py-4 -mx-6 px-6 lg:-mx-8 lg:px-8"
        >
          {destinations.map((dest) => (
            <Link 
              key={dest.id} 
              href={dest.href}
              className="group relative aspect-[3/4.2] w-[280px] sm:w-[320px] lg:w-[350px] overflow-hidden flex flex-col justify-start p-6 md:p-8 bg-ink flex-shrink-0 snap-start"
            >
              {/* Image */}
              <Image
                src={dest.image}
                alt={`${dest.title}, ${dest.location.charAt(0) + dest.location.slice(1).toLowerCase()} — Mekong River cruise port of call`}
                fill
                className="object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105"
                sizes="(max-width: 640px) 280px, (max-width: 1024px) 320px, 340px"
              />
              
              {/* Dark Gradient Overlay (top-focused for text contrast, and soft bottom depth) */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/30 transition-opacity duration-500 group-hover:from-black/60 group-hover:to-black/40" />
              
              {/* Content (Overlaid at top left like the screenshot) */}
              <div className="relative z-10 text-left">
                <h3 className={`text-white text-2xl md:text-3xl mb-1 leading-tight tracking-wide transition-all duration-300 font-light font-serif`}>
                  {dest.title}
                </h3>
                <p className="text-white/80 text-[10px] md:text-xs tracking-[0.25em] uppercase font-sans font-semibold">
                  {dest.location}
                </p>
                
                {/* Secondary poetic tag (Optional, shows on hover for premium interactive feel) */}
                <p className="text-gold/90 text-[10px] tracking-[0.15em] uppercase font-sans font-bold mt-2 opacity-0 transform -translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                  {dest.subtitle}
                </p>
              </div>

              <div className="absolute inset-3 border border-ivory/0 group-hover:border-gold/50 transition-colors duration-700 pointer-events-none" />
              <p className="absolute bottom-6 right-6 md:bottom-8 md:right-8 z-10 text-[10px] tracking-[0.2em] text-ivory/70 font-mono">
                {dest.coords}
              </p>

              {/* Bottom "Explore" Micro-animation */}
              <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 z-10 opacity-0 transform translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                <span className="text-[10px] text-white uppercase tracking-[0.25em] font-bold border-b border-white/50 pb-0.5">
                  Explore Routes
                </span>
              </div>
            </Link>
          ))}
        </div>



      </div>
    </section>
  )
}
