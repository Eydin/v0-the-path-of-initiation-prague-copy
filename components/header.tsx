"use client"

import { motion } from "framer-motion"
import { Menu, ChevronDown } from "lucide-react"
import { useState, type ComponentPropsWithoutRef } from "react"
import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import { BRAND } from "@/lib/brand-names"
import { LocaleSwitcher } from "@/components/locale-switcher"

function MenuLink({ href, ...props }: ComponentPropsWithoutRef<"a"> & { href: string }) {
  return href.startsWith("https://") ? <a href={href} {...props} /> : <Link href={href} {...props} />
}

function DropdownLink({ label, items }: { label: string; items: { href: string; label: string }[] }) {
  return (
    <div className="group relative">
      <button className="flex items-center gap-1 text-sm tracking-wide text-muted-foreground transition-colors hover:text-primary">
        {label}
        <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
      </button>
      {/* hover bridge + panel */}
      <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
        <div className="w-64 border border-border/60 bg-background/95 p-2 shadow-2xl backdrop-blur-md">
          {items.map((item) => (
            <MenuLink
              key={item.href}
              href={item.href}
              className="block px-4 py-2.5 text-sm tracking-wide text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
            >
              {item.label}
            </MenuLink>
          ))}
        </div>
      </div>
    </div>
  )
}

export function Header() {
  const t = useTranslations("Header")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const activations = [
    { href: "/life-activation", label: BRAND.lifeActivation },
    { href: "/full-spirit-activation", label: BRAND.fullSpiritActivation },
    { href: "/empower-thyself", label: BRAND.empowerThyself },
    { href: "/healers-academy", label: BRAND.healersAcademy },
    { href: "/ritual-master", label: BRAND.ritualMaster },
    { href: "/keys-of-the-ancients", label: t("nav.keysOfTheAncients") },
    { href: "/kabbalah-ascension", label: t("nav.kabbalahAscension") },
  ]

  const healing = [
    { href: "/healings", label: t("nav.healings") },
    { href: "/specialty-healings", label: t("nav.specialtyHealings") },
    { href: "/healing-packages", label: t("nav.healingPackages") },
  ]

  const workshops = [
    { href: "/workshops", label: t("nav.workshops") },
    { href: "/meditation-and-prayer", label: t("nav.meditationPrayer") },
  ]

  const aboutLinks = [
    { href: "/our-mission", label: t("nav.mission") },
    { href: "https://thepathofinitiationprague.com/#guide", label: t("nav.guide") },
    { href: "/lineage", label: t("nav.lineage") },
    { href: "/testimonials", label: t("nav.testimonials") },
    { href: "/certifications", label: t("nav.certifications") },
    { href: "/community", label: t("nav.community") },
  ]

  const simpleLinks = [
    { href: "/calendar", label: t("nav.calendar") },
    { href: "/blog", label: t("nav.blog") },
  ]

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex flex-col leading-none">
          <span className="font-serif text-xs tracking-[0.3em] text-primary">THE</span>
          <span className="font-serif text-sm tracking-[0.2em] text-primary">PATH OF</span>
          <span className="font-serif text-xs tracking-[0.3em] text-brown-light">INITIATION</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex">
          <DropdownLink label={t("activationsGroup")} items={activations} />
          <Link href="/packages" className="text-sm tracking-wide text-muted-foreground transition-colors hover:text-primary">
            {t("nav.packages")}
          </Link>
          <DropdownLink label={t("healingGroup")} items={healing} />
          <DropdownLink label={t("workshopsGroup")} items={workshops} />
          <DropdownLink label={t("aboutGroup")} items={aboutLinks} />
          {simpleLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm tracking-wide text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
          <LocaleSwitcher />
          <Link
            href="/life-activation"
            className="border border-primary bg-primary/10 px-5 py-2 font-serif text-sm tracking-wide text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            {t("beginJourney")}
          </Link>
        </nav>

        {/* Mobile Header Controls */}
        <div className="flex shrink-0 items-center gap-4 lg:hidden">
          <LocaleSwitcher />
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Menu">
            <Menu className="h-6 w-6 text-primary" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <motion.nav
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="max-h-[80vh] overflow-y-auto border-t border-border/40 bg-background/95 px-6 py-5 lg:hidden"
        >
          <div className="flex flex-col gap-5">
            <div>
              <p className="mb-2 font-serif text-xs uppercase tracking-[0.3em] text-primary">{t("activationsGroup")}</p>
              <div className="flex flex-col gap-2.5 pl-1">
                {activations.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm tracking-wide text-muted-foreground transition-colors hover:text-primary"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/packages"
              className="font-serif text-xs uppercase tracking-[0.3em] text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t("nav.packages")}
            </Link>
            <div>
              <p className="mb-2 font-serif text-xs uppercase tracking-[0.3em] text-primary">{t("healingGroup")}</p>
              <div className="flex flex-col gap-2.5 pl-1">
                {healing.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm tracking-wide text-muted-foreground transition-colors hover:text-primary"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 font-serif text-xs uppercase tracking-[0.3em] text-primary">{t("workshopsGroup")}</p>
              <div className="flex flex-col gap-2.5 pl-1">
                {workshops.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm tracking-wide text-muted-foreground transition-colors hover:text-primary"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 font-serif text-xs uppercase tracking-[0.3em] text-primary">{t("aboutGroup")}</p>
              <div className="flex flex-col gap-2.5 pl-1">
                {aboutLinks.map((link) => (
                  <MenuLink
                    key={link.href}
                    href={link.href}
                    className="text-sm tracking-wide text-muted-foreground transition-colors hover:text-primary"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </MenuLink>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-2.5 border-t border-border/40 pt-4">
              {simpleLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm tracking-wide text-muted-foreground transition-colors hover:text-primary"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-3 border-t border-border/40 pt-4">
              <Link
                href="/life-activation"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-1 inline-block border border-primary bg-primary/10 px-5 py-2 text-center font-serif text-sm tracking-wide text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                {t("beginJourney")}
              </Link>
            </div>
          </div>
        </motion.nav>
      )}
    </motion.header>
  )
}
