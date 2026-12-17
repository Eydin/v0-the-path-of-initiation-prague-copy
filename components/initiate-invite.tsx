import Image from "next/image"
import type { ReactNode } from "react"
import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"

export function InitiateInvite({ children }: { children: ReactNode }) {
  const t = useTranslations("InitiateInvite")

  return (
    <section id="path" className="alchemy-section bg-[#fffdf8] text-center lg:py-[110px]">
      <div className="alchemy-wrap max-w-[1184px]">
        <h2 className="alchemy-title">{t("heading")}</h2>
        <p className="alchemy-body mx-auto mt-5 max-w-[640px] leading-[1.7]">{t("intro")}</p>
        <div className="mt-16 flex flex-col items-center justify-center gap-10 lg:flex-row lg:gap-14">
          <div className="max-w-[380px] lg:flex-1">
            <h3 className="font-serif text-[40px] leading-[1.1] font-medium">{t("healer")}</h3>
            <p className="mt-3.5 text-[17px] leading-[1.65] text-muted-foreground">{t("healerBody")}</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Image
              src="/images/prague-home/philosophers-stone.png"
              alt=""
              width={240}
              height={240}
              className="size-[min(14.5rem,72vw)] select-none"
            />
            <p className="font-serif text-2xl text-primary italic">{t("center")}</p>
          </div>
          <div className="max-w-[380px] lg:flex-1">
            <h3 className="font-serif text-[40px] leading-[1.1] font-medium">{t("warrior")}</h3>
            <p className="mt-3.5 text-[17px] leading-[1.65] text-muted-foreground">{t("warriorBody")}</p>
          </div>
        </div>
        <div className="mx-auto mt-[72px] max-w-[816px] rounded-[32px] bg-[#3a2314] px-6 py-9 text-[#fbf6ee] sm:px-12 sm:py-11">
          <h3 className="font-serif text-[34px] leading-[1.2] font-medium">{t("begin")}</h3>
          <p className="mt-3.5 text-[17px] leading-[1.65] text-[#e9d9bd]">{t("description")}</p>
          <p className="mt-3.5 text-[17px] font-semibold text-gold-light">{t("included")}</p>
          <Link href="/empower-thyself#inscriere-eveniment" className="alchemy-button mt-[26px] px-[26px]">{t("dates")}</Link>
        </div>
        <details className="mt-7">
          <summary className="alchemy-link mx-auto w-fit">{t("more")}</summary>
          <div className="alchemy-extra home-cream">{children}</div>
        </details>
      </div>
    </section>
  )
}
