"use client"

import { Menu } from "lucide-react"
import { useEffect, useId, useRef, useState } from "react"
import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import { BRAND } from "@/lib/brand-names"
import { FREE_CALL } from "@/lib/cal"
import { BookLink } from "@/components/book-link"
import { LocaleSwitcher } from "@/components/locale-switcher"

function useMenuDismissal<T extends HTMLElement>(open: boolean, dismiss: () => void) {
  const container = useRef<T>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return

    function dismissOutside(event: Event) {
      if (event.target instanceof Node && !container.current?.contains(event.target)) dismiss()
    }

    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return
      if (container.current?.contains(document.activeElement)) trigger.current?.focus()
      dismiss()
    }

    document.addEventListener("pointerdown", dismissOutside)
    document.addEventListener("focusin", dismissOutside)
    document.addEventListener("keydown", dismissOnEscape)
    return () => {
      document.removeEventListener("pointerdown", dismissOutside)
      document.removeEventListener("focusin", dismissOutside)
      document.removeEventListener("keydown", dismissOnEscape)
    }
  }, [open, dismiss])

  return { container, trigger }
}

type OpenMenu = { id: string; pinned: boolean } | null

function DropdownLink({ label, items, openMenu, setOpenMenu }: {
  label: string
  items: { href: string; label: string }[]
  openMenu: OpenMenu
  setOpenMenu: (menu: OpenMenu) => void
}) {
  const id = useId()
  const open = openMenu?.id === id
  const { container, trigger } = useMenuDismissal<HTMLDivElement>(open, () => setOpenMenu(null))
  // A mouse enters before it clicks. The first click should pin the preview, not close it.
  const pinned = open && openMenu.pinned

  return (
    <div
      ref={container}
      className="md:relative"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse" && !open) setOpenMenu({ id, pinned: false })
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse" && open && !pinned) setOpenMenu(null)
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpenMenu(pinned ? null : { id, pinned: true })}
        className="peer mx-auto flex min-h-11 cursor-pointer items-center whitespace-nowrap text-muted-foreground transition-colors hover:text-primary aria-expanded:text-primary"
      >
        {label}
      </button>
      {/* hover bridge + panel */}
      <div
        id={id}
        inert={!open}
        className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4 opacity-0 transition-opacity duration-200 peer-aria-expanded:visible peer-aria-expanded:opacity-100"
      >
        <div className="max-h-[var(--menu-height)] w-[min(16rem,calc(100vw-1.5rem))] overflow-y-auto border border-border/60 bg-background/95 p-2 shadow-2xl backdrop-blur-md">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpenMenu(null)}
              className="block px-4 py-2.5 text-sm tracking-wide text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export function Header({ home = false }: { home?: boolean }) {
  const t = useTranslations("Header")
  const a11y = useTranslations("Accessibility")
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const menu = useMenuDismissal<HTMLElement>(menuOpen, () => setMenuOpen(false))
  const [scrolled, setScrolled] = useState(false)
  const dropdownProps = {
    openMenu,
    setOpenMenu: (next: OpenMenu) => {
      if (next) setMenuOpen(false)
      setOpenMenu(next)
    },
  }

  useEffect(() => {
    if (!home) return
    const update = () => setScrolled(window.scrollY > 20)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [home])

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

  const menuLinks = [
    { href: "/our-mission", label: t("nav.mission") },
    { href: "/#guide", label: t("nav.guide") },
    { href: "/lineage", label: t("nav.lineage") },
    { href: "/testimonials", label: t("nav.testimonials") },
    { href: "/certifications", label: t("nav.certifications") },
    { href: "/community", label: t("nav.community") },
    { href: "/packages", label: t("nav.packages") },
    { href: "/blog", label: t("nav.blog") },
  ]

  return (
    <header
      ref={menu.container}
      className={`alchemy-header fixed inset-x-0 top-0 z-50 ${home && !scrolled && !menuOpen ? "before:opacity-0" : ""}`}
    >
      <div className="alchemy-wrap relative grid min-h-[var(--header-height)] grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 pt-2 md:flex md:px-4 md:py-3 min-[72rem]:gap-4 min-[72rem]:px-8">
        <Link
          href={home ? "/#story" : "/"}
          onClick={() => setMenuOpen(false)}
          className="mr-auto flex min-w-0 items-center gap-2 max-[19rem]:flex-col max-[19rem]:items-start max-[19rem]:gap-4 sm:gap-3"
        >
          <span aria-hidden className="flex shrink-0 flex-col font-serif text-[8px] leading-[1.25] sm:text-[9px]">
            <span className="tracking-[0.3em] text-primary">THE</span>
            <span className="text-[1.15em] tracking-[0.2em] text-primary">PATH OF</span>
            <span className="tracking-[0.3em] text-brown-light">INITIATION</span>
          </span>
          <span className="font-[family-name:var(--font-cormorant)] text-[15px] leading-[1.1] font-semibold text-balance min-[22rem]:text-lg lg:text-[22px] xl:text-[26px]">
            The Path of Initiation Prague
          </span>
        </Link>

        <nav
          aria-label={a11y("mainNavigation")}
          className="relative col-span-full row-start-2 flex shrink-0 items-center justify-center gap-x-2 text-[12px] font-semibold text-muted-foreground max-[19rem]:grid max-[19rem]:grid-cols-2 md:static min-[22rem]:gap-x-3 min-[22rem]:text-[14px] md:text-[13px] min-[72rem]:gap-5 min-[72rem]:text-[15px] xl:gap-[26px]"
        >
          <DropdownLink {...dropdownProps} label={t("nav.healing")} items={healing} />
          <DropdownLink {...dropdownProps} label={t("nav.classes")} items={workshops} />
          <DropdownLink {...dropdownProps} label={t("nav.path")} items={activations} />
          <Link
            href={home ? "/#dates" : "/calendar"}
            onClick={() => setMenuOpen(false)}
            className="flex min-h-11 items-center justify-center hover:text-gold"
          >
            {t("nav.calendar")}
          </Link>
          <BookLink slug={FREE_CALL.namespace} className="alchemy-button px-3 py-3 max-[56rem]:hidden min-[72rem]:px-5">
            {t("freeCall")}
          </BookLink>
        </nav>

        <div className="flex shrink-0 items-center gap-2 max-[19rem]:absolute max-[19rem]:top-1 max-[19rem]:right-[var(--gutter)] lg:gap-5">
          <LocaleSwitcher />
          <button
            ref={menu.trigger}
            type="button"
            aria-label={a11y("menu")}
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? "site-menu" : undefined}
            onClick={() => {
              setOpenMenu(null)
              setMenuOpen(!menuOpen)
            }}
            className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-full border-[1.5px] border-[#fbf6ee]/55 text-[15px] font-bold hover:bg-white/10 lg:px-4"
          >
            <Menu className="size-[18px]" />
            <span className="hidden lg:inline">{a11y("menu")}</span>
          </button>
        </div>

        {menuOpen && (
          <nav
            id="site-menu"
            aria-label={a11y("menu")}
            className="absolute inset-x-0 top-full ml-auto max-h-[var(--menu-height)] overflow-y-auto border border-border/60 bg-background/95 p-2 shadow-2xl backdrop-blur-md md:right-4 md:w-64 min-[72rem]:right-8"
          >
            {menuLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center px-4 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}
