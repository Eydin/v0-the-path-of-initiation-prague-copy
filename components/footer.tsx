"use client"

import Image from "next/image"
import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import { BRAND } from "@/lib/brand-names"
import { EmailContactButton } from "@/components/email-contact-button"
import { waLink } from "@/components/modality"

export function Footer() {
  const t = useTranslations("Footer")
  const tNav = useTranslations("Header")
  const tHero = useTranslations("Hero")

  const activations = [
    { href: "/life-activation", label: BRAND.lifeActivation },
    { href: "/full-spirit-activation", label: BRAND.fullSpiritActivation },
    { href: "/empower-thyself", label: BRAND.empowerThyself },
    { href: "/healers-academy", label: BRAND.healersAcademy },
    { href: "/ritual-master", label: BRAND.ritualMaster },
  ]

  const healing = [
    { href: "/aura-healing", label: t("auraHealing") },
    { href: "/sacred-geometry", label: BRAND.sacredGeometryI },
    { href: "/astral-travel", label: tNav("nav.astralTravel") },
    { href: "/spiritual-intuition", label: tNav("nav.spiritualIntuition") },
    { href: "/seven-mystery-schools", label: tNav("nav.sevenMysterySchools") },
    { href: "/stress-management", label: tNav("nav.stressManagement") },
  ]

  return (
    <footer className="border-t border-border/40 bg-background py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-5">
            <div className="flex flex-col leading-none">
              <span className="font-serif text-xs tracking-[0.3em] text-primary">THE</span>
              <span className="font-serif text-sm tracking-[0.2em] text-primary">PATH OF</span>
              <span className="font-serif text-xs tracking-[0.3em] text-brown-light">INITIATION</span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{t("tagline")}</p>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">{t("location")}</p>
          </div>

          {/* Activations */}
          <div>
            <p className="mb-4 font-serif text-xs uppercase tracking-[0.3em] text-primary">{tNav("activationsGroup")}</p>
            <div className="flex flex-col gap-2.5">
              {activations.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Healing */}
          <div>
            <p className="mb-4 font-serif text-xs uppercase tracking-[0.3em] text-primary">{tNav("healingWorkshopsGroup")}</p>
            <div className="flex flex-col gap-2.5">
              {healing.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div id="contact" className="scroll-mt-24">
            <p className="mb-4 font-serif text-xs uppercase tracking-[0.3em] text-primary">{t("contact")}</p>
            <div className="flex flex-col gap-2.5">
              <a
                href={waLink(tHero("inquiry"))}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                {t("whatsapp")}
              </a>
              <a
                href="https://www.facebook.com/radu.coman.338"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                {t("facebook")}
              </a>
              <EmailContactButton className="text-left text-sm text-muted-foreground transition-colors hover:text-primary">
                radu@thepathofinitiationprague.com
              </EmailContactButton>
              <Link href="/certifications" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                {tNav("nav.certifications")}
              </Link>
              <Link href="/testimonials" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                {tNav("nav.testimonials")}
              </Link>
              <Link href="/blog" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                {tNav("nav.blog")}
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="https://modernmysteryschoolint.com/certified-professionals/"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full max-w-[260px] transition hover:opacity-80"
          >
            <Image
              src="/images/certified-by-mms-new.png"
              alt={t("certifiedAlt")}
              width={260}
              height={104}
              style={{ width: "100%", height: "auto" }}
            />
          </a>
        </div>

        <div className="mt-14 flex flex-col items-center gap-3 border-t border-border/60 pt-6 sm:flex-row sm:justify-between sm:pr-20 lg:pr-32">
          <p className="text-xs text-muted-foreground">
            {t("copyright", { year: new Date().getFullYear() })}
          </p>
          <div className="flex flex-wrap justify-center gap-5">
            <Link href="/privacy-policy" className="text-xs text-muted-foreground transition-colors hover:text-primary">
              {t("privacyPolicy")}
            </Link>
            <Link href="/terms-and-conditions" className="text-xs text-muted-foreground transition-colors hover:text-primary">
              {t("terms")}
            </Link>
            <Link href="/withdraw-from-contract" className="text-xs text-muted-foreground transition-colors hover:text-primary">
              {t("withdrawFromContract")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
