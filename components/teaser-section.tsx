import { useTranslations } from "next-intl"

export function TeaserSection() {
  const t = useTranslations("Teaser")

  return (
    <section className="alchemy-section bg-[#2a190e] text-[#fbf6ee]">
      <div className="alchemy-wrap grid max-lg:max-w-[50rem] lg:grid-cols-2 lg:gap-x-14">
        <p className="col-span-full mb-3.5 font-bold text-gold">{t("eyebrow")}</p>
        <div className="min-w-0 text-pretty">
          <h2 className="alchemy-title text-balance">{t("heading")}</h2>
          <p className="alchemy-body mt-[22px] leading-[1.7] text-[#e9d9bd]">{t("body1")}</p>
          <p className="alchemy-body mt-4 leading-[1.7] text-[#e9d9bd]">{t("body2")}</p>
          <p className="alchemy-body mt-4 leading-[1.7] text-[#e9d9bd]">{t("body3")}</p>
        </div>
        <div className="mt-10 flex min-w-0 flex-col lg:mt-0">
          <h3 className="font-serif text-[32px] font-semibold">{t("expectedHeading")}</h3>
          <dl className="mt-6 grid grow content-between gap-x-8 gap-y-7 min-[540px]:grid-cols-2 lg:mt-8">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="border-t border-gold/50 pt-4">
                <dt className="font-serif text-[26px] font-semibold text-balance text-gold-light">{t(`expectations.${i}.title`)}</dt>
                <dd className="mt-2 leading-[1.6] text-pretty text-[#e9d9bd] lg:text-[17px]">{t(`expectations.${i}.description`)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
