import { getFormatter, getLocale, getTranslations } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import { calendarDates, getHomeCalendar } from "@/lib/schedule"
import { BookLink } from "./book-link"

export async function CalendarWidgetSection() {
  const t = await getTranslations("CalendarWidget")
  const tCategories = await getTranslations("CalendarPage")
  const shared = await getTranslations()
  const format = await getFormatter()
  const locale = await getLocale()
  const titles: Record<string, string> = {
    "community#meditation-evening": shared("CommunityPage.meditationEvening.title"),
    "community#socialization-evening": shared("CommunityPage.socializationEvening.title"),
    "community#prayer-evening": shared("CommunityPage.prayerEvening.title"),
    "spiritual-intuition": shared("Header.nav.spiritualIntuition"),
    "astral-travel": shared("Header.nav.astralTravel"),
    "seven-mystery-schools": shared("Header.nav.sevenMysterySchools"),
    "stress-management": shared("Header.nav.stressManagement"),
  }

  const { featured, cutoff } = getHomeCalendar()
  const buttonClass = "inline-flex min-h-11 items-center justify-center rounded-md bg-[#1b1f3f] px-[22px] py-[13px] text-center font-semibold text-[#f4ecdb] transition-colors hover:bg-[#343965]"

  return (
    <section id="dates" className="alchemy-section bg-[#f4ecdb] text-[#1b1f3f]">
      <div className="alchemy-wrap max-w-[1184px]">
        <div className="flex flex-wrap gap-9 lg:gap-14">
          <div className="max-w-[360px] flex-[1_1_300px]">
            <h2 className="font-[family-name:var(--font-marcellus)] text-[clamp(2.25rem,4.5vw,3.25rem)] leading-[1.08]">
              {t("joinUs")}
            </h2>
            <p className="alchemy-body mt-5 text-[#4a4560]">{t("invitation")}</p>
            <p className="alchemy-body mt-4 text-[#4a4560]">{t("appointments")}</p>
            <Link href="/calendar" className="alchemy-link mt-[22px] inline-block text-[17px] font-semibold text-[#6b4a12]">{t("button")}</Link>
          </div>
          <div className="min-w-0 flex-[999_1_560px]">
            {featured.length === 0 && <p>{t("empty")}</p>}
            <ol>
              {featured.map((ev) => {
                const { start: date, range } = calendarDates(ev, locale)
                const title = titles[ev.slug] ?? ev.title
                const label = <span className="sr-only">: {title}, {range?.label ?? format.dateTime(date, { dateStyle: "long", timeZone: "UTC" })}</span>
                const category = ev.slug === "empower-thyself" ? t("initiation") : tCategories(`categories.${ev.category}`)
                return (
                  <li key={`${ev.slug}-${ev.date}`} className="grid items-center gap-x-4 gap-y-[18px] border-t border-[#d8cbb0] py-6 min-[20rem]:grid-cols-[5rem_1fr] sm:grid-cols-[6rem_1fr_auto] sm:gap-x-7">
                    <div className="flex items-center gap-2 min-[20rem]:block">
                      <span className={`block font-[family-name:var(--font-marcellus)] leading-none ${range ? "text-2xl" : "text-[40px]"}`}>
                        <time dateTime={ev.date}>{format.dateTime(date, { day: "numeric", timeZone: "UTC" })}</time>
                        {range && <>–<time dateTime={range.end.toISOString().slice(0, 10)}>{format.dateTime(range.end, { day: "numeric", timeZone: "UTC" })}</time></>}
                      </span>
                      <span className="mt-1 block text-[15px] font-semibold text-[#6b4a12]">
                        {format.dateTime(date, { month: "long", timeZone: "UTC" })}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-[family-name:var(--font-marcellus)] text-[26px]">
                        <Link href={`/${ev.slug}`} className="hover:underline">{title}</Link>
                      </h3>
                      <p className="mt-1 text-[#4a4560]">
                        {category}, {range ? tCategories("bothDays", { hours: range.hours }) : ev.time}{ev.price && ev.category !== "Initiation" && `, ${ev.price}`}
                      </p>
                      {ev.slug === "community#socialization-evening" && (
                        <p className="mt-1 text-sm text-[#4a4560]">{shared("CommunityPage.returningOnly")}</p>
                      )}
                    </div>
                    <div className="min-[20rem]:col-start-2 sm:col-start-auto">
                      {ev.bookSlug && ev.start > cutoff ? (
                        <BookLink slug={ev.bookSlug} date={ev.date} className={buttonClass}>{t("reserve")}{label}</BookLink>
                      ) : (
                        <Link href={`/${ev.slug}`} className={buttonClass}>{shared("Workshops.viewDetails")}{label}</Link>
                      )}
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
