"use client"

import Image from "next/image"
import { useState, type ReactNode } from "react"
import { Play } from "lucide-react"
import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"

function JourneyVideo({ title, src, poster }: { title: string; src: string; poster: string }) {
  const t = useTranslations("Facts")
  const a11y = useTranslations("Accessibility")
  const documentary = t("documentary")
  const [playing, setPlaying] = useState(false)
  const frameClass = "aspect-video min-h-44 w-full overflow-hidden rounded-[28px] bg-[#1e120a]"

  if (playing) {
    return (
      <iframe
        className={frameClass}
        src={`${src}&autoplay=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    )
  }
  return (
    <button
      type="button"
      aria-label={a11y("playFilm", { title: `${documentary} ${title}` })}
      onClick={() => setPlaying(true)}
      className={`${frameClass} @container group relative flex cursor-pointer flex-col text-left text-[#fbf6ee]`}
    >
      <Image src={poster} alt="" fill sizes="(min-width: 800px) 50vw, 100vw" className="object-cover object-[center_40%]" />
      <span className="absolute inset-0 bg-linear-to-b from-[#1e120a]/15 via-[#1e120a]/70 to-[#1e120a]/95 @xs:via-[#1e120a]/50" />
      <span className="relative m-auto flex size-[clamp(2.75rem,13.5cqw,5.25rem)] shrink-0 items-center justify-center rounded-full bg-[#fbf6ee]/90 text-[#3a2314] transition-colors group-hover:bg-gold @xs:translate-y-[40%]">
        <Play aria-hidden className="size-2/5 fill-current stroke-none" />
      </span>
      <span className="relative flex w-full items-center gap-2.5 px-[4.8cqw] pb-[4.5cqw] @sm:gap-4">
        <Image src="/images/prague-home/mms-emblem.png" alt="" width={171} height={180} className="h-auto w-[clamp(2rem,9cqw,3.5rem)] shrink-0" />
        <span>
          <span className="block text-[clamp(0.75rem,2.6cqw,1rem)] leading-tight font-bold text-gold-light">{documentary}</span>{" "}
          <span className="mt-1 block font-serif text-[clamp(1.125rem,5.4cqw,2rem)] leading-[1.1] font-semibold">{title}</span>
        </span>
      </span>
    </button>
  )
}

export function FactsSection({ children }: { children: ReactNode }) {
  const t = useTranslations("Facts")
  return (
    <>
      <section id="facts" className="alchemy-section alchemy-lineage text-center text-[#fbf6ee] lg:py-[110px]">
        <div className="alchemy-wrap max-w-[1184px]">
          <h2 className="alchemy-title">{t("heading")}</h2>
          <p className="alchemy-body mx-auto mt-5 max-w-[660px] leading-[1.7] text-[#d9d3e6]">{t("intro")}</p>
          <p className="alchemy-body mx-auto mt-4 max-w-[660px] leading-[1.7] text-[#d9d3e6]">{t("tradition")}</p>
          <ul className="mx-auto mt-14 grid max-w-[900px] gap-8 md:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <li key={i}>
                <p className={`grid place-items-center font-serif leading-none font-medium text-balance text-gold md:min-h-[72px] ${i === 2 ? "text-[36px]" : "text-[72px]"}`}>
                  {t(`stats.${i}.number`)}
                </p>
                <p className="mt-2.5 text-[#d9d3e6]">{t(`stats.${i}.label`)}</p>
              </li>
            ))}
          </ul>
          <details className="mt-12">
            <summary className="alchemy-link mx-auto w-fit text-[17px] text-gold">{t("hall")}</summary>
            <div className="alchemy-extra home-cream">{children}</div>
          </details>
        </div>
      </section>

      <div className="alchemy-section alchemy-story text-[#f4ecdb] lg:py-[130px]">
        <figure className="alchemy-wrap flex max-w-[1280px] flex-col items-end">
          <blockquote className="max-w-[640px] font-[family-name:var(--font-marcellus)] text-[clamp(1.625rem,3.5vw,2.5rem)] leading-[1.3]">
            <Link href="/testimonials#maria-testimonial">&ldquo;{t("testimonials.0.quote")}&rdquo;</Link>
          </blockquote>
          <figcaption className="mt-6 w-full max-w-[640px] text-lg text-gold">{t("testimonials.0.author")}</figcaption>
        </figure>
      </div>

      <section className="alchemy-section bg-[#f4ead9]">
        <div className="alchemy-wrap">
          <h2 className="alchemy-title lg:text-[52px]">{t("found")}</h2>
          <div className="mt-10 grid max-w-[1040px] gap-12 md:grid-cols-2">
            {[1, 2].map((i) => (
              <figure key={i}>
                <blockquote className="font-serif text-[27px] leading-[1.35] font-medium italic">
                  <Link href={i === 1 ? "/testimonials#ana-testimonial" : "/testimonials"} className="hover:text-primary">
                    &ldquo;{t(`testimonials.${i}.quote`)}&rdquo;
                  </Link>
                </blockquote>
                <figcaption className="mt-3.5 text-[15px] font-bold text-primary">{t(`testimonials.${i}.author`)}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-[52px] grid gap-7 md:grid-cols-2">
            <JourneyVideo
              title={t("empowermentFilm")}
              src="https://www.youtube-nocookie.com/embed/D9ZjXcB7F8M?list=PLSD4KZaT2V28fsaxAMPFaa3d26y0KAiEv"
              poster="/images/prague-home/milky-way.jpg"
            />
            <JourneyVideo
              title={t("purposeFilm")}
              src="https://www.youtube-nocookie.com/embed/6ExvXGtInoc?list=PLSD4KZaT2V28fsaxAMPFaa3d26y0KAiEv&index=10"
              poster="/images/prague-home/purpose.jpg"
            />
          </div>
          <Link href="/testimonials" className="alchemy-link mt-[30px] inline-block">{t("wallOfLove")}</Link>
        </div>
      </section>
    </>
  )
}
