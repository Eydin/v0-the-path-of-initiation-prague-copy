import { useTranslations } from "next-intl"
import type { SessionOffer } from "@/lib/session-pricing"

export function SessionOfferPrice({ offer }: { offer: SessionOffer }) {
  const t = useTranslations("SessionOffer")

  return (
    <span className="inline-flex max-w-full flex-col gap-1.5 align-middle font-sans tracking-normal">
      <span className="w-fit rounded-full border border-current/40 px-3 py-1 text-xs font-semibold leading-snug">
        {t(offer.badgeKey)}
      </span>
      <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="sr-only">{t("regular")}:</span>
        <s className="whitespace-nowrap text-base font-normal line-through decoration-2">
          {offer.regular.toLocaleString("de-DE")} CZK
        </s>
        <strong className="whitespace-nowrap text-xl font-bold">
          <span className="sr-only">{t("current")}: </span>
          {offer.current.toLocaleString("de-DE")} CZK
        </strong>
      </span>
      <span className="text-sm font-normal leading-snug">{t("individualOnly")}</span>
    </span>
  )
}
