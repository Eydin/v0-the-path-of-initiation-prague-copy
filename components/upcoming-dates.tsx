"use client"

import { useTranslations, useFormatter } from "next-intl"
import { CalendarDays, Clock, MapPin, ArrowRight } from "lucide-react"
import { Link } from "@/i18n/navigation"
import { getUpcomingDates, parseLocalDate, SCHEDULE, timeFor } from "@/lib/schedule"
import { ScrollReveal } from "./scroll-reveal"

// ── Inner card: the next two future dates for a class ─────────────────────
// Drops into a BookingBlock or any panel. No outer <section> padding.
export function UpcomingDates({
  slug,
  heading,
  compact = false,
}: {
  slug: string
  heading?: string
  compact?: boolean
}) {
  const t = useTranslations("UpcomingDates")
  const format = useFormatter()
  const dates = getUpcomingDates(slug, 2)
  const cls = SCHEDULE.find((c) => c.slug === slug)
  if (!cls || dates.length === 0) return null

  return (
    <div className={`rounded-lg border border-primary/30 bg-background/40 text-left backdrop-blur-sm ${compact ? "w-full max-w-sm p-4" : "p-6 md:p-8"}`}>
      <div className={`flex items-center gap-3 ${compact ? "mb-3" : "mb-5"}`}>
        <CalendarDays className="h-5 w-5 text-primary" />
        <p className={`font-serif text-sm uppercase text-primary ${compact ? "tracking-wider" : "tracking-[0.3em]"}`}>{heading ?? t("heading")}</p>
      </div>

      <ul className="space-y-3">
        {dates.map((date) => {
          const parsed = parseLocalDate(date)
          return (
            <li
              key={date}
              className={`flex flex-col gap-1.5 border-b border-primary/10 pb-3 last:border-0 last:pb-0 ${compact ? "" : "sm:flex-row sm:items-center sm:justify-between"}`}
            >
              <span className="font-serif text-lg tracking-wide text-foreground">
                {format.dateTime(parsed, { weekday: "short", timeZone: "UTC" })} ·{" "}
                {format.dateTime(parsed, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}
              </span>
              <span className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-primary" />
                  {timeFor(cls, date)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  {cls.location}
                </span>
              </span>
            </li>
          )
        })}
      </ul>

      <Link
        href="/calendar"
        className={`inline-flex items-center gap-2 text-sm tracking-wide text-primary transition-colors hover:text-gold-light ${compact ? "mt-3" : "mt-5"}`}
      >
        {t("seeFullCalendar")}
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  )
}

// ── Standalone section wrapper — for the bespoke (non-modality) pages ─────
export function UpcomingDatesSection({ slug }: { slug: string }) {
  if (getUpcomingDates(slug, 2).length === 0) return null
  return (
    <section className="relative py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <ScrollReveal>
          <div className="mx-auto max-w-4xl">
            <UpcomingDates slug={slug} />
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
