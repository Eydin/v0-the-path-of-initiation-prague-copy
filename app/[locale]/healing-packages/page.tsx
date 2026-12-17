import type { Metadata } from "next"
import Image from "next/image"
import { getTranslations } from "next-intl/server"
import { ArrowRight, Check } from "lucide-react"
import { BRAND } from "@/lib/brand-names"
import { waLink } from "@/lib/chatbot/config"
import { BookLink } from "@/components/book-link"
import { HostPortraits } from "@/components/guide-portrait"
import { Link } from "@/i18n/navigation"
import { ModalityShell, WhatsAppButton } from "@/components/modality"
import { ScrollReveal } from "@/components/scroll-reveal"

// Healing packages. The Activation Path (Life Activation + Full Spirit Activation, about 550 €) comes
// first and is set apart in espresso and gold: it is where most people begin. The three healing
// packages are each about 10% below the separate prices (rounded down to the hundred, like /packages).
// Prices come from the session pages; keep them in step if those change. Euros are shown as an
// approximation at EUR_RATE, rounded to 5 €. Packages are booked through WhatsApp (the Cal.com events
// charge the full session prices); the free 30-minute call is offered below the cards.

type Item = { name: string; price: number; href: string }

const czk = (n: number) => `${n.toLocaleString("de-DE")} CZK`
const EUR_RATE = 24.5
const eur = (n: number) => `€${Math.round(n / EUR_RATE / 5) * 5}`
const STONES = "/images/art/healing-stones.jpg"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "HealingPackagesPage" })
  const title = `${t("heroTitle")} | The Path of Initiation Prague`
  const description = t("heroSubtitle")
  return {
    title,
    description,
    openGraph: { title, description, images: [{ url: "/images/art/healing-stones-og.jpg", width: 1200, height: 630 }] },
  }
}

export default async function HealingPackages({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "HealingPackagesPage" })
  const title = async (ns: string, values?: Record<string, string>) =>
    (await getTranslations({ locale, namespace: ns }))("heroTitle", values)

  const isis: Item = { name: await title("IsisHealing"), price: 6150, href: "/isis-healing" }
  const crystal: Item = { name: await title("CrystalHealing"), price: 3669, href: "/crystal-healing" }
  const habits: Item = { name: await title("NegativeHabits"), price: 4900, href: "/treating-negative-habits" }
  const cord: Item = { name: await title("EmotionalCordCutting"), price: 3669, href: "/emotional-cord-cutting" }
  const shamanic: Item = { name: await title("ShamanicAuraClearing"), price: 3669, href: "/shamanic-aura-clearing" }
  const soul: Item = { name: await title("SoulRetrieval"), price: 6150, href: "/soul-retrieval" }
  const ensofic: Item = { name: await title("EnsoficReiki"), price: 4900, href: "/ensofic-reiki" }
  const aura: Item = { name: await title("AuraHealing", { brand: BRAND.sacredGeometry }), price: 4800, href: "/aura-healing" }

  const packages: { key: string; price: number; items: Item[]; featured?: boolean }[] = [
    {
      key: "activation",
      price: 13500,
      featured: true,
      items: [
        { name: BRAND.lifeActivation, price: 8500, href: "/life-activation" },
        { name: BRAND.fullSpiritActivation, price: 8500, href: "/full-spirit-activation" },
      ],
    },
    { key: "emotional", price: 13200, items: [isis, crystal, habits] },
    { key: "clearing", price: 12100, items: [cord, shamanic, soul] },
    { key: "vitality", price: 12000, items: [crystal, ensofic, aura] },
  ]

  return (
    <ModalityShell bg="healing-stones.jpg" position="center">
      {/* ── Hero: words on the left, the healing stones in a glowing circle on the right ── */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-[1.1fr_1fr] md:py-24">
          <ScrollReveal>
            <p className="font-serif text-xs uppercase tracking-[0.3em] text-primary md:text-sm">{t("heroEyebrow")}</p>
            <h1 className="mt-4 font-serif text-5xl leading-[1.05] tracking-wide text-foreground md:text-7xl">
              {t("heroTitle")}
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground md:text-xl">{t("heroSubtitle")}</p>
            <a
              href="#packages"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-primary bg-primary px-7 py-3 font-serif text-sm uppercase tracking-widest text-primary-foreground transition-all hover:bg-primary/90"
            >
              {t("seePackages")}
              <ArrowRight className="h-4 w-4" />
            </a>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="relative mx-auto aspect-square w-full max-w-md">
              <div aria-hidden className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(231,198,103,0.45),transparent_70%)] blur-2xl" />
              <div className="relative h-full w-full overflow-hidden rounded-full border border-primary/30 shadow-[0_30px_80px_-30px_rgba(122,92,15,0.6)]">
                <Image src={STONES} alt="" fill priority sizes="(max-width: 768px) 80vw, 28rem" className="object-cover" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Why a healing package: a big statement beside the explanation ── */}
      <section className="relative py-12 md:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-6 md:grid-cols-[1fr_1.2fr] lg:gap-16">
          <ScrollReveal>
            <p className="font-serif text-xs uppercase tracking-[0.3em] text-primary">{t("whyHeading")}</p>
            <p className="mt-4 font-serif text-3xl leading-snug text-foreground md:text-4xl">{t("whyStatement")}</p>
            <div className="mx-auto mt-8 max-w-xs md:ml-0">
              <HostPortraits />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <div className="space-y-5 border-l-2 border-primary/30 pl-6 text-lg leading-relaxed text-muted-foreground">
              <p>{t("whyBody1")}</p>
              <p>{t("whyBody2")}</p>
              <p className="text-foreground">{t("whyBody3")}</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── The four packages, two by two ── */}
      <section id="packages" className="relative scroll-mt-24 py-12 md:py-20">
        <div className="mx-auto grid max-w-5xl items-stretch gap-6 px-6 md:grid-cols-2">
          {packages.map((p, i) => {
            const value = p.items.reduce((sum, it) => sum + it.price, 0)
            const name = t(`${p.key}.name`)
            const dark = p.featured
            return (
              <ScrollReveal key={p.key} delay={(i % 2) * 0.08} className="h-full">
                <div
                  className={`flex h-full flex-col rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1 ${
                    dark
                      ? "bg-espresso text-[#f4ecdb] shadow-[0_30px_70px_-30px_rgba(43,30,22,0.9)] ring-1 ring-[#e7c667]/50"
                      : "border border-primary/25 bg-card/90 shadow-sm backdrop-blur-sm hover:border-primary/60"
                  }`}
                >
                  <p className={`text-xs uppercase tracking-[0.25em] ${dark ? "text-[#e7c667]" : "text-primary"}`}>
                    {t(`${p.key}.eyebrow`)}
                  </p>
                  <h2 className={`mt-1 font-serif text-3xl ${dark ? "text-[#f4ecdb]" : "text-foreground"}`}>{name}</h2>

                  <div className="mt-5">
                    <p className={`font-serif text-4xl md:text-5xl ${dark ? "text-[#e7c667]" : "text-primary"}`}>{czk(p.price)}</p>
                    <p className={`mt-1 text-sm ${dark ? "text-[#efe7d7]/70" : "text-muted-foreground"}`}>
                      {t("approx", { amount: eur(p.price) })}
                    </p>
                    <p className={`mt-3 flex flex-wrap items-center gap-2 text-sm ${dark ? "text-[#efe7d7]/70" : "text-muted-foreground"}`}>
                      <span className="line-through">{czk(value)}</span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-semibold ${
                          dark ? "bg-[#e7c667]/15 text-[#e7c667]" : "bg-primary/10 text-primary"
                        }`}
                      >
                        {t("save", { amount: czk(value - p.price), pct: Math.round(((value - p.price) / value) * 100) })}
                      </span>
                    </p>
                  </div>

                  <ul className={`mt-6 space-y-4 border-t pt-6 ${dark ? "border-[#e7c667]/25" : "border-primary/15"}`}>
                    {p.items.map((it) => (
                      <li key={it.name} className="flex gap-3">
                        <span
                          className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            dark ? "bg-[#e7c667]/20 text-[#e7c667]" : "bg-primary/10 text-primary"
                          }`}
                        >
                          <Check className="h-3 w-3" />
                        </span>
                        <span className={`leading-relaxed ${dark ? "text-[#f4ecdb]" : "text-foreground"}`}>
                          <Link href={it.href} className={`underline decoration-1 underline-offset-4 transition-opacity hover:opacity-80 ${dark ? "decoration-[#e7c667]/50" : "decoration-primary/40"}`}>
                            {it.name}
                          </Link>{" "}
                          <span className={`whitespace-nowrap ${dark ? "text-[#efe7d7]/65" : "text-muted-foreground"}`}>
                            ({czk(it.price)})
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-7">
                    <a
                      href={waLink(t("start", { name }))}
                      aria-label={`${t("getStarted")}: ${name} – WhatsApp`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-serif text-sm uppercase tracking-widest transition-all ${
                        dark
                          ? "bg-[#e7c667] text-[#2b1e16] hover:bg-[#f0d483]"
                          : "border border-primary bg-primary text-primary-foreground hover:bg-primary/90"
                      }`}
                    >
                      {t("getStarted")}
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
        <ScrollReveal>
          <p className="mx-auto mt-10 max-w-5xl px-6 text-center text-lg text-muted-foreground">
            {t("notSure")}{" "}
            <BookLink slug="30min" className="text-primary underline underline-offset-4 hover:opacity-80">
              {t("freeCall")}
            </BookLink>
          </p>
        </ScrollReveal>
      </section>

      {/* ── A package made for you: a banner with the stones ── */}
      <section className="relative py-12 md:py-20">
        <div className="mx-auto max-w-5xl px-6">
          <ScrollReveal>
            <div className="grid items-center gap-8 overflow-hidden rounded-3xl border border-primary/25 bg-card/90 p-8 backdrop-blur-sm md:grid-cols-[auto_1fr] md:p-10">
              <div className="relative mx-auto h-28 w-28 overflow-hidden rounded-full border border-primary/30 md:h-36 md:w-36">
                <Image src={STONES} alt="" fill sizes="9rem" className="object-cover" />
              </div>
              <div className="text-center md:text-left">
                <h2 className="font-serif text-3xl tracking-wide text-foreground md:text-4xl">{t("customHeading")}</h2>
                <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{t("customBody")}</p>
                <div className="mt-6 flex justify-center md:justify-start">
                  <WhatsAppButton text={t("inquiry")} />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </ModalityShell>
  )
}
