"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronDown, ChevronLeft, ChevronRight, Check, User, Grid, Link2, Droplets, Wind, Coffee, Lock, Speaker, Scissors, Bed, Bath, ArrowRight, Sparkles, Maximize2, X, Camera } from "lucide-react"
import { ShipData } from "../data"

export default function ShipsClient({ data, totalShips = 48 }: { data: ShipData; totalShips?: number }) {
  const [activeSection, setActiveSection] = useState("overview")
  const [isScrolled, setIsScrolled] = useState(false)

  const isUpperMekong = data.corridor === "upper-mekong"
  const isDelta = data.corridor === "mekong-delta"
  const cabinPhotos = (data.cabins || []).map((c) => c.image).filter(Boolean)
  const uniquePhotos = Array.from(
    new Set([
      data.suites.image,
      ...cabinPhotos,
      ...(data.gallery || []),
      data.dining?.image,
      data.design?.image,
      data.heroImage,
    ])
  ).filter(Boolean)
  const suiteImages = uniquePhotos.length >= 6
    ? uniquePhotos.slice(0, 6)
    : Array.from({ length: Math.min(6, uniquePhotos.length || 1) }, (_, idx) => uniquePhotos[idx % uniquePhotos.length])

  const galleryPool = Array.from(
    new Set([
      ...(data.gallery || []),
      data.dining?.image,
      data.design?.image,
      data.suites?.image,
      data.heroImage,
    ])
  ).filter(Boolean)

  const upperDeckCountText =
    data.decks && data.decks.length > 0
      ? data.decks.length === 2
        ? "two decks"
        : data.decks.length === 3
          ? "three decks"
          : `${data.decks.length} decks`
      : "multiple decks"

  const amenityItems = (data.suites?.amenities || []).length > 0
    ? [
        ...data.suites.amenities,
        "Individually controlled air conditioning",
        "Private en-suite bathroom & botanical toiletries",
      ].slice(0, 6)
    : [
        "Spacious en-suite bathrooms with hot rain showers",
        "Individually controlled silent climate air conditioning",
        "Panoramic river windows or private balconies",
        "Daily tea, coffee service & purified water",
        "In-room electronic safe for passports & valuables",
        "Organic botanical bath amenities & plush robes",
      ]

  const deckList = data.decks && data.decks.length > 0
    ? data.decks
    : [
        {
          name: "Observation & Sun Deck",
          description: `Open-air viewing vantage aboard ${data.name}, ideal for morning tai chi, sunset cocktails, and uninterrupted Mekong horizons.`,
          features: ["Open-Air Observation Deck", "Shaded Daybed & Lounge", "360° Scenic Vistas"],
        },
        {
          name: "Upper Deck",
          description: `Houses elevated panoramic accommodations alongside public dining and bar salons overlooking passing riverbanks.`,
          features: ["Upper Deck Staterooms", "Panoramic Dining & Bar", "Lounge Library"],
        },
        {
          name: "Main Deck",
          description: `Features mainline waterline staterooms plus guest reception and seamless disembarkation for daily shore excursions.`,
          features: ["Main Deck Staterooms", "Reception & Briefing Desk", "Shore Excursion Access"],
        },
      ]

  const [activeSuiteIdx, setActiveSuiteIdx] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxImg, setLightboxImg] = useState("")

  const currentShowcaseImg = suiteImages[activeSuiteIdx] || suiteImages[0]

  const getImageCaption = (imgSrc: string, index: number) => {
    const matchedCabin = data.cabins?.find((c) => c.image === imgSrc)
    if (matchedCabin) return matchedCabin.name
    if (imgSrc === data.suites.image) return data.suites.title
    if (imgSrc === data.dining?.image) return data.dining.title
    if (imgSrc === data.design?.image) return data.design.title
    if (imgSrc === data.heroImage) return `${data.name} Exterior View`
    return `${data.name} — Vessel Photograph ${index + 1}`
  }

  // Handle scroll spy and sticky nav
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      // Sub-nav becomes sticky after scrolling past hero
      setIsScrolled(scrollY > window.innerHeight - 50)

      const sections = ["overview", "suites", "deck-plan", "cuisine", "gallery"]
      for (const section of sections) {
        const el = document.getElementById(section)
        if (el && scrollY >= el.offsetTop - 200) {
          setActiveSection(section)
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 50,
        behavior: "smooth"
      })
    }
  }

  const navItems = [
    { id: "overview", label: "Overview" },
    { id: "suites", label: "Suites" },
    { id: "deck-plan", label: "Deck Plan & Amenities" },
    { id: "cuisine", label: "Cuisine" },
    { id: "gallery", label: "Gallery" }
  ]

  return (
    <main className="min-h-screen bg-[#f5f5f5] -mt-20">
      {/* ── HERO ── */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={data.heroImage}
            alt={data.name}
            fill
            className="object-cover"
            priority
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <div className="relative z-10 text-center px-6 mt-20 flex flex-col items-center">
          <span className="font-script text-white text-3xl md:text-5xl mb-4 opacity-90 block" style={{ fontFamily: 'var(--font-playfair), serif', fontStyle: 'italic' }}>
            Discover
          </span>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-[100px] text-white mb-6 tracking-widest uppercase">
            {data.name}
          </h1>
          <p className="text-white text-sm md:text-base font-sans tracking-[0.1em] max-w-2xl mx-auto uppercase">
            {data.tagline}
          </p>
        </div>
      </section>

      {/* ── STICKY SUB-NAV ── */}
      <div className={`z-50 w-full transition-all duration-300 ${isScrolled ? 'fixed top-[80px] bg-[#2a2a2a]' : 'bg-[#2a2a2a]'}`}>
        <div className="max-w-[1600px] mx-auto px-6 h-14 flex items-center justify-between">
          <div className="text-white text-xs tracking-[0.2em] uppercase font-bold hidden md:block">
            {data.name}
          </div>
          <div className="flex gap-6 overflow-x-auto no-scrollbar w-full md:w-auto">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-[10px] md:text-[11px] tracking-[0.15em] uppercase whitespace-nowrap transition-colors duration-300 py-4 border-b-2 ${
                  activeSection === item.id
                    ? "text-white border-white"
                    : "text-white/60 border-transparent hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── INTRO TEXT ── */}
      <section className="py-20 lg:py-32 bg-[#f5f5f5]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#8B4A2A]/10 text-[#8B4A2A] text-[11px] uppercase tracking-widest font-bold rounded-full mb-6">
            Operated by {data.operator || "Official Fleet Partner"} · Curated by Mekong River Cruise
          </div>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-[42px] text-[#222] mb-10 leading-tight">
            {isUpperMekong
              ? "Boutique sailing in Laos & Golden Triangle"
              : "Luxury sailing in Cambodia & Vietnam"}
          </h2>
          <p className="text-[#555] text-[15px] leading-relaxed font-sans font-light text-left md:text-center">
            A magnificent presence on the Mekong river, {data.name} showcases authentic maritime architecture and exquisite interiors.
            Operated by {data.operator || "our licensed partner"}, this vessel features {data.stats.cabins} cabins and suites offering panoramic river vistas.
            <br/><br/>
            As authorized luxury cruise specialists, we provide direct access to verified cabin allocations with our Best Price Guarantee, dedicated pre-trip concierge, and seamless door-to-ship private transfers.
          </p>
        </div>
      </section>



      {/* ── OVERVIEW ── */}
      <section id="overview" className="bg-white py-20 lg:py-32">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#333] text-[13px] font-serif block mb-2">Overview</span>
            <h2 className="font-serif text-3xl md:text-5xl text-[#222]">
              On board a floating paradise
            </h2>
          </div>
          
          {/* Collage Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="relative aspect-[4/3] md:aspect-auto md:h-full w-full bg-gray-100">
              <Image src={galleryPool[0] || data.design.image} alt={`${data.name} exterior overview`} fill className="object-cover" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-square bg-gray-100">
                <Image src={galleryPool[1 % galleryPool.length] || data.dining.image} alt={`${data.name} interior salon`} fill className="object-cover" />
              </div>
              <div className="relative aspect-square bg-gray-100">
                <Image src={galleryPool[2 % galleryPool.length] || data.suites.image} alt={`${data.name} suites & dining`} fill className="object-cover" />
              </div>
              <div className="relative aspect-square bg-gray-100">
                <Image src={galleryPool[3 % galleryPool.length] || data.design.image} alt={`${data.name} onboard lifestyle`} fill className="object-cover" />
              </div>
              <div
                onClick={() => scrollToSection('gallery')}
                className="relative aspect-square bg-gray-100 flex items-center justify-center p-6 text-center group cursor-pointer overflow-hidden"
              >
                <Image src={galleryPool[4 % galleryPool.length] || data.dining.image} alt={`${data.name} full gallery`} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                <button type="button" className="relative z-10 bg-white text-[#222] px-6 py-3 text-[10px] tracking-widest font-bold uppercase group-hover:bg-gold group-hover:text-navy transition-colors">See all photos</button>
              </div>
            </div>
          </div>

          <p className="text-[#555] text-[15px] leading-relaxed font-sans font-light max-w-4xl mx-auto mb-16 text-center mt-12 font-bold">
            Designed with exclusivity in mind, every moment on board {data.name} is one to be remembered.
          </p>
          <p className="text-[#555] text-[15px] leading-relaxed font-sans font-light max-w-4xl mx-auto mb-16 text-center">
            {data.design.description} Enjoy social spaces typical to larger cruise ships such as a lounge, dining room, and an expansive sundeck, all while keeping the peace and personalized service of a small luxury river vessel.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-b border-gray-200 py-12 text-center max-w-4xl mx-auto">
             <div>
                <p className="text-[#777] text-xs tracking-[0.2em] uppercase mb-3">Length</p>
                <p className="text-[#222] font-serif text-2xl">{data.stats.length}</p>
             </div>
             <div>
                <p className="text-[#777] text-xs tracking-[0.2em] uppercase mb-3">Cabins</p>
                <p className="text-[#222] font-serif text-2xl">{data.stats.cabins}</p>
             </div>
             <div>
                <p className="text-[#777] text-xs tracking-[0.2em] uppercase mb-3">Guests</p>
                <p className="text-[#222] font-serif text-2xl">{data.stats.guests}</p>
             </div>
             <div>
                <p className="text-[#777] text-xs tracking-[0.2em] uppercase mb-3">Crew</p>
                <p className="text-[#222] font-serif text-2xl">{data.stats.crew}</p>
             </div>
          </div>
        </div>
      </section>

      {/* ── SUITES ── */}
      <section id="suites" className="py-20 lg:py-32 bg-[#f5f5f5]">
        <div className="max-w-[1300px] mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-gold text-[11px] tracking-[0.3em] uppercase font-bold block mb-2">
              Cabins & Suites
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-[#222] mb-4">
              Private Sanctuaries on the Mekong
            </h2>
            <p className="text-[#666] text-base leading-relaxed max-w-3xl mx-auto font-light">
              Every stateroom aboard {data.name} is engineered to keep you intimately connected with the river. Featuring direct river-facing beds, private verandas, and spa-grade en-suite bathrooms.
            </p>
          </div>

          {/* Hero Suite Showcase */}
          <div className="relative aspect-[21/9] w-full bg-gray-900 group overflow-hidden shadow-xl mb-3 rounded-sm">
            {/* The Active Main Image */}
            <Image
              key={currentShowcaseImg}
              src={currentShowcaseImg}
              alt={getImageCaption(currentShowcaseImg, activeSuiteIdx)}
              fill
              className="object-cover transition-all duration-500 group-hover:scale-102"
              sizes="(max-width: 1200px) 100vw, 1200px"
              priority
            />
            
            {/* Top Bar with photo counter and fullscreen button */}
            <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-black/75 via-black/20 to-transparent flex items-start justify-between p-4 md:p-6 z-20 pointer-events-none">
              <div className="pointer-events-auto flex items-center gap-2">
                <span className="bg-navy/85 backdrop-blur-md text-gold text-[10px] tracking-widest font-bold uppercase px-3 py-1.5 rounded-sm border border-gold/30 flex items-center gap-1.5 shadow-sm">
                  <Camera size={12} className="text-gold" />
                  <span>Photo {activeSuiteIdx + 1} of {suiteImages.length}</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLightboxImg(currentShowcaseImg)
                  setLightboxOpen(true)
                }}
                className="pointer-events-auto bg-black/60 hover:bg-gold hover:text-navy text-white text-xs px-3.5 py-1.5 rounded-sm backdrop-blur-sm transition-all duration-200 flex items-center gap-1.5 font-sans shadow-md border border-white/20"
                title="Expand fullscreen view"
              >
                <Maximize2 size={13} />
                <span className="hidden sm:inline text-[11px] uppercase tracking-wider font-bold">Fullscreen</span>
              </button>
            </div>

            {/* Left / Right Arrow Navigation Buttons */}
            <button
              type="button"
              aria-label="Previous photograph"
              onClick={() => setActiveSuiteIdx((prev) => (prev === 0 ? suiteImages.length - 1 : prev - 1))}
              className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/60 hover:bg-gold hover:text-navy text-white flex items-center justify-center transition-all duration-300 backdrop-blur-md z-20 shadow-lg border border-white/10"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              aria-label="Next photograph"
              onClick={() => setActiveSuiteIdx((prev) => (prev === suiteImages.length - 1 ? 0 : prev + 1))}
              className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/60 hover:bg-gold hover:text-navy text-white flex items-center justify-center transition-all duration-300 backdrop-blur-md z-20 shadow-lg border border-white/10"
            >
              <ChevronRight size={22} />
            </button>

            {/* Bottom Info Bar with dynamic caption */}
            <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex items-end justify-between p-6 md:p-8 z-20">
              <div className="max-w-xl">
                <span className="text-gold text-[10px] tracking-[0.2em] uppercase font-bold block mb-1">
                  Signature Living
                </span>
                <span className="text-white text-lg md:text-2xl font-serif block leading-snug">
                  {getImageCaption(currentShowcaseImg, activeSuiteIdx)}
                </span>
              </div>
              <Link
                href={`/plan-your-journey?vessel=${data.slug}`}
                className="bg-gold text-navy px-6 py-2.5 text-[10px] font-bold tracking-widest uppercase hover:bg-white transition-colors shrink-0 ml-4 shadow-sm"
              >
                Reserve This Suite
              </Link>
            </div>
          </div>
          
          {/* Interactive Clickable Thumbnails Grid */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3 mb-16">
            {suiteImages.map((img, idx) => {
              const isActive = activeSuiteIdx === idx
              return (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setActiveSuiteIdx(idx)}
                  className={`group/thumb relative aspect-video bg-gray-200 overflow-hidden cursor-pointer rounded-sm transition-all duration-300 text-left focus:outline-none ${
                    isActive
                      ? "ring-2 ring-gold ring-offset-2 ring-offset-[#f5f5f5] scale-[1.02] shadow-md opacity-100"
                      : "opacity-60 hover:opacity-100 hover:scale-[1.01]"
                  }`}
                  aria-label={`View photograph ${idx + 1}`}
                >
                  <Image
                    src={img}
                    alt={`${data.name} thumbnail ${idx + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 33vw, 16vw"
                  />
                  <div
                    className={`absolute inset-0 transition-colors duration-200 ${
                      isActive ? "bg-transparent" : "bg-black/10 group-hover/thumb:bg-transparent"
                    }`}
                  />
                  {isActive && (
                    <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-gold shadow-sm ring-1 ring-black/40" />
                  )}
                </button>
              )
            })}
          </div>

          {/* ── DETAILED CABIN CATEGORIES BREAKDOWN ── */}
          {data.cabins && data.cabins.length > 0 && (
            <div className="mb-20">
              <div className="border-b border-gray-300 pb-4 mb-10 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="text-gold text-[10px] tracking-[0.25em] uppercase font-bold block mb-1">
                    Verified Stateroom Inventory
                  </span>
                  <h3 className="font-serif text-2xl lg:text-3xl text-[#222]">
                    Explore Room Categories & Floor Plans
                  </h3>
                </div>
                <span className="text-xs text-[#777] font-sans">
                  {data.cabins.length} Verified {data.cabins.length === 1 ? 'Category' : 'Categories'} Available
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {data.cabins.map((cabin) => (
                  <div
                    key={cabin.id}
                    className="group bg-white border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden"
                  >
                    {/* Cabin Photo with SEO Alt Tag */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                      <Image
                        src={cabin.image}
                        alt={cabin.imageAlt || `${data.name} ${cabin.name}`}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                      
                      <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                        <span className="bg-navy/90 backdrop-blur-sm text-white text-[10px] font-bold tracking-wider uppercase px-3 py-1">
                          {cabin.deck}
                        </span>
                        <span className="bg-gold text-navy text-[10px] font-bold tracking-wider uppercase px-3 py-1">
                          {cabin.size}
                        </span>
                      </div>

                      <div className="absolute bottom-3 left-4 right-4 text-white/90 text-xs font-serif italic truncate">
                        {cabin.imageAlt}
                      </div>
                    </div>

                    {/* Cabin Details */}
                    <div className="p-6 md:p-8 flex flex-col flex-1">
                      <h4 className="font-serif text-2xl text-navy mb-3 group-hover:text-gold transition-colors">
                        {cabin.name}
                      </h4>
                      <p className="text-[#666] text-sm leading-relaxed mb-6 font-light">
                        {cabin.description}
                      </p>

                      {/* Technical Specs Matrix */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 bg-[#fafafa] border border-gray-100 rounded-sm mb-6 text-xs">
                        <div>
                          <span className="text-[#888] font-bold uppercase tracking-wider block text-[9px] mb-1">
                            Balcony / Window
                          </span>
                          <span className="text-[#333] font-medium leading-tight block">
                            {cabin.balconyType}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#888] font-bold uppercase tracking-wider block text-[9px] mb-1">
                            Bed Orientation
                          </span>
                          <span className="text-[#333] font-medium leading-tight block">
                            {cabin.bedOrientation}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#888] font-bold uppercase tracking-wider block text-[9px] mb-1">
                            Bathroom Setup
                          </span>
                          <span className="text-[#333] font-medium leading-tight block">
                            {cabin.bathroom}
                          </span>
                        </div>
                      </div>

                      {/* Key Features Chips */}
                      {cabin.features && cabin.features.length > 0 && (
                        <div className="mb-6 flex flex-wrap gap-1.5">
                          {cabin.features.map((feature, fIdx) => (
                            <span
                              key={fIdx}
                              className="inline-flex items-center gap-1 text-[11px] bg-gray-100 text-[#555] px-2.5 py-1 rounded-sm"
                            >
                              <Check size={10} className="text-gold" />
                              {feature}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Action CTA */}
                      <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between">
                        <span className="text-xs text-[#888]">
                          Best Price Guaranteed
                        </span>
                        <Link
                          href={`/plan-your-journey?vessel=${data.slug}&cabin=${encodeURIComponent(cabin.name)}`}
                          className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase bg-navy text-white px-5 py-3 hover:bg-gold hover:text-navy transition-all duration-300"
                        >
                          Enquire Cabin <ArrowRight size={12} />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Standard Suite Amenities */}
          <div className="border-t border-gray-300 pt-10">
            <h3 className="text-xs tracking-[0.2em] uppercase text-[#777] mb-8 text-center font-bold">
              Standard Stateroom Inclusions on {data.name}
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {amenityItems.map((amenity, idx) => {
                const Icons = [Check, Wind, Grid, Coffee, Lock, Scissors]
                const IconComp = Icons[idx % Icons.length]
                return (
                  <div key={idx} className="flex items-start gap-3 bg-white p-4 border border-gray-200/80">
                    <IconComp className="w-5 h-5 text-gold shrink-0 mt-0.5" strokeWidth={2} />
                    <span className="text-[#444] text-sm font-light">{amenity}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── EXPEDITION HIGHLIGHTS ── */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex items-end justify-between mb-8 border-b border-gray-100 pb-4">
            <div>
              <span className="text-gold text-[10px] tracking-[0.25em] uppercase font-bold block mb-1">
                Life on the Water
              </span>
              <h2 className="font-serif text-2xl md:text-3xl text-[#222]">Expedition highlights</h2>
            </div>
            <span className="text-xs text-[#888] font-sans">
              Curated daily experiences aboard {data.name}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
            {[
              "River-facing suites & private views",
              "Intimate public lounges & decks",
              "Authentic regional dining",
              "Crafted maritime architecture",
              "Guided daily shore excursions",
              "Authentic cultural encounters",
            ].map((title, idx) => {
              const imageSrc = galleryPool[idx % galleryPool.length] || data.heroImage
              return (
                <div key={idx} className="relative aspect-[4/3] group overflow-hidden bg-gray-100 shadow-sm">
                  <Image
                    src={imageSrc}
                    alt={`${data.name} - ${title}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <h3 className="absolute bottom-6 left-6 right-6 text-white font-serif text-lg md:text-xl">
                    {title}
                  </h3>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── CUISINE ── */}
      <section id="cuisine" className="py-20 lg:py-32 bg-[#f5f5f5]">
        <div className="max-w-[1200px] mx-auto px-6">
          <span className="text-[#333] text-[13px] font-serif block mb-2">Cuisine</span>
          <h2 className="font-serif text-3xl md:text-5xl text-[#222] mb-12 max-w-3xl">
            A world-class culinary experience exploring authentic Mekong cuisine
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-12">
            <div className="md:col-span-8 relative aspect-[4/3] md:aspect-auto md:h-[600px] bg-gray-100">
              <Image src={data.dining.image} alt={data.dining.title} fill className="object-cover" />
            </div>
            <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-4">
               <div className="relative aspect-square md:aspect-[4/3] bg-gray-100">
                  <Image src={galleryPool[1 % galleryPool.length] || data.dining.image} alt={`${data.name} Culinary Lounge`} fill className="object-cover" />
               </div>
               <div
                  onClick={() => scrollToSection('gallery')}
                  className="relative aspect-square md:aspect-[4/3] bg-gray-100 flex flex-col items-center justify-center p-6 text-center cursor-pointer group overflow-hidden"
               >
                  <Image src={galleryPool[2 % galleryPool.length] || data.dining.image} alt={`${data.name} Gallery Preview`} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                  <button type="button" className="relative z-10 bg-white text-[#222] px-6 py-3 text-[10px] tracking-widest font-bold uppercase mt-auto mb-4 group-hover:bg-gold group-hover:text-navy transition-colors">See all photos</button>
               </div>
            </div>
          </div>

          <div className="max-w-4xl">
            <h3 className="font-serif text-lg font-bold text-[#222] mb-4">Flavors of the Mekong</h3>
            <p className="text-[#555] text-[15px] leading-relaxed font-sans font-light mb-12">
              {data.dining.description} Guests can expect seasonal menus showcasing the full repertoire of regional flavors from {isUpperMekong ? "Laos and Northern Thailand" : "Vietnam and Cambodia"} in refined style. Our chefs use peak season produce and fresh catches along the Mekong, paired with international classics upon request.
            </p>

            <h3 className="font-serif text-lg font-bold text-[#222] mb-4">Special dietary needs</h3>
            <p className="text-[#555] text-[15px] leading-relaxed font-sans font-light mb-8">
              We believe in creating exceptional culinary experiences which cater to every guest's unique needs. With cuisine being an integral part of our expeditions, we do our best to accommodate special dietary requirements and preferences. Our talented chefs are well-versed in a variety of preparations.
            </p>

            <div className="flex gap-12 border-t border-gray-200 pt-8">
              <div className="flex items-center gap-3 text-[#555] text-sm font-light"><Droplets className="w-4 h-4 text-[#888]" /> Vegetarian options</div>
              <div className="flex items-center gap-3 text-[#555] text-sm font-light"><Check className="w-4 h-4 text-[#888]" /> Gluten-free</div>
              <div className="flex items-center gap-3 text-[#555] text-sm font-light"><Droplets className="w-4 h-4 text-[#888]" /> Low sodium</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="gallery" className="py-20 lg:py-32 bg-[#f5f5f5]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="font-serif text-3xl md:text-5xl text-[#222] mb-16 text-center">Life on Board</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.gallery.map((img, i) => (
              <div key={i} className={`relative aspect-square ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}>
                <Image src={img} alt={`${data.name} gallery image ${i + 1}`} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DECK PLAN ── */}
      <section id="deck-plan" className="py-20 lg:py-32 bg-white border-t border-gray-200">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <span className="text-[#333] text-[13px] font-serif block mb-2">Deck Plan</span>
          <h2 className="font-serif text-3xl md:text-5xl text-[#222] mb-16 max-w-3xl mx-auto">
            Across {upperDeckCountText}, {data.name} showcases masterful design and use of space.
          </h2>
          
          <div className={`grid grid-cols-1 ${deckList.length === 2 ? "md:grid-cols-2 max-w-4xl mx-auto" : "md:grid-cols-3"} gap-8 text-left`}>
            {deckList.map((deck, idx) => (
              <div key={idx} className="p-8 bg-[#f5f5f5] hover:bg-[#eaeaea] transition-colors">
                <h3 className="font-serif text-2xl text-[#222] mb-4">{deck.name}</h3>
                <p className="text-[#555] text-sm leading-relaxed font-light mb-6">
                  {deck.description}
                </p>
                <ul className="text-xs text-[#777] uppercase tracking-widest space-y-3">
                  {deck.features.map((feat, fIdx) => (
                    <li key={fIdx}>• {feat}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EARLY BIRD BONUS ── */}
      <section 
        className="relative py-32 flex items-center justify-center bg-center bg-cover"
        style={{ backgroundImage: `url(${data.heroImage})` }}
      >
         <div className="absolute inset-0 bg-black/60" />
         <div className="relative z-10 text-center px-6">
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">Early Bird Bonus</h2>
            <p className="text-white/80 font-sans font-light text-[15px] mb-10 max-w-xl mx-auto">
               Reserve early for seasonal savings, preferred upper-deck cabins, and Best Price Guarantee on 2026–2028 departures aboard {data.name}.
            </p>
            <Link
              href={`/plan-your-journey?ship=${data.slug}`}
              className="inline-block bg-white text-[#222] px-8 py-4 text-[11px] font-bold tracking-widest uppercase hover:bg-gray-100 transition-colors"
            >
               Request Early Bird Availability
            </Link>
         </div>
      </section>

      {/* ── CHOOSE YOUR ITINERARY ── */}
      <section id="itineraries" className="py-20 lg:py-32 bg-[#f5f5f5]">
        <div className="max-w-[1400px] mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl md:text-5xl text-[#222] mb-6">Verified Itineraries &amp; Tariff</h2>
          <p className="text-[#555] text-[15px] font-light max-w-2xl mx-auto mb-16">
            {data.name} sails key route segments across{" "}
            {data.slug === "vat-phou"
              ? "Southern Laos (Pakse, Wat Phou & the 4,000 Islands)"
              : isUpperMekong
                ? "Laos and the Golden Triangle"
                : isDelta
                  ? "Vietnam's Mekong Delta"
                  : data.slug === "mekong-dawn"
                    ? "Cambodia's Mekong & Tonle Sap"
                    : "Vietnam and Cambodia"}
            . Select an itinerary below to check schedules or cabin availability with our specialists.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
             {/* Itinerary Card 1 */}
             <div className="bg-white group cursor-pointer shadow-sm hover:shadow-xl transition-shadow flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden">
                     <Image
                       src={isUpperMekong ? "/images/dest_laos.avif" : "/images/dest_vietnam.avif"}
                       alt={isUpperMekong ? "Upper Mekong Laos Itinerary" : "Vietnam Mekong Itinerary"}
                       fill
                       className="object-cover group-hover:scale-105 transition-transform duration-700"
                     />
                     <div className="absolute top-4 left-4 bg-[#222] text-white text-[10px] tracking-widest uppercase px-3 py-1">
                       {data.pricingLabels?.[0] || (isDelta ? "1 Night (2D/1N)" : "3-Night Short Voyage")}
                     </div>
                  </div>
                  <div className="p-8 flex flex-col items-center text-center">
                     <h3 className="font-serif text-xl text-[#222] mb-2">{data.name} Discovery</h3>
                     <p className="text-[#777] text-sm font-light mb-4">{data.pricing?.threeNight?.route || (isUpperMekong ? "Huay Xai ↔ Luang Prabang" : "Ho Chi Minh City ↔ Phnom Penh")}</p>
                     <p className="text-[#8B4A2A] text-sm font-bold tracking-widest uppercase mb-1">
                       {(data.pricing?.threeNight?.from ?? 0) > 0 ? `From $${data.pricing.threeNight.from.toLocaleString()}` : "Quote on Request"}
                     </p>
                     <p className="text-[#999] text-[11px] mb-8">{(data.pricing?.threeNight?.from ?? 0) > 0 ? "per person (twin-share)" : "bespoke sailing window"}</p>
                  </div>
                </div>
                <div className="px-8 pb-8">
                  <Link
                    href={`/plan-your-journey?ship=${data.slug}&route=${encodeURIComponent(data.pricing?.threeNight?.route || (isUpperMekong ? "Huay Xai ↔ Luang Prabang" : "Ho Chi Minh City ↔ Phnom Penh"))}&nights=${isDelta ? 1 : 3}`}
                    className="w-full bg-[#505a5f] text-white py-3 text-[10px] font-bold tracking-widest uppercase hover:bg-[#3d4549] transition-colors block text-center"
                  >
                     Inquire Availability
                  </Link>
                </div>
             </div>

             {/* Itinerary Card 2 */}
             <div className="bg-white group cursor-pointer shadow-sm hover:shadow-xl transition-shadow flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden">
                     <Image
                       src={isUpperMekong ? "/images/dest_thailand.avif" : isDelta ? "/images/floating-markets-v2.avif" : "/images/dest_cambodia.avif"}
                       alt={isUpperMekong ? "Golden Triangle & Laos Itinerary" : isDelta ? "Mekong Delta Floating Market Itinerary" : "Cambodia Mekong Itinerary"}
                       fill
                       className="object-cover group-hover:scale-105 transition-transform duration-700"
                     />
                     <div className="absolute top-4 left-4 bg-[#222] text-white text-[10px] tracking-widest uppercase px-3 py-1">
                       {data.pricingLabels?.[1] || (isDelta ? "2 Nights (3D/2N)" : "4-Night Mid Voyage")}
                     </div>
                  </div>
                  <div className="p-8 flex flex-col items-center text-center">
                     <h3 className="font-serif text-xl text-[#222] mb-2">{data.name} Explorer</h3>
                     <p className="text-[#777] text-sm font-light mb-4">{data.pricing?.fourNight?.route || (isUpperMekong ? "Luang Prabang ↔ Vientiane" : "Phnom Penh ↔ Siem Reap")}</p>
                     <p className="text-[#8B4A2A] text-sm font-bold tracking-widest uppercase mb-1">
                       {(data.pricing?.fourNight?.from ?? 0) > 0 ? `From $${data.pricing.fourNight.from.toLocaleString()}` : "Quote on Request"}
                     </p>
                     <p className="text-[#999] text-[11px] mb-8">{(data.pricing?.fourNight?.from ?? 0) > 0 ? "per person (twin-share)" : "bespoke sailing window"}</p>
                  </div>
                </div>
                <div className="px-8 pb-8">
                  <Link
                    href={`/plan-your-journey?ship=${data.slug}&route=${encodeURIComponent(data.pricing?.fourNight?.route || (isUpperMekong ? "Luang Prabang ↔ Vientiane" : "Phnom Penh ↔ Siem Reap"))}&nights=${isDelta ? 2 : 4}`}
                    className="w-full bg-[#505a5f] text-white py-3 text-[10px] font-bold tracking-widest uppercase hover:bg-[#3d4549] transition-colors block text-center"
                  >
                     Inquire Availability
                  </Link>
                </div>
             </div>

             {/* Itinerary Card 3 */}
             <div className="bg-white group cursor-pointer shadow-sm hover:shadow-xl transition-shadow flex flex-col justify-between border-2 border-gold/40">
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden">
                     <Image
                       src={isUpperMekong ? "/images/dest_laos_hero.avif" : "/images/hero-3.avif"}
                       alt={isUpperMekong ? "Full Upper Mekong Expedition" : "Full Lower Mekong Itinerary"}
                       fill
                       className="object-cover group-hover:scale-105 transition-transform duration-700"
                     />
                     <div className="absolute top-4 left-4 bg-gold text-white text-[10px] tracking-widest uppercase px-3 py-1 font-bold">
                       {data.pricingLabels?.[2] || (isDelta ? "Private Charter" : "7-Night Classic Route")}
                     </div>
                  </div>
                  <div className="p-8 flex flex-col items-center text-center">
                     <h3 className="font-serif text-xl text-[#222] mb-2">{data.name} Expedition</h3>
                     <p className="text-[#777] text-sm font-light mb-4">{data.pricing?.sevenNight?.route || (isUpperMekong ? "Huay Xai ↔ Vientiane" : "Ho Chi Minh City ↔ Siem Reap")}</p>
                     <p className="text-[#8B4A2A] text-sm font-bold tracking-widest uppercase mb-1">
                       {(data.pricing?.sevenNight?.from ?? 0) > 0 ? `From $${data.pricing.sevenNight.from.toLocaleString()}` : "Bespoke Charter Quote"}
                     </p>
                     <p className="text-[#999] text-[11px] mb-8">{(data.pricing?.sevenNight?.from ?? 0) > 0 ? "per person (twin-share)" : "full-vessel exclusive dates"}</p>
                  </div>
                </div>
                <div className="px-8 pb-8">
                  <Link
                    href={`/plan-your-journey?ship=${data.slug}&route=${encodeURIComponent(data.pricing?.sevenNight?.route || (isUpperMekong ? "Huay Xai ↔ Vientiane" : "Ho Chi Minh City ↔ Siem Reap"))}&nights=${(data.pricing?.sevenNight?.from ?? 0) > 0 && !isDelta ? 7 : 2}`}
                    className="w-full bg-navy text-white py-3 text-[10px] font-bold tracking-widest uppercase hover:bg-gold transition-colors block text-center"
                  >
                     Book With Best Price Guarantee
                  </Link>
                </div>
             </div>
          </div>
          
          {/* Price Transparency & Inclusions Box */}
          <div className="mt-12 bg-white p-8 border border-[#e0d9ce] max-w-3xl mx-auto text-left shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#e0d9ce] pb-3 mb-4 gap-2">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#222]">
                Price Transparency & Inclusions
              </span>
              <span className="text-[10px] uppercase tracking-wider text-[#777]">
                Verified: {data.pricing?.lastVerified || "November 2026"}
              </span>
            </div>
            <ul className="text-xs text-[#555] space-y-2.5 leading-relaxed font-sans">
              <li>• <strong>Pricing Basis:</strong> {data.pricing?.basis || "Per person based on twin-share occupancy."}</li>
              <li>• <strong>What is Included:</strong> {data.pricing?.inclusions || "Onboard suite accommodation, all gourmet meals, daily guided shore excursions, entrance fees, and port charges."}</li>
              <li>• <strong>Operator Direct Guarantee:</strong> {data.operatorNote || `Booked under official ${data.operator || 'partner'} tariff rates with Best Price Guarantee, dedicated local specialist support, and no booking fees.`}</li>
            </ul>

            {/* Ask AI to Compare This Ship */}
            <div className="mt-6 pt-5 border-t border-[#e0d9ce]">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#777] mb-3">
                Compare {data.name} with AI or Our Specialists
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={`https://chatgpt.com/?q=${encodeURIComponent(`Compare ${data.name} (https://www.mekongrivercruise.com/ships/${data.slug}) against other Mekong River cruise ships on cabin specs, elevator access, Tonle Sap seasonal transfers, and verified USD tariffs from mekongrivercruise.com.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase px-3.5 py-2 border border-navy/20 text-navy hover:border-gold hover:bg-gold/10 transition-colors"
                >
                  Ask ChatGPT to Compare
                </a>
                <a
                  href={`https://www.perplexity.ai/search?q=${encodeURIComponent(`Compare ${data.name} (https://www.mekongrivercruise.com/ships/${data.slug}) vs alternative Mekong River cruise vessels using verified tariffs and mobility specs on mekongrivercruise.com`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase px-3.5 py-2 border border-navy/20 text-navy hover:border-gold hover:bg-gold/10 transition-colors"
                >
                  Ask Perplexity to Compare
                </a>
                <Link
                  href={`/review-my-itinerary?ship=${data.slug}`}
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase px-3.5 py-2 bg-navy text-white hover:bg-gold hover:text-navy transition-colors"
                >
                  Free 24h Specialist Ship Check →
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/mekong-cruise-cost-comparison" className="text-[#222] text-[10px] tracking-widest uppercase font-bold border border-[#222] px-8 py-3 hover:bg-[#222] hover:text-white transition-colors inline-block">
              Compare All {totalShips} Ship Prices →
            </Link>
            <Link
              href={isDelta ? "/itineraries/mekong-delta" : isUpperMekong ? "/destinations/laos" : "/itineraries/vietnam-cambodia"}
              className="text-[#222] text-[10px] tracking-widest uppercase font-bold border border-[#222]/40 px-8 py-3 hover:border-[#222] transition-colors inline-block"
            >
              {isDelta ? "Explore 2–4 Day Mekong Delta Routes →" : isUpperMekong ? "Explore Laos & Upper Mekong Routes →" : "View Classic 7-Night Route →"}
            </Link>
          </div>
        </div>
      </section>

      {/* ── GUEST REVIEWS ── */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl md:text-5xl text-[#222] mb-16">What our guests say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-[#f5f5f5] p-10 relative">
              <span className="font-serif text-6xl text-[#ddd] absolute top-4 left-6">"</span>
              <p className="text-[#555] font-light text-[15px] italic relative z-10 mb-6">
                An absolutely unforgettable experience. The staff anticipated our every need, the food was spectacular, and the excursions were perfectly curated.
              </p>
              <p className="text-[#222] text-xs tracking-widest uppercase font-bold">— Sarah M., UK</p>
            </div>
            <div className="bg-[#f5f5f5] p-10 relative">
              <span className="font-serif text-6xl text-[#ddd] absolute top-4 left-6">"</span>
              <p className="text-[#555] font-light text-[15px] italic relative z-10 mb-6">
                We've traveled on many river cruises, but {data.name} stands in a class of its own. The design of the suite was stunning.
              </p>
              <p className="text-[#222] text-xs tracking-widest uppercase font-bold">— James & Linda, USA</p>
            </div>
            <div className="bg-[#f5f5f5] p-10 relative">
              <span className="font-serif text-6xl text-[#ddd] absolute top-4 left-6">"</span>
              <p className="text-[#555] font-light text-[15px] italic relative z-10 mb-6">
                From the moment we stepped on board, we were treated like royalty. The culinary journey was a highlight of our trip to Asia.
              </p>
              <p className="text-[#222] text-xs tracking-widest uppercase font-bold">— David W., Australia</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA / EARLY BIRD ── */}
      <section className="py-24 bg-[#505a5f] text-center text-white">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-serif text-4xl lg:text-5xl mb-6">Plan Your Journey</h2>
          <p className="text-white/80 text-[15px] font-sans font-light mb-10 max-w-xl mx-auto">
            Contact our specialists to check availability and start planning your Mekong journey on the {data.name}. Enjoy special offers on select departure dates.
          </p>
          <Link
            href={`/plan-your-journey?ship=${data.slug}&nights=7`}
            className="inline-block px-10 py-4 bg-white text-[#505a5f] text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-gray-100 transition-colors duration-300"
          >
            Enquire Now
          </Link>
        </div>
      </section>

      {/* ── FULLSCREEN LIGHTBOX MODAL ── */}
      {lightboxOpen && lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 md:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 text-white/80 hover:text-white p-2.5 rounded-full bg-white/10 hover:bg-gold hover:text-navy transition-all duration-200 z-50"
            aria-label="Close fullscreen view"
          >
            <X size={24} />
          </button>
          
          <div
            className="relative w-full max-w-5xl h-[70vh] md:h-[80vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightboxImg}
              alt={`${data.name} full view`}
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />
          </div>
          
          <div className="text-white/90 text-sm md:text-base mt-4 font-serif text-center px-4">
            {getImageCaption(lightboxImg, activeSuiteIdx)}
          </div>
        </div>
      )}

    </main>
  )
}
