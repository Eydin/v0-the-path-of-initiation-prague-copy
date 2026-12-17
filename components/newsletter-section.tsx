"use client"

import { useState, type FormEvent } from "react"
import { useTranslations } from "next-intl"
import { CheckCircle2, AlertCircle } from "lucide-react"
import { HoneypotField, useFormGuard } from "@/components/form-guard"
import { checkFormGuard, HONEYPOT_FIELD } from "@/lib/form-guard"

const HUBSPOT_ENDPOINT =
  "https://api.hsforms.com/submissions/v3/integration/submit/244385888/1234d7eb-cafd-416c-ac29-891fcefedeb6"
const MAILERLITE_ENDPOINT = "https://static.mailerlite.com/webforms/submit/o1u2r8"

export function NewsletterSection() {
  const t = useTranslations("Newsletter")
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [message, setMessage] = useState("")
  const guard = useFormGuard()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    // HubSpot and MailerLite are called straight from the browser, so the
    // guard runs here: a bot that fills the hidden field gets a fake success
    // and nothing is sent; a too-fast submit gets the ordinary error message.
    const guardFields = guard.collect(event.currentTarget)
    const verdict = checkFormGuard({ honeypot: guardFields[HONEYPOT_FIELD], elapsedMs: guardFields.elapsedMs })
    if (verdict === "honeypot") {
      setStatus("success")
      setMessage(t("success"))
      setEmail("")
      return
    }
    if (verdict === "too_fast") {
      setStatus("error")
      setMessage(t("errorGeneric"))
      return
    }

    const trimmedEmail = email.trim()
    if (!trimmedEmail) {
      setStatus("error")
      setMessage(t("errorEmpty"))
      return
    }

    setStatus("loading")
    setMessage("")

    try {
      const [hubspotResponse, mailerliteResponse] = await Promise.all([
        fetch(HUBSPOT_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            submittedAt: Date.now().toString(),
            fields: [{ objectTypeId: "0-1", name: "email", value: trimmedEmail }],
            context: {
              pageUri: window.location.href,
              pageName: document.title || "The Path of Initiation Prague",
            },
          }),
        }),
        fetch(MAILERLITE_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
          body: new URLSearchParams({
            "fields[email]": trimmedEmail,
            "ml-submit": "1",
          }).toString(),
        }),
      ])

      if (!hubspotResponse.ok || !mailerliteResponse.ok) {
        throw new Error("Unable to submit subscription")
      }

      setStatus("success")
      setMessage(t("success"))
      setEmail("")
    } catch {
      setStatus("error")
      setMessage(t("errorGeneric"))
    }
  }

  return (
    <section id="newsletter" className="bg-background px-[var(--gutter)] pb-[90px] text-foreground">
      <div className="mx-auto max-w-[1120px] border-t border-gold/30 pt-[70px]">
        <form
          className="relative mx-auto max-w-[506px] rounded-[28px] border border-[#ead9bf] bg-[#fffdf8] p-6 sm:p-8"
          onSubmit={handleSubmit}
          aria-labelledby="newsletter-heading"
          aria-busy={status === "loading"}
        >
          <h2 id="newsletter-heading" className="font-serif text-[30px] font-semibold">{t("heading")}</h2>
          <p className="mt-2.5 leading-[1.6] text-muted-foreground">{t("intro")}</p>
          <label htmlFor="newsletter-email" className="mt-5 block text-sm font-bold text-primary">{t("emailLabel")}</label>
          <div className="mt-2 flex flex-wrap gap-2.5">
            <input
              id="newsletter-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              aria-describedby={message ? "newsletter-feedback" : undefined}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="name@example.com"
              className="min-h-12 min-w-0 flex-[1_1_200px] rounded-full border border-primary/70 bg-white px-[18px] text-base text-foreground placeholder:text-[#705e52]"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="alchemy-button min-h-12 cursor-pointer px-[22px] py-3 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "loading" ? t("submitting") : t("subscribe")}
            </button>
          </div>
          <HoneypotField />

          {message ? (
            <div
              id="newsletter-feedback"
              role={status === "error" ? "alert" : "status"}
              className={`mt-4 flex items-center gap-2 text-sm ${
                status === "error" ? "text-[#991c35]" : "text-primary"
              }`}
            >
              {status === "success" ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : (
                <AlertCircle className="h-4 w-4" />
              )}
              <span>{message}</span>
            </div>
          ) : null}

          <p className="mt-3 text-sm text-muted-foreground">{t("footnote")}</p>
        </form>
      </div>
    </section>
  )
}
