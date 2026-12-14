---
name: mms-uk-calendar
description: Use when adding local class or community dates to the Prague calendar, preparing MMS UK/EU Google Form drafts for the user to review and send, or tracking confirmed submissions and published listings.
---

# MMS UK/EU calendar

[Teacher form](https://forms.gle/Nnr3P9xDS1rcU4E9A) · [MMS calendar](https://modernmysteryschooluk.com/calendar/) · [Submission log](../../../MMS-UK-SUBMISSIONS.md)

## On every calendar addition

Compare `SCHEDULE` in `lib/schedule.ts` before and after the change by **full slug + local start date**. Include every new date for a locally run class or community event, even in an existing series. Skip empty `dates` and programs hosted by others. For a move, check the old date in the log and flag any listing that needs correction rather than sending a duplicate.

In the same reply, group the new dates by title, link the teacher form, and offer to prepare the entries. The deadline is the **last Monday of each month**, inclusive. If it has passed, use next month's deadline. Give the actual cutoff date and the update date (the **1st** after that cutoff). Flag events before the next update; later months can be submitted in advance. A schedule edit alone is **not** permission to fill or send a form.

## Prepare a draft when asked

**Teachers:** Use **Radu & Diana Coman** as equal co-teachers for every local class except **Empower Thyself** (`empower-thyself`), taught by **Radu Coman** alone. Use the same names in the title, optional bio, submission log and publication check.

1. Check the log and the [public calendar](https://modernmysteryschooluk.com/calendar/) for the same event, teacher, place and date. Check the relevant month in a browser: the calendar loads dynamically. Skip confirmed submissions, even if not yet published. Resolve ambiguous matches with the user; absence from the calendar does not prove a form was never sent.
2. Prepare one response per occurrence, not one per day of a multi-day class. For a backlog, use `getAllUpcomingEvents()` and filter to local events. Read the event's `app/[locale]/<route>/page.tsx` and its `messages/en.json` namespace. For `community#...`, use the matching `EVENINGS` entry on the community page.
3. Open the [form](https://forms.gle/Nnr3P9xDS1rcU4E9A) in the user's browser. Check the title and current questions; use their labels, not saved browser references. Ask about missing or conflicting details rather than inventing answers.

| Form field (required unless noted) | What to prepare |
| --- | --- |
| Class title | Public title, confirmed teacher(s) and city. Keep program names intact. |
| Your website URL for this event | The live English event page: `SITE` from `app/sitemap.ts` + `/` + full schedule slug, retaining any `#` fragment. |
| What students will learn / Who the class is for / What to expect / Teacher bio (optional) | One concise English text box based on the page. Include the public venue and format where useful. |
| Contact details | Verified public event contact, using `CONTACT_EMAIL` and `WHATSAPP_NUMBER` in `components/modality.tsx` where applicable. Never use the signed-in account as the contact by default. |
| Date | Local start date from `SCHEDULE`. Verify the displayed day, month and year. |
| Time - Start and Finish | Use `timeFor(cls, date)` so date-specific overrides win. If the form shows only one time control, enter the start, check AM/PM, and include the full range in Duration. |
| Duration | Confirmed length and start–finish times in Prague local time, including all dates and daily hours for a multi-day class. Respect explicit time ranges over generic durations. |
| Price/investment | Current advertised amount and currency, including applicable rates, or “Free” if verified. |
| Prerequisites (if applicable) | Actual eligibility restrictions, or “None” if explicitly open to everyone. This field is required. |
| Registration link or booking instructions | Verify the page's actual booking link or contact instructions. Never derive a Cal.com slug from the page URL or make a booking. |
| Selected image/graphic for promotion | One supported file, maximum 10 MB. Propose a suitable event image or use the user's chosen file. Get approval for the specific file **before** uploading it to Google. |

## Hand off and record

- Fill and recheck the visible fields in a user-accessible browser. Do not overwrite an existing draft. Google may autosave responses; prepare one live form at a time and keep the remaining drafts as copy-ready answers in chat.
- Show the answers, selected image and any open questions. Leave the form open for **the user to review and click Submit**. Never submit it yourself. If sign-in, upload or browser access blocks preparation, give the form link, field-by-field answers and remaining manual steps. Do not claim the form is ready if fields are missing.
- After the user confirms sending or you observe the form's success message, update the [submission log](../../../MMS-UK-SUBMISSIONS.md) immediately for that occurrence. If the result is unclear, ask the user rather than retrying or logging it. On a publication check, update the same row with the matching public event link.
