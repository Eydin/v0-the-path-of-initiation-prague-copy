import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import { FREE_CALL } from "@/lib/cal"
import { BookLink } from "./book-link"

const TILES = [
  { key: "stressed", href: "/max-meditation" },
  { key: "drained", href: "/emotional-cord-cutting" },
  { key: "stuck", href: "/treating-negative-habits" },
  { key: "body", href: "/ensofic-reiki" },
  { key: "missing", href: "/soul-retrieval" },
  { key: "gifts", href: "/life-activation" },
  { key: "learn", href: "/empower-thyself" },
  { key: "people", href: "/community" },
]

export function LookingForSection() {
  const t = useTranslations("LookingFor")

  return (
    <section id="looking-for" className="alchemy-section bg-[#f4ead9]">
      <div className="alchemy-wrap flex flex-wrap items-start gap-8 lg:gap-14">
        <div className="max-w-[420px] flex-[1_1_340px]">
          <h2 className="alchemy-title">{t("heading")}</h2>
          <p className="alchemy-body mt-5">{t("intro")}</p>
        </div>
        <div className="min-w-0 flex-[999_1_560px]">
          <div className="flex flex-wrap items-start gap-3">
            {TILES.map(({ key, href }) => (
              <details
                key={key}
                name="looking-for"
                className="group max-w-full rounded-[2rem] border-[1.5px] border-[#dcc6a3] bg-white font-semibold open:border-[#3a2314] open:bg-[#3a2314] open:text-[#fbf6ee] hover:border-primary [&[open]::details-content]:inline"
              >
                <summary className="inline-block rounded-[2rem] px-5 py-3.5 sm:group-open:pr-1">
                  {t(`tiles.${key}.feel`)}<span className="hidden group-open:inline">:</span>
                </summary>
                <Link href={href} className="hidden max-w-full px-5 py-3.5 text-gold-light underline underline-offset-4 group-open:inline-block sm:pl-1">
                  {t("tryLabel")} {t(`tiles.${key}.try`)}
                </Link>
              </details>
            ))}
          </div>
          <p className="mt-5 text-muted-foreground">
            {t("unsure")}{" "}
            <BookLink slug={FREE_CALL.namespace} className="alchemy-link">{t("unsureLink")}</BookLink>
          </p>
        </div>
      </div>
    </section>
  )
}
