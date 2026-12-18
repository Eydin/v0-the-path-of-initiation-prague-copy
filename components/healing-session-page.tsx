import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import {
  ModalityShell,
  ModalityHero,
  Panel,
  PanelHeading,
  Lead,
  Body,
  BenefitList,
  BookingBlock,
  type CalEmbed,
} from "@/components/modality"
import { CAL_ORIGIN } from "@/lib/cal"
import { MedicalDisclaimer, ModalityFaq, type FaqItem } from "@/components/modality-faq"
import { Link } from "@/i18n/navigation"
import { LinkedText } from "@/components/linked-text"
import { CalcomPopupLoader } from "@/components/calcom-popup-loader"
import { BookLink } from "@/components/book-link"
import { getHostNames, GuidePortrait, type BookingHosts } from "@/components/guide-portrait"

type SessionConfig = {
  /** Root namespace in messages/*.json */
  namespace: string
  bg: string
  position?: string
  /** a different picture for the header than the page background (file in /public/images/art) */
  heroImage?: string
  heroPosition?: string
  /** credit for the header picture, shown down its right edge */
  heroCaption?: string
  /** Leave out while a session has no set price yet: the booking box then just invites a WhatsApp/email inquiry. */
  investment?: string
  /** Badge above the booking box title. Default "healing"; "none" for a ceremony (e.g. Baby Blessing). */
  kind?: "healing" | "reading" | "none"
  /** closing invitation to a related page (texts: relatedHeading / relatedBody / relatedCta) */
  relatedHref?: string
  /** Separate checkouts in the same order as the translated session options. */
  optionSlugs?: string[]
  /** Two booking buttons side by side (e.g. "Book In Person" / "Book Remote") instead of one. */
  bookOptions?: { labelKey: "bookInPerson" | "bookRemote"; href: string; calEmbed?: CalEmbed }[]
  /** Single Cal.com booking option — opens the popup directly from both the hero and the booking box. Omit for pages using `bookOptions` instead. */
  calEmbed?: CalEmbed
  /** Who gives the session. Default "both" (Diana and Radu); "radu" for sessions only Radu performs (e.g. Isis Healing). */
  hosts?: BookingHosts
}

export async function healingSessionMetadata(
  { params, config }: { params: Promise<{ locale: string }>; config: SessionConfig },
): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: config.namespace })
  const title = `${t("heroTitle")} | The Path of Initiation Prague`
  const description = t("heroTagline")
  return {
    title,
    description,
    openGraph: { title, description, images: [{ url: `/images/art/${config.bg}`, width: 1200, height: 630 }] },
  }
}

// ── A single-session healing page (Soul Retrieval, Ensofic Ray, ...) ─────
// Optional blocks (who it's for, protocol, FAQ, price note) render only when
// the namespace defines them.
export async function HealingSessionPage({ locale, config }: { locale: string; config: SessionConfig }) {
  const t = await getTranslations({ locale, namespace: config.namespace })
  const tShared = await getTranslations({ locale, namespace: "HealingSession" })
  const has = (key: string) => t.has(key)
  const raduOnly = config.hosts === "radu"
  // Optional custom booking label (e.g. for a free consultation).
  const bookLabel = has("bookLabel") ? t("bookLabel") : undefined

  const benefits = (t.raw("benefits") as string[]).map((text) => ({ text }))
  const who = has("who") ? (t.raw("who") as string[]).map((text) => ({ text })) : []
  const signs = has("signs") ? (t.raw("signs") as string[]).map((text) => ({ text })) : []
  const after = has("after") ? (t.raw("after") as string[]).map((text) => ({ text })) : []
  const tools = has("tools") ? (t.raw("tools") as string[]).map((text) => ({ text })) : []
  const protocol = has("protocol") ? (t.raw("protocol") as { label: string; text: string }[]) : []
  const faq = has("faq") ? (t.raw("faq") as FaqItem[]) : []
  const options = has("options")
    ? (t.raw("options") as { name: string; meta: string; includes: string; href?: string }[])
    : []

  return (
    <ModalityShell bg={config.bg} position={config.position ?? "center 30%"}>
      {config.bookOptions?.map((opt) =>
        opt.calEmbed ? <CalcomPopupLoader key={opt.calEmbed.namespace} namespace={opt.calEmbed.namespace} /> : null,
      )}
      {config.calEmbed && <CalcomPopupLoader namespace={config.calEmbed.namespace} />}
      <ModalityHero
        eyebrow={t("heroEyebrow")}
        title={t("heroTitle")}
        subtitle={t("heroSubtitle")}
        tagline={t("heroTagline")}
        image={config.heroImage}
        position={config.heroPosition}
        caption={config.heroCaption}
        calEmbed={config.calEmbed}
        bookLabel={config.optionSlugs ? t("optionsHeading") : bookLabel}
      />

      <BookingBlock
        hosts={config.hosts ?? "both"}
        kind={config.kind === "none" ? undefined : (config.kind ?? "healing")}
        title={has("bookingTitle") ? t("bookingTitle") : undefined}
        investment={config.investment}
        duration={!config.optionSlugs && has("duration") ? t("duration") : undefined}
        inquiry={t("inquiry")}
        note={t("bookingNote")}
        bookOptions={config.bookOptions}
        bookHref={config.calEmbed ? `${CAL_ORIGIN}/${config.calEmbed.link}` : undefined}
        bookCalEmbed={config.calEmbed}
        bookLabel={bookLabel}
      >
        {has("priceNote") && <p className="text-center text-lg font-semibold text-primary">{t("priceNote")}</p>}
        {/* optional session options (e.g. single session vs package): name, length and price, what it includes */}
        {options.length > 0 && (
          <div className="mx-auto max-w-2xl text-left">
            {has("optionsHeading") && (
              <p className="mb-3 text-center text-xs uppercase tracking-[0.25em] text-primary">{t("optionsHeading")}</p>
            )}
            <div className="grid gap-3 sm:grid-cols-2">
              {options.map((o, i) => (
                <div key={o.name} className="flex min-w-0 flex-col rounded-lg border border-primary/30 p-4">
                  <p className="font-serif text-lg text-foreground">{o.name}</p>
                  <p className="text-sm font-semibold text-primary">{o.meta}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    <LinkedText text={o.includes} href={o.href} />
                  </p>
                  {config.optionSlugs?.[i] && (
                    <div className="mt-auto pt-4">
                      <BookLink
                        slug={config.optionSlugs[i]}
                        className="flex min-h-11 w-full items-center justify-center rounded-md bg-primary px-3 py-2 text-center text-sm font-bold text-primary-foreground hover:brightness-110"
                      >
                        {t(`options.${i}.bookLabel`)}
                      </BookLink>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </BookingBlock>

      <Panel>
        <Lead>{t("introLead")}</Lead>
        <Body>{t("introBody1")}</Body>
        {has("introBody2") && <Body>{t("introBody2")}</Body>}
      </Panel>

      {/* optional short origin story, in the espresso box so it reads as a story apart */}
      {has("originHeading") && (
        <Panel className="home-box">
          <div className="text-center">
            {has("originEyebrow") && (
              <p className="mb-3 font-serif text-sm uppercase tracking-[0.3em] text-primary">{t("originEyebrow")}</p>
            )}
            <PanelHeading>{t("originHeading")}</PanelHeading>
          </div>
          <Body>{t("originBody")}</Body>
        </Panel>
      )}

      {/* optional "signs you may need it" list */}
      {signs.length > 0 && (
        <Panel>
          <PanelHeading>{t("signsHeading")}</PanelHeading>
          <BenefitList items={signs} />
        </Panel>
      )}

      {protocol.length > 0 && (
        <Panel>
          <PanelHeading>{t("protocolHeading")}</PanelHeading>
          <BenefitList items={protocol} />
        </Panel>
      )}

      <Panel>
        <PanelHeading>{t("benefitsHeading")}</PanelHeading>
        <BenefitList items={benefits} />
      </Panel>

      {who.length > 0 && (
        <Panel>
          <PanelHeading>{tShared("whoHeading")}</PanelHeading>
          <BenefitList items={who} />
        </Panel>
      )}

      {/* optional after-care */}
      {after.length > 0 && (
        <Panel>
          <PanelHeading>{t("afterHeading")}</PanelHeading>
          <BenefitList items={after} />
        </Panel>
      )}

      {/* optional simple practices to keep up at home */}
      {tools.length > 0 && (
        <Panel>
          <PanelHeading>{t("toolsHeading")}</PanelHeading>
          <BenefitList items={tools} />
        </Panel>
      )}

      <Panel>
        <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
          <div className="flex shrink-0 -space-x-4">
            {getHostNames(config.hosts).map((name) => (
              <div key={name} className="relative size-24 overflow-hidden rounded-full border-2 border-primary/50 sm:size-28">
                <GuidePortrait name={name} alt={`${name} Coman`} sizes="(min-width: 640px) 112px, 96px" closeUp />
              </div>
            ))}
          </div>
          <div>
            <p className="mb-1 font-serif text-xs uppercase tracking-[0.25em] text-primary">{tShared("hostsEyebrow")}</p>
            <h2 className="font-serif text-2xl tracking-wide text-foreground">
              {tShared(raduOnly ? "hostsHeadingRadu" : "hostsHeading")}
            </h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              {tShared(raduOnly ? "hostsBodyRadu" : "hostsBody")}
            </p>
          </div>
        </div>
      </Panel>

      {faq.length > 0 ? <ModalityFaq items={faq} /> : <MedicalDisclaimer />}

      {config.relatedHref && has("relatedHeading") && (
        <Panel>
          <div className="text-center">
            <PanelHeading>{t("relatedHeading")}</PanelHeading>
            <Body>{t("relatedBody")}</Body>
            <Link
              href={config.relatedHref}
              className="mt-6 inline-flex items-center justify-center gap-3 rounded border border-primary bg-primary px-8 py-3.5 font-serif text-sm uppercase tracking-widest text-primary-foreground transition-all hover:bg-primary/90"
            >
              {t("relatedCta")} →
            </Link>
          </div>
        </Panel>
      )}
    </ModalityShell>
  )
}
