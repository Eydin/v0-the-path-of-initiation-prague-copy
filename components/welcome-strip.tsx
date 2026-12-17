"use client"

import Image from "next/image"
import { useState, type ReactNode } from "react"
import { useTranslations } from "next-intl"

export function GuidePortraits({ hero = false }: { hero?: boolean }) {
  const t = useTranslations("Welcome")

  return (
    <>
      {["Diana", "Radu"].map((name) => (
        <figure key={name} className="min-w-0 flex-1 text-center">
          <div className={`relative aspect-square overflow-hidden rounded-full ${
            hero ? "ring-[5px] ring-[#28160e]/90 outline outline-offset-[5px] outline-gold" : "outline-[1.5px] outline-offset-[7px] outline-[#c9a24a]"
          }`}>
            <Image
              src={`/images/prague-home/${name.toLowerCase()}.jpg`}
              alt={hero ? "" : t(name === "Diana" ? "dianaAlt" : "raduAlt")}
              fill
              loading={hero ? "eager" : "lazy"}
              sizes={hero ? "(min-width: 1024px) min(13.4vw, 206px), 110px" : "(min-width: 1088px) 25vw, 45vw"}
              className={`object-cover ${name === "Diana" ? "scale-120 object-[center_41%]" : "object-top"}`}
            />
          </div>
          <figcaption className={`font-serif text-xl font-semibold ${hero ? "mt-3 leading-[1.1] lg:mt-4 lg:text-[min(2.3vw,28px)]" : "mt-5 sm:text-[26px]"}`}>
            {name} Coman
          </figcaption>
        </figure>
      ))}
    </>
  )
}

export function WelcomeStrip({ children }: { children: ReactNode }) {
  const t = useTranslations("Welcome")
  const [expanded, setExpanded] = useState(false)

  return (
    <section id="guide" className="alchemy-wrap alchemy-section lg:pb-[90px]">
      <div className="flex flex-wrap items-center gap-10 lg:gap-16">
        <div className="flex min-w-0 flex-[1_1_540px] gap-6 p-2.5 sm:gap-9">
          <GuidePortraits />
        </div>
        <div className="max-w-[540px] flex-[1_1_420px]">
          <h2 className="alchemy-title">{t("heading")}</h2>
          <p className="alchemy-body mt-[22px] leading-[1.7]">{t("body1")}</p>
          <p className="alchemy-body mt-4 leading-[1.7]">{t("body2")}</p>
          <p className="alchemy-body mt-4 leading-[1.7]">{t("certified")}</p>
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls="guide-bios"
            onClick={() => setExpanded(!expanded)}
            className="alchemy-link mt-6 cursor-pointer text-[17px]"
          >
            {expanded ? t("collapse") : t("link")}
          </button>
        </div>
      </div>
      <div hidden={!expanded} id="guide-bios" className="home-cream alchemy-extra">{children}</div>
    </section>
  )
}
