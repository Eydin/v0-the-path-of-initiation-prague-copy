"use client"

import { ArrowUpRight, Globe, MapPin } from "lucide-react"
import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import { ScrollReveal } from "./scroll-reveal"
import { waLink } from "./modality"
import { BookLink } from "./book-link"
import { SessionOfferPrice } from "./session-offer"
import type { SessionOffer } from "@/lib/session-pricing"

export type Healing = {
  name: string
  description: string
  /** Optional small tag, e.g. "Foundation", "Advanced" */
  tag?: string
  /** When any of these are set, the card shows a price and/or booking and
   *  details buttons instead of the default single "inquire" link. */
  price?: string | SessionOffer
  /** Cal.com event type slug — renders a button that opens its booking popup. */
  bookSlug?: string
  /** Sessions with separate Cal.com events per format (in person / remote): one Book button each, instead of `bookSlug`. */
  bookOptions?: { slug: string; labelKey: "bookInPerson" | "bookRemote" }[]
  detailsHref?: string
  /** Sessions run elsewhere (e.g. MMS UK): shows a "prices & sign-up" note and a link out to this URL. */
  externalHref?: string
  /** Where it takes place: shown as a small label on the card. Leave out when not known. */
  format?: "inPerson" | "both" | "remote" | "online"
}

// Small "where" label: in person in Prague, in person or remote, distance only, or in person or online.
function FormatBadge({ format }: { format?: Healing["format"] }) {
  const t = useTranslations("HealingGrid")
  if (!format) return null
  const Icon = format === "inPerson" ? MapPin : Globe
  const key = { inPerson: "formatInPerson", both: "formatBoth", remote: "formatRemote", online: "formatOnline" }[format]
  return (
    <span className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full border border-primary/25 px-2.5 py-0.5 text-xs text-foreground/80">
      <Icon className="h-3 w-3 text-primary" />
      {t(key)}
    </span>
  )
}

// ── A single healing card — either a priced/linked card (price and/or
// booking and details buttons), or the default card with a single "inquire"
// link ──────────────────────────────────────────────────────────────────
function HealingCard({ healing }: { healing: Healing }) {
  const t = useTranslations("HealingGrid")
  const tModality = useTranslations("Modality")
  const bookings = healing.bookOptions
    ? healing.bookOptions.map((o) => ({ slug: o.slug, label: tModality(o.labelKey) }))
    : healing.bookSlug
      ? [{ slug: healing.bookSlug, label: t("bookNow") }]
      : []

  if (healing.price || bookings.length || healing.detailsHref || healing.externalHref) {
    // The whole card is clickable: its main link (See Details, else the MMS UK link, else
    // the booking link) stretches over the card (after:inset-0); the other buttons sit above it (z-10).
    const main = healing.detailsHref ? "details" : healing.externalHref ? "external" : bookings.length ? "book" : null
    const stretch = "after:absolute after:inset-0 after:rounded-lg after:content-['']"
    const raised = "relative z-10"
    return (
      <div
        className={`relative flex h-full flex-col rounded-lg border border-primary/15 bg-card/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-primary/45 hover:bg-card/75 ${
          main ? "cursor-pointer hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-14px_rgba(212,175,55,0.4)]" : ""
        }`}
      >
        {healing.tag && (
          <span className="mb-3 inline-block w-fit rounded-full border border-primary/25 px-2.5 py-0.5 text-xs uppercase tracking-widest text-primary">
            {healing.tag}
          </span>
        )}
        <h3 className="font-serif text-lg leading-tight tracking-wide text-primary">{healing.name}</h3>
        <FormatBadge format={healing.format} />
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">{healing.description}</p>
        {healing.price && (
          <p className="mt-4 font-serif text-base tracking-wide text-foreground">
            {typeof healing.price === "string" ? healing.price : <SessionOfferPrice offer={healing.price} />}
          </p>
        )}
        {healing.externalHref && (
          <p className="mt-4 text-sm font-semibold leading-relaxed text-primary">{t("mmsUkNote")}</p>
        )}
        {(bookings.length > 0 || healing.detailsHref || healing.externalHref) && (
          <div className="mt-4 flex flex-wrap gap-2.5">
            {bookings.map((b, i) => (
              <BookLink
                key={b.slug}
                slug={b.slug}
                className={`${main === "book" && i === 0 ? stretch : raised} inline-flex items-center justify-center rounded border border-primary bg-primary px-4 py-2 text-xs uppercase tracking-wider text-primary-foreground transition-all hover:bg-primary/90`}
              >
                {b.label}<span className="sr-only">: {healing.name}</span>
              </BookLink>
            ))}
            {healing.externalHref && (
              <a
                href={healing.externalHref}
                aria-label={`${t("mmsUkButton")}: ${healing.name}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`${main === "external" ? stretch : raised} inline-flex items-center justify-center gap-1 rounded border border-primary bg-primary px-4 py-2 text-xs uppercase tracking-wider text-primary-foreground transition-all hover:bg-primary/90`}
              >
                {t("mmsUkButton")}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            )}
            {healing.detailsHref && (
              <Link
                href={healing.detailsHref}
                aria-label={`${t("details")}: ${healing.name}`}
                className={`${stretch} inline-flex items-center justify-center gap-1 rounded border border-primary/40 px-4 py-2 text-xs uppercase tracking-wider text-primary transition-all hover:border-primary hover:bg-primary/10`}
              >
                {t("details")}
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            )}
          </div>
        )}
      </div>
    )
  }

  return (
    <a
      href={waLink(t("inquiryTemplate", { name: healing.name }))}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col rounded-lg border border-primary/15 bg-card/50 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/45 hover:bg-card/75 hover:shadow-[0_10px_30px_-14px_rgba(212,175,55,0.4)]"
    >
      {healing.tag && (
        <span className="mb-3 inline-block w-fit rounded-full border border-primary/25 px-2.5 py-0.5 text-xs uppercase tracking-widest text-primary">
          {healing.tag}
        </span>
      )}
      <h3 className="font-serif text-lg leading-tight tracking-wide text-primary">{healing.name}</h3>
        <FormatBadge format={healing.format} />
      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">{healing.description}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm tracking-wide text-primary transition-colors group-hover:text-gold-light">
        {t("inquire")}
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </a>
  )
}

// ── A titled group of healings ───────────────────────────────────────────
export function HealingGroup({
  title,
  blurb,
  items,
}: {
  title: string
  blurb?: string
  items: Healing[]
}) {
  return (
    <section className="relative py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-6">
        <ScrollReveal>
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 flex items-baseline gap-4">
              <h2 className="font-serif text-2xl tracking-wide text-primary md:text-3xl">{title}</h2>
              <div className="h-px flex-1 bg-gradient-to-r from-primary/40 to-transparent" />
              <span className="font-serif text-xs uppercase tracking-[0.25em] text-muted-foreground">
                {items.length}
              </span>
            </div>
            {blurb && <p className="mb-8 max-w-3xl text-muted-foreground">{blurb}</p>}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((h) => (
                <HealingCard key={h.name} healing={h} />
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
