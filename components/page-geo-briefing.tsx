/**
 * Reusable SSR Page Briefing Section driven by RouteGeoConfig.
 * Avoids repeating identical GEO blocks across 20 country, itinerary, and trust pages.
 */

import {
  DirectAnswerBox,
  StructuredDataTable,
  SpecialistVerdictQuote,
  WikimediaFigure,
  AuthoritativeSourcesBox,
} from "@/components/geo-blocks"
import type { RouteGeoConfig } from "@/lib/country-itinerary-geo"

export function PageGeoBriefing({
  config,
  sectionId = "verified-briefing",
}: {
  config: RouteGeoConfig
  sectionId?: string
}) {
  return (
    <section
      aria-labelledby={`${sectionId}-heading`}
      className="bg-[#FAF8F4] py-16 md:py-20 px-6 border-t border-navy/10"
    >
      <div className="max-w-5xl mx-auto space-y-8">
        <DirectAnswerBox
          id={`${sectionId}-heading`}
          eyebrow={config.eyebrow}
          heading={config.heading}
          answer={config.shortAnswer}
          entityKeys={config.entityKeys}
          metrics={config.metrics}
        />

        <StructuredDataTable
          id={config.table.id}
          caption={config.table.caption}
          headers={config.table.headers}
          rows={config.table.rows}
          footnote={config.table.footnote}
        />

        <WikimediaFigure assetKey={config.wikiAsset} />

        <SpecialistVerdictQuote
          specialistId={config.specialistId}
          customQuote={config.customQuote}
        />

        <AuthoritativeSourcesBox
          sourceIds={[...config.sourceIds, "wikiMekong"]}
          entityKeys={[...config.entityKeys, "riverCruise", "mrc"]}
        />
      </div>
    </section>
  )
}
