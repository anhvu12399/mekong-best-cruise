/**
 * Shared SSR E-E-A-T, Wikimedia & Authority Citations Footer for Editorial Articles
 * plus JSON-LD Wikidata/Wikipedia entity enrichment utilities.
 */

import {
  buildEntityList,
  VERIFIED_AUTHORITY_SOURCES,
} from "@/lib/entity-grounding"
import {
  AuthoritativeSourcesBox,
  SpecialistVerdictQuote,
  WikimediaFigure,
} from "@/components/geo-blocks"

export function enrichWithWikidata<T extends Record<string, unknown>>(
  base: T,
  entityKeys: string[],
  mentionKeys: string[] = ["mekong", "tonleSap", "mekongDelta", "angkorWat", "mrc"],
  faqs?: { q: string; a: string }[],
  canonicalUrl?: string
) {
  const about = buildEntityList(entityKeys)
  const mentions = buildEntityList(mentionKeys)
  const citation = [
    VERIFIED_AUTHORITY_SOURCES.mrc.href,
    VERIFIED_AUTHORITY_SOURCES.unescoAngkor.href,
    VERIFIED_AUTHORITY_SOURCES.vnat.href,
    VERIFIED_AUTHORITY_SOURCES.wikiMekong.href,
  ]

  const baseObj = base as unknown as { "@graph"?: Record<string, unknown>[] }
  if (Array.isArray(baseObj["@graph"])) {
    const graph = [...baseObj["@graph"]]
    if (graph[0]) {
      graph[0] = { ...graph[0], about, mentions, citation }
    }
    if (faqs && faqs.length > 0 && !graph.some((g) => g["@type"] === "FAQPage")) {
      graph.push({
        "@type": "FAQPage",
        ...(canonicalUrl ? { "@id": `${canonicalUrl}/#faq` } : {}),
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      })
    }
    return { ...base, "@graph": graph }
  }

  const enrichedMain: Record<string, unknown> = {
    ...base,
    about,
    mentions,
    citation,
  }
  delete enrichedMain["@context"]

  if (faqs && faqs.length > 0) {
    return {
      "@context": "https://schema.org",
      "@graph": [
        enrichedMain,
        {
          "@type": "FAQPage",
          ...(canonicalUrl ? { "@id": `${canonicalUrl}/#faq` } : {}),
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
      ],
    }
  }

  return {
    "@context": "https://schema.org",
    ...enrichedMain,
  }
}

export function ArticleEditorialAppendix({
  wikiAsset = "mekong-delta",
  specialistId = "emily",
  customQuote,
  includeQuote = true,
  sourceIds = ["mrc", "unescoAngkor", "vnat", "nsoVietnam", "wikiMekong"],
  entityKeys = ["mekong", "mekongDelta", "tonleSap", "angkorWat", "riverCruise"],
  faqs,
}: {
  wikiAsset?: string
  specialistId?: "emily" | "tom" | "mai" | "sokha"
  customQuote?: string
  includeQuote?: boolean
  sourceIds?: string[]
  entityKeys?: string[]
  faqs?: { q: string; a: string }[]
}) {
  return (
    <section
      aria-label="Field imagery, specialist notes and verified references"
      className="my-12 space-y-8"
    >
      <WikimediaFigure assetKey={wikiAsset} />

      {includeQuote && (
        <SpecialistVerdictQuote
          specialistId={specialistId}
          customQuote={customQuote}
        />
      )}

      {faqs && faqs.length > 0 && (
        <div className="bg-white border border-navy/15 p-6 md:p-8 rounded-sm shadow-sm space-y-4">
          <h2 className="font-serif text-xl md:text-2xl text-navy">
            Quick Verification Q&amp;A
          </h2>
          <div className="divide-y divide-navy/10">
            {faqs.map((f) => (
              <div key={f.q} className="py-3.5 first:pt-0 last:pb-0">
                <h3 className="font-semibold text-navy text-base mb-1">{f.q}</h3>
                <p className="text-sm text-[#4a5568] leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <AuthoritativeSourcesBox
        sourceIds={sourceIds}
        entityKeys={entityKeys}
      />
    </section>
  )
}
