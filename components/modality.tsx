"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import Image from "next/image"
import { useTranslations } from "next-intl"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HostPortraits, type BookingHosts } from "@/components/guide-portrait"
import { ScrollReveal } from "@/components/scroll-reveal"
import { UpcomingDates } from "@/components/upcoming-dates"
import { EmailContactButton } from "@/components/email-contact-button"
import { CalcomPopupLoader } from "@/components/calcom-popup-loader"
import { CAL_ORIGIN, FREE_CALL, FREE_CALL_URL, calEmbedAttrs, type CalEmbed } from "@/lib/cal"
import { ArrowRight, Clock, Mail, MapPin, MessageCircle, Video } from "lucide-react"

// ── Shared contact details ──────────────────────────────────────────────
/** Official MMS UK calendar — where prices and sign-up live for programs we do not run locally. */
export const MMS_UK_CALENDAR_URL = "https://modernmysteryschooluk.com/calendar/"
export const WHATSAPP_NUMBER = "420792908296"
export const CONTACT_EMAIL = "radu@thepathofinitiationprague.com"

// ── Cal.com booking popup (defined in lib/cal.ts, re-exported for existing pages) ──
export { calEmbedAttrs, type CalEmbed }

export function waLink(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

// The page's painting, shared with ModalityHero so its header shows the same artwork.
const ShellArt = createContext<{ bg: string; position: string } | null>(null)

// ── Page shell: fixed dark-veiled painting background + header/footer ─────
// `cream` (the default, site-wide) gives the page the .home-cream
// colours (see globals.css), a light veil over the painting, the starry footer,
// and the booking boxes in the gift voucher's espresso brown with a double gold frame
// (.boxes-espresso). `cream={false}` keeps the original dark look; `veil={false}` shows
// the painting at full strength behind the cream page.
export function ModalityShell({
  bg,
  position = "center",
  cream = true,
  veil = true,
  children,
}: {
  bg: string
  position?: string
  cream?: boolean
  veil?: boolean
  children: ReactNode
}) {
  if (cream) {
    return (
      // isolate: the fixed painting (-z-10) stays above this wrapper's cream background
      <div className="home-cream boxes-espresso isolate overflow-x-hidden">
        <Header />
        <main id="main-content" tabIndex={-1} className="relative min-h-screen pt-(--header-height)">
          <div className="fixed inset-0 -z-10 overflow-hidden">
            <Image
              src={`/images/art/${bg}`}
              alt=""
              fill
              priority
              sizes="100vw"
              style={{ objectPosition: position }}
              className="object-cover animate-kenburns-pan"
            />
            {veil && (
              <div className="absolute inset-0 bg-gradient-to-b from-background/[0.86] to-background/[0.94]" />
            )}
          </div>
          <div className="relative z-10">
            <ShellArt.Provider value={{ bg, position }}>{children}</ShellArt.Provider>
          </div>
        </main>
        <Footer />
      </div>
    )
  }
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="relative min-h-screen pt-(--header-height)">
        {/* Fixed cinematic painting with a slow Ken Burns drift.
            Uses position:fixed + transform instead of background-attachment:fixed,
            which is broken on iOS Safari. */}
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <Image
            src={`/images/art/${bg}`}
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectPosition: position }}
            className="object-cover animate-kenburns-pan"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/[0.82] to-black/[0.9]" />
        </div>
        <div className="relative z-10">{children}</div>
      </main>
      <Footer />
    </>
  )
}

// ── Hero ──────────────────────────────────────────────────────────────────
// Inside a cream ModalityShell this is the painting header (ImageHero, as on Life Activation)
// with the page's own painting; its booking button scrolls to the page's booking box, when
// there is one. Elsewhere it falls back to the original title card.
export function ModalityHero({
  eyebrow,
  title,
  subtitle,
  tagline,
  image,
  position,
  caption,
  calEmbed,
  bookLabel,
}: {
  eyebrow?: string
  title: string
  subtitle: string
  tagline?: string
  /** a header picture other than the page's background painting (file in /public/images/art) */
  image?: string
  position?: string
  caption?: string
  /** When set, the booking button opens the Cal.com popup directly instead of scrolling to the page's BookingBlock. */
  calEmbed?: CalEmbed
  /** Replaces the default booking label (e.g. "Book a Free Consultation"). */
  bookLabel?: string
}) {
  const art = useContext(ShellArt)
  const t = useTranslations("Modality")
  const [bookingId, setBookingId] = useState<string | null>(null)
  useEffect(() => {
    if (calEmbed) return
    // booking boxes (BookingBlock) are the dark boxes inside a section with an id
    const box = document.querySelector("main section[id] .home-box")
    setBookingId(box?.closest("section")?.id ?? null)
  }, [calEmbed])

  if (art) {
    return (
      <ImageHero
        image={image ?? art.bg}
        position={image ? (position ?? "center") : art.position}
        caption={caption}
        eyebrow={eyebrow}
        title={title}
        subtitle={subtitle}
        tagline={tagline}
        cta={
          calEmbed
            ? { href: `${CAL_ORIGIN}/${calEmbed.link}`, label: bookLabel ?? t("bookNow"), external: true, calEmbed }
            : bookingId
              ? { href: `#${bookingId}`, label: bookLabel ?? t("bookNow") }
              : undefined
        }
      />
    )
  }

  return (
    <section className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <ScrollReveal>
          <div className="mx-auto max-w-4xl">
            <div className="home-box space-y-8 rounded-lg border border-primary/20 bg-muted/30 p-12 text-center backdrop-blur-sm md:p-16">
              {eyebrow && (
                <p className="font-serif text-sm uppercase tracking-[0.4em] text-primary">{eyebrow}</p>
              )}
              <h1 className="font-serif text-4xl tracking-wide text-primary md:text-5xl lg:text-6xl">
                {title}
              </h1>
              <div className="mx-auto h-px w-16 bg-primary" />
              <h2 className="font-serif text-2xl tracking-wide text-foreground">{subtitle}</h2>
              {tagline && (
                <p className="font-serif text-lg italic leading-relaxed text-foreground">{tagline}</p>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

// ── Painting hero: full-width artwork under a burgundy wash that fades into the cream page,
// with a left-aligned title block (gold label, tall condensed capitals, serif lines, button)
// and the painting's credit running down the right edge. Same layout as Diana's Hestia site.
export function ImageHero({
  image,
  position = "center",
  caption,
  eyebrow,
  title,
  subtitle,
  tagline,
  description,
  cta,
  secondary,
}: {
  /** file in /public/images/art */
  image: string
  position?: string
  /** artwork credit, e.g. "The Creation of Adam · Michelangelo, 1512" */
  caption?: string
  /** may contain a link, e.g. to the Modern Mystery School */
  eyebrow?: ReactNode
  title: string
  subtitle?: string
  tagline?: string
  description?: string
  cta?: { href: string; label: string; external?: boolean; calEmbed?: CalEmbed }
  /** quiet text link beside the button, e.g. "ask a question first" */
  secondary?: { href: string; label: string; external?: boolean }
}) {
  return (
    <section className="relative flex min-h-[560px] items-end overflow-hidden md:min-h-[clamp(560px,82vh,700px)]">
      <Image
        src={`/images/art/${image}`}
        alt=""
        fill
        priority
        sizes="100vw"
        style={{ objectPosition: position }}
        className="object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(rgba(48, 14, 22, 0.34), rgba(48, 14, 22, 0.06) 35%, rgba(48, 14, 22, 0.16) 55%, rgba(48, 14, 22, 0.86) 85%, var(--background) 100%)",
        }}
      />
      {caption && (
        <p
          className="absolute top-1/2 right-4 z-10 hidden max-h-[85%] -translate-y-1/2 bg-[#16060c]/80 px-1 py-2 font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.2em] text-[#f4ecdb] [writing-mode:vertical-rl] md:block"
        >
          {caption}
        </p>
      )}
      <div className="painting-copy relative z-10 mx-auto w-full max-w-7xl px-6 pt-24 pb-20 md:px-12 md:pb-24 [text-shadow:0_1px_3px_rgba(20,6,10,0.85)]">
        <ScrollReveal>
          <div className="max-w-4xl">
            {eyebrow && (
              <p className="mb-4 font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-[0.3em] text-[#f2d883] [&_a]:text-inherit">
                {eyebrow}
              </p>
            )}
            <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,12vw,3.75rem)] leading-[0.95] font-bold uppercase tracking-wide text-[#f4ecdb] md:text-7xl lg:text-[5.25rem]">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-6 max-w-2xl font-serif text-lg text-[#f4ecdb] md:text-xl">
                {subtitle}
              </p>
            )}
            {tagline && (
              <p className="mt-3 max-w-xl font-serif text-base leading-relaxed italic text-[#f2d883] md:text-lg">
                {tagline}
              </p>
            )}
            {description && (
              <p className="mt-4 max-w-xl text-base leading-relaxed text-pretty text-[#f4ecdb]">
                {description}
              </p>
            )}
            {(cta || secondary) && (
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                {cta && (
                  <a
                    href={cta.href}
                    aria-label={`${cta.label}: ${title}`}
                    {...(cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    {...calEmbedAttrs(cta.calEmbed)}
                    className="inline-flex items-center gap-2 rounded-sm bg-[#6e1426] px-7 py-3.5 font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.16em] text-[#fbf6ec] transition-colors [text-shadow:none] hover:bg-[#85192f]"
                  >
                    {cta.label}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                )}
                {secondary && (
                  <a
                    href={secondary.href}
                    {...(secondary.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.14em] text-[#f4ecdb] underline decoration-[#f4ecdb]/40 underline-offset-4 transition-colors hover:decoration-[#f4ecdb]"
                  >
                    {secondary.label}
                  </a>
                )}
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

// ── Generic content panel ───────────────────────────────────────────────
export function Panel({
  children,
  wide = false,
  className = "",
}: {
  children: ReactNode
  wide?: boolean
  className?: string
}) {
  return (
    <section className="relative py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6">
        <ScrollReveal>
          <div className={`mx-auto ${wide ? "max-w-5xl" : "max-w-4xl"}`}>
            <div
              className={`space-y-6 rounded-lg border border-primary/20 bg-muted/60 p-8 backdrop-blur-sm md:p-12 ${className}`}
            >
              {children}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export function GuideIntro({ lead, children }: { lead: string; children: ReactNode }) {
  return (
    <Panel wide className="max-sm:px-5">
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[min(42%,20rem)_1fr] md:gap-8 lg:gap-10">
        <HostPortraits />
        <div className="min-w-0 space-y-4 md:border-l md:border-primary/30 md:pl-8 lg:pl-10">
          <p className="text-center font-serif text-xl leading-snug text-balance text-primary italic md:text-left">{lead}</p>
          {children}
        </div>
      </div>
    </Panel>
  )
}

export function PanelHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-2 text-center font-serif text-3xl tracking-wide text-primary md:text-4xl">
      {children}
    </h2>
  )
}

export function Lead({ children }: { children: ReactNode }) {
  return <p className="text-center font-serif text-lg italic leading-relaxed text-primary">{children}</p>
}

export function Body({ children }: { children: ReactNode }) {
  return <p className="text-lg leading-relaxed text-foreground">{children}</p>
}

// ── Bulleted benefit list ────────────────────────────────────────────────
export function BenefitList({
  items,
}: {
  items: { label?: string; text: ReactNode }[]
}) {
  return (
    <ul className="space-y-6 text-foreground">
      {items.map((it, i) => (
        <li key={i} className="flex gap-4">
          <span className="flex-shrink-0 font-semibold text-primary">•</span>
          <div>
            {it.label && <span className="font-semibold text-primary">{it.label} </span>}
            <span className="text-lg leading-relaxed">{it.text}</span>
          </div>
        </li>
      ))}
    </ul>
  )
}

// ── Embedded YouTube video ───────────────────────────────────────────────
export function VideoEmbed({ src, title }: { src: string; title: string }) {
  return (
    <div className="aspect-video w-full overflow-hidden rounded-lg border border-primary/20">
      <iframe
        className="h-full w-full"
        src={src}
        title={title}
        style={{ border: 0 }}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  )
}

// ── Buttons ───────────────────────────────────────────────────────────────
const panelAction = "inline-flex min-h-11 max-w-full items-center justify-center rounded-[7px] border text-center text-[13px] font-semibold transition-colors [&>svg]:size-4 [&>svg]:shrink-0"
const panelContact = `${panelAction} gap-1.5 border-[#ebc775]/45 px-2.5 text-[#f2d491] hover:bg-primary/10`
const panelBooking = `${panelAction} gap-2 border-[#f1d18b] bg-linear-to-br from-[#eccf82] to-[#e3bb61] px-[15px] font-bold text-[#311d0c] hover:brightness-110`

export function WhatsAppButton({ text, label, compact }: { text: string; label?: string; compact?: boolean }) {
  const t = useTranslations("Modality")
  return (
    <a
      href={waLink(text)}
      target="_blank"
      rel="noopener noreferrer"
      className={compact ? panelContact : "inline-flex items-center justify-center gap-3 rounded border border-primary bg-primary px-10 py-4 font-serif text-sm uppercase tracking-widest text-primary-foreground transition-all hover:bg-primary/90"}
    >
      <MessageCircle className="h-4 w-4" />
      {label ?? t("whatsapp")}
      {!compact && <ArrowRight className="h-4 w-4" />}
    </a>
  )
}

export function EmailButton({ subject }: { subject: string }) {
  const t = useTranslations("Modality")
  return (
    <EmailContactButton
      context={subject}
      className="inline-flex items-center justify-center gap-3 rounded border border-primary px-10 py-4 font-serif text-sm uppercase tracking-widest text-primary transition-all hover:bg-primary hover:text-primary-foreground"
    >
      <Mail className="h-4 w-4" />
      {t("email")}
      <ArrowRight className="h-4 w-4" />
    </EmailContactButton>
  )
}

// ── Booking / CTA block ─────────────────────────────────────────────────
/** Opens the free 30-minute intro call (Zoom) in the Cal.com popup. */
export function FreeCallButton({ compact }: { compact?: boolean }) {
  const t = useTranslations("Modality")
  return (
    <>
      <CalcomPopupLoader namespace={FREE_CALL.namespace} />
      <a
        href={FREE_CALL_URL}
        target="_blank"
        rel="noopener noreferrer"
        {...calEmbedAttrs(FREE_CALL)}
        className={compact ? panelContact : "inline-flex items-center justify-center gap-3 rounded border border-primary px-5 py-4 font-serif text-sm uppercase tracking-widest text-primary transition-all hover:bg-primary hover:text-primary-foreground sm:px-10"}
      >
        <Video className="h-4 w-4 shrink-0" />
        <span className="text-center">{t("freeCall")}</span>
        {!compact && <ArrowRight className="hidden h-4 w-4 shrink-0 sm:block" />}
      </a>
    </>
  )
}

export function BookingBlock({
  title,
  eyebrow,
  location,
  investment,
  duration,
  inquiry,
  slug,
  id,
  bookHref,
  bookLabel,
  bookCalEmbed,
  bookOptions,
  hosts = bookCalEmbed || bookOptions?.length ? "both" : undefined,
  children,
  note,
  kind,
}: {
  title?: string
  eyebrow?: string
  location?: string
  investment?: ReactNode
  duration?: string
  inquiry: string
  /** When set, shows the next two upcoming dates for this class. */
  slug?: string
  /** Optional id for URL anchoring. If not provided, extracts from slug (the part after #). */
  id?: string
  /** Optional direct checkout (Stripe) link — renders a prominent booking button. */
  bookHref?: string
  bookLabel?: string
  /** Wires the booking button to open the Cal.com booking popup instead of navigating. bookHref stays as the plain-navigation fallback. */
  bookCalEmbed?: CalEmbed
  /** Two (or more) booking buttons side by side instead of one — e.g. "Book In Person" / "Book Remote", each its own Cal.com event type. Takes precedence over bookHref/bookCalEmbed. labelKey resolves against the Modality namespace (e.g. "bookInPerson"). */
  bookOptions?: { labelKey: "bookInPerson" | "bookRemote"; href: string; calEmbed?: CalEmbed }[]
  /** Local Cal.com panels default to both hosts. Enquiry-only panels opt in; referrals omit portraits. */
  hosts?: BookingHosts
  /** Optional extra detail (e.g. deposit breakdown) shown above the buttons. */
  children?: ReactNode
  note?: string
  /** Shows a "Healing Session" / "Reading Session" badge above the title. */
  kind?: "healing" | "reading"
}) {
  const t = useTranslations("Modality")
  // Extract id from slug if not provided (e.g., "community#prayer-evening" -> "prayer-evening")
  const sectionId =
    id || (slug?.includes("#") ? slug.split("#")[1] : "inscriere-eveniment")
  const label = eyebrow ?? (kind && t(kind === "reading" ? "readingSession" : "healingSession"))
  const booking = bookHref && (
    <a
      href={bookHref}
      target="_blank"
      rel="noopener noreferrer"
      {...calEmbedAttrs(bookCalEmbed)}
      className={hosts ? panelBooking : "inline-flex items-center justify-center gap-3 rounded border border-primary bg-primary px-12 py-4 font-serif text-sm uppercase tracking-widest text-primary-foreground transition-all hover:bg-primary/90"}
    >
      {bookLabel ?? t("bookNow")}
      <ArrowRight className="h-4 w-4" />
    </a>
  )

  if (hosts) {
    return (
      <section id={sectionId} tabIndex={-1} aria-labelledby={title ? `${sectionId}-title` : undefined} className="relative py-10 has-[.featured-offer]:pt-16 lg:py-14">
        <div className="mx-auto max-w-[944px] px-4 sm:px-6">
          <ScrollReveal>
            <div className="home-box relative grid rounded-[13px] border border-primary/60 py-6 text-center max-md:has-[.featured-offer]:pt-10 md:grid-cols-[40%_minmax(0,1fr)] md:py-[30px] md:text-left min-[59rem]:grid-cols-[380px_minmax(0,1fr)]">
              <div className="relative flex min-w-0 flex-col items-center justify-center gap-5 px-5 pb-5 text-[#f8ebd3] md:pb-0">
                <HostPortraits hosts={hosts} />
                {slug && <UpcomingDates slug={slug} compact />}
                <div aria-hidden className="absolute inset-y-0 right-0 hidden w-px bg-linear-to-b from-transparent via-[#e0b15a]/70 to-transparent md:block">
                  <span className="absolute top-1/2 left-1/2 size-[7px] -translate-1/2 rotate-45 border border-[#d9b464] bg-[#2c1a10]" />
                </div>
              </div>
              <div className="min-w-0 self-center px-5 min-[59rem]:pr-[30px] min-[59rem]:pl-8">
                {label && (
                  <p className="mb-[9px] flex items-center justify-center gap-3 text-[10.5px] leading-[1.3] font-semibold tracking-[0.205em] text-[#e6c675] uppercase md:justify-start md:before:h-px md:before:w-[30px] md:before:bg-primary/65">
                    {label}
                  </p>
                )}
                {title && (
                  <h2 id={`${sectionId}-title`} className="mb-[11px] font-serif text-[26px] leading-[1.13] font-medium tracking-[-0.02em] text-balance text-[#fff3dd] sm:text-[30px]">{title}</h2>
                )}
                {children && <div className="mb-3 text-left text-sm empty:hidden">{children}</div>}
                <p className="text-[14.5px] leading-[1.5] text-pretty text-[#ecdfca]">{note ?? t("defaultNote")}</p>
                {(investment || duration || location) && (
                  <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-lg leading-tight font-medium text-[#f2d286] md:justify-start">
                    {investment && <span><span className="sr-only">{t("investment")}: </span>{investment}</span>}
                    {duration && (
                      <span className={`inline-flex items-center gap-2 ${investment ? "border-l border-primary/40 pl-4" : ""}`}>
                        <Clock className="size-4 shrink-0" />
                        <span><span className="sr-only">{t("duration")}: </span>{duration}</span>
                      </span>
                    )}
                    {location && <span className="inline-flex items-center gap-1.5 text-sm"><MapPin className="size-4" />{location}</span>}
                  </div>
                )}
                <div className="mt-4 flex flex-wrap justify-center gap-2 md:justify-start">
                  {bookOptions?.length ? (
                    <div className="flex w-full flex-wrap justify-center gap-2 md:justify-start">
                      {bookOptions.map((opt) => (
                        <a key={opt.labelKey} href={opt.href} target="_blank" rel="noopener noreferrer" {...calEmbedAttrs(opt.calEmbed)} className={panelBooking}>
                          {t(opt.labelKey)}
                          <ArrowRight />
                        </a>
                      ))}
                    </div>
                  ) : booking}
                  <div className="flex max-w-full flex-wrap justify-center gap-2 md:justify-start">
                    <FreeCallButton compact />
                    <WhatsAppButton text={inquiry} compact />
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    )
  }

  return (
    <section id={sectionId} tabIndex={-1} aria-labelledby={title ? `${sectionId}-title` : undefined} className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <ScrollReveal>
          <div className="mx-auto max-w-4xl">
            <div className="home-box rounded-lg border border-primary/20 bg-muted/60 p-8 backdrop-blur-sm md:p-12">
              <div className="space-y-12 text-center">
                <div>
                  {title && (
                    <h2 id={`${sectionId}-title`} className="mb-8 font-serif text-3xl tracking-wide text-primary md:text-4xl">{title}</h2>
                  )}
                  <div className="mx-auto h-px w-16 bg-border" />
                </div>

                {slug && (
                  <div className="mx-auto max-w-xl">
                    <UpcomingDates slug={slug} />
                  </div>
                )}

                {children && <div className="text-left">{children}</div>}

                <p className="text-lg font-semibold text-foreground">{note ?? t("defaultNote")}</p>

                {/* price and duration sit right above the booking button, so the number and the action read together */}
                {(investment || duration) && (
                  <div className="grid gap-12 py-2 md:grid-cols-2">
                    {investment && (
                      <div>
                        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-foreground">
                          {t("investment")}
                        </p>
                        <p className="font-serif text-3xl text-primary">{investment}</p>
                      </div>
                    )}
                    {duration && (
                      <div>
                        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-foreground">
                          {t("duration")}
                        </p>
                        <p className="font-serif text-3xl text-primary">{duration}</p>
                      </div>
                    )}
                  </div>
                )}

                {booking}
                <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                  <FreeCallButton />
                  <WhatsAppButton text={inquiry} />
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
