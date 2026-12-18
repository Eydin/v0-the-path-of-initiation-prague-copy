import Image from "next/image"
import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import { BRAND } from "@/lib/brand-names"
import { AWAKENING_PRICE } from "@/lib/healings"
import { LIFE_ACTIVATION_PRICE } from "@/lib/session-pricing"
import { SessionOfferPrice } from "./session-offer"
import { SCHEDULE } from "@/lib/schedule"
import { BookLink } from "./book-link"

export function WaysToBegin() {
  const t = useTranslations("WaysToBegin")
  const shared = useTranslations()
  const offers = [
    { slug: "healings", key: "healing", image: "crystals", title: t("healing.title"), when: t("appointment") },
    { slug: "spiritual-intuition", key: "intuition", image: "intuition", title: shared("Header.nav.spiritualIntuition"), when: shared("CalendarPage.categories.Workshop") },
    { slug: "astral-travel", key: "astral", image: "milky-way", title: shared("Header.nav.astralTravel"), when: shared("CalendarPage.categories.Workshop") },
    { slug: "empower-thyself", key: "initiation", image: "altar", title: BRAND.empowerThyself, when: t("twoDays") },
  ]

  return (
    <>
      <section id="first-steps" className="alchemy-section bg-linear-to-b from-[#f1e0b8] to-[#e6cc96] lg:py-[110px]">
        <div className="alchemy-wrap">
          <div className="grid gap-5 lg:grid-cols-[1fr_1.7fr] lg:gap-12 xl:gap-16">
            <div>
              <h2 className="alchemy-title text-balance">{t("heading")}</h2>
              <p className="mt-[18px] text-xl leading-normal text-balance text-muted-foreground lg:text-[22px]">
                {t("introQuestion")}
              </p>
            </div>
            <div className="alchemy-body space-y-4 text-pretty lg:pt-1">
              <p>{t.rich("intro", { strong: (chunks) => <strong className="whitespace-nowrap">{chunks}</strong> })}</p>
              <p>{t("introAlternatives")}</p>
            </div>
          </div>
          <article className="relative mt-16 grid rounded-[36px] border border-gold/40 bg-[#3a2314] text-[#fbf6ee] lg:grid-cols-2">
            <div className="relative aspect-video overflow-hidden rounded-t-[35px] lg:aspect-auto lg:min-h-[380px] lg:rounded-tr-none lg:rounded-bl-[35px]">
              <Image src="/images/prague-home/life-activation.jpg" alt={t("activationAlt")} fill sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" />
            </div>
            <div className="flex min-w-0 flex-col justify-center px-6 py-8 sm:p-12 lg:pt-16">
              <h3 className="alchemy-title lg:text-[52px]">{BRAND.lifeActivation}</h3>
              <p className="alchemy-body mt-[18px] text-[#ecdfc8]">{t("activationBody")}</p>
              <p className="mt-[22px] text-[#ecdfc8]">{t("activationMeta")}</p>
              <p className="mt-3"><SessionOfferPrice offer={LIFE_ACTIVATION_PRICE} featured /></p>
              <div className="mt-[30px] flex flex-wrap items-center gap-3">
                <BookLink slug="life-activation" className="alchemy-button">{shared("CTA.bookLifeActivation")}</BookLink>
                <Link href="/life-activation" className="alchemy-link px-2 py-[15px] text-gold-light">
                  {t("readMore")}<span className="sr-only">: {BRAND.lifeActivation}</span>
                </Link>
              </div>
            </div>
          </article>
          <div className="mt-7 grid gap-6 sm:grid-cols-2 min-[76rem]:grid-cols-4">
            {offers.map(({ slug, key, image, title, when }) => (
              <Link
                key={slug}
                id={slug === "healings" ? "healing" : undefined}
                href={`/${slug}`}
                className="group flex flex-col overflow-hidden rounded-[28px] border border-[#ead9bf] bg-[#fffdf8] transition-shadow hover:shadow-lg"
              >
                <div className="relative h-[200px]">
                  <Image src={`/images/prague-home/${image}.jpg`} alt={t(`${key}.alt`)} fill sizes="(min-width: 76rem) 25vw, (min-width: 40rem) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col gap-2.5 p-[26px] pb-7">
                  <h3 className="font-serif text-[32px] leading-[1.1] font-semibold group-hover:text-primary">{title}</h3>
                  <p className="flex-1 leading-[1.6] text-muted-foreground">{t(`${key}.body`)}</p>
                  <p className="mt-1.5 text-[15px] font-bold text-primary">{when}</p>
                  <p className="text-[15px] text-muted-foreground">
                    {slug === "healings" ? t("from", { price: AWAKENING_PRICE }) : SCHEDULE.find((c) => c.slug === slug)?.price}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="alchemy-section alchemy-effects text-center text-[#fbf6ee] lg:py-[130px]">
        <div className="alchemy-wrap max-w-[1184px]">
          <h2 className="alchemy-title lg:text-[52px]">{t("effectsHeading")}</h2>
          <ul className="mt-11 grid gap-7 font-serif text-[clamp(2rem,4vw,2.5rem)] font-medium text-gold-light sm:grid-cols-2 lg:grid-cols-4">
            {[0, 1, 2, 3].map((i) => <li key={i}>{t(`effects.${i}`)}</li>)}
          </ul>
          <p className="alchemy-body mx-auto mt-9 max-w-[620px] text-[#d9d3e6]">{t("effectsNote")}</p>
        </div>
      </section>
    </>
  )
}
