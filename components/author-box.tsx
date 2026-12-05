import Image from "next/image"
import Link from "next/link"
import { CheckCircle2, Award, Calendar, Compass, ArrowRight } from "lucide-react"

export type SpecialistId = "emily" | "tom" | "mai" | "sokha"

interface SpecialistProfile {
  name: string
  role: string
  location: string
  years?: number
  img: string
  bio: string
  focus: string
}

const SPECIALISTS: Record<SpecialistId, SpecialistProfile> = {
  emily: {
    name: "Emily",
    role: "Indochina Specialist",
    location: "Vietnam",
    years: 10,
    img: "/images/staff_emily.avif",
    bio: "Emily has spent more than ten years planning private journeys across Vietnam, Cambodia and Laos for My Way Travel, the parent company of Mekong River Cruise. She matches each guest to the right ship, cabin, season and direction of travel on the Mekong.",
    focus: "Vietnam, Cambodia, Laos & the Mekong Delta"
  },
  tom: {
    name: "Pannha",
    role: "Cambodia Tour Leader",
    location: "Cambodia",
    years: 11,
    img: "/images/staff_pannha.avif",
    bio: "Pannha leads private journeys across Cambodia, home for life, from sunrise at Angkor Wat to the floating villages of the Tonlé Sap, and plans the Cambodian shore days on our Lower Mekong cruises.",
    focus: "Angkor, the Tonlé Sap & Cambodian shore days"
  },
  mai: {
    name: "John Hoang",
    role: "Director of Global Operations",
    location: "Vietnam & New York",
    years: 15,
    img: "/images/staff_john_hoang.avif",
    bio: "John Hoang, MBA (UEH), has more than 15 years in travel and hospitality. A former professional tour guide across Vietnam and Southeast Asia, John now runs My Way Travel's operations between New York and Vietnam.",
    focus: "Operations, cross-border logistics & guest support"
  },
  sokha: {
    name: "Mayasone Sitthai",
    role: "Tour Guide, Luang Prabang",
    location: "Luang Prabang, Laos",
    img: "/images/staff_mayasone.avif",
    bio: "Mayasone guides travellers through Laos: the Buddhist temples and morning alms round of Luang Prabang, quiet Mekong riverways and the sacred waterfalls in the hills around the city.",
    focus: "Luang Prabang, the Upper Mekong & Lao Buddhist life"
  }
}

/**
 * Compact top-of-article byline
 */
export function AuthorByline({ 
  specialistId = "emily",
  updatedDate = "October 2026",
  readingTime = "6 min read",
  authorName,
  authorRole,
  publishedDate,
  readTime,
}: { 
  specialistId?: SpecialistId
  updatedDate?: string
  readingTime?: string
  authorName?: string
  authorRole?: string
  publishedDate?: string
  readTime?: string
}) {
  const author = SPECIALISTS[specialistId]
  const displayName = authorName ?? author.name
  const displayRole = authorRole ?? (author.years ? `${author.role} (${author.years} yrs experience)` : author.role)
  const displayDate = publishedDate ?? updatedDate
  const displayRead = readTime ?? readingTime

  return (
    <div className="flex flex-wrap items-center gap-3 py-3 border-y border-[#e0d9ce]/60 text-xs text-[#555] my-6">
      <div className="relative w-9 h-9 rounded-full overflow-hidden border border-gold/40 shrink-0">
        <Image
          src={author.img}
          alt={displayName}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="font-semibold text-navy">
          By <Link href="/our-specialists" className="hover:text-gold transition-colors underline decoration-gold/40 underline-offset-2">{displayName}</Link>
        </span>
        <span className="text-[#999]">•</span>
        <span className="text-[#666]">{displayRole}</span>
        <span className="text-[#999]">•</span>
        <span className="inline-flex items-center gap-1 text-emerald-700 font-medium bg-emerald-50 px-2 py-0.5 rounded text-[11px]">
          <CheckCircle2 size={12} /> Fact-Checked ({displayDate})
        </span>
        <span className="text-[#999] hidden sm:inline">•</span>
        <span className="text-[#888] hidden sm:inline">{displayRead}</span>
      </div>
    </div>
  )
}

/**
 * Comprehensive author bio box at bottom of article
 */
export function AuthorCard({
  specialistId = "emily",
  reviewedDate = "October 2026",
  name,
  role,
  bio,
}: {
  specialistId?: SpecialistId
  reviewedDate?: string
  name?: string
  role?: string
  bio?: string
}) {
  const author = SPECIALISTS[specialistId]
  const displayName = name ?? author.name
  const displayRole = role ?? (author.years ? `${author.role} · ${author.years}+ Years Experience` : author.role)
  const displayBio = bio ?? author.bio

  return (
    <div className="my-12 p-6 sm:p-8 bg-[#FAF8F5] border border-[#E0D9CE] rounded-lg shadow-sm">
      <div className="flex flex-col sm:flex-row gap-6 items-start">
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-gold/60 shrink-0 shadow-sm mx-auto sm:mx-0">
          <Image
            src={author.img}
            alt={displayName}
            fill
            className="object-cover"
          />
        </div>
        <div className="flex-1 space-y-2 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#8B4A2A] bg-[#8B4A2A]/10 px-2.5 py-0.5 rounded-full">
              Editorial Author & River Specialist
            </span>
            <span className="text-[10px] text-[#777]">
              Based in {author.location}
            </span>
          </div>
          <h4 className="font-serif text-xl text-navy font-bold">
            {displayName}
          </h4>
          <p className="text-xs text-gold font-semibold uppercase tracking-wider">
            {displayRole}
          </p>
          <p className="text-sm text-[#555] leading-relaxed pt-1">
            {displayBio}
          </p>
          <div className="pt-3 border-t border-[#E0D9CE] flex flex-wrap items-center justify-between gap-3 text-xs text-[#777]">
            <span className="inline-flex items-center gap-1.5 text-emerald-800 font-medium">
              <CheckCircle2 size={14} className="text-emerald-600" />
              Reviewed for seasonal pricing, water levels & border rules ({reviewedDate})
            </span>
            <Link
              href="/our-specialists"
              className="font-bold text-navy hover:text-gold transition-colors inline-flex items-center gap-1 uppercase tracking-wider text-[11px]"
            >
              Meet Our Specialist Team <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
