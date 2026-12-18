import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import { Clock } from "lucide-react"
import { Link } from "@/i18n/navigation"
import { BRAND } from "@/lib/brand-names"
import { LIFE_ACTIVATION_PRICE } from "@/lib/session-pricing"
import { SessionOfferPrice } from "@/components/session-offer"
import { ModalityShell, ModalityHero, Panel, Body } from "@/components/modality"
import { BookLink } from "@/components/book-link"
import { ScrollReveal } from "@/components/scroll-reveal"

// "Let's get started": our main sessions, each with its Cal.com booking.
// The free 30-minute call is the Cal.com event "30min" (see lib/cal.ts).

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "GetStartedPage" })
  const title = `${t("heroTitle")} | The Path of Initiation Prague`
  const description = t("heroSubtitle")
  return {
    title,
    description,
    openGraph: { title, description, images: [{ url: "/images/art/creation-of-adam.jpg", width: 1200, height: 630 }] },
  }
}

export default async function GetStarted({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "GetStartedPage" })
  const shared = await getTranslations({ locale })
  const title = async (ns: string) => (await getTranslations({ locale, namespace: ns }))("heroTitle")

  const sessions = [
    { key: "call", slug: "30min", name: t("call.name") },
    { key: "lifeActivation", slug: "life-activation", name: BRAND.lifeActivation, href: "/life-activation" },
    { key: "negativeEnergy", slug: "negative-energy-removal", name: await title("NegativeEnergyRemoval"), href: "/negative-energy-removal" },
    { key: "cordCutting", slug: "emotional-cord-cutting", name: await title("EmotionalCordCutting"), href: "/emotional-cord-cutting" },
    { key: "fullSpirit", slug: "full-spirit-activation", name: BRAND.fullSpiritActivation, href: "/full-spirit-activation" },
  ]

  return (
    <ModalityShell bg="creation-of-adam.jpg" position="50% 45%">
      <ModalityHero eyebrow={t("heroEyebrow")} title={t("heroTitle")} subtitle={t("heroSubtitle")} />

      <section className="relative py-12 lg:py-16">
        <div className="mx-auto max-w-4xl space-y-5 px-6">
          {sessions.map((s, i) => (
            <ScrollReveal key={s.key} delay={i * 0.05}>
              <div
                className={`flex flex-col gap-5 rounded-2xl border p-6 sm:flex-row sm:items-center ${
                  s.key === "call" ? "border-primary/60 bg-primary/10" : "border-primary/25 bg-card"
                }`}
              >
                <div className="flex-1">
                  <h2 className="font-serif text-2xl text-foreground">{s.name}</h2>
                  <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-primary">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-4 w-4" />
                      {t(`${s.key}.duration`)}
                    </span>
                    {s.key !== "lifeActivation" && <span className="font-semibold">{t(`${s.key}.price`)}</span>}
                  </p>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{t(`${s.key}.text`)}</p>
                  {s.key === "lifeActivation" && (
                    <p className="mt-3 text-primary"><SessionOfferPrice offer={LIFE_ACTIVATION_PRICE} /></p>
                  )}
                  {s.href && (
                    <Link
                      href={s.href}
                      aria-label={`${t("learnMore")}: ${s.name}`}
                      className="mt-2 inline-block text-sm text-primary underline underline-offset-4 hover:opacity-80"
                    >
                      {t("learnMore")}
                    </Link>
                  )}
                </div>
                <BookLink
                  slug={s.slug}
                  className="inline-flex shrink-0 items-center justify-center rounded border border-primary bg-primary px-7 py-3 font-serif text-sm uppercase tracking-widest text-primary-foreground transition-all hover:bg-primary/90"
                >
                  {s.key === "call" ? t("bookCall") : t("book")}
                  <span className="sr-only">: {s.name}</span>
                </BookLink>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <Panel className="text-center">
        <h2 className="font-serif text-3xl tracking-wide text-primary md:text-4xl">{t("packageHeading")}</h2>
        <Body>{t("packageBody")}</Body>
        <div className="flex flex-wrap justify-center gap-6 pt-2">
          <Link href="/packages#packages" className="text-primary underline underline-offset-4">{shared("Header.nav.packages")}</Link>
          <Link href="/healing-packages#packages" className="text-primary underline underline-offset-4">{shared("Header.nav.healingPackages")}</Link>
        </div>
      </Panel>
    </ModalityShell>
  )
}
