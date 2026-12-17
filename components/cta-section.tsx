"use client"

import { useTranslations } from "next-intl"
import { FREE_CALL } from "@/lib/cal"
import { BookLink } from "./book-link"
import { waLink } from "./modality"

export function CTASection() {
  const t = useTranslations("CTA")
  const shared = useTranslations()

  return (
    <section id="apply" className="alchemy-dragon text-[#fbf6ee]">
      <div className="alchemy-wrap max-w-[1184px]">
        <h2 className="max-w-[640px] font-serif text-[clamp(3rem,6.5vw,5rem)] leading-none font-medium lg:max-w-[min(50vw,640px)]">
          {t("heading")}
        </h2>
        <p className="mt-[22px] text-[19px] leading-[1.65] text-[#e9d9bd]">{t("invitation")}</p>
        <p className="mt-4 max-w-[520px] text-[19px] leading-[1.65] text-[#e9d9bd]">{t("body")}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3.5 text-lg">
          <BookLink slug={FREE_CALL.namespace} className="alchemy-button px-[30px] py-[18px]">
            {shared("Header.freeCall")}
          </BookLink>
          <a href={waLink(shared("Hero.inquiry"))} target="_blank" rel="noopener noreferrer" className="alchemy-link px-2.5 py-[18px] text-gold-light">
            {t("message")}
          </a>
        </div>
      </div>
    </section>
  )
}
