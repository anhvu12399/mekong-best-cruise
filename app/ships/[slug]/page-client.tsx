"use client"

import { useState, useEffect, useRef, type ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight, Check, Wind, Grid, Droplets, Lock, Coffee, Scissors, ArrowRight, Maximize2, X, Camera } from "lucide-react"
import { ShipData } from "../data"

export default function ShipsClient({
  data,
  totalShips = 52,
  ssrBriefing,
  ssrShortAnswer,
}: {
  data: ShipData
  totalShips?: number
  ssrBriefing?: ReactNode
  ssrShortAnswer?: ReactNode
}) {
  const [activeSection, setActiveSection] = useState("overview")

  const isUpperMekong = data.corridor === "upper-mekong"
  const isDelta = data.corridor === "mekong-delta"
  const cabinsList = data.cabins ?? []
  const cabinPhotos = cabinsList.map((c) => c.image).filter(Boolean)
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
      ? data.decks.length === 1
        ? "a single main deck"
        : data.decks.length === 2
          ? "two decks"
          : data.decks.length === 3
            ? "three decks"
            : `${data.decks.length} decks`
      : "multiple decks"

  const corridorLabel = isDelta
    ? "Mekong Delta (1–3N)"
    : isUpperMekong
      ? "Laos & Upper Mekong"
      : "Vietnam & Cambodia"

  const defaultBookingNights = isDelta ? 1 : data.slug === "mekong-dawn" ? 3 : 7

  const allLightboxImages = Array.from(new Set([...suiteImages, ...galleryPool])).filter(Boolean)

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
  const lightboxRef = useRef<HTMLDialogElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)

  const currentShowcaseImg = suiteImages[activeSuiteIdx] || suiteImages[0]

  const openLightbox = (img: string) => {
    openerRef.current = document.activeElement as HTMLElement | null
    setLightboxImg(img)
    setLightboxOpen(true)
  }

  useEffect(() => {
    const dlg = lightboxRef.current
    if (!dlg) return
    if (lightboxOpen && !dlg.open) {
      dlg.showModal()
    } else if (!lightboxOpen && dlg.open) {
      dlg.close()
    }
  }, [lightboxOpen])

  const stepLightbox = (dir: -1 | 1) => {
    if (!allLightboxImages.length) return
    const cur = allLightboxImages.indexOf(lightboxImg)
    const idx = cur === -1 ? 0 : cur
    const nextIdx = (idx + dir + allLightboxImages.length) % allLightboxImages.length
    setLightboxImg(allLightboxImages[nextIdx])
  }

  const getImageCaption = (imgSrc: string, index: number) => {
    const matchedCabin = data.cabins?.find((c) => c.image === imgSrc)
    if (matchedCabin) return matchedCabin.name
    if (imgSrc === data.suites.image) return data.suites.title
    if (imgSrc === data.dining?.image) return data.dining.title
    if (imgSrc === data.design?.image) return data.design.title
    if (imgSrc === data.heroImage) return `${data.name} Exterior View`
    return `${data.name} — Vessel Photograph ${index + 1}`
  }

  // Handle scroll spy
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const sections = ["overview", "suites", "cuisine", "gallery", "deck-plan", "itineraries"]
      for (const section of sections) {
        const el = document.getElementById(section)
        if (el && scrollY >= el.offsetTop - 220) {
          setActiveSection(section)
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  const navItems = [
    { id: "overview", label: "Overview" },
    { id: "suites", label: "Suites" },
    { id: "deck-plan", label: "Deck Plan" },
    { id: "cuisine", label: "Cuisine" },
    { id: "gallery", label: "Gallery" },
    { id: "itineraries", label: "Tariffs" },
  ]

  return (
    <main className="min-h-screen bg-[#f5f5f5] pt-16 lg:pt-20">
      {/* ── HERO ── */}
      <section className="relative h-[calc(100svh-196px)] lg:h-[calc(100svh-216px)] min-h-[450px] max-h-[720px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={data.heroImage}
            alt={data.name}
            fill
            sizes="100vw"
            className="object-cover"
            priority
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/75" />
        </div>

        <div className="relative z-10 text-center px-5 sm:px-8 flex flex-col items-center max-w-5xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-4 sm:mb-6">
            <ol className="inline-flex flex-wrap items-center justify-center gap-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/85 bg-black/35 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-white/15">
              <li><Link href="/" className="hover:text-gold transition-colors">Home</Link></li>
              <li aria-hidden="true" className="text-white/40">/</li>
              <li><Link href="/cruises" className="hover:text-gold transition-colors">Fleet</Link></li>
              <li aria-hidden="true" className="text-white/40">/</li>
              <li className="hidden sm:inline"><span className="text-white/75">{corridorLabel}</span></li>
              <li aria-hidden="true" className="hidden sm:inline text-white/40">/</li>
              <li className="text-gold font-semibold">{data.name}</li>
            </ol>
          </nav>

          <span className="font-script text-white text-2xl sm:text-4xl md:text-5xl mb-2 sm:mb-3 opacity-95 block drop-shadow-sm" style={{ fontFamily: 'var(--font-playfair), serif', fontStyle: 'italic' }}>
            Discover
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-[88px] text-white mb-4 sm:mb-5 tracking-[0.06em] sm:tracking-widest uppercase leading-[1.06] drop-shadow-md">
            {data.name}
          </h1>
          <p className="text-white/95 text-xs sm:text-sm md:text-base font-sans tracking-[0.08em] sm:tracking-[0.12em] max-w-2xl mx-auto uppercase leading-relaxed drop-shadow-sm">
            {data.tagline}
          </p>
        </div>
      </section>
      {ssrShortAnswer}

      {/* ── STICKY SUB-NAV ── */}
      <div className="sticky top-16 lg:top-20 z-30 w-full bg-[#2a2a2a] border-b border-white/10 shadow-md">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 h-12 sm:h-14 flex items-center justify-between gap-4">
          <div className="text-white text-xs tracking-[0.2em] uppercase font-bold hidden md:block shrink-0">
            {data.name}
          </div>
          <div className="flex items-center justify-start sm:justify-center md:justify-end gap-4 sm:gap-7 overflow-x-auto no-scrollbar w-full md:w-auto [mask-image:linear-gradient(to_right,black_calc(100%-20px),transparent)] sm:[mask-image:none]">
            {navItems.map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-[10px] md:text-[11px] tracking-[0.14em] uppercase whitespace-nowrap transition-colors duration-300 py-3.5 sm:py-4 border-b-2 shrink-0 ${
                  activeSection === item.id
                    ? "text-white border-white font-semibold"
                    : "text-white/65 border-transparent hover:text-white"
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
      <section id="overview" className="scroll-mt-32 lg:scroll-mt-36 bg-white py-20 lg:py-32">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#333] text-[13px] font-serif block mb-2">Overview</span>
            <h2 className="font-serif text-3xl md:text-5xl text-[#222]">
              On board a floating paradise
            </h2>
          </div>
          
          {/* Collage Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <button
              type="button"
              onClick={() => openLightbox(galleryPool[0] || data.design.image)}
              className="relative aspect-[4/3] md:aspect-auto md:h-full w-full bg-gray-100 overflow-hidden group cursor-pointer"
              aria-label={`View ${data.name} exterior overview fullscreen`}
            >
              <Image
                src={galleryPool[0] || data.design.image}
                alt={`${data.name} exterior overview`}
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </button>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => openLightbox(galleryPool[1 % galleryPool.length] || data.dining.image)}
                className="relative aspect-square bg-gray-100 overflow-hidden group cursor-pointer"
                aria-label={`View ${data.name} interior salon fullscreen`}
              >
                <Image
                  src={galleryPool[1 % galleryPool.length] || data.dining.image}
                  alt={`${data.name} interior salon`}
                  fill
                  sizes="(max-width: 768px) 50vw, 300px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </button>
              <button
                type="button"
                onClick={() => openLightbox(galleryPool[2 % galleryPool.length] || data.suites.image)}
                className="relative aspect-square bg-gray-100 overflow-hidden group cursor-pointer"
                aria-label={`View ${data.name} suites and dining fullscreen`}
              >
                <Image
                  src={galleryPool[2 % galleryPool.length] || data.suites.image}
                  alt={`${data.name} suites & dining`}
                  fill
                  sizes="(max-width: 768px) 50vw, 300px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </button>
              <button
                type="button"
                onClick={() => openLightbox(galleryPool[3 % galleryPool.length] || data.design.image)}
                className="relative aspect-square bg-gray-100 overflow-hidden group cursor-pointer"
                aria-label={`View ${data.name} onboard lifestyle fullscreen`}
              >
                <Image
                  src={galleryPool[3 % galleryPool.length] || data.design.image}
                  alt={`${data.name} onboard lifestyle`}
                  fill
                  sizes="(max-width: 768px) 50vw, 300px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </button>
              <div className="relative aspect-square bg-gray-100 flex items-center justify-center p-4 sm:p-6 text-center group overflow-hidden">
                <Image
                  src={galleryPool[4 % galleryPool.length] || data.dining.image}
                  alt={`${data.name} full gallery`}
                  fill
                  sizes="(max-width: 768px) 50vw, 300px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/45 group-hover:bg-black/55 transition-colors" />
                <button
                  type="button"
                  onClick={() => scrollToSection('gallery')}
                  className="relative z-10 bg-white text-[#222] px-4 sm:px-6 py-2.5 sm:py-3 text-[10px] tracking-widest font-bold uppercase hover:bg-gold hover:text-navy transition-colors"
                >
                  See all photos
                </button>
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
      <section id="suites" className="scroll-mt-32 lg:scroll-mt-36 py-20 lg:py-32 bg-[#f5f5f5]">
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
          <div className="bg-[#18181b] shadow-xl mb-3 rounded-sm overflow-hidden">
            <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9] w-full bg-gray-900 group overflow-hidden">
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
              <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-black/75 via-black/25 to-transparent flex items-start justify-between p-4 md:p-6 z-10 pointer-events-none">
                <div className="pointer-events-auto flex items-center gap-2">
                  <span className="bg-navy/90 backdrop-blur-md text-gold text-[10px] tracking-widest font-bold uppercase px-3 py-1.5 rounded-sm border border-gold/30 flex items-center gap-1.5 shadow-sm">
                    <Camera size={12} className="text-gold" />
                    <span>Photo {activeSuiteIdx + 1} of {suiteImages.length}</span>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => openLightbox(currentShowcaseImg)}
                  className="pointer-events-auto bg-black/65 hover:bg-gold hover:text-navy text-white text-xs px-3.5 py-1.5 rounded-sm backdrop-blur-sm transition-all duration-200 flex items-center gap-1.5 font-sans shadow-md border border-white/20"
                  title="Expand fullscreen view"
                  aria-label="Expand fullscreen view"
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
                className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/65 hover:bg-gold hover:text-navy text-white flex items-center justify-center transition-all duration-300 backdrop-blur-md z-10 shadow-lg border border-white/15"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                aria-label="Next photograph"
                onClick={() => setActiveSuiteIdx((prev) => (prev === suiteImages.length - 1 ? 0 : prev + 1))}
                className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/65 hover:bg-gold hover:text-navy text-white flex items-center justify-center transition-all duration-300 backdrop-blur-md z-10 shadow-lg border border-white/15"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            {/* Clean Attached Caption & CTA Bar (prevents mobile arrow/badge collisions) */}
            <div className="bg-[#18181b] px-5 py-4 md:px-8 md:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
              <div className="min-w-0">
                <span className="text-gold text-[10px] tracking-[0.2em] uppercase font-bold block mb-1">
                  Signature Living
                </span>
                <span className="text-white text-lg md:text-2xl font-serif block leading-snug">
                  {getImageCaption(currentShowcaseImg, activeSuiteIdx)}
                </span>
              </div>
              <Link
                href={`/plan-your-journey?ship=${data.slug}&nights=${defaultBookingNights}`}
                className="bg-gold text-navy px-6 py-3 text-[10px] font-bold tracking-widest uppercase hover:bg-white transition-colors shrink-0 text-center shadow-sm"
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
          {cabinsList.length > 0 && (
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
                  {cabinsList.length} Verified {cabinsList.length === 1 ? 'Category' : 'Categories'} Available
                </span>
              </div>

              <div className={`grid gap-8 ${cabinsList.length === 1 ? "grid-cols-1 max-w-4xl mx-auto" : "grid-cols-1 lg:grid-cols-2"}`}>
                {cabinsList.map((cabin, cIdx) => {
                  const isWideFeature =
                    cabinsList.length === 1 ||
                    (cabinsList.length > 1 && cabinsList.length % 2 === 1 && cIdx === cabinsList.length - 1)
                  return (
                  <article
                    key={cabin.id}
                    className={`group bg-white border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden ${
                      isWideFeature ? "lg:col-span-2 grid grid-cols-1 lg:grid-cols-12" : "flex flex-col"
                    }`}
                  >
                    {/* Cabin Photo with SEO Alt Tag */}
                    <div className={`relative overflow-hidden bg-gray-100 ${isWideFeature ? "lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[360px]" : "aspect-[16/10]"}`}>
                      <Image
                        src={cabin.image}
                        alt={cabin.imageAlt || `${data.name} ${cabin.name}`}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes={isWideFeature ? "(max-width: 1024px) 100vw, 620px" : "(max-width: 1024px) 100vw, 50vw"}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                      
                      <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                        <span className="bg-navy/90 backdrop-blur-sm text-white text-[10px] font-bold tracking-wider uppercase px-3 py-1">
                          {cabin.deck}
                        </span>
                        <span className="bg-gold text-navy text-[10px] font-bold tracking-wider uppercase px-3 py-1">
                          {cabin.size}
                        </span>
                      </div>
                    </div>

                    {/* Cabin Details */}
                    <div className={`p-6 md:p-8 flex flex-col flex-1 ${isWideFeature ? "lg:col-span-6" : ""}`}>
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
                      <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between gap-4">
                        <span className="text-xs text-[#888]">
                          Best Price Guaranteed
                        </span>
                        <Link
                          href={`/plan-your-journey?ship=${data.slug}&cabin=${encodeURIComponent(cabin.name)}&nights=${defaultBookingNights}`}
                          className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase bg-navy text-white px-5 py-3 hover:bg-gold hover:text-navy transition-all duration-300 shrink-0"
                        >
                          Enquire Cabin <ArrowRight size={12} />
                        </Link>
                      </div>
                    </div>
                  </article>
                  )
                })}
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
      <section id="cuisine" className="scroll-mt-32 lg:scroll-mt-36 py-20 lg:py-32 bg-[#f5f5f5]">
        <div className="max-w-[1200px] mx-auto px-6">
          <span className="text-[#333] text-[13px] font-serif block mb-2">Cuisine</span>
          <h2 className="font-serif text-3xl md:text-5xl text-[#222] mb-12 max-w-3xl">
            A world-class culinary experience exploring authentic Mekong cuisine
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-12">
            <button
              type="button"
              onClick={() => openLightbox(data.dining.image)}
              className="md:col-span-8 relative aspect-[4/3] md:aspect-auto md:h-[600px] bg-gray-100 overflow-hidden group cursor-pointer"
              aria-label={`View ${data.dining.title} fullscreen`}
            >
              <Image
                src={data.dining.image}
                alt={data.dining.title}
                fill
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </button>
            <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-4">
               <button
                 type="button"
                 onClick={() => openLightbox(galleryPool[1 % galleryPool.length] || data.dining.image)}
                 className="relative aspect-square md:aspect-[4/3] bg-gray-100 overflow-hidden group cursor-pointer"
                 aria-label={`View ${data.name} Culinary Lounge fullscreen`}
               >
                  <Image
                    src={galleryPool[1 % galleryPool.length] || data.dining.image}
                    alt={`${data.name} Culinary Lounge`}
                    fill
                    sizes="(max-width: 768px) 50vw, 400px"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
               </button>
               <div className="relative aspect-square md:aspect-[4/3] bg-gray-100 flex flex-col items-center justify-center p-4 sm:p-6 text-center group overflow-hidden">
                  <Image
                    src={galleryPool[2 % galleryPool.length] || data.dining.image}
                    alt={`${data.name} Gallery Preview`}
                    fill
                    sizes="(max-width: 768px) 50vw, 400px"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/45 group-hover:bg-black/55 transition-colors" />
                  <button
                    type="button"
                    onClick={() => scrollToSection('gallery')}
                    className="relative z-10 bg-white text-[#222] px-4 sm:px-6 py-2.5 sm:py-3 text-[10px] tracking-widest font-bold uppercase mt-auto mb-3 sm:mb-4 hover:bg-gold hover:text-navy transition-colors"
                  >
                    See all photos
                  </button>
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

            <div className="flex flex-wrap gap-x-8 gap-y-3 sm:gap-12 border-t border-gray-200 pt-8">
              <div className="flex items-center gap-3 text-[#555] text-sm font-light"><Droplets className="w-4 h-4 text-[#888] shrink-0" /> Vegetarian options</div>
              <div className="flex items-center gap-3 text-[#555] text-sm font-light"><Check className="w-4 h-4 text-[#888] shrink-0" /> Gluten-free</div>
              <div className="flex items-center gap-3 text-[#555] text-sm font-light"><Droplets className="w-4 h-4 text-[#888] shrink-0" /> Low sodium</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="gallery" className="scroll-mt-32 lg:scroll-mt-36 py-20 lg:py-32 bg-[#f5f5f5]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="font-serif text-3xl md:text-5xl text-[#222] mb-12 md:mb-16 text-center">Life on Board</h2>
          {data.gallery.length === 4 ? (
            <div className="space-y-6">
              <button
                type="button"
                onClick={() => openLightbox(data.gallery[0])}
                className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden bg-gray-100 group cursor-pointer block"
                aria-label={`View ${data.name} featured gallery photo fullscreen`}
              >
                <Image src={data.gallery[0]} alt={`${data.name} gallery image 1`} fill sizes="(max-width: 1200px) 100vw, 1152px" className="object-cover group-hover:scale-105 transition-transform duration-700" />
              </button>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {data.gallery.slice(1).map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => openLightbox(img)}
                    className="relative aspect-square overflow-hidden bg-gray-100 group cursor-pointer block"
                    aria-label={`View ${data.name} gallery photo ${i + 2} fullscreen`}
                  >
                    <Image src={img} alt={`${data.name} gallery image ${i + 2}`} fill sizes="(max-width: 640px) 100vw, 384px" className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  </button>
                ))}
              </div>
            </div>
          ) : data.gallery.length === 7 ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {data.gallery.slice(0, 3).map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => openLightbox(img)}
                    className={`relative aspect-square overflow-hidden bg-gray-100 group cursor-pointer block ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
                    aria-label={`View ${data.name} gallery photo ${i + 1} fullscreen`}
                  >
                    <Image src={img} alt={`${data.name} gallery image ${i + 1}`} fill sizes={i === 0 ? "(max-width: 768px) 100vw, 768px" : "(max-width: 768px) 100vw, 384px"} className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {data.gallery.slice(3).map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => openLightbox(img)}
                    className="relative aspect-square overflow-hidden bg-gray-100 group cursor-pointer block"
                    aria-label={`View ${data.name} gallery photo ${i + 4} fullscreen`}
                  >
                    <Image src={img} alt={`${data.name} gallery image ${i + 4}`} fill sizes="(max-width: 768px) 50vw, 288px" className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  </button>
                ))}
              </div>
            </div>
          ) : data.gallery.length === 10 ? (
            <div className="space-y-6">
              <button
                type="button"
                onClick={() => openLightbox(data.gallery[0])}
                className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden bg-gray-100 group cursor-pointer block"
                aria-label={`View ${data.name} featured gallery photo fullscreen`}
              >
                <Image src={data.gallery[0]} alt={`${data.name} gallery image 1`} fill sizes="(max-width: 1200px) 100vw, 1152px" className="object-cover group-hover:scale-105 transition-transform duration-700" />
              </button>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {data.gallery.slice(1).map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => openLightbox(img)}
                    className={`relative aspect-square overflow-hidden bg-gray-100 group cursor-pointer block ${i === 8 ? 'col-span-2 aspect-[21/9] md:col-span-1 md:aspect-square' : ''}`}
                    aria-label={`View ${data.name} gallery photo ${i + 2} fullscreen`}
                  >
                    <Image src={img} alt={`${data.name} gallery image ${i + 2}`} fill sizes="(max-width: 768px) 50vw, 384px" className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {data.gallery.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => openLightbox(img)}
                  className={`relative aspect-square overflow-hidden bg-gray-100 group cursor-pointer block ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
                  aria-label={`View ${data.name} gallery photo ${i + 1} fullscreen`}
                >
                  <Image src={img} alt={`${data.name} gallery image ${i + 1}`} fill sizes={i === 0 ? "(max-width: 768px) 100vw, 768px" : "(max-width: 768px) 100vw, 384px"} className="object-cover group-hover:scale-105 transition-transform duration-700" />
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── DECK PLAN ── */}
      <section id="deck-plan" className="scroll-mt-32 lg:scroll-mt-36 py-20 lg:py-32 bg-white border-t border-gray-200">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <span className="text-[#333] text-[13px] font-serif block mb-2">Deck Plan</span>
          <h2 className="font-serif text-3xl md:text-5xl text-[#222] mb-16 max-w-3xl mx-auto">
            Across {upperDeckCountText}, {data.name} showcases masterful design and use of space.
          </h2>
          
          <div className={`grid grid-cols-1 gap-8 text-left ${
            deckList.length === 1
              ? "max-w-2xl mx-auto"
              : deckList.length === 2
                ? "md:grid-cols-2 max-w-4xl mx-auto"
                : deckList.length === 4
                  ? "md:grid-cols-2 max-w-5xl mx-auto"
                  : "md:grid-cols-3"
          }`}>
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
        className="relative py-28 md:py-32 flex items-center justify-center bg-center bg-cover"
        style={{ backgroundImage: `url(${data.heroImage})` }}
      >
         <div className="absolute inset-0 bg-black/65" />
         <div className="relative z-10 text-center px-6">
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">Early Bird Bonus</h2>
            <p className="text-white/85 font-sans font-light text-[15px] mb-10 max-w-xl mx-auto">
               Reserve early for seasonal savings, {isDelta || deckList.length === 1 ? "preferred private cabins" : "preferred upper-deck cabins"}, and Best Price Guarantee on 2026–2028 departures aboard {data.name}.
            </p>
            <Link
              href={`/plan-your-journey?ship=${data.slug}&nights=${defaultBookingNights}`}
              className="inline-block bg-white text-[#222] px-8 py-4 text-[11px] font-bold tracking-widest uppercase hover:bg-gray-100 transition-colors"
            >
               Request Early Bird Availability
            </Link>
         </div>
      </section>

      {/* ── CHOOSE YOUR ITINERARY ── */}
      <section id="itineraries" className="scroll-mt-32 lg:scroll-mt-36 py-20 lg:py-32 bg-[#f5f5f5]">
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
             <article className="bg-white group shadow-sm hover:shadow-xl transition-shadow flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
                   <Image
                     src={isUpperMekong ? "/images/dest_laos.avif" : isDelta ? data.heroImage : "/images/dest_vietnam.avif"}
                     alt={isUpperMekong ? "Upper Mekong Laos Itinerary" : isDelta ? `${data.name} Delta Short Itinerary` : "Vietnam Mekong Itinerary"}
                     fill
                     sizes="(max-width: 768px) 100vw, 440px"
                     className="object-cover group-hover:scale-105 transition-transform duration-700"
                   />
                   <div className="absolute top-4 left-4 bg-[#222] text-white text-[10px] tracking-widest uppercase px-3 py-1 font-bold">
                     {data.pricingLabels?.[0] || (isDelta ? "1 Night (2D/1N)" : "3-Night Short Voyage")}
                   </div>
                </div>
                <div className="p-7 lg:p-8 flex flex-col flex-1 items-center text-center">
                   <h3 className="font-serif text-xl text-[#222] mb-2">{data.name} Discovery</h3>
                   <p className="text-[#777] text-sm font-light mb-5 min-h-[2.75rem] flex items-center justify-center">{data.pricing?.threeNight?.route || (isUpperMekong ? "Huay Xai ↔ Luang Prabang" : "Ho Chi Minh City ↔ Phnom Penh")}</p>
                   <div className="mt-auto w-full">
                     <p className="text-[#8B4A2A] text-sm font-bold tracking-widest uppercase mb-1">
                       {(data.pricing?.threeNight?.from ?? 0) > 0 ? `From $${data.pricing.threeNight.from.toLocaleString()}` : "Quote on Request"}
                     </p>
                     <p className="text-[#777] text-[11px] mb-6">{(data.pricing?.threeNight?.from ?? 0) > 0 ? "per person (twin-share)" : "bespoke sailing window"}</p>
                     <Link
                       href={`/plan-your-journey?ship=${data.slug}&route=${encodeURIComponent(data.pricing?.threeNight?.route || (isUpperMekong ? "Huay Xai ↔ Luang Prabang" : "Ho Chi Minh City ↔ Phnom Penh"))}&nights=${isDelta ? 1 : 3}`}
                       className="w-full bg-[#505a5f] text-white py-3 text-[10px] font-bold tracking-widest uppercase hover:bg-[#3d4549] transition-colors block text-center"
                     >
                        Inquire Availability
                     </Link>
                   </div>
                </div>
             </article>

             {/* Itinerary Card 2 */}
             <article className="bg-white group shadow-sm hover:shadow-xl transition-shadow flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
                   <Image
                     src={isUpperMekong ? "/images/dest_thailand.avif" : isDelta ? "/images/floating-markets-v2.avif" : "/images/dest_cambodia.avif"}
                     alt={isUpperMekong ? "Golden Triangle & Laos Itinerary" : isDelta ? "Mekong Delta Floating Market Itinerary" : "Cambodia Mekong Itinerary"}
                     fill
                     sizes="(max-width: 768px) 100vw, 440px"
                     className="object-cover group-hover:scale-105 transition-transform duration-700"
                   />
                   <div className="absolute top-4 left-4 bg-[#222] text-white text-[10px] tracking-widest uppercase px-3 py-1 font-bold">
                     {data.pricingLabels?.[1] || (isDelta ? "2 Nights (3D/2N)" : "4-Night Mid Voyage")}
                   </div>
                </div>
                <div className="p-7 lg:p-8 flex flex-col flex-1 items-center text-center">
                   <h3 className="font-serif text-xl text-[#222] mb-2">{data.name} Explorer</h3>
                   <p className="text-[#777] text-sm font-light mb-5 min-h-[2.75rem] flex items-center justify-center">{data.pricing?.fourNight?.route || (isUpperMekong ? "Luang Prabang ↔ Vientiane" : "Phnom Penh ↔ Siem Reap")}</p>
                   <div className="mt-auto w-full">
                     <p className="text-[#8B4A2A] text-sm font-bold tracking-widest uppercase mb-1">
                       {(data.pricing?.fourNight?.from ?? 0) > 0 ? `From $${data.pricing.fourNight.from.toLocaleString()}` : "Quote on Request"}
                     </p>
                     <p className="text-[#777] text-[11px] mb-6">{(data.pricing?.fourNight?.from ?? 0) > 0 ? "per person (twin-share)" : "bespoke sailing window"}</p>
                     <Link
                       href={`/plan-your-journey?ship=${data.slug}&route=${encodeURIComponent(data.pricing?.fourNight?.route || (isUpperMekong ? "Luang Prabang ↔ Vientiane" : "Phnom Penh ↔ Siem Reap"))}&nights=${isDelta ? 2 : 4}`}
                       className="w-full bg-[#505a5f] text-white py-3 text-[10px] font-bold tracking-widest uppercase hover:bg-[#3d4549] transition-colors block text-center"
                     >
                        Inquire Availability
                     </Link>
                   </div>
                </div>
             </article>

             {/* Itinerary Card 3 */}
             <article className="bg-white group shadow-sm hover:shadow-xl transition-shadow flex flex-col border-2 border-gold/40">
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
                   <Image
                     src={isUpperMekong ? "/images/dest_laos_hero.avif" : isDelta ? (data.gallery?.[1] || data.heroImage) : "/images/hero-3.avif"}
                     alt={isUpperMekong ? "Full Upper Mekong Expedition" : isDelta ? `${data.name} Private Delta Charter` : "Full Lower Mekong Itinerary"}
                     fill
                     sizes="(max-width: 768px) 100vw, 440px"
                     className="object-cover group-hover:scale-105 transition-transform duration-700"
                   />
                   <div className="absolute top-4 left-4 bg-gold text-navy text-[10px] tracking-widest uppercase px-3 py-1 font-bold shadow-sm">
                     {data.pricingLabels?.[2] || (isDelta ? "Private Charter" : "7-Night Classic Route")}
                   </div>
                </div>
                <div className="p-7 lg:p-8 flex flex-col flex-1 items-center text-center">
                   <h3 className="font-serif text-xl text-[#222] mb-2">{data.name} Expedition</h3>
                   <p className="text-[#777] text-sm font-light mb-5 min-h-[2.75rem] flex items-center justify-center">{data.pricing?.sevenNight?.route || (isUpperMekong ? "Huay Xai ↔ Vientiane" : "Ho Chi Minh City ↔ Siem Reap")}</p>
                   <div className="mt-auto w-full">
                     <p className="text-[#8B4A2A] text-sm font-bold tracking-widest uppercase mb-1">
                       {(data.pricing?.sevenNight?.from ?? 0) > 0
                         ? `From $${data.pricing.sevenNight.from.toLocaleString()}`
                         : isDelta || isUpperMekong
                           ? "Bespoke Charter Quote"
                           : "Launch Quote on Request"}
                     </p>
                     <p className="text-[#777] text-[11px] mb-6">
                       {(data.pricing?.sevenNight?.from ?? 0) > 0
                         ? data.slug === "riviera-alba" || data.slug === "mekong-mystique"
                           ? "per person (full package)"
                           : "per person (twin-share)"
                         : isDelta || isUpperMekong
                           ? "full-vessel exclusive dates"
                           : "upcoming 2027 departures"}
                     </p>
                     <Link
                       href={`/plan-your-journey?ship=${data.slug}&route=${encodeURIComponent(data.pricing?.sevenNight?.route || (isUpperMekong ? "Huay Xai ↔ Vientiane" : "Ho Chi Minh City ↔ Siem Reap"))}&nights=${isDelta ? 1 : data.slug === "mekong-dawn" ? 3 : 7}`}
                       className="w-full bg-navy text-white py-3 text-[10px] font-bold tracking-widest uppercase hover:bg-gold hover:text-navy transition-colors block text-center"
                     >
                        Book With Best Price Guarantee
                     </Link>
                   </div>
                </div>
             </article>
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

      {ssrBriefing}

      {/* ── CTA / EARLY BIRD ── */}
      <section className="py-24 bg-[#505a5f] text-center text-white">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-serif text-4xl lg:text-5xl mb-6">Plan Your Journey</h2>
          <p className="text-white/80 text-[15px] font-sans font-light mb-10 max-w-xl mx-auto">
            Contact our specialists to check availability and start planning your Mekong journey on the {data.name}. Enjoy special offers on select departure dates.
          </p>
          <Link
            href={`/plan-your-journey?ship=${data.slug}&nights=${defaultBookingNights}`}
            className="inline-block px-10 py-4 bg-white text-[#505a5f] text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-gray-100 transition-colors duration-300"
          >
            Enquire Now
          </Link>
        </div>
      </section>

      {/* ── NATIVE TOP-LAYER LIGHTBOX DIALOG ── */}
      <dialog
        ref={lightboxRef}
        aria-label={`${data.name} fullscreen photograph viewer`}
        onClose={() => {
          setLightboxOpen(false)
          openerRef.current?.focus()
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") stepLightbox(-1)
          else if (e.key === "ArrowRight") stepLightbox(1)
        }}
        onClick={(e) => {
          if (e.target === lightboxRef.current) setLightboxOpen(false)
        }}
        className="fixed inset-0 m-0 w-screen h-dvh max-w-none max-h-none bg-black/95 backdrop-blur-md px-14 py-6 sm:px-20 md:p-12 border-0 open:flex flex-col items-center justify-center text-white"
      >
        <button
          type="button"
          autoFocus
          onClick={() => setLightboxOpen(false)}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white/85 hover:text-navy p-2.5 rounded-full bg-white/15 hover:bg-gold transition-all duration-200 z-10"
          aria-label="Close fullscreen view"
        >
          <X size={24} />
        </button>

        {allLightboxImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => stepLightbox(-1)}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-gold hover:text-navy text-white flex items-center justify-center transition-colors z-10"
              aria-label="Previous fullscreen photograph"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              type="button"
              onClick={() => stepLightbox(1)}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-gold hover:text-navy text-white flex items-center justify-center transition-colors z-10"
              aria-label="Next fullscreen photograph"
            >
              <ChevronRight size={24} />
            </button>
          </>
        )}

        <div className="relative w-full max-w-5xl h-[65vh] md:h-[78vh] flex items-center justify-center pointer-events-none">
          {lightboxImg && (
            <Image
              src={lightboxImg}
              alt={getImageCaption(lightboxImg, Math.max(0, allLightboxImages.indexOf(lightboxImg)))}
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />
          )}
        </div>

        <div className="text-white/90 text-sm md:text-base mt-4 font-serif text-center px-4">
          {lightboxImg ? getImageCaption(lightboxImg, Math.max(0, allLightboxImages.indexOf(lightboxImg))) : ""}
          {allLightboxImages.length > 1 && lightboxImg && (
            <span className="block text-[11px] font-sans uppercase tracking-widest text-white/55 mt-1">
              {Math.max(1, allLightboxImages.indexOf(lightboxImg) + 1)} of {allLightboxImages.length}
            </span>
          )}
        </div>
      </dialog>

    </main>
  )
}
