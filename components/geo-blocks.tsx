/**
 * Server-Rendered (SSR) GEO & E-E-A-T UI Components
 *
 * Zero `"use client"` directives so Googlebot, PerplexityBot, GPTBot, and ClaudeBot
 * receive complete Answer-First claims, responsive accessible tables, specialist
 * citations, Wikidata links, and Wikimedia image attributions directly inside raw HTML.
 */

import Image from "next/image"
import Link from "next/link"
import { CheckCircle2, ExternalLink, Globe2, ShieldCheck, Quote } from "lucide-react"
import {
  WIKI_ENTITIES,
  VERIFIED_AUTHORITY_SOURCES,
  WIKIMEDIA_IMAGES,
  SPECIALIST_QUOTES,
  type AuthoritySource,
  type SpecialistQuoteData,
} from "@/lib/entity-grounding"

export function DirectAnswerBox({
  id = "direct-answer",
  eyebrow = "Direct Answer · Verified Field Summary",
  heading,
  answer,
  metrics,
  entityKeys = [],
  variant = "cream",
}: {
  id?: string
  eyebrow?: string
  heading: string
  answer: string
  metrics?: { value: string; label: string; sub?: string }[]
  entityKeys?: string[]
  variant?: "cream" | "white"
}) {
  const entities = entityKeys.map((k) => WIKI_ENTITIES[k]).filter(Boolean)

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`border border-[#d8cfbf] rounded-sm p-6 md:p-8 shadow-sm ${
        variant === "cream" ? "bg-[#FAF8F4]" : "bg-white"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8B4A2A]">
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
          {eyebrow}
        </span>
        {entities.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5" aria-label="Linked Wikidata entities">
            {entities.map((e) => (
              <a
                key={e.qid}
                href={e.wikidata}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded bg-navy/5 text-navy/80 hover:bg-navy hover:text-white transition-colors"
              >
                <Globe2 className="w-3 h-3 text-[#8B4A2A]" aria-hidden="true" />
                {e.name} ({e.qid})
              </a>
            ))}
          </div>
        )}
      </div>

      <h2 id={`${id}-heading`} className="font-serif text-xl md:text-2xl text-navy mb-3 leading-snug">
        {heading}
      </h2>

      <p className="text-sm md:text-base text-[#2b3440] leading-relaxed font-normal">
        {answer}
      </p>

      {metrics && metrics.length > 0 && (
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 pt-5 border-t border-[#e4ddd0]">
          {metrics.map((m) => (
            <div key={m.label} className="bg-white border border-[#e6dfd3] px-3.5 py-3">
              <dt className="text-[10px] font-bold uppercase tracking-wider text-navy/60">
                {m.label}
              </dt>
              <dd className="font-serif text-xl md:text-2xl text-navy font-semibold mt-0.5">
                {m.value}
              </dd>
              {m.sub && <p className="text-[11px] text-navy/65 mt-0.5 leading-snug">{m.sub}</p>}
            </div>
          ))}
        </dl>
      )}
    </section>
  )
}

export function StructuredDataTable({
  id,
  caption,
  headers,
  rows,
  firstColumnHeader = true,
  footnote,
}: {
  id: string
  caption: string
  headers: string[]
  rows: string[][]
  firstColumnHeader?: boolean
  footnote?: string
}) {
  return (
    <div className="bg-white border border-navy/15 shadow-sm rounded-sm overflow-hidden">
      <div
        tabIndex={0}
        role="region"
        aria-labelledby={id}
        className="overflow-x-auto focus:outline-none focus:ring-2 focus:ring-[#8B4A2A]"
      >
        <table className="w-full text-left border-collapse text-sm">
          <caption id={id} className="px-5 py-3.5 text-left bg-[#f7f4ee] border-b border-navy/10 font-serif text-base md:text-lg text-navy font-medium">
            {caption}
          </caption>
          <thead className="bg-navy text-white">
            <tr>
              {headers.map((h) => (
                <th key={h} scope="col" className="px-4 py-3 text-xs font-bold uppercase tracking-wider whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-navy/10">
            {rows.map((row, rIdx) => (
              <tr key={`${row[0]}-${rIdx}`} className="hover:bg-[#FAF8F4] transition-colors">
                {row.map((cell, cIdx) =>
                  cIdx === 0 && firstColumnHeader ? (
                    <th key={cIdx} scope="row" className="px-4 py-3 font-semibold text-navy align-top">
                      {cell}
                    </th>
                  ) : (
                    <td key={cIdx} className="px-4 py-3 text-[#374151] leading-relaxed align-top">
                      {cell}
                    </td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {footnote && (
        <p className="px-4 py-2.5 bg-[#FAF8F4] border-t border-navy/10 text-xs text-navy/65">
          {footnote}
        </p>
      )}
    </div>
  )
}

export function SpecialistVerdictQuote({
  specialistId = "emily",
  customQuote,
  customWorkTitle,
  compact = false,
}: {
  specialistId?: "emily" | "tom" | "mai" | "sokha"
  customQuote?: string
  customWorkTitle?: string
  compact?: boolean
}) {
  const s: SpecialistQuoteData = SPECIALIST_QUOTES[specialistId]
  const quoteText = customQuote ?? s.quote
  const work = customWorkTitle ?? s.workTitle

  return (
    <figure className={`bg-[#FAF8F4] border-l-4 border-[#8B4A2A] border-y border-r border-[#e4ddd0] ${compact ? "p-5" : "p-6 md:p-8"}`}>
      <div className="flex items-start gap-3">
        <Quote className="w-5 h-5 text-[#8B4A2A] shrink-0 mt-1" aria-hidden="true" />
        <blockquote cite="https://www.mekongrivercruise.com/our-specialists" className="text-navy font-serif text-base md:text-lg leading-relaxed italic">
          “{quoteText}”
        </blockquote>
      </div>
      <figcaption className="mt-4 pt-4 border-t border-[#e6dfd3] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border border-gold/60 shrink-0">
            <Image src={s.img} alt={s.name} fill className="object-cover" sizes="40px" />
          </div>
          <div>
            <Link
              href="/our-specialists"
              className="text-sm font-bold text-navy hover:text-[#8B4A2A] underline decoration-gold/60 underline-offset-2"
            >
              {s.name}
            </Link>
            <p className="text-xs text-navy/70">
              {s.role}{s.years ? ` (${s.years} yrs experience)` : ""} · {s.location}
            </p>
          </div>
        </div>
        <cite className="not-italic text-[11px] uppercase tracking-wider font-semibold text-[#8B4A2A]">
          {work}
        </cite>
      </figcaption>
    </figure>
  )
}

export function WikimediaFigure({
  assetKey,
  aspectClass = "aspect-[16/9]",
  priority = false,
  customCaption,
}: {
  assetKey: keyof typeof WIKIMEDIA_IMAGES | string
  aspectClass?: string
  priority?: boolean
  customCaption?: string
}) {
  const img = WIKIMEDIA_IMAGES[assetKey] ?? WIKIMEDIA_IMAGES["mekong-river"]
  const entity = WIKI_ENTITIES[img.entityKey]

  return (
    <figure className="bg-white border border-navy/10 overflow-hidden shadow-sm">
      <div className={`relative w-full ${aspectClass} bg-navy/5`}>
        <Image
          src={img.src}
          alt={img.alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 80vw"
          className="object-cover"
        />
      </div>
      <figcaption className="px-4 py-3 bg-[#FAF8F4] border-t border-navy/10 text-xs text-navy/75 flex flex-wrap items-center justify-between gap-2">
        <span className="leading-snug min-w-0">{customCaption ?? img.caption}</span>
        <span className="text-[11px] text-navy/60 leading-relaxed min-w-0 break-words">
          Photo: {img.author} ·{" "}
          <a
            href={img.commonsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-[#8B4A2A] hover:text-navy"
          >
            Wikimedia Commons ({img.license})
          </a>
          {entity && (
            <>
              {" · "}
              <a
                href={entity.wikipedia}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-navy/75 hover:text-[#8B4A2A]"
              >
                Wikipedia ({entity.qid})
              </a>
            </>
          )}
        </span>
      </figcaption>
    </figure>
  )
}

export function AuthoritativeSourcesBox({
  sourceIds = ["mrc", "unescoAngkor", "vnat", "wikiMekong"],
  extraSources = [],
  entityKeys = ["mekong", "riverCruise"],
  title = "Verified Sources, River Authorities & Knowledge Graph Entities",
}: {
  sourceIds?: string[]
  extraSources?: AuthoritySource[]
  entityKeys?: string[]
  title?: string
}) {
  // De-duplicate by id (pages sometimes pass the same source in sourceIds and extraSources)
  const sources = [
    ...sourceIds.map((id) => VERIFIED_AUTHORITY_SOURCES[id]).filter(Boolean),
    ...extraSources,
  ].filter((src, i, all) => all.findIndex((o) => o.id === src.id) === i)
  const entities = [...new Set(entityKeys)].map((k) => WIKI_ENTITIES[k]).filter(Boolean)

  return (
    <aside
      aria-label="Verified references and citations"
      className="bg-white border border-[#dfd8cc] p-6 md:p-8 rounded-sm shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#ece6db] mb-5">
        <h2 className="font-serif text-lg md:text-xl text-navy flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
          {title}
        </h2>
        <span className="text-[11px] uppercase tracking-wider font-semibold text-navy/65">
          VNAT License 79-0743/2017 · NY DOS #7926729
        </span>
      </div>

      <ul className="space-y-3 text-sm text-[#374151]">
        {sources.map((s) => (
          <li key={s.id} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-dashed border-navy/10 pb-2.5 last:border-b-0 last:pb-0">
            <div className="min-w-0">
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#8B4A2A] hover:text-navy underline underline-offset-2 inline-flex items-baseline gap-1 break-words"
              >
                <span>{s.label}</span>
                <ExternalLink className="w-3 h-3 shrink-0 self-center" aria-hidden="true" />
              </a>
              {s.note && <p className="text-xs text-navy/65 mt-0.5 break-words">{s.note}</p>}
            </div>
            <span className="text-[11px] font-medium text-navy/55 sm:whitespace-nowrap shrink-0">
              {s.publisher}
            </span>
          </li>
        ))}
      </ul>

      {entities.length > 0 && (
        <div className="mt-5 pt-4 border-t border-[#ece6db]">
          <p className="text-[11px] font-bold uppercase tracking-wider text-navy/60 mb-2">
            Canonical Wikipedia &amp; Wikidata Entity References
          </p>
          <div className="flex flex-wrap gap-2">
            {entities.map((e) => (
              <span
                key={e.qid}
                className="inline-flex items-center gap-1.5 text-xs bg-[#FAF8F4] border border-[#e3dccf] px-2.5 py-1 rounded-sm"
              >
                <a
                  href={e.wikipedia}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-navy hover:text-[#8B4A2A] underline underline-offset-2"
                >
                  {e.name}
                </a>
                <a
                  href={e.wikidata}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-[#8B4A2A] font-mono hover:underline"
                >
                  [{e.qid}]
                </a>
              </span>
            ))}
          </div>
        </div>
      )}
    </aside>
  )
}
