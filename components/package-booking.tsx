import { ArrowRight } from "lucide-react"
import { useTranslations } from "next-intl"
import { BookLink } from "./book-link"

export function PackageBooking({
  slug,
  name,
  firstSession,
  dark,
}: {
  slug: string
  name: string
  firstSession: string
  dark: boolean
}) {
  const t = useTranslations("PackageBooking")

  return (
    <div className="mt-auto pt-6">
      <p className="font-semibold">{t("firstSession", { session: firstSession })}</p>
      <p className={`mt-2 mb-4 text-sm leading-relaxed ${dark ? "text-[#efe7d7]" : "text-muted-foreground"}`}>
        {t("paymentNote")}
      </p>
      <BookLink
        slug={slug}
        className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-center font-serif text-sm uppercase tracking-widest transition-all ${
          dark
            ? "bg-[#e7c667] text-[#2b1e16] hover:bg-[#f0d483]"
            : "border border-primary bg-primary text-primary-foreground hover:bg-primary/90"
        }`}
      >
        {t("bookAndPay")}
        <span className="sr-only">: {name}</span>
        <ArrowRight className="pointer-events-none h-4 w-4 shrink-0" />
      </BookLink>
    </div>
  )
}
