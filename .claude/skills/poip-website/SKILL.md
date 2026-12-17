---
name: poip-website
description: Reference for working on this repo — "The Path of Initiation Prague" (Radu Coman's Modern Mystery School site). Covers the Next.js/next-intl architecture, the file map for pages/blog/schedule/chatbot-knowledge, i18n & translation conventions, editorial conventions, how the Cal.com booking popup is wired up and maintained per event/session page, and known gotchas on this Windows dev machine (Nodist, OneDrive-locked builds, stray dev servers). Load this before making any change to the site so you don't have to re-derive the architecture from scratch.
---

# The Path of Initiation Prague — working reference

Radu Coman's Modern Mystery School site (thepathofinitiationprague.com). Next.js
App Router + `next-intl`. This file exists so a fresh session doesn't have to
re-derive the architecture, conventions, and Windows-specific gotchas from
scratch every time — read it fully before starting non-trivial work here.

## Architecture at a glance

- **Routing**: every page lives at `app/[locale]/<route>/page.tsx`. Locales:
  `en` (default, **unprefixed** — `/life-activation`), `cs`/`de`/`ro`
  (prefixed — `/cs/life-activation`). Config in `i18n/routing.ts`
  (`localePrefix: "as-needed"`). Use root-relative URLs for public assets
  (`/images/...`, not `images/...`) so they work on localized and nested pages.
  `/contact` and its localized equivalents redirect to the homepage footer's
  `#contact` section in the same language.
- **Copy lives in `messages/{en,cs,de,ro}.json`**, not in the `.tsx` files.
  Each page/component has one root-level namespace key (e.g.
  `"SacredGeometryPage"`, `"Header"`, `"Guide"`). Pages call
  `useTranslations("Namespace")` then `t("key")` / `t.rich("key", {...})` for
  rich text containing custom tags like `<strong>`, `<mms>`, `<link>`,
  `<emphasis>`, `<bold>`, `<usuflet>`.
  - When calling `t.rich`, pass the tag-renderer object **inline** in the
    call (`t.rich("x", { strong: (chunks) => <strong>{chunks}</strong> })`),
    not as a separately-declared `const` — pulling it out breaks TS's
    contextual typing of `chunks` and forces an explicit (and usually wrong)
    type annotation.
- The shared skip link targets `<main id="main-content" tabIndex={-1}>`.
  Keep exactly one such landmark per page. `ModalityShell` already supplies it.
- **Brand/program names are proper nouns and are NEVER translated**: Life
  Activation, Full Spirit Activation, Empower Thyself, Healers Academy,
  Ritual Master, Sacred Geometry (+ II/III/IV), Modern Mystery School, King
  Salomon. Kept identical across all 4 locale files. Canonical list (partial)
  in `lib/brand-names.ts`'s `BRAND` object. Everything else in a namespace —
  headings, benefit text, hero taglines — genuinely gets translated (checked
  against real committed translations; don't assume prose stays English).
- **Shared "class/program page" building blocks**: `components/modality.tsx`
  exports `ModalityShell`, `ModalityHero`, `Panel`, `PanelHeading`, `Lead`,
  `Body`, `BenefitList`, `WhatsAppButton`, `EmailButton`, `FreeCallButton`,
  `BookingBlock`.
  Every activation/initiation/workshop page (life-activation,
  sacred-geometry-2/3/4, keys-of-the-ancients, kabbalah-ascension, ritual-
  master, ...) is composed from these — copy the pattern from a neighboring
  page rather than inventing new markup.
  - `BookingBlock` takes an optional `slug` (wires to `lib/schedule.ts` for a
    "next dates" box — omit `slug` for a referral-only page with no local
    booking), `investment`, `duration`, and `note` (shown above the
    free-call/WhatsApp buttons — use it for a "coming soon" message when there
    are no dates yet). Its contact row is `FreeCallButton` (opens the free
    30-minute Zoom call, `all/30min`, in the Cal popup) + `WhatsAppButton`;
    `EmailButton` is still used directly by a few listing pages.
- **Class schedule**: `lib/schedule.ts` → `SCHEDULE` array, one entry per
  class with a `dates: string[]` (`YYYY-MM-DD`). `dates: []` means "not
  scheduled yet" — it's correctly invisible on `/calendar` and in
  `UpcomingDates`, but the page can still show a hand-written "coming soon"
  `note` via `BookingBlock`. `ClassCategory` = `"Activation" | "Initiation" |
  "Workshop" | "Community"`.
  - For every added or rescheduled local class or community date (including
    repeats), follow [mms-uk-calendar](../mms-uk-calendar/SKILL.md) and include
    the form reminder and deadline in your reply, in addition to Cal.com sync.
- **Blog**: `lib/blog/posts.ts` → `BLOG_POSTS` array (slug, title, excerpt,
  category, coverImage, releaseDate, `readyToPost`, keywords, readTime,
  `content`, optional `translations: { cs, de, ro }`). English body markdown
  in `lib/blog/content/<slug>.ts`; translated body+title+excerpt in
  `lib/blog/content/<locale>/<slug>.ts` (exports `post = { title, excerpt,
  content }`). A post is only live once **both** `releaseDate` has passed
  **and** `readyToPost: true` (set `BLOG_PREVIEW=true` locally to bypass both
  for review). Cover images come from `/public/images/art/*` — freely reused
  across posts/pages, no need for a unique image per post. Link readers to a
  live session or class page rather than an unpublished article. The legacy
  `what-is-life-activation` and `sacred-geometry-blueprint` article URLs
  temporarily redirect to those pages while their drafts are unpublished.
- **Chatbot knowledge base**: `scripts/build-knowledge.mjs` regenerates
  `lib/chatbot/site-knowledge.ts` (auto-generated — never hand-edit it, it
  gets overwritten). It walks every `app/**/page.tsx`, auto-discovers every
  component transitively imported via `@/components/*`, strips code/JS
  comments, and pulls in each page's `useTranslations()` /
  `getTranslations()` namespace content from `messages/en.json`. It also
  scans `@/lib/*` files a page imports **if** they load translations (e.g.
  `lib/healings.ts`, which holds the healing prices/links shared by
  `/healings` and the homepage teaser) — other lib files are skipped. **Run `node scripts/build-knowledge.mjs` after any
  copy change that should reach the chatbot** — `lib/chatbot/knowledge.ts`
  combines `KEY_FACTS + MMS_KNOWLEDGE + SITE_KNOWLEDGE` into the
  `KNOWLEDGE_BASE` the chat API actually uses.
  - After regenerating, **read the diff, don't trust the "wrote N pages, M
    chars" log line alone** — it's easy for a "fix" to look successful while
    silently gutting real content (happened once here: a first-pass fix
    replaced a good file with a much worse one; only caught by diffing
    against `git show HEAD:lib/chatbot/site-knowledge.ts`).
- **Sitemap**: `app/sitemap.ts` — `CORE_ROUTES` array (add new top-level
  pages here) + per-locale expansion; blog posts get one entry per locale
  only if `hasTranslation()` is true for that locale.

## Cal.com booking popup (per event/session page)

Pages with a **real, locally-run** class or session (as opposed to a
referral page — see Editorial conventions below) should let the booker pick
a date and book **without leaving the page**: clicking "Let's Get Started" opens the
live Cal.com booking calendar as a popup overlay on top of the current page.
This is implemented once, generically, and reused per page — don't rebuild
the embed mechanics from scratch.

**The booking backend is a separate, sibling repo and deployment**:
self-hosted Cal.com at `booking.thepathofinitiationprague.com`, source in
`poip-booking-calcom` (a different Vercel project, different git repo from
this site). This repo only needs to know each event type's **calLink**
(`<organizer-username>/<event-slug>`) — everything else (price, dates,
payment, confirmation) is configured and lives over there.

### Wiring up a new page

1. Find the event type's calLink. The organizer username on this instance
   is **`all`**. Slugs usually match the page route, but not always (confirm
   before reusing):
   - Life Activation → `all/life-activation` (an older `all/secret` slug
     now 404s — don't reuse it)
   - Sacred Geometry 1 Class → `all/sacred-geometry-1-class` (page route is
     `/sacred-geometry`)
   - Baby Blessing → `all/baby-blessing-consultation`
   - Ensofic Reiki / Treating Negative Habits have two events each:
     `…-in-person` and `…-remote` (via `bookOptions`)
   - Compassion Summoning uses `all/compassion-summoning` for in-person
     bookings (existing URL preserved) and `all/compassion-summoning-remote`
     for remote bookings; both its page and specialty-healing card use
     `bookOptions`.
   - Free 30 min meeting (Zoom, free intro call) → `all/30min` (event id 2)

   Every slug already in use on the site: grep `link: "all/` under `app/`
   and `components/`.

   If you need a slug that isn't listed here: if this session has the
   `calcom-event-types` MCP server connected (a local, per-machine config in
   `poip-booking-calcom`'s `mcp-server/index.mjs`, registered in both
   `~/.claude.json` and `~/.copilot/mcp-config.json` — not guaranteed
   available in every environment), use its `list_event_types`/
   `get_event_type` tools. On this machine both configs launch it via
   `~/.calcom-mcp/launch.mjs`, which decrypts the API secret from a
   DPAPI-encrypted `secret.dpapi` at startup — **never put
   `CALCOM_MCP_SECRET` back into either config in plain text**; rotate it
   with `~/.calcom-mcp/set-secret.cmd`. Otherwise, log into the
   Cal.com dashboard → Event types → "..." menu on the event → **Embed** →
   **"Pop up via element click"** → **React (iframe)** tab, which prints the
   exact `data-cal-*` attributes for that event (don't retype them from
   memory — copy what it shows).

2. In the page file, add:
   ```tsx
   import { CalcomPopupLoader } from "@/components/calcom-popup-loader"
   import { ..., type CalEmbed } from "@/components/modality"

   const BOOKING_URL = "https://booking.thepathofinitiationprague.com/all/<slug>"
   const CAL_NAMESPACE = "<slug>"
   const CAL_EMBED: CalEmbed = {
     link: "all/<slug>",
     namespace: CAL_NAMESPACE,
     config: { layout: "month_view", useSlotsViewOnSmallScreen: "true" },
   }
   ```
   Mount `<CalcomPopupLoader namespace={CAL_NAMESPACE} />` once, anywhere
   inside `<ModalityShell>` (it renders nothing, just loads Cal's embed
   script for that namespace). Then pass `calEmbed={CAL_EMBED}` alongside
   the existing `href`/`bookHref` on `ImageHero`'s `cta` and on
   `BookingBlock` (as `bookCalEmbed`) — see `app/[locale]/empower-thyself/page.tsx`
   for the complete, working reference. The real `href` stays as a working
   link (right-click → open in new tab, or if JS fails); the popup is what
   actually fires on a normal click.

3. `tsc --noEmit` and a dev-server click-through (see Verification habits)
   — don't skip the live click test; see the gotcha below.

### The gotcha already solved for you

Cal.com's embed script (`embed-core`) attaches a single `document`-level
click listener for any element carrying `data-cal-link` that opens the
popup — but it **never calls `event.preventDefault()`**. Left alone, a
normal `<a href>` with these attributes both opens the popup *and* follows
the link (same tab, or a stray new tab if `target="_blank"` is set). The
`calEmbedAttrs()` helper in `lib/cal.ts` uses `onClickCapture` to cancel
navigation only when the namespace has an initialized Cal instance. For
modified clicks or a blocked embed script it leaves the real link alone
and stops the event before Cal sees it. `Cal.loaded` alone is not enough.
Use `components/book-link.tsx` (`<BookLink slug="...">`) for a bespoke
link. Keep SVG icons inside the link pointer-transparent: Cal's listener
only accepts HTML click targets.

`BookingDialogBoundary` in the locale layout keeps the page inert while
Cal's popup is visible and restores focus on close. When updating the
embed, check opening via Enter and the link's icon, tabbing from Close
into the calendar, and returning to the same link after dismissal.

### Maintaining an existing booking

- **Keep website content and live Cal.com events in sync.** Changing the
  advertised formats, price, duration, location, hosts, dates, or payment
  terms requires inspecting and updating both sides as needed, not just
  changing website copy. For in-person/remote sessions, expose both choices
  on the session page and every booking card via the existing `bookOptions`
  pattern, and verify each event's actual location and payment settings.
  Preserve unrelated settings and working URLs. If Cal.com cannot be
  accessed, report the booking update as blocked.
- Price, available dates, payment method, deposit/full-payment options,
  confirmation flow: all live in Cal.com itself (the event type's settings
  on `booking.thepathofinitiationprague.com`, or via the
  `calcom-event-types` MCP server when connected). When these change, update
  any corresponding displayed website information.
- When the Cal.com event slug changes, update `BOOKING_URL`/
  `CAL_EMBED.link`, `bookOptions`, and affected listing-card links. After
  copy or booking-link changes, update affected translations, regenerate
  the chatbot knowledge, inspect the diff, and click through each booking
  choice without submitting a real booking.
- Currently wired up this way: nearly every class/session page, plus Life
  Activation in the homepage's `ways-to-begin.tsx`.
  The homepage calendar features the next four local events from `lib/schedule.ts`.
  Its `BookLink` takes the verified `bookSlug` and occurrence date; events
  without direct booking or inside Cal.com's 24-hour notice window link to
  their own page. The full `/calendar` page shows all upcoming events. Healing and
  reading pages built on `components/healing-session-page.tsx` just pass
  `calEmbed` (or `bookOptions` for in-person/remote pairs) in their config
  — no manual `CalcomPopupLoader` needed there.
- The free 30-minute call (`FREE_CALL` / `FREE_CALL_URL` in `lib/cal.ts`) is
  offered in the shared site header, the homepage hero, "What are you looking for?",
  the closing dragon CTA (`components/cta-section.tsx`), `BookingBlock`'s
  `FreeCallButton`, a link under the chat input, and the chatbot prompt
  (`lib/chatbot/knowledge.ts`), which suggests it to undecided visitors.
- Large local booking panels and the listing-page introductions share `HostPortraits`
  from `components/guide-portrait.tsx`. `GuideIntro` pairs them with introductory copy.
  `BookingBlock` shows both portraits for direct Cal.com bookings. Set `hosts="radu"`
  for Radu-only classes or `hosts="both"` for local enquiry-only panels.
  `HealingSessionPage` passes through its existing `hosts` setting. Leave external
  referrals without portraits.

## Key file map

| What | Where |
|---|---|
| Route pages | `app/[locale]/<route>/page.tsx` |
| Homepage layout, styles and artwork | `app/[locale]/page.tsx`, `app/[locale]/home.css`, `public/images/prague-home/` |
| Root layout, JSON-LD, body-level `overflow-x-hidden` | `app/[locale]/layout.tsx` |
| Sitemap | `app/sitemap.ts` |
| All page copy, per-locale | `messages/{en,cs,de,ro}.json` |
| Untranslatable proper-noun program names | `lib/brand-names.ts` |
| Class/workshop schedule | `lib/schedule.ts` |
| Blog metadata | `lib/blog/posts.ts` |
| Blog body content (en + per-locale) | `lib/blog/content/**` |
| Chatbot knowledge generator | `scripts/build-knowledge.mjs` |
| Chatbot knowledge (generated, don't hand-edit) | `lib/chatbot/site-knowledge.ts` |
| Chatbot knowledge (hand-written facts + combiner) | `lib/chatbot/knowledge.ts` |
| Shared page-shell components (re-exports `CalEmbed`/`calEmbedAttrs`) | `components/modality.tsx` |
| `CAL_ORIGIN`, `CalEmbed` type, `calEmbedAttrs` helper, `FREE_CALL` (plain module, safe in server components) | `lib/cal.ts` |
| Popup link by Cal slug, usable from server components | `components/book-link.tsx` |
| Loads Cal.com's embed script for the booking popup (mount once per page) | `components/calcom-popup-loader.tsx` |
| Shared desktop and mobile navigation; `<Header home />` overlays the Prague hero and links to `#dates`, `<Header />` uses the dark background and links to `/calendar` | `components/header.tsx`, `app/globals.css` (`--header-height`) |
| Footer nav | `components/footer.tsx` |
| Sacred Geometry I–IV cross-links | `components/sacred-geometry-series-links.tsx` |
| Locale/routing config | `i18n/routing.ts` |

## Editorial & content conventions

- Tone is hopeful/positive, never fear-based (original brief: "make all
  posts positive, bringing hope").
- First-person "I" narrative voice for personal-story blog posts (Radu's own
  voice); third-person for informational/evergreen posts.
- Primary source for Modern Mystery School facts:
  modernmysteryschoolint.com (HQ/international — use as the primary when a
  regional site disagrees), modernmysteryschooluk.com, thedavelanyon.com.
  When sources genuinely disagree on a fact (e.g. program length), say so in
  the copy rather than picking one arbitrarily ("10 to 12 months").
- Programs run by MMS leadership elsewhere (Keys of the Ancients with Dave
  Lanyon, the Kabbalah Ascension Program at HQ) are **referral pages, not
  local bookings** — no `slug`/investment/duration on `BookingBlock`, just a
  link to the official page + "ask Radu about it."
- Diana Coman (Radu's wife) is a co-teacher and equal, not an assistant —
  copy about her should never read as "helping Radu" or subordinate framing.
- New pages/posts default to going live immediately (today's date,
  `readyToPost: true`) unless there's a reason to schedule ahead — ask if
  ambiguous.

## Localization workflow

- New site-wide content (nav entries, new pages meant to ship fully
  localized) goes into **all 4** `messages/*.json` files in one pass, using
  the terminology already established in neighboring namespaces (check how
  "lineage", "initiate", "Workshop", King Salomon's name, etc. are already
  rendered in that language before translating from scratch).
- For genuinely new standalone content (a new blog post, a brand-new page),
  the pattern that's worked well here: ship English first, translate as an
  explicit follow-up once the user confirms wording — this repo iterates on
  English copy line-by-line before translation, and translating too early
  just means re-translating after edits.
- **Validate every `messages/*.json` edit immediately**: `node -e
  "JSON.parse(require('fs').readFileSync('messages/X.json','utf8'))"`. These
  files are large; one bad escape/quote breaks the whole app for that
  locale.
- German "you" is informal (`du`/`dein`), not formal `Sie` — matches the
  site's existing German copy.

## Verification habits

- Run `node_modules/.bin/tsc --noEmit -p tsconfig.json` after every
  substantive edit; a clean run prints nothing.
- Don't trust a script's own success message — spot-check the actual output
  (curl the dev server, read the generated file, diff against git HEAD)
  before calling something done.
- For CSS/visual bugs (overflow, layout), don't reason from source alone —
  measure it. Playwright isn't installed by default:
  `npm install --no-save playwright && npx playwright install chromium
  --with-deps` (doesn't touch package.json/lockfile). For horizontal-scroll
  bugs specifically, `document.documentElement.scrollWidth >
  window.innerWidth` alone can be misleading once `overflow-x: hidden` is
  set on `<body>` (the CSS spec propagates body's overflow to the viewport
  when `<html>` has default overflow, clipping real scrollability while
  `scrollWidth` can still read nonzero from now-invisible content) — confirm
  with a real `window.scrollTo(9999, 0)` + read back `window.scrollX`.
- `ScrollReveal` (`components/scroll-reveal.tsx`) with `direction="left"` /
  `"right"` applies a ±40px `translateX` in its pre-scroll-into-view hidden
  state. A below-the-fold section using it can silently contribute to page
  `scrollWidth` before it's ever revealed — a likely culprit if a "phantom"
  horizontal-scroll bug shows up on a page with no obviously-too-wide
  content.
- Flex rows of badges/pills need explicit `flex-wrap` — plain `flex` doesn't
  wrap to a new line on narrow viewports (real, not phantom, overflow).
- Site-wide horizontal overflow is handled on `<body>` in `app/[locale]/layout.tsx`.
  Fix overflowing content rather than adding per-page overflow wrappers.

## Windows dev-machine gotchas (this specific box)

- **Never rebuild a large file via `head -n N` + append + re-append the
  tail** — this truncates anything after the cut point if you forget the
  tail (lost `lib/blog/posts.ts`'s trailing helper functions this way once).
  Use a precise `Edit` (exact `old_string`/`new_string`) for structural
  inserts into long files instead of shell reconstruction.
- `.next/` can get OneDrive-locked mid-build (`EPERM: operation not
  permitted, rmdir ...` / "resource busy" during `next build`) — unrelated
  to code changes. Clearing `.next` and retrying sometimes helps; when it
  doesn't, `tsc --noEmit` + a dev-server smoke test is a fine substitute for
  a full production build.
- **Nodist** (the Node/npm version manager here) is unreliable for fetching
  *new* versions: `nodist npm add <version>` / `nodist npm <version>` hits a
  broken registry-search call ("Only the first 1000 results are
  available...") **and** leaves a bad pinned-version file
  (`Nodist/.npm-version-global`) that breaks every subsequent `node`/`npm`
  call until it's manually reset back to a known-good version. `nodist add
  <node-version>` + `nodist global <version>` for Node itself works fine.
  For a new npm version: `npm install <pkg>` into a scratch dir with the
  currently-working npm, then manually copy the result into
  `Nodist/npmv/<version>/` and edit `.npm-version-global` by hand.
  Currently pinned: Node 24.20.0, npm 12.0.2.
- Stray `next dev` processes on this machine don't always die cleanly
  (`lsof -ti:3000 -sTCP:LISTEN | xargs kill` can leave a PID that's still
  listening but no longer responding). Don't fight it — let Next.js
  auto-bump to the next free port (it prints which one) and just use that
  port.
- `git status`/diffs on this repo warn about LF→CRLF line-ending
  normalization — cosmetic noise from Windows git config, not a real
  problem; don't "fix" it.
- Playwright's Chromium download is ~300MB the first time — expect it to
  take a minute or so, not an error.
