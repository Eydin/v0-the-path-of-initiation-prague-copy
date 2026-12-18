import { useTranslations } from "next-intl"
import type { SessionOffer } from "@/lib/session-pricing"

export function SessionOfferPrice({ offer, featured = false }: { offer: SessionOffer; featured?: boolean }) {
  const t = useTranslations("SessionOffer")

  return (
    <span className={`inline-flex max-w-full flex-col gap-1.5 align-middle font-sans tracking-normal ${featured ? "text-[#fbf6ee]" : ""}`}>
      <span className={featured
        ? "featured-offer absolute -top-px right-4 z-10 flex max-w-[calc(100%-2rem)] -translate-y-[70%] items-center gap-2 rounded-full bg-[#841F3D] px-5 py-3 text-center text-sm font-extrabold text-[#fff9ed] shadow-[inset_0_0_0_2px_#fff0a2,inset_0_0_9px_#ffad3270,0_0_5px_2px_#ffe868,0_0_15px_5px_#ffba20d9,0_0_29px_6px_#ff970075] sm:right-8 sm:text-base"
        : "w-fit rounded-full border border-current/40 px-3 py-1 text-xs font-semibold leading-snug"
      }>
        {featured && <span aria-hidden="true" className="text-gold-light">✦</span>}
        {t(offer.badgeKey)}
      </span>
      <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="sr-only">{t("regular")}:</span>
        <s className={`whitespace-nowrap line-through decoration-2 ${featured ? "text-xl font-semibold decoration-[#ff4545] sm:text-2xl" : "text-base font-normal"}`}>
          {offer.regular.toLocaleString("de-DE")} CZK
        </s>
        <strong className={`whitespace-nowrap font-bold ${featured ? "text-2xl text-gold sm:text-3xl" : "text-xl"}`}>
          <span className="sr-only">{t("current")}: </span>
          {offer.current.toLocaleString("de-DE")} CZK
        </strong>
      </span>
      <span className="text-sm font-normal leading-snug">{t("individualOnly")}</span>
    </span>
  )
}
