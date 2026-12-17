"use client"

import Image from "next/image"
import { Pause, Play } from "lucide-react"
import { useTranslations } from "next-intl"
import { BookLink } from "@/components/book-link"
import { GuidePortraits } from "@/components/welcome-strip"
import { useAutoplay } from "@/hooks/use-autoplay"
import { FREE_CALL } from "@/lib/cal"

export function HeroSection() {
  const t = useTranslations("Hero")
  const shared = useTranslations()
  const a11y = useTranslations("Accessibility")
  const [playing, setPlaying] = useAutoplay()

  return (
    <section id="story" className="alchemy-hero relative isolate overflow-hidden text-[#fbf6ee]">
      <Image src="/images/prague-home/prague.jpg" alt="" fill priority className="-z-20 object-cover object-[54%_8%]" />
      <svg aria-hidden className="alchemy-seal text-gold" viewBox="0 0 760 760" fill="none" stroke="currentColor">
        <g strokeWidth="1.2" opacity=".55" style={{ animationPlayState: playing ? "running" : "paused" }}>
          <circle cx="380" cy="380" r="370" />
          <circle cx="380" cy="380" r="352" strokeDasharray="2 9" />
          <polygon points="380,40 674,550 86,550" />
          <rect x="200" y="200" width="360" height="360" transform="rotate(45 380 380)" />
          <circle cx="380" cy="380" r="196" />
          <circle cx="380" cy="380" r="8" fill="currentColor" />
        </g>
      </svg>

      <div className="alchemy-wrap relative">
        <div className="max-w-[640px] lg:max-w-[min(54vw,640px)]">
          <p className="mb-[18px] font-bold text-gold-light">{t("eyebrow")}</p>
          <h1 className="font-serif text-[clamp(2.125rem,15vw,3rem)] leading-[0.98] font-medium tracking-[-1px] sm:text-[clamp(3rem,7vw,5.25rem)]">
            {t("title")}
          </h1>
          <p className="mt-7 max-w-[560px] text-lg leading-[1.6] text-[#f3e7d2] sm:text-xl sm:leading-[1.6]">
            {t("subtitle")}
          </p>
          <div className="mt-[38px] flex flex-wrap gap-3.5 text-[17px] font-bold">
            <a href="#healing" className="alchemy-button px-7 py-[18px]">{t("doorHealing")}</a>
            <a href="#first-steps" className="rounded-full border-[1.5px] border-[#fbf6ee]/70 px-[27px] py-[17px] text-center transition-colors hover:bg-white/10">
              {t("doorLearn")}
            </a>
          </div>
          <p className="mt-[26px] text-[#f3e7d2]">
            {t("unsure")}{" "}
            <BookLink slug={FREE_CALL.namespace} className="alchemy-link text-gold-light">{t("askLink")}</BookLink>
          </p>
        </div>
      </div>
      <a href="#guide" className="alchemy-guides group">
        <GuidePortraits hero />
        <span className="col-span-full text-center text-sm font-bold text-gold-light underline-offset-4 group-hover:underline lg:text-[15px]">
          {shared("Welcome.link")} <span aria-hidden>→</span>
        </span>
      </a>
      <button
        type="button"
        onClick={() => setPlaying(!playing)}
        aria-label={a11y(playing ? "pauseAnimation" : "playAnimation")}
        className="absolute bottom-5 left-[var(--gutter)] flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/30 text-gold-light hover:bg-white/10 motion-reduce:hidden"
      >
        {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
      </button>
    </section>
  )
}
