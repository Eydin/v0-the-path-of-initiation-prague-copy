import type { Metadata } from "next"
import Image from "next/image"
import { getTranslations } from "next-intl/server"
import { ArrowRight, Check, Circle, Clock, Eye, Flame, MapPin, Square, Triangle } from "lucide-react"
import { BRAND } from "@/lib/brand-names"
import { ModalityShell, WhatsAppButton } from "@/components/modality"
import { SacredGeometrySeriesLinks } from "@/components/sacred-geometry-series-links"
import { ModalityFaq, type FaqItem } from "@/components/modality-faq"
import { UpcomingDates } from "@/components/upcoming-dates"
import { CalcomPopupLoader } from "@/components/calcom-popup-loader"
import { BookLink } from "@/components/book-link"
import { ScrollReveal } from "@/components/scroll-reveal"

// Sacred Geometry I in the modern layout of the Packages and Full Spirit Activation pages:
// a split hero with the golden sun and constellations in a glowing circle, two-column statements, a photo grid
// from our real workshops, an espresso-and-gold "why" block, numbered cards, and an espresso
// booking card beside the next dates. The copy is unchanged (SacredGeometryPage namespace).

const SLUG = "sacred-geometry-1-class"
const PRICE = "4.200 CZK"

// Real photos from our Sacred Geometry workshops in Prague (alt text in SacredGeometryPage.gallery)
const LANDSCAPE = [
  { src: "/images/sacred-geometry/sg1-teaching.jpg", i: 0 },
  { src: "/images/sacred-geometry/sg1-triangles.jpg", i: 2 },
]
const PORTRAIT = [
  { src: "/images/sacred-geometry/sg1-cutting-shapes.jpg", i: 1 },
  { src: "/images/sacred-geometry/sg1-guidance.jpg", i: 3 },
  { src: "/images/sacred-geometry/sg1-altar.jpg", i: 4 },
]

const ICONS = [Triangle, Square, Circle, Flame, Eye]
const strip = (label: string) => label.replace(/:$/, "")

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "SacredGeometryPage" })
  const title = `${BRAND.sacredGeometryI} | The Path of Initiation Prague`
  const description = t("heroTagline")
  return {
    title,
    description,
    openGraph: { title, description, images: [{ url: "/images/art/flammarion.jpg", width: 1200, height: 630 }] },
  }
}

export default async function SacredGeometry({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "SacredGeometryPage" })
  const tModality = await getTranslations({ locale, namespace: "Modality" })
  const inquiry = t("inquiry", { brand: BRAND.sacredGeometryI })
  const benefits = t.raw("benefits") as { label: string; text: string }[]
  const uses = t.raw("uses") as string[]
  const faq = t.raw("faq") as FaqItem[]
  const why = t.raw("why") as string[]
  const expect = t.raw("expect") as string[]
  const masters = t.raw("masters") as { name: string; era: string; text: string }[]
  const captions = t.raw("gallery") as string[]

  const bookButton = (light = false) => (
    <BookLink
      slug={SLUG}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-serif text-sm uppercase tracking-widest transition-all ${
        light
          ? "bg-[#e7c667] text-[#2b1e16] hover:bg-[#f0d483]"
          : "border border-primary bg-primary text-primary-foreground hover:bg-primary/90"
      }`}
    >
      {t("reserveYourPlace")}
      <ArrowRight className="h-4 w-4" />
    </BookLink>
  )

  return (
    <ModalityShell bg="flammarion.jpg" position="center 30%">
      <CalcomPopupLoader namespace={SLUG} />

      {/* ── Hero: words on the left, the golden sun and constellations in a glowing circle ── */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-[1.1fr_1fr] md:py-24">
          <ScrollReveal>
            <p className="font-serif text-xs uppercase tracking-[0.3em] text-primary md:text-sm">{t("heroEyebrow")}</p>
            <h1 className="mt-4 font-serif text-5xl leading-[1.05] tracking-wide text-foreground md:text-7xl">
              {BRAND.sacredGeometryI}
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground md:text-xl">{t("heroSubtitle")}</p>
            <p className="mt-2 max-w-lg font-serif text-lg italic text-primary">{t("heroTagline")}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {bookButton()}
              <span className="inline-flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                <span className="font-semibold text-primary">{PRICE}</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  {t("duration")}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" />
                  {t("inPerson")}
                </span>
              </span>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="relative mx-auto aspect-square w-full max-w-md">
              <div aria-hidden className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(231,198,103,0.45),transparent_70%)] blur-2xl" />
              <div className="relative h-full w-full overflow-hidden rounded-full border border-primary/30 shadow-[0_30px_80px_-30px_rgba(122,92,15,0.6)]">
                <Image
                  src="/images/art/constellations-ceiling.jpg"
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 768px) 80vw, 28rem"
                  className="object-cover object-[51%_50%]"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Introduction: a big statement beside the explanation ── */}
      <section className="relative py-12 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-[1fr_1.2fr] md:gap-16">
          <ScrollReveal>
            <p className="font-serif text-3xl leading-snug text-foreground md:text-4xl">{t("introLead")}</p>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <div className="space-y-5 border-l-2 border-primary/30 pl-6 text-lg leading-relaxed text-muted-foreground">
              <p>{t("introBody1")}</p>
              <p>{t("introBody2")}</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Inside the workshop: real photos, two wide above three tall ── */}
      <section className="relative py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-6">
          <ScrollReveal>
            <div className="mb-8 max-w-2xl">
              <h2 className="font-serif text-3xl leading-snug text-foreground md:text-4xl">{t("galleryHeading")}</h2>
              <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{t("galleryIntro")}</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-6">
            {LANDSCAPE.map((p, n) => (
              <ScrollReveal key={p.src} delay={n * 0.06} className="col-span-2 md:col-span-3">
                <div className="group relative aspect-[16/10] overflow-hidden rounded-3xl border border-primary/20 shadow-sm">
                  <Image
                    src={p.src}
                    alt={captions[p.i]}
                    fill
                    sizes="(max-width: 768px) 90vw, 36rem"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </ScrollReveal>
            ))}
            {PORTRAIT.map((p, n) => (
              <ScrollReveal
                key={p.src}
                delay={0.12 + n * 0.06}
                className={`md:col-span-2 ${n === PORTRAIT.length - 1 ? "col-span-2" : "col-span-1"}`}
              >
                <div
                  className={`group relative overflow-hidden rounded-3xl border border-primary/20 shadow-sm md:aspect-[3/4] ${
                    n === PORTRAIT.length - 1 ? "aspect-[16/10]" : "aspect-[3/4]"
                  }`}
                >
                  <Image
                    src={p.src}
                    alt={captions[p.i]}
                    fill
                    sizes="(max-width: 768px) 45vw, 24rem"
                    className="object-cover object-[50%_35%] transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why a sacred space: espresso and gold, with the Flammarion engraving ── */}
      <section className="relative py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-6">
          <ScrollReveal>
            <div className="grid items-center gap-10 overflow-hidden rounded-3xl bg-[#2b1e16] p-8 text-[#efe7d7] shadow-[0_30px_70px_-30px_rgba(43,30,22,0.9)] ring-1 ring-[#e7c667]/40 md:grid-cols-[1.4fr_1fr] md:p-12">
              <div>
                <h2 className="font-serif text-3xl leading-snug text-[#f4ecdb] md:text-4xl">{t("whyHeading")}</h2>
                <ul className="mt-7 space-y-4">
                  {why.map((w) => (
                    <li key={w} className="flex gap-3">
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e7c667]/20 text-[#e7c667]">
                        <Check className="h-3 w-3" />
                      </span>
                      <span className="text-lg leading-relaxed text-[#efe7d7]/90">{w}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative mx-auto aspect-square w-full max-w-xs overflow-hidden rounded-full border border-[#e7c667]/50">
                <Image src="/images/art/flammarion.jpg" alt="" fill sizes="20rem" className="object-cover" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── What you'll discover: numbered cards, three above two ── */}
      <section className="relative py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-6">
          <ScrollReveal>
            <h2 className="text-center font-serif text-3xl leading-snug text-foreground md:text-4xl">{t("learnHeading")}</h2>
          </ScrollReveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
            {benefits.map((b, i) => {
              const Icon = ICONS[i % ICONS.length]
              return (
                <ScrollReveal key={b.label} delay={(i % 3) * 0.08} className={`h-full ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}>
                  <div className="group h-full rounded-3xl border border-primary/25 bg-card/90 p-8 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/60">
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-5xl leading-none text-primary/40">{i + 1}</span>
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform duration-300 group-hover:rotate-12">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-2xl text-foreground">{strip(b.label)}</h3>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{b.text}</p>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── How people use it: heading beside the list ── */}
      <section className="relative py-12 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-[1fr_1.2fr] md:gap-16">
          <ScrollReveal>
            <h2 className="font-serif text-3xl leading-snug text-foreground md:text-4xl">{t("usesHeading")}</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <ul className="space-y-4">
              {uses.map((u) => (
                <li key={u} className="flex gap-4">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-lg leading-relaxed text-foreground">{u}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      {/* ── The masters who studied it ── */}
      <section className="relative py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-6">
          <ScrollReveal>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-serif text-3xl leading-snug text-foreground md:text-4xl">{t("mastersHeading")}</h2>
              <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{t("mastersIntro")}</p>
            </div>
          </ScrollReveal>
          <ul className="-mx-6 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
            {masters.map((m, i) => (
              <li key={m.name} className="w-[78%] shrink-0 snap-center sm:w-[45%] md:w-auto">
                <ScrollReveal delay={i * 0.06} className="h-full">
                  <div className="h-full rounded-3xl border border-primary/25 bg-card/90 p-7 text-center shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/60">
                    {m.name.startsWith("Leonard") ? (
                      <div className="relative mx-auto mb-4 h-20 w-20 overflow-hidden rounded-full border border-primary/30">
                        <Image src="/images/art/vitruvian-man.jpg" alt="" fill sizes="80px" className="object-cover" />
                      </div>
                    ) : (
                      <span className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-primary/30 bg-primary/5 font-serif text-3xl text-primary">
                        {["△", "◯", "✦", "☉"][i % 4]}
                      </span>
                    )}
                    <p className="font-serif text-xl text-foreground">{m.name}</p>
                    <p className="text-xs uppercase tracking-[0.2em] text-primary">{m.era}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.text}</p>
                  </div>
                </ScrollReveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── What to expect: Diana and Radu beside the list ── */}
      <section className="relative py-12 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-[1fr_1.2fr] md:gap-16">
          <ScrollReveal>
            <h2 className="font-serif text-3xl leading-snug text-foreground md:text-4xl">{t("expectHeading")}</h2>
            <div className="mt-6 flex -space-x-3">
              <Image
                src="/images/diana-smiling-avatar.jpg"
                alt="Diana Coman"
                width={112}
                height={112}
                className="h-24 w-24 rounded-full border-2 border-primary/50 object-cover"
              />
              <Image
                src="/images/Radu2.jpg"
                alt="Radu Coman"
                width={112}
                height={112}
                className="h-24 w-24 rounded-full border-2 border-primary/50 object-cover object-[50%_35%]"
              />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <ul className="space-y-4">
              {expect.map((e) => (
                <li key={e} className="flex gap-4">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-lg leading-relaxed text-foreground">{e}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Booking: an espresso card beside the next dates ── */}
      <section id="inscriere-eveniment" className="relative scroll-mt-24 py-12 md:py-16">
        <div className="mx-auto grid max-w-5xl items-center gap-6 px-6 md:grid-cols-2">
          <ScrollReveal className="h-full">
            <div className="flex h-full flex-col justify-center rounded-3xl bg-[#2b1e16] p-8 text-center text-[#f4ecdb] shadow-[0_30px_70px_-30px_rgba(43,30,22,0.9)] ring-1 ring-[#e7c667]/50 md:p-10">
              <p className="text-xs uppercase tracking-[0.25em] text-[#e7c667]">{BRAND.sacredGeometryI}</p>
              <h2 className="mt-3 font-serif text-3xl leading-snug">{t("bookingTitle")}</h2>
              <p className="mt-5 font-serif text-5xl text-[#e7c667]">{PRICE}</p>
              <p className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[#efe7d7]/75">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  {t("duration")}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" />
                  {t("inPerson")}
                </span>
              </p>
              <div className="mt-7 flex justify-center">{bookButton(true)}</div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <UpcomingDates slug="sacred-geometry" />
            <p className="mt-5 leading-relaxed text-muted-foreground">{t("bookingNote")}</p>
          </ScrollReveal>
        </div>
        <div className="mt-10 flex flex-col items-center gap-3 px-6 text-center">
          <p className="text-muted-foreground">{tModality("askQuestion")}</p>
          <WhatsAppButton text={inquiry} />
        </div>
      </section>

      <ModalityFaq items={faq} disclaimer={false} />

      <SacredGeometrySeriesLinks current="sacred-geometry" />
    </ModalityShell>
  )
}
