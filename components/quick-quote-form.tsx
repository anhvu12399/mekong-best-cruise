"use client"

import { useState } from "react"
import { readLeadAttribution } from "@/lib/attribution"

/**
 * Short in-article quote form. Posts to /api/enquiry (same pipeline as /contact),
 * so leads land in the sales inbox with source path and attribution.
 */
export function QuickQuoteForm({
  sourcePath,
  topic,
  shipOptions = [],
}: {
  sourcePath: string
  topic: string
  shipOptions?: string[]
}) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [month, setMonth] = useState("")
  const [guests, setGuests] = useState("2")
  const [ship, setShip] = useState(shipOptions[0] ?? "")
  const [notes, setNotes] = useState("")
  const [company, setCompany] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [errorMsg, setErrorMsg] = useState("")

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim().length < 2 || !email.trim().includes("@")) {
      setErrorMsg("Please enter your name and a valid email address.")
      return
    }
    setErrorMsg("")
    setStatus("loading")
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          month,
          travelWindow: month,
          guests,
          travelers: guests,
          ship,
          notes: notes.trim(),
          company,
          inquiryType: `Quick Quote — ${topic}`,
          sourcePath,
          attribution: readLeadAttribution(),
        }),
      })
      if (!res.ok) throw new Error("Failed")
      setStatus("success")
    } catch {
      setStatus("error")
    }
  }

  if (status === "success") {
    return (
      <div className="bg-white border border-[#E5E0D8] rounded-xl p-8 text-center">
        <p className="text-2xl text-[#1A2B49] mb-2 font-serif">Request received</p>
        <p className="text-sm text-[#4A5568]">
          A specialist will email you live cabin availability and a written quote within 24 hours.
        </p>
      </div>
    )
  }

  const field =
    "w-full h-12 px-4 bg-white border border-[#ddd] rounded-md text-[#222] placeholder:text-[#999] focus:outline-none focus:border-[#C5A880] transition-colors"
  const label = "block text-[11px] font-bold uppercase tracking-wider text-[#1A2B49] mb-1.5"

  return (
    <form onSubmit={submit} noValidate className="text-left grid gap-4 sm:grid-cols-2">
      <input
        type="text"
        name="company"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <div>
        <label htmlFor="qq-name" className={label}>Name *</label>
        <input id="qq-name" className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" autoComplete="name" required />
      </div>
      <div>
        <label htmlFor="qq-email" className={label}>Email *</label>
        <input id="qq-email" type="email" className={field} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" autoComplete="email" required />
      </div>
      <div>
        <label htmlFor="qq-month" className={label}>Travel month</label>
        <input id="qq-month" type="month" className={field} value={month} onChange={(e) => setMonth(e.target.value)} />
      </div>
      <div>
        <label htmlFor="qq-guests" className={label}>Guests</label>
        <select id="qq-guests" className={field} value={guests} onChange={(e) => setGuests(e.target.value)}>
          {["1", "2", "3", "4", "5–8", "9+"].map((g) => <option key={g}>{g}</option>)}
        </select>
      </div>
      {shipOptions.length > 0 && (
        <div className="sm:col-span-2">
          <label htmlFor="qq-ship" className={label}>Ship or style</label>
          <select id="qq-ship" className={field} value={ship} onChange={(e) => setShip(e.target.value)}>
            {shipOptions.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      )}
      <div className="sm:col-span-2">
        <label htmlFor="qq-notes" className={label}>Anything we should know? (optional)</label>
        <textarea
          id="qq-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Budget, cabin type, mobility needs, dates you can move…"
          className="w-full px-4 py-3 bg-white border border-[#ddd] rounded-md text-[#222] placeholder:text-[#999] focus:outline-none focus:border-[#C5A880] resize-none"
        />
      </div>
      {errorMsg && <p className="sm:col-span-2 text-red-600 text-xs">{errorMsg}</p>}
      {status === "error" && (
        <p className="sm:col-span-2 text-red-600 text-xs">
          Could not send right now. Please email sales@mekongrivercruise.com directly.
        </p>
      )}
      <button
        type="submit"
        disabled={status === "loading"}
        className="sm:col-span-2 h-12 bg-[#8B4A2A] text-white rounded-md text-sm font-semibold tracking-wide hover:bg-[#723c21] transition disabled:opacity-60"
      >
        {status === "loading" ? "Sending…" : "Get my free quote"}
      </button>
      <p className="sm:col-span-2 text-[11px] text-[#718096] text-center">
        Only name and email are required. Free, no-obligation quote within 24 hours.
      </p>
    </form>
  )
}
