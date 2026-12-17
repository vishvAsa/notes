---
title: Goodreads Librarians Playbook
---

Playbook for requesting missing Goodreads book/edition records in the **Goodreads Librarians Group** (group 220), folder **Adding New Books & Editions**.

## Request form & template

- Folder id: `120471` (completed requests move to `[Closed] Added Books/Editions`).
- New-topic form: `https://www.goodreads.com/topic/new?context_id=220-goodreads-librarians-group&context_type=Group` (fields: `topic[title]`, `topic[folder_id]`, `comment[body_usertext]`).
- Template (based on Aug 2025 topic `23205571`, which added *श्रीमद्-रहस्य-त्रय-सार-संस्कृतानुवादः* as book `245800664`):
  - `Title`
  - `* Author(s) name(s)`
  - `* ISBN (or ASIN)` (or `"Doesn't exist."`)
  - `* Publisher`
  - `* Publication Date Year/Month/Day`
  - `* Page count`
  - `* Format`
  - `* Description`
  - `* Language`
  - `* Link`

## Mandatory link & rate limits

- **Non-bookseller source link is mandatory** to verify all details including cover:
  - Acceptable: publisher/author/archive.org scan page or OpenLibrary edition page; Amazon is the only bookseller exception.
  - Librarians (e.g. Brad) bounce requests backed only by an ISBN without a verifiable link.
  - If no public source exists (print-only small-press edition), reply with full title-page transcription and ask what source is acceptable.
- **Rate limit:** only ~2–3 new topics per burst succeed; further posts trigger `"prohibited this topic… Please try again later"` for roughly an hour. Post in bursts of ≤3 with exponential backoff (`60s` doubling, cap `~900s`) via `chrome-agent`.

## Attending to replies

1. Periodically re-open each topic and check for librarian messages (`"message 2:"` by a librarian).
2. Reply promptly with the missing link/source or corrected metadata, politely and briefly (no attribution line — matches group etiquette).
3. When a librarian posts the added book link (`/book/show/<id>`), record it.
4. Shelve the book as **Read** and rate it (standing preference for these traditional texts: **5 stars**), then reply thanks.
5. Update any local tracking/text-log inventory in the same session.
