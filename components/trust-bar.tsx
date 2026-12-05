import { Star, ShieldCheck, Anchor, Landmark } from "lucide-react"

const TRIPADVISOR_URL =
  "https://www.tripadvisor.com/Attraction_Review-g293925-d12051706-Reviews-Mekong_River_Cruise-Ho_Chi_Minh_City.html"

/**
 * Every claim here is checkable: the Tripadvisor score links to the listing,
 * the licence number matches the TravelAgency JSON-LD in app/layout.tsx, and
 * the fleet count is computed from lib/mekong-catalog.ts.
 */
export function TrustBar({ totalShips }: { totalShips: number }) {
  const items = [
    {
      icon: Star,
      label: "4.9 / 5 on Tripadvisor",
      sub: "Verified guest reviews",
      href: TRIPADVISOR_URL,
    },
    {
      icon: Landmark,
      label: "Licensed tour operator",
      sub: "VNAT 79-0743/2017",
      href: "/about-us",
    },
    {
      icon: Anchor,
      label: `${totalShips} Mekong ships audited`,
      sub: "Cabins, decks & tariffs checked",
      href: "/cruises",
    },
    {
      icon: ShieldCheck,
      label: "Best price guarantee",
      sub: "No booking fees",
      href: "/booking-terms",
    },
  ]

  return (
    <section aria-label="Credentials" className="relative bg-ink border-y border-gold/15">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <ul className="mx-auto max-w-7xl px-6 lg:px-12 grid grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, label, sub, href }, i) => {
          const external = href.startsWith("http")
          return (
            <li
              key={label}
              className={`border-gold/10 ${i % 2 === 1 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${
                i === 2 ? "lg:border-l" : ""
              }`}
            >
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex flex-col sm:flex-row items-center text-center sm:text-left gap-3 sm:gap-4 py-5 sm:py-6 px-2 sm:px-6 lg:justify-center hover:bg-ivory/[0.03] transition-colors duration-500"
              >
                <span className="shrink-0 w-8 h-8 sm:w-10 sm:h-10 rotate-45 border border-gold/35 flex items-center justify-center group-hover:bg-gold/15 transition-colors duration-500">
                  <Icon size={16} strokeWidth={1.5} className="-rotate-45 text-gold" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-ivory text-[12px] sm:text-[13px] font-medium leading-tight">{label}</span>
                  <span className="block text-ivory/50 text-[9px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.25em] uppercase mt-1">{sub}</span>
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
