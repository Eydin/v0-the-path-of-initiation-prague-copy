# Booking and website synchronization

- Keep live Cal.com bookings at `booking.thepathofinitiationprague.com` in sync with the website content. A content-only edit is not sufficient when it changes what visitors can book.
- When changing a session's formats, price, duration, location, hosts, dates, or payment terms, inspect the existing Cal.com event types and update both sides as needed. Preserve unrelated scheduling, conflict checks, booking questions, payment, notification, and cancellation settings.
- If a session is offered in person and remotely, expose both choices on its page and any booking cards using the existing `bookOptions` pattern, each linked to a verified live event with the correct location.
- Preserve working booking URLs where possible. Never invent event slugs or link visitors to an unconfigured event.
- Update affected translations in all four `messages/*.json` files, regenerate `lib/chatbot/site-knowledge.ts` with `node scripts/build-knowledge.mjs`, and inspect the diff.
- Verify the saved Cal.com settings and click through every changed booking option without submitting a real booking. If Cal.com access is unavailable, report the sync as blocked rather than claiming completion.

See `.claude/skills/poip-website/SKILL.md` for the site's booking implementation and maintenance reference.

# MMS UK/EU calendar

- Whenever you add a date to `lib/schedule.ts` for a locally run class or community event, use the [mms-uk-calendar skill](../.claude/skills/mms-uk-calendar/SKILL.md). Include repeat dates and rescheduled occurrences, not just new class titles. Exclude externally hosted programs and undated offerings.
- **In the same reply**, name the events and dates and remind the user to complete the [MMS UK/EU form](https://forms.gle/Nnr3P9xDS1rcU4E9A). Give the dates of the next deadline (**last Monday of the month**) and calendar update (**1st of the following month**). Late submissions roll over one cycle. Updating the website or Cal.com does not submit the form.
- Check the [submission log](../MMS-UK-SUBMISSIONS.md) before preparing drafts. The user reviews and clicks Submit. Whenever a submission is confirmed, update the log; never count a draft or approval as sent.
