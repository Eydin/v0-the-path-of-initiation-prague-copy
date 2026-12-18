// ─────────────────────────────────────────────────────────────────────────
//  Class Schedule — single source of truth for all upcoming classes.
//
//  The homepage, /calendar and class pages read these dates automatically.
//  Keep local dates, time overrides, prices and booking slugs in sync with
//  Cal.com. Date strings are YYYY-MM-DD, anchored at UTC midnight for display.
// ─────────────────────────────────────────────────────────────────────────

export type ClassCategory = "Activation" | "Initiation" | "Workshop" | "Community"

export type ScheduledClass = {
  /** Route slug, e.g. "life-activation" — also the URL path. */
  slug: string
  /** Display title (matches the nav labels). */
  title: string
  /** Stream this class belongs to — drives the calendar accent + grouping. */
  category: ClassCategory
  /** Where it takes place. */
  location: string
  /** Default start time shown on the calendar. */
  time: string
  /** For two consecutive days with the same hours, dates holds only the bookable first day. */
  twoDayEndTime?: string
  /** Optional duration tag, e.g. "2-Day Initiation". */
  duration?: string
  /** Verified Cal.com event for direct reservations. Other events link to their own page. */
  bookSlug?: string
  price?: string
  /** Upcoming dates (YYYY-MM-DD, local). Keep sorted ascending. */
  dates: string[]
  /** Start time for a specific date when it differs from `time` (YYYY-MM-DD -> "HH:mm"). */
  timeOverrides?: Record<string, string>
}

export const SCHEDULE: ScheduledClass[] = [
  {
    // One-on-one sessions booked individually, so no fixed dates.
    slug: "life-activation",
    category: "Activation",
    title: "Life Activation",
    location: "Vršovice, Prague",
    time: "10:00",
    duration: "2 Hours",
    dates: [],
  },
  {
    slug: "empower-thyself",
    category: "Initiation",
    title: "Empower Thyself",
    bookSlug: "empower-thyself",
    price: "36.500 CZK",
    location: "Vršovice, Prague",
    time: "9:30",
    twoDayEndTime: "19:00",
    duration: "2-Day Initiation",
    dates: [
      "2026-08-29",
      "2026-09-26",
      "2026-10-17",
      "2026-11-28",
      "2026-12-19",
      "2027-01-23",
      "2027-03-20",
    ],
  },
  {
    // One-on-one sessions booked individually, so no fixed dates.
    slug: "full-spirit-activation",
    category: "Activation",
    title: "Full Spirit Activation",
    location: "Vršovice, Prague",
    time: "10:00",
    duration: "2 Hours",
    dates: [],
  },
  {
    slug: "healers-academy",
    category: "Initiation",
    title: "Healers Academy",
    location: "London, UK",
    time: "09:30",
    duration: "Multi-Day Program",
    dates: [
      "2026-10-08",
      "2027-03-12"
    ],
  },
  {
    slug: "ritual-master",
    category: "Initiation",
    title: "Ritual Master",
    location: "London, UK",
    time: "10:00",
    duration: "Advanced Training",
    dates: ["2026-10-09"],
  },
  {
    slug: "sacred-geometry",
    category: "Workshop",
    title: "Sacred Geometry I",
    bookSlug: "sacred-geometry-1-class",
    price: "4.200 CZK",
    location: "Vršovice, Prague",
    time: "10:00",
    duration: "Workshop - 4.5 Hours",
    dates: [
      "2026-07-11",
      "2026-09-12",
      "2026-10-31",
      "2026-12-05",
      "2027-01-09",
      "2027-02-20",
      "2027-04-10",
    ],
  },
  {
    // No dates yet — not scheduled in Prague. Its page shows a "coming soon"
    // note instead of an UpcomingDates box (see BookingBlock's `note` prop).
    slug: "sacred-geometry-2",
    category: "Workshop",
    title: "Sacred Geometry II",
    location: "Vršovice, Prague",
    time: "10:00",
    duration: "Full-Day Workshop",
    dates: [],
  },
  {
    slug: "sacred-geometry-3",
    category: "Workshop",
    title: "Sacred Geometry III",
    location: "Vršovice, Prague",
    time: "10:00",
    duration: "Workshop",
    dates: [],
  },
  {
    slug: "sacred-geometry-4",
    category: "Workshop",
    title: "Sacred Geometry IV",
    location: "Vršovice, Prague",
    time: "10:00",
    duration: "Workshop",
    dates: [],
  },
  {
    slug: "astral-travel",
    category: "Workshop",
    title: "Astral Travel",
    bookSlug: "astral-travel",
    price: "4.200 CZK",
    location: "Vršovice, Prague",
    time: "10:00",
    duration: "Workshop - 4.5 Hours",
    dates: [
      "2026-09-19",
      "2026-11-01",
      "2026-12-12",
      "2027-01-16",
      "2027-02-27",
      "2027-04-17",
    ],
    timeOverrides: { "2027-01-16": "15:00 – 19:30" },
  },
  {
    slug: "spiritual-intuition",
    category: "Workshop",
    title: "Spiritual Intuition",
    bookSlug: "spiritual-intuition",
    price: "1.250 CZK",
    location: "Vršovice, Prague",
    time: "11:00",
    duration: "Workshop - 2.5 Hours",
    dates: [
      "2026-09-20",
      "2026-11-15",
      "2027-01-16",
    ],
    timeOverrides: { "2026-11-15": "10:00", "2027-01-16": "11:00 – 13:30" },
  },
  {
    slug: "sanctuary-meditation",
    category: "Workshop",
    title: "Sanctuary Meditation Class",
    bookSlug: "sanctuary-meditation",
    price: "1.333 CZK",
    location: "Vršovice, Prague",
    time: "14:00",
    duration: "Meditation - 2.5 Hours",
    dates: [
      "2026-11-15",
      "2026-12-05",
      "2027-01-02",
    ],
    timeOverrides: { "2026-12-05": "15:30", "2027-01-02": "10:00" },
  },
  {
    slug: "seven-mystery-schools",
    category: "Workshop",
    title: "The 7 Mystery Schools",
    bookSlug: "seven-mystery-schools",
    price: "1.333 CZK",
    location: "Vršovice, Prague",
    time: "10:00",
    duration: "Workshop - 2.5 Hours",
    dates: [
      "2026-08-30",
      "2026-12-12",
      "2027-01-09",
    ],
    timeOverrides: { "2026-12-12": "15:30", "2027-01-09": "15:30" },
  },
  {
    slug: "stress-management",
    category: "Workshop",
    title: "Stress Rescue",
    bookSlug: "stress-management",
    price: "3.500 CZK",
    location: "Vršovice, Prague",
    time: "18:00",
    duration: "Workshop - 2.5 Hours",
    dates: [
      "2026-09-27",
    ],
  },
  {
    // No dates yet: 1-hour meditation for graduates of the Sanctuary Meditation Class / Empower Thyself.
    slug: "sanctuary-meditation-session",
    category: "Community",
    title: "Sanctuary Meditation",
    location: "Vršovice, Prague",
    time: "19:00",
    duration: "1 Hour",
    dates: [],
  },
  {
    slug: "community#prayer-evening",
    category: "Community",
    title: "Prayer Evenings",
    location: "Vršovice, Prague",
    time: "19:00",
    duration: "2 Hours",
    dates: [
      "2026-08-27",
      "2026-09-16",
      "2026-10-14",
      "2026-11-11",
      "2026-12-09",
    ],
  },
  {
    slug: "community#meditation-evening",
    category: "Community",
    title: "Meditation Evenings",
    bookSlug: "meditation-evening",
    price: "350 CZK",
    location: "Vršovice, Prague",
    time: "19:30",
    duration: "1.5 Hours",
    dates: [
      "2026-08-20",
      "2026-09-03",
      "2026-09-17",
      "2026-10-01",
      "2026-10-15",
      "2026-10-29",
      // every other Thursday from 3 Dec to the end of April, except 31 Dec and 11 Feb
      "2026-12-03",
      "2026-12-17",
      "2027-01-14",
      "2027-01-28",
      "2027-02-25",
      "2027-03-11",
      "2027-03-25",
      "2027-04-08",
      "2027-04-22",
    ],
  },
  {
    slug: "community#socialization-evening",
    category: "Community",
    title: "Socialization Evenings",
    location: "Vršovice, Prague",
    time: "18:30",
    duration: "3 Hours",
    dates: [
      "2026-08-21",
      "2026-09-18",
      "2026-10-16",
      "2026-12-18",
    ],
  },
]

/** Start time of one occurrence: the per-date override if there is one, else the class default. */
export function timeFor(cls: ScheduledClass, date: string): string {
  return cls.timeOverrides?.[date] ?? cls.time
}

// ── A single dated occurrence of a class (flattened from SCHEDULE) ────────
export type ClassEvent = Omit<ScheduledClass, "dates" | "timeOverrides"> & {
  /** YYYY-MM-DD */
  date: string
}

/**
 * Parse a YYYY-MM-DD string as a fixed UTC instant.
 *
 * These strings represent calendar dates, not moments in time — the class
 * always happens on that date regardless of which timezone a visitor's
 * browser is set to. Anchoring to UTC (rather than the visitor's local
 * midnight) means the displayed date can never drift by a day depending on
 * where the site is viewed from. Always format the result with
 * `timeZone: "UTC"` to keep this guarantee.
 */
export function parseLocalDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split("-").map(Number)
  return new Date(Date.UTC(y, m - 1, d))
}

export function calendarDates(event: ClassEvent, locale: string) {
  const start = parseLocalDate(event.date)
  if (!event.twoDayEndTime) return { start }
  const end = new Date(start)
  end.setUTCDate(start.getUTCDate() + 1)
  const dates = new Intl.DateTimeFormat(locale === "en" ? "en-GB" : locale, {
    dateStyle: "long", timeZone: "UTC",
  })
  return {
    start,
    range: {
      end,
      label: dates.formatRange(start, end),
      hours: `${event.time.padStart(5, "0")}–${event.twoDayEndTime}`,
    },
  }
}

/** Today's calendar date (in the visitor's/server's local timezone), anchored at UTC midnight — safe to compare against parseLocalDate(). */
function startOfToday(): Date {
  const now = new Date()
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()))
}

/** "Sat · 5 Jul 2026" */
export function formatEventDate(dateStr: string): string {
  const date = parseLocalDate(dateStr)
  const weekday = date.toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" })
  const rest = date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })
  return `${weekday} · ${rest}`
}

/** "July 2026" — used for month grouping. */
export function formatMonthLabel(dateStr: string): string {
  return parseLocalDate(dateStr).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
}

/** Next `count` future dates for one class (today included). */
export function getUpcomingDates(slug: string, count = 2): string[] {
  const cls = SCHEDULE.find((c) => c.slug === slug)
  if (!cls) return []
  const today = startOfToday()
  return cls.dates
    .filter((d) => parseLocalDate(d) >= today)
    .sort()
    .slice(0, count)
}

/** Every upcoming occurrence across all classes, sorted by date and start time. */
export function getAllUpcomingEvents(today = startOfToday()): ClassEvent[] {
  const events: ClassEvent[] = []
  for (const cls of SCHEDULE) {
    for (const date of cls.dates) {
      if (parseLocalDate(date) >= today) {
        events.push({
          slug: cls.slug,
          title: cls.title,
          category: cls.category,
          location: cls.location,
          time: timeFor(cls, date),
          twoDayEndTime: cls.twoDayEndTime,
          duration: cls.duration,
          bookSlug: cls.bookSlug,
          price: cls.price,
          date,
        })
      }
    }
  }
  return events.sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time, "en", { numeric: true }))
}

// Compare Prague wall times, not the server's clock. An override may contain
// a range ("15:00 – 19:30") and some default starts have a single-digit hour.
function pragueMinute(timestamp: number) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Prague", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit",
  }).formatToParts(timestamp)
  const { year, month, day, hour, minute } = Object.fromEntries(parts.map(({ type, value }) => [type, value]))
  return `${year}-${month}-${day}T${hour}:${minute}`
}

export function getHomeCalendar(now = Date.now()) {
  const dayMs = 24 * 60 * 60 * 1000
  const current = pragueMinute(now)
  const today = parseLocalDate(current.slice(0, 10))
  // The local Cal.com classes require 24 hours' notice. Closer events
  // still link to their own page for contact and attendance information.
  const cutoff = pragueMinute(now + dayMs)
  const featured = getAllUpcomingEvents(today)
    .filter((event) => event.location.endsWith("Prague"))
    .map((event) => ({ ...event, start: `${event.date}T${event.time.split(" ")[0].padStart(5, "0")}` }))
    .filter((event) => event.start > current)
    .slice(0, 4)

  return { featured, cutoff }
}

/**
 * Upcoming events grouped by calendar month. `sampleDate` (the first event's
 * date in the group) is provided so callers can render a locale-aware month
 * label themselves (e.g. via next-intl's useFormatter) instead of relying on
 * the English-hardcoded formatMonthLabel.
 */
export function getUpcomingEventsByMonth(): { monthKey: string; sampleDate: string; events: ClassEvent[] }[] {
  const groups: { monthKey: string; sampleDate: string; events: ClassEvent[] }[] = []
  for (const ev of getAllUpcomingEvents()) {
    const monthKey = ev.date.slice(0, 7) // "YYYY-MM"
    const last = groups[groups.length - 1]
    if (last && last.monthKey === monthKey) {
      last.events.push(ev)
    } else {
      groups.push({ monthKey, sampleDate: ev.date, events: [ev] })
    }
  }
  return groups
}
