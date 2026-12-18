import type { Metadata } from "next"
import { getTranslations, getFormatter } from "next-intl/server"
import { Clock, MapPin, ArrowUpRight } from "lucide-react"
import { Link } from "@/i18n/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ScrollReveal } from "@/components/scroll-reveal"
import {
  calendarDates,
  getUpcomingEventsByMonth,
  parseLocalDate,
} from "@/lib/schedule"

// This page statically filters SCHEDULE down to "today or later" — without
// forcing dynamic rendering, that filter runs once at build/deploy time and
// freezes "today" to that moment, so past events silently stop being
// filtered out until the next deploy. Must stay dynamic so it re-evaluates
// on every request.
export const dynamic = "force-dynamic"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "CalendarPage" })
  const title = `${t("heading")} | The Path of Initiation Prague`
  const description = t("intro")
  return {
    title,
    description,
    openGraph: { title, description, images: [{ url: "/images/art/starry-rhone-gogh.jpg", width: 1200, height: 630 }] },
  }
}

export default async function CalendarPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "CalendarPage" })
  const format = await getFormatter({ locale })
  const months = getUpcomingEventsByMonth()
  const total = months.reduce((count, month) => count + month.events.length, 0)

  return (
    <div className="home-cream isolate overflow-x-hidden">
      <Header />
      <main id="main-content" tabIndex={-1} className="relative min-h-screen bg-[url('/images/art/starry-rhone-gogh.jpg')] bg-cover bg-fixed bg-center pt-(--header-height)">
        <div className="relative z-10">
          {/* ── Hero ──────────────────────────────────────────────── */}
          <section className="on-image relative py-20 lg:py-28">
            <div className="mx-auto max-w-7xl px-6">
              <ScrollReveal>
                {/* espresso panel (as on the class pages): the Van Gogh painting is too busy for text straight on it */}
                <div className="home-box home-box-espresso mx-auto max-w-3xl rounded-lg border px-6 py-10 text-center md:px-12">
                  <p className="mb-4 font-serif text-sm uppercase tracking-[0.4em] text-primary">
                    {t("eyebrow")}
                  </p>
                  <h1 className="mb-6 font-serif text-4xl tracking-wide text-foreground md:text-5xl lg:text-6xl">
                    {t("heading")}
                  </h1>
                  <div className="mx-auto mb-6 flex items-center justify-center gap-4">
                    <span className="h-px w-10 bg-primary/50" />
                    <span className="font-serif text-sm uppercase tracking-[0.25em] text-primary/90">
                      {t("upcomingCount", { count: total })}
                    </span>
                    <span className="h-px w-10 bg-primary/50" />
                  </div>
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    {t("intro")}
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </section>

          {/* ── Months ────────────────────────────────────────────── */}
          <section className="relative pb-24 lg:pb-32">
            <div className="mx-auto max-w-3xl px-6">
              {months.length === 0 && (
                <ScrollReveal>
                  <p className="on-image rounded-lg bg-[#0c1226]/70 px-6 py-4 text-center text-lg text-muted-foreground backdrop-blur-md">
                    {t("empty")}
                  </p>
                </ScrollReveal>
              )}

              <div className="space-y-16">
                {months.map((group) => (
                  <ScrollReveal key={group.monthKey}>
                    <div>
                      {/* month header */}
                      <div className="on-image mb-8 flex items-baseline gap-4 rounded-lg border border-white/10 bg-[#142b66]/80 px-5 py-3 backdrop-blur-md">
                        <h2 className="font-serif text-2xl tracking-wide text-primary md:text-3xl">
                          {format.dateTime(parseLocalDate(group.sampleDate), { month: "long", year: "numeric", timeZone: "UTC" })}
                        </h2>
                        <div className="h-px flex-1 bg-gradient-to-r from-primary/40 to-transparent" />
                        <span className="font-serif text-xs uppercase tracking-[0.25em] text-muted-foreground">
                          {t("eventCount", { count: group.events.length })}
                        </span>
                      </div>

                      {/* the path spine + nodes */}
                      <ul className="relative space-y-5">
                        {/* vertical gold path running through the month */}
                        <span
                          aria-hidden
                          className="absolute left-[7px] top-3 bottom-3 w-px bg-gradient-to-b from-primary/50 via-primary/25 to-transparent"
                        />

                        {group.events.map((ev) => {
                          const { start: date, range } = calendarDates(ev, locale)
                          const day = format.dateTime(date, { day: "2-digit", timeZone: "UTC" })
                          const weekday = format.dateTime(date, { weekday: "short", timeZone: "UTC" })
                          const isActivation = ev.category === "Activation"
                          const isInitiation = ev.category === "Initiation"
                          const isCommunity = ev.category === "Community"
                          const isWorkshop = ev.category === "Workshop"
                          const categoryLabel = t(`categories.${ev.category}`)
                          return (
                            <li key={`${ev.slug}-${ev.date}`} className="relative pl-9">
                              {/* node on the path, in full colour per category: gold Activations, burgundy
                                  Initiations, green Workshops, blue Community (matches the legend below) */}
                              <span
                                aria-hidden
                                className={`absolute left-[3px] top-7 h-[11px] w-[11px] rotate-45 border border-primary transition-colors ${
                                  isActivation
                                    ? "bg-[#e3c36e]"
                                    : isInitiation
                                      ? "bg-[#7a1f33]"
                                      : isWorkshop
                                        ? "bg-emerald-500"
                                        : isCommunity
                                          ? "bg-blue-500"
                                          : "bg-background"
                                }`}
                              />

                              <Link
                                href={`/${ev.slug}`}
                                className="group flex items-stretch gap-3 rounded-lg border border-primary/15 bg-card/95 p-3 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-card hover:shadow-[0_8px_30px_-12px_rgba(212,175,55,0.35)] sm:gap-5 sm:p-5"
                              >
                                {/* illuminated date seal */}
                                <div className="relative flex w-16 flex-shrink-0 flex-col items-center justify-center rounded-md border border-primary/30 bg-background/50 py-2.5 transition-colors group-hover:border-primary/60">
                                  <span className="absolute -inset-1.5 -z-10 rounded-md bg-primary/10 opacity-0 blur-md transition-opacity group-hover:opacity-100" />
                                  <span className={`font-serif leading-none text-primary ${range ? "text-xl" : "text-3xl"}`}>
                                    {range ? `${day}–${format.dateTime(range.end, { day: "2-digit", timeZone: "UTC" })}` : day}
                                  </span>
                                  <span className={`mt-1.5 text-center text-[0.65rem] uppercase text-muted-foreground ${range ? "" : "tracking-[0.2em]"}`}>
                                    {range ? `${weekday}–${format.dateTime(range.end, { weekday: "short", timeZone: "UTC" })}` : weekday}
                                  </span>
                                </div>

                                {/* details */}
                                <div className="flex min-w-0 flex-1 flex-col justify-center gap-2">
                                  <p className="font-serif text-xs uppercase tracking-widest text-primary">
                                    {categoryLabel}
                                  </p>
                                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                    <h3 className="font-serif text-lg leading-tight tracking-wide text-foreground transition-colors group-hover:text-primary">
                                      {ev.title}
                                    </h3>
                                    {range ? (
                                      <span className="text-sm font-medium text-foreground">{range.label}</span>
                                    ) : ev.duration && (
                                      <span className="rounded-full border border-primary/25 px-2.5 py-0.5 text-xs uppercase tracking-wider text-primary">
                                        {ev.duration}
                                      </span>
                                    )}
                                  </div>
                                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                                    <span className="inline-flex items-center gap-1.5">
                                      <Clock className="h-3.5 w-3.5 text-primary/70" />
                                      {range ? t("bothDays", { hours: range.hours }) : ev.time}
                                    </span>
                                    <span className="inline-flex items-center gap-1.5">
                                      <MapPin className="h-3.5 w-3.5 text-primary/70" />
                                      {ev.location}
                                    </span>
                                  </div>
                                </div>

                                {/* affordance */}
                                <div className="hidden items-center pr-1 sm:flex">
                                  <ArrowUpRight className="h-4 w-4 text-primary/40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                                </div>
                              </Link>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              {/* legend + closing CTA */}
              <ScrollReveal>
                <div className="home-box home-box-espresso mt-16 rounded-lg border px-6 py-10 text-center">
                  <div className="mb-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    <span className="inline-flex items-center gap-2">
                      <span className="h-[10px] w-[10px] rotate-45 bg-primary" />
                      {t("categories.Activation")}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <span className="h-[10px] w-[10px] rotate-45 border border-primary bg-[#7a1f33]" />
                      {t("categories.Initiation")}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <span className="h-[10px] w-[10px] rotate-45 border border-primary bg-emerald-500" />
                      {t("categories.Workshop")}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <span className="h-[10px] w-[10px] rotate-45 border border-primary bg-blue-500" />
                      {t("categories.Community")}
                    </span>
                  </div>
                  <p className="mb-5 text-muted-foreground">
                    {t("notSure")}
                  </p>
                  <a
                    href="https://wa.me/420792908296?text=Hello%2C%20I%20would%20like%20to%20ask%20about%20the%20upcoming%20classes."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 rounded border border-primary bg-primary px-8 py-3 font-serif text-sm uppercase tracking-widest text-primary-foreground transition-all hover:bg-primary/90"
                  >
                    {t("askButton")}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </ScrollReveal>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
