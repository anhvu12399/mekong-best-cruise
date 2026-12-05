"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"


import Link from "next/link"

const ships = [
  {
    slug: "aqua-mekong",
    specs: "20 suites · 40 guests",
    name: "Aqua Mekong",
    operator: "Operated by Aqua Expeditions",
    subtitle: "Where the River Meets the Future",
    description: "The Aqua Mekong is unlike anything else on the water. Floor-to-ceiling glass, menus by consulting master chefs, and an architectural design that brings the river into every suite. Curated by our specialists with private skiff excursions.",
    image: "/images/aqua_mekong_banner.jpg"
  },
  {
    slug: "mekong-jewel",
    specs: "34 suites · 68 guests",
    name: "Mekong Jewel",
    operator: "Operated by Lotus Cruises",
    subtitle: "Quiet Luxury. No Compromise.",
    description: "All-suite, eco-conscious river cruising. The Mekong Jewel earns its acclaim quietly — in the silence on the sundeck, private balconies in every suite, and an unhurried pace designed for discerning travelers.",
    image: "/images/mekong_jewel_exterior.jpg"
  },
  {
    slug: "jayavarman",
    specs: "27 cabins · 54 guests",
    name: "The Jayavarman",
    operator: "Operated by Heritage Line",
    subtitle: "Built for Those Who Cherish Heritage",
    description: "Named after Angkor's visionary king and masterfully operated by Heritage Line. French Indochine design, handcrafted teak, antique art, and an intimate 27-cabin sanctuary sailing the classic Saigon–Siem Reap route.",
    image: "/images/jayavarman_banner.jpg"
  },
  {
    slug: "victoria-mekong",
    specs: "35 cabins · 70 guests",
    name: "Victoria Mekong",
    operator: "Operated by Victoria Mekong Cruises",
    subtitle: "Contemporary Eco-Luxury on the Delta",
    description: "State-of-the-art green propulsion, 360-degree observation decks, infinity pool, and fresh contemporary design. An active, immersive river experience exploring pristine tributaries.",
    image: "/images/victoria_mekong_sideview.jpg"
  },
  {
    slug: "the-jahan",
    specs: "26 suites · 52 guests",
    name: "The Jahan",
    operator: "Operated by Heritage Line",
    subtitle: "The Romantic British-India Era",
    description: "Heritage Line's flagship vessel on the Mekong. British-Indian colonial grandeur, 26 private-balcony suites, attentive service, and onboard cultural lectures as you traverse between Vietnam and Cambodia.",
    image: "/images/the_jahan_banner.jpg"
  }
]

export function ExpeditionCruises() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % ships.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + ships.length) % ships.length)
  }

  return (
    <section aria-labelledby="fleet-heading" className="py-24 lg:py-32 bg-ink text-ivory relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.05] lux-grain pointer-events-none" />
      <div className="mx-auto max-w-[90rem] px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-24">
          <p className="lux-ornament text-[10px] md:text-[11px] tracking-[0.3em] md:tracking-[0.45em] uppercase mb-6">The Fleet</p>
          <div className="flex items-center justify-center gap-6 mb-8">
            
            <h2 id="fleet-heading" className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
              Handpicked <span className="italic text-gold-light">luxury ships</span>
            </h2>
            
          </div>
          <p className="text-ivory/60 max-w-3xl mx-auto leading-relaxed text-base">
            As authorized luxury cruise specialists, we handpick and audit the Mekong&apos;s most prestigious vessels. Each voyage is paired with our Best Price Guarantee, verified cabin allocations, and dedicated concierge planning.
          </p>
        </div>

        {/* Custom Slider Layout */}
        <div className="relative mt-12 max-w-7xl mx-auto">
          {/* Navigation Arrows (Absolute positioned on desktop, relative on mobile) */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 lg:-left-12 z-20 hidden md:block">
            <button 
              onClick={prevSlide}
              aria-label="Previous ship"
              className="w-12 h-12 rounded-full border border-gold/40 flex items-center justify-center text-gold hover:bg-gold hover:text-ink transition-all bg-ink/60 backdrop-blur"
            >
              <ChevronLeft size={20} />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-4 lg:-right-12 z-20 hidden md:block">
            <button 
              onClick={nextSlide}
              aria-label="Next ship"
              className="w-12 h-12 rounded-full border border-gold/40 flex items-center justify-center text-gold hover:bg-gold hover:text-ink transition-all bg-ink/60 backdrop-blur"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="relative grid lg:block lg:h-[550px]">
            {ships.map((ship, index) => (
              <div
                key={index}
                className={`relative col-start-1 row-start-1 lg:absolute lg:inset-0 transition-all duration-1000 ease-in-out flex flex-col lg:flex-row items-center lg:items-center ${
                  index === currentSlide 
                    ? "opacity-100 translate-x-0 z-10 visible" 
                    : "opacity-0 translate-x-10 -z-10 invisible"
                }`}
              >
                {/* Background Image Container (Right aligned on desktop) */}
                <div className="absolute right-0 top-0 w-full lg:w-3/4 h-[300px] md:h-[380px] lg:h-full overflow-hidden">
                  <Image
                    src={ship.image}
                    alt={`${ship.name} luxury river cruise ship on the Mekong`}
                    fill
                    className={`object-cover ${index === currentSlide ? "animate-[slowZoom_20s_ease-in-out_infinite_alternate]" : ""}`}
                    priority={index === 0}
                    sizes="(max-width: 1024px) 100vw, 75vw"
                  />
                  <div className="absolute inset-0 bg-black/10 lg:bg-transparent" />
                </div>

                {/* Overlapping Text Card (Left aligned) */}
                <div className="relative z-10 w-[90%] md:w-[80%] lg:w-[45%] mt-[240px] md:mt-[300px] lg:mt-0 mx-auto lg:mx-0 lg:ml-8 bg-ivory text-ink p-7 md:p-12 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] outline outline-1 outline-gold/40 outline-offset-[-12px]">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="block text-[#9B7B3B] text-xs tracking-[0.2em] uppercase font-bold">
                      {ship.name}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider px-2.5 py-0.5 bg-navy/5 text-navy/70 rounded font-sans whitespace-nowrap">
                      {ship.operator}
                    </span>
                  </div>
                  <h3 className="text-3xl md:text-4xl text-ink mb-3 leading-tight font-serif">
                    {ship.subtitle}
                  </h3>
                  <p className="text-[11px] tracking-[0.3em] uppercase text-lacquer mb-6">{ship.specs}</p>
                  <p className="text-ink/70 leading-relaxed mb-8 text-base">
                    {ship.description}
                  </p>
                  
                  <Link 
                    href={`/ships/${ship.slug}`}
                    className="group inline-flex items-center gap-3 text-sm font-bold tracking-[0.15em] uppercase text-navy hover:text-gold transition-colors"
                  >
                    <span>View Ship Details & Pricing</span>
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Navigation Controls */}
          <div className="flex items-center justify-center gap-4 mt-8 md:hidden">
            <button 
              onClick={prevSlide}
              aria-label="Previous ship mobile"
              className="w-12 h-12 rounded-full border border-gold/40 flex items-center justify-center text-gold hover:bg-gold hover:text-ink transition-all"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {ships.map((_, idx) => (
                <div 
                  key={idx} 
                  className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentSlide ? "w-6 bg-gold" : "w-1.5 bg-ivory/25"}`}
                />
              ))}
            </div>
            <button 
              onClick={nextSlide}
              aria-label="Next ship mobile"
              className="w-12 h-12 rounded-full border border-gold/40 flex items-center justify-center text-gold hover:bg-gold hover:text-ink transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>
          
          {/* Desktop Pagination indicators */}
          <div className="hidden md:flex justify-center mt-10 gap-3">
            {ships.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-1.5 transition-all duration-500 rounded-full ${
                  idx === currentSlide ? "w-12 bg-gold" : "w-3 bg-ivory/25 hover:bg-ivory/50"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
