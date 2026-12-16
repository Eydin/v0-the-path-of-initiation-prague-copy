"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { ChevronDown, HeartHandshake, Pause, Play, Sparkles, Video } from "lucide-react"
import { useTranslations } from "next-intl"
import { useAutoplay } from "@/hooks/use-autoplay"
import { useIsMobile } from "@/hooks/use-mobile"
import { BookLink } from "@/components/book-link"
import { FREE_CALL } from "@/lib/cal"

export function HeroSection() {
  const isMobile = useIsMobile()
  const t = useTranslations("Hero")
  const a11y = useTranslations("Accessibility")
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useAutoplay()

  useEffect(() => {
    const video = videoRef.current
    if (!video || !playing) return
    let timer: number | undefined
    const play = () => {
      video.play().catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return
        console.warn("Background video could not play", error)
        setPlaying(false)
      })
    }
    const replay = () => { timer = window.setTimeout(play, 30000) }
    video.addEventListener("ended", replay)
    play()
    return () => {
      window.clearTimeout(timer)
      video.removeEventListener("ended", replay)
      video.pause()
    }
  }, [playing, setPlaying])

  return (
    <section
      id="story"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <video
        ref={videoRef}
        aria-hidden="true"
        src="/videos/Dragon-v3.mp4"
        preload="metadata"
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: isMobile ? '75% center' : 'center' }}
      />
      {/* veil — two layers so the dragon stays visible: a light wash over the whole video, plus a soft
          glow right behind the text block (strong in the middle, fading to clear at the edges) that keeps
          the headline and paragraphs readable. */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/35 via-background/15 to-background/55" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 67% at 50% 50%, color-mix(in oklab, var(--background) 92%, transparent) 0%, color-mix(in oklab, var(--background) 82%, transparent) 58%, transparent 100%)",
        }}
      />

      <div className="hero-copy relative z-10 mx-auto max-w-5xl px-6 pt-28 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.25, 0.4, 0.25, 1] }}
          className="mb-8"
        >
          <div className="mx-auto mb-6 h-px w-24 bg-primary/60" />
          <p className="mb-4 font-serif text-sm tracking-[0.4em] text-primary uppercase">
            {t("location")}
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
          className="mb-6 font-serif text-4xl leading-tight tracking-wide text-foreground md:text-6xl lg:text-7xl text-balance"
        >
          {t("titleLine1")}
          <br />
          <span className="text-primary">{t("titleLine2")}</span>
        </motion.h1>

        {/* plain one-line answer to "what is this?" */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
          className="mx-auto mb-8 max-w-3xl font-serif text-xl leading-snug text-foreground text-balance md:text-2xl"
        >
          {t("subtitle")}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
          className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-foreground"
        >
          {t("intro")}
        </motion.p>

        {/* two doors: the two reasons people arrive */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
        >
          <div className="flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
            <a
              href="#healing"
              className="inline-flex items-center justify-center gap-3 rounded border border-primary bg-primary px-8 py-4 font-serif text-sm tracking-widest text-primary-foreground uppercase transition-all hover:bg-primary/90"
            >
              <HeartHandshake className="h-4 w-4" />
              {t("doorHealing")}
            </a>
            <a
              href="#first-steps"
              className="inline-flex items-center justify-center gap-3 rounded border border-[#6e1426] bg-[#6e1426] text-[#fbf6ec] hover:bg-[#85192f] px-8 py-4 font-serif text-sm tracking-widest uppercase transition-all"
            >
              <Sparkles className="h-4 w-4" />
              {t("doorLearn")}
            </a>
          </div>
          <BookLink
            slug={FREE_CALL.namespace}
            className="mx-auto mt-6 block w-fit max-w-xs rounded-sm bg-background/95 px-4 py-2 text-center text-sm font-semibold text-primary underline underline-offset-4 hover:text-gold-light sm:max-w-none"
          >
            <Video className="mr-2 inline h-4 w-4 align-[-3px]" />
            {t("askLink")}
          </BookLink>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={() => setPlaying(!playing)}
        aria-label={a11y(playing ? "pauseVideo" : "playVideo")}
        className="absolute bottom-6 left-6 z-10 flex size-11 items-center justify-center rounded-full bg-[#0c1226]/90 text-white"
      >
        {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
      </button>
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="hero-chevron absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ChevronDown className="h-6 w-6 animate-bounce text-primary" />
      </motion.div>
    </section>
  )
}
