"use client"

import { getCalApi } from "@calcom/embed-react"
import { useTranslations } from "next-intl"
import { useEffect, useRef, type ReactNode } from "react"
import { CAL_ORIGIN } from "@/lib/cal"

/**
 * Initialises Cal.com's embed script so any element on the page carrying
 * data-cal-link/data-cal-namespace (see the CalEmbed type in lib/cal.ts)
 * opens the booking calendar as a popup when clicked, instead of navigating.
 * Renders nothing - mount it once per page that uses calEmbed.
 */
export function CalcomPopupLoader({ namespace }: { namespace: string }) {
  useEffect(() => {
    ;(async function () {
      const cal = await getCalApi({ namespace, embedJsUrl: `${CAL_ORIGIN}/embed/embed.js` })
      cal("ui", { hideEventTypeDetails: false, layout: "month_view" })
    })()
  }, [namespace])

  return null
}

// Cal inserts its popup directly under body, outside React, and hides it on close.
// Keep keyboard focus out of the page beneath it, including the floating chat.
export function BookingDialogBoundary({ children }: { children: ReactNode }) {
  const site = useRef<HTMLDivElement>(null)
  const t = useTranslations("Accessibility")

  useEffect(() => {
    const content = site.current
    if (!content) return
    let active: HTMLElement | undefined
    let opener: HTMLElement | null = null

    const observer = new MutationObserver(() => {
      const dialog = Array.from(document.querySelectorAll<HTMLElement>("body > cal-modal-box"))
        .find((box) => box.style.visibility === "visible")
      if (dialog === active) return
      // A late availability message can autofocus the iframe even after Cal hides it.
      if (active) active.hidden = true
      active = dialog
      if (!dialog) {
        content.inert = false
        opener?.focus({ preventScroll: true })
        opener = null
        return
      }

      dialog.hidden = false
      opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
      dialog.setAttribute("role", "dialog")
      dialog.setAttribute("aria-modal", "true")
      dialog.setAttribute("aria-label", t("bookingCalendar"))
      const frame = dialog.querySelector("iframe")
      if (frame) frame.title = t("bookingCalendar")
      const close = dialog.shadowRoot?.querySelector<HTMLButtonElement>("button.close")
      if (close) {
        close.setAttribute("aria-label", t("closeBooking"))
        close.style.minWidth = "44px"
        close.style.minHeight = "44px"
      }
      observer.observe(dialog, { attributes: true, attributeFilter: ["style"] })
      content.inert = true
      ;(close ?? frame)?.focus({ preventScroll: true })
    })

    observer.observe(document.body, { childList: true })
    return () => {
      observer.disconnect()
      content.inert = false
    }
  }, [t])

  return <div ref={site}>{children}</div>
}
