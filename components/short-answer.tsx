/**
 * Answer-first "Short answer" band, rendered directly under each page hero.
 *
 * Server component (no "use client") so the answer is in the raw HTML that
 * Googlebot, GPTBot, PerplexityBot and ClaudeBot read. The text is condensed
 * from the page's own verified DirectAnswerBox copy, so the two never disagree;
 * the full figures, table and sources stay in the briefing further down.
 */

/** Keep whole sentences until the word budget is reached (always keeps the first). */
export function condenseAnswer(text: string, maxWords = 60): string {
  const clean = text.replace(/\s+/g, " ").trim()
  // Split on sentence ends, but not inside numbers like "US$1,690.00" or "4.9"
  const sentences = clean.match(/[^.!?]+(?:[.!?](?!\d)|$)+/g) ?? [clean]
  const out: string[] = []
  let words = 0
  for (const raw of sentences) {
    const s = raw.trim()
    if (!s) continue
    const w = s.split(" ").length
    if (out.length > 0 && words + w > maxWords) break
    out.push(s)
    words += w
  }
  return out.join(" ")
}

export function ShortAnswer({
  question,
  answer,
  maxWords = 90,
  briefingHref,
  id = "short-answer",
  updated = "December 2026",
  tone = "ivory",
}: {
  question: string
  answer: string
  maxWords?: number
  /** In-page anchor of the full verified briefing, e.g. "#verified-briefing-heading" */
  briefingHref?: string
  id?: string
  updated?: string
  tone?: "ivory" | "ink"
}) {
  const text = condenseAnswer(answer, maxWords)
  const dark = tone === "ink"

  return (
    <section
      id={id}
      aria-labelledby={`${id}-q`}
      className={`short-answer relative border-b ${
        dark ? "bg-ink text-ivory border-gold/15" : "bg-ivory text-ink border-ink/10"
      }`}
    >
      <div className="mx-auto max-w-5xl px-6 lg:px-12 py-10 md:py-12 grid md:grid-cols-[180px_1fr] gap-4 md:gap-10">
        <p
          className={`text-[10px] md:text-[11px] tracking-[0.3em] uppercase font-semibold flex items-center gap-3 md:block ${
            dark ? "text-gold" : "text-lacquer"
          }`}
        >
          <span className={`h-px w-8 md:block md:mb-4 ${dark ? "bg-gold/60" : "bg-lacquer/60"}`} />
          Short answer
        </p>
        <div>
          <h2 id={`${id}-q`} className="font-serif text-xl md:text-2xl leading-snug">
            {question}
          </h2>
          <p className={`mt-3 text-base md:text-lg leading-relaxed ${dark ? "text-ivory/80" : "text-ink/75"}`}>
            {text}
          </p>
          <p className={`mt-4 text-[11px] tracking-wide ${dark ? "text-ivory/50" : "text-ink/50"}`}>
            Summary of the sourced briefing on this page · Updated {updated}
            {briefingHref && (
              <>
                {" · "}
                <a
                  href={briefingHref}
                  className={`underline underline-offset-2 ${dark ? "hover:text-gold" : "hover:text-lacquer"}`}
                >
                  Full figures &amp; sources ↓
                </a>
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  )
}
