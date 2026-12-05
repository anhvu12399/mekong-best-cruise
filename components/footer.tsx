"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import Script from "next/script"
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react"

type TurnstileWidgetId = string

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string
      action: string
      size?: "normal" | "compact" | "flexible"
      theme?: "auto" | "light" | "dark"
      callback: (token: string) => void
      "expired-callback"?: () => void
      "error-callback"?: () => void
    },
  ) => TurnstileWidgetId
  reset: (widgetId: TurnstileWidgetId) => void
  remove?: (widgetId: TurnstileWidgetId) => void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

const rawTurnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || ""
const turnstileSiteKey =
  rawTurnstileSiteKey && !rawTurnstileSiteKey.startsWith("1x0000") ? rawTurnstileSiteKey : ""

const footerLinks = {
  journeys: [
    { label: "All Cruises", href: "/cruises" },
    { label: "Full Fleet Cost Comparison", href: "/mekong-cruise-cost-comparison" },
    { label: "Free Itinerary Check", href: "/review-my-itinerary" },
    { label: "Vietnam & Cambodia", href: "/itineraries/vietnam-cambodia" },
    { label: "Thailand & Laos", href: "/destinations/thailand" },
    { label: "Private Charters", href: "/itineraries/private-charter" },
  ],
  company: [
    { label: "About Us", href: "/about-us" },
    { label: "Fleet Compared & Ranked", href: "/travel-ideas/mekong-river-cruise-ships-compared-ranking" },
    { label: "Our Vessels", href: "/cruises" },
    { label: "Senior Travel Guide", href: "/travel-ideas/best-mekong-river-cruise-for-seniors" },
    { label: "Is Cruise Worth It?", href: "/travel-ideas/is-mekong-river-cruise-worth-it" },
    { label: "Guide Français (Avis)", href: "/travel-ideas/croisiere-mekong-comparatif-prix" },
    { label: "Kreuzfahrt Ratgeber (DE)", href: "/travel-ideas/mekong-flusskreuzfahrt-vergleich-preise" },
    { label: "Sustainability", href: "/sustainability" },
  ],
  support: [
    { label: "FAQs", href: "/faqs" },
    { label: "Booking Terms", href: "/booking-terms" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Contact Us", href: "/contact" },
    { label: "API Documentation", href: "/docs" },
    { label: "AI & API Access", href: "/ai-access" },
  ],
}

export function Footer() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [honeypot, setHoneypot] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [resendCooldown, setResendCooldown] = useState(false)
  const [turnstileToken, setTurnstileToken] = useState("")
  const turnstileContainerRef = useRef<HTMLDivElement>(null)
  const newsletterWidgetIdRef = useRef<TurnstileWidgetId | null>(null)

  const renderTurnstile = useCallback(() => {
    if (!turnstileSiteKey) return
    if (!turnstileContainerRef.current) return
    if (newsletterWidgetIdRef.current !== null) return
    if (typeof window === "undefined" || !window.turnstile?.render) return

    newsletterWidgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
      sitekey: turnstileSiteKey,
      action: "newsletter",
      size: "flexible",
      theme: "light",
      callback: (token: string) => setTurnstileToken(token),
      "expired-callback": () => setTurnstileToken(""),
      "error-callback": () => setTurnstileToken(""),
    })
  }, [])

  useEffect(() => {
    if (!turnstileSiteKey) return
    if (status === "success") {
      if (newsletterWidgetIdRef.current !== null && typeof window !== "undefined") {
        window.turnstile?.remove?.(newsletterWidgetIdRef.current)
        newsletterWidgetIdRef.current = null
        setTurnstileToken("")
      }
      return
    }
    renderTurnstile()
  }, [status, renderTurnstile])

  useEffect(() => {
    return () => {
      if (newsletterWidgetIdRef.current !== null && typeof window !== "undefined") {
        window.turnstile?.remove?.(newsletterWidgetIdRef.current)
        newsletterWidgetIdRef.current = null
      }
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || status === "loading") return
    if (turnstileSiteKey && !turnstileToken) return

    // Silently drop honeypot submissions (bots)
    if (honeypot.trim()) {
      setStatus("success")
      return
    }

    setStatus("loading")
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          honeypot: honeypot.trim(),
          turnstileToken,
        }),
      })

      if (res.ok) {
        setStatus("success")
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    } finally {
      if (turnstileSiteKey && newsletterWidgetIdRef.current !== null && typeof window !== "undefined") {
        window.turnstile?.reset(newsletterWidgetIdRef.current)
        setTurnstileToken("")
      }
    }
  }

  const handleResend = async () => {
    if (resendCooldown) return
    if (turnstileSiteKey) {
      setStatus("idle")
      return
    }
    setResendCooldown(true)
    try {
      await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim() }),
      })
    } catch {}
    // Block resend for 30 seconds
    setTimeout(() => setResendCooldown(false), 30000)
  }



  const firstName = name ? name.trim().split(" ")[0] : ""

  return (
    <footer id="contact" className="bg-navy">
      {/* Newsletter Section — Cream background */}
      <div className="bg-[#faf8f5] border-b border-navy/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-20 lg:py-24">
          <div className="max-w-xl mx-auto text-center">
            <span className="inline-block text-gold text-sm tracking-[0.3em] uppercase mb-6">
              Stay Inspired
            </span>
            <h2 className="font-serif text-2xl md:text-3xl text-navy mb-6">
              Join Our Exclusive Mailing List
            </h2>
            <p className="text-navy/55 mb-10">
              Be the first to receive new itineraries, exclusive offers, and
              inspiring stories from the Mekong.
            </p>

            {status === "success" ? (
              /* ── Thank You Card ── */
              <div className="bg-white border border-navy/10 shadow-sm p-10 flex flex-col items-center gap-4">
                {/* Animated checkmark */}
                <div className="relative w-16 h-16 mb-2">
                  <div className="absolute inset-0 bg-gold/10 rounded-full animate-ping" />
                  <div className="relative w-16 h-16 bg-navy rounded-full flex items-center justify-center">
                    <svg className="w-7 h-7 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="font-serif text-xl text-navy">
                    {firstName ? `Welcome aboard, ${firstName}!` : "You're on the list!"}
                  </p>
                  <p className="text-navy/55 text-sm leading-relaxed">
                    A confirmation email has been sent to{" "}
                    <span className="font-semibold text-navy">{email}</span>.
                    <br />Please check your inbox (and spam folder, just in case).
                  </p>
                </div>

                {/* Thin gold divider */}
                <div className="w-16 h-px bg-gold/40 my-1" />

                <div className="flex flex-col sm:flex-row items-center gap-3 text-sm">
                  <button
                    onClick={handleResend}
                    disabled={resendCooldown}
                    className="text-navy/50 hover:text-navy underline underline-offset-2 transition-colors disabled:cursor-not-allowed disabled:no-underline disabled:text-navy/30"
                  >
                    {resendCooldown ? "Email sent ✓" : "Resend confirmation email"}
                  </button>
                  <span className="hidden sm:inline text-navy/20">·</span>
                  <button
                    onClick={() => { setStatus("idle"); setName(""); setEmail("") }}
                    className="text-navy/50 hover:text-navy underline underline-offset-2 transition-colors"
                  >
                    Subscribe another address
                  </button>
                </div>
              </div>
            ) : (
              /* ── Subscription Form ── */
              <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-md mx-auto">
                {/* Honeypot field (hidden from screen readers and visual layouts) */}
                <div style={{ display: "none" }} aria-hidden="true">
                  <input
                    type="text"
                    name="website_url"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {/* Cloudflare Turnstile Challenge (explicit lifecycle, rendered only when live key is configured) */}
                {turnstileSiteKey && (
                  <>
                    <Script
                      id="cf-turnstile-api"
                      src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
                      strategy="afterInteractive"
                      onReady={renderTurnstile}
                    />
                    <div ref={turnstileContainerRef} className="min-h-[65px] flex justify-center" />
                  </>
                )}

                {/* Row 1: Name */}
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  disabled={status === "loading"}
                  className="w-full h-14 px-4 bg-white border border-navy/20 text-navy placeholder:text-navy/40 focus:outline-none focus:border-gold transition-colors duration-200 disabled:opacity-60"
                />
                {/* Row 2: Email + Button */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    required
                    disabled={status === "loading"}
                    className="w-full sm:w-auto sm:flex-1 h-14 min-h-14 shrink-0 px-4 bg-white border border-navy/20 text-navy placeholder:text-navy/40 focus:outline-none focus:border-gold transition-colors duration-200 disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading" || !email || (Boolean(turnstileSiteKey) && !turnstileToken)}
                    className="h-14 px-8 bg-navy text-cream font-medium hover:bg-navy/80 transition-colors duration-200 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    {status === "loading" ? (
                      <>
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                        </svg>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Subscribe</span>
                        <ArrowRight size={18} />
                      </>
                    )}
                  </button>
                </div>
                {status === "error" && (
                  <p className="text-red-500 text-sm text-center">
                    Something went wrong. Please try again.
                  </p>
                )}
                <p className="text-navy/35 text-xs mt-1">
                  We respect your privacy. Unsubscribe at any time.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 lg:gap-14">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <Link href="/" className="inline-block mb-8">
              <Image 
                src="/logo.png" 
                alt="Mekong River Cruise Logo" 
                width={300} 
                height={140} 
                className="h-24 w-auto object-contain" 
              />
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-sm">
              Curating extraordinary river journeys through Southeast Asia&apos;s 
              most captivating landscapes with Mekong-based specialists and a VNAT-licensed team (since 2017).
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-gold text-sm font-medium hover:text-gold/80 transition-colors mb-8"
              title="Mekong River Cruise — Luxury River Journeys"
            >
              Explore Mekong River Cruises →
            </Link>

            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-white/60 text-sm">
                <MapPin size={16} className="text-gold shrink-0" />
                <span>139 Nguyen Cu Trinh St, District 1, Ho Chi Minh City</span>
              </div>
              <div className="flex items-center gap-3 text-white/60 text-sm">
                <Phone size={16} className="text-gold shrink-0" />
                <span>+1 315 998 1998</span>
              </div>
              <div className="flex items-center gap-3 text-white/60 text-sm">
                <Mail size={16} className="text-gold shrink-0" />
                <span>sales@mekongrivercruise.com</span>
              </div>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <p className="text-white font-medium mb-6 text-sm tracking-wider uppercase">
              Journeys
            </p>
            <ul className="space-y-4">
              {footerLinks.journeys.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/60 text-sm hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-white font-medium mb-6 text-sm tracking-wider uppercase">
              Company
            </p>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/60 text-sm hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-white font-medium mb-6 text-sm tracking-wider uppercase">
              Support
            </p>
            <ul className="space-y-4">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/60 text-sm hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl pl-6 pr-6 lg:pl-8 lg:pr-24 pt-8 pb-24 md:py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-white/50">
            <div className="space-y-1.5 max-w-3xl">
              <p className="font-medium text-white/80">
                &copy; {new Date().getFullYear()} Mekong River Cruise Co., Ltd. A subsidiary of{' '}
                <a
                  href="https://www.mywaytravel.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors underline decoration-white/30 underline-offset-2"
                >
                  My Way Travel
                </a>{' '}
                (My Way Luxury Travel LLC, New York DOS ID: 7926729).
              </p>
              <p className="text-[11px] text-white/45 leading-relaxed">
                Authorized Luxury River Cruise Agency &amp; Inbound Specialist · Tours operated under Vietnam International Tour Operator License No. <strong className="text-white/60 font-semibold">79-0743/2017/CDLQGVN-GP LHQT</strong> (issued by VNAT) · Registered Office: 139 Nguyen Cu Trinh St, District 1, Ho Chi Minh City, Vietnam.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 shrink-0 text-white/60">
              <Link href="/terms-conditions" className="hover:text-gold transition-colors">Terms &amp; Conditions</Link>
              <Link href="/privacy-policy" className="hover:text-gold transition-colors">Privacy Policy</Link>
              <Link href="/booking-terms" className="hover:text-gold transition-colors">Booking &amp; Refunds</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
