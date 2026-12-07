# Pull requests

One entry per pull request, newest first: the place to see exactly what a PR changed and how it was verified, without reopening the diff or the ledger.

The rule from 24 September 2026: every PR adds its own entry here before it merges.

A records PR (a `docs(handoff)` merge) carries the entries of the merges it records, rather than a code change of its own.

How to read an entry: **Readers see** is what a visitor of paddock-tracker.com can notice, or "nothing" when every control ships off.

**Editors get** is what changed in the designer or the admin, or "nothing".

**Files** lists every file the merge commit touched, one line each, in plain words: what changed there, from the PR body, the CHANGELOG entry, or the file's own diff when neither says.

Back-filled 24 September 2026 for #1029 to #1053 (23 and 24 September 2026), from `gh pr view`, each merge commit's `git show --stat`, and `CHANGELOG.md`.

## #1215 · 1.0.324 · O33 (Formula 2's Abu Dhabi sessions take the times fiaformula2.com publishes) · opened 2026-12-07 into `next` on the operator's "Push and open PR", the one Formula 2 gap the desk's ledger note of 7 Dec names (slot O33), on the desk session's brief of 7 Dec and #1208's model; the series' page now prints the times the operator's answer of 24 Nov waited for ("Wait for the series"); reviewed before opening (one fresh-context Sonnet reader, 7 Dec) and the review folded; squash-merged on the operator's "Merge it" (7 Dec) at 1.0.324, the next free number (`next` at d73ab157, 1.0.323; #1214, open with 1.0.324 too, takes the next number at its merge)
**Formula 2's Abu Dhabi weekend gets its session times.** sessions.json has held round 14's four sessions as "time TBC" placeholders since #893 (4 Sep), and #1208 left them so on 24 Nov because fiaformula2.com still printed "TBC". So the round's weekend page reads "The weekend’s session times are not published yet", and a publish drops the round's stored sessions, leaving it without session pages though its results are stored. The four now carry the times the series publishes. Content only.
- **Readers see:** nothing yet; the site is in Coming Soon (7 Dec: https://paddock-tracker.com/ answers its Coming Soon page). After the desk's fetching publish: round 14's weekend page has its bar of four sessions, its results and "Earlier in the weekend", where it read "The weekend’s session times are not published yet"; each session has its own page with its classification (the Feature Race's without its disqualified driver, see Found on the way); December's Calendar lists the four, where the round's card read "Times not published yet."
- **Editors get:** nothing.
- **Files (6):**
  - `content/series/f2/sessions.json` · round 14: Practice 4 Dec 07:05 to 07:50 UTC, Qualifying 4 Dec 11:00 to 11:30, Sprint Race 5 Dec 12:15 to 13:05, Feature Race 6 Dec 09:15 to 10:20; `dateOnly` removed from the four.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.324, `next` being at 1.0.323.
- **Source (read 7 Dec, 08:17 UTC):** https://www.fiaformula2.com/en/racing/2026/yas-marina, whose own race entry was last updated on 6 Dec at 16:38 UTC (`updatedAt` 2026-12-06T16:38:12.841Z) and whose copy holds the weekend's after (every session "completed", the Feature Race's result, news of 6 Dec) and no "TBC". Its schedule prints "07:05 - 07:50", "11:00 - 11:30", "12:15 - 13:05" and "09:15 - 10:20" under "My time", its JSON-LD holds those as UTC instants (`2026-12-04T07:05:00.000Z` and so on), and its race data holds the track's times (`2026-12-04T11:05:00` and so on, `gmtOffset "+04:00"`, `timezone "Asia/Dubai"`); a `node -e` probe turns the track's times into exactly the page's instants. formula1.com's full timetable for the weekend (https://www.formula1.com/en/latest/article/formula-1-etihad-airways-abu-dhabi-grand-prix-2026.5mmDojxBdiltjPgeIxAKOq, published 5 Nov, "Abu Dhabi is 4 hours ahead of UTC") lists "FIA Formula 2" Practice Session 11:05 - 11:50, Qualifying Session 15:00 - 15:30, Sprint Race 16:15 - 17:05 and Feature Race 13:15 - 14:20: the hours #1208 recorded and left unstored. The four sit clear of Formula 1's five at the same circuit (`tests/session-times-integrity.test.ts`).
- **Verification** (after the last edit): tsc 0; lint 0 errors (the 2 known warnings); vitest 285 of 285 files and 3,258 of 3,258 tests passed. Round 14's entries as a fetching run writes them (a probe on the publisher's own path, TZ=UTC, the series' feed answering): against `f2/calendar.json` on paddock-data e844bde5, exactly round 14's four differ. That file in a scratch copy of e844bde5, rendered from stored data with the branch: 869 pages before and 873 after (12,649,175 and 12,689,836 bytes); four differ, /calendar/, /calendar/2026-11/, /calendar/2026-12/ and /series/f2/2026/round-14/; four are new, round 14's /practice/, /qualifying/, /sprint-race/ and /feature-race/; none goes; the other 865 byte-identical. The four `R weekend f2 R14 …: stored, not in the timetable` lines go. The stored results agree with fiaformula2.com's where compared, the Feature Race's first five (Alexander Dunne first in 1:11:24.054 with 19 points; Ugochukwu disqualified) and the Sprint's winner, Dino Beganovic; the Feature Race's page lists 21 of the 22 starters (Found on the way). Not run: a browser check of the theme (WordPress Playground); the pages come from code this change does not touch, seen in a browser in #1208 and #1210.
- **Reviewed:** one fresh-context Sonnet reader, 7 Dec, before the PR opened (220,592 tokens, 164 tool calls, about 33 minutes; its report `o33-f2-abu-dhabi-review.md` in the session notes): mergeable after fixes, 0 blockers, 1 should-fix, 6 nits, all in the records. It fetched the series' page itself and found the four times right to the minute, start and end, formula1.com agreeing, and reproduced the gates, the probe byte for byte and both renders. Folded: the Feature Race page's missing row, which "full results" in the release note hid (S-1); the race entry's own date as the page's freshness, in place of the cache's age (N-1, N-2); the strip quoted as printed (N-3); the placeholders' origin in this entry (N-4); the 7 Dec note named as the desk's (N-6). Left: the stale comment in `lib/types.ts` (N-5, under Found on the way).
- **After the merge:** the desk's publish from `next`, a run that fetches (never `--from-ref`), on GitHub's runner (UTC), not a fetching run on this computer (in Athens' zone it stores the feeds' date-only entries two hours early); the workflow is off for timed runs (`disabled_manually` on 7 Dec), so the run is the desk's dispatch. Its log reads `calendar f2 OK 59 sessions`, never STALE (a STALE run keeps the stored calendar and still ends with exit 0), with no `R weekend f2 R14 …: stored, not in the timetable` line; `f2/calendar.json` on `paddock-data` then holds round 14's four entries with the new hours and `dateOnly: false`. It writes /calendar/, /calendar/2026-11/, /calendar/2026-12/ and /series/f2/2026/round-14/, and makes the four session pages under it. Whether the Feature Race's page goes up before the disqualification fix is the operator's call. No theme upload.
- **Test after the publish** (each line to be seen on the site by the desk first; the theme's turning of UTC into the reader's time was not run here):
  1. Sign in first, as the site is in Coming Soon: open https://paddock-tracker.com/wp-admin/, choose "Log in with WordPress.com" and sign in with the Paddock account.
  2. On a laptop, open https://paddock-tracker.com/series/f2/2026/round-14/. The bar under the title lists Practice (Fri · UGO), Qualifying (Fri · SLA), Sprint Race (Sat · BEG) and Feature Race (Sun · DUN); beside the "Final" label the strip reads "Alexander Dunne won the Feature Race, and the Sprint went to Dino Beganovic".
  3. Click "Feature Race" in the bar. Its page reads "Sunday 6 December · 13:15 at the track" with 11:15 as your time in Athens, and its classification starts with Alexander Dunne.
  4. On a phone, open https://paddock-tracker.com/calendar/2026-12/. Formula 2's Abu Dhabi card lists Practice 09:05 and Qualifying 13:00 on Friday, the Sprint Race 14:15 on Saturday and the Feature Race 11:15 on Sunday (your time in Athens).
- **Found on the way, not changed here (for IDEAS):** a disqualified driver drops out of a Formula 2 or Formula 3 race table and the drivers behind are numbered one place too far: `isClassified` (`lib/results/fom-api.ts:187-191`) takes only FOM's "666" for no place, so its "66666" (`lib/wp/multi-race.ts:39`) counts as a place, and `raceTable` (`lib/wp/render.ts:217-219`) drops that row; round 14's Feature Race shows it first (21 rows, places 1 to 17 and 19 to 22, no Ugochukwu); the fix, with a test holding a disqualified driver, is a slot of its own. Formula 2's roster gives Laurens van Hoepen the code VHO (`content/series/f2/drivers.json:63`), and fiaformula2.com's results print HOE. `data/season-archive/2026/f2.json`, the season archive's capture of 28 Aug, still holds round 14's placeholder hours. `lib/types.ts:238-240` still says Formula 2's Baku and Yas Marina rounds are "TBC" on fiaformula2.com. `lib/design/component-render.test.tsx`'s "the Filters region over the calendar" makes a real upstream call (better-f1-calendar.vercel.app answered 402) and timed out once at 5,000 ms in a full run on 7 Dec.

## #1213 · 1.0.323 · O28 (Formula 1's lap chart waits out jolpi.ca's 429) · opened 2026-12-02 into `next` on the operator's "Push and open PR", after the four ways shown side by side in plan mode on 2 Dec (wait, then go on, recommended; keep the pages read across runs; both; no change) were answered "Wait, then go on" (`next` at 25be16d7, 1.0.321); `next` at 4485cb24 (#1212, 1.0.322) merged in after the PR opened, this PR taking 1.0.323, the next free number; reviewed on the operator's "ensure all nested sessions keep going", as the desk forwarded it (said in the desk session, 2 Dec, about 20:05 UTC), and the review folded; the fold pushed and squash-merged on the operator's "Push and merge" (2 Dec) at 1.0.323, the next free number (`next` at 1.0.322)
**Formula 1's lap chart waits out jolpi.ca's 429 and goes on.** `f1Laps` stopped a run's laps at jolpi.ca's first 429 and asked the race again from its first page next run, so Qatar's lap chart (round 22, 14 calls) was stored in none of #1211's three counted runs: each met a 429, after 20, 27 and 20 calls. Each lap-chart call now goes through `sendWithRetry`, the publisher's WordPress 429 handler: a 429 is waited out as its Retry-After says, 30 s without one, up to five tries, none ending past the lap chart's four minutes.
- **Readers see:** nothing yet; the site is in Coming Soon (2 Dec: https://paddock-tracker.com/ answers its Coming Soon page). After this PR's merge into `next` and the desk's fetching publish of `/series/f1/`: Qatar's lap chart on https://paddock-tracker.com/series/f1/2026/round-22/race/, then Abu Dhabi's once its race is run (round 23, 6 Dec) and its laps are asked.
- **Editors get:** nothing.
- **Files (8):**
  - `scripts/wp-publish.mts` · `f1Laps`: `ask` sends through `sendWithRetry` with `until: deadline` (the lap chart's four minutes, `LAPS_MS`); the 600 ms gap and the call count are per try, so a retry is spaced and counted like any call; each 429 logged as `F` with the answer's headers and the start of its body; a 429 when the tries end still throws `Throttled`; the `W` summary counts the waits; the doc comment names both layers (Cloudflare's 429 with a Retry-After, jolpica's own without).
  - `lib/wp/render.ts` · `retryWait` and `sendWithRetry` take an optional deadline, `until`: a wait that would end after it ends the tries; WordPress's calls pass none and behave as before.
  - `lib/wp/render.test.ts` · 2 tests in the "WordPress's 429 (O33)" block: a wait ending after the deadline is not taken (30 s fits exactly, 1 ms short ends the tries, the same for a Retry-After of 10 s, and a Retry-After of 0 is weighed as the 1 s it waits); a 429 waited out while the deadline allows, then returned with no more tries, the last line logged with jolpi.ca's URL.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.323, `next` being at 1.0.322.
- **Sources (read 2 Dec):** jolpi.ca's limits, https://github.com/jolpica/jolpica-f1/blob/main/docs/rate_limits.md (4 calls a second, 500 an hour, 429 when exceeded, no wait named); jolpica-f1's `jolpica_api/authentication/throttles.py` (`RatelimitThrottle`, no `wait()`), Django REST framework's `rest_framework/views.py:91` (Retry-After only with a wait), django-ratelimit's `django_ratelimit/core.py:112` (the hour's fixed window per address); the 429s' own headers in the dry run (`server=cloudflare`, `cf-cache-status=BYPASS`, `content-length=0`, Retry-After 37, 13 and 1 s); https://www.formula1.com/en/results/2026/races/1301/qatar/race-result.
- **Verification** (2 Dec): a counted fetching dry run (`--openf1-max 0`) into a fresh copy of `paddock-data` a6a0f371, where round 22 was a miss due again, with this code but for one comment: three 429s waited out (`laps.json` at offsets 500 and 700, Retry-After 37 and 13 s; the pit stops, 1 s), then `F laps f1 R22 OK 57 laps 17 calls` and `W laps f1 1 of 1 races asked, 17 calls, 3 waits after a 429; f1/laps.json changed`; 31 calls to api.jolpi.ca, 3 of them 429; Formula 1's other lines as in #1211's runs; `feeds 40 OK, 2 STALE, 0 MISSING; 837 pages; exit 0` (Formula 1's calendar, the 402; WRC's standings, www.wrc.com's 404). GitHub's runner without this change: the desk's publish run 46963505486 on `next` at 4485cb24 (2 Dec, 20:27 to 20:34 UTC, `/series/f1/` only) logged `api.jolpi.ca responded 429 Too Many Requests`, then `F laps f1 R22 THROTTLED: the rest next run` and `W laps f1 1 of 1 races asked, 10 calls; f1/laps.json unchanged`. The stored round 22: 57 laps, 22 drivers, Antonelli, Russell and Piastri first, second and third at the flag on 57 laps, as formula1.com's race result; the dry run's `/series/f1/2026/round-22/race/` carries the lap chart. The dry run ran before `next` at 4485cb24 (#1212) was merged in; #1212 changes the publisher's page listing, not the lap chart. After the last edit, with it merged in: `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known `_encoding` warnings; `npm test` 285 files, 3,258 tests passed (`next` 3,256, the 2 above). Not run: the planned stand-in run (a synthetic 429 without a Retry-After); the unit tests cover the 30 s default and the deadline.
- **After the merge:** the change reaches the publish job with this PR's merge into `next`, the job's branch. A fetching publish run that asks a race's laps logs `laps f1 R<n> OK …`; each 429 met logs its `F laps f1 429 …` line with the answer's headers, and the summary counts the waits. If the tries still end, the race logs `THROTTLED: the rest next run` as before; its 429 lines then show whether keeping the pages read across runs is needed (the operator's word). The note: `f1-laps-429-note.md` in the session notes.
- **Reviewed:** one fresh-context Sonnet reader, 2 Dec, on the operator's "ensure all nested sessions keep going", as the desk forwarded it (317,851 tokens, 75 tool calls, about 17 minutes; its report `f1-laps-review-1213.md` in the session notes): mergeable after fixes, 0 blockers, 2 should-fix, 7 nits. It probed every retry path (no Retry-After, seconds, a date, above the cap, a deadline, the fifth try, a non-429 error, the fetch's timeout), found WordPress's callers unchanged, the lap chart's calls under 4 a second, and the records' figures matching their evidence. Folded: the release note said Paddock waits as long as it is asked, where a wait above two minutes ends the tries (R1); this review in the records (R2); the date out of `f1Laps`' comment (N1); a test that the deadline weighs the wait taken, not the Retry-After asked (N3); WRC's STALE standings named by their 404 (N5). Left: the branch's first commit says 1.0.322, and the squash takes the PR's title (N2); the test block keeps its name, "WordPress's 429 (O33)" (N4); the deadline ending the tries was not met live, and the unit tests and the reviewer's fake-clock probe cover it (N7).
- **Found on the way, not changed here (for IDEAS):** GitHub's runner now meets the 429 too (run 46963505486, above); its earlier clean record (rounds 19 and 20 on 12 Nov, run 43217207140; round 21 on 22 Nov, run 45026478501) predates jolpi.ca's late-November changes; two lines of the desk's plan still say the first 429 stops the lap chart (`docs/plan/components-programme.md:395`, `docs/plan/ledger.json:2683`; N6, for the desk); the run's other jolpi.ca calls (the season's results pages in `lib/results/f1.ts`, qualifying, sprints, standings: 14 calls) go back to back, unspaced, outside any 429 handling, and a 429 there would leave those feeds STALE for the run (none seen yet).

## #1212 · 1.0.322 · O10 (the publisher lists the site's pages in id order) · opened 2026-12-02 into `next` on the operator's "Push, PR, review", on the plan approved in plan mode on 2 Dec, from the desk's finding of 2 Dec; built from `next` at 81299e7f (1.0.320), with `next` at 25be16d7 (#1211) merged in; reviewed on the same word and the review folded; the fold pushed and squash-merged on the operator's "Push and merge" (2 Dec) at 1.0.322, the next free number (`next` at 1.0.321)
**The publisher's listing in id order.** The publisher finds each page it owns by listing the site's pages a hundred at a time, and it asked for them in no order. WordPress then sorts by date, pages made in the same second tie, and a tied page can drop out of both hundreds it sits between or come in both. On 2 Dec the listing missed page 5571 (IMSA's round 3 Practice 1) and listed 5573 twice, and a publish made 5571 again: the copy, page 6472, at `/series/imsa/2026/round-3/practice-1-2/`, in the trash since 09:17 UTC. The listing now asks `orderby=id&order=asc`, as `scripts/wp-backup.mts` does.
- **Readers see:** nothing; the site is in Coming Soon. After this PR's merge into `next`, the next publish lists the site's pages in id order, so no page is lost or repeated through a tie in their dates: the job runs from `next`, GitHub's default branch (`main` holds no publisher).
- **Editors get:** nothing.
- **Files (8):**
  - `lib/wp/render.ts` · `listingPath(page)`: the listing's request, in id order, moved out of the script so a test can read it.
  - `scripts/wp-publish.mts` · `listPages` asks `listingPath(page)`; the import.
  - `lib/wp/render.test.ts` · 1 test, "WordPress's page listing (O10)", matching the 429 `describe` beside it: the request carries `orderby=id`, `order=asc`, `per_page=100` and its page.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.322, the next free number (`next` at 1.0.321).
- **Defaults taken in the build** (the plan's, as approved):
  - The request moved to `lib/wp/render.ts`, as `sendWithRetry` was, because importing the script runs a publish.
  - Commit tag `[O10]`, as #1211 and the script's first line use.
  - Version 1.0.322, after #1211's 1.0.321, which merged first.
  - The proof script in the session's scratchpad, not the repo.
- **Verified** (2 Dec, after the last code edit, with `next` at 25be16d7 merged in):
  - Test first: before the order, "AssertionError: expected null to be 'id'"; after it, 1 passed.
  - The live site, read-only: GETs only, through `sendWithRetry`, 09:32 to 09:35 UTC; four 429s with no Retry-After, each waited out.
    - With `listingPath`: X-WP-Total 799, 8 hundreds, 799 rows, 799 distinct ids, in ascending order.
    - With the old request: 799 rows, 798 distinct ids, 5573 twice and 5571 missing.
  - The copy, one GET at 10:57 UTC: page 6472, slug `practice-1-2__trashed`, status trash, made 08:41:36 UTC, changed 09:17:12 UTC.
  - `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known `_encoding` warnings; `npm test` 285 files, 3,256 tests passed (`next` 3,255, the 1 new).
- **Found, not changed:**
  - Three silent stops in the listings, none reached today:
    - the publisher's cap of fifty hundreds (5,000 pages);
    - its `X-WP-TotalPages` read as 1 when the header is missing (`?? '1'`), which would end the listing after its first hundred;
    - the backup's cap of a hundred hundreds.
  - The reviewer's idea, for the desk's IDEAS: after the loop, compare the rows with `X-WP-Total` and the distinct ids, and stop before any write when they differ. That one check would catch a tie, a cap, a missing header and a page moved mid-listing.
  - The desk's `rest-check-f1.mjs` lists without an order. It is outside the repo and is reported in the desk's note.
  - The desk's listing counted 800 pages that morning, and this PR's probe 799 at 09:32 UTC. The copy went to the trash at 09:17 UTC, one page fewer; the desk can place that against the time of its read.
- **Review:** on the operator's "Push, PR, review" (2 Dec; the app read the 5-hour limit at 19% at the word and 26% at the start): one fresh-context Sonnet reader, 321,412 tokens, 93 tool calls, about 20 minutes. Its report is `wp-listing-review-1212.md` in the session notes. **Mergeable after fixes:** 0 blockers, 3 should-fix, 5 nits.
  - It found the premise right:
    - WordPress's REST reference and core: order defaults to desc and orderby to date; `id` is accepted and mapped to `ID`.
    - The MySQL manual: rows equal in ORDER BY come back in any order, and LIMIT can change it.
  - It found the test failing against the old request and under five mutations, and no other unordered listing in the repo.
  - Folded:
    - `next` merged in, #1211 having merged first (R1).
    - The records named the merge into `main` as the step that brings the fix, where the job runs from `next` (R2).
    - The two totals of 2 Dec, and the copy, found already in the trash (R3).
    - The incident taken out of `listingPath`'s comment (N1).
    - One wording for when the checks ran (N3).
    - The release note's last sentence and the title no stronger than the caveat (N4).
    - Two more silent stops listed (N5).
  - Left: the test guards the request, not its call in the script, which cannot be imported (N2).

## #1211 · 1.0.321 · O10 (Formula 1's results and standings from jolpi.ca again) · opened 2026-12-02 into `next` on the operator's "Push and open PR", after the three sources shown side by side on 30 Nov (jolpi.ca named, recommended; OpenF1; curated by hand) were answered "keep going" (`next` at 81299e7f, 1.0.320); reviewed on the operator's "Under 60%: review" (2 Dec); the review folded, pushed and squash-merged on "Push, then merge" (2 Dec) at 1.0.321, the next free number
**Every request to jolpi.ca names Paddock.** Formula 1's race results, sprints, qualifying, standings and lap charts come only from jolpi.ca, which from 25 Nov answered "403 Forbidden" to the operator's computer and on 30 Nov to GitHub's runner, so `paddock-data` stopped at round 21, Las Vegas. jolpi.ca requires every request to name its app as "AppName/version", and Paddock's sent Node's default, "node". Each request to api.jolpi.ca now carries `User-Agent: Paddock/1.0.321`, the version taken from package.json; every other host's request goes as before.
- **Readers see:** nothing yet; the site is in Coming Soon. After this PR's merge into `next` and the desk's fetching publish of `/series/f1/`: Qatar's Grand Prix (round 22) on its weekend's pages with its qualifying, the standings after round 22 (Antonelli 427), Qatar's row on Formula 1's Results; then Abu Dhabi's once jolpi.ca has it.
- **Editors get:** nothing.
- **Files (9):**
  - `lib/fetch-upstream.ts` · `JOLPICA_USER_AGENT` (`Paddock/` and `APP_VERSION`); in `fetchUpstream`, a request to api.jolpi.ca that names no agent of its own gets it, and any other host's init is passed on as it is.
  - `scripts/fetch-title-race.mts` · the same agent on its raw `fetch` (the by-hand step after a season's last race).
  - `lib/results/f1.test.ts` · 2 tests: the last race's, the season's and the sprints' calls carry the agent; a call without init carries it (the publisher's qualifying and lap charts pass none), a caller's own agent is kept and another host gets none.
  - `lib/standings/f1.test.ts` · 1 test: both standings calls carry the agent.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.321, `next` being at 1.0.320.
- **Sources (read 30 Nov):** jolpi.ca's docs, the "Custom User Agent" section of https://github.com/jolpica/jolpica-f1/blob/main/docs/README.md; its announcement of 26 Jul 2026, https://github.com/jolpica/jolpica-f1/discussions/386 (default agents such as "node" may be blocked from 21 Aug); https://github.com/jolpica/jolpica-f1/issues/419 (the same 403 from 23 Nov 09:12 UTC; the owner points to the announcement); its terms, https://github.com/jolpica/jolpica-f1/blob/main/TERMS.md (non-commercial use free; blocks for abuse). Read 2 Dec: https://www.formula1.com/en/results/2026/races/1301/qatar/race-result, https://www.formula1.com/en/results/2026/drivers and https://www.formula1.com/en/results/2026/team.
- **Verification** (2 Dec): a probe from the operator's computer, three reads with the agent, all `200 OK` (round 22 in `current/last/results.json`, the standings after round 22). Before the review, two counted fetching dry runs into one copy of `paddock-data` a6a0f371: `F standings f1 OK 36 rows`, `F results f1 OK 506 rows`, `F results f1-sprints OK 6 items`, `F results f1-qualifying OK 22 items`, `N standings f1 OK changed`, `N results f1 OK changed`, then the same lines unchanged; 21 and 28 calls to api.jolpi.ca, none refused with 403, one 429 in each (the lap chart's). After the review's fixes, the last code edit: `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known `_encoding` warnings; `npm test` 285 files, 3,255 tests passed (`next` 3,252, the 3 above); with the rule switched off all 3 new tests fail; a third counted run into a fresh copy of a6a0f371: the same six OK lines, `changed` included, 21 calls to api.jolpi.ca, none 403, one 429 (the lap chart's); IMSA's and WEC's standings timed out in that run, hosts this change does not touch, OK in the first two. The stored round 22 equals formula1.com's race result in its 22 drivers' order, Antonelli's 1:23:58.209 and every row's points; the standings after it equal formula1.com's for 25 of 25 drivers and 11 of 11 teams.
- **After the merge:** the fix reaches the publish job with this PR's merge into `next`: the job runs from `next`, GitHub's default branch, as all its runs have (`gh run list --workflow wp-publish.yml`). The desk's fetching publish of `/series/f1/` should log the six OK lines above and no `api.jolpi.ca responded 403`; `N calendar f1 STALE (calendar feed did not answer)` stays (the feed answers 402). The desk's note: `f1-jolpica-403-note.md` in the session notes.
- **Reviewed:** one fresh-context Sonnet reader, 2 Dec, on the operator's "Under 60%: review" (417,260 tokens, 129 tool calls, about 29 minutes; its report `f1-jolpica-review-1211.md` in the desk's notes): mergeable after fixes, 0 blockers, 3 should-fix, 5 nits; it found the code correct for every shape of init, every jolpi.ca call covered, and every figure in the records matching its evidence. Folded: the records named the merge into `main` as the step that brings the fix to the publisher, where the job runs from `next` (R1); a test for a jolpi.ca call without init, which the publisher's qualifying and lap charts make (R2; with the rule off all 3 new tests now fail, where 2 did); Wikipedia's 429 and wrc.com's 403 were put down to the default agent, where those calls send a Chrome one (R3); the one-caller helper inlined into `fetchUpstream` (N1); the incident's date out of the comments (N3). Left: the Worker's dry-run size (N2): `npm run cf:build` stops in this worktree before compiling, as its packages resolve from the parent checkout ("Next.js inferred your workspace root", next/package.json not found from the project directory); the reviewer counted the change adds `lib/version.ts` and `package.json` (3,442 bytes) to `lib/design/page-frame.tsx`'s closure, both already in every `(app)` route through `components/Footer.tsx`. Edge shapes no caller sends (a trailing-dot host, a port, an empty agent; N4). Whether GitHub's runner is accepted with the agent shows in the first publish run after the merge (N5).
- **Found on the way, not changed here (for IDEAS):** Qatar's lap chart is not stored: jolpi.ca's rate limit answered 429 once in each counted run, and `f1Laps` stops a run's laps at the first 429 (a follow-up session, "F1 lap chart: keep going after jolpi.ca's 429", started by the operator on 2 Dec); Formula 1's calendar feed, better-f1-calendar.vercel.app, answers "402 Payment Required" (one line, `"icsUrl": ""`, would make the curated calendar the source); Wikipedia answered 429 ("please respect our robot policy") in the counted runs and www.wrc.com 403 in the run of 30 Nov, to calls that already send a Chrome agent (`lib/results/formula-e.ts`, `lib/results/wrc.ts`, `lib/standings/wrc.ts`), so not this cause; jolpi.ca's terms make free use non-commercial (https://github.com/jolpica/jolpica-f1/blob/main/TERMS.md), and the named agent makes Paddock's use attributable to it (the theme carries no ads today).

## #1210 · 1.0.320 · O33 (Task 2.b: family A's pages: Formula 2, Formula 3, MotoGP, WorldSBK and DTM; theme 0.1.28) · opened 2026-11-25 into `next` on the operator's "Push and open PR", Task 2.b's PR 3, on the plan approved in plan mode on 24 Nov with its 19 defaults and the operator's answers ("Greyed, as drawn", "Small PR now", "Clinched in …"; before the push, 24 Nov: "The rounds file's name", "Not sprints, as Formula 1", "Formula 2's own table", "Small data PR first"; after it, 25 Nov: "Formula 1's words"; after the review, 26 Nov: "Initial where two clash", "Series first", "Follow-up PR"), with `next` at 7597471a (#1209) merged in; reviewed on the operator's "Review now" (25 Nov), resumed on "Resume it there" (26 Nov), the review folded and pushed on "Push" (30 Nov); squash-merged on the operator's "Merge" (30 Nov) at 1.0.320 and theme 0.1.28, the next free numbers (`next` at 1.0.319 and 0.1.27)
**Family A's series pages.** Formula 2, Formula 3, MotoGP, WorldSBK and DTM leave the plain pages for round 2's design, as drawn on Multi-Race Weekend Drafts (O, W, X) and the three drawings answered on 12 Nov: an Overview, Results, Standings with Who can still win it (every point counted) or the season's title box, Champions with each series' footnote and sibling door, a season page, each round's Overview (one results table with tabs, the weekend's points first) and a page a session. The parts Formula 1's pages use take options, each defaulting to Formula 1's output, so Formula 1's pages stay byte for byte as they are.
- **Readers see:** nothing yet; the site is in Coming Soon (30 Nov: https://paddock-tracker.com/ answers its Coming Soon page). After the desk's publish: the five series' Overview, Results and Standings in the new design, and 415 new pages under /series/f2/, /series/f3/, /series/motogp/, /series/wsbk/ and /series/dtm/ (Formula 2 66, Formula 3 49, MotoGP 131, WorldSBK 110, DTM 59, on the data of 22 Nov): Champions, the season page, each round's Overview and a page a session; /series/ links the five series and their weekends; the Calendar's family A cards gain "Weekend page →"; the Champions pages of Formula 1, FIA WEC, IMSA and GT World open their "Formula 2 champions" door. A weekend's or a session's tab and search title begins with its series ("Formula 2 · Australian Grand Prix 2026"); riders who would share a code are told apart by their initial (MotoGP's MMA, AMA, JMA and LMA for four MAR). The five plain `/series/<slug>/calendar/` pages are no longer built.
- **Editors get:** nothing.
- **Files (25):**
  - `lib/wp/render.ts` · `SeriesSite.champions`, a Champions page's footnote, sources and sibling door, checked by `siteOf`; `FamilyKit.raceName`, the family's name for a stored race; `SeriesData.codes`, family A's code for each name, which `codeOf` reads first.
  - `lib/wp/series.ts` · options, each defaulting to Formula 1's output: `raceWins` marks a round whose last race was called off `only` (MotoGP's round 18: counted as run, never as a win); `seriesOverview` and `seriesResults` take the family's race names (the tile's code and "Sprint", a Results row's earlier races, "GP called off"); `standingsBlock` exported with the person's word and a manufacturers' table without wins; `seriesStandings(d, options)`: the person's word, the family's wins, points left and head, each stored table after the first, the season's title box (`clinchedLine`: "Clinched in Feature Race 2 at Madrid on 13 September, …"); `seriesChampions(d, options)`: each series' words, its footnote from content; `championsFoot` reads the sibling door from content; `counted` counts a paying session kept beside the races (DTM's qualifying); `surname()` keeps a particle ("over di Grassi", "di Resta", "Sprint: del Pino"), by family C's rule (`surnameOf`, which this file cannot import), a crew's string as before; `madeCode`, and `codeOf` reads `SeriesData.codes` first.
  - `lib/wp/weekend.ts` · `championship` counts DTM's qualifying points; `seasonPage` names a called-off race on its round's tile ("Sprint: Márquez · Grand Prix called off").
  - `lib/wp/multi-race.ts` · the kit, `multiRaceKit`: the label bridge (the timetable's names in the bar and the addresses, the stored races behind them), each session's state (run, still to run, no results, not stored, called off), the Final line, one results table with tabs (the weekend's points first, a column a race, every scorer; then each race's top ten), the cards, grouped qualifying's order by the series' rule (`groupsGrid`), points left by each series' scale (`multiRaceLeft`), wins (`multiRaceWins`, every race but a sprint), the Standings head; `spelledAsRoster` spells every name as drivers.json writes it and joins team colours by the name folded or under `also`; `codesOf`, each person's code (drivers.json's, else the surname's first three letters, or the given name's first letter and the surname's first two where two people of the series would share three; one person is one initial and surname, so the feed's "Emerson Fittipaldi" keeps the roster's FIT); a weekend's and a session's title begin with the series; no Results section on a weekend whose every race was called off.
  - `scripts/wp-publish.mts` · `KITS.A`; beside family C's line, the spelling, the colour join and the codes (`SeriesData.codes`), logging each team drawn grey.
  - `content/series/f1/meta.json` · Formula 1's Champions footnote and its "Formula 2 champions" door moved under `site.champions` (its page byte-identical).
  - `content/series/f2/meta.json` · `site` family A with every page; the Champions footnote (GP2 from 2005 to 2016, renamed in 2017) and the door to Formula 1's champions.
  - `content/series/f3/meta.json` · the same; the footnote (GP3 from 2010 to 2018, FIA Formula 3 from 2019) and the door to Formula 2's.
  - `content/series/motogp/meta.json` · the same; the footnote (the 500cc class until 2001) and the door to WorldSBK's.
  - `content/series/wsbk/meta.json` · the same; no footnote, the door to MotoGP's.
  - `content/series/dtm/meta.json` · the same; the footnote (DTM's two lives) and the door to GT World Challenge's.
  - `content/series/motogp/drivers.json` · `also`: LCR Honda ("Castrol Honda LCR", "Pro Honda LCR"), Monster Energy Yamaha MotoGP ("Monster Energy Yamaha MotoGP Team"), SuperFile Trackhouse MotoGP Team ("Trackhouse MotoGP Team").
  - `content/series/wsbk/drivers.json` · `also`: Team Pata GoEleven ("Team Goeleven"), Yamaha Motoxracing WorldSBK Team ("Motoxracing WorldSBK Team"), MGM Racing Performance ("MGM Optical Express Racing"), Superbike Advocates Racing ("Superbike Advocates"); Tommy Bridewell ("Thomas Bridewell").
  - `content/series/dtm/drivers.json` · `also`: Winward Racing ("Mercedes-AMG Team Winward").
  - `wp-theme/paddock/style.css` · family A's marked block (`.pd-fa-*`: the points table, the groups' headings, the title box, the circuit map, the phone rules); Version 0.1.28.
  - `tests/fixtures/multi-race.json` · new, on the operator's word with the plan: `paddock-data` 868b8dc4 for the five series, the rounds the tests read whole with their sessions (Formula 2's 4, 11, 12 and 13; Formula 3's 2, 8 and 9; MotoGP's 17, 18, 21 and 22; WorldSBK's 9 and 12; DTM's 4 and 8).
  - `lib/wp/multi-race.test.ts` · 32 tests: the kit's parts, and each series' pages built from the saved document; after the review, Formula 3's, WorldSBK's and DTM's points left (67, 62, 56, worked by hand from each scale), both round 9s, a Superpole Race win, the particles, a weekend with no race run, the codes and the titles. Round 18's bar and tile expect MMA where the drawing had MAR, as answered.
  - `lib/wp/series.test.ts` · 9 tests: a family's words, races, wins, points left, title box and Champions; Formula 1's setting expects `site.champions` (an intended change, no assertion loosened).
  - `lib/wp/weekend.test.ts` · 2 tests: `championship` with a paying qualifying; `seasonPage`'s called-off tile.
  - `lib/wp/render.test.ts` · 1 test: `siteChampions`' checks; Formula 1's site expects `site.champions`.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.320, `next` being at 1.0.319.
- **Sources (read 24 Nov):** the Champions footnotes from Wikipedia (each `meta.json`'s `site.champions.sources`: https://en.wikipedia.org/wiki/FIA_Formula_2_Championship, https://en.wikipedia.org/wiki/FIA_Formula_3_Championship, https://en.wikipedia.org/wiki/List_of_Grand_Prix_motorcycle_racing_World_champions, https://en.wikipedia.org/wiki/Deutsche_Tourenwagen_Meisterschaft); the `also` names against motogp.com's teams page, trackhouse.com (5 Jun), worldsbk.com's 2026 grid (27 Nov 2025) and its entry article, motorsport.com's DTM standings and dailysportscar (24 Feb 2026); the grouped orders against Formula Scout (Formula 3 Monaco), the reports after De Palo's disqualification (Formula 3 Monza), motorsportweek and racingnews365 (Formula 2 Monaco); the facts against fiaformula2.com, fiaformula3.com, motogp.com, worldsbk.com and dtm.com (the reader's file, `task-2b-pr3-facts.md` in the shared notes).
- **Verification** (26 Nov, after the review's fixes, the last code edit, on the tree with `next` at 7597471a merged in): `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known `_encoding` warnings; `npm test` 285 files, 3,252 tests, all passed (`next` 3,208; the 44 above); `npx vitest run lib/wp/multi-race.test.ts` 84 passed. The shared options alone (da3dec36): the stored-data dry run on `paddock-data` 868b8dc4, 389 pages, `diff -rq` against `next`'s render empty. The stored-data dry run on 868b8dc4, this branch against `next` at 7597471a: 389 pages to 799 (8,407,218 to 12,049,007 bytes); outside family A only /series/, /calendar/ and its months February to December 2026 (the cards' "Weekend page →") and the Champions pages of Formula 1, FIA WEC, IMSA and GT World (the door "Formula 2 champions", "Coming" to "Open →") differ, as planned; Formula 1's other 143 pages byte-identical; gone: the five plain `/series/<slug>/calendar/`; new: 415 (3,436,556 bytes); family A's 405 weekend and session titles begin with the series, none of the 799 shared across series (62 were). Grouped qualifying's order by the series' rule: Formula 3 Monaco 30 of 30 places as Formula Scout's; Formula 3 Monza as reported after De Palo's disqualification; Formula 2 Monaco places 1 to 16, 18, 20 and 22 as motorsportweek's and racingnews365's, John Bennett NC as in Formula 2's own Group A table, his best lap deleted (the operator's "Formula 2's own table"). The facts, one Sonnet reader against the series' own sites: 55 PASS; 7 FAIL, the six WorldSBK times (put right by #1209) and DTM's team names (motorsport.com's, left as stored); 2 UNCHECKED, MotoGP's and DTM's regulation texts (PDFs behind 403), their scales checked against the 2026 results instead. WordPress Playground with this theme, real clicks, at 1,440 and 390 px, Day and Night: Formula 2 round 11 (the Sprint Race tab), DTM round 8 at 390 px (the points table 358 px in its 358 px box), MotoGP round 18 in Night, DTM Standings (the title box; the second view: Teams, then Manufacturers 26 px below), Formula 2 round 4's qualifying (the order, then the groups), WorldSBK Results' fold, Formula 2 round 12's Feature Race 2 by its bar link; twelve pages at 390 px, none scrolls sideways; that render byte-identical to the merged tree's (`diff -rq`, 800 files, empty); the page bodies since differ from it only by the three surnames and the codes (each code mapped back, 799 of 799 bodies byte-identical), so the Playground's checks stand.
- **A theme upload is needed:** 0.1.28 (family A's marked block).
- **After the merge:** the desk publishes a series at a time (`--only /series/f2/,/series/f3/` style prefixes, with `MSYS_NO_PATHCONV=1` from Git Bash), then /series/, /calendar/ and the four Champions pages (/series/f1/champions/, /series/wec/champions/, /series/imsa/champions/, /series/gt-world/champions/); more pages as MotoGP's 66 sessions not stored are fetched. WorldSBK's pages after a run that fetches with #1209's code has rewritten `wsbk/results.json`: until then `paddock-data` holds the misread times. The desk's timetable of publish runs from `next` (the workflow is run by hand), Fri 27 Nov about 06:00 UTC to Sun 29 Nov about 22:00 UTC, was past at the merge (30 Nov): any publish run from `next` after it writes /series/, /calendar/ and /series/f1/ with links to family A's pages (the five cards on /series/, the Calendar's "Weekend page →", Formula 1's "Formula 2 champions" door), so family A's pages go up before, or in, that run. The log's new lines: `R teams motogp Honda HRC: no roster team, drawn grey` (and MotoGP's Yamaha Factory Racing, WorldSBK's Team Apreco); `R weekend f2 R4 Qualifying: the order made from its two groups` (and Formula 3's rounds 2 and 8); `R weekend motogp R<n> <session>: not stored`, 66 on 868b8dc4.
- **Test after upload** (sign in first: https://paddock-tracker.com/wp-admin/, "Log in with WordPress.com", the Paddock account):
  1. On a laptop, in Day, open https://paddock-tracker.com/series/f2/2026/round-11/. The strip reads "Dino Beganovic won the Feature Race, and the Sprint went to Ritomo Miyata". Results opens on "Both races" with 13 drivers. Click "Sprint Race": ten rows, then "All 21 on the race's page".
  2. On a laptop, open https://paddock-tracker.com/series/f2/2026/round-12/. Under the place line the tag reads "Two qualifying sessions and two Feature Races"; the tabs read "All three races", "Sprint Race", "Feature Race 1", "Feature Race 2". Click "Feature Race 2" in the bar of boxes under the strip: its page lists all 22.
  3. On a phone, in Night, open https://paddock-tracker.com/series/motogp/2026/round-18/. The strip reads "The Grand Prix was called off: poor visibility for the medical helicopter. Marc Márquez won the Sprint."; in the bar, "Race" is struck through and reads "Sun · called off"; Results reads "The Sprint, the weekend's only race".
  4. On a phone, in Day, open https://paddock-tracker.com/series/dtm/2026/round-8/. The table's columns Pos, Driver, Q1, R1, Q2, R2, Total fit the screen.
  5. On a laptop, open https://paddock-tracker.com/series/f2/standings/. "Who can still win it" reads "78 points left: two Sprint Races at 10, two Feature Races at 25, two Feature poles at 2, four fastest laps at 1." and "Six drivers are still in it on paper. Stenshorne is out by 22 points." These are the figures of the data of 22 Nov, before Formula 2's Qatar round (27 to 29 Nov); once that round is stored, the box counts Abu Dhabi's points alone.
  6. On a laptop, open https://paddock-tracker.com/series/f3/standings/. The box "The 2026 title" reads "Ugo Ugochukwu is the 2026 champion, 14 points clear of Freddie Slater. Clinched in Feature Race 2 at Madrid on 13 September, the last race of the season." and "Teams' champion: Campos Racing." Click "How it was won →": the Formula 3 champions page opens.
  7. On a laptop, open https://paddock-tracker.com/series/dtm/standings/. Click "Teams and manufacturers": the Teams table, then the Manufacturers table, fill the page.
  8. On a laptop, open https://paddock-tracker.com/series/f2/2026/round-4/qualifying/. It reads "The order the two groups make", then "Group A", then "Group B".
  9. On a laptop, open https://paddock-tracker.com/series/f1/champions/. Under "Around the site", "Formula 2 champions" reads "Open →"; click it: the Formula 2 champions page, its footnote starting "From 2005 to 2016 the series was GP2".
- **The box's words:** the operator's "Formula 1's words" (25 Nov, both shown side by side): Who can still win it keeps Formula 1's sentences, "needs just to draw level" and "out by 22 points", as Formula 1's Standings print them, where the 12 Nov drawing "All five" read "needs to draw level" and "out by 22.".
- **The codes and the titles:** the operator's answers of 26 Nov after the review, each shown side by side. "Initial where two clash": MotoGP's MAR, shared by four riders, became MMA, AMA, JMA and LMA, MOR became FMO and DMO, WorldSBK's LOW SLO and ALO, DTM's ENG MEN, LEN and CEN, as shown; the same rule, over the riders the results and standings hold beside the roster, also gave FER's two (Raúl Fernández RFE, Augusto Fernández, a Yamaha wildcard, AFE) and ESP's two (Pol Espargaró PES, Aleix Espargaró AES), which the side-by-side did not list; round 18's tile reads MMA where drawing W had MAR. "Series first": family A's 405 weekend and session titles, none now shared across series. "Follow-up PR": the mid-weekend round count, below. And wins: "Not sprints, as Formula 1" (24 Nov) named all three WorldSBK races, so a Superpole Race win counts, as WorldSBK counts it (Bulega 32).
- **Reviewed:** one fresh-context Sonnet reader, 26 Nov (its report, `task-2b-review-1210.md` in the shared notes; about 616,000 tokens, the 5-hour window at 3% before it): mergeable, no blocker; 4 should-fix, 11 nits. Folded in 9ba6ad2d and 673bcb21: the codes and the titles on the operator's answers; tests for the three series' points left asserted only at zero, both round 9s and a Superpole Race win; a surname's particle (the pages read "Glock over Grassi", "Resta", "Sprint: Pino"); no Results section when no race ran (it read "All no races"); RELEASES' "each session has its page", now "each session with results" (MotoGP's 66 not stored have none yet); the Superpole Race as a win, said above. Left: the mid-weekend round count, on the operator's "Follow-up PR"; the records' dates and the merge commit, set at merge (a squash drops the branch's commit bodies); the rest below.
- **Found on the way, not changed here (for IDEAS):** the mid-weekend round count, a follow-up PR: `raceWins` (`lib/wp/series.ts:136`) counts a round as run once its first long race is stored, so from the first WorldSBK or DTM weekend of 2027 the series pages would read the round as run while its other races are to come (no 2026 round left has two long races); MotoGP's stored practice and qualifying tables hold no time for a session's leader (gaps only, from #1200's fetch): the leader's row shows "–"; three one-off wildcard teams drawn grey and logged (Honda HRC and Yamaha Factory Racing in MotoGP, Team Apreco in WorldSBK), and WorldSBK's and DTM's manufacturers' rows grey too, unlogged (drivers.json gives a manufacturer no colour); `scores` counts a Pts column in any stored session beside the races for every series, not DTM alone (none other at 868b8dc4); the publisher's cast `as unknown as (RosterTeam & …)` stays, `CuratedDriversFile` (`lib/types.ts:272`) having no `also` and that file being on the plan's won't-touch list; the surname rule now in two files (`surnameOf` in endurance.ts, `surname` in series.ts); "Emerson Fittipaldi" printed as the feed writes him, not as drivers.json's "Emerson Fittipaldi Jr." (an `also`, after a source check, would respell him); DTM's "two qualifyings at 3" (the plan's word; DTM has none left to show); DTM's Standings line names no session when a qualifying scores next (`multiRaceHead`); one theme rule scoped by markup, not a `.pd-fa-` class (`.pd-st-cons + .pd-st-cons`); unverified: whether Formula 2's official table credits a Feature pole's 2 points after Friday's qualifying or with the Feature Race (the kit counts them once qualifying is stored); the five plain `/series/<slug>/calendar/` pages stay on WordPress unless removed; `seasonPage` writes "1 rounds" for a one-round season (Formula 1's words, seen in a test); DTM's team names are motorsport.com's, where dtm.com prints its entries' sponsor names.

## #1209 · 1.0.319 · O33 (WorldSBK's race and lap times read as its API writes them) · opened 2026-11-25 into `next` on the operator's "Push and open PR", built from `next` at c1f1bc2f (1.0.318) on the operator's "Small data PR first" (24 Nov), ahead of family A's pages, which merge `next` in after it; the practice, Superpole and warm-up laps added on the operator's "Yes, in the same PR" (25 Nov); reviewed on the operator's "Review it" (25 Nov), the review folded; squash-merged on the operator's "Push and merge" (25 Nov) at 1.0.319, the next free number (`next` at 1.0.318)
**WorldSBK's stored race and lap times, read right.** WorldSBK's API writes a time as digits, minutes, seconds and thousandths run together (3309762 is 33'09.762, 136643 a lap of 1'36.643); the old fetcher, its session reader and #1200's reader of a restarted race read them as milliseconds. Every stored winner's time was too long by 40 seconds a minute (Jerez's first race 55:09.762, officially 33'09.762), every gap across a minute by 40 seconds (Jerez's second race, Lecuona +44.696s, officially 4.696), and every practice's, Superpole's and warm-up's leader by 40 seconds (Jerez's Superpole 2:16.643, officially 1'36.643): 0 of 36 winners' times, 317 of 622 gaps and 0 of 60 leaders' laps matched the official classifications. Found by family A's fact check of its pages (six failures, rounds 9 and 12). Family A now reads each race and each of those sessions itself; the old fetcher, the old site's code, is untouched.
- **Readers see:** nothing yet. WorldSBK's pages are not on the site (25 Nov: https://paddock-tracker.com/series/wsbk/ answers 404 and /series/wsbk/results/ leads to Formula 1's results); family A's pages draw from this data when they ship. In the plain results page as a dry run renders it, 156 lines change, each in its Time cell alone: the 36 winners' times and 120 gaps of each race's top ten; the overview's latest race reads 32:56.372, +4.696s, +13.349s. The plain pages draw no practice.
- **Editors get:** nothing.
- **Files (9):**
  - `lib/wp/multi-race.ts` · `wsbkMs` reads the API's digits; `wsbkRaceTable` reads its times with it, writes a rider classified laps down as "+4 Laps" and a rider classified at an intermediate (from the first timed below the rider ahead on the winner's lap) by his status; `wsbkCarried` keeps a race's table read by family A over the old fetcher's; `wsbkDue` reads a round until each of its races is read; `wsbkTimedTable` draws a practice, Superpole or warm-up as the old reader did, its laps read by `wsbkMs`; both readers share `wsbkAnswer` and take an answer whose leader has no time for none; `wsbkHeld` lets a timed session drawn by the old reader be asked for again; `wsbkReclassified` names a race read whose riders the old fetcher's fresh table now orders otherwise, which `wsbkDue` reads again.
  - `lib/wp/render.ts` · `ResultSession.from`, the API session a WorldSBK table was read from.
  - `scripts/wp-publish.mts` · `wsbkRaces` reads each race of a due round from its own result (a restart from the restart), except a race run once and read before of a round that is over and not classified again, and logs how many it read; `wsbkFinder` draws with `wsbkTimedTable` and `riderSessions` keeps the session's id as `from`, counting WorldSBK's holdings through `wsbkHeld`, and never lets an answer of none replace a table held; `parseSessionClassification` no longer imported.
  - `lib/wp/multi-race.test.ts` · eleven tests, from five saved answers of 24 Nov written into the file (no new file) and made-up variants of them (a lap gap across a minute, a leader with no time, one lap down, a race ordered otherwise); the restart test built from made-up answers, which read their times as milliseconds, replaced; `wsbkDue`'s test marks its rounds read.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.319, `next` being at 1.0.318.
- **Sources (read 24 and 25 Nov):** each session's answer, https://api.wsbk.pulselive.com/wsbk-results/v1/seasons/2026/categories/SBK/rounds/<round>/sessions/<session>/results, and its official classification, https://resources.worldsbk.com/files/results/2026/<round>/SBK/<session>/CLA/Results.pdf ("Time of Race" and the Gap column; a practice's Time column): all 37 race documents of 2026 (the 36 races and Magny-Cours's red-flagged first part) and all 60 practice, Superpole and warm-up ones. Jerez's first race: `"time": 3309762` and "Time of Race 33'09.762" (JER/SBK/001); its Superpole: `"time": 136643` and "1'36.643" (JER/SBK/Q1A).
- **Verification** (25 Nov, after the last edit): `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known `_encoding` warnings; `npm test` 285 files, 3,208 tests, all passed. The branch's reader over all 36 races' saved answers: 36 of 36 winners' times and 622 of 622 gaps equal to the official PDFs, the 672 classified riders in their order; of the 14 gaps the PDFs print in words, 1 is "+4 Laps" and 13 "Classified". Four fetching dry runs in a row into a fresh copy of `paddock-data` 868b8dc4, every call counted: races "36 read", then "1 read" three times; timed sessions 20, 20, 20, then none asked (rounds 12 to 9, 8 to 5, 4 to 1); 108, 66, 66 and 42 WorldSBK calls, every one 2xx; "27 of 27 riders' totals equal the official table" each run; the fourth left `wsbk/results.json` byte-identical. That file against the PDFs: the races as above; all 60 timed sessions read by family A (`from`), their leaders' laps 58 of 60 and the riders' laps 1,223 of 1,298 equal, 51 sessions rider for rider (the nine others below; the stored file: 0 of 60 and 0 of 1,298). Rendered from stored data, 868b8dc4 against the same tree with that file: 389 pages each, 42 feeds OK, only /series/wsbk/ and /series/wsbk/results/ differ, 156 lines of the latter in their Time cell alone. After the review's fold, two more fetching dry runs: into the corrected file, "1 read", no race classified again, 42 WorldSBK calls, the file byte-identical; into a copy with Jerez Race 2's winners swapped in the stored table, "12|Race 2 classified again since read: read again", "2 read", 44 calls, and the file back to the corrected one byte for byte. The reviewer's harness, rebuilt from the folded code: a held Superpole answered with none keeps its table ("the table held is kept") and is asked again; an answer of Jerez Race 2 with every time 0 is not stored ("gave no classification").
- **Reviewed:** one fresh-context Sonnet reader on the operator's "Review it" (25 Nov, the 5-hour window at 3%): 487,393 tokens, 130 tool calls, about 31 minutes; mergeable after fixes, 0 blockers, 2 should-fix, 6 nits, all folded. It read the API and the PDFs itself (20 requests), reproduced the counts, the gates and the 156 lines, and found 9 new tests failing on the base code. S1: a finished round's races were kept for good, where the old fetcher's table had refreshed every run, so a late amendment would not arrive: a race is now read again when the old fetcher's table orders its riders otherwise (`wsbkReclassified`); a penalty that changes a gap and no place, after the day after its round, still does not arrive. S2: an answer of none could replace a held timed table, and an answer with no times could be stored as a race: none never replaces a held table, and a leader with no time makes no classification. Nits: the counts (622 gaps, 672 riders, 14 word gaps), the release named in a comment, tests for "+1 Lap", RELEASES' "every", one shared answer reader (`wsbkAnswer`), how to find test step 1's run. Its report: task-2b-review-1209.md in the shared notes.
- **What reads differently from the official documents:** Donington's second race, P19 Sofuoglu, 19 laps of 23: "+4 Laps" (officially "4 Laps"; the stored file had +1:30.646). Magny-Cours's second race, P3 to P15: "Classified" (officially "1 Sector" to "3 Sectors", which the API cannot say: it holds the time each rider was last timed, P3's below the winner's); the stored file had "Classified" for two of them and made-up gaps for eleven. Nine practices of rounds 1 to 6 (FP2 at rounds 1, 2, 3 and 6; FP3 at rounds 2 to 6): the API's answer lists a rider's lap from an earlier practice where it is his best (Aragon's FP2 led by Bulega's FP1 lap, 1:48.916, where its official classification is led by Lecuona's 1'49.578), 43 riders across the nine, each checked against the earlier practice's PDF; the stored file held the same under the misread laps; rounds 7 to 12 match throughout.
- **After the merge:** no publish is needed for it, and none would show it. The first run that fetches with this code (a desk run from `next`, or the scheduled runs once `next` reaches `main`) reads the 12 rounds' races once, 12 session lists and 36 results beside the old fetcher's usual 36, and keeps the tables; from the next run only Magny-Cours's restarted Race 1 is read each run, and a race the old fetcher's table orders otherwise (classified again). Until now a race's table was the old fetcher's, taken afresh each run; a penalty that changes a gap and no place, decided after the day after its round, no longer arrives. The 60 practice, Superpole and warm-up tables are asked for again 20 a run, the newest rounds first: three runs. Family A's pages PR merges `next` in and draws its pages from that data. No theme upload.
- **Test after the runs that fetch** (a laptop, signed in to GitHub):
  1. Open the first run's log: https://github.com/paris-paraskevas/motorsport/actions/workflows/wp-publish.yml, the first run that starts after `next` is merged into `main` (its commit is that merge) or the desk's run from `next`, the step "Fetch, keep and publish". It has the line "results wsbk races: 36 read from their own results this run", under it "results wsbk points: 27 of 27 riders' totals equal the official table", and above them twenty lines from "results wsbk-sessions R12 Warm Up OK" to "results wsbk-sessions R9 FP1 OK", one for each of rounds 12 to 9's sessions.
  2. Open https://github.com/paris-paraskevas/motorsport/raw/paddock-data/wsbk/results.json and press Ctrl+F. "33:09.762" is found once: Nicolo Bulega's time in Jerez's first race.
  3. In the same file, "+4.696s" is found once: Iker Lecuona's gap in Jerez's second race, whose winner's time just above it reads "32:56.372".
  4. In the same file, "+4 Laps" is found once: Bahattin Sofuoglu in Donington's second race.
  5. In the same file, "1:36.643" is found once: Nicolo Bulega's lap in Jerez's Superpole.
  6. After the third such run, the same file has "1:28.244" once: Bulega's lap in Phillip Island's Superpole, round 1.
  7. The fourth run's log has the line "results wsbk races: 1 read from their own results this run", and no line that starts with "results wsbk-sessions".
- **Found on the way, not changed here (for IDEAS):** the nine practices of rounds 1 to 6 whose API answer is not the session's own classification (above): the official PDFs are the only other source, by a curated file or by reading them (a question for the operator); the official "Sectors" words would need a curated file; the old fetcher (`lib/results/wsbk.ts:173`) and its session reader (`:390`) still read milliseconds, for the old site's code; the brief's "live plain page" is not on the site (above). The fetching dry runs from this machine: jolpi.ca answered 403 (Formula 1's three feeds STALE, the stored data kept) and NLS's results once came back empty; every WorldSBK call answered.

## #1208 · 1.0.318 · O33 (Formula 2's Qatar sessions take the times fiaformula2.com publishes) · opened 2026-11-24 into `next` on the operator's "Push and open PR", step 0 of Task 2.b's last PR, ahead of family A's pages, on the plan approved in plan mode on 24 Nov with the operator's answer "Small PR now"; reviewed on the operator's "review now" (24 Nov), the review folded; squash-merged on the operator's "Push and merge" (24 Nov) at 1.0.318, the next free number (`next` at 1.0.317)
**Formula 2's Qatar weekend on the Calendar.** sessions.json held round 13's four sessions as "time TBC" placeholders, because fiaformula2.com had published no times when family A's data was built (#1200); the Calendar showed no Formula 2 session for 27 to 29 November. The four now carry the times the series publishes. The approved plan's PR 2 item 6, left out then for want of published times. Content only.
- **Readers see:** nothing yet; the site is in Coming Soon. After the desk's fetching publish of /calendar/: November's Formula 2 band reads "F2 · Qatar GP · Feature Race Sun 14:00" for a reader in Athens, and the week lists Practice and Qualifying on Friday 27, the Sprint Race on Saturday 28 and the Feature Race on Sunday 29, where the round's card read "Times not published yet".
- **Editors get:** nothing.
- **Files (6):**
  - `content/series/f2/sessions.json` · round 13: Practice 27 Nov 11:00 to 11:45 UTC, Qualifying 27 Nov 15:00 to 15:30, Sprint Race 28 Nov 16:15 to 17:05, Feature Race 29 Nov 12:00 to 13:05; `dateOnly` removed from the four.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.318, after #1206's 1.0.317, taken at merge.
- **Source (read 24 Nov):** https://www.fiaformula2.com/en/racing/2026/lusail prints "11:00 - 11:45", "15:00 - 15:30", "16:15 - 17:05" and "12:00 - 13:05" under "My time", and its own data holds each session twice: a UTC instant (`2026-11-27T11:00:00.000Z` and so on) and the track's time (`2026-11-27T14:00:00` and so on), three hours later, as Lusail is. So the printed times are UTC. https://www.formula1.com/en/racing/2026/qatar is built the same way (Practice 1 "13:30 - 14:30", `2026-11-27T13:30:00.000Z` beside `2026-11-27T16:30:00`, the hours Formula 1's stored timetable holds); it lists Formula 1's sessions only, so it settles the clock. Formula 2's hours have a second source, found by the review: formula1.com's full timetable for the weekend (https://www.formula1.com/en/latest/article/formula-1-qatar-airways-qatar-grand-prix-2026.3XJyoYSnpJEcuZovstTdcG, published 26 Oct, in local time, "Qatar is 3 hours ahead of UTC") lists "FIA Formula 2" Practice Session 14:00 - 14:45, Qualifying Session 18:00 - 18:30, Sprint Race 19:15 - 20:05 and Feature Race 15:00 - 16:05: the same four three hours on, start and end. The four sessions sit clear of Formula 1's five at the same circuit (`tests/session-times-integrity.test.ts`).
- **Left as it is:** Abu Dhabi (round 14, 4 to 6 December) stays "time TBC": https://www.fiaformula2.com/en/racing/2026/yas-marina prints "TBC" for all four sessions on 24 Nov. formula1.com's full timetable for Abu Dhabi (https://www.formula1.com/en/latest/article/formula-1-etihad-airways-abu-dhabi-grand-prix-2026.5mmDojxBdiltjPgeIxAKOq, published 5 Nov, "Timetable subject to change") does list Formula 2 hours, in local time: Practice 11:05 - 11:50, Qualifying 15:00 - 15:30, Sprint Race 16:15 - 17:05, Feature Race 13:15 - 14:20, the very hours of its 2025 article. With the series' own page at "TBC" they are not stored here; the operator's answer of 24 Nov, with both sources side by side: "Wait for the series".
- **Verification** (after the last edit): tsc 0; lint 0 errors (the 2 known warnings); vitest 285 of 285 files and 3,198 of 3,198 tests passed. A fetching dry run with the branch into a copy of paddock-data 868b8dc4 (every upstream call counted): `calendar f2 OK 61 sessions`; in the copy's `f2/calendar.json` round 13's four entries took the new hours and `dateOnly: false`. Those four entries in a scratch copy of 868b8dc4, rendered from stored data: 389 pages before and after, 8,407,218 and 8,412,099 bytes; five pages differ, /calendar/, /calendar/2026-11/, /calendar/2026-12/ (Sunday's race sits among the days that open December's first week), /series/f2/ and /series/f2/calendar/ (Formula 2's plain pages, not on the site); every other page byte-identical, Formula 1's among them. In a browser (the theme in WordPress Playground, a reader in Athens): at 1,440 px November's band reads "F2 · Qatar GP · Feature Race Sun 14:00" and, after a click on it, the Week view lists "F2 Practice 13:00" and "F2 Qualifying 17:00" on Friday 27, "F2 Sprint Race 18:15" on Saturday 28 and "F2 Feature Race 14:00" on Sunday 29; at 390 px the round's card lists the same four; no sideways scroll at either width.
- **Reviewed:** one fresh-context Sonnet reader on the operator's "review now" (24 Nov, the 5-hour window at 77%): 434,538 tokens, 148 tool calls, about 28 minutes; mergeable after fixes, 0 blockers, 2 should-fix, 5 nits, every one in the records. It fetched fiaformula2.com's page itself and found the four times right to the minute, start and end, and reproduced the gates, the 389 pages, both byte counts, the five differing pages, the 1 MiB read and the date-only shift. Folded: the second source for the hours; how the fetching run must be done (from `next`, on GitHub, its log line read); what formula1.com shows for Abu Dhabi; #1200's two dates; the quoted words in RELEASES.md; the row named in the test list. Noted, not changed: `data/season-archive/2026/f2.json`, a capture of 28 Aug read by the old site's archive alone, still holds round 13's placeholder hours (for IDEAS). Its report: task-2b-review-1208.md in the desk's notes.
- **After the merge:** the desk's publish of /calendar/ from `next`, a run that fetches (never `--from-ref`), on GitHub's runner (UTC), not a fetching run on this computer (in Athens' zone it stores the feeds' date-only entries two hours early). Its log reads `calendar f2 OK 61 sessions`, never STALE: a STALE run keeps the stored calendar and still ends with exit 0. `f2/calendar.json` on `paddock-data` then holds round 13's four entries with the new hours and `dateOnly: false`. The weekend's timed runs (the operator's "Timetable, Fri to Sun", from Friday 27 Nov) are such runs, from `next`. A series' timetable is stored data, rebuilt from sessions.json only by a run that fetches: a render of stored data changes nothing (the first comparison here, `next`'s code against the branch on 868b8dc4, was 389 pages each with `diff -rq` empty for that reason). No theme upload.
- **Test after the publish:**
  1. Sign in first, as the site is in Coming Soon: open https://paddock-tracker.com/wp-admin/, choose "Log in with WordPress.com" and sign in with the Paddock account.
  2. On a laptop, open https://paddock-tracker.com/calendar/2026-11/. In the row of 23 to 29 November, the Formula 2 band reads "F2 · Qatar GP · Feature Race Sun 14:00" (your time in Athens).
  3. Click that band. The week of 23 to 29 November opens: Friday 27 lists "F2 Practice 13:00" and "F2 Qualifying 17:00", Saturday 28 "F2 Sprint Race 18:15", Sunday 29 "F2 Feature Race 14:00".
  4. On a phone, open the same address. The card "Formula 2 · Round 13 · Qatar Grand Prix" lists Fri Practice 13:00 and Qualifying 17:00, Sat Sprint Race 18:15, Sun Feature Race 14:00.
- **Found on the way, not changed here (for IDEAS):** `readStored` reads a stored file under `--from-ref` through `git show` with Node's default buffer of 1 MiB (`scripts/wp-publish.mts:367`, no `maxBuffer`), and a file past it comes back as nothing with no error in the log: `gt-world/results.json` is 1,034,662 bytes on paddock-data 868b8dc4, 13,914 short of it (reproduced: the same file with CRLF line endings, 1,072,079 bytes, throws ENOBUFS, and that copy rendered with 41 feeds instead of 42 and GT World's weekend pages changed). The fetching dry run, on a machine in Athens' time zone, stored the feeds' date-only entries two hours early in six series' calendars; the scheduled runs are on GitHub's runners, in UTC. jolpi.ca answered 403 to all five of that run's calls from this machine, and Formula 1's stored data was kept. `data/season-archive/2026/f2.json`, a capture of 28 Aug read by the old site's archive alone, still holds round 13's placeholder hours (the review's note).

## #1206 · 1.0.317 · O19 (a past Formula 1 session with no results says so, and why: Las Vegas's first practice) · opened 2026-11-23 into `next` on the operator's "Push and open PR"; a wrong statement on the site, first by rules.md § 11, on the desk's brief of 22 Nov; planned in plan mode and approved on 23 Nov with the operator's two answers ("No results, plus why", from three ways drawn with the theme; "Yes, add it" for the new fixture); opened as 1.0.316 (`next` at 1.0.315) and 1.0.317 since 24 Nov, #1207 having been reviewed and merged first as 1.0.316; reviewed on the operator's "Under 60%: review" (24 Nov), its first finding answered "Not stored" the same day
**What a Formula 1 weekend page says about a past session that has no results.** The desk's publish run after the Las Vegas Grand Prix (22 Nov, run 45026478501) left round 21's Practice 1 reading "still to run" and "Not run yet. Its results join this page when it ends." two days after its hour: the session has no results anywhere. The words were drawn three ways with the theme on Session Without Results Drafts (https://claude.ai/code/artifact/a84705ec-6e18-478c-8121-ed222fb2918b), and the operator chose "No results, plus why". For a session no hand-written line names, the operator chose "Not stored" on 24 Nov, on the review's first finding.
- **Readers see:** nothing until the desk publishes `/series/f1/` (no theme upload). Then, on round 21's Overview and each of its five session pages, the bar's "Practice 1" reads "no results" in a solid box, where it stood dashed as still to run; and the session's own page reads "It ran in the rain and no driver set a lap time: no results are available for this session." where it read "Not run yet. Its results join this page when it ends.", with the weather measured at the track through the session beside it. From now on any Formula 1 session left without results once a later session of its weekend has them reads "not stored" by itself, on the bar and on its own page ("No results are stored for this session."), until its results are stored or a line is written by hand; no page shows that today.
- **Editors get:** one hand-written line. A round in `content/series/f1/rounds.json` takes `noResults` (session, note, source), the shape `calledOff` has: the note is the reason on the session's page, and the line makes the session read "no results" at once. Only the line does: without one a page says "not stored", never "no results". The session's name may be typed in any case, and a final full stop on the note is dropped. Its by-hand path is written for the runbook in this session's note (the runbook is on the desk's branch).
- **Files (11):**
  - `lib/wp/weekend.ts` · `sessionState`: a Formula 1 session is run, has no results (named in the round's `noResults`), is not stored (no line names it and a later session of the weekend has a classification), or is still to run; `noResultsLine` finds the hand-written line by the session's name as the timetable compares two names; `weekendBar` writes "no results" or "not stored" in a solid box; `sessionPage` writes the round's note and "no results are available for this session.", or "No results are stored for this session.", the measured weather and never the forecast; `overviewPage` reads Still to come and the strip's Next from the sessions still to run.
  - `lib/wp/render.ts` · `CalendarRound.noResults`, the entries `calledOff` has; `calledOffOf`'s comment says it reads both.
  - `scripts/wp-publish.mts` · `calendarRounds` carries a round's `noResults` beside `calledOff`.
  - `content/series/f1/rounds.json` · round 21's `noResults`: Practice 1, "It ran in the rain and no driver set a lap time", the FIA's report as its source.
  - `lib/wp/weekend.test.ts` · nine tests from the saved round (eight before the review), three of them holding "not stored" apart from "no results"; no existing test changed.
  - `tests/fixtures/f1-las-vegas-2026.json` · new, on the operator's word: round 21 as stored on `paddock-data` 27f64bec (its results with no table cut, its timetable, OpenF1's measurements, the round as `calendarRounds` resolves it).
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.317 (opened as 1.0.316, which #1207 took by merging first).
- **Defaults taken in the build** (the plan's, as approved): the rule has no clock (family C's `unitStates`); the hand-written line counts at once, and a stored classification beats it; a line without an https source is left out; with no line the words stood alone ("No results are available for this session."), a default the operator's "Not stored" replaced on 24 Nov (below); the reason shows on the session's own page only, its source staying in the file; the session keeps its page and its link, since the publisher never removes a page; a solid box and not family C's faded one, whose text on a link measures 3.03:1 by day; the shared `bar`, `strip`, `sessionCard` and `forecastBox` keep their signatures.
- **What happened to the session**, read on each page itself on 22 and 23 Nov: the FIA's report of 20 Nov (https://www.fia.com/news/f1-rain-limits-running-opening-practice-las-vegas-grand-prix: wet and slippery, no official lap time recorded, the chequered flag; 17 drivers listed, each with one or two laps and a dash for a time); formula1.com's report of 20 Nov 01:42 UTC (rain led to a quiet session, no time on the board at the flag) and its results page, "No results available" (https://www.formula1.com/en/results/2026/races/1300/las-vegas/practice/1); OpenF1's weather for session 11413, rain in 27 of the hour's 60 one-minute readings.
- **Verified** (23 Nov, after the last edit):
  - `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known `_encoding` warnings; `npm test` 285 files, 3,197 tests, all passed in one full run of the final code; in three other runs the old designer’s `PageDesigner.test.tsx` timed out at its 5-second limit (P2.24 A each time, P2.2 twice), as on `next` itself: its 57 tests pass with a 30-second limit, and the file is untouched. With the rule switched off, five of the eight new tests fail.
  - The dry run `--from-ref origin/paddock-data` (868b8dc4, whose Formula 1 files are 27f64bec's), `next`'s code (97e98761) against this branch, both rendered on 23 Nov: 389 pages each, feeds 42 OK; 383 byte-identical; 6 differ: `/series/f1/2026/round-21/`, `…/practice-1/`, `…/practice-2/`, `…/practice-3/`, `…/qualifying/`, `…/race/`; 8,542,805 → 8,542,924 bytes. `--only /series/f1/` writes 145 pages. No theme file and no app code changed.
  - WordPress Playground, the branch's theme as it was then (0.1.26) and its pages, Chromium set to Europe/Athens: 244 checks pass at 1,440 and 375 px, Day and Night, with real clicks: the bar on each of round 21's six pages, the session's page, the Overview, and round 22's pages as before.
  - Again on 24 Nov, twice, on the merged branch (c509b9dd) and after the review's fixes: `npm test` 285 files, all passed both times (3,197 tests, then 3,198 with the ninth; no test timed out); `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known warnings. The dry run's 389 pages are each byte-identical to this branch's render of 23 Nov, both times: the merge (theme 0.1.27, the records, the number) and the fixes change no page, and the six above stay the whole difference from `next`'s render of 23 Nov (97e98761; #1207 brought `next` the stylesheet, the records and the number alone). `--only /series/f1/` writes 145 pages. The 244 Playground checks pass with the merged branch's theme, 0.1.27. With the rule switched off, six of the nine tests fail.
  - A third time on 24 Nov, after "Not stored": `npm test` 285 files, 3,198 tests, all passed; `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known warnings. The dry run's 389 pages are each byte-identical to the render after the review's fixes: no page changes, and the six above stay the whole difference from `next`'s render of 23 Nov; `--only /series/f1/` writes 145 pages. With the rule switched off six of the nine tests fail; with a later session's classification reading "no results" again, three do. The new words on real pages: one render with round 21's line switched off (its key renamed for that run and put back, the file's SHA-256 as before) writes 145 pages, 139 byte-identical to the render with the line and 6 different, round 21's six, with "not stored" on each bar and "No results are stored for this session." on Practice 1's page beside its weather. On WordPress Playground with theme 0.1.27 those pages pass 268 checks with real clicks at 1,440 and 375 px, Day and Night (the 244 with the new words, and 24 that no page says it had no results); the real pages pass the same 244 again.
- **Found, not changed** (for the desk's IDEAS): on a weekend still to come the strip showed the red "● Live" pill beside "Next", seen on round 22's Overview in the Playground: it became #1207, which read it on the site and put it right (1.0.316, theme 0.1.27); `f1OpenF1Sessions` asks OpenF1 for round 21's Practice 1 again on every run and logs EMPTY; every session's page reads "Not run yet" from its start until its results are stored; a family C unit's page published as still to run stays on the site once the unit turns "not stored" or "called off" (none is there today); `/series/` changes with the date alone; the FIA's report of 20 Nov already calls Antonelli World Champion. From the review: when no session is still to run and the race has no result, which a race named in `noResults` would reach, the Overview's strip falls back to the whole weekend and its Next names a session that has ended (family C's Overview has the same fall-back).
- **After the merge (the desk's):** one publish from the stored data, `--only /series/f1/`: the six pages above updated, and `/series/` with them if no run has written it since 22 Nov (it changes by the date alone: MotoGP's card counts its Portuguese round as run from 23 Nov). No upload. The runbook gains "A session that ended with no results" (its words are in the session's note).
- **Test after the publish** (no upload; a laptop, or a phone for step 3's order):
  1. Sign in first: the site is in Coming Soon. Open https://paddock-tracker.com/wp-admin/, choose "Log in with WordPress.com" and sign in with the Paddock account.
  2. Open https://paddock-tracker.com/series/f1/2026/round-21/. In the row of boxes under the red band, the second box reads "Practice 1" with "Fri 02:30 · no results" under it (the time is your own; 02:30 in Athens). Its border is solid, like "Practice 2" beside it.
  3. Click that box. The page "Practice 1" opens. Under "Classification" a box reads "It ran in the rain and no driver set a lap time: no results are available for this session." Beside it on a laptop, under it on a phone, the box "Weather at the track" reads Air 12–13 °C, Track 13–15 °C, Humidity 56–65 %, Rain Yes, and "Measured through the session".
  4. Open https://paddock-tracker.com/series/f1/2026/round-21/race/. The same row of boxes stands under the band, "Practice 1" with "Fri 02:30 · no results".
- **`next` brought in (24 Nov):** #1207 merged first, on 23 Nov, and took 1.0.316, the number this was opened with, so this branch conflicted with `next` in `CHANGELOG.md`, `RELEASES.md` and this file. Merged (c509b9dd) as a union: this change's section first as 1.0.317, #1207's whole below it. Against `next` (f1c42f0b) the three files gained 18, 4 and 27 lines and lost none; `package.json` and the lock differ from `next`'s by the version alone; the stylesheet is `next`'s, untouched (theme 0.1.27). Against `next` the pull request is its eleven files, as before.
- **Review:** on the operator's "Under 60%: review" (24 Nov, the app reading the 5-hour limit at 15%): one fresh-context Sonnet reader on the diff against `next` f1c42f0b, 479,673 tokens, 127 tool calls, 28 minutes; its report `f1-no-results-review-1206.md` in the desk's notes. **Mergeable after fixes:** 0 blockers, 3 to fix, 13 nits. Found right: the rule, its precedence and its direction; the strip getting only the sessions still to run; the escaping; the plumbing; the tests; the fixture against what is said of it; the counts and the versions; the dry run's 119 bytes, reproduced from the code. **Left to the operator's word, and answered "Not stored" (A-1):** a session with no hand-written line read "no results" once a later session was stored, also when its results existed and a run had failed to fetch them: an OpenF1 failure stores nothing (`fetchOpenF1` answers `[]`, logged EMPTY like a true empty), and a run asks for the newest session first, so the statement stood until a run stored them. The plan's pre-mortem named it and the plan was approved; the reviewer would keep "no results" for the hand-written line, a checked fact, and give the inference family C's "not stored" (Way 2's words on the drafts page). The operator chose that on 24 Nov (below). No page differs today either way: Las Vegas has its line. **Put right:** the two records listed the Live pill as found and open after #1207 had fixed it, and named the theme before the merge (F-1); a comment and the CHANGELOG said the page uses formula1.com's words, where that page reads "No results available" (F-2); the hand-written line's name is compared as the timetable compares names, where a slip of case did nothing and said nothing (A-2); a final full stop typed on the note is dropped, where the page would read ".: no results" (G-1); `sessionState`'s `off` is `none`, apart from the bar's `off` (D-2); two comments say what the note is, a clause the page finishes (D-1); the comment that told the incident keeps its invariant alone (H-1); the rendering tests carry a line of their own and rounds.json's is held by its session and source, so a rewording there fails none; the test that held three things is two, and a comment says what its assertion shows: nine tests, six failing with the rule off (E-1, E-2); the public paragraph says "once the weekend has moved on" (F-3); the pull request's title and body take 1.0.317 with this push (F-4). **Left as they are:** the strip's fall-back when a race is named in `noResults` (A-3, under Found above); what no test reaches: the publisher's one line, which the dry run covers, a sprint weekend's gap, and the shared test data's round 1, whose practices now read "not stored" on a bar no assertion reads (E-3); the fixture whole, a quarter of it the race's stints, which no assertion reads (H-2); the runbook entry, the desk's, its words in this session's note (H-3). After the fixes every gate ran again, above.
- **"Not stored" (24 Nov):** the review's first finding went to the operator as two boxes drawn side by side: "Fri 02:30 · no results" with "No results are available for this session.", as approved, and "Fri 02:30 · not stored" with "No results are stored for this session.", the reviewer's. The operator chose "Not stored". `sessionState` takes a fourth state for a session no line names once a later session of its weekend has a classification; "no results" and its reason come from the hand-written line alone, because results a run failed to fetch and results that never were look the same in the store. Such a session keeps the rest: its page, a solid box that is a link (as drawn; family C's faded box has no page behind it), the weather measured through it, a place off the strip's Next and out of Still to come. No page differs today. Every gate ran again, above, and the new words were read on real pages in a browser. The reviewer has not read this last commit.

## #1207 · 1.0.316 · O19 (a weekend's strip says "● Live" only while a session is on; theme 0.1.27) · opened 2026-11-23 into `next` on the operator's "Push and open PR", on the plan approved in plan mode on 23 Nov (the finding read on the site itself first, on the operator's "Signed in: read it"); reviewed on "Under 60%: review" and merged on "Merge now" the same day, ahead of #1206
**A weekend's strip said "● Live" at every hour**, drawn beside the fix on Live Pill Drafts (https://claude.ai/code/artifact/0a065f94-08e2-47e8-afc3-f0c04349ab11): the strip at six moments, today and as built, on a laptop and a phone, Day and Night.
- **Readers see:** nothing until the desk uploads theme 0.1.27 (no publish). Then: on a weekend's page whose sessions are still to come (Qatar and Abu Dhabi today), the strip under the band opens with "NEXT" and the next session, and the red "● Live" stands there only while a session is on. Before, "● Live" stood there at every hour: four days before the weekend, between sessions, after the last one and with the script off.
- **Editors get:** nothing.
- **Files (6):**
  - `wp-theme/paddock/style.css` · Version 0.1.27; `.pd-pill[hidden] { display: none; }` beside `.pd-pill`, its reason in a comment.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.316 and theme 0.1.27, taken at merge: opened as 1.0.317 behind #1206's 1.0.316, it merged first, and #1206 takes 1.0.317.
- **Defaults taken in the build** (the plan's, as approved): one rule at the pill's own class, so it holds wherever a pill stands (Formula 1's strips, family C's, the series card), not one rule a place; the series card's own rule (`.pd-sr-lab .pd-pill[hidden]`) left as it is; no test file (vitest has no browser, so it cannot see what a stylesheet draws); commit tag `[O19]`, the strip being O19's.
- **Verified** (after the last edit):
  - `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known `_encoding` warnings; `npm test` 285 files, 3,189 tests passed.
  - On the site itself before the fix (the Browser pane, signed in, 23 Nov, 17:21 Athens): `/series/f1/2026/round-22/` "● Live NEXT Practice 1 · Fri 15:30 in 3 days 22 hours"; `/series/f1/2026/round-23/` "● Live NEXT Practice 1 · Fri 11:30 in 10 days 18 hours"; on both the pill is the one element marked hidden that is still drawn; `/series/f1/`, `/` and `/calendar/` draw none. The site's style.css and paddock.js are the repository's 0.1.26 byte for byte, and its stored page for round 22 carries the dry run's sha256.
  - WordPress Playground (this branch's theme, the dry run's pages, Chromium, Europe/Athens), the strip at six moments (four days before, during Practice 1, between sessions, during the race, after it, the script off) on Formula 1's Qatar and on FIA WEC's Fuji (built from tests/fixtures/endurance.json with its sessions still to come), at 1,440 and 375 px, Day and Night: 192 of 192 (Live and Next on screen or out of the layout, the strip's words, no sideways scroll, no console error). The same run on `next`'s stylesheet: 128 of 192, the 64 that fail the pill at four of the six moments.
  - Every published page and the home, 390, at 13 widths (one inside every band the stylesheet's media rules cut): none of the 2,300 elements that carry the attribute, or that the script hides and shows with it, is drawn while it carries it (each one tried with the attribute on). On `next`'s stylesheet: this pill on rounds 22 and 23 at every width, and nothing else.
  - In the Browser pane on the local server: round 22 now ("NEXT Practice 1 · Fri 15:30 in 3 days 21 hours") and with the hour set inside Practice 1 ("● Live Practice 1 · on now"), round 23 ("NEXT Practice 1 · Fri 11:30 in 10 days 17 hours"), at 1,280 and 375 px, Day and Night; Formula 1's page as before ("Round 22 · next", no pill).
  - The dry run `--from-ref` paddock-data 868b8dc4, this branch against `next` (97e98761) the same day: 389 pages each, feeds 42 OK, 389 byte-identical (8,542,805 bytes). `git diff origin/next -- wp-theme/`: the Version line and two new lines.
- **Found, not changed** (for the desk's IDEAS): the site's home page says "● Live Formula 1, Practice 1 · Austin · started 17:30 UTC" to a reader without the script: its stored strip (page 5053, last changed 20 Oct) lacks the class `is-off` that `wp-theme/preview/home.html` has, and the script hides it for everyone else. `style.css`'s `.pd-sr-lab .pd-pill[hidden]` is now covered by the new rule. A theme-wide `[hidden] { display: none !important; }` would end this kind of defect for every class; not built, as it reaches WordPress's own blocks too and nothing else needs it today.
- **After the merge (the desk's):** the theme 0.1.27 cut and uploaded with this list. No publish: no page changes.
- **Test after upload** (theme 0.1.27, no publish; steps 2 and 3 on a laptop, step 4 on a phone; times as Athens shows them):
  1. Right after the upload, open https://paddock-tracker.com/wp-admin/themes.php?theme=paddock. Paddock's details open and read "Version: 0.1.27".
  2. Open https://paddock-tracker.com/series/f1/2026/round-23/ (signed in: the site is in Coming Soon). Under the red band, the strip's first box is the orange "NEXT", then "Practice 1 · Fri 11:30" and a countdown in days and hours to Friday 4 December, 11:30.
  3. Open https://paddock-tracker.com/series/f1/2026/round-22/. Until Friday 27 November, 15:30, the strip's first box is the orange "NEXT", then "Practice 1 · Fri 15:30" and a countdown. While a session runs (Practice 1: Friday 27 November, 15:30 to 16:30), the first box is the red "● Live", then "Practice 1 · on now".
  4. On a phone, open the page of step 2. "NEXT" and "Practice 1 · Fri 11:30" stand on the first line, the countdown under them, then the buttons "Session emails" and "Follow Formula 1".
  5. Night: set the device (or the browser) to its dark setting, which the site follows, and reload the page of step 2. The same words, light on dark; "NEXT" stays orange.
  - For the desk's own read, not the operator's: https://paddock-tracker.com/series/f1/ still reads "Round 22 · next" on its card, with no red box before it; the Calendar and the home are as before. If the upload lands after Qatar's race and before the next publish, round 22's strip reads "Every session has run · the results follow" with no box.
- **Review:** on the operator's "Under 60%: review" (23 Nov, the app reading the 5-hour limit at 18%): one fresh-context Sonnet reader, 383,962 tokens, 126 tool calls, 32 minutes; its report `live-pill-review-1207.md` in the desk's notes. **Mergeable:** 0 blockers, 0 to fix, 5 nits, no fault in the code. Its own probes on the local copy agree: on `next`'s stylesheet the pill is drawn at four of the six moments, on this branch only while a session is on, at a session's first instant and not at its last; no element marked hidden is drawn on any page; the series card's, the Calendar's and the home's pills are identical under both stylesheets. The nits, each put right in the records: this line; the pull request's body now names `docs/pull-requests.md` among the files #1206 also edits (five, not four); the sweep's 2,300 says what it counts (the reviewer counts 1,935 elements carrying the attribute with the script on and 191 with it off; the 2,300 adds those the script hides at another hour); step 2 describes its countdown where it quoted one hour's figure; the series card's read joins the desk's own. Left as it is: the first commit's message says round 23 read "the same" as round 22, where it read "Fri 11:30"; the squash's message says it exactly.

## #1204 · 1.0.315 · O34 (Task 2.c: family C's Standings and Champions: FIA WEC, IMSA and GT World a class at a time, with the Overview's standings block) · opened 2026-11-18 into `next` on the operator's "Push and open PR", Task 2.c's PR 3, on the plan approved in plan mode on 18 Nov (after "Start PR 3") with its three words drawn on Endurance Weekend Drafts, Version 6 (P1 the `others` field, P2 three colour files, P3 FIA WEC's 2026 words); reviewed on the operator's "Under 60%: review" (18 Nov), the review's F3 to F6 and F8 folded on the operator's answers ("Every car", "Data PR first"); the data PR before it, #1205 (IMSA's standings from IMSA's official points files), merged into `next` as 6c5ca0a2 on the operator's "Merge into next" (19 Nov) and into this branch at a76b95e6, and IMSA's tables read a driver a row; 1.0.315 and theme 0.1.26 provisional, taken at merge (`next` at 1.0.314 and 0.1.25)
**Family C's Standings and Champions, as drawn and answered** on Endurance Weekend Drafts, Version 4 (https://claude.ai/code/artifact/2f1aa13c-201b-4b7f-af50-0b8611445cc8: ST1 to ST4, CH1, CH2, OV), with the operator's three defaults of 17 Nov (S1: no "Who can still win it" in this PR; S2: ten rows open, the rest behind "All N rows"; S3: 2026's lines for every class and FIA WEC's 2026 row).
- **Readers see:** nothing until the desk uploads theme 0.1.26 and publishes the 45 pages. Then: each series' Standings page (the final 2026 tables a class at a time, a crew a row with every car it raced (the one raced most first), points, gap and class wins; each class's champions in a box; ten rows open, "All N rows" in place), its Champions page (the reigning crew's card; a table a decade with each other class's 2026 champions under the season; the most titles), a standings block on each Overview (a tab a class, the top five beside the top five manufacturers or teams, each "All N →" to its class), and the Standings and Champions tabs, the series list's links and the weekends' "Full standings →" live. The series list's FIA WEC card reads "2026 champion: Sébastien Buemi, Brendon Hartley, Ryō Hirakawa" where it read "All 8 rounds run" (champions.json's new row; IMSA's and GT World's cards already read so).
- **Editors get:** nothing.
- **Files (25):**
  - `lib/wp/render.ts` · `FamilyKit.standingsPage` and `championsPage`.
  - `lib/wp/series.ts` · `seriesFamily` asks the kit first; `championsFoot` (Formula 1's doorways and call, unchanged) and `darkColour` exported.
  - `lib/wp/endurance.ts` · `classStandings` (the join), `enduranceStandings`, `enduranceChampions`, `classBlock`, `joinKey`; the kit's three members; `surnameOf` writes "Pier Guidi"; the comments on IMSA's cells, a driver each since #1205.
  - `wp-theme/paddock/style.css` · Version 0.1.26; family C's marked block: the Standings grid, the box, the fold, the Champions roll and the Overview block.
  - `content/series/wec/meta.json`, `content/series/imsa/meta.json`, `content/series/gt-world/meta.json` · `standings` and `champions` in `site.pages`.
  - `content/series/wec/champions.json` · the 2026 row (P1).
  - `content/series/wec/champion-notes.json` · the 2026 note (P3).
  - `content/series/wec/record-notes.json` · the drivers' record five, the manufacturers' six (P3).
  - `content/series/imsa/champions.json`, `content/series/gt-world/champions.json` · 2026's points, wins, runner-up and other classes (P1).
  - `content/series/wec/historic-team-colors.json`, `content/series/imsa/historic-team-colors.json`, `content/series/gt-world/historic-team-colors.json` · new (P2).
  - `tests/fixtures/endurance.json` · every stored table, and `races` for the rounds `results` lacks (e8f7e1bf); IMSA's standings IMSA's official tables, as #1205's reader wrote them on 19 Nov.
  - `lib/wp/endurance.test.ts`, `lib/wp/series.test.ts`, `lib/champions-integrity.test.ts` · the new tests.
  - `lib/information/information.test.ts` · two counts of FIA WEC's record follow the 2026 row (4 → 5).
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.315, provisional; #1201's steps 9 and 10 put right.
- **Defaults taken in the build** (the plan's, as approved): the hook before `overviewStandings`; the join as drawn, with crew-mates joined by place, points and car; the box's word only where champions.json names the class's champions as the table does; the blog's door greyed; one column below 1,100 px, the box first. **Correction of the drawings:** their join merged GT World's drivers by place and points alone, so two cars level on points shared a row (Schiller #12 and Götz #17, 20th on 41); the built tables keep them apart and join a crew wherever the table lists it, so GT World's overall table has 72 rows (drawn 66), its Sprint Cup 31 (30), its Endurance Cup 38 (32). **After the review** (the operator's answers of 18 Nov): "Every car": a row names every car its driver raced in the class, the one raced most first ("#5 JDC-Miller MotorSports, also #7 and #6"), and the line under the drivers says so ("A row is the drivers level on points who raced together: a driver who missed a round has a row of their own, and a driver who raced more than one car has each car named, the one raced most first. Wins are class wins."); "Data PR first": IMSA's standings stored from IMSA's own source by a data PR, then this PR merges whole. **After #1205** (the data PR's plan, approved 19 Nov): the join reads IMSA's official tables a driver a row as it stands, no code changed (each cell is one name the results know; crew-mates level on place and points in one car share a row, in IMSA's order; each class has as many rows as before), and the fixture's IMSA standings are the reader's own tables until the data branch keeps them. **Beyond the plan's won't-touch line:** lib/information/information.test.ts (the old app's tests) pinned FIA WEC's record at four titles from champions.json; the approved 2026 row makes it five, and its two expected values say so.
- **Verified** (after the last edit, on IMSA's official tables; the review's fold 4ca8d260, the build e21d0514):
  - `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known `_encoding` warnings; `npm test` 285 files, 3,189 tests passed (run alone: a first run beside the type check timed out one designer test at 5,000 ms, components/designer/PageDesigner.test.tsx:672, which this PR does not touch).
  - The dry run `--from-ref` a local data commit (paddock-data e8f7e1bf with IMSA's official tables as #1205's reader wrote them, d6ad72d9: no ref, nothing pushed), `next`'s code (6c5ca0a2) against this branch: 383 → 389 pages, feeds 42 OK; 344 byte-identical (Formula 1's 144 among them); 6 new (231,826 bytes: /series/wec/, /series/imsa/ and /series/gt-world/'s standings/ and champions/); 39 changed (525,857 → 556,707 bytes: each series' Overview, Results and season page, the 29 round Overviews' "Full standings →", and /series/); 8,217,540 → 8,480,216 bytes; the largest page still GT World's Spa qualifying, 281,426. Against this branch before #1205 (on e8f7e1bf): IMSA's Standings page and Overview change, every other page byte-identical (the status page and the manifest by the data's date); 36 rows name more than one car (FIA WEC 1, IMSA 15, GT World 20), as before.
  - IMSA's Standings page against imsa.com (its standings read in the Browser pane on 19 Nov): every driver at imsa.com's place with imsa.com's points, 265 of 265 (the files' and the results' "Albert Costa" is imsa.com's Albert Costa Balboa); every stored team's and manufacturer's row drawn as stored, 91 of 91, and those equal imsa.com's but GTD PRO's #68 Car Blanche and Aston Martin (the operator's "Official files"). The same check on this branch's page before #1205 finds the review's rows (24 differences).
  - On the stored data, once the desk's run of #1205's code on `next` had kept IMSA's official tables (paddock-data 6bf18197, 19 Nov 14:02Z): its `imsa/standings.json` is byte-identical to the fixture's tables, and this branch's dry run `--from-ref` it builds family C's 187 files byte-identical to the run above (389 pages, feeds 41 OK, NASCAR Cup's standings STALE, the desk's); only Formula 1's 11 pages with a forecast, the status page and the manifest differ, from that run's data.
  - WordPress Playground (this branch's theme and pages, Chromium, Europe/Athens): 400 real-click checks at 1,440 and 375 px, Day and Night (every class tab shows its one panel, every "All N rows" opens in place with its rows, each Overview "All N →" opens its class, no script or console error, no page wider than the window); every row, table, box and figure of the 9 pages measured inside its box at 24 widths from 300 to 2,560 px, the script on and off: nothing found from 375 px up; at 300 to 360 px IMSA's and GT World's Overviews pass the window by the header (IMSA 21, 14, 7 and 1 px; GT World 8 and 2 px), as on `next`; the test list below read on the pages as written (47 checks, step 6's GTD PRO line among them); IMSA's GTD PRO tab seen in the Browser pane, opened by its address (…/standings/#gtd-pro): "1 · Connor De Phillippi, Neil Verhagen · #1 Paul Miller Racing · CHAMPIONS · 3017", the box "3017 points, 38 clear".
  - Facts, read on 18 Nov: fiawec.com's standings and news 13933, 13934, 13912, 13889; imsa.com's standings (in the Browser pane: the class champions, the 2026 row's figures and the GTP, LMP2 and GTD drivers' tables agree; GTD PRO's stored figures do not, below), its GTP season review (12 Oct) and Night of Champions (5 Oct); gt-world-challenge-europe.com's 2026 champions and standings.
- **Found, not changed** (for the desk's IDEAS): **put right by #1205:** IMSA's stored standings, Wikipedia's, disagreed with imsa.com in GTD PRO (De Phillippi and Verhagen 3,012 where imsa.com has 3,017, so the box read 33 clear for 38; Agostini and Calado 1,240 for 1,257; Hasse Clot 1,134 for 1,144; Molina 707 for 717; two 18ths and no 16th) and GTD's teams' 14th read "#19 van der Steur Racing 4#068 Car Blanche 2" (the review's F1, F2); Aston Martin's 1,206 and #68 Car Blanche's 1,144, which imsa.com's teams' and manufacturers' tables give as 824 and 762, are the official files' figures with the #68's Petit Le Mans win, and stand on the operator's "Official files". imsa.com writes "Albert Costa Balboa" where IMSA's files and results write "Albert Costa". The first manufacturers' and teams' rows carry the Champion tag on the drivers' check, as drawn (F7; all nine true for 2026). The round Overviews' side box "… drivers, as they stand" (#1201) names the car each driver raced last, where the Standings page names every car, the most raced first. At 300 to 360 px IMSA's and GT World's Overviews pass the window by the header's Search button and the series tabs (IMSA 21, 14, 7 and 1 px; GT World 8 and 2 px), on `next` as here; WordPress answers an address with no page by guessing one: /series/wec/standings/ answered with a 301 to Formula 1's Standings until this PR's pages are published, and every other series' /standings/ and /champions/ still do; the site has no blog category for FIA WEC, IMSA or GT World Challenge (/category/fia-wec/ answers 404), so their Champions pages' blog door waits; GT World's #48 is "Winward Racing" at Sprint Cup rounds and "Mercedes-AMG Team MANN-FILTER" at Endurance Cup rounds, so the same crew reads under either name; drivers.json writes "Ryo Hirakawa" and champions.json "Ryō": the Standings page prints the first, the Champions page the second; Toyota's manufacturers' titles are six by champions.json, eight by fiawec.com (the two LMP1 teams' titles the record note explains); the Standings head follows the stored races, and family C's tables carry no date of their own, so a table that lags its races by a round reads under "Final standings" until it is fetched again (the box's word still waits for champions.json; S1's PR can test FIA WEC's sums, which the note proves add up).
- **After the merge (the desk's):** the theme 0.1.26 cut and uploaded with this list; then the publish: `--only /series/wec/` (13: 2 new, 11 changed), `--only /series/imsa/` (16: 2 new, 14 changed), `--only /series/gt-world/` (15: 2 new, 13 changed); each run also writes /series/ (its cards' Standings and Champions links); never `--only /series/`. IMSA's pages take IMSA's official tables from a run of #1205's code, which every publish run makes before it renders (a run whose IMSA fetch fails keeps the stored tables and names the feed STALE on its last line).
- **Test after upload** (theme 0.1.26, then the publish; on a laptop, steps 12 and 13 on a phone):
  1. Right after the upload, before the publish: open https://paddock-tracker.com/wp-admin/themes.php?theme=paddock. Paddock's details open and read "Version: 0.1.26".
  2. After the publish, sign in first: the site is in Coming Soon. Open https://paddock-tracker.com/wp-admin/, choose "Log in with WordPress.com" and sign in with the Paddock account.
  3. Open https://paddock-tracker.com/series/wec/standings/. The page is headed "Final standings", the line under it "All 8 rounds run. The last: 6 Hours of Monza, 8 November."; two tabs, "Hypercar" (dark) and "LMGT3". The first row reads "1 · Brendon Hartley, Ryo Hirakawa, Sébastien Buemi · #8 TOYOTA RACING · CHAMPIONS · 115". The box beside the table is headed "2026 CHAMPIONS · HYPERCAR" and ends "Clinched 6 Hours of Monza, 8 November 2026, final round (8 of 8)".
  4. Under the drivers, click "All 29 rows": rows 11 to 29 open in place, the last "29 · Roman De Angelis · #009 Aston Martin THOR Team · 0".
  5. Click "LMGT3": one table shows. Its box is headed "2026 CHAMPIONS · LMGT3"; the first row reads "1 · Jonny Edgar · #33 TF Sport · CHAMPION · 107"; under "Teams" the first reads "1 · #33 TF Sport · Corvette · CHAMPION · 107".
  6. Open https://paddock-tracker.com/series/imsa/standings/. Four tabs: "GTP", "LMP2", "GTD PRO", "GTD". Under "GTP" the second row reads "2 · Laurin Heinrich · #5 JDC-Miller MotorSports, also #7 and #6 · 2859", and the line under the drivers begins "A row is the drivers level on points who raced together". Click "GTD PRO": the first row reads "1 · Connor De Phillippi, Neil Verhagen · #1 Paul Miller Racing · CHAMPIONS · 3017", and the box beside it says "3017 points, 38 clear". Click "GTD": the third row reads "3 · Dudu Barrichello · #27 Heart of Racing Team · 2742".
  7. Open https://paddock-tracker.com/series/gt-world/standings/. Three tabs: "Overall", "Sprint Cup", "Endurance Cup". The first row reads "1 · Lucas Auer, Maro Engel · #48 Winward Racing · CHAMPIONS · 131.5". Click "Endurance Cup": its first row reads "1 · Lucas Auer, Maro Engel, Luca Stolz · #48 Mercedes-AMG Team MANN-FILTER · CHAMPIONS · 86".
  8. Open https://paddock-tracker.com/series/wec/champions/. The red card reads "Reigning champions 2026 season", then "Sébastien Buemi", "Brendon Hartley", "Ryō Hirakawa", "TOYOTA RACING · Toyota TR010 Hybrid", "Fifth title for Buemi and Hartley, third for Hirakawa", and the tiles "115 Points", "3 Wins", "+18 Over Kobayashi, Conway and de Vries". Under "2020s" the first row is 2026, and under it "LMGT3 Jonny Edgar #33 TF Sport" and "LMGT3 teams #33 TF Sport Corvette".
  9. Open https://paddock-tracker.com/series/gt-world/champions/. The card reads "Lucas Auer", "Maro Engel", "Winward Racing", "Second title for Auer and Engel". The tables' heads read "Year", "Overall champions", "Endurance Cup champions"; under 2026: "Sprint Cup Ricardo Feller, Bastian Buus Lionspeed GP".
  10. Open https://paddock-tracker.com/series/wec/. Below "Season", a section "Standings" reads "Final · a class at a time", with the tabs "Hypercar" and "LMGT3". Click "All 29 →": the Standings page opens on "Hypercar". Go back, click "LMGT3", then "All 18 →" beside "Teams": the Standings page opens on "LMGT3".
  11. Open https://paddock-tracker.com/series/wec/2026/round-6/. In the side box "Hypercar drivers, as they stand", click "Full standings →": the page "Final standings" of step 3 opens.
  12. On a phone, open the pages of steps 3, 8 and 9. Nothing scrolls sideways. On the Standings page the box comes first, then the drivers, a crew by its surnames ("Hartley, Hirakawa, Buemi"), then the manufacturers; on the Champions pages each season is a card, its manufacturers' or Endurance Cup champions on a line of their own.
  13. Night: set the device (or the browser) to its dark setting, which the site follows, and reload the pages of steps 3 and 8: light text on dark, each box's coloured edge and the card's red kept.
  - Known, not a failure: on the Champions pages the door "From the blog" reads "Coming": the site has no blog category for these series yet. GT World's overall table has 72 rows: drivers of two cars level on points keep a row each. A driver who raced more than one car in a class has every car named, the one raced most first; a round's side box "… drivers, as they stand" names the car each driver raced last (round 6 of IMSA: "Laurin Heinrich #7 Porsche Penske Motorsport").
- **Review** (a fresh-context Sonnet on the operator's "Under 60%: review", 18 Nov: 659,850 tokens, 203 tool calls, about 54 minutes; its report task-2c-review-1204.md in the desk's notes): **mergeable after fixes**, 0 blockers, 3 should-fix, 5 nits. F1 (IMSA's GTD PRO figures disagree with imsa.com) and F2 (GTD's garbled team) put right by the IMSA data PR, #1205 ("Data PR first"; Aston Martin's and the #68's figures stand on "Official files"). F3 (a row named the car its first driver raced most, untrue for 36 of 396 rows whose points came from more than one car, IMSA's GTP runner-up Heinrich among them) folded as "Every car". F4 (the records said every fact was read) and F8 (the series list's FIA WEC card unlisted) folded in these records; F5 (the head after a gap in the stored rounds) and F6 (the box's head without a season) folded in the code, each with a test. F7 (the manufacturers' and teams' Champion tags follow the drivers' check) kept as drawn and named above. The review found right: the hook and its trial merge with family B's `o35/season-check`; Formula 1's 144 pages byte-identical and 64 screenshots pixel-identical; every WEC and GT World figure equal to fiawec.com's and gt-world-challenge-europe.com's; escaping; the tab addresses and folds in Chromium; the widths (IMSA's Overview at 300 and 320 px as on `next`); the records against the code.

## #1205 · 1.0.314 · O34 (Task 2.c: IMSA's standings from IMSA's official points files, the data PR before PR 3) · opened 2026-11-19 into `next` on the operator's "Push and open PR", on the plan approved in plan mode on 19 Nov with the operator's two answers drawn in its questions ("Official points files"; for the #68 dispute, "Official files"), after "Data PR first" (18 Nov); reviewed on the operator's "Under 60%: review" (19 Nov), every finding folded; 1.0.314 provisional, taken at merge (`next` at 1.0.313; PR 3, #1204, then takes 1.0.315)
**IMSA's standings read from IMSA's own figures.** The review of #1204 found IMSA's GTD PRO figures wrong on the built Standings page and a garbled GTD team name; both came from Wikipedia.
- **Readers see:** nothing until the desk's next fetch run stores the official tables; then the built pages stay as they are (the IMSA round pages' "GTP drivers, as they stand" box reads the same five), and the old app's IMSA standings tab, where still reached, lists a driver a row with the official figures, as imsa.com does, and cites "IMSA official points (Al Kamel)" where it cited Wikipedia. PR 3's IMSA pages take the official figures when PR 3 adapts.
- **Editors get:** nothing (the designer's sources catalogue names IMSA's standings host Al Kamel).
- **Files (13):**
  - `lib/standings/imsa.ts` · the Wikipedia reader replaced by the points-file reader: the class-to-file map, the folder pick, the CSV parse with the teams files' `Team` column, the car models from the race files read one at a time, the round fallback; types, class lists and the snapshot kept.
  - `lib/standings/imsa.test.ts` · rewritten on inline samples of the files.
  - `lib/design/sources.ts` · IMSA's standings host `alkamel`.
  - `lib/standings-health.ts` · IMSA's source "IMSA points (Al Kamel)".
  - `components/tabs/StandingsTab.tsx` · the old IMSA tab's source line: "IMSA official points (Al Kamel)".
  - `lib/results/imsa.ts` · the byte-order mark written as an escape.
  - `lib/wp/endurance.ts` · `driversIn`'s comment: IMSA's cells one driver each, or run together in the Wikipedia tables stored before.
  - `content/series/imsa/team-names.json` · its `_comment`: imsa.com's standings tables print five of the six as Al Kamel does, and the points files are spelled by the same lines.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.314, provisional; this entry.
- **Defaults taken in the build** (the plan's): the CSV files over their JSON twins; the folder from the newest round's results URL, no new hand edit; a driver a row; fail closed as before. **Found in the build:** a folder match on "WeatherTech" alone took Laguna Seca's event folder ("09_Weathertech Raceway Laguna Seca") for the championship's; the reader matches "SportsCar Championship" (a test holds it). Al Kamel spells six teams otherwise than imsa.com's news, team and results pages ("Crowdstrike Racing by APR", "ASTON MARTIN THOR Team", "Af Corse Usa", "Manthey 1St Phorm", "Rs1", "WINWARD RACING"): team-names.json, which the results pages already read, spells them (imsa.com's standings table prints five of the six as Al Kamel does). Beyond the figures the stored tables' text changes: 37 drivers take IMSA's writing (22 by accents, case or punctuation, such as "Kevin Estre"; 15 otherwise, such as "Dudu Barrichello", "Kaku Ohta", "Nico Mueller"; the round pages spell drivers as the results do, and PR 3 will); 48 of 67 team rows take the files' team and Al Kamel's car model ("ORECA LMP2 07" for "Oreca 07"; "#93 Acura Meyer Shank Racing w/Curb Agajanian"); GTD's two drivers on 285 swap into imsa.com's order (Mosca 61st, De Angelis 62nd); GTD PRO #9's garbled car cell ("Lamborghini Huracán GT3 Evo 2 1 Lamborghini Temerario GT3 9") becomes "Lamborghini Temerario GT3".
- **Verified** (after the last edit, on 508980e3, the review's fold; the build 90323837):
  - `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known `_encoding` warnings; `npm test` 285 files, 3,158 tests passed.
  - A live read through this branch's reader, the database and KV variables unset (nothing written): 265 drivers, 67 teams, 24 manufacturers in 8.4 s with 23 requests (an index, 11 files, 11 race files one at a time), every team named with its car; the tables byte-identical to the build's.
  - Against imsa.com, read in the Browser pane on 19 Nov (drivers' view updated 21 Oct, teams' 26 Oct, manufacturers' 9 Oct): all 265 drivers equal by place and points (two names differ: "Albert Costa" and "Sebastian Priaulx" in the files and the results, "Albert Costa Balboa" and "SEB PRIAULX" on imsa.com); the 67 teams and 24 manufacturers equal but GTD PRO's #68 Car Blanche (1,144 in the files, 762 on imsa.com) and Aston Martin (1,206, 824): the #68's Petit Le Mans class win (race 350, qualifying 32), confirmed by IMSA's race results and imsa.com's report of 4 Oct; the files' figures stand ("Official files").
  - The publisher's dry run on a local data commit (paddock-data e8f7e1bf with these tables, no ref, nothing pushed) against e8f7e1bf, this branch's code: 382 of 384 files byte-identical, Formula 1's 144 among them; /status/ and the manifest differ only by that commit's date; this branch's code on e8f7e1bf equals `next`'s (384 of 384); after the fold, the same data commit renders byte-identically again (384 of 384).
- **Found, not changed** (for the desk's IDEAS): imsa.com's teams' and manufacturers' tables leave out the #68's Petit Le Mans points that its drivers' table and IMSA's official files count.
- **After the merge (the desk's):** the next fetch run stores the official tables on paddock-data; nothing to upload, no theme. Then PR 3 (#1204) adapts and is checked again before its merge.
- **Review** (a fresh-context Sonnet on the operator's "Under 60%: review", 19 Nov: 426,876 tokens, 132 tool calls, about 25 minutes; its report task-2c-review-1205.md in the desk's notes): **mergeable after fixes**, 0 blockers, 2 should-fix, 6 nits, all folded in 508980e3. F1 (should-fix): the teams files name each team in a `Team` column, which the build missed, taking names from the race files instead, so a run with those failing would have stored 67 unnamed teams over the good tables; names now come from the files, the race files only give the car models, and a run with no race file answering keeps the stored tables. F2 (should-fix): the old tab's source line. F3, F4: these records (two names differ, not one; the sizes; the scope of "imsa.com's spelling"; the text changes above; the release note no longer announces a change readers cannot see yet). F5: a round URL naming no WeatherTech folder ends the search. F6: the tests (no race file answering, the newest model, a number two classes share, every round's URL, an error page answered with a 200). F7: the comments, and the byte-order mark as an escape (it was an invisible character a tool could strip from both the reader and its test). F8: the race files read one at a time, newest first, instead of eleven at once. The review found right: all eleven rounds' folders, the 121 files of the season parsing, 265 of 265 drivers and every team and make but the settled two equal to imsa.com, the #68 facts, the dry run reproduced.

## #1203 · 1.0.313 · O34 (Task 2.c: family C's check fixes: the link opens its class, every table fits its box, the season's door) · opened 2026-11-17 into `next` on the operator's "Push and open PR" (with "Under 60%: review"), on the plan approved in plan mode on 17 Nov with the answers to its two drawings ("A · Under the crew", "R1 · In the head"); reviewed on the operator's "Under 60%: review" (17 Nov), the review folded (6ab8468e); squash-merged on the operator's "Push and merge" (17 Nov) at 1.0.313 and theme 0.1.25, the next free numbers (`next` at 1.0.312 and 0.1.24)
**The fixes from the operator's check of family C's pages (17 Nov).** The operator chose them from drawn options as one small PR before Standings and Champions ("A small PR now", "No sideways slide", "A link now, chooser later"), and this PR's two drawings on Family C Check Fixes (https://claude.ai/code/artifact/742e6d37-6960-4bc9-ae80-67bf392dbf11).
- **Readers see:** nothing until the desk uploads theme 0.1.25 and publishes the 180 changed pages. Then: "All N on the race's page" under a class opens the race's page on that class; every results table of FIA WEC, IMSA and GT World fits its box on a phone and a small laptop, the Team column leaving first, then a car's other figures moving to a small line under its crew ("Laps 203 · Time 6:01:01.299"); "The 2026 season →" on the Overview and Results of FIA WEC, IMSA, GT World and Formula 1.
- **Editors get:** nothing.
- **Files (13):**
  - `lib/wp/weekend.ts` · `tabAnchor`: a tab's name in an address (each row's name before its " · ", slugified, the rows joined by "-").
  - `lib/wp/endurance.ts` · the Overview's "All N on the race's page" ends with its class's tab; `crewTable` keeps one figure at the edge (`RACE_EDGE`, `TIMED_EDGE`), marks the others `mv`, writes the line under the crew and marks a table of four figures or more `is-wide`; `unitBody` passes the edge by the unit's kind.
  - `lib/wp/series.ts` · `seasonLink` in the Overview's Season head and the Results head.
  - `wp-theme/paddock/style.css` · Version 0.1.25; `.pd-sh-links` beside the shared section-head rules; family C's container rules, replacing the phone rule that gave the crew 160 px.
  - `wp-theme/paddock/assets/js/paddock.js` · the tabs (2.b's block) open on the tab the address names; without one, as before.
  - `lib/wp/weekend.test.ts`, `lib/wp/endurance.test.ts`, `lib/wp/series.test.ts` · the new tests and the 13 assertions changed on purpose (CHANGELOG).
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.313 and theme 0.1.25, provisional, taken at merge.
- **Defaults taken in the build** (the plan's, as approved): the fragment opens the page at its top on the tab; GT World's link carries `#overall`; the fit holds at every width from 300 px by the table's own box; the edge figures; the line names each figure; the Overview's door before Full calendar. Found in the build and fixed in it: at 300 to 375 px a surname longer than the crew's column (GT World's "Sathienthirakul,") and a Results fold's "Race 2 · Pro Cup" still pushed a table out; the crew may break such a word and the fold's first column may take two lines.
- **Verified** (after the last edit, on 24156ce2):
  - `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known `_encoding` warnings; `npm test` 285 files, 3,152 tests passed.
  - The dry run `--from-ref` paddock-data e8f7e1bf, `next`'s code (9174bf33) against this branch: 383 pages each, feeds 42 OK; 203 byte-identical, 180 differ (Formula 1's Overview and Results; family C's 178 others: each series' Overview and Results, 29 round Overviews, 143 session pages); 7,487,888 → 8,217,540 bytes. No app code changed.
  - WordPress Playground, this branch's theme and pages: every family C table (825 on 181 pages, the script off) at 22 widths from 300 to 2,560 px, 0 slide (before: 807 at 375 px, 511 at 1,024, 36 at 768); 76 real-click checks pass, script on, Europe/Athens, Day and Night; the test list below read on the pages as written: steps 3 to 7 by real clicks, 8 to 13 Day and Night by script (step 12, rewritten after the review, at 18 widths from 768 to 1,920 px), step 1's link on the live site ("Version: 0.1.24" today); between the upload and the publish (0.1.25 over today's pages) no script error and no page wider than the screen.
- **Found, not changed** (for the desk's IDEAS): Formula 1's lap chart table ("Places as a table") slides 271 px at 375 px inside its fold, as before; on a phone the Overview's season tiles split a long name mid-word ("TotalEnergie|s", "Francorcha|mps"), as before; on a phone family C's tables leave out the team, as before (it could join the line under the crew); GT World's stored gaps for cars far behind read "-1:30:35.200" (PR 2's 113 gaps starting with "-") and widen the Gap column, which below 300 px still pushes a few of its tables out (the review: 8 at 280 px, 13 px at most) and at 320 px makes a long name break mid-word (the review: 1,454 of its 8,158 crew cells; 4 at 375 px); the groundwork's interface note gains `tabAnchor` and the rule that a link names a tab in its address; the script's copy of the slug rule is pinned to lib/slug.ts by comments alone, and no test reads the theme's script (the review's jsdom harness is a start); at 320 px and below the series Overviews overflow the page by the header's Search button and the series tabs (/series/imsa/ 14 px), on `next` as here.
- **After the merge (the desk's):** the theme 0.1.25 cut and uploaded with its test list; then the publish of the 180 changed pages: `--only /series/wec/`, `--only /series/imsa/`, `--only /series/gt-world/` (178), and `--only /series/f1/` for Formula 1's Overview and Results (that run also writes any Formula 1 page its own data has changed since, such as the forecasts); never `--only /series/`.
- **Test after upload** (theme 0.1.25, then the publish; on a laptop, steps 8 to 11 on a phone):
  1. Right after the upload, before the publish: open https://paddock-tracker.com/wp-admin/themes.php?theme=paddock. Paddock's details open and read "Version: 0.1.25".
  2. After the publish, sign in first: the site is in Coming Soon. Open https://paddock-tracker.com/wp-admin/, choose "Log in with WordPress.com" and sign in with the Paddock account.
  3. Open https://paddock-tracker.com/series/wec/2026/round-6/. Under "Results", click "LMGT3 · 18 cars", then "All 18 on the race's page →" under its table. The page "Race" opens at its top with "LMGT3 · 18 cars" dark; its first row reads "1 · #32 · Darren Leung, Sean Gelael, Augusto Farfus · Team WRT". The address ends "/race/#lmgt3".
  4. Open https://paddock-tracker.com/series/imsa/2026/round-1/. Click "GTD PRO · 15 cars", then "All 15 on the race's page →". The Race page opens on "GTD PRO · 15 cars"; its first row reads "1 · #1 · Neil Verhagen, Connor De Phillippi, Max Hesse, Dan Harper · Paul Miller Racing".
  5. Open https://paddock-tracker.com/series/wec/2026/round-6/race/ as typed, nothing after the last slash. It opens on "Hypercar · 17 cars", as before.
  6. Open https://paddock-tracker.com/series/wec/. In the "Season" section's head, "The 2026 season →" stands before "Full calendar →". Click it: the page headed "The 2026 season" opens.
  7. Open https://paddock-tracker.com/series/f1/results/. Beside the line under "Results" ("2026 · 20 of 23 rounds run · the latest first", one more round once Las Vegas has run) stands "The 2026 season →". Click it: Formula 1's page "The 2026 season" opens.
  8. On a phone, open https://paddock-tracker.com/series/wec/2026/round-6/race/. The table fits the screen: Pos, No., Crew and Gap. Under each crew a small grey line, the first "Laps 203 · Time 6:01:01.299". A swipe on the table moves nothing sideways.
  9. On a phone, open https://paddock-tracker.com/series/wec/2026/round-6/free-practice-1/. The time stays at the right edge, "1:29.694" for #8; the line under its crew reads "Laps 50", and the second car's "Laps 49 · Gap +0.343".
  10. On a phone, open https://paddock-tracker.com/series/gt-world/2026/round-8/. The results table fits the screen: Pos, No., Crew and Cup, its first row "1 · #69 · Thierry Vermeulen, Ben Green · Pro Cup".
  11. On a phone, open https://paddock-tracker.com/series/gt-world/2026/round-4/qualifying/. The time at the right edge, "2:17.068" for #51; the line under its crew reads "Pro Cup · Time 2 2:17.012 · Time 3 2:17.156 · Time 4 2:17.038".
  12. On a laptop, open https://paddock-tracker.com/series/wec/2026/round-6/race/. The table fits the page, Laps, Time and Gap each in their own column; in a window about 1,150 px wide or more, Team has its column too.
  13. Night: set the device (or the browser) to its dark setting, which the site follows, and reload the pages of steps 8 and 10: light text on dark, the line under each crew a softer grey, the tables still fitting.
  - Known, not a failure: between the upload and the publish, family C's race and session pages still slide sideways on a phone, less than before; the publish brings the new tables. In a laptop window narrower than about 1,400 px, the GT World qualifying of step 11 leaves Team out, and in a narrower one its times join the line under the crew, as on a phone; the table fits the page at every width.
- **Review:** on the operator's "Under 60%: review" (17 Nov): one fresh-context Sonnet reader, 455,474 tokens, 138 tool calls, 66 minutes. Mergeable after fixes: 0 blockers, 1 to fix, 7 nits, no fault in the code; each folded into the records or named under Found (`CHANGELOG.md` 1.0.313 lists each). To fix: step 12 above, which promised GT World's qualifying every column on a laptop (Team shows there from about 1,400 px); now Fuji's race, measured at 18 widths. It ran the gates again, rebuilt both dry runs and undid the intended changes on the 180 pages to get next's byte for byte.

## #1200 · 1.0.312 · O33 (Task 2.b: family A's data, the first of its two PRs) · opened 2026-11-12 into `next` on the operator's "Push and open PR", built on the plan approved in plan mode that day (two PRs, data first; the word for the new files; "Yes, export it" for `fetchFomJson`; "Trace them in this PR" for WorldSBK's points); `next` merged in at b6ff1c6d (#1194, #1196) again at 07d46061 (#1197 to #1199), at 617e39e9 (#1201, family C's pages) and at 07ae0a67 (#1202); reviewed on the operator's "Review it" (14 to 17 Nov), the review folded on 17 Nov (1b55e02b), and two dates put right after it on the operator's "Yes, fix them" (17 Nov, aeb64ec4); squash-merged on the operator's "Merge it" (17 Nov) at 1.0.312, the next free number (`next` at 1.0.311)
**Family A's data.** Formula 2, Formula 3, MotoGP, WorldSBK and DTM keep every practice and qualifying session beside their races, each asked until it is held and then carried, for the pages PR 3 draws; and the facts their plain pages had wrong are put right.
- **Readers see:** the plain series pages corrected: DTM's race days, full names and times, and Oschersleben Race 2's winner's own time; WorldSBK's points (Magny-Cours' restarted Race 1) and each of its rounds under the day of its last race; F2's and F3's race times; MotoGP's Australian Grand Prix called off; F2's Monaco and Baku timetables on the Calendar, its Baku round ending on Saturday 26 Sep. Practice and qualifying are stored only, for PR 3.
- **Editors get:** nothing.
- **Files (18):**
  - `content/series/dtm/drivers.json` · Maximilian Paul's `also` ("P. Maximilian"); Christian Engelhart (the Nürburgring stand-in); Seyffarth Motorsport with Simon Connor Primm (the Sachsenring guest).
  - `content/series/dtm/rounds.json` · the Norisring's `qualifyingGroups`: which of motorsport.com's pages holds each group, with its three sources.
  - `content/series/f2/rounds.json` · Monaco from 4 June; Baku to 26 Sep (it wrote 27; fiaformula2.com's calendar: "24 - 26 Sep").
  - `content/series/f2/sessions.json` · Monaco's practice, its two qualifying groups and its Feature Race at 07:25 UTC; Baku's Qualifying 1 and 2.
  - `content/series/motogp/rounds.json` · round 18's `calledOff`: the Race, its sentence, motogp.com's page.
  - `lib/results/fom-api.ts` · `fetchFomJson` exported, on the operator's word; nothing else of the old site's code changed.
  - `lib/wp/multi-race.ts` · new: `fomTable`, `timedTable`, `fomQualifyingLabel`, `sessionsWanted`; `datedByLastDay` (a round dated by its last day, from rounds.json); `roundOver`, `answered` and `sessionNone` (an answer of none against a call that failed); DTM's `dtmRows`, `dtmSessions`, `dtmEvents`, `dtmTable`, `dtmTime`, `initialsSpeller`, `DTM_QUALIFYING_POINTS`, `dtmShown` (what a page says of itself), `dtmPageCode`, `dtmAsk` and `dtmRead` (which page a session is read from, and what its page gives), `dtmWanted` (the sessions a run asks for), `dtmWinnersTimes` and `withWinnerTime`, `dtmQualifyingPoints`; WorldSBK's `wsbkPoints`, `wsbkRaceTable`, `WSBK_RACES`, `wsbkCarried`, `wsbkDue`, `wsbkScored`.
  - `lib/wp/multi-race.test.ts` · new: 42 tests, seven of them from the saved motorsport.com pages, one from WorldSBK's and DTM's own rounds and timetables.
  - `lib/wp/render.ts` · `ResultSession.none` and `ResultSession.parts`; `padHour` in the race tables; `CalendarRound.calledOff`, `CalledOff`, `calledOffOf`; the plain results page skips a round without a race (every series') and prints a called-off line; `others`' comment says family A's are in the order fetched.
  - `scripts/wp-publish.mts` · family A's block (`familyA`: `fomSessions`, `riderSessions` with `motogpFinder` and `wsbkFinder`, `wsbkEvents`, `wsbkRaces`, `dtmData`, `dtmPages`; `getJson` with the old fetchers' headers and a pause; `FAMILY_A_LATEST`; DTM's and WorldSBK's rounds dated by their last day), its imports, its call after DTM's results; `calendarRounds` carries `calledOff`.
  - `tests/fixtures/dtm-hockenheim-q2-2026.html`, `dtm-norisring-q3-2026.html`, `dtm-oschersleben-race2-2026.html` · new: motorsport.com's pages of 12 Nov, trimmed to their session links (the one shown marked, as the page marks it), their dates and their results table.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.312, taken at merge (`next` at 1.0.311).
- **Verified** (after the last code change, `next` at 07ae0a67 merged in): `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known `_encoding` warnings; `npm test` 285 files, 3,149 tests passed. The `--from-ref` dry run with next's code (07ae0a67) and with this branch, on paddock-data 41519f91 (283 pages each) and on e5c4763d (337 pages each): only `/calendar/2026-06/`, `/calendar/2026-09/` (F2's Baku band to 26 Sep) and `/series/motogp/results/` differ, Formula 1's 144 pages byte-identical (2,212,691 bytes on the first), family C's new pages with them. The fetching runs below were made before #1201 and #1202 were merged in, which touch nothing of family A's block. Five fetching dry runs into a copy of paddock-data e5c4763d (`--openf1-max 0`), every upstream call counted and every call to family A's four sources answered 2xx; the fifth, after the date fixes, stored and printed all twelve WorldSBK rounds by their last day ("Round 9 · Acerbis French Round" under "6 Sept 2026") and left DTM's as they were. The first four: Formula 2 and 3 complete in two runs, then "0 asked"; MotoGP 20 sessions a run (round 18's warm-up "CALLED OFF", round 17's "NO CLASSIFICATION"), 80 of 120 after four; WorldSBK complete in three, "27 of 27 riders' totals equal the official table" each run, its races' calls 14 in the first run and 3 a run from the second; DTM complete in two runs of 20 pages, "22 of 22 drivers' totals equal the official table with qualifying's points", "the winner's time 57:33.781" read once, no page asked in the third and fourth runs.
- **Found in the build:** FOM's `/qualifying` answers a grouped or doubled weekend only by `session=1|2` (its default names it "Qualifying 1", an ordinary weekend "Qualifying 0"), and the shared mapping writes FOM's NC and DQ as DNS; MotoGP's old fetcher drops a session under ten rows and WorldSBK's misses a short name with a trailing space; WorldSBK's API holds a restarted race twice and pays nothing itself; motorsport.com's DTM landing page carries five other Hockenheim links, and its Q-numbers do not follow the groups' letters (Sunday's Q3 was Group B); DTM's qualifying points follow each qualifying's top three, a grouped one's grid. **In the fold:** motorsport.com's event picker carries no dates any more, every event page prints its own, and an address with a session the event lacks shows another session's table (the tab it marks current says which); the Red Bull Ring ran three practices; MotoGP answers a session without a classification with HTTP 200 and an empty list, FOM with `"results": []`; a part that failed midway would have dropped its series' stored sessions for that run.
- **Check after the first publish run (laptop and phone):** `/series/dtm/results/` full names, colon times, Oschersleben Race 2 Engel 57:33.781; `/series/wsbk/results/` round 9 under "6 Sept 2026", Race 1: Montella fourth, Alex Lowes fifth; `/series/f2/results/` Spain Feature 1:03:29.190; `/series/motogp/results/` Australia's called-off line; `/calendar/2026-06/` F2 Monaco from Thursday 4 June, Practice, Qualifying Group A and B, Feature Race 09:25 track time; `/calendar/2026-09/` F2's Azerbaijan band from Thursday 24 to Saturday 26.
- **For the desk's publish runs:** family A's sessions fill over the first fetching runs after the merge, each logged: Formula 2 and 3 in two, DTM in two (20 pages a run, a page every 1.5 s), WorldSBK in three, MotoGP in six (20 sessions a run). The plain pages' corrections appear with the first.
- **Review:** on the operator's "Review it" (14 Nov; two readers died, a network error and the 5-hour limit, and the second was resumed on "Try again", 17 Nov): one fresh-context Sonnet reader, 407,623 tokens. Mergeable after fixes: 2 blockers, 7 to fix, 3 nits, one finding withdrawn after its own probe; every one folded in 1b55e02b (`CHANGELOG.md` 1.0.312 lists each). It confirmed the old site's code untouched but for `fetchFomJson`'s `export`, the two differing pages, the escaping, MotoGP's rounds by date and WorldSBK's by sequence against the live APIs, and four content facts against their sources. Its note that `content/series/f2/rounds.json` ended round 12 (Baku) on 27 Sep, where the timetable, Formula 1's round and fiaformula2.com end it on 26, and WorldSBK's rounds dated by their first day (found on the plain page the live runs rendered) were both put right after the fold, on the operator's "Yes, fix them" (aeb64ec4).

## #1202 · 1.0.311 · O35 (four IndyCar rounds start on the day indycar.com heads each event) · opened 2026-11-17 into `next` on the operator's "Push and open PR", Task 2.d's step 3, its first PR (the task's PR 4), on the plan approved in plan mode on 17 Nov
**IndyCar's round dates on the Calendar.** rounds.json started Detroit a day late, Nashville and Washington, D.C. a day early, and gave Milwaukee's round 16 no Friday; the month's bands read those dates. Each of the four now starts on the first day of its event's own heading on indycar.com. A wrong fact on the site (rule 11), found while planning the pages. Content and its guard.
- **Readers see:** nothing yet; the site is in Coming Soon. After the desk's publish of /calendar/: on the Month view, IndyCar's band for Detroit from Friday 29 May, Nashville's over Saturday 18 and Sunday 19 July (its race still on Monday 20), Washington, D.C.'s over 22–23 August and the first Milwaukee race's over 28–29 August; in the Agenda the same cards under the same weekends, IndyCar's in a new place within two of them (cards sort by their start).
- **Editors get:** nothing.
- **Files (7):**
  - `content/series/indycar/rounds.json` · the `startDate` of rounds 8 (29 May), 12 (18 July), 15 (22 August) and 16 (28 August).
  - `lib/rounds-calendar.test.ts` · a guard: the starts of rounds 8, 12, 14, 15 and 16 as indycar.com heads each event.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.311, after #1201's 1.0.310 (#1200 also waits; numbers taken at merge).
- **Sources (read 17 Nov), each event's heading and first session on indycar.com/Schedule/2026/…:** Detroit "May 29 - 31" (Friday, May 29, 3:00 PM ET, Practice 1); Nashville "July 18 - 20" (Saturday, Jul 18, 10:00 AM ET, Practice 1; Monday, Jul 20, 3:00 PM ET, Race); Markham "August 14 - 16" (Saturday, Aug 15, 10:00 AM ET, Practice 1); Washington-DC "August 22 - 23" (Saturday, Aug 22, 9:00 AM ET, Practice 1); Milwaukee-Race1 and Milwaukee-Race2 "August 28 - 30" (Friday, Aug 28, 6:00 PM ET, Practice; Saturday, Aug 29, 11:00 AM ET, Qualifying). Nashville's move to Monday: https://www.indycar.com/news/2026/07/07-19-nashville-rain-.
- **Markham, a correction of this PR's first version:** it first moved round 14 to Saturday 15 August, its first session's day, and called Friday 14 wrong; the review found the event's own heading, "August 14 - 16". Both sources put to the operator on 17 Nov with a drawing: "14–16, as headed". Round 14 is unchanged, and the rule is the heading.
- **Nashville's end:** Sunday 19 July here, though indycar.com heads it "July 18 - 20": the Agenda groups a round by the week its end date falls in (`agenda()` in lib/wp/render.ts), so an end on Monday 20 would put its card under 24–26 July. The operator's answer of 17 Nov, with a drawing: "20 July, in the next PR" (shared code: the round ends on Monday 20 and a round that finishes on a Monday stays with the weekend it began in). The weekend's own page (the task's PR 6) will show 18–20 July.
- **Left as they are:** round 7 (22–24 May; headed "May 12 - 24"; as #1193 left it and the operator tested on 12 Nov); round 16's end (Saturday 29 August, the day its race started) and round 17 (Sunday 30 alone; the one Qualifying on Saturday is a row in round 16's block); NASCAR's 36 rounds (each its race's day, as drawn); Formula E's 17 (they agree with their sessions).
- **Verification** (after the fold): tsc 0; lint 0 errors (the 2 known warnings); vitest 284 of 284 files and 3,069 of 3,069 tests passed; after the records, the files that read them and the calendars again: 86 of 86. IndyCar's calendar rebuilt in UTC before and after: the same 86 entries, equal to the stored file (paddock-data e5c4763d). The publisher's dry run from that data before and after: 214 pages, 3,911,752 bytes both; changed /calendar/2026-05/, /calendar/2026-07/ and /calendar/2026-08/ alone, each the same size (the four bands; the row IMSA's and NASCAR's bands sit in on 29–31 May, F2's and F3's on 17–19 July, NASCAR's on 29 August; the order of the Agenda's cards in the weekends of 17–19 July and 28–30 August); Formula 1's 144 pages (2,233,047 bytes) byte-identical. In a browser (the theme in WordPress Playground, the months as its pages): at 1,440 px in the Month view each IndyCar band drawn over exactly its dates, May and July in Day, August in Day and Night after the fold (Markham over 14–16); at 390 px the Agenda, each card under its weekend, Nashville's under 17–19 July with Sat, Sun and Mon; no sideways scroll at either width. Again with `next` 617e39e9 (#1201, family C's pages, 1.0.310) merged in and these records renumbered 1.0.311: tsc 0; lint 0 errors (the 2 known warnings); vitest 284 of 284 files and 3,107 of 3,107 tests passed; the publisher's dry run from the day's data (paddock-data 986850ba) with `next`'s code and with the branch: 368 pages and 6,993,974 bytes both, family C's pages now among them; /calendar/2026-05/, /calendar/2026-07/ and /calendar/2026-08/ alone changed, each the same size; Formula 1's 144 pages (2,233,055 bytes) byte-identical.
- **Reviewed:** one fresh-context Sonnet reader on the operator's "Under 60%: review" (17 Nov): 490,412 tokens, 167 tool calls, about 32 minutes; mergeable after fixes, 0 blockers, 2 should-fix, 6 nits. It re-read all 18 IndyCar event pages and the other two series' rounds, found no session changing round, confirmed the Agenda's grouping by rendering July with both end dates, and reproduced the dry run's numbers. Folded: Markham's heading (the operator's pick, above); "will show" for a page not built yet; round 17 named among those left as they are; `agenda()` cited by name; the guard; this bullet; Nashville's end put to the operator as a decision. Noted, not done (outside this PR's lines): tests/session-times-integrity.test.ts:21-26 still says "rounds.json describes RACE days", and lib/types.ts:180-183 does not say what a round's dates are.
- **After the merge:** the desk's publish of `--only /calendar/`; stored data is enough (`--from-ref origin/paddock-data`), since no calendar file changes.
- **Test after the publish** (on a laptop, the Month view):
  1. Sign in first: the site is in Coming Soon. Open https://paddock-tracker.com/wp-admin/, choose "Log in with WordPress.com" and sign in with the Paddock account.
  2. Open https://paddock-tracker.com/calendar/2026-05/. In the last week, the IndyCar band "Chevrolet Detroit GP" runs from Friday 29 to Sunday 31 May. Wrong: it starts on Saturday 30.
  3. Open https://paddock-tracker.com/calendar/2026-07/. The IndyCar band "Borchetta Bourbon Music City GP" covers Saturday 18 and Sunday 19 July; its race still sits on Monday 20. Wrong: the band starts on Friday 17.
  4. Open https://paddock-tracker.com/calendar/2026-08/. "Freedom 250 GP of Washington, D.C." covers Saturday 22 and Sunday 23; "Snap-on Makers and Fixers 250" Friday 28 and Saturday 29; "Ontario Honda Dealers Indy at Markham" is unchanged, Friday 14 to Sunday 16. Wrong: Washington's band starting on Friday 21, or the Milwaukee band on Saturday 29 alone.

## #1201 · 1.0.310 · O34 (family C's pages: FIA WEC, IMSA and GT World on the series pages) · opened 2026-11-17 into `next` on the operator's "Push and open PR", Task 2.c's PR 2, on the plan approved in plan mode on 12 Nov with three answers ("Draw first, build in PR 3", "A small PR first", "Curate from official sites") and its new fixture's word, built on "Start PR 2" (14 Nov); `next` 07d46061 (#1197, #1198) merged in; reviewed on "Yes, under 60%" (17 Nov) and the review folded; merged on the operator's "Merge #1201" (17 Nov) at 1.0.310 and theme 0.1.24, the next free numbers (`next` at 1.0.309 and 0.1.23)
**Family C's pages.** PR 1 (#1194) stored every session of every WEC, IMSA and GT World round, the groundwork (#1195) gave a series its pages through `site` and a kit, and #1199 taught the shared pages a car's win. This turns the three series on, as drawn on Endurance Weekend Drafts (O, M, G, S, L) and answered on 25 Oct (C1 to C6): a season page, a page a weekend and a page a session, the timetable's names paired with the stored sessions by kind and order. The built pages beside their drawings: Endurance Weekends, Built (https://claude.ai/code/artifact/8e3a8801-8cba-408e-b5bb-164a2196b310).
- **Readers see:** nothing yet; the site is in Coming Soon, and the data branch holds family C's old data until the fetching runs. After the desk's publish: for each of the three series the Overview and Results in the series pages' design, a season page, a page for every weekend and one for every session (175 new pages: WEC 50, IMSA 60, GT World 65); "Weekend page →" on their weekend cards on the Calendar; their names and Results linked on /series/. WEC's Barcelona and Monza weekends and eleven IMSA practices get their times on the Calendar.
- **Editors get:** nothing.
- **Files (16):**
  - `content/series/wec/sessions.json` · rounds 7 and 8: six blocks, 17 rows (Barcelona's Free Practice 3 a class at a time).
  - `content/series/imsa/sessions.json` · 11 practice rows: Sebring 2 and 3, Detroit 3, Road America 1 and 2, VIR 1 and 2, Indianapolis 1, Petit Le Mans 1 to 3.
  - `content/series/wec/rounds.json` · round 6's `calledOff`: its qualifying, the sentence readers see, fiawec.com's page.
  - `content/series/wec/meta.json`, `content/series/imsa/meta.json`, `content/series/gt-world/meta.json` · `site: { "family": "C", "pages": ["results", "weekends"] }`.
  - `lib/wp/endurance.ts` · the kit (`enduranceKit`): a weekend's units (`unitsOf`, `plainName`) and their states (`unitStates`: run, called off, not stored, still to run); the Overview (the strip's class winners, the bar, the results with a tab a class or GT World's two rows, the earlier sessions' leaders, the championship box, the track's facts); a unit's page; the Results fold (`classWinners`); no Overview standings block; rounds.json's two readers (`calledOffLine`, `sessionsCalledOff`); the team colours (`withResultTeams`).
  - `lib/wp/endurance.test.ts` · 38 new tests on the saved document, ten of them with the review's fold: the pairing for each series' names, a session a class at a time, a name left unpaired on either side, the states, another championship's cars; the page list; O, M and G; C3's and C4's pages; a race's and a practice's page; S with C5's lines; the fold; the Overview without a standings block; the colours; a weekend before and during; a feed's text kept as text; the surnames.
  - `tests/fixtures/endurance.json` (new, approved with the plan) · the stored shapes: WEC's eight races with Le Mans and Fuji whole, IMSA's Daytona, GT World's Spa and Zandvoort, each with its timetable, its top class's standings, its rounds and its teams; no table cut.
  - `scripts/wp-publish.mts` · `C: enduranceKit(…)` in the registry, with a called-off round's line and a round's sessions called off read from rounds.json, and the log; one marked line joining family C's result teams to their colours.
  - `wp-theme/paddock/style.css` · family C's marked block (C2's cells and one width a column, the called-off line, a card's rows on one grid, a qualifying part's heading); Version 0.1.24.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.310, taken at merge: `next` was at 1.0.309; #1200 and #1202, which also claim 1.0.310, take the next free numbers at their own merges.
- **Sources:**
  - The timetables: fiawec.com's race pages https://www.fiawec.com/en/race/6-hours-of-barcelona-2026 and https://www.fiawec.com/en/race/6-hours-of-monza-2026 with their timetable documents 2529 and 2832 ("Timetable Light A4"); IMSA's from Al Kamel, https://imsa.results.alkamelcloud.com/Results/26_2026/<event>/01_IMSA%20WeatherTech%20SportsCar%20Championship/ (06_Sebring, 11_Detroit, 16_Road America, 18_VIRginia, 20_Indianapolis, 21_Road Atlanta: the session folder's name the start, its file's `finalize_type` the length), Detroit's Practice 3 also on https://imsa.com/events/2026-chevrolet-detroit-sports-car-classic.
  - Fuji's qualifying: https://www.fiawec.com/en/news/alpine-locks-out-front-row-after-qualifying-cancelled-at-fuji/13817.
  - The winners and crews, read on 14 Nov: fiawec.com/en/news/…/13217, 13218 (Imola), 13277, 13288 (Spa), 13634, 13635 (Le Mans), 13687, 13688 (São Paulo), 13771, 13772 (Austin), 13824, 13825 (Fuji); https://www.imsa.com/news/2026/january/25/nasr-porsche-penske-motorsport-clinch-rolex-24-three-peat; https://www.gt-world-challenge-europe.com/news/3320 (Zandvoort) and /news/3258 (Spa); Paul Ricard's Free Practice 1 at https://www.gt-world-challenge-europe.com/results/2026/circuit-paul-ricard?filter_race_id=1747.
- **Defaults taken in the build**, beyond the plan's: the championship box's small line is the car and its team as the results write them ("#8 TOYOTA RACING"), where O drew "Toyota #8" (side by side on the review page, the operator's call); a cup's tab on a race's page leaves out the gap, which is to the overall leader; a qualifying whose parts stand alone names no pole; Spa's Superpole sits on the one Qualifying page; IMSA's class reads GTD PRO; L's "The grid, as it was set" is not drawn, no starting grid being stored; the timetables' sources stand here, not in sessions.json. With the review: a unit of several timed parts says "from" its first start on its card and names each part's own start in its page's band; the championship box shows the standings as they stand on every round's Overview (family C stores no points a race); a stored qualifying shows its pole on the bar, where G drew Zandvoort's greyed with "groups A, B"; M's hint follows O's under the page's band; the next round's cup is not on the shared card; the called-off sentence follows fiawec.com where O said "best practice lap"; GT World is known as a series of cups by its stored races.
- **Verified** after the review's fold (25de1982), with `next` 07d46061 merged in (the records commits after it touch only the records; the five test files that read the logs, 67 passed):
  - `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known `_encoding` warnings.
  - `npm test`: 284 files, 3,106 of 3,106 passed. Before the fold (f74a885d): 3,094 of 3,096, the old designer's P2.2 and P2.24 A (`components/designer/PageDesigner.test.tsx`) timing out at 5 s, as they did that day run alone on `next`'s own tree (07d46061); they pass on a quiet machine. This PR touches no component; not changed.
  - The dry run `--from-ref` on a local commit object (b62d38a0: paddock-data 986850ba of 17 Nov with family C's refilled results and crews and its calendars rebuilt from this branch in UTC), `next`'s code against this branch's: 214 pages (3,944,291 bytes) to 383 (7,349,368). Formula 1's 144 pages (2,233,055 bytes) and 46 more are byte-identical. 18 change: the three series' Overview and Results (the family's design in place of the plain pages), /series/ (their names and Results linked) and /calendar/ with ten of its months ("Weekend page →" on family C's weekend cards). 175 are new: WEC's 50, IMSA's 60, GT World's 65 (their 3 season pages, 29 Overviews and 143 unit pages). Family C's 181 pages weigh 3,593,590 bytes, the heaviest Spa's Qualifying (227,875). 6 are no longer rendered: each series' plain /standings/ and /calendar/, which the publisher leaves on the site as last published.
  - In WordPress Playground with this branch's theme (playwright-core): ten pages at 300, 390, 768, 1,440 and 2,560 px, Day and Night, 100 loads, no sideways scroll and no page error; every tab by a real click (40) and the first row by the keyboard (28 presses); without the script, the 82 panels each under its heading.
- **Found, not changed:** after the publish each series' plain Standings and Calendar pages stay on the site as last published (the publisher never deletes a page; the Standings tab is greyed until PR 3); GT World's stored Free Practice 1 of Paul Ricard holds another championship's 27 cars, which the pages leave out; WEC's rounds have no `place`, so the series Overview's season grid names each round in full; a Sprint Cup round with Race 1 alone stored reads as run on the shared tiles until Race 2 is stored (#1199's F4), the weekend's own strip waiting for both; during a weekend a unit counts as run from its first stored part, so its later parts (Le Mans' Hyperpole the day after its qualifying) leave "Still to come" early, to settle before 2027's first weekend; 113 of GT World's stored race gaps start with "-", as its site writes them; GT World's Barcelona has no Qualifying 2 in its timetable or its site's results.
- **Reviewed:** one fresh-context Sonnet reader on the operator's "Yes, under 60%" (17 Nov): 554,166 tokens and 138 tool calls by the harness's count (about 350,000 and 105 by its own), about 33 minutes. Mergeable after fixes: 0 blockers, 3 should-fix, 10 nits. It ran tsc, lint, the publisher's tests and the whole suite (3,096 of 3,096 on its run), rendered the data commit (the same page counts and bytes), paired all 29 rounds, read every Overview's strip, bar and boxes, checked the 17 WEC rows against the two timetable documents and the 11 IMSA rows against Al Kamel's folders, put markup into every text a feed controls (172 pages, none raw), compared the fixture's 49 sessions with the fill (equal) and read the test after the publish against the render (true).
- **Folded** (25de1982): F1, a Race 2 stored without its Race 1 took Race 1's place, two units at one path (the races now pair by name where one is shared, else in order); F2, "Still to come" listed a unit's parts unit by unit, out of the order they run; F3, a unit of several timed parts showed its first part's time alone, the Hypercar's qualifying under LMGT3's hour (its card now says "from", its page's band names each part's own start); F4, a class named twice in a stored session stopped the whole run (read once); F6, without the script the strip named a session already run as next (it reads the sessions still to run); F7, the link's margin on a class of family C's own and the card's unused class dropped; F8, a class that set no lap named with an empty time on a card (IMSA's GTD classes at Indianapolis, 0 laps: left out); F10, the log's "another championship's cars" for a session with no car ("no car stored"); F11, the counts (17 WEC rows, the tests) and the fixture's timetable rebuilt in UTC, as a publish run builds it; F12a, G's hint as drawn ("…; it opens on Race 2 overall"); F13, a name and "1 car". Beside them: a round of two races names its race in its own row of tabs from the first, so Race 1's table never stands unnamed while Race 2 is to come.
- **Answered:** F5, the championship box on every round's Overview (declared among the defaults: O's title says "as they stand"); F7's colour (the yellow is the file's own literal at three other places); F9, GT World known as a series of cups by its stored races (declared; for the season rollover); F12b to e, the bar's pole, M's hint, the next round's cup and the called-off sentence (declared among the defaults).
- **After the merge:** (1) the desk's fetching runs from `next`, three or four, which store family C's every session (the log reads `results wec OK`, `results imsa OK`, `results gt-world OK` with the rounds fetched); (2) the theme upload, 0.1.24, with its test list; (3) a publish a series at a time, `--only /series/wec/`, `/series/imsa/`, `/series/gt-world/`, then `/series/` and `/calendar/`; (4) Standings and Champions drawn on the drafts for the operator's word, then PR 3.
- **Test after the publish** (on a laptop, then steps 10 and 11):
  1. Sign in first: the site is in Coming Soon. Open https://paddock-tracker.com/wp-admin/, choose "Log in with WordPress.com" and sign in with the Paddock account.
  2. Open https://paddock-tracker.com/series/wec/2026/round-6/. See the blue band "6 Hours of Fuji", then "Final" and "#8 TOYOTA RACING won (Hartley, Hirakawa, Buemi); LMGT3 to #32 Team WRT". On the bar under it, "Qualifying" is struck through and reads "Sat · called off". Under "Results", a line with a yellow edge begins "Qualifying and Hyperpole called off for rain", and two tabs read "Hypercar · 17 cars" and "LMGT3 · 18 cars".
  3. On that page, click "LMGT3 · 18 cars": one table shows, its first row "1 · #32 · Darren Leung, Sean Gelael, Augusto Farfus · Team WRT". Click "All 18 on the race's page →": the Race page opens with 17 cars under "Hypercar · 17 cars", each with Laps, Time and Gap.
  4. Open https://paddock-tracker.com/series/imsa/2026/round-1/. See four tabs: "GTP · 11 cars", "LMP2 · 13 cars", "GTD PRO · 15 cars", "GTD · 21 cars". Click each: one table at a time; GTP's first row is "#7 · Felipe Nasr, Julien Andlauer, Laurin Heinrich · Porsche Penske Motorsport".
  5. Open https://paddock-tracker.com/series/gt-world/2026/round-8/. The line above the title ends "Round 8 of 10 · Sprint Cup". Under "Results" two rows of tabs: "Race" (Race 1 · Sat, Race 2 · Sun) and "Class" (Overall, Pro, Gold, Silver, Bronze), with "Race 2 · Sun" and "Overall" dark. Click "Gold": five cars, the first "#51 · Tommaso Mosca, Matias Zagazeta · AF Corse · P6 overall". Click "Race 1 · Sat", then "Overall": the first row is "#58 · Thomas Fleming, Louis Prette · Garage 59 · Gold Cup".
  6. Open https://paddock-tracker.com/series/wec/2026/. See eight tiles with their winners ("#8 TOYOTA RACING" on round 6) and two striped tiles with the name struck through: "Qatar 1812 km" reading "First set for 26–28 March; called off on 28 July" and "Bapco Energies 8 Hours of Bahrain" reading "Called off on 28 July".
  7. Open https://paddock-tracker.com/series/wec/2026/round-7/qualifying/. Under "Hypercar · 17 cars": a table headed "Qualifying 17 cars", then one headed "Hyperpole the top 10", its first row "#17 · André Lotterer, Luis Felipe Derani, Mathys Jaubert · Genesis Magma Racing". The line under the title "Qualifying" lists the four parts with their times at the track: "LMGT3 Qualifying 11:50 · LMGT3 Hyperpole 12:10 · Hypercar Qualifying 15:40 · Hypercar Hyperpole 16:00".
  8. Open https://paddock-tracker.com/series/gt-world/2026/round-4/. The line above the title ends "Round 4 of 10 · Endurance Cup"; on the bar "Warm Up" is greyed and reads "Fri · not stored"; the tabs read Overall, Pro, Gold, Silver, Bronze, Pro-AM.
  9. Open https://paddock-tracker.com/series/wec/results/. The top row, open, is "6 Hours of Monza" with "#38" and "Cadillac Hertz Team JOTA"; under it a small table reads "Hypercar · #38" and "LMGT3 · #92". Click "See weekend →": Monza's weekend page opens. Then open https://paddock-tracker.com/calendar/2026-09/: on a laptop it opens on Month, with no cards. Click "Agenda" (beside "Month" and "Week") and, under "25–27 September", find the card "FIA WEC · Round 6", "6 Hours of Fuji": "Weekend page →" at its foot opens the page of step 2.
  10. On a phone, open the pages of steps 2 and 5. Nothing scrolls sideways; the table shows Pos, No., Crew and the last column (the team is hidden); WEC's two tabs sit on one line and GT World's on their two rows, and a tap still shows one table at a time.
  - Put right on 18 Nov (O34's PR 3, from Task 2.c's note): steps 9 and 10 as proven on the pages; they read "find the WEC card" without the Calendar's Month and Agenda, and "the tabs wrap onto more lines", which at 390 px they do not.
  11. Night: set the device (or the browser) to its dark setting, which the site follows, and reload the pages of steps 2, 5 and 6: light text on dark, the band still in the series' colour, the struck-through tiles still striped.
  - Wrong: "Page not found" on any of these; two tables showing under one row of tabs; a page that scrolls sideways; a winner other than those named above.

## #1198 · 1.0.309 · O35 (family B's results: IndyCar's, NASCAR's and Formula E's from each series' own source) · opened 2026-11-12 into `next` on the operator's "Push and open PR", Task 2.d's step 2, its second PR, on the plan approved in plan mode on 12 Nov with the three source answers and this PR's new files; `next` b6ff1c6d merged in (family C's block, #1194, beside this one) and again at ef1b00fb (#1199, 1.0.307, so this takes 1.0.309 after #1197's 1.0.308); to merge after #1197, whose finale name IndyCar's season list matches; reviewed on the operator's "Under 60%: review" (12–14 Nov), the review folded on 14 Nov (3d26f015); the merge on the word
**Family B's results from each series' own source.** The stored results came from Wikipedia: IndyCar's points differed from IndyCar's own in 28 of 458 race rows, NASCAR's names carried "(CC)" and "(i)" and every time read "Classified", Formula E's rounds 12 and 13 held their winner alone; none kept practice or qualifying. Each is now read from its own source (indycar.com's results service, NASCAR's race feed, fiaformulae.com's result pages), every session of a round, every point as the series awards it. Code, tests and saved answers; no page's code changes.
- **Readers see:** nothing: the three series have no pages on the site (/series/indycar/ answers 404; its results and standings addresses lead to Formula 1's), and the publish runs write only the pages given to `--only`; their own pages come with O35's third PR.
- **Editors get:** nothing.
- **Files (13):**
  - `lib/wp/family-b.ts` (new) · the three sources' readers into the stored shape, each event to its round, what a run asks for and keeps.
  - `lib/wp/family-b.test.ts` (new) · 28 tests on the five saved answers and inline samples.
  - `scripts/wp-publish.mts` · the marked block "Family B (O35)" in place of IndyCar's, NASCAR's and Formula E's old readers, read through one namespace beside family C's block.
  - `tests/fixtures/indycar-season-2026.json`, `indycar-session-6748.json`, `indycar-session-6920.json`, `nascar-weekend-5633.json`, `formula-e-r12-race-2026.html` (new) · the saved answers of 12 Nov, trimmed.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.309, after #1197's 1.0.308 (#1199 took 1.0.307; #1200 also waits; numbers taken at merge).
- **Sources:** indycar.com's results service, the one its results pages read (no robots.txt; /api/results/SeasonDropDown?id=b856a4f1-e85c-4fac-8c36-fd58d962227a, …/EventsSessionDetails?id=<session>, …/YearPointSummary?year=2026&id=… for the check); cf.nascar.com/cacher/2026/1/race_list_basic.json and each race's weekend-feed.json, the feed nascar.com's pages read (nascar.com's robots.txt disallows only /wp-admin/ and feeds), …/racinginsights-points-feed.json for the check (the table nascar.com's standings page reads); https://www.fiaformulae.com/en/results-and-standings?season=12&round=<n-city>&session=<race|qualifying|free-practice-n> (robots.txt disallows only /api/), and ?tab=drivers&season=12 for the check; Josh Berry's penalty: https://www.nascar.com/news-media/2026/11/03/2026-cup-series-martinsville-penalties-carson-hocevar-josh-berry-rfk-racing/.
- **Verification:** tsc 0; lint 0 errors (the 2 known warnings); vitest 284 of 284 files and 3,068 of 3,068 tests passed with `next` ef1b00fb (#1199) merged in, family-b.test.ts's 28 among them. The fill, again on 14 Nov after the last edit to this PR's code: three fetching dry runs of the publisher, with #1197's timetables beside the code in a local commit (523dd8da, never pushed), into a fresh copy of paddock-data 41519f91: 42 feeds OK and 214 pages in each; family B's no request unanswered and no round kept as stored; IndyCar 6 events a run (all 18 in three), NASCAR all 36 weekends in the first (round 36, in its week, again in the next two), Formula E 6, 6 and 5. Stored: IndyCar 18 rounds (18 races, 67 other sessions), NASCAR 36 (38 races with the two Duels, 56 other sessions), Formula E 17 (17 races, 42 other sessions), every round in this shape. Against 12 Nov's fill, before the review's fold: 25 IndyCar times now hold the gap past a minute and 15 NASCAR times the laps down, and no other cell differs (no point, no name). Against each series' official table (12 Nov; no point has changed since): IndyCar's 33 drivers' totals equal indycar.com's YearPointSummary; Formula E's 20 equal its drivers' standings page (Pepe Martí's 66 under the name its result pages write, "Josep Maria Martí"); NASCAR's 24 drivers outside the Chase equal its points feed but Josh Berry (676 by his races, 651 official: NASCAR docked him 25 points after Martinsville, nascar.com, 3 Nov; a race keeps the points it paid), the Chase's drivers reset to 2,000 and more as its format does. Every round's winner equals the one stored before (NASCAR's without Wikipedia's "(i)" and "(CC)"). The publisher's dry runs on this branch, ef1b00fb merged in, from paddock-data 41519f91 and from a local commit with family B's three refilled files alone (6ccd09e2, never pushed): 214 pages both, 3,631,068 → 3,732,151 bytes; changed: /series/indycar/, /series/nascar-cup/, /series/formula-e/ and their results pages (pages the site does not have), and /status/ by its date; Formula 1's 144 pages (2,162,193 bytes) byte-identical. The stored files on paddock-data: IndyCar's results 87 → 605 KB, NASCAR's 253 → 848 KB, Formula E's 54 → 227 KB (the Worker does not read them). Again on 14 Nov, with `next` edcecd61 (#1197, 1.0.308) merged in: tsc 0; lint 0 errors (the 2 known warnings); vitest 283 of 284 files and 3,066 of 3,068 tests passed, the other two the old designer's (`components/designer/PageDesigner.test.tsx`, P2.2 and P2.24 A: "Test timed out in 5000ms", 5,699 and 5,790 ms alone), which fail the same way on 8580aeeb, whose code passed the whole suite at 12:49, and pass in 7,366 and 5,788 ms under a 20-second limit run as a diagnostic only; the designer imports nothing of this PR. The tree the fill ran on (523dd8da) differs from this branch's only by the records, #1197's test line and #1199's code. The dry run from 6ccd09e2 against the same render before the merge: 214 pages, 3,732,151 → 3,732,084 bytes, /calendar/'s May, August and September changed by #1197's two round names alone; Formula 1's 144 pages (2,162,193 bytes) byte-identical.
- **Reviewed:** one fresh-context Sonnet reader on the operator's "Under 60%: review", 12–14 Nov, about 499,000 tokens over two runs (the first cut off by a network error, resumed on the operator's "Try again"): 14 findings, 3 medium, 11 low (scratchpad pr3-review.md). Folded (3d26f015 and these records): IndyCar's gaps past a minute were stored blank (indycar.com writes "01:01.9774"; 25 lead-lap cars in 7 races); NASCAR's cars the feed gives no laps down read with no gap (15 rows, Austin Hill and once John H. Nemechek); Formula E's rows with a written place ("DSQ") were dropped; a Formula E round is now taken only where its page's place is in the round's name; a round fetched again that lacks a session or table of the stored one stays as stored (`lacking`), and a Duel answered without a classification once the 500 is classified is no whole fetch; the deadline holds for each series' first request and the Duels; the records' 75 of 458 rows is 28 (by driver; every position agrees), round 14 alone read "Finished", the readers' line, the Daytona 500's three requests. Left for the pages' PR, nothing lost (every kept round is spelled again each run): four IndyCar teams as indycar.com writes them ("ECR", "A.J. Foyt Enterprises", "Meyer Shank w/ Curb-Agajanian", "Andretti Global w/ Curb-Agajanian"; the stored standings write the first two too), so colours and team wins need an alias; two drivers the sources write otherwise ("John H. Nemechek", "Josep Maria Martí"); the Duels' points in round 1's points table (`weekendPoints` reads the race alone). A follow-up of its own: lib/wp/health.ts's shrink guard tells a new season by its year, which would hold back a Formula E season that opens in the year the last one closed (season 13 opens on 16 January 2027, https://www.fiaformulae.com/en/news/1074658). Not built: a tie between two events of one name (none in 2026); a test of the publisher's block itself (wp-publish.mts runs on import).
- **After the merge:** the desk's publish runs from `next` that fetch (never `--from-ref`), with an `--only` (the workflow's default /calendar/): three fill the season. Each run's log reads `results indycar OK 6 of 6 due rounds fetched` (18 events over three runs), `results nascar-cup OK 36 of 36` in the first and `1 of 1` after it while round 36 is in its week (to 15 November), `results formula-e OK 6 of 6` (6, 6, 5), and no "unanswered" or "kept as stored" line; after the third, `0 of 0` for IndyCar and Formula E. A run that reads `SILENT` kept the stored results: run again.
- **Test after the publish** (on a laptop):
  1. Sign in first: the site is in Coming Soon. Open https://paddock-tracker.com/wp-admin/, choose "Log in with WordPress.com" and sign in with the Paddock account.
  2. Open https://paddock-tracker.com/status/. In the table (Series, Feed, Status, Data from, Note), the rows "IndyCar · Results", "NASCAR Cup · Results" and "Formula E · Results" read "OK" with the publish run's date under "Data from". Wrong: "STALE" with a note.
  3. Nothing else changes: https://paddock-tracker.com/series/indycar/, https://paddock-tracker.com/series/nascar-cup/ and https://paddock-tracker.com/series/formula-e/ still answer "Page not found", and https://paddock-tracker.com/series/indycar/results/ and https://paddock-tracker.com/series/indycar/standings/ still open Formula 1's, as before, until the pages' PR.

## #1197 · 1.0.308 · O35 (family B's timetables: IndyCar's and NASCAR's, as each series published them) · opened 2026-11-12 into `next` on the operator's "Push and open PR", Task 2.d's step 2, its first PR, on the plan approved in plan mode on 12 Nov with the three source answers; reviewed on "Under 60%: review" (12 Nov), its findings folded with `next` merged in (#1195, 1.0.304, then #1194, 1.0.305, and #1196, 1.0.306; again on 14 Nov at ef1b00fb, #1199, 1.0.307, so this takes 1.0.308); the operator's word on the names beyond the plan (12 Nov: the Duels as two rows, round 6 "Sonsio Grand Prix", Milwaukee's 2026 names); the merge on the word
**IndyCar's and NASCAR's timetables.** IndyCar's rounds 13 to 15 and 18 said "Times not published yet." on the Calendar, Milwaukee showed only its races under the 2025 sponsor's name, and NASCAR showed only its races. Each now has its weekend as the series published it: IndyCar's from indycar.com's event pages (each confirmed by the event's official weekend schedule), NASCAR's practice and qualifying from its own race feed's schedule, checked race by race against nascar.com's weekend schedule pages, which also correct three races' starts. The finale and round 6 take their official names, and the Daytona Duels their 2026 name, both Duels listed. Content only.
- **Readers see:** nothing yet; the site is in Coming Soon. After the desk's publish of /calendar/: IndyCar's weekends from Portland to Laguna Seca in full, Milwaukee's practice and qualifying, NASCAR's practice and qualifying from February to November 2026 (the rain-cancelled ones at their published times), the Daytona 500, Pocono and New Hampshire races at NASCAR's own start times, round 18 as the Mission Foods Grand Prix of Monterey, round 6 as the Sonsio Grand Prix, the two Duels under their 2026 name.
- **Editors get:** nothing.
- **Files (9):**
  - `content/series/indycar/sessions.json` · rounds 13–15 and 18's weekends, Milwaukee's Practice and Qualifying, Milwaukee's races under their 2026 names.
  - `content/series/indycar/rounds.json` · round 18 "Mission Foods Grand Prix of Monterey" with its venue; round 6 "Sonsio Grand Prix".
  - `content/series/nascar-cup/sessions.json` · 69 practice and qualifying rows over the 36 races, six of them at nascar.com's later times; the Daytona 500's, Pocono's and New Hampshire's starts as nascar.com's schedule gives them; the two Duels, renamed.
  - `lib/rounds-calendar.test.ts` · the finale's assertion follows its name and venue.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.308, after #1195's 1.0.304, #1194's 1.0.305, #1196's 1.0.306 and #1199's 1.0.307, all merged (#1200 also waits; numbers taken at merge).
- **Sources:** indycar.com/Schedule/2026/Portland, Markham, Washington-DC, Milwaukee-Race1, Milwaukee-Race2, Laguna-Seca, and each one's weekend schedule PDF (/-/media/Files/2026/NICS/13-POR/indycar-weekendschedule-POR26.pdf, 14-MRKM/…-v3-MRKM26.pdf, 15-WASH/…-v2-WASH26.pdf, 16-17-MIL/…-v5-MIL26.pdf, 18-LAG/…-v5-LAG26.pdf); indycar.com/Schedule/2026/Indianapolis (round 6's name); cf.nascar.com/cacher/2026/1/race_list_basic.json and each race's weekend-feed.json; nascar.com's 39 weekend schedule pages of 2026 (listed by /wp-json/wp/v2/weekend_schedule, each read at /weekend-schedule/<slug>/, its Cup rows in Eastern time; Charlotte's in May, updated after its rain, among them); nascar.com's reports: /news-media/2026/05/30/nascar-cup-series-nashville-practice-recap-results/, /news-media/2026/07/18/cup-series-north-wilkesboro-qualifying-canceled-saturday-updates/, /news-media/2026/09/05/2026-cup-series-darlington-chase-qualifying-recap-lineup/, /news-media/2026/09/18/cup-series-2026-bristol-practice-qualifying-recap/.
- **NASCAR, race by race against nascar.com's weekend pages (12 Nov):** of the 105 practice, qualifying and race rows, 87 agreed to the minute; 9 are cancelled ones the pages print as "Canceled" with no time, kept at their published times (qualifying at Atlanta, Talladega in April, the Coca-Cola 600, Nashville and North Wilkesboro; practice and qualifying at Darlington in September and the Charlotte Roval); 9 differed and now take the pages' times (UTC): the Coca-Cola 600's practice 18:30 → 18:45, North Wilkesboro's practice 22:30 → 22:40, New Hampshire's practice 14:35 → 14:30 and qualifying 15:40 → 15:35, Bristol's September qualifying 21:35 → 21:40, Kansas's September qualifying 15:05 → 15:10, and the races the stored rows had late, as #1188 listed them: the Daytona 500 19:30 → 18:30, Pocono 19:00 → 17:00, New Hampshire 19:00 → 18:00 (each race row's length kept). Bristol's and Kansas's September practice and qualifying were called off by nascar.com's reports and the feed's notes, though their weekend pages keep the times.
- **Verification** (with `next` b6ff1c6d merged in): tsc 0; lint 0 errors (the 2 known warnings); vitest 283 files, 3,033 tests (on 3df49070, with #1194 merged in; after #1196, records only, merged at b6ff1c6d, the old designer's PageDesigner.test.tsx timed out in 8 tests at the 5-second default on a loaded machine, 5.8 to 8.7 s each alone, the code identical to 3df49070's outside the records, the other 282 files passing), #1193's guard over every series' blocks among them. Every series' calendar rebuilt with the branch in UTC: only IndyCar's (68 → 86 entries) and NASCAR's (40 → 110) change; the other 13 equal the stored files (paddock-data 77402397); after the fold, NASCAR's nine corrected rows alone differ from the reviewed head's. Dry runs (local commits, no branch, never pushed): before ab2353c2 and after 06dbd536 (a2b12663, the reviewed head's, with NASCAR's rebuilt calendar): 214 pages both, 3,631,050 → 3,689,307 bytes; /calendar/ and its months February to November 2026 change, /status/ by its date; Formula 1's 144 pages byte-identical; the same renders with #1194's code byte-identical to those without it. The fold against the reviewed head: February, May, June, July, August and September 2026 change (their sizes the same: only times move). The cards read from the dry run: rounds 13–15 five sessions each where they had none, Milwaukee's round 16 three, the finale five, the Daytona 500's week seven with both Duels, Homestead three. Content bundle about 16 KB larger (the three files, 25,508 → 41,437 bytes); `wrangler deploy --dry-run` not run, as #1194's review accepted for Task 2's data PRs (the publisher's dry run is their gate). Again on 14 Nov with `next` ef1b00fb (#1199) merged in and the records renumbered 1.0.308: tsc 0; lint 0 errors (the 2 known warnings); vitest 283 of 283 files and 3,040 of 3,040 tests passed.
- **Reviewed:** one fresh-context Sonnet reader, 598,625 tokens, 203 tool calls, about 42 minutes: mergeable after fixes, 0 blockers, 4 should-fix, 10 nits; every start re-read on indycar.com, its PDFs and the feed. Folded: the six NASCAR rows and the race-by-race list (both verified again on nascar.com's pages, as above); the claim that an end is never shown (an end also decides Live, Final and what is still to come, none of which can fire for these past rounds; the pages' PR reads an end that repeats its start as unknown); the one-venue-one-track guard, which cannot see a row without length, its two same-slot pairs a cancelled qualifying beside the practice that ran (Nashville; the Coca-Cola 600); the conflict with `next`, merged and union-resolved; the counts reworded to what the feed reproduces (30 practice records, the All-Star Race's among them: 20 an hour late, 8 agreeing, 2 otherwise; 32 of 41 qualifying records dated the race's day); the notes that were not silent (Nashville's and North Wilkesboro's); the version order; Milwaukee's Race 1, dated by its Saturday start, its Sunday resumption (lap 91, 22:00 UTC) not a row; the three race starts (fixed); the rename hits, dispositioned below; the beyond-plan names, put to the operator and kept. Noted for the pages' PR: round 17's own qualifying ("Qualifying - Race 2" in IndyCar's results) shares round 16's one Calendar row.
- **Rename hits (round 6, round 18):** `lib/results/indycar.ts:63,75` (the old app's results pool, keyed by date: its names are its own display), `lib/site.test.ts:17`, `lib/weekend.test.ts:90,91,108`, `lib/wp/render.test.ts:717,739,749,753` (fixtures with their own rounds), `data/season-archive/2026/indycar.json` (the frozen 2026 archive, the B2 follow-up's re-capture): unaffected.
- **After the merge:** the desk's publish of /calendar/, a run that fetches (never `--from-ref`): its log reads `calendar indycar OK` and `calendar nascar-cup OK`, never STALE (a STALE run keeps the stored calendars); the two calendar files on paddock-data then hold the new rows.
- **Test after the publish** (on a laptop; times as the page shows them in Athens, UTC beside):
  1. Sign in first: the site is in Coming Soon. Open https://paddock-tracker.com/wp-admin/, choose "Log in with WordPress.com" and sign in with the Paddock account.
  2. Open https://paddock-tracker.com/calendar/2026-08/ and click "Agenda" in the row of views (Month, Week, Agenda) above the calendar.
  3. Find the card "IndyCar · Round 13", OnlyBulls Grand Prix of Portland: its footer reads "5 sessions"; Practice 1 on Sat 8 Aug at 00:30 (Fri 21:30 UTC), Practice 2 Sat 20:00 (17:00 UTC), Qualifying Sun 02:00 (Sat 23:00 UTC), Warm-up Sun 20:00 (17:00 UTC), the race Sun 23:00 (20:00 UTC). Wrong: "Times not published yet." or one session.
  4. Below it, "IndyCar · Round 14", Ontario Honda Dealers Indy at Markham, and "IndyCar · Round 15", Freedom 250 Grand Prix of Washington, D.C.: "5 sessions" each, the races Sun 16 Aug at 19:00 (16:00 UTC) and Sun 23 Aug at 20:00 (17:00 UTC).
  5. "IndyCar · Round 16", Snap-on Makers and Fixers 250: "3 sessions": Practice Sat 29 Aug at 01:00 (Fri 22:00 UTC), Qualifying Sat 18:00 (15:00 UTC), the race Sat 21:30 (18:30 UTC). "IndyCar · Round 17", Snap-on Milwaukee Mile 250: "1 session", Sun 30 Aug at 20:00 (17:00 UTC). Wrong: "Hy-Vee Milwaukee Mile".
  6. "NASCAR Cup · Round 25", Dollar Tree 301: Practice Sat 22 Aug at 17:30 (14:30 UTC), Qualifying 18:35 (15:35 UTC), the race Sun 23 Aug at 21:00 (18:00 UTC; it read 22:00 before).
  7. Open https://paddock-tracker.com/calendar/2026-09/, click "Agenda": "IndyCar · Round 18", Mission Foods Grand Prix of Monterey (not "WeatherTech Raceway Laguna Seca"): "5 sessions", the race Sun 6 Sep at 21:30 (18:30 UTC).
  8. Open https://paddock-tracker.com/calendar/2026-02/, click "Agenda": "NASCAR Cup · Round 1", 68th Daytona 500: "7 sessions", among them "America 250 Florida Duel 1 at Daytona" on Fri 13 Feb at 02:00 (00:00 UTC) and "Duel 2" at 03:45 (01:45 UTC), and the 500 on Sun 15 Feb at 20:30 (18:30 UTC; it read 21:30 before).
  9. Open https://paddock-tracker.com/calendar/2026-06/, click "Agenda": "NASCAR Cup · Round 16", The Great American Getaway 400: the race Sun 14 Jun at 20:00 (17:00 UTC; it read 22:00 before).

## #1199 · 1.0.307 · O34 (the shared fix before family C's pages: a car's win read from a Crew column, and a family's own Overview standings) · opened 2026-11-12 into `next` on the operator's "Push and open PR", Task 2.c's PR 2a, on PR 2's plan approved in plan mode on 12 Nov with three answers ("Draw first, build in PR 3", "A small PR first", "Curate from official sites"); announced at the desk before the build; reviewed on "Yes, under 60%" (12 Nov), the review folded on "Try again" (14 Nov, after a network error cut the reviewer's last message); merged on the operator's "Merge #1199" (14 Nov) at 1.0.307, the next free number (`next` at 1.0.306)
**A car's win.** `raceWins` found a winner only in a Driver or Rider column. Family C's races classify cars (C2's Crew column), so its rounds would have read as not run once its pages are turned on. It now reads Crew too and keeps the car, named "#8" beside its team on the Last race card and a Results row and "#8 TOYOTA RACING" on a tile; a Results row counts every class's cars; a family can draw its own Overview standings block.
- **Readers see:** nothing. No series with a Crew table has its pages turned on; `next` and this branch render the same 214 pages, with the stored data and with family C's refilled data.
- **Editors get:** nothing.
- **Files (11):**
  - `lib/wp/series.ts` · `raceWins` reads a Crew column and keeps `RoundWin.car` (from "No."); `winnerName` ("#8", beside the team on the Last race card and a Results row) and `winnerLine` ("#8 TOYOTA RACING", on the Overview's tile); a Results row's "All N" counts every class's table; `seriesOverview` takes `FamilyKit.overviewStandings`, and `seriesFamily` passes it.
  - `lib/wp/weekend.ts` · `seasonPage`'s tile names a car's win with its team (`winnerLine`).
  - `lib/wp/render.ts` · `FamilyKit.overviewStandings`, optional, its markup escaped by the kit.
  - `scripts/wp-publish.mts` · the registry's comment names the new hook (a comment only).
  - `lib/wp/series.test.ts` · 6 new tests: a Crew race's winner, team and car (a driver's race keeps none, whatever its other columns); the round counted and the car named on the Overview and a Results row, with every class's cars in "All N"; a crew left unread; a feed's markup kept as text; the family's Overview block or none, Formula 1's by default.
  - `lib/wp/weekend.test.ts` · 1 new test: the season page's tile for a car's win, and for a car without its team.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.307, taken at merge.
- **Verified,** after the review's fold (b9c36029; the records commit after it touches only `CHANGELOG.md` and `docs/pull-requests.md`):
  - `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known `_encoding` warnings;
  - `npm test` 3,039 of 3,040: the one failure is components/designer/PageDesigner.test.tsx P2.2, "Test timed out in 5000ms.", as on `next` (b6ff1c6d) without this change; it passes alone (57 tests). Not changed;
  - the dry run `--from-ref` paddock-data 41519f91 with `next`'s code (b6ff1c6d) and this branch's: 214 pages, 3,631,068 bytes both, `diff -r` empty, Formula 1's 144 pages (2,162,193 bytes) identical; with family C's refilled files swapped in (a commit object, 4307f9d7, no ref): 214 pages, 3,687,902 bytes both, `diff -r` empty;
  - on the records commit, the five test files that read the logs: 67 tests passed.
- **Reviewed** on the operator's "Yes, under 60%" (12 Nov): one fresh-context Sonnet reader, about 190,000 tokens and 90 tool calls by its own estimate. A network error cut its last message; its written report was whole. Mergeable after fixes: 0 blockers, 3 should-fix, 8 nits.
- **Folded:** F1 (the Overview's tile named a car's win without its team, where the plan has the car and the team); F3 ("All N" counted the top class alone: 17 at Fuji, where 35 cars raced); F6 (GT World keeps one table, not a table a class); F7 (the test's Fuji rows as the fetch stores them); F8 in part (the season tile's trailing space); F9 (three tests); F10 (the comments); F11 (the version note, this line).
- **Accepted, with reasons:** F8's other half (a Crew row without its car would name the crew's last word on a tile: #1194's parsers always write the car, none of the local fill's 7,695 rows without one).
- **Found, for family C's pages (the next PR):** F2 (the aside's default championship box now draws for a family C weekend, unspelled and without its class: family C's kit passes its own `champ`); F4 (a GT World Sprint Cup round with Race 1 alone stored reads as run until Race 2 is stored; for 2027); F5 (a kit without `overviewStandings` gets Formula 1's block: family C's sets it to ''); WEC's team colours (drivers.json "Toyota Gazoo Racing #8 (Hypercar)" against the results' "TOYOTA RACING": neutral grey until joined).
- **After the merge:** nothing to publish. Family C's pages (PR 2) build on it.

## #1196 · 1.0.306 · records (sessions 71 and 72, the desk) · opened 2026-11-12 into `next` on the operator's "do it" for the records PR; `next` merged in first (0e3a12d1) and again after #1195 (f09001b3), the records files union-resolved; 1.0.306 provisional, after #1195 (1.0.304) and #1194 (1.0.305); the merge on the word
**The desk's records.** The ledger, the handoff and IDEAS as sessions 71 and 72 kept them on the local branch desk/records since 25 October. No code, content or page changes.
- **Readers see:** nothing.
- **Editors get:** nothing.
- **Files (9):**
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · session 71's evidence (O17, O28, O29, O31, O20 done; the tests of 28 Oct; O10's 429 outage) and session 72's (O18 split into O32 to O37 with its dated changes line; O32 done; O33 to O35 started; O10's Formula 1 publish after rounds 19 and 20).
  - `docs/HANDOFF.md` · session 71's sections and session 72's (12 Nov), with its landmines.
  - `IDEAS.md` · eight findings of 25 Oct to 12 Nov.
  - `docs/pull-requests.md` · #1186's entry completed; this entry.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · 1.0.306.
- **Review:** none; records only, no code or content.

## #1194 · 1.0.305 · O34 (family C's data: every WEC, IMSA and GT World session and each race's own crews) · opened 2026-11-12 into `next` on the operator's "Push and open PR", Task 2.c's first PR, planned in plan mode and approved on 28 Oct with two answers ("Every session", "Teams' own spelling"), built 28–29 Oct as 1.0.303; `next` merged in after #1191, #1193 and #1195, whose 1.0.302, 1.0.303 and 1.0.304 came first, so this takes 1.0.305; reviewed on "Yes, under 60%" (12 Nov) and the review folded; the merge on the word
**Family C's data.** FIA WEC, IMSA and GT World store every session of a round, not just the race, and each car's crew from its own race, every name spelled as the series' drivers.json spells it and every team as it writes itself; WEC's two called-off rounds, Barcelona's and Monza's race ids, and IMSA's rounds 6–11 with every session's file. No page code: family C's pages come with the second PR, on Task 2.b's groundwork.
- **Readers see:** nothing. With the stored data, `next` and this branch render the same 214 pages. Once runs from `next` have refilled the data, 7 of them change, none that a publish run sends by default (`--only /calendar/,/series/f1/`, which brings `/series/`): `/status/` and the plain `/series/wec/`, `/series/imsa/`, `/series/gt-world/` and their results pages. The old Next.js app, which no reader reaches (paddock-tracker.com answers from WordPress.com) and whose main has not moved since 13 Oct, reads the same content files: deployed, it would draw WEC's two called-off rounds, and its fetchers would gain IMSA's rounds 6–11 and WEC's 7–8.
- **Editors get:** two files to edit by hand, `content/series/wec/team-names.json` and `content/series/imsa/team-names.json` (a feed's team name → the team's own spelling); a line in a series' drivers.json or team-names.json now also respells that series' stored rounds on the next run.
- **Files (19):**
  - `lib/wp/endurance.ts` · new, family C's module: `alkamelSession` (any IMSA session, a table a class, each driver apart, a car not classified shown by its status); `wecSession`, `wecTable` (fiawec.com's sessions and each class's table, anchored on the car's "#8" cell); `wecCarCrew`, `wecDriverName`, `WecCrews`, `wecCrewNames`, `withWecCrews`, `wecCarsDue`, `wecDriversDue` (a race's crew from its car page, whole or empty, read once more after the race when first read during the weekend; a name's reading order from the driver's page); `gtSessionOptions`, `gtTable` (GT World's sessions in running order, the cars listed NC or DSQ kept, a race's best lap as "Best lap"); `nameKey`, `nameSpeller`, `teamSpeller`, `tidyCaps`, `crewCell`, `respell` (every word must match; a team's line found whatever the case and accents; every kept round spelled again each run); `roundsDue`, `inShape`, `fetchedRound`, `mergeRounds`, `mergeInOrder` (a stored round counting only within its round's dates; no round kept from a fetch that was not whole; merged session by session and table by table in running order, the season's rounds only).
  - `lib/wp/endurance.test.ts` · new, 34 tests from saved pages.
  - `scripts/wp-publish.mts` · family C's fetch step (`familyC`, `imsaRounds`, `gtWorldRounds`, `wecRounds`, `wecRound`, `wecPost`, `politeText`, `spellerOf`, `teamSpelling`, one block) in place of the three old fetcher calls; requests 0.3–1 s apart by host; one four-minute deadline that also stops at the run's fourteenth minute; what went unanswered named in the log; `wec/crews.json` on paddock-data.
  - `lib/rounds-calendar.test.ts` · WEC's two called-off rounds guarded.
  - `content/series/wec/rounds.json` · `cancelledRounds`: the Qatar 1812 km (round 7 when called off, 22–24 Oct; first 26–28 March) and the Bapco Energies 8 Hours of Bahrain (round 8, 5–7 Nov), called off on 28 July.
  - `content/series/wec/fiawec-races.json` · rounds 7 and 8: 5065 (Barcelona) and 5066 (Monza), for Qatar's and Bahrain's.
  - `content/series/imsa/alkamel-rounds.json` · rounds 6–11's race files and every round's practice and qualifying files, 37 in all.
  - `content/series/wec/team-names.json` · new: 40 teams, fiawec.com's capitals → the name fiawec.com's own articles print ("TOYOTA RACING" and "VISTA AF Corse" in their capitals).
  - `content/series/imsa/team-names.json` · new: 6 lines, Al Kamel's spellings → the name imsa.com prints.
  - `tests/fixtures/wec-car-fuji-2026.html`, `wec-driver-2026.html`, `wec-qualifying-barcelona-2026.html`, `gtw-qualifying-portimao-2026.html`, `imsa-qualifying-petit-2026.json` · new: five pages cut to what the parsers read.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.305, above #1195's 1.0.304, #1193's 1.0.303 and #1191's 1.0.302 (merged into this branch from `next`, every entry kept; numbers taken at merge).
- **Answered** (plan mode, 28 Oct): "Every session" (WEC and GT World keep practice and qualifying, as IMSA does under All 3); "Teams' own spelling" (a kept list). 12 Nov: "Keep TOYOTA RACING" (fiawec.com's spelling, over the drawing's "Toyota Racing").
- **Sources:**
  - fiawec.com: the results component (https://www.fiawec.com/en/page/resultats-1, its race list for 5065 and 5066), each car's page for a race (https://www.fiawec.com/en/car/2026/<car>?race=<id>), each driver's page (https://www.fiawec.com/en/driver/2026/<id>); C5 from https://www.fiawec.com/en/news/fia-wec-and-fia-confirm-venues-for-final-two-rounds-of-2026/13698 (28 July), …/qatar-1812km-postponed-season-to-start-at-imola/11933 (3 March), …/dates-confirmed-for-rescheduled-qatar-1812km-and-fia-wec-prologue/13118 (13 March), …/2026-fia-wec-calendar-builds-on-stability-of-recent-seasons/8356 (the calendar's first dates); Barcelona's winners …/toyota-masters-mixed-conditions-to-clinch-the-crown-in-spain/13889 and …/porsche-end-lmgt3-win-drought-with-conclusive-barcelona-victory/13890; Monza's …/cadillac-victorious-at-monza-as-8-toyota-clinches-drivers-crown/13934 and …/edgar-becomes-lmgt3-champion-as-porsche-does-the-double/13933; Barcelona's provisional entry list (v1, 5 Oct).
  - IMSA: Al Kamel's archive https://imsa.results.alkamelcloud.com/Results/26_2026/ (events 02, 06, 07, 09, 11, 14, 15, 16, 18, 20, 21, WeatherTech folders); the race reports on imsa.com of 28 June, 12 July, 2 Aug, 23 Aug, 20 Sep and 3–4 Oct.
  - GT World: https://www.gt-world-challenge-europe.com/results/2026/<event>?filter_race_id=<id>.
  - The team spellings: 141 of fiawec.com's 2026 articles (address ids 13190 to 13943 naming entries, sessions, poles and wins), 38 of the 40 names as printed there, "TOYOTA RACING" (26 times, to 2) as in …/toyota-reveals-new-name-and-fresh-look-for-2026-title-tilt/8607 (7 Jan) and "VISTA AF Corse" (38 times); AO by TF and Racing Spirit of Léman from https://www.europeanlemansseries.com/en/news/2026-24-hours-of-le-mans-driver-lineups-confirmed/13253; IMSA's six from imsa.com's news, team and results pages (it prints AF Corse's American entry both "AF Corse USA" and "Af Corse USA").
  - The hosts, all three already read by the repository's fetchers: fiawec.com's robots.txt (allows all) and sitemap.xml (pages and articles) read before its car and driver pages were used; Al Kamel's robots.txt is empty; GT World's bars only its press and team logins.
- **Verified,** after the fold and the third merge of `next` (995bf751, with f09001b3: #1195):
  - `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known `_encoding` warnings; `npm test` 283 files, 3,033 tests (the second run: the first timed one old-app test out at 5 s under load, `lib/design/component-render.test.tsx`, which passes alone);
  - the dry run `--from-ref` paddock-data 41519f91 with `next`'s code (f09001b3) and this branch's: 214 pages, 3,631,068 bytes both, `diff -r` empty, Formula 1's 144 pages (2,162,193 bytes) identical; both `feeds 42 OK, 0 STALE`;
  - the folded code fetched into a copy of paddock-data 77402397: 42 feeds OK, 0 STALE; IMSA's 11 due rounds, GT World's 4 and WEC's 3 fetched whole, nothing unanswered; 113 fiawec.com pages for the crews; GT World's races with "Best lap", Sebring's #79 "Not Started", no WEC row without its crew;
  - the refilled family C files alone swapped into paddock-data 41519f91 (a commit object, no ref): 7 of 214 pages change, those above;
  - before the fold, on the same parsers: 29 Oct, three fetching runs into paddock-data 3a1aac6f (42 feeds OK each; IMSA's 11 rounds, GT World's 10, WEC's 7; 363 fiawec.com pages for the crews; no row without its crew); 12 Nov, two into 91812318 (42 feeds OK; Monza fetched with its six sessions; the second, after the team fix, re-spelled the kept rounds 6 and 7 to TOYOTA RACING and VISTA AF Corse);
  - against the sites: Barcelona's and Monza's class winners (fiawec.com's reports), Fuji's #33, #36 and #78 (their car pages), IMSA rounds 6–11's 22 class winners (imsa.com's race reports), Zandvoort's two races and Portimão's main race (gt-world-challenge-europe.com), the 40 WEC team spellings (fiawec.com's articles; two from the ELMS) and IMSA's six (imsa.com).
- **Reviewed** on the operator's "Yes, under 60%" (12 Nov): one fresh-context Sonnet reader, 492,264 tokens, 125 tool calls, about 35 minutes; mergeable after fixes, 1 blocker, 3 should-fix, 8 nits. It re-read the C5 articles, both race ids, the crews, all 11 Al Kamel folders, 13 file addresses and a sample of the team spellings: all agreed.
- **Folded:** F1, the blocker (a round cut by the deadline or missing an unanswered request was stored as whole and never asked again: now no round is kept from a fetch that was not whole); F2 (a session was replaced whole, losing a stored class table on one unanswered request and putting a stored-only session after the fetched ones: now merged table by table in running order); F3 (GT World's race "Time" is each car's best lap: "Best lap"); F4 (stored rounds keyed by number alone, so 2026's round would stand for 2027's: now within its round's dates, the season's rounds only); F5 (an IMSA car not classified now shows its status, "Not Started", not the gap; the test changed on purpose); F7 (the old app, above); F11 (a WEC crew read during the weekend is read once more after the race); F12 (IMSA's spellings checked on imsa.com: the first check was against Paddock's IMSA standings, which `lib/standings/imsa.ts:74` reads from Wikipedia). Tested: 6 tests added, 5 changed on purpose (the Sebring status, the Brands Hatch best lap, the crews re-read, the merge's markers by class, the stored rounds dated) and 2 given `gtTable`'s new race flag.
- **Accepted, with reasons:** F6 (a called-off round's `previousStartDate` and `previousEndDate` stay off the shared `CancelledRoundEntry`: Task 2.b's `seasonPage` `offLine` has family C's own block read them); F8 (Task 2's gates name the publisher's dry run, quoted; the Worker is not deployed; the content bundle grows from 1.81 MB to 1.83 MB); F9 (next season's IMSA file addresses and WEC race ids stay a hand task until the runbook file the operator has yet to choose holds its by-hand path (rule 12), or the fetch discovers them from Al Kamel's listings and fiawec.com's race list, which goes to the desk for IDEAS; 2026 is complete); F10 (Spa's 6 h and 12 h classifications score points but are not sessions, and the old fetcher never stored them: a question for the second PR's plan).
- **Found, with the defaults taken:** the drawing approved on 28 Oct showed "Toyota Racing", where fiawec.com prints "TOYOTA RACING" (a correction, put to the operator in the PR, who answered "Keep TOYOTA RACING" on 12 Nov); the first spellings came from Wikipedia's 2026 entry lists (WEC) and Wikipedia's standings (IMSA), all since checked on the series' own sites; the Endurance Weekend Drafts' Fuji table drew #33 with Jonny Edgar alone (the old crews came from the standings); GT World Barcelona's Qualifying 2 has no classification on its own site and Fuji's qualifying and Hyperpole are CANCELLED on fiawec.com, so nothing is stored for either; names drivers.json writes otherwise keep the race's spelling (listed in the PR); the old GT World fetcher dropped the cars listed NC and DSQ, kept now.
- **After the merge:** the publish workflow is switched off on GitHub (`disabled_manually` when checked on 12 Nov, after three dispatches that day) and the default branch is `next`: family C's data refills only through publish runs from `next` that fetch, several of them (the desk's). The dispatches of 12 Nov ran the old fetcher: the first two recorded WEC's results STALE, "fewer races than stored" (paddock-data 77402397), and the third's data (41519f91, 13:42Z) reads them OK but still holds WEC's rounds 1 to 6 and IMSA's 1 to 5: this step replaces that fetcher.

## #1195 · 1.0.304 · O33 (Task 2.b: the groundwork every family's pages build on) · opened 2026-11-12 into `next` on the operator's "Push and open PR", built in a parallel session on the plan approved in plan mode on 28 Oct (the new fixture's word with it), resumed on "Resume here" after the session froze on 29 Oct; `next` merged in at d1a14854 (#1191) and at 0e3a12d1 (#1193); reviewed on "Under 60%: review it" (12 Nov), its findings folded; squash-merged on the operator's "Yes, merge it" (12 Nov)
**The groundwork.** O18 brings the other fourteen series onto the series pages a family at a time, three sessions at once; this PR lays the parts they share, so each family builds on one set of parts instead of rewriting Formula 1's code its own way. Designed against all five family drafts. No reader change.
- **Readers see:** nothing; every page of the dry run is byte-identical with next's.
- **Editors get:** a series' pages are switched on in its own `meta.json` (`site: { family, pages }`); a wrong value stops the publish run before anything is written.
- **Files (16):**
  - `content/series/f1/meta.json` · Formula 1's setting: family F1, its four pages built.
  - `lib/wp/render.ts` · `FAMILIES`, `SITE_PAGES`, `SeriesSite`, `siteOf` (family `F1` for Formula 1 alone), `built`, `FamilyKit`, `SeriesData.sites`; `WEEKEND_PAGES` out, the Calendar's weekend card asks `built`; the 429's `retryAfterMs`, `retryWait` (a second at least), `headerLine`, `sendWithRetry`.
  - `lib/wp/render.test.ts` · 9 new tests: every meta.json's setting, `built`, the retry.
  - `lib/wp/series.ts` · `ROUND2_SERIES` and `BUILT` out, every link and page asks `built`, a finished round's tile included; `seriesFamily(d, kit)` and `seriesResults(d, fold)`.
  - `lib/wp/series.test.ts` · 3 new tests: a series with some pages left out (its tabs, tiles and list card), the Results fold; the Formula 1 fixtures carry Formula 1's setting, their expectations unchanged; Formula 1's meta.json read.
  - `lib/wp/weekend.ts` · the shared parts exported with their options (`weekendBand`, `bar`, `strip`, `sessionBand`, `sessionCard`, `aside` with `place: false` for drafts D and E, `nextRound`, `seasonPage`, `forecastBox`, `section` with its id escaped, and the data and time helpers; `cols` and `championship` read riders); `resultTabs`, a blank name refused.
  - `lib/wp/weekend.test.ts` · 14 new tests: the tabs from the saved document, every part's options; the fixture carries Formula 1's setting.
  - `scripts/wp-publish.mts` · the settings read and checked with the chips, `KITS`, `seriesForecasts` for every series (a series without a calendar this run keeps its file), OpenF1's and Jolpica's data read for the Formula 1 family only, `sendWithRetry` in every REST call, the run stopped once a 429 outlasts its tries (`SlowedDown`, "STOPPED … left for the next run"), the retries in the tally.
  - `tests/fixtures/result-tabs.json` · new: what paddock-data 3a1aac6f stored for Formula 2's Madrid, WorldSBK's Jerez and GT World's Zandvoort, a few rows a table, and their rounds.
  - `wp-theme/paddock/style.css` · 0.1.23: the marked block, `.pd-rt*` (a row's label column as wide as its label), the bar's spans, `.is-off`, `.is-x`, `.is-up` on a span, `.pd-wb-div`, a session card's `.is-off` and `.pd-sc-empty`.
  - `wp-theme/paddock/assets/js/paddock.js` · the marked block: the tabs.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.304, taken at merge after #1193's 1.0.303 (#1194, still open, takes the next number at its own merge).
- **Verified** (after the review's fixes, `next` at 0e3a12d1 merged in): `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known `_encoding` warnings; `npm test` 282 files, 2,998 tests passed. The `--from-ref` dry run on paddock-data 77402397 with next's code (0e3a12d1) and with this branch: 214 pages each, 3,631,117 bytes, `diff -r` empty, Formula 1's 144 pages (2,162,193 bytes) among them. A fetching dry run into a copy of paddock-data (`--openf1-max 0`, before the review): 42 feeds OK, forecasts for f1 (Las Vegas, kept) and motogp (Portimão, one new request). Two probes of the review's publisher fixes with `fetch` stood in for, nothing sent: WordPress answering every write 429 with Retry-After 0 got five tries a second apart, then "STOPPED: WordPress answered 429 past five tries; 14 pages to create or update are left for the next run", one GET and five POSTs in all, the tally "1 failed, 4 retries after a 429, 14 left for the next run"; a fetching dry run whose calendar feeds never answer timed out f1's and motogp's calendars, logged "forecasts 0 circuits for 0 series; 0 files changed", and left both forecast files byte-identical. The tabs in WordPress Playground with this branch's theme on a page rendered from the saved document: every tab by a real click, the keyboard, a greyed tab skipped, 300 to 2,560 px with no sideways scroll, Day and Night, and without the script; after the review's fixes, a still-to-run span dashed, the "Category" label clear of its tabs from 768 to 2,560 px, a greyed tab's border unchanged on hover.
- **Found in the build:** `Date.parse` reads "1.5" and "-5" as days in 2001, so a Retry-After counts as a date only when it starts with its day's name.
- **Test after upload (0.1.23):** nothing new to see until families A, B and C publish; if uploaded before, Formula 1's round 17 page and the Calendar as before, on a laptop and a phone, Day and Night.
- **Review:** one fresh-context Sonnet reader, 443,726 tokens, 149 tool calls: mergeable after fixes, 0 blockers, 2 should-fix, 7 nits, all folded (CHANGELOG 1.0.304 lists each). Should-fix: a finished round's tile linked an unbuilt Results page; no test built a series with some pages left out or used the Results fold. Nits: the run carried on after a 429 outlasted its tries; a series without a calendar this run emptied its forecasts; family `F1` on another slug read Formula 1's stores; the bar's `span.is-up` drew solid; a blank tab name passed; the publisher's header named Formula 1's forecast only; one entry of five small edges (the label column, a greyed tab's hover, `section`'s id, `facts`' type, `main()`'s shadowing). Its draft fit: `aside` printed Circuit, Country and Track time for every family; `place: false` lets drafts D and E leave them out. Noted, outside this diff: the Calendar card's "sprint weekend" words are Formula 1's alone (lib/wp/render.ts); `venueForecast` keeps an old Expires after a 304 (lib/met-norway.ts); one unrelated `lib/design` test failed once in the reviewer's runs and passed twice after.

## #1193 · 1.0.303 · O35 (the Indianapolis 500's first week under its own round on the Calendar) · opened 2026-11-12 into `next` on the operator's "Push and open PR", Task 2.d's first PR (rule 11), built 29 Oct on the plan approved in plan mode; `next` merged in after #1191, whose 1.0.302 came first, and the checks run again before the push; reviewed on "Under 60%: review" (12 Nov), its nits folded; the merge on the word
**The Indianapolis 500's first week on the Calendar.** The May Calendar's IndyCar round 6 card (Sonsio Grand Prix at the Brickyard, 8–9 May) listed the 500's practice and qualifying of 12–17 May: the weekend grouping joins sessions four days apart or less, so the race of 9 May and the 500's first practice of 12 May formed one weekend that only round 6's dates cover. The publisher now keeps every session in the round its sessions.json block names (B3, 25 Oct); only those eight sessions move. lib/group.ts, which the old code shares, is unchanged.
- **Readers see:** nothing yet; the site is in Coming Soon. After the desk's publish run of /calendar/ once this is merged into `next`: on /calendar/2026-05/ the Sonsio Grand Prix's card with its four sessions and the Indianapolis 500's with its eleven, Practice 1 on 12 May to the race on 24 May, in the 22–24 May weekend; the month grid unchanged.
- **Editors get:** nothing.
- **Files (9):**
  - `lib/wp/render.ts` · `calendarEntries(series, now, overrides?)`: a session a sessions.json block places in a round rounds.json holds and has not called off keeps that round, named as rounds.json names it ("Round N" when it has no name).
  - `lib/wp/render.test.ts` · 4 new tests: the 500's first week in round 7; a block naming no round, a missing round or a called-off round leaves the grouping's round and event; a round without a name reads "Round 7"; Formula E's Jeddah double-header stays as the grouping splits it.
  - `lib/rounds-calendar.test.ts` · a guard over every series' sessions.json: a block naming a round names a live round of its series, each session within 14 days of its dates, and no session sits in two blocks.
  - `scripts/wp-publish.mts` · each series' sessions.json handed to `calendarEntries` through `loadSessionsOverrides` (read only).
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.303, after #1191's 1.0.302 (numbers taken at merge).
- **Verification:** tsc 0; lint 0 errors (the 2 known warnings); the full vitest, 282 files, 2,972 tests (after the review's fold). Every series' calendar rebuilt from its live feed in UTC (the runner's zone) with and without the rounds, again after the fold (byte-identical): only IndyCar's eight sessions of 12–17 May change, round 6 to 7; without, all fifteen equal the stored files (paddock-data 91812318, its calendars from 27 Oct's run) but for Formula 3's 36 round numbers, #1191's own renumbering, which moves nothing through the new rule; against 77402397 (12 Nov, 12:25Z), which stores that renumbering, all fifteen equal. The publisher's dry runs on 12 Nov with #1191 merged in, before from `origin/paddock-data` and after from a local commit with IndyCar's calendar rebuilt (b4e35f5a: no branch, never pushed): 214 pages both, 3,527,850 and 3,527,851 bytes; /calendar/2026-05/ changed, and /status/ by the local commit's dates only; Formula 1's 144 pages (2,069,142 bytes) byte-identical; round 6's card 4 sessions, round 7's 11. The same checks on 29 Oct gave the same result. In the theme preview on 29 Oct (the same code, data and theme; the May page 121,545 bytes then and now), with May as its calendar page and the Agenda view by a real click: both cards at 1,440 and 390 px, Day and Night, no sideways scroll at 390.
- **Reviewed:** one fresh-context Sonnet reader, 384,934 tokens, 107 tool calls; mergeable, 0 blockers, 0 should-fix, 6 nits, five folded (a nameless round's empty event, the tests' events and two cases, the guard over every series' blocks, the after-merge check, the stale Formula 3 line in the PR body); the sixth, the find's 25 Oct date, stands (Task 1.b's hand-over and the inventory, both 25 Oct).
- **After the merge:** the desk's publish of /calendar/, a run that fetches (never `--from-ref`): its log reads `calendar indycar OK`, never STALE (`changed` only when it writes the file); `indycar/calendar.json` on paddock-data then holds the eight sessions in round 7.
- **Test after the publish, signed in:** `/calendar/2026-05/` shows IndyCar's Round 6 card (Sonsio Grand Prix at the Brickyard) with 4 sessions and Round 7's (110th Indianapolis 500) with 11, from Practice 1 on Tuesday 12 May to the race on Sunday 24 May.
- **Noted, not done:** the 500's card names its rows by weekday only (Tue to Sun, then Fri and Sun again) and a phone cuts its long session names short, both for the pages batch with B3; lib/ics.ts:40 reads a date-only session in the machine's own zone, so a local rebuild needs TZ=UTC.

## #1191 · 1.0.302 · O32 (Formula 3's rounds on the Calendar, numbered and dated as Formula 3 gives them) · opened 2026-10-28 into `next` on the operator's "Push o32/f3-rounds and open its PR into next.", the desk's Task 2.a on Task 2's plan approved in plan mode (session 72); reviewed on "My 5-hour usage is under 60%: run the fresh-context Sonnet review of #1191."; the merge and the publish run on the word
**Formula 3's round numbers.** Planning O18 found the Calendar naming Formula 3's rounds 3 to 10 where the series numbers them 1 to 9: its Sakhir round (10–12 April) was called off on 14 March and Formula 3 renumbered the rest, while `rounds.json` kept the gap. Rule 11 puts a wrong fact on the site first. Content only.
- **Readers see:** nothing yet; the public site is in Coming Soon. Signed in, and through the REST API, after one publish run of /calendar/: June, July and September name Formula 3's rounds 2 to 9 (Monaco 2 to Madrid 9), and Monaco's band starts on its Thursday practice, 4 June.
- **Editors get:** nothing.
- **Files (7):**
  - `content/series/f3/rounds.json` · rounds 3–10 renumbered 2–9; Monaco from 4 June; Sakhir added to `cancelledRounds` (the Bahrain Grand Prix, original round 2, 10–12 April, its reason in the series' words), for the season page's tile in O33.
  - `content/series/f3/sessions.json` · the eight overrides from Monaco on renumbered; no time changed.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.302.
- **Sources:** https://www.fiaformula3.com/en/racing/2026 (rounds 1 to 9, Monaco 4–7 June; read 28 Oct through its old address, /Calendar, which now answers 308); https://www.fia.com/events/fia-formula-3-championship/season-2026/races-calendar (Sakhir, 10–12 April, "Called Off"); https://www.fiaformula3.com/en/latest/article/round-in-sakhir-will-not-take-place-in-april.7eBAUIEw1Eig2Dd6J0gACt (the reason, verbatim; "original round 2" is inferred from the calendar's order, no page states it); https://www.formula1.com/en/latest/article/bahrain-and-saudi-arabian-grands-prix-will-not-take-place-in-april.1hnqllVG85RSt8pbFc5Ivx (14 March 2026: "The Formula 2, Formula 3 and F1 ACADEMY rounds will also not take place during their scheduled times.").
- **Verified:**
  - `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known `_encoding` warnings; `npm test` 282 files, 2,967 tests;
  - two fetching dry runs of `/calendar/` against a scratch worktree of paddock-data (3a1aac6f), `next`'s content then this branch's: 15 pages each, exit 0, 42 feeds OK; only June, July and September differ, by Formula 3's cards (Round 2 to Round 9) and Monaco's band from 4 June; every race time the same;
  - a dry run from stored data (`--from-ref origin/paddock-data`) shows why the publish run must fetch: the stored `f3/calendar.json` keeps the old numbers, so every Formula 3 card from Monaco on goes wrong. Monaco's card has no sessions ("Times not published yet"), and rounds 3 to 9 each take the previous round's sessions, race time and circuit (Austria's card names Circuit de Barcelona-Catalunya; Monza's band takes Budapest's race time).
- **Reviewed** on the operator's "My 5-hour usage is under 60%: run the fresh-context Sonnet review of #1191.": one fresh-context Sonnet reader, 383,217 tokens, 114 tool calls; mergeable after fixes, 0 blockers, 1 should-fix, 6 nits. It read the four sources' pages on 29 Oct and found every round, date and the reason as committed; by script, `sessions.json` changes only its `round` values and `rounds.json` only the renumbering and Monaco's start; `cancelledRounds` fits `CancelledRoundEntry` and Formula 1's entry; no test, fixture or preview file keys on the old numbers; the stored `f3/calendar.json` (3a1aac6f) numbers Monaco 3 to Madrid 10.
- **Folded:** the should-fix, a fetching run can still keep the old numbers: when Formula 3's calendar feed fails, `decideFeed` (`lib/wp/health.ts`) keeps the stored calendar as STALE and the run still exits 0, so the publish run's log is checked (below); the stored-data damage described in full (above); the sources' current addresses; this entry's provenance and review lines.
- **Listed, not changed** (outside the slot):
  - stale comments that describe the old numbering: `lib/betting/series-sources.ts:31-36` and its test (the old Next.js code, F3's gate (c) now holds) and `lib/results/fom-api.ts:207,351,389` with `fom-api.test.ts:293-294,351` (Task 2.b, which works in that file, is told);
  - `content/series/f3/history.md:27` still says "ten rounds and twenty races" beside the called-off Bahrain round (2026 is nine rounds and nineteen races); no page on the new site reads that file today, and Task 2.b is told before Formula 3's pages publish;
  - `lib/rounds-calendar.test.ts` guards Formula 1, WEC and IndyCar but not Formula 3: a guard for family A's slot.
- **Test after the publish run:** `/calendar/2026-06/`, `/calendar/2026-07/` and `/calendar/2026-09/`, signed in: Formula 3's cards read Round 2 (Monaco, from Thursday 4 June) to Round 9 (Madrid), each band with its own Feature Race time (Monaco Sunday 05:45 UTC, Monza Sunday 06:15 UTC).
- **After the merge:** one publish run that fetches, `--only /calendar/` (the GitHub workflow's dispatch), never `--from-ref`. Its log must show `calendar f3 OK` (with `changed`); a `calendar f3 STALE` means Formula 3's feed failed and the stored, old numbering was kept, so the run is repeated. Afterwards `f3/calendar.json` on paddock-data carries rounds 2 to 9.

## #1189 · 1.0.301 · O28 (Formula 1's lap chart) · opened 2026-10-26 into `next` on the operator's "Push the O28 branch as o28/lap-chart and open its PR into next (after Part A's merge, merge next in first).", built 2026-10-25 in a parallel session (Task 1.a) on the plan approved in plan mode with its three answers (a dotted step marked †; the six differing races checked against Formula 1's reports; Pit wall's notes widened on the race page), and the operator's "Both defaults" and "Follow the FIA's documents (Jolpica, as built)" during the build; the review's fixes, the whole-field passes and Pit wall's stops folded in on "The desk's answers stand: drop the whole-field passes (by race control's messages) and move Pit wall's stops to the FIA's laps in #1189, with tests; then review the new diff.", "Keep tyre changes" and, after the second review, "Show it, count it" (27 Oct); `next` merged in after #1186, #1187 and #1188, whose 1.0.299, theme 0.1.21 and 1.0.300 came first, so the lap chart takes 1.0.301 and theme 0.1.22 (built as 1.0.298 and 0.1.20); the second review and the merge on the word
**The lap chart.** Each driver's place at the end of every lap on the race page, between the Classification and Pit wall, as drawn on Paddock Lap Chart. The data is Jolpica's: its laps and its pit stops, kept in `f1/laps.json` on paddock-data; the safety car laps are race control's (OpenF1).
- **Readers see:** nothing yet; the site is in Coming Soon. After the upload of 0.1.22 and the publish runs:
  - on every Formula 1 race page whose laps are stored, the Lap chart: a line a driver from the grid to the flag, pit stops, safety car laps, retirements, and † where the result differs from the order at the flag; a pointer, a tap or the arrow keys follow one driver; the places as a table under it;
  - on each round's Overview, "Lap chart →" beside "All 22 on the race's page";
  - on the race page, Pit wall's notes column 94 px wide (68 on a phone), so its laps line up with the chart's;
  - Pit wall's stops from the FIA's record: on a race page and its Overview, each stint changes on the FIA's stop lap, a tyre change under a red flag among them and a whole-field pass only where the tyre changed, its tyre OpenF1's or "Tyre not recorded" where OpenF1 named none (Singapore's Hadjar, Alonso and Stroll); the note counts every change (Monza's drivers "1 stop" for the change under the red flag); the key names "Tyre not recorded" when a row draws one and credits Jolpica.
- **Editors get:** nothing new; the publisher fills `f1/laps.json` by itself, race by race.
- **Files (18):**
  - `lib/openf1/weekend.ts` · `NeutralSpan`, `SessionMarks.neutral`, `LaneWindow`, `SessionMarks.lanes`; `sessionMarks(…, race)` reads a race's safety car spans and its lane windows (a red flag to the restart, a whole-field pass); a closing message without its lap closes on the last lap named; `trackDay` exported for the visits' day.
  - `lib/openf1/weekend.test.ts` · 8 new tests (Monaco's and Baku's saved messages among them).
  - `lib/wp/render.ts` · `RaceLaps` (the visits with the track's time of day), `LapsMiss`, `LapsStore`, `isRaceLaps` (each row's shape), `raceLaps`, `lapsDue`; `weekendWhole` wants a race's spans and lanes; `SeriesData.weekend.laps`.
  - `lib/wp/render.test.ts` · 8 new tests; one changed on purpose (a race is whole only with its spans and lanes).
  - `lib/wp/series.ts` · `sameDriver`, `seatOf`.
  - `lib/wp/weekend.ts` · `lapChart` in the race's page, its dots less the red flags' changes and the passes by race control's times, a tyre change inside a pass kept, the visits on the track's day; `fiaStints` (matched in order) and Pit wall on the FIA's laps, a red flag's change counted, its key's "Tyre not recorded" and Jolpica credit; `stintsOf` and the guards for a store edited by hand; `lapChartNotes` for the log; the Overview's link.
  - `lib/wp/weekend.test.ts` · 16 new tests (Pit wall in the eight races' cases and at a red flag, Las Vegas's day among them); one changed on purpose (the Overview's Pit wall key); the fixture's round 2 gains its laps.
  - `scripts/wp-publish.mts` · `f1Laps` with its spacing and log; `sessionMarks` told when the session is the race; `d.weekend.laps`; the notes logged each run.
  - `wp-theme/paddock/style.css` · 0.1.22: `.pd-lc*`, the two column widths Pit wall's rows share on the race page, the scroll margin; the review's fixes (`.pd-wk-links`, the table inside its card, pinch-zoom, no selection, the readout at 340 px, `.pd-pw-credit`).
  - `wp-theme/paddock/assets/js/paddock.js` · the chart's block, with the reviews' fixes (the compact labels, modified arrows, the axis, the labels' second row and a third label left out, "classified").
  - `wp-theme/preview/f1-race.html` · new, round 17's race page from the dry run; `blueprint.json` inserts it under round 17.
  - `wp-theme/preview/f1-weekend.html` · regenerated from the dry run: the link, Hadjar's Pit wall row, and Pit wall's key and credit.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.301.
- **Answered during the build** ("Both defaults", 25 Oct): a driver's places may run past his result's laps (Britain's penalty lap); the pit stop dots from Jolpica's pit stops, a fourth field in laps.json; Pit wall's stints to IDEAS. Then, the stops checked against the official records: "Follow the FIA's documents (Jolpica, as built): the dots stay as they are, red-flag laps out; add the official sources to the records." With the PR open, the desk relayed on 26 Oct: the dots the FIA's record less the whole-field passes, found by race control's own messages and never a typed list of laps, penalty and garage visits staying dots; Pit wall's stint changes on the FIA's stop laps, its tyres OpenF1's, "Tyre not recorded" where OpenF1 named none. On 27 Oct, shown that a pass had hidden five real tyre stops (Antonelli, Russell, Pérez and Bortoleto at Monaco, Lawson at Baku), "Keep tyre changes": inside a pass a visit stays a stop when OpenF1's compound changes there. After the second review found Pit wall had lost the tyre changes under a red flag (Monza: 19 of 22 drivers on one tyre for 53 laps), "Show it, count it": Pit wall's stints change at every FIA stop lap, a red flag's included, a pass only where the tyre changed, and the note counts every change; the chart's dots unchanged.
- **The pit stops against the official records:** Jolpica's list equals the FIA's Race Pit Stop Summary car by car and lap by lap in all 17 races. formula1.com's Pit stop summary pages differ from the FIA's documents in 12 races: they leave out the tyre changes under a red flag, the passes when every car was sent through the pit lane (Monaco's laps 61 and 66, Baku's 36; the tyre stops made during them they keep), penalties served in the pit lane and single visits, and Baku's misses Hamilton's stop on lap 31. After the pass rule, the chart holds every formula1.com stop in all 17 races; 18 cars in 11 races carry visits the FIA lists and formula1.com leaves out (penalties, garage visits, single visits, Monaco's two passes a lap before race control's message, Baku's Hamilton). OpenF1's stints, which Pit wall draws, match neither in 8 races (Australia, Canada, Monaco, Barcelona, Belgium, Hungary, Malaysia, Singapore). Sources:
  - the FIA, Race Pit Stop Summary, linked from each race's Event & Timing Information page on fia.com (Singapore's: https://www.fia.com/events/fia-formula-one-world-championship/season-2026/singapore-grand-prix/eventtiming-information):
    - https://www.fia.com/sites/default/files/2026_01_aus_f1_r0_timing_racepitstopsummary_v01.pdf
    - https://www.fia.com/sites/default/files/2026_02_chn_f1_r0_timing_racepitstopsummary_v01.pdf
    - https://www.fia.com/sites/default/files/2026_03_jpn_f1_r0_timing_racepitstopsummary_v01.pdf
    - https://www.fia.com/sites/default/files/2026_04_usa_f1_r0_timing_racepitstopsummary_v01.pdf (Miami)
    - https://www.fia.com/sites/default/files/2026_05_can_f1_r0_timing_racepitstopsummary_v01.pdf
    - https://www.fia.com/sites/default/files/2026_06_mon_f1_r0_timing_racepitstopsummary_v01.pdf
    - https://www.fia.com/sites/default/files/2026_07_esp_f1_r0_timing_racepitstopsummary_v01.pdf (Barcelona)
    - https://www.fia.com/sites/default/files/2026_08_aut_f1_r0_timing_racepitstopsummary_v01.pdf
    - https://www.fia.com/sites/default/files/2026_09_gbr_f1_r0_timing_racepitstopsummary_v01.pdf (Britain)
    - https://www.fia.com/sites/default/files/2026_10_bel_f1_r0_timing_racepitstopsummary_v01.pdf
    - https://www.fia.com/sites/default/files/2026_11_hun_f1_r0_timing_racepitstopsummary_v01.pdf
    - https://www.fia.com/sites/default/files/2026_12_ned_f1_r0_timing_racepitstopsummary_v01.pdf
    - https://www.fia.com/sites/default/files/2026_13_ita_f1_r0_timing_racepitstopsummary_v01.pdf
    - https://www.fia.com/sites/default/files/2026_14_esp_f1_r0_timing_racepitstopsummary_v01.pdf (Madrid)
    - https://www.fia.com/sites/default/files/2026_15_aze_f1_r0_timing_racepitstopsummary_v01.pdf
    - https://www.fia.com/sites/default/files/2026_16_brn_f1_r0_timing_racepitstopsummary_v01.pdf (Malaysia)
    - https://www.fia.com/sites/default/files/2026_17_sgp_f1_r0_timing_racepitstopsummary_v01.pdf
  - formula1.com, Pit stop summary:
    - https://www.formula1.com/en/results/2026/races/1279/australia/pit-stop-summary
    - https://www.formula1.com/en/results/2026/races/1280/china/pit-stop-summary
    - https://www.formula1.com/en/results/2026/races/1281/japan/pit-stop-summary
    - https://www.formula1.com/en/results/2026/races/1284/miami/pit-stop-summary
    - https://www.formula1.com/en/results/2026/races/1285/canada/pit-stop-summary
    - https://www.formula1.com/en/results/2026/races/1286/monaco/pit-stop-summary
    - https://www.formula1.com/en/results/2026/races/1287/barcelona-catalunya/pit-stop-summary
    - https://www.formula1.com/en/results/2026/races/1288/austria/pit-stop-summary
    - https://www.formula1.com/en/results/2026/races/1289/great-britain/pit-stop-summary
    - https://www.formula1.com/en/results/2026/races/1290/belgium/pit-stop-summary
    - https://www.formula1.com/en/results/2026/races/1291/hungary/pit-stop-summary
    - https://www.formula1.com/en/results/2026/races/1292/netherlands/pit-stop-summary
    - https://www.formula1.com/en/results/2026/races/1293/italy/pit-stop-summary
    - https://www.formula1.com/en/results/2026/races/1294/spain/pit-stop-summary
    - https://www.formula1.com/en/results/2026/races/1295/azerbaijan/pit-stop-summary
    - https://www.formula1.com/en/results/2026/races/1308/bahrain/pit-stop-summary (Malaysia)
    - https://www.formula1.com/en/results/2026/races/1296/singapore/pit-stop-summary
- **Verified:**
  - `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known warnings; `npx vitest run` 282 files, 2,944 tests; with `next` merged in (#1188), 282 files, 2,963 tests; after the last edit (review 2's fixes), 282 files, 2,967 tests;
  - after review 2's fixes, the dry run again (`= feeds 42 OK, 0 STALE, 0 MISSING; 145 pages; exit 0`): the chart's data unchanged in all 18 races; Pit wall's tyres against OpenF1's stored stints, 396 rows: Monza's 22 equal (19 differed), Malaysia's four rows right, the cars out on the first lap on their first tyre; the 20 rows that differ are the races where OpenF1 is wrong (Barcelona's Bearman, Belgium's Antonelli, Malaysia, Singapore's three); in the browser, Monza's Russell "Medium laps 1–3 | Hard laps 4–53 · 1 stop" beside the chart's "no stop", the key's "Tyre not recorded" and the Jolpica credit in Day and Night at 1,440 and 390 px, Canada's safety car labels never crossing down to a 191 px chart, 0 page errors;
  - the dry runs into a scratch copy of paddock-data (`--only /series/f1/ --openf1-max 20`, WordPress not called): all 17 races' safety car spans in one run; the laps filled from an empty store in five runs (Jolpica's 429 after about 77 calls a run), every race OK (`laps f1 R17 OK 62 laps 15 calls`); `f1/laps.json` 86,085 bytes; the race pages 30,960 to 48,574 bytes, their chart 10 to 15 KB;
  - round 17: the 1,236 places and 22 grid slots of 23 Oct's check, VSC on laps 8–9 and 39–40, its 25 stops as Jolpica and the FIA's document list them;
  - the stops of every race against the FIA's documents (17, read with pdfplumber) and formula1.com's pages (17), as above; every source link above answered 200 when checked;
  - the six races placed differently, each against formula1.com's race result and its penalty notes: Miami https://www.formula1.com/en/results/2026/races/1284/miami/race-result (and the explainer https://www.formula1.com/en/latest/article/explained-why-leclerc-was-hit-with-a-20-second-time-penalty-after-the-miami-grand-prix.4EbZXOee2tXei29C5ktNMG), Monaco https://www.formula1.com/en/results/2026/races/1286/monaco/race-result, Barcelona https://www.formula1.com/en/results/2026/races/1287/barcelona-catalunya/race-result, Britain https://www.formula1.com/en/results/2026/races/1289/great-britain/race-result, Hungary https://www.formula1.com/en/results/2026/races/1291/hungary/race-result, Azerbaijan https://www.formula1.com/en/results/2026/races/1295/azerbaijan/race-result;
  - on the theme preview (0.1.22): 20 widths from 300 to 2,560 px in Day and Night with no sideways scroll; lap 30 within 0.05 px of Pit wall's; pointer, tap and keys by real input; the Overview's link lands on the chart; without the script the table; Miami's and Britain's finish marks; 0 page errors;
  - after the 26 and 27 Oct changes, the last dry run: `= feeds 42 OK, 0 STALE, 0 MISSING; 145 pages; exit 0`, every race's lane windows stored, rounds 17 and 18 fetched by the publisher with the visits' times (`laps f1 R18 OK 56 laps 14 calls`); `f1/laps.json` 97,686 bytes for 18 races; the race pages 30,961 to 45,600 bytes, the chart's section 10,389 to 14,449; Champions still the largest page (75,332); the Worker unchanged, as no module of this PR is imported by `app/`, `components/` or the rest of `lib/` (git grep);
  - the dots against formula1.com's 17 pages after the pass rule, as above: Monaco's and Baku's five tyre stops back, every formula1.com stop drawn;
  - on the theme preview again (Playwright, real input), round 17 at 19 widths from 300 to 2,560 px: no sideways scroll with the table shut or open; compact labels from 300 to 698 px, no code over the plot or a delta; lap 30 within 0.2 px of Pit wall's; the Overview's links 18 px apart; Shift and Ctrl arrows left to the browser; a click on the lap numbers pins nobody; "classified P22, out after lap 7"; Pit wall's Hadjar, Alonso and Stroll "Tyre not recorded" after their real stops; with Monaco's and Belgium's race pages in a scratch copy of the preview (not committed): Antonelli "stops on laps 37 and 61", Belgium's third label a row lower at 1,024, 390 and 300 px, Pit wall's "Lap · 44" with lap 30 within 0.01 px; 0 page errors.
- **Review 1** (fresh-context Sonnet, 561,855 tokens, 173 tool calls, about 51 minutes, on 59e72373 before the 26 Oct answers): mergeable after fixes, 0 blockers, 4 should-fix, 12 nits, 1 note. Folded: the Overview's links touching; labels colliding at 630 to 698 px; the opened table widening the page; modified arrows taken; pinch-zoom; text selection; the axis pinning a driver; safety car labels colliding; the readout at 320 px; "finished" for a retired car; a stale comment; a closing message without its lap; a store of another shape throwing. Closed by Pit wall's FIA laps: round 10's 44 laps against Pit wall's 45. To IDEAS: a test of its own for `f1Laps`, and one retry a call. Answered here: the Worker statement; the first fill is about four manual dispatches.
- **Review 2** (fresh-context Sonnet, 553,564 tokens, 175 tool calls, about 50 minutes, on b41809dd): mergeable after fixes, 0 blockers, 4 should-fix, 4 nits; the operator's decisions confirmed on the real data, review 1's fixes confirmed in the browser. Pit wall's lost red-flag changes answered by the operator ("Show it, count it"); Las Vegas's day (Jolpica dates a race by UTC), Malaysia's tyre matching (four rows on Intermediate) and overlapping windows fixed with tests; the nits fixed (a third close label, a store edited by hand, "Tyre not recorded" in the key, the Jolpica credit on Pit wall). Found while checking: a car out on the first lap had lost its tyre on Pit wall, fixed with a test. Noted, not changed: `marks()` trusts a red flag's row, as before this PR.
- **Test after upload:**
  1. A race page with its laps stored (`/series/f1/2026/round-17/race/`) on a laptop, Day and Night: the Lap chart between the Classification and Pit wall; point at a line and the readout names the driver; click to keep him; Escape lets go.
  2. On a phone: tap a line, then the same line again; a swipe over the chart scrolls the page.
  3. Pit wall under it: its lap 30 under the chart's lap 30; its notes column wider.
  4. Miami (round 4): Leclerc's line ends sixth, a dotted red step leads to "8†"; the key's † line.
  5. Britain (round 9): Sainz's line runs to lap 52 in 13th and steps to "17†"; the safety car shaded from lap 48 to the flag.
  6. A round's Overview: "Lap chart →" beside "All 22 on the race's page" opens the chart.
  7. "Places as a table" opens the places.
  8. Monaco (round 6): Antonelli's dots on laps 37 and 61, none for the whole field's pass on lap 66; tap his line and the readout says "stops on laps 37 and 61".
  9. Singapore's Pit wall (round 17): Hadjar's stint changes after lap 33 to "Tyre not recorded", where it changed after lap 1 before; the key names "Tyre not recorded" and credits Jolpica.
  10. Monza's Pit wall (round 13): Russell on Medium for laps 1 to 3 and Hard from lap 4, "1 stop", while the chart has no dot for him.
- **Known issues, not failures:** Red Bull Racing's navy and Audi's dark green lines are dark in Night (the codes and the highlight tell them apart, as drafted); the first fill takes about four publish runs, each dispatched by hand as every recent run was, so a race page shows its chart, and its Overview the link, once its laps are in; two lapped cars at Monaco (Hülkenberg, Bortoleto) keep a dot on their lap 58 for a pass made a lap before race control's message, and the drive-through penalties (Pérez on lap 9, Russell on lap 72) are dots, as penalties served in the pit lane are.

## #1188 · 1.0.300 · O31 (the Calendar's session times, checked against each series' official timetable) · opened 2026-10-25 into `next` on the operator's "Push o31-timetables and open the PR into next.", Task 1.d, planned in plan mode and approved; the review and the merge on the word
**The Calendar's timetables.** Task 1.b found curated timetables copied from a template and never checked, live on /calendar/. Every 2026 round of GT World, WorldSBK, DTM, MotoGP, WEC, IMSA, NLS and the ADAC 24h is now checked against its series' own timetable, converted by script from track time with the venue's zone and diffed to empty; NASCAR's five old race names and NLS's dead official site are fixed. Content files only.
- **Readers see:** nothing yet; the site is in Coming Soon. After one publish run of /calendar/: the corrected times in the month pages February to November 2026 and on /calendar/ (October); 14 fewer phantom sessions (DTM's six third practices, NLS's eight race-morning practices) and nine more GT World sessions (its five rebuilt rounds).
- **Editors get:** nothing.
- **Files (16):**
  - `content/series/motogp/sessions.json` · 20 rows: R2 Sprint and Practice end, R3 Warm Up and race, R12's Friday and Saturday (six), R16's Warm Up (moved during the event; the review's find), R20 Qatar (eight), R21's race.
  - `content/series/gt-world/sessions.json` · R3, R6, R7, R9, R10 rebuilt from their own timetables; R4's Night Practice and Superpole end.
  - `content/series/gt-world/rounds.json` · R10 ends 17 Oct (the race moved to the Saturday).
  - `content/series/wsbk/sessions.json` · 38 rows across all 12 rounds.
  - `content/series/dtm/sessions.json` · 35 rows corrected, Free Practice 3 removed at R2, R3 and R5–R8 (the Norisring never carried one).
  - `content/series/wec/sessions.json` · 13 rows: R4 São Paulo (eight), R6 Fuji's Saturday (five).
  - `content/series/imsa/sessions.json` · 11 rows across R5, R6, R8, R9, R10, R11.
  - `content/series/nls/sessions.json` · NLS4 and NLS5 corrected (five rows), eight race-morning "Free Training" rows removed.
  - `content/series/nls/meta.json` · `officialSite` to https://www.nuerburgring-langstrecken-serie.de/.
  - `content/series/nascar-cup/rounds.json`, `sessions.json` · R2, R3, R4, R25, R33's names.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.300, above #1187's 1.0.299 (merged into this branch from `next`, both entries kept). #1189 (the lap chart) also carries 1.0.300: whichever of the two merges second takes 1.0.301.
- **Answered:** the check on the Calendar (plan mode): the dry run run twice, as stored and against a local copy of paddock-data with the nine calendar files rebuilt from this branch.
- **Rule for a past round:** the latest timetable the series published, a change it published during the event included (Barcelona's Race 2, Brazil's MotoGP Sprint, Monza's race-day versions); a start that only slipped on the day keeps its timetable time; a session called off keeps its timetable time.
- **Sources** (each round checked; local times converted with the venue's zone):
  - MotoGP: motogp.com event Schedule, https://api.pulselive.motogp.com/motogp/v1/events/<id> (the widget on https://www.motogp.com/en/calendar/2026/event/<slug>/<id>), and the "Time schedule" articles' graphics: R2 https://www.motogp.com/en/news/2026/03/16/time-schedule-brazilian-gp/1005703, R3 …/2026/03/25/time-schedule-usa-gp/1013131, R8 …/2026/06/03/time-schedule-grand-prix-of-hungary/1070230, R12 …/2026/08/03/time-schedule-qatar-airways-grand-prix-of-great-britain/1079065, R16 …/2026/09/28/time-schedule-motul-grand-prix-of-japan/1092197, R17 …/2026/10/07/time-schedule-pertamina-grand-prix-of-indonesia/1171110, R18 …/2026/10/19/time-schedule-red-bull-grand-prix-of-australia/1177541; R20 Qatar /event/qatar/3f3d3f5e-851c-42d2-887a-8ce8b41fa908, R21 Portugal /event/portugal/c7f7626b-807f-4a6f-813e-7ad2c68302a3, R19 and R22 their event Schedules. The other rounds: their event Schedules, the stored times confirmed.
  - GT World: https://www.gt-world-challenge-europe.com/event/<246…255>/ and each round's latest timetable PDF (R1 V1, R2 v2, R3 v4–v6, R4 v1 and v2, R5 v3, R6 v1, R7 "2", R8 v1, R9 v2, R10 v1); https://www.gt-world-challenge-europe.com/news/3334/barcelona-event-update; …/news/3284/season-closing-race-at-portimao-to-run-on-saturday-evening.
  - WorldSBK: https://api.wsbk.pulselive.com/wsbk-events/v1/seasons/2026/rounds/<AUS, POR, NED, HUN, CZE, ARA, ITA, GBR, FRA, CRE, EST, JER>/sessions.
  - DTM: https://www.dtm.com/en/events/red-bull-ring-2026, zandvoort-2026, lausitzring-2026, norisring-2026, oschersleben-2026, nuerburgring-2026, sachsenring-2026, hockenheim-finale-2026 (their timetables through https://api.dtm.com/data?query=eventDetails&slug=<event>&lang=en; new to the repository: no robots.txt there, dtm.com's allows all).
  - WEC: https://www.fiawec.com/en/race/6-hours-of-imola-2026, totalenergies-6-hours-of-spa-francorchamps-2026, 24-hours-of-le-mans-2026, rolex-6-hours-of-sao-paulo-2026, lone-star-le-mans-2026, 6-hours-of-fuji-2026, 6-hours-of-barcelona-2026, 6-hours-of-monza-2026; the previews /en/news/…/13204, 13262, 13588, 13675, 13750, 13808, 13867.
  - IMSA: https://imsa.results.alkamelcloud.com/Results/26_2026/<event>/01_IMSA%20WeatherTech%20SportsCar%20Championship/ for 02_Daytona, 06_Sebring, 07_Long Beach, 09_Laguna Seca, 11_Detroit, 14_Watkins Glen, 15_Canadian Tire Motorsport Park, 16_Road America, 18_VIRginia, 20_Indianapolis, 21_Road Atlanta.
  - NLS: https://www.nuerburgring-langstrecken-serie.de/language/de/<2026-71-adac-westfalenfahrt, 2026-58-adac-barbarossapreis, 2026-57-adenauer-adac-rundstrecken-trophy, 2026-1-adac-eifel-trophy, 2026-kw-6h-adac-ruhr-pokal-rennen, 2026-65-adac-reinoldus-langstreckenrennen, 2026-66-adac-acas-cup, 2026-2-nls-sportwarte-rennen>/ and …/termine-adac-ravenol-nuerburgring-langstrecken-serie-2026/; NLS4/5 https://www.24h-rennen.de/zeitplanq/ (Q24h-Zeitplan-2026_V2_251111_.pdf).
  - ADAC 24h: https://www.24h-rennen.de/zeitplan/ (24h-Zeitplan-2026_V2_260428.pdf).
  - NASCAR: https://www.nascar.com/nascar-cup-series/2026/schedule/.
  - Hosts new to the repository, probed first: api.pulselive.motogp.com (robots.txt and sitemap.xml 404), api.dtm.com (robots.txt 404), dtm.com (robots.txt allows all; sitemap.txt and sitemap.xml read). gpone.com (where the review read Japan's notice) bars AI agents in its robots.txt and answers 403: not used.
- **Verified,** after the fold, with #1187 merged in:
  - `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known `_encoding` warnings; `npm test` 282 files, 2,935 tests. A first run beside two dry runs timed out on two designer tests at 5 s (`components/designer/PageDesigner.test.tsx`, untouched here); the file alone passed 57 of 57 and the quiet full run passed;
  - the scripted diff of every series against its source, empty after the edits (Long Beach's IMSA qualifying end, a minute apart between two official figures, left on purpose); Japan's Warm Up equals motogp.com's event Schedule;
  - the Calendar's dry run (`--from-ref … --dry-run --only /calendar/`, UTC), as stored at origin/paddock-data and against a local commit of it with the nine calendar files rebuilt from this branch by `calendarEntries(loadSeries(slug))`: both 15 pages, exit 0, 42 feeds OK; February to November 2026 and /calendar/ differ by exactly the corrections (MotoGP's 20 rows among them), December 2025, January, December 2026 and January 2027 byte-identical; the unchanged 24 Hours rebuilt identical to the stored file.
- **Listed for the desk, not changed:**
  - MotoGP's Australian Grand Prix (25 Oct) cancelled for poor visibility and NLS1 (14 Mar) called off for snow: kept at their scheduled times.
  - Sessions the files never carried, at their published local times:
    - WEC R7 Barcelona (CEST): FP1 Fri 16 Oct 11:30, FP2 16:30; Sat 17 Oct LMGT3 FP3 08:50, LMGT3 Qualifying 11:50, LMGT3 Hyperpole 12:10, Hypercar FP3 12:40, Hypercar Qualifying 15:40, Hypercar Hyperpole 16:00; race Sun 18 Oct 12:00.
    - WEC R8 Monza, to come (CET): FP1 Fri 6 Nov 10:30, FP2 14:30; Sat 7 Nov FP3 10:30, LMGT3 Qualifying 14:20, LMGT3 Hyperpole 14:40, Hypercar Qualifying 15:00, Hypercar Hyperpole 15:20; race Sun 8 Nov 11:00.
    - IMSA (the timing archive): Sebring Practice 2 Thu 19 Mar 16:00, Practice 3 19:45 EDT; Detroit Practice 3 Sat 30 May 11:10 EDT; Road America Practice 1 Fri 31 Jul 11:25, Practice 2 Sat 1 Aug 09:50 CDT; VIR Practice 1 Fri 21 Aug 15:10, Practice 2 Sat 22 Aug 10:30 EDT; Indianapolis Practice 1 Fri 18 Sep 15:25 EDT; Petit Le Mans Practice 1 Thu 1 Oct 10:40, Practice 2 15:20, Practice 3 19:30 EDT.
    - NLS5's qualifying for race 2: Sun 19 Apr 08:15–09:45 CEST.
    - GT World's official (paid) test sessions: no round carries them.
  - NASCAR's race times, outside the scope, differ from nascar.com (ET): the Clash Wed 4 Feb 6:00 PM (stored Sun 1 Feb 8:00 PM); the Duels, two races, 7:00 and 8:45 PM (stored one); the Daytona 500 1:30 PM (stored 2:30); the All-Star Race 1:00 PM (stored 3:00); Pocono 1:00 PM (stored 3:00); New Hampshire 2:00 PM (stored 3:00). R27's name is shortened ("Southern 500"; nascar.com: "Cook Out Southern 500").
  - `scripts/scaffold-series.mjs` still writes NLS's dead address (code); MotoGP R18's block anchor (25 Oct) lies three days from its FP1 (22 Oct UTC), outside the feed's ±2-day window (unchanged here; no ghost row today).
- **Reviewed** on the operator's "My 5-hour usage is under 60%: run the fresh-context Sonnet review of #1188.": one fresh-context Sonnet reader, 577,936 tokens, 185 tool calls, about 51 minutes; mergeable after fixes, 1 blocker, 2 should-fix, 7 nits. It re-read every changed row from the sources and converted them on its own: all matched.
- **Folded:** the conflict with #1187 (merged `next`, both entries kept); Japan's Warm Up moved during the event (09:35–09:55 JST, motogp.com's event Schedule); the listed sessions' times written above; "R2–R8" and the two Race 2 times worded right; the new hosts' probes stated. Accepted, with reasons: R36's name stands ("NASCAR Cup Series Championship Race" on nascar.com); the scaffold script, R27's name, R18's anchor and the paid tests listed, not changed (outside the slot).
- **Test after the publish run:**
  1. `/calendar/2026-10/`: GTWC Barcelona's Sprint Race 2 on Sunday 4 Oct at 16:20 UTC; Portimão's race on Saturday 17 Oct at 16:00 UTC; no "Free Practice 3" in DTM's Hockenheim weekend, its Race 2 at 14:30 UTC; WSBK Jerez's Race 2 at 13:30 UTC; IMSA Petit Le Mans' qualifying at 18:20 UTC.
  2. `/calendar/2026-11/`: MotoGP Qatar's race on Sunday 8 Nov at 17:00 UTC, Portugal's on 22 Nov at 13:00 UTC.
  3. `/calendar/2026-08/`: GTWC Magny-Cours' Free Practice 1 on Friday 31 Jul; no NLS "Free Training" on 1 Aug.
- **After the merge:** one publish run, `--only /calendar/` (the desk's).

## #1187 · 1.0.299 · O29 (Formula 1's 2025 title race) · opened 2026-10-25 into `next` on the operator's "Push claude/o29-title-race and open the PR into next.", built in Task 1.c on "ok so lets build the page then", side by side with O28, the plan approved in plan mode; the merge on the word
**The champion's button gets its page.** The reigning card's "2026 title race →" now reads "2025 title race →" and opens `/series/f1/2025/`, the page drafted on Paddock 2025 Title Race and answered on 25 Oct. Its band names the page and leads with the champion, then the margin.
- **Readers see:** nothing yet; the site is in Coming Soon. After the upload of 0.1.21 and a publish run of `/series/f1/`:
  - `/series/f1/2025/` with the band (Lando Norris, by 2 points), the final three, the chart with its switch and readout, six turning points, the decider and More Formula 1;
  - on `/series/f1/champions/`, the champion's button opening it.
- **Editors get:** nothing. The page's words are edited by hand in `content/series/f1/title-race-2025.json`; its numbers come from `npx tsx scripts/fetch-title-race.mts <season>`, by the four steps in its header.
- **Files (18):**
  - `lib/wp/series.ts` · `seriesTitleRace`, `titleRacesOf` (no page for the current season), the reigning card's button, `seriesFamily`.
  - `lib/wp/render.ts` · `SeriesData.titleRaces`.
  - `lib/series-content.ts` · `TitleRaceFile` and `loadTitleRaces` (by name, whole files only).
  - `scripts/wp-publish.mts` · loads the title races beside the Champions data.
  - `scripts/fetch-title-race.mts` (new) · writes a season's numbers from Jolpica and keeps the words; prints the totals to check.
  - `content/series/f1/title-race-2025.json` (new) · 24 rounds and the top three's totals, the band's line, six turning points and the decider, with sources.
  - `wp-theme/paddock/style.css` · 0.1.21: the title race block.
  - `wp-theme/paddock/assets/js/paddock.js` · the chart, drawn from `data-pd-race`.
  - `wp-theme/preview/f1-2025.html` (new), `wp-theme/preview/blueprint.json`, `wp-theme/preview/f1-champions.html` · the preview's page and the new button.
  - `lib/wp/series.test.ts`, `lib/series-content.test.ts` · the page's nine tests, the file's shape and sources, the loader.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.299.
- **Verified:**
  - **The data:** `npx tsx scripts/fetch-title-race.mts 2025`, 28 calls. Its 72 totals and 24 days match formula1.com's 2025 race results and the three drivers' season pages, with 0 mismatches. A rerun keeps every word.
  - **The theme preview** (Playground on 9402, 0.1.21), at 1,440, 1,024, 768, 390 and 320 px, Day and Night:
    - no sideways scroll;
    - the switch, the hover readout, a tap to pin, the arrow keys and Escape;
    - Red Bull's line at 3.57:1 in Night;
    - the Champions button by a real click to `/series/f1/2025/`;
    - 0 script errors (the harness's own parent-theme stylesheet 404s).
  - At 768 px the first look found the band and the final three squeezed; fixed below 1,100 px.
  - `npx tsc --noEmit -p .` exit 0; `npm run lint` 0 errors, the 2 known `_encoding` warnings; `npm test` 282 files, 2,935 tests (after the review's fixes).
  - `MSYS_NO_PATHCONV=1 npx tsx scripts/wp-publish.mts --from-ref origin/paddock-data --dry-run --out <scratch>/wp-out-o29 --only /series/f1/` exit 0: 145 of 214 pages, `/series/f1/2025/` among them. The preview's two pages come from it.
  - `npm run cf:build` exit 0; `npx wrangler deploy --dry-run` Total Upload 41,013.75 KiB (gzip 8,963.42 KiB), 62.6% of the 64 MiB ceiling, under the 80% alarm (the new content file rides in the content bundle).
  - The numbers 1.0.299 and 0.1.21 are provisional (the desk, 25 Oct): O28 holds 1.0.298 and 0.1.20, and whichever merges second takes the next free numbers.
- **Test after upload:**
  1. `/series/f1/champions/` on a laptop: the champion's button reads "2025 title race →" and opens the new page.
  2. `/series/f1/2025/` on a laptop, Day and Night:
     - Lando Norris largest in the black panel, "by 2 points" under him;
     - the final three with "2 points behind";
     - the chart: point at a round to read it, switch to Points and back;
     - Verstappen's line visible in Night.
  3. The same page on a phone: the band stacked, the chart's labels clear ("2 behind" under VER), the turning points and the decider one box a row.
- **After the merge:** the upload of 0.1.21 and one publish run, `--only /series/f1/`.
- **Review:** one fresh-context Sonnet reader, 339,907 tokens, started at 33% of the 5-hour window (correction: before the desk's word to wait for the operator's go-ahead had arrived).
  - No must-fix.
  - Its eight should-fix are folded:
    - RELEASES in the house form;
    - totals joined by commas against half points;
    - the decider only from a file that has one;
    - touch pins on a click, with pinch-zoom kept;
    - escaping pinned for names, separators and the decider;
    - an empty round stops the script;
    - the loader checks every field;
    - this entry's dry-run line.
  - The nits on "his" and the credit line stay: that wording was approved, and the page is Formula 1's.

## #1186 · 1.0.297 · O17, a follow-up (the champion's button clears the big year) · opened 2026-10-25 into `next` on the operator's "Push o17/button and open the PR into next.", planned with O28 in plan mode and approved; the review and the merge on the word
**The button over the year.** The operator's test of 0.1.18 at 1,440 px found the reigning card's "2026 title race →" button over the big "2025": it had no fill, so the year ran through its words. It now takes the card's own colour. The records of #1185's merge, upload, publish run and check ride in from the local o17/records, with O28's plan and its answers, and the rule change for parallel sessions.
- **Readers see:** nothing yet; the site is in Coming Soon. After the upload of 0.1.19, on `/series/f1/champions/`: the button on the champion's card reads clearly, the year passing under it, on hover too.
- **Editors get:** nothing.
- **Files (11):**
  - `wp-theme/paddock/style.css` · 0.1.19: `.pd-ch-acts a` takes `background: var(--t)`; its hover tint mixes into `var(--t)` instead of transparent.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.297, and #1185's MERGED, PUBLISHED and CHECKED lines.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` (re-rendered):
    - #1185's MERGED, UPLOADED, PUBLISHED, CHECKED and DONE evidence;
    - O17's test and this fix;
    - O28's plan and its three answers, its defaults changed by a dated line;
    - rules 7 and 11 for parallel sessions, by a dated line.
  - `CLAUDE.md` (rule 7) and `docs/plan/rules.md` (§§ 7 and 11): building by a session the operator starts for its task, at most three at once besides the desk session, which owns the ledger, the handoff, IDEAS, the ledger page, theme zips and publish runs.
  - `IDEAS.md`: the 2025 title race page, drafted for the operator's answers (Task 1.c).
- **Verified:**
  - on the theme preview (0.1.19, Playwright, a real mouse): before, the button transparent (rgba(0, 0, 0, 0)) over the year on McLaren's rgb(255, 128, 0); after, at 1,440 and 390 px in Day and Night, its background equals the card's, it is the topmost element at its centre, and on hover it darkens toward the ink while the year stays under it;
  - `npx tsc --noEmit -p .` exit 0; `npm run lint` 0 errors, the 2 known `_encoding` warnings; `npx vitest run` 282 files, 2,921 tests; after the rule change, `npx vitest run lib/design/plan-ledger.test.ts` 6 tests;
  - theme zip built: 33 files, Version 0.1.19.
- **Test after upload:**
  1. `/series/f1/champions/` on a laptop, Day and Night: "2026 title race →" on the champion's card reads clearly, the big "2025" passing under the button.
  2. Point at the button: it darkens slightly and the year stays hidden behind it.
  3. The same page on a phone: the button across the card, readable over the year.
- **After the merge:** the upload of 0.1.19; CSS only, so no publish run.
- **Review:** not run; the operator merged before giving the 5-hour figure.
- **Merged:** 25 Oct 03:39Z into `next` as 05d9ca5f, by the operator.
- **Uploaded and checked:** 0.1.19 uploaded by the operator on 25 Oct. Checked on the site, signed in, at 1,440 px: the live stylesheet's Version 0.1.19 (`curl` of the theme's style.css); the button's background rgb(255, 128, 0), equal to the card's; the button the topmost element at its centre. The operator's test, with the three checks above, follows.

## #1185 · 1.0.296 · O17 (Formula 1's Champions: the roll of honour) · opened 2026-10-23 into `next` on the operator's "Push o17/champions and open the PR into next.", built on "Go: plan O17 in plan mode." and "Build O17 now in this session.", the plan approved in plan mode; the review and the merge on the word
**The Champions page.** Built as drawn on The Paddock Drafts, full width; the three doorways to pages the new site does not have yet are greyed, as answered in plan mode. The records of the lap chart's draft (O28, answered "All six lap chart defaults stand.") and of O17's opening and plan ride in from the local o16/records.
- **Readers see:** nothing yet; the site is in Coming Soon. After the upload of 0.1.18 and one publish run:
  - `/series/f1/champions/`: the reigning champion, every season by decade with the search, the team tallies, the three records and the doorways;
  - the Champions tab live on every Formula 1 page that carries the tabs, and on the series list's Formula 1 card.
- **Editors get:** nothing new; the page reads champions.json, champion-notes.json, record-notes.json and historic-team-colors.json, edited by hand as before.
- **Files (21):**
  - `lib/wp/series.ts` · `seriesChampions`, with `titleCounts`, `teamTallies`, `recordLists`, `championColour`, `firstSentence` and `ordinal`; `BUILT` gains Formula 1's champions; `seriesFamily` returns the page.
  - `lib/wp/series.test.ts` · 14 new tests, reading champions.json up to 2025; three changed where the greyed Champions link became a link, one of them now checking that Formula 2's tabs stay greyed.
  - `lib/wp/render.ts` · `SeriesData.champions` and `ChampionsData`.
  - `scripts/wp-publish.mts` · reads the four files and team-names.json for Formula 1.
  - `wp-theme/paddock/style.css` · 0.1.18: `.pd-ch-*` under `.pd-chp`.
  - `wp-theme/paddock/assets/js/paddock.js` · the search and the phone's decade switch.
  - `wp-theme/preview/f1-champions.html` · new, from the dry run; `blueprint.json` inserts it under Formula 1.
  - `wp-theme/preview/f1.html`, `f1-results.html`, `f1-standings.html`, `f1-season.html` · regenerated from the dry run: the Champions tab. `series.html` · the Formula 1 card's Champions link only, the rest of the list depending on the publish day. `f1-weekend.html` and `f1-session.html` are unchanged: their bar carries no series tabs.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.296.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` (re-rendered), `IDEAS.md`:
    - O28 added (the lap chart: its source checked, round 17 drawn on Paddock Lap Chart, the six defaults);
    - O17's OPENED, ANSWERED, PLANNED, BUILT and VERIFIED evidence;
    - IDEAS: the lap chart's line closed; no Learn or News page on the new site while the footer and the header name them.
- **Answered:** the three doorways (the operator in plan mode: "Greyed until built").
- **Merged** 2026-10-24 11:15:25Z by the operator, squash, as b0a9bac8; the tree on `next` is the branch's own (`git diff origin/o17/champions origin/next`: 0 lines).
- **Published** after the operator's upload of 0.1.18 (live, paddock.js byte-identical to next's): run 40089754745, 11:24 to 11:26Z, `--only /series/f1/`: 1 created (/series/f1/champions/, page 5361), 17 updated, 126 unchanged, 0 failed. The stored page checked through the public REST API.
- **Checked** on the site, signed in: at 1,440 px every decade, the jump to 1980s clear of the bar under the admin bar, the search by real typing ("senna" 5 of 76, "Räikkönen" 3, "zzz" none, Escape), the Standings doorway by a real click; at 390 px one decade at a time as cards, 1990s by a real tap, no sideways scroll, no tile overflow; no script error. O17 done; the operator's test follows.
- **Reviewed** on the operator's "My 5-hour usage is under 60%: run the fresh-context Sonnet review of #1185.": one fresh-context Sonnet reader, 334,419 tokens, 85 tool calls, about 18 minutes; mergeable after fixes, 0 blockers, 4 should-fix, 10 nits.
- **Folded:** the search ignores accents and needs every word; a jump clears the jump bar where it wraps (its height measured into `--pd-ch-bar`); the tests read champions.json up to 2025; the phone cards follow the draft (no Teams' line before 1958, no 1958 card); a phone opens an address's decade or season; a query is cleared on a phone; the count aria-live; the tiles wrap at 300 px; singular counts; firstSentence ends at ! and ?; the footnote's dropped scores also against formula1.com. Accepted, with reasons in the CHANGELOG: an abbreviation in a note, the no-script phone 1958 link, the drafted colours, the footnote's Formula 1 lines (an IDEAS line for O18), the prefixed anchors, no automated test for paddock.js.
- **Verified:**
  - after the fold: `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known warnings; `npx vitest run` 282 files, 2,921 tests; the dry run's Champions page 75,321 bytes; on the preview, by real typing "raikkonen" and "Räikkönen" 3 of 76, "senna 1988" and "1988 senna" 1988, "norris verstappen" 2025 and 2024; a jump at 700 and 900 px lands 12 px under the two-row bar; `#pd-ch-1970s` and `#pd-ch-1958` open on a phone; a query is cleared on narrowing to a phone; no tile overflow at 300 px;
  - the dry run (`--from-ref origin/paddock-data --only /series/f1/`, a9916c3b): 144 pages, the Champions page the largest at 75,895 bytes before the fold; hand counts: 76 rows and 76 cards in 8 decades, 76 seasons and 35 drivers, Ferrari 15 and 16, Schumacher and Hamilton 7, 1984's 0.5, "Antonelli leads by 102 with 150 points left.";
  - the four regenerated Formula 1 fixtures match the dry run's pages exactly with only the Champions tab changed;
  - on the theme preview (0.1.18):
    - WordPress kept the markup: 152 `data-find`, 286 `--t`, 9 ids, the search's slot hidden, no `data-one` without the script;
    - no sideways scroll at 20 widths from 300 to 2,560 px;
    - the jump bar by a real click (1980s lands at 72 px, under the sticky bar);
    - the search by real typing: "senna" 5 of 76 (1988 to 1991 and 1993), "brawn" 2009, "zzz" none with its line, Escape back to 76;
    - the phone's decade switch by real taps: 1990s alone, then 1958 to the 1950s' row;
    - every doorway's address answers (200; /about/ 404 in the preview only, the site has its page 1, about), two followed by real clicks (Standings, All series);
    - Day and Night; no script error from the page;
  - `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known warnings; `npx vitest run` 282 files, 2,920 tests;
  - theme zip built: 33 files (40 entries with its 7 folders), Version 0.1.18.
- **Test after upload:**
  1. `/series/f1/champions/` on a laptop, Day and Night: Lando Norris's card in McLaren orange with 423, 7 and +2, "First title", McLaren's second title in a row and the Abu Dhabi line; "2026 title race →" opens the Standings.
  2. The jump bar: 1980s, then "1958: teams' title"; the bar stays at the top and the decade, then the row, land under it.
  3. The search: "senna" shows 5 of 76 seasons; "zzz" shows "No season or driver matches."; Escape brings every season back.
  4. On a phone: cards, one decade at a time; tap 1990s, then 1958.
  5. The doorways: the five Formula 1 ones and Calendar, All series and About open their pages; Formula 2 champions, Learn and News greyed, "Coming".
  6. The Champions tab on the Overview, Results and Standings, and on the series list's Formula 1 card.
- **Known issues, not failures:** Red Bull Racing's navy squares are faint in Night (the IDEAS line of 22 Oct on Night team colours); the search is a laptop's, hidden on a phone as drawn.

## #1184 · 1.0.295 · O16 (Formula 1's Standings: who can still win it, and the teammates) · opened 2026-10-22 into `next` on the operator's "Start O16: Formula 1's Standings. Show me the notes file you need my word on first.", the notes file approved ("As shown, drivers only"), the switch answered ("Both by default on a laptop") and the plan approved in plan mode; the merge on the word
**The Standings page.** Built as drawn on The Paddock Drafts, full width. The Court of Appeal's Monaco ruling is in the feeds' totals with no sign of it, so its small numbers come from a notes file of ours. The records of #1183's merge, the upload of 0.1.16, the check on the site and O16's opening ride in from the local o19/cards-records.
- **Readers see:** nothing yet; the site is in Coming Soon. After the upload of 0.1.17 and one publish run:
  - `/series/f1/standings/`: the drivers and Who can still win it beside the constructors, then the teammates; a switch for Drivers, Constructors or Both;
  - the Standings tab live on every Formula 1 page, and the Overview's "All 23 →", the series list's Standings and the weekend pages' "Full standings →" leading to it.
- **Editors get:** `content/series/f1/standings-notes.json`, a ruling a line, for the small numbers and the line under the table.
- **Files (25):**
  - `lib/wp/series.ts` · `seriesStandings`, with `pointsLeft`, `stillIn` and `teammates`; `BUILT` gains Formula 1's standings; `seriesFamily` returns the page.
  - `lib/wp/series.test.ts` · 14 new tests, two of them from the review; four changed where a greyed Standings link became a link.
  - `lib/wp/weekend.test.ts` · one changed: "Full standings →" is a link.
  - `lib/series-content.ts` · `loadStandingsNotes` and the notes' types.
  - `lib/wp/render.ts` · `SeriesData.standingsNotes`.
  - `scripts/wp-publish.mts` · reads the season's notes for Formula 1.
  - `content/series/f1/standings-notes.json` · new: the 2026 ruling of 3 September with its sources.
  - `wp-theme/paddock/style.css` · 0.1.17: `.pd-st-*` under `.pd-stp`, one column below 1,200 px, the phone's rules at 699 px, names wrapping below 360 px.
  - `wp-theme/paddock/assets/js/paddock.js` · the switch.
  - `wp-theme/preview/f1-standings.html` · new, from the dry run; `blueprint.json` inserts it under Formula 1.
  - `wp-theme/preview/f1.html`, `f1-results.html`, `f1-season.html`, `f1-weekend.html`, `series.html` · regenerated: the Standings links.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.295.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` (re-rendered), `docs/HANDOFF.md`, `IDEAS.md`:
    - #1183's MERGED, UPLOADED and CHECKED evidence, O19 done;
    - O16's OPENED, ANSWERED, PLANNED, BUILT and VERIFIED evidence;
    - IDEAS: dark team colours in Night, Who can still win it early in a season, the bars at 2,560 px, a long name cutting its small number.
    - `docs/HANDOFF.md` keeps its CRLF endings: the records commit 1059facc had turned them to LF, restored here.
- **Answered:** the line reads "next update after Sunday's United States Grand Prix" where the drafts read "race in Austin", since rounds.json's place is a country for some rounds; kept as built on the operator's word ("Keep "next update after Sunday's United States Grand Prix" as built.").
- **Verified:**
  - the dry run's hand count at round 17: 150 points left, six drivers in, Piastri out by 52, 258 for the constructors with Ferrari, McLaren and Red Bull Racing alive; all 11 teams' teammates add up to the constructors' table;
  - on the theme preview (0.1.17): 20 widths from 300 to 2,560 px, Day and Night, no sideways scroll and no name cut; the switch by real clicks at 1,440 and 390 px; both tables without the script; six links to the page clicked; 0 page errors;
  - `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known warnings; `npx vitest run` 282 files, 2,905 tests;
  - theme zip built: 40 files, Version 0.1.17.
- **Test after upload:**
  1. `/series/f1/standings/` on a laptop: Both pressed; the drivers on the left with the dashed line under Norris; Who can still win it and the constructors on the right.
  2. Drivers, then Constructors, then Both: the constructors hide, stand alone full width, come back.
  3. On a phone: Drivers pressed, no Both, short names; Constructors shows the constructors alone.
  4. Piastri's +2, Hadjar's +3 and Gasly's −9; the line under the table links fia.com and formula1.com.
  5. Teammates: "Also Lawson: 14 points in rounds 12 to 14" on Red Bull Racing's card.
  6. The Standings tab and "All 23 →" on `/series/f1/`, and "Full standings →" on `/series/f1/2026/round-17/`, open the page.
- **After the merge:** the upload of 0.1.17; one publish run `--only /series/f1/` (about 145 pages); the check on the site; the operator's test.
- **Review:** one fresh-context Sonnet reader, on the operator's word ("Review now anyway", shown the weekly limit for all models at 95% until 24 Oct 21:00Z).
  - Cost: 236,326 tokens against an estimate of about 100,000; 32 tool calls; about 13 minutes; the code diff only, no browser.
  - Verdict: mergeable after fixes; 0 blockers, 1 should-fix, 7 nits. Probed on the stored data: no NaN or undefined, the hand count, all 11 teams' sums, escaping.
  - Folded: a stored race closes its sprint (the should-fix: 158 left instead of 150 with a sprint result missing); the page written as of what the table counts when the standings lag the results; no second-team sentence for a table without teams; no one named in or out without the season's rounds.
  - Accepted: the Teammates bar a share of the team's total, as drafted; a round without a zone in UTC and an untimed race without the clause, both tested; a long name cutting its small number on a phone (IDEAS).
  - After the fold: 282 files, 2,907 tests; the dry run's 143 pages identical.

## #1183 · 1.0.294 · O19, a follow-up (the earlier sessions two a row, as drafted, each pair one height) · opened 2026-10-22 into `next` on the operator's report ("layout of previous sessions is odd on a weekend overview for a sprint weekend") and their choice of "Two a row, by day" from three drawings; the merge on the word
**Two a row, as drafted.** After the publish, the operator found a sprint weekend's earlier sessions sitting three and one: the cards took as many 340 px columns as fit, where the approved drafts set two. The records of #1181's merge, its publish and the check on the site ride in from the local o19/pages-records.
- **Readers see:** nothing yet; the site is in Coming Soon. After the upload of 0.1.16, a weekend's earlier sessions sit two to a row, a day's two together, each pair the same height; one a row on a phone.
- **Editors get:** nothing.
- **Files (10):**
  - `wp-theme/paddock/style.css` · 0.1.16: `.pd-sc-grid` two columns, one at 699 px and below; `.pd-sc` a column with `.pd-sc-go` at its bottom.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.294.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` (re-rendered), `docs/HANDOFF.md`, `IDEAS.md`:
    - #1181's MERGED, UPLOADED, PUBLISHED and CHECKED evidence;
    - the operator's report, the answer and this fix;
    - a landmine for dispatching the publish workflow from Git Bash;
    - IDEAS: Antonelli's two names on one weekend.
- **Verified:**
  - on the theme preview (0.1.16, round 17): two a row, each pair one height, from 700 to 1,885 px; one a row at 699, 390 and 300 px; no sideways scroll; 0 page errors;
  - `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known warnings; `npx vitest run` 282 files, 2,893 tests;
  - theme zip built: 33 files, Version 0.1.16.
- **Test after upload:**
  1. `/series/f1/2026/round-17/` on a laptop: Practice 1 beside Sprint Qualifying, Sprint beside Qualifying, each pair the same height, its links on one line at the bottom.
  2. The same page on a phone: one card a row.
  3. `/series/f1/2026/round-16/`, a standard weekend: Practice 1 beside Practice 2, Practice 3 beside Qualifying.
- **After the merge:** the upload of 0.1.16; CSS only, so no publish run.
- **Review:** one fresh-context Sonnet reader, on the operator's word (“My 5-hour usage is under 60%: run the fresh-context Sonnet review of #1183.”).
  - Cost: 284,799 tokens against an estimate of 100,000 to 200,000; 94 tool calls; about 19 minutes.
  - Verdict: mergeable after fixes; 0 blockers, 1 should-fix, 4 nits. Measured clean: 33 widths from 300 to 2,560 px in Day and Night, 13 odd cases, rounds 1 to 17 injected into the page.
  - Folded: the handoff's item 8 rewritten (a wrong time, a stale line, the plan's path without its backslashes); the CHANGELOG's "a day's two" made exact (the pairing follows the running order).
  - Accepted: a long name's ellipsis in the 283 to 331 px cards between 1,000 and 1,099 px; at 150% text between 1,000 and 1,013 px, a card's weather up to 6 px past its edge (a wrapping header would move the weather under the title on every phone). Both are IDEAS lines.
  - Checked again at 1,600 px, inside 0.1.15's three-and-one range: two a row.

## #1181 · 1.0.293 · O19, part 2 (Formula 1's weekend pages: the season, each round's Overview, a page per session; Results redrawn) · opened 2026-10-22 into `next` on the operator's "Start O19's PR 2, the weekend pages, built full width from o27/records." and the plan approved in plan mode; the merge on the word
**The weekend pages.** The operator settled them on Paddock Weekend Drafts (version 3) and approved a build in two PRs. Part 1 (#1179) keeps the data, and the backfill filled rounds 6 to 17; this part writes the pages, full width as O27 set. The records of #1180's merge ride in from the local o27/records.
- **Readers see:** nothing yet; the site is in Coming Soon. After the merge, the upload of 0.1.15 and the two publish runs:
  - the season at `/series/f1/2026/`;
  - an Overview for each of the 23 rounds, and a page for each timed session under it;
  - Formula 1's Results as a row for each round in its winner's colour, opening on the weekend's points;
  - links to each weekend from the Overview, Results, the series list and the Calendar.
- **Editors get:** nothing.
- **Files (30):**
  - `lib/wp/weekend.ts`, `lib/wp/weekend.test.ts` · new:
    - the season, Overview and session pages (`weekendPages`);
    - 37 tests on saved data before, during and after a weekend, sprint and standard, 11 of them from the review.
  - `lib/wp/series.ts`, `lib/wp/series.test.ts`:
    - Results redrawn (`resultRow`, `weekendPoints`, `pointsTable`);
    - the weekend links from the tiles, the next and last cards and /series/'s card;
    - the helpers the weekend pages share;
    - ten tests changed: nine that failed on the redraw and the links, rewritten with their guards kept, and one given the next card's link.
  - `lib/wp/render.ts`, `lib/wp/render.test.ts`:
    - `WEEKEND_PAGES` and the season, weekend and session paths;
    - `SeriesData.weekend`, the cancelled rounds' dates and reasons, the drivers' car numbers, a round's country and move;
    - the Calendar's "Weekend page →", with its test.
  - `scripts/wp-publish.mts`:
    - the weekend files read into the series data;
    - the country and the move for each round;
    - the weekend pages written beside the series pages.
  - `wp-theme/paddock/style.css` · 0.1.15: the weekend pages' styles and the Results rows.
  - `wp-theme/paddock/assets/js/paddock.js`:
    - the strip's countdown to the next session;
    - the track's hours ahead of or behind the reader;
    - Pit wall's tooltip;
    - the circuit drawn from `data-pd-map`.
  - `wp-theme/paddock/functions.php` · the slug filter and the rewrite rule that keep `/series/f1/2026/`; from the review, the filter only directly under a series' page, the flush after init.
  - `lib/met-norway.ts`, `lib/met-norway.test.ts` · from the review: a forecast's air from the step nearest the start, and none where MET's steps carry a temperature alone.
  - `content/series/f1/drivers.json` · from the review: Yuki Tsunoda (#22), Racing Bulls' stand-in for Lawson in rounds 12 to 14 (Formula 1's reports; OpenF1's drivers list).
  - `wp-theme/preview/f1-season.html`, `f1-weekend.html`, `f1-session.html` (new), `f1.html`, `f1-results.html`, `series.html`, `calendar.html`, `blueprint.json` · the fixtures from the dry run; the blueprint inserts 2026, round-17 and qualifying.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.293.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` (re-rendered), `docs/HANDOFF.md`, `IDEAS.md`:
    - O19's BUILT, VERIFIED and CHECKED evidence;
    - the records of #1180's merge;
    - the Results line out of IDEAS, the map's turn in.
- **Verified:**
  - `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known warnings; `npx vitest run` 282 files, 2,893 tests (after the review's fold).
  - A dry run from `origin/paddock-data` (e7913e97), WordPress not called: 142 pages, the largest Results at 50,107 bytes; 15 for the Calendar; the seven fixtures byte-identical to it.
  - On the theme preview with 0.1.15, the clock fixed on 22 Oct in Athens:
    - `/series/f1/2026/` resolves as the page "2026", and `/2026-2/` is not found;
    - no sideways scroll at 20 widths from 300 to 2,560 on 7 pages;
    - the circuit drawn;
    - the bar in the reader's time with each session's winner, and "UTC+8 · 5 h ahead of you";
    - Pit wall's tooltip by a real mouse, the keyboard and a tap;
    - every new link followed by a real click;
    - 0 page errors.
  - Checked against Formula 1's and the FIA's reports and race control's messages:
    - round 16, the Bahrain Grand Prix held at Sepang on 4 October, started 93 minutes late behind the safety car; race control suspended the starting procedure during the formation laps, which Formula 1's report calls a red flag, so the page marks the late start only;
    - Monaco's race was red-flagged and restarted, as both reports say; the lap on the page, 68, is race control's. Correction: this entry first said both reports gave lap 68.
  - After the review's fold, on the preview restarted with the new fixtures: every check above again; the round labels on /series/ at their parents' size; the circuit's badges 22 px and its label 12 px at 390 px; the longest tip inside the screen at 300 px; a pinned tip back after hovering another stint, Escape closing it; the hours ahead the same viewed on 22 October and 20 November; the strip's words after the last session; in a throwaway Playground, a 2019 page under /about/ named 2019-2 and a 2026 page under Formula 1 kept.
  - Theme zip built: 33 files (40 entries with its 7 folders), Version 0.1.15. Correction: #1180's entry counted the entries, 40, as files.
- **Test after upload:**
  1. `/series/f1/2026/`, laptop and phone, Day and Night: the tiles in date order; round 16 also at 10–12 April as moved; the Saudi Arabian Grand Prix struck through; a tile opens its weekend.
  2. `/series/f1/2026/round-17/` on a laptop, Night: "Max Verstappen won from pole, and the sprint too"; the bar with each session's time and winner; point at a stint in Pit wall for its laps and pit lap; the circuit in three sector colours; the championship after round 17.
  3. The same page on a phone, Day: the bar wraps; a tap on a stint shows its tooltip; the circuit's numbered badges and its Start / finish label readable; no sideways scroll.
  4. `/series/f1/2026/round-17/qualifying/`: Q1, Q2 and Q3 on a laptop, Q3 alone on a phone.
  5. `/series/f1/2026/round-18/` (Austin, this weekend): Next with the countdown; the sessions by the track's days with the forecast; Follow and Session emails.
  6. `/series/f1/results/`: rows edged in the winner's colour; open one for S, R and Total; See weekend → opens its weekend.
  7. These open the weekend pages:
     - the tiles and cards on `/series/f1/`;
     - Formula 1's Racing this weekend card on `/series/` (from Friday);
     - "Weekend page →" on the Calendar's Formula 1 card.
  8. `/series/f1/2026/round-16/`: the tag "Relocated to Sepang, Malaysia, first set for 10–12 April", and the race card's "Started 93 minutes late".
- **After the merge**, each on the operator's word:
  - the upload of 0.1.15, which carries 0.1.14's full width;
  - the publish runs `--only /series/f1/` and `--only /calendar/`;
  - the check on the site, signed in, at 1440 and 390 px.
- **Review:** one fresh-context Sonnet reader, on the operator's word (“My 5-hour usage is under 60%: run the fresh-context Sonnet review of #1181.”).
  - Cost: 602,640 tokens against an estimate of 350,000 to 500,000; 184 tool calls; about 62 minutes.
  - Verdict: mergeable after fixes; 0 blockers, 10 should-fix, 15 nits.
  - Folded, the should-fix:
    - the labels' size on /series/ (the root class `.pd-wk` shared with them, now `.pd-wkp`);
    - stints that end before they start, neither drawn nor counted;
    - Tsunoda's tyres, with "no data" and "partial" where OpenF1 holds none or part;
    - the championship's title for rounds beyond the next;
    - the forecast's air from the nearest step, and none from a bare temperature;
    - the hours ahead counted at the weekend;
    - the circuit's badges and label scaled to stay readable;
    - the slug filter narrowed to the rewrite rule's pages;
    - the strip's words after the last session;
    - 11 tests, a hostile feed among them.
  - Folded, the nits: the pinned tip, Escape and `role="img"`, the tip and the last lap's label on narrow phones, "Did not start", the dead card count, a credit naming only what a page shows, the flush after init, the empty map frame without the script, "still to run" for a screen reader, the late start on the bar, the dates on one line, the records' counts and the facts' sources.
  - Not changed: no guard in the publisher against a run before 0.1.15 is installed (the order stays upload, then publish; IDEAS); the Calendar cards' round number at 300 to 360 px predates the PR (IDEAS).
  - Found while folding: OpenF1's practices for rounds 12 to 14 put Lawson in Racing Bulls, the roster's team; he drove for Red Bull Racing. The weekend pages take each driver's team from the round's race, sprint or qualifying.

## #1180 · 1.0.292 · O27 (full width: every page we built uses the whole screen) · opened 2026-10-22 into `next` on the operator's "Full width as drawn: the 16 to 64 px gutter, running text kept to a readable line, its own small PR (theme 0.1.14) before O19's PR 2. Plan it." and the plan approved in plan mode; the merge on the word
**The whole screen.** The operator found every page we built stopping at 1,200 px in the middle, 680 px in from each edge on their 2,560 px screen ("i want entire screens' width to be used"). Paddock Full Width drew the pages both ways, and the operator chose full width as drawn, in a small PR of its own before O19's weekend pages so that none is built narrow. The records of #1179's merge, the season's backfill and the operator's order of 22 Oct (pages first) ride in from the local o19/records.
- **Readers see:** nothing yet; the site is in Coming Soon. After the operator's upload of 0.1.14, every page we built runs to a slim gutter, from 16 px on a phone to 64 px on a wide screen, with the logo on the same edge. Phones look exactly as before. A post keeps its column until its drafts; its header and footer follow the gutter.
- **Editors get:** nothing.
- **Files (11):**
  - `wp-theme/paddock/style.css` · 0.1.14:
    - the gutter `clamp(16px, 2.5vw, 64px)`;
    - the hero's, the Calendar's, its pinned bar's, the Agenda's and Results' caps lifted;
    - one rule lifting the home's saved 1,200 px content width (page 5053);
    - the header, its phone search, the live strip, the footer and the Calendar's chip row on the gutter;
    - from the review: the phone rules from 641 to 699 px on the gutter, and the home's lead excerpt kept to 70 characters.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.292.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` (re-rendered):
    - O27 with its decision scan and evidence;
    - three dated lines: the full-width rule, O27 before O19's PR 2 (which moves to 1.0.293 with theme 0.1.15), and the post page's two answers;
    - the order of 22 Oct, with O26 after O18;
    - O19's and O26's needsWord brought up to date;
    - O19's MERGED and BACKFILLED evidence.
  - `docs/plan/rules.md` · § 12 gains "Full width".
  - `docs/HANDOFF.md` · O19's merge and backfill, O27, the order, the 0.1.13 nits' correction.
  - `IDEAS.md` · the post page's line, pages first; the waiting full-width line out.
- **Verified:** on the theme preview with the clock fixed on Thu 22 Oct:
  - 96 of 96 full-page screenshots pixel-identical to 0.1.13's from 320 to 480 px, Day and Night, on 8 views;
  - at 1,440, 1,920 and 2,560 px the logo and the content at 36, 48 and 64 px on every page (before: the logo at 40, 54 and 72, the content at 96 to 680), and the Calendar's pinned bar in Agenda at the same edges;
  - a post's column unchanged, its header and footer on the gutter;
  - at 650 and 699 px, every edge on the gutter (16.25 and 17.47 px);
  - no sideways scroll at 20 widths from 300 to 2,560;
  - `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known warnings; `npx vitest run` 281 files, 2,853 tests.
  - Theme zip built: 40 files, Version 0.1.14.
- **Test after upload:**
  1. `/series/f1/`, `/series/f1/results/`, `/calendar/` (Month, Week, Agenda), `/series/` and the home, on the operator's 2,560 px screen and a laptop, Day and Night: everything runs to about 64 px from the edges (32 to 36 on a laptop), the logo on the same left edge.
  2. `/calendar/` in Agenda, scrolled: the pinned bar lines up with the page.
  3. A phone at 390 px: no change.
  4. A post: its column as before; only its header and footer follow the new margin.
- **After the merge:** the operator's upload of 0.1.14 and the test above. CSS only, so no publish run is needed.
- **Review:** one fresh-context Sonnet reader, on the operator's word: “My 5-hour usage is under 60%: run the fresh-context Sonnet review of #1180.”
  - Cost: 335,000 tokens against an estimate of 250,000 to 350,000; 82 tool calls; about 88 minutes.
  - Verdict: mergeable; 0 blockers, 0 should-fix, 7 nits.
  - Six folded:
    - the phone rules from 641 to 699 px on the gutter, where 16 px no longer matched it (up to 1.47 px off at 699);
    - the home's lead excerpt kept to 70 characters a line;
    - "a post unchanged" corrected to its column;
    - the release note's "every page" made exact;
    - rules.md § 12's title and its "two columns" measure;
    - two stale handoff lines.
  - No change on the seventh: the rule's `.alignwide` half outweighs WordPress's, three classes to two.
  - The reader confirmed, by running it:
    - the home's override wins over WordPress's layout CSS when that CSS comes after the theme's;
    - only the intended measures remain, across 38 widths from 300 to 3,840;
    - no sideways scroll on 8 views at those widths;
    - the phone chip row bleeds exactly;
    - the zip matches the branch.

## #1179 · 1.0.291 · O19, part 1 (the weekend pages' data: OpenF1's session weather, marks and tyres, circuit maps, MET Norway's forecast) · opened 2026-10-22 into `next` on the operator's "The defaults on both pages stand: O19's six and the control room's three. Plan O19's build in plan mode." and the plan approved in plan mode; the merge on the word
**The data first.** The operator settled Formula 1's weekend pages on Paddock Weekend Drafts (version 3) and approved a build in two PRs; this one keeps what the pages will show on the paddock-data branch, so the season backfills while the pages are built. Session 70's records ride in from o24/records: rule 12, the narrowed content law, O25 and O26, the drafts' rounds.
- **Readers see:** nothing; no page changes (rendered from the stored data with this branch and with `next`, 72 of 72 pages keep their hash).
- **Editors get:** nothing.
- **Files (20):**
  - `lib/openf1/weekend.ts`, `lib/openf1/weekend.test.ts` · new: the weather (`weatherSummary`), race control's marks (`sessionMarks`, `trackTimeToUtc`), the tyres (`driverStints`), the pole lap (`poleLap`) and its map (`circuitMap`); tested on OpenF1's own rows from Singapore's Sprint and Monza's race.
  - `lib/met-norway.ts`, `lib/met-norway.test.ts` · new: MET Norway's forecast with its terms' caching (`venueForecast`), the step a session starts in (`stepFor`), the symbol in words (`symbolLabel`).
  - `lib/openf1/types.ts` · `OF1Weather`.
  - `scripts/wp-publish.mts` · `f1Weekend` (the forecasts, the maps, then the sessions, within budget and five minutes, its OpenF1 calls 2.1 s apart, a failure in it leaving the stored files and the run going on), `nearestOpenF1` shared with the classifications, `calendarRounds` keeping the host's key and zone, `--only` with commas.
  - `lib/wp/render.ts`, `lib/wp/render.test.ts` · `CalendarRound.circuit` and `tz`; `onlyFamily` with commas; what a run asks OpenF1 for (`weekendDue`, `mapsDue`, `nextAsk`, `askableAt`, `weekendWhole`, `nearestOpenF1`); all tested.
  - `.github/workflows/wp-publish.yml` · the scheduled default `/calendar/,/series/f1/` (the schedule stays off until launch); the inputs' descriptions.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.291.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` (re-rendered), `docs/HANDOFF.md`, `docs/plan/rules.md`, `CLAUDE.md`, `IDEAS.md` · session 70's records from o24/records (O19's drafts and decisions, rule 12, the content law narrowed, O25 and O26, the IDEAS lines) and O19's evidence for this PR.
- **Verified:** `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known warnings; `npx vitest run` 281 files, 2,853 tests. Two local fetch runs into a copy of paddock-data before the review (WordPress not called): feeds 42 OK; 85 sessions kept (rounds 1 to 17); 12 maps of 17; Austin's and Mexico City's forecasts; the files 193 KB, 173 KB and 27 KB. After the review's fixes: the marks re-derived from OpenF1's race control for six sessions (round 16's race late until 08:33Z, not 07:40Z; Monaco's lap-73 stewards' note no longer a red flag; four as before); one fetch run from an empty weekend store: 12 sessions asked and all 12 whole with no 429, 6 maps, 2 forecasts of 88 steps, 162 s. Rendered from `origin/paddock-data` with this branch and with `next`: 72 of 72 pages with the same hash, before and after the fixes.
- **Test after upload:** none; no theme change.
- **After the merge:** one dispatch with `openf1_max` 60 to backfill the season, on the operator's word.
- **Review:** one fresh-context Sonnet reader on the operator's word (“My 5-hour usage is under 60%: run the fresh-context Sonnet review of #1179.”), 484,750 tokens against an estimate of 250k to 450k, 129 tool calls, about 50 minutes: mergeable after fixes, 0 blockers, 5 should-fix, 8 nits, all folded. Should-fix: this part kept from failing the run, with a null guard; a session that ran late asked again within the hour, with race control's SESSION FINISHED as its end; a start announced twice read at the last time; MET's answer kept three hours and a 304 keeping it unchanged; what to ask decided in `render.ts` and tested. Nits: MET's status logged, refusals held, `compact`; the newest sessions first; the map's gap and end checks, a miss tried again a day later; three marks' edge cases (a red flag lifted, a stewards' note, a row with no words); forecasts by a session's end; humidity as low and high, the weather inside the session's window; comments; tests for the change of clocks, a lap with a gap and MET's change of step. Found while folding: a circuit raced twice took its first round's map (now its latest qualifying); a run's first minute sent 60 OpenF1 calls and lost four sessions of twelve to 429s (now spaced 2.1 s; the shared client, part of the old app, is left as it is).

## #1178 · 1.0.290 · O24 (the Calendar's month changer, A with C, the calendar's follow-ups and clickable series cards) · opened 2026-10-22 into `next` on the operator's "A with C: build it in the Calendar's small PR" and the plan approved in plan mode; the merge on the word
**The month as the headline, with a bar that stays.** The operator asked for an easier month changer in the test of 21 Oct, chose A with C from the drafts of 22 Oct, and asked mid-build for the series list's cards to be clickable; the calendar's follow-ups from the reviews of #1170, #1173 and #1177 ride here, with O23's records (the merge of #1177 and the drafts).
- **Readers see:** nothing yet; the site is in Coming Soon. After the merge, theme 0.1.13 and two publish runs (`--only /calendar/`, `--only /series/f1/`): the Calendar's month as the page's headline, with buttons named for the months either side and a slim bar holding them at the top of the screen once they scroll away, and the Month view fitting the screen under that bar, every event shown; the Series dropdown matching a visit from a series page; race week only in the month that holds today; a race's label cut cleanly; no sideways scroll at 320 px; on /series/, Formula 1's whole card opening its page and the cards racing this weekend opening the Calendar showing their series.
- **Editors get:** nothing.
- **Files (17):**
  - `lib/wp/render.ts`, `lib/wp/render.test.ts` · `calendarMonth`'s top (the heading, the named steps, the controls row) and `MONTH_SHORT`; `bandRace`'s cut; the top's test rewritten for the new markup, the cuts tested.
  - `lib/wp/series.ts`, `lib/wp/series.test.ts` · each Racing this weekend card's link to the Calendar showing its series; its test.
  - `wp-theme/paddock/style.css` · theme 0.1.13: the top's grid and steps, the bar, the wrapping week heading, the cards' stretched links with hover and ring, the header's comment and rem cap.
  - `wp-theme/paddock/assets/js/paddock.js` · `pinBar`; the Series dropdown synced to the page and saved as shown; race week only on the page holding today; Show every series focusing Filters; the visit's hash on every step and Today.
  - `wp-theme/preview/calendar.html`, `wp-theme/preview/series.html` · from the dry runs.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.290.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` (re-rendered), `docs/HANDOFF.md`, `IDEAS.md` · O23 merged and done; the drafts; O24 opened with its scan, its scope grown by the operator's two asks, its evidence; three IDEAS lines out as they ship.
- **Verified:** `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known warnings; `npx vitest run` 279 files, 2,813 tests. Dry runs `--from-ref origin/paddock-data`: `--only /calendar/` 15 pages (/calendar/ and December 2025 to January 2027), `--only /series/f1/` 3 pages; feeds 42 OK. The Playground (theme 0.1.13) with playwright-core, Europe/Athens, the clock on Thu 22 Oct: the top as drawn at 1440 and 390 in Day and Night (the month 54.4 and 36.8 px, "‹ September" and "‹ Sep"); the bar shown past the steps and hidden at the top, 61 px, its links right, Today hidden on a phone, the weekend headings at 61 px under it; the keyboard's yellow ring on each step and Today; no sideways scroll at 18 widths from 300 to 1440 on /calendar/, /calendar/#f1 and /series/; during the F1 visit only F1 ticked, ticking MotoGP ending it with F1 and MotoGP shown and the other 13 stored hidden, kept after a reload, All clearing it; Show every series by keyboard focusing Filters; race week 19 to 25 Oct on the grid and the agenda, none with the clock on 1 Sep; the Month view fitted under the pinned bar (the operator's word): no "+N more" at 1366×768, 1280×800, 1440×780, 1024×768, 1280×720 or 1440×900 signed out (weeks 123 to 159 px), and scrolled to the grid the bar 61 px with the weekday row right under it and the month's last week on screen; signed in (WordPress's 32 px bar height in the page's head) the bar pinned at 32 to 93 px as the grid reaches it, nothing folded but six at 1280×720. /series/ with the clock on Fri 23 Oct 17:45Z, real mouse clicks: Formula 1's card body to /series/f1/, its Results to /series/f1/results/, the links row's empty end and Follow staying (Follow pressed), WRC's card (no page yet) staying, the first weekend card to /calendar/#f1 with the visit on; hover inking the border, the keyboard ringing the card.
- **Test after upload (0.1.13):** the checks in the PR's description; known, not a failure: the other series' cards wait for their pages; signed in at 1280×720, WordPress.com's bar leaves the Month view room for all but six events; on a laptop the bar shows mostly in Agenda, since the Month and Week views fit a laptop window.
- **Review:** one fresh-context Sonnet reader (328,696 tokens against an estimate of 350k to 600k, 82 tool calls, 25 minutes): mergeable after fixes, 0 blockers, 3 should-fix, 9 nits. Should-fix 1: a focused card link kept the site ring's ink box-shadow under the card's ring (black in Day, white in Night); `box-shadow: none` with the outline. Should-fix 2: without `:has()` (Firefox before 121, Safari before 15.4) the card's ring rule drops while the link's `outline: none` stays, leaving no focus indicator; the `outline: none` now sits inside `@supports selector(:has(*))`. Should-fix 3: the record claimed the Month view kept its fit, true only at the two sizes measured; at 1366×768, 1280×800, 1440×780 and 1024×768 the busiest weeks show six "+N more" hiding eleven events where 0.1.12 showed every event; the record corrected, and fitting the month under the pinned bar instead (no "+N more" at any of those sizes, the page scrolling 150 px to the month's last week) put to the operator with the four screens at 1366×768, and chosen: built, the bar's trigger counting WordPress's own bar so it pins as the grid reaches it when signed in. Nits folded: the top's column gap below 900 px (a long month overflowed its box by up to 15 px at 700 to 715 px, the page unmoved); the bar's month on one line (it wrapped to 73 px at 320); the observer's last entry; the gold stripe under the ring; the record's times in UTC with their UTC date; the test list's bar line. Left: text selection on a stretched-link card, the bar's duplicate links (one landmark, by design), September's heading at 300 px (not a target). Re-checked after the folds on the Playground: the link without its own ring and the card ringed, Day and Night; a finished card with its stripe and the ring; the longest months at 700 to 900 px with no overflow; the bar 61 px with "September 2026" at 390, 360 and 320.

## #1177 · 1.0.289 · O23 (no sideways scroll: the series band from 700 to 999 px, the header below 375 px) · opened 2026-10-21 into `next` on the operator's "Fix the series pages' sideways scroll between 700 and 999 px first, in a small PR"; the merge on the word
**Two layout faults, one PR.** Checking O22 on the site found /series/f1/ scrolling sideways between 700 and 999 px, its band's Session emails past the screen's edge; the operator asked for it first, with the header's overflow on narrow phones. O22's records (the merge of #1176, its publish run, the check on the site) ride here.
- **Readers see:** nothing yet; the site is in Coming Soon. With theme 0.1.12 (uploaded before the merge; no publish run, CSS only): Formula 1's page no longer sliding sideways between 700 and 940 px, its round bar shorter beside Follow and Session emails; on phones narrower than 375 px a tighter top bar with a smaller wordmark, Subscribe on the screen.
- **Editors get:** nothing.
- **Files (10):**
  - `wp-theme/paddock/style.css` · theme 0.1.12: the band's title column may narrow (`.pd-sr-ttl { min-width: 0; }`); the header's rule at 374 px and below.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.289.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` (re-rendered), `docs/HANDOFF.md`, `IDEAS.md` · O22 merged, published, checked and done; O23 opened with its scan and evidence; the two overflow lines out of IDEAS (they ship here), the Calendar's own 11 px at 320 in.
- **Verified:** `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known warnings; `npx vitest run` 279 files, 2,812 tests. The Playground (theme 0.1.12 as written) with playwright-core, signed out: no sideways scroll on Home, /series/, /series/f1/ and /series/f1/results/ at 300, 320, 344, 360, 374, 375, 390, 412, 600, 699, 700, 768, 811, 900, 999, 1000, 1280 and 1440 px, Day and Night, no page error; Follow and Session emails 16 px inside the screen from 700 to 999; Subscribe 16 px inside from 300; the magnifier's search bar at 320 spanning the header; Tab reaching Subscribe with its ring inside the screen; 80 full-page screenshots at 375 to 699 and 1000 to 1440 px byte-identical to 0.1.11's. The live site at 320 px signed in (0.1.11): WordPress.com's bar 320 px wide, the page widened to 359 px by the header alone.
- **Test after upload (0.1.12):** the four checks in the PR's description. The operator uploaded 0.1.12 before the merge (its stylesheet stamped 21 Oct ~20:54Z); checked on the site signed in: /series/f1/ at 768 px with no sideways scroll and the buttons inside the band; at 320 px the page 320 wide (359 with 0.1.11), Subscribe and the band's buttons 16 px inside, the wordmark 13.54 px; Home at 360 px 360 wide, the wordmark 17 px. Known, not a failure: the Calendar still scrolls 11 px sideways at 320 px (IDEAS).
- **Review:** one fresh-context Sonnet reader (309,948 tokens against an estimate of 250k to 500k, 103 tool calls, 35 minutes): mergeable after fixes, 0 blockers, 1 should-fix, 7 nits, no code change needed. It reproduced the PR's figures (5 pages at 42 widths from 280 to 1440, Day and Night, next's stylesheet against this one; the gates; the 80 identical screenshots) and found the band's cause by elimination. Should-fix: the records understated the band fix. For Formula 1 the page scrolled from 700 to 940 px and the buttons sat in the margin up to 956, so its band changes from 700 to 956 and is identical from 957; and a longer calendar shortens its bar at wider screens too (NASCAR Cup's 36 rounds: a 1,004 px bar that would have scrolled up to about 1,380 px), seen by giving Formula 1's bar 36 segments. Folded in the CHANGELOG, this entry, the PR's text and the ledger; only Formula 1's page is in the new design, so the test list has no longer calendar to check. Nits folded: the brand's gap 9 to 6 and the wordmark's 17 px from 349 in the records; the ledger's line numbers replaced by selectors; the handoff's numbering. Left for the next theme change, 0.1.12 being uploaded: the comment explaining 12.2vw − 25.5px and the wordmark's cap in rem (IDEAS). No change: below 375 px the menu's and the magnifier's focus rings touch their neighbours but stay whole (IDEAS); at larger text sizes the site scrolls in both versions (IDEAS); outside this PR, /calendar/#f1 at 320 px and the search results page (IDEAS).

## #1176 · 1.0.288 · O22 (the theme fixes from the operator's test, and a countdown on the series cards) · opened 2026-10-21 into `next` on the operator's "fold the countdown into the fixes PR … and start it now"; the merge on the word
**Three theme changes, one PR.** The operator's test of theme 0.1.9 found a click on a tab leaving two lines and the From the blog cards without photos; the operator then asked for the days until each championship's next round on the series list, folded in so one review, one upload and one publish run cover all three. O21's records (the merge of #1175, its publish run, the check on the site, the ledger page) ride here.
- **Readers see:** nothing yet; the site is in Coming Soon. After the merge, theme 0.1.11 and one publish run with `--only /series/f1/`: no outline left by a mouse click (keyboard users keep the yellow ring, inside the tabs and chips); each series page's From the blog cards led by their cover photos; each racing card on /series/ reading the days to its next round beside Next ("in 37 days", "tomorrow"), nothing during its weekend.
- **Editors get:** nothing new to edit; a post's featured image is its card's cover.
- **Files (15):**
  - `wp-theme/paddock/style.css` · theme 0.1.11: the outline only for keyboard focus, the rings inside the tabs and chips, the cover's 16:9 crop, the countdown label.
  - `wp-theme/paddock/functions.php` · `pd_series_posts` leads each card with the post's featured image, linked, out of the tab order.
  - `wp-theme/paddock/assets/js/paddock.js` · `render()` fills each `[data-pd-days]` with the whole days to the round's start, hidden once its weekend is on.
  - `lib/wp/series.ts`, `lib/wp/series.test.ts` · the countdown's slot on each racing card (`data-pd-days`, the round's start date); tests for it, its absence on a finished card, a Sunday race counting to its Sunday.
  - `wp-theme/preview/series.html` · from the dry run, with the six slots.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.288.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` (re-rendered), `docs/HANDOFF.md`, `IDEAS.md` · O21 merged, published, checked and done; O22 opened with its scan and evidence; the countdown idea.
- **Verified:** `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known warnings; `npx vitest run` 279 files, 2,812 tests. Dry run `--only /series/f1/`: /series/ 21,752 bytes with six countdown slots, the Formula 1 pages unchanged. The Playground (theme 0.1.11; its PHP, 8.5.10 by the response header, parsing it) with playwright-core in Europe/Athens: the countdown on Wed 21, Thu 22 and Fri 23 Oct as the PR describes; a mouse click on a tab, a Results row and a chip with no outline, the keyboard's ring on each; the cover 385 by 216 at 1440 and 356 by 200 at 390, loaded, out of the tab order; no sideways scroll on the three pages; no page error.
- **Test after upload (0.1.11):** the four checks in the PR's description; known, not a failure: at 380 px and below the header's Subscribe button runs past the edge (IDEAS).
- **Review:** one fresh-context Sonnet reader (529,928 tokens against an estimate of 200k to 300k, 162 tool calls; it ran the theme in real Chromium and jsdom and axe-core): mergeable after fixes, 0 blockers, 2 should-fix, 6 nits, all folded. Should-fix 1: the tab's keyboard ring was a lone yellow line, 1.35:1 on white in Day, painted over the label's first and last letters (the tabs have no side padding), and the Day and 1440 looks had not been checked; the ring is now two-toned inside the tab (a 3 px ink outline at -3 px over a 6 px yellow inset band) with 8 px of room beside the label and a matching negative margin, checked by keyboard at 1440 and 390 in Day and Night: the label 8 px clear of the band, every label at the same x focused or not. Should-fix 2: the handoff contradicted itself after O21 and never named #1176; rewritten. Nits folded: an unreadable countdown date stays hidden (`! ( n >= 1 )`, jsdom: an empty and a timestamped date hidden, a good one "in 37 days"); the cover wrapped only when an image comes back; the other finished shapes asserted without a slot; the countdown line taken out of IDEAS (it ships here); Files (15); the header's overflow named as known. Re-checked after the folds on the Playground: a mouse click leaves no outline on Home and the Calendar too, the keyboard keeps the ring; the countdown and the cover unchanged.

## #1175 · 1.0.287 · O21 (the series list in round 2's design) · opened 2026-10-21 into `next` on the plan's approval; the merge on the word
**The series list.** The operator asked for `/series/` in round 2's design ("it looks dreadful atm"); it was drafted on The Paddock Drafts v13 to v16, answered and planned. Session 69 built it to the handoff; session 70 checked it in the browser, fixed what that found, wrote the six 2026 champions' notes the full suite required, and greyed Formula 1's unbuilt tabs on the operator's word.
- **Readers see:** nothing yet; the site is in Coming Soon. After the merge, theme 0.1.10 and one publish run with `--only /series/f1/`: `/series/` as round 2 drew it (the championships still racing, then the decided ones in gold with their 2026 champions, each grouped by type; a switch for the series you follow; Racing this weekend), and Formula 1's Standings and Champions tabs greyed until their pages exist.
- **Editors get:** `BUILT` in lib/wp/series.ts, the one list of the pages built in round 2's design beyond each Overview; a series' links and tabs follow it.
- **Files (38):**
  - `lib/wp/series.ts`, `lib/wp/series.test.ts` · `seriesList` with its cards, sections and weekend cards; `weekendFrom`; `dates` for a one-day round; `BUILT` read by the tabs and the standings count; tests for the sections and groups, each card state, the links, escaping, the hidden weekend cards, one-day rounds, the same page all day and the greyed tabs.
  - `lib/wp/render.ts` · `SeriesData` gains `category`, `colour` and `champion`; `seriesIndexPage` removed.
  - `scripts/wp-publish.mts` · meta's category and colour and the season's champion for every series; `/series/` from `seriesList`.
  - `wp-theme/paddock/style.css`, `wp-theme/paddock/assets/js/paddock.js` · theme 0.1.10: the list's styles (Day, Night, four, two and one columns, gold), the chips capped to their row on a phone, the greyed tabs and count; the switch, the chips, the +, `.pd-wk`'s `is-on` and the weekend cards.
  - `wp-theme/preview/series.html` (new, approved with the plan), `wp-theme/preview/blueprint.json`, `wp-theme/preview/f1.html`, `wp-theme/preview/f1-results.html` · the Series page from the dry run, on the Wide template; Formula 1's pages refreshed.
  - `content/series/{f3,indycar,dtm,imsa,gt-world,wsbk}/champions.json` (6) · the 2026 champions, each checked on the series' own site.
  - `content/series/{f3,indycar,dtm,imsa,gt-world,wsbk}/champion-notes.json` (6) · the 2026 notes, from primary pages, two or three sources each.
  - `content/series/{f3,indycar,dtm,imsa,gt-world,wsbk}/record-notes.json` (6) · the lines 2026 made stale (DTM's and WorldSBK's manufacturers' counts, IMSA's Cadillac count and seasons, IndyCar's Palou, Formula 3's and GT World's lines), each with a 2026 source.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.287.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` (re-rendered), `docs/plan/rules.md`, `docs/HANDOFF.md`, `IDEAS.md` · O15 done and O21's evidence; O19's scope with Formula 1's Results redrawn; the operator's theme test in O13, O14 and O15; the rule that every theme upload comes with its test list; the handoffs of sessions 69 and 70; the operator's test items in the Inbox.
- **Verified:** `npx tsc --noEmit` exit 0; `npm run lint` 0 errors, the 2 known warnings; `npx vitest run` 279 files, 2,812 tests after the review's folds (before the champion notes it failed 4: `lib/sitemap-data.test.ts` holds every champions row to a note, and three record notes stated last year's counts). Dry run `--from-ref origin/paddock-data --only /series/f1/`: 3 of 72 pages, `/series/` 21,374 bytes after the review's folds, `/series/f1/` 14,757, `/series/f1/results/` 90,769. The Playground (WordPress 7.1.3, theme 0.1.10) driven by playwright-core 1.63, the clock at 23 Oct 17:45Z in Europe/Athens, at 1440, 1024, 768 and 390 px, Day and Night: no sideways scroll (190 px at 390 before the chips fix), groups in 4, 4, 2 and 1 columns, gold on the nine finished cards, Racing this weekend "3 championships · 23–25 October" with Formula 1, MotoGP and NASCAR Cup reading This weekend; at 1440 and 390 the +, Following, the Endurance chip, the line for nothing followed, a follow kept across a reload and on `/series/f1/`'s Follow, all by the browser's own mouse; Formula 1's pages with Standings and Champions greyed and no link to a page not yet built; no page error on the three pages with the real clock.
- **Test after upload (0.1.10):** the five checks in the PR's description (the list, Racing this weekend, the + and chips, the links, Formula 1's greyed tabs), signed in, laptop and phone, Day and Night; the click outline and the blog covers are the fixes PR's.
- **Review:** one fresh-context Sonnet reader (536,313 tokens against an estimate of 450k to 500k, 125 tool calls, 12 web fetches): mergeable after fixes, 0 blockers, 3 should-fix, 9 nits. Should-fix 1, folded: a result for the first race of a two-race weekend (DTM, WorldSBK) closed the round on the Saturday; a round now closes when the calendar's last race for it has ended, and without a result from the UTC day after (which also folds the nit on American evening races ending after midnight UTC). Should-fix 2, kept as a departure for the operator's word: the other fourteen cards keep their names unlinked, as draft v16 drew every name, because their plain pages were never published and a link would lead nowhere. Should-fix 3: WorldSBK's "first rider to win both the WorldSSP and WorldSBK titles" is the series' own claim, re-read whole at the source (its qualifier only dates the WorldSSP title, 2023); the note now carries that detail. Nits folded: the subtitle trimmed to "Follow the ones you care about." (the Home and the Calendar do not read the follows yet), IndyCar's "nearly every time" and "became", IMSA's drivers' record note sourced, two stale comments, tests for a two-race round, a late race, a Saturday round, escaping, the four-column cap and a wall-clock read. Noted in IDEAS: the script's edge cases, the one-race inference, the greyed text's contrast, the publisher's untested reading. The browser checks and every gate re-run after the folds, all passing.

## #1174 · 1.0.286 · O15 (Formula 1's Results page, and every session of the weekend stored) · opened 2026-10-21 into `next` on the operator's "go"; the merge on the word
**Formula 1's Results, and the weekend's data.** The approved plan put each weekend in its fold as tabs; the page it made outgrew the plan's 500 KB line, the operator chose a page per weekend at `/series/f1/2026/round-17/` with a layout per format, drafted first (O19), and said "go" for this PR as the data and the Results list.
- **Readers see:** nothing yet; the site is in Coming Soon. After the merge, theme 0.1.9 and a publish run: `/series/f1/results/`, a fold a round with its race, the latest open, ten rows then All 22, the Sprint weekend tag, the winner in the team's colour; the Overview's tiles opening their round's fold.
- **Editors get:** every finisher of every series stored; Formula 1's qualifying, practices and sprint qualifying stored a round at a time; the workflow's `openf1_max` input (12 by default; 50 for the season's backfill).
- **Files (21):**
  - `lib/wp/render.ts`, `lib/wp/render.test.ts` · the cut moves to display; `others` on a round; jolpi.ca's qualifying read; `openf1Session`, `carrySessions`, `openf1Wanted`, `withSession`; a lapped car reads Lapped; tests for each.
  - `lib/wp/series.ts`, `lib/wp/series.test.ts` · `seriesResults` and its folds; the review's fixes (a sprint never the race, the season escaped, the names URI-encoded, the hour tests on fake timers); tests.
  - `lib/wp/health.test.ts` · the health check counts races, never a round's other sessions.
  - `scripts/wp-publish.mts`, `.github/workflows/wp-publish.yml` · the qualifying fetch, the OpenF1 step, `--openf1-max` and its input.
  - `wp-theme/paddock/style.css`, `wp-theme/paddock/assets/js/paddock.js` · theme 0.1.9: the folds and the classification; a `#r17` address opens its fold; the next card reads encoded names.
  - `wp-theme/preview/f1-results.html` (new, on the plan's approval), `wp-theme/preview/f1.html`, `wp-theme/preview/blueprint.json` · the Results page and the Overview from a live dry run, for the Playground.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.286; the four reviews written into #1169's, #1170's, #1172's and #1173's entries.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` (re-rendered), `docs/HANDOFF.md`, `IDEAS.md` · O15's evidence and rescope, O19 and O20 opened, O18 rescoped, the order of 21 Oct; the reviews in O13's and O14's evidence; an Inbox line on keeping more than one season.
- **Verified:** `npx vitest run` 279 files, 2,802 tests after the review's fixes; `npx tsc --noEmit` clean; `npm run lint` 0 errors, the 2 known warnings; a live fetch into a scratch copy of paddock-data with `--openf1-max 3`: jolpi.ca qualifying 17 rounds, OpenF1 131 sessions listed and three stored at 22 rows (R17 Sprint Qualifying and Practice 1, R16 Practice 3), every race 22 rows, 109 lapped rows reading Lapped, `/series/f1/results/` 91 KB; the size simulation behind the question (477 KB back-filled, 647 KB by Abu Dhabi); the Playground (theme 0.1.9) with Playwright at 1440 and 390, Day and Night: R17 open with ten rows and All 22, `#r12` and the Overview's R16 tile opening their fold, the next card naming Practice 1 on now, no sideways scroll.
- **Review:** a fresh-context Sonnet reader (461k tokens against an estimate of 300k): merge after fixes, 3 medium and 5 low, all fixed but one: a new season inheriting the old one's sessions (the carry keeps the season's own rounds); OpenF1's capitals stored as names (drivers.json's car numbers, else the name tidied); a throttled /drivers answer storing a "#38" for good (nothing stored while a number stands for a name); jolpi.ca's qualifying keeping half a season on a short answer; no time budget on the OpenF1 step (eight minutes); a one-round "latest first" test; a stale line in IDEAS.md. Noted for O18: a table with no figure column or more than four has no grid. Then a live fetch into a fresh copy of the data branch (`--openf1-max 2`): R17 Sprint Qualifying and Practice 1 stored at 22 rows, 413 stored names with no capitals and no bare numbers, "Nico Hülkenberg" whole.

## #1173 · 1.0.285 · O14 follow-up (each round's race in its month bar) · opened 2026-10-21 into `next` on the operator's "race in each bar"; the merge on the word
**The race in each bar.** The operator asked why the Calendar's month shows no sessions; the drafts drew the month with and without the race, and the operator chose "race in each bar".
- **Readers see:** nothing yet; the site is in Coming Soon. Once theme 0.1.8 is uploaded and the calendar republished: in the month view each event's bar ends with its race and its start in the reader's own time ("F1 · United States GP · Race Sun 22:00"), WRC's with its Power Stage; the week view and the agenda as before.
- **Editors get:** nothing new to edit; the race comes from each series' timetable.
- **Files (13):**
  - `lib/wp/render.ts`, `lib/wp/render.test.ts` · `bandRace`: the round's last timed race, its label and its time in each band; the band test updated, two tests added (the labels, the rally).
  - `wp-theme/paddock/style.css` · theme 0.1.8: `.pd-cal-race`, shown in the month only, weight 600.
  - `wp-theme/preview/calendar.html` · the October page from a dry run (only the race spans differ).
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.285.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` (re-rendered), `docs/HANDOFF.md` · O13 published and checked on the site; O14 merged and published; this follow-up and its change line.
  - `IDEAS.md` · an Inbox line: a one-day bar shows "Rac…" with its time cut.
- **Verified:** `npx vitest run` 279 files, 2,788 tests; `npx tsc --noEmit` clean; `npm run lint` 0 errors, the 2 known warnings; dry run `--from-ref origin/paddock-data --only /calendar/`: 15 pages, 245 of 265 bands with a race, the labels per series checked (Race, Race 2, Feature Race, Sprint Race 2, Race 4h, Power Stage; WRC's stages had read Race and Formula E's finale "Race (London R17) — Season Finale" before the fix); the Playground (WordPress 7.1.3, theme 0.1.8) with Playwright, the clock at 23 Oct 17:45Z in Europe/Athens: October's 20 bars with their race ("F1 · United States GP · Race Sun 22:00", after the clocks change), weight 600, none in the week view or at 390, a one-day bar cutting the time first.
- **Review:** done 21 Oct after the merge, with #1169, #1170 and #1172 (one fresh-context Sonnet reader, 474k tokens): one low, the label cut at the first bracket or em dash only, so a hyphen, an en dash or a colon passes (no stored feed has one); for the calendar follow-up.

## #1172 · 1.0.284 · O13 follow-up (an --only family brings the pages above it) · opened 2026-10-21 into `next` on the operator's "go"; the merge on the word
**Formula 1's page could not be written:** the first publish failed with `create /series/f1/: its parent /series/ does not exist`. The operator chose the fix: the publisher writes the pages above an `--only` family too.
- **Readers see:** nothing; the site is in Coming Soon. After the merge and one publish run: `/series/` as the plain series list, and `/series/f1/` under it.
- **Editors get:** `--only /series/f1/` writes `/series/` and `/series/f1/`, and logs the paths it chose.
- **Files (10):**
  - `lib/wp/render.ts`, `lib/wp/render.test.ts` · `onlyFamily` and two tests.
  - `scripts/wp-publish.mts` · `--only` through `onlyFamily`; a prefix matching nothing still fails the run.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.284.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` (re-rendered) · O13's publish, the failure and this fix.
- **Verified:** `npx vitest run lib/wp` 65 tests; `npx tsc --noEmit` clean; `npm run lint` 0 errors, the 2 known warnings; dry runs: `--only /series/f1/` 2 of 71 pages (`/series/`, `/series/f1/`), `--only /nowhere/` exit 1.
- **Review:** done 21 Oct after the merge, with #1169, #1170 and #1173: no findings (`onlyFamily` is safe by segment, a prefix matching nothing still stops the run, an unmarked parent stays a CONFLICT).

## #1170 · 1.0.283 · O14 (the Calendar tab: one series for the visit, race week in Paddock's yellow) · opened 2026-10-21 into `next` on the operator's "merge then start the O14 calendar tab"; the merge on the word
**The Calendar tab.** The series page's Calendar tab opens `/calendar/#f1`; the Calendar shows that series alone for the visit and marks race week, as the operator asked on 21 October and the drafts showed.
- **Readers see:** nothing yet; the site is in Coming Soon. Once theme 0.1.7 is uploaded and the calendar republished: from a series page, the Calendar with only that series, a notice to show every series again, the Filters tab saying so, the month arrows keeping it; race week tinted yellow with its tag, on a phone heading that weekend.
- **Editors get:** each published chip carries the series' full name (`data-name`).
- **Files (13):**
  - `wp-theme/paddock/assets/js/paddock.js`, `wp-theme/paddock/style.css` · theme 0.1.7: the visit filter (`startVisit`, `endVisit`), the notice, the tab's label, the arrows' hash, race week and its tags.
  - `lib/wp/render.ts`, `lib/wp/render.test.ts` · `data-name` on the chips, escaped; a test.
  - `wp-theme/preview/calendar.html` · the October page from a dry run.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.283.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` (re-rendered), `docs/HANDOFF.md` · O13 merged, O14's evidence.
- **Verified:** `npx vitest run` 279 files, 2,784 tests; `npx tsc --noEmit` clean; `npm run lint` 0 errors, the 2 known warnings; dry run `--only /calendar/`: 15 pages, 15 chips named; the Playground (WordPress 7.1.3, theme 0.1.7) with Playwright, the clock at 23 Oct 17:45Z: `/calendar/#f1` at 1440 Day and Night (Formula 1 alone, the notice, "Filters · F1 only", the arrows and Today with `#f1`, race week 19–25 October tinted and tagged, today boxed), a saved filter untouched, Show every series clearing it all, and at 390 the agenda's This weekend tagged.
- **Review:** done 21 Oct after the merge, with #1169, #1172 and #1173: three low, for the calendar follow-up: during a visit the Series dropdown keeps the reader's own ticks, so its first click saves a hide; a far month tints its own first race week; Show every series drops the focus.

## #1169 · 1.0.282 · O13 (the series pages' frame and Formula 1's Overview, in round 2's design) · opened 2026-10-21 into `next` on the plan's approval; the merge on the word
**The series pages begin.** The operator answered the series drafts (v8 to v11 of The Paddock Drafts) and said "go" for the build's plan: Formula 1's five pages first, one a slot (O13 to O17), the other fourteen series after (O18). This slot writes `/series/f1/` as round 2 drew it, and the frame every series page shares.
- **Readers see:** nothing yet; the site is in Coming Soon. Once theme 0.1.6 is uploaded and the page published: Formula 1's band with the season in a line and a bar of its 23 rounds, Follow (kept on the device) and Session emails; five tabs, each a page of its own; this weekend's round with the session on now or next and the race in their own time, and the last race with its winner and margin; a tile for every round with its circuit and its winner, the cancelled Saudi round struck through; the top ten drivers and the constructors with points bars and wins; the three newest Formula 1 posts; and About.
- **Editors get:** `lib/wp/series.ts`, the series pages' family, with `ROUND2_SERIES` naming the series drawn in round 2's design; a `place` in rounds.json names a round's tile; the theme's `[pd_series_posts]` shortcode lists a category's newest posts by its slug; the theme carries the circuit outlines, named by their circuits.json key.
- **Files (42):**
  - `lib/wp/series.ts`, `lib/wp/series.test.ts` (new) · the band, the tabs and the Overview; 13 tests: the addresses, the band, the round to come, the last race named as rounds.json names it, the tiles' links, the standings' top, escaping, a bad colour and outline key kept out, the shortcode, About, the same page whatever the hour, and a series with no data.
  - `lib/wp/render.ts` · `SeriesData` gains `season`, `about`, `teams` and `cancelled`, `CalendarRound` gains `place` and `outline`, `seriesPath` knows `champions`.
  - `scripts/wp-publish.mts` · rounds.json read once with its cancelled rounds, each round's outline when the theme carries it (a curated venue only from a circuit of that name), overview.md and the teams' colours for the series in round 2's design, which `seriesFamily` writes.
  - `lib/types.ts` · `place` on a round and a cancelled round.
  - `content/series/f1/rounds.json`, `content/series/f1/overview.md` · round 2's 23 tile names and Saudi Arabia's; the Saudi round ruled out for 2026; eleven constructors.
  - `wp-theme/paddock/style.css`, `wp-theme/paddock/assets/js/paddock.js`, `wp-theme/paddock/functions.php`, `wp-theme/paddock/assets/circuits/*.svg` (21, new) · theme 0.1.6: the series styles (Day, Night, phone), the weekend labels, the round card's session on now or next and Live pill, Follow, the posts shortcode, the outlines as masks.
  - `wp-theme/preview/f1.html`, `wp-theme/preview/blueprint.json` · the Overview from a dry run, on the Wide template.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.282.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` (re-rendered), `docs/HANDOFF.md`, `IDEAS.md` · slots O13 to O18 and the change line; the handoff's next steps; two Inbox lines (overview.md's pre-season paragraph; the two venues without an outline). The branch starts from `o12/records`, so #1168's merge and publish records ride here.
- **Verified:** `npx vitest run` 279 files, 2,783 tests; `npx tsc --noEmit` clean; `npm run lint` 0 errors, the 2 known warnings; dry run `--from-ref origin/paddock-data --only /series/f1/`: 1 of 71 pages, `/series/f1/` 14,736 bytes; the Playground (WordPress 7.1.3, theme 0.1.6) with Playwright, the clock at 23 Oct 17:45Z, 1440 and 390 px, Day and Night: "round 18 this weekend", "Practice 1 · on now" with the Live pill, the race in the reader's time, 23 tiles with outlines on 21 and Saudi Arabia struck, the names whole on a phone, Follow kept across a reload, the posts shortcode listing the preview's post, no horizontal scroll; the one console error is core's interactivity module, on every page.
- **Review:** after the merge (the 5-hour window stood at 83%), done 21 Oct with #1170, #1172 and #1173 (one fresh-context Sonnet reader, 474k tokens against an estimate of 200k): one medium, a sprint weekend's Saturday counting the Sprint as the round's race (the run count, the last-race card, the tile and the wins), and three low (the hour test could not fail, a session name holding the list's separators, the season unescaped); all four fixed in O15.

## #1168 · 1.0.281 · O12 follow-up (the month on one screen, the Filters tab, the review's fixes) · opened 2026-10-21 into `next` on the operator's four asks of 20 October; the merge on the word
**The Calendar, after the first look.** The operator asked for the whole month on a laptop screen without scrolling, the series on wide cards beside the round's number, the championship in a contrasting colour, two cards to a row, and "A filters tab, where you can tick checkboxes for championships in a series drop down and then in a session drop down choose to tick practice qualifying and/or race". The review of #1167, which came in after its merge, is folded in.
- **Readers see:** nothing yet; the site is in Coming Soon. Once theme 0.1.5 is uploaded and the calendar republished: the month whole on a laptop, events only, "+N more" where a day is full, a click opening the week; the cards naming their series in capitals and sitting two to a row; a Filters tab with a Series and a Sessions dropdown, kept on the device; past sessions greyed but readable; Formula E's São Paulo round at the Anhembi Sambadrome Circuit and IndyCar's Portland, Markham and Washington rounds with their hosts.
- **Editors get:** `sessionKind` in the publisher decides Practice, Qualifying or Race for every session (the bracketed event name ignored); the publisher stops on an unknown argument, a flag without its value, an `--only` that matches nothing, or a week of more than twelve overlapping rounds; a `cancelled` round in rounds.json draws nothing.
- **Files (17):**
  - `lib/wp/render.ts`, `lib/wp/render.test.ts` · `sessionKind` and `data-kind` in place of `isKeySession` and `data-key`; the chips without the follow switch; the arrows' labels; the twelve-row cap; the card's day escaped; tests for the kinds, the cap and a golden hash.
  - `scripts/wp-publish.mts` · arguments checked, `--only` failing closed, cancelled rounds skipped, rounds read through the content bundle.
  - `wp-theme/paddock/assets/js/paddock.js`, `wp-theme/paddock/style.css` · theme 0.1.5: the month sized to the window with "+N more", the week click, the Filters tab, the cards, the review's fixes; the calendar's styles folded into one block.
  - `wp-theme/preview/calendar.html` · the October page regenerated from a dry run.
  - `content/series/formula-e/rounds.json`, `content/series/indycar/rounds.json` · four curated hosts.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.281.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` (re-rendered), `docs/HANDOFF.md`, `IDEAS.md` · #1167 merged and published (the branch's first commit); O12's follow-up evidence and change line; the review's leftovers.
- **Verified:** `npx vitest run` 278 files, 2,770 tests; `npx tsc --noEmit` clean; `npm run lint` 0 errors, the 2 known warnings; fresh-fetch dry runs, 42 feeds OK, 15 calendar pages, the curated hosts on the pages; `--only /calender/`, `--only` alone and `--onlt` exit 1; Playground with Playwright: October whole at 1440×790 and 1920×950, "+N more" at 1366×650 opening its week, the week click, two cards a row with the series word inside the band in Day and Night, the Filters tab (one dropdown open, F1 and Practice unticked, counts 3 → 2, None and All, Escape, kept across a reload with the view), the phone in New York at 390 px, the UTC grid without JavaScript, the Home unchanged, no console error.
- **Review:** a fresh-context Sonnet reader: merge after fixes (2 medium, 8 low). Fixed before the merge: the controls row on a phone and between 700 and 1040 px (F3, F5), past weekends after a filter change (F1), Week view's rows (F2), the remembered view (F4), the twelve-row throw replaced by a clamp (F6), a stale comment (F8), the "+N more" label and the refit after the fonts (F10 and a note). Noted: the curated hosts outside circuits.json (F7), names no feed sends that would fall to Race (F9).

## #1167 · 1.0.280 · O12 (the Calendar: round 2's Calendar on the theme, written by the publisher) · opened 2026-10-20 into `next` on the plan's approval; the merge on the word
**The Calendar.** The operator approved the Calendar's draft ("the plan is good") and the plan: the publisher writes one page a month in round 2's design, laid out in UTC, and the theme moves every session to the reader's own day and time.
- **Readers see:** nothing yet; the site is in Coming Soon. Once published and the theme uploaded: `/calendar/` and a page a month, round 2's month grid on a desktop and its weekend cards on a phone, every session on the reader's own day and time, today boxed, the past greyed, round 2's clock-change note, Month, Week and Agenda, and the series followed remembered on the device.
- **Editors get:** the calendar is written by the publisher, never by hand; chip labels and order live in each series' `meta.json` (`shortName`, `order`); a round whose name misleads the venue resolver gets a curated `venue` in its rounds.json, shown as written; `--only /calendar/` (and the workflow's `only` input) publishes one family of pages.
- **Files (38):**
  - `lib/wp/render.ts`, `lib/wp/render.test.ts` · `calendarMonthPages` and its tests replace the 30-day `calendarPage` and its test; `CalendarEntry.location`, `Page.template`, the hash counting a named template.
  - `scripts/wp-publish.mts` · rounds and venues from content (no fetch), chips from meta, the template through the REST API, `--only`.
  - `lib/types.ts` · `SeriesMeta.shortName`, `order` (optional).
  - `wp-theme/paddock/assets/js/paddock.js`, `style.css`, `theme.json`, `templates/page-wide.html` (new) · theme 0.1.3: the calendar's script and styles, the Wide page template, Night's live pill.
  - `wp-theme/preview/calendar.html` (new), `blueprint.json` · the Playground builds `/calendar/`.
  - `.github/workflows/wp-publish.yml` · the `only` input, `/calendar/` by default; the schedule stays off.
  - `content/series/*/meta.json` (15) · `shortName`, `order`. `content/series/motogp/rounds.json`, `content/series/nascar-cup/rounds.json`, `content/series/nascar-cup/sessions.json` · seven curated venues; round 19 the eero 400.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.280.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md`, `docs/HANDOFF.md`, `IDEAS.md` · O11 merged; O12 opened and built; the venue lines settled.
- **Verified:** `npx vitest run` 278 files, 2,768 tests; `npx tsc --noEmit` clean; `npm run lint` 0 errors, the 2 known warnings; a fresh-fetch dry run, 42 feeds OK, 15 calendar pages; Playground with Playwright in Europe/Athens and America/New_York (sessions on the reader's day, the clock note, chips kept across a reload, the views, the phone's agenda, the UTC page without JavaScript, the Home unchanged, no console or PHP error); every venue read by eye, the curated ones checked against their sources.
- **Review:** a fresh-context Sonnet reader, running at the merge's word.

## #1166 · 1.0.279 · O11 (the Paddock theme: a child of Twenty Twenty-Five carrying round 2) · opened 2026-10-20 into `next` on the operator's "go" after the plan's approval; the merge on the word
**The theme.** After trying Ollie and Twenty Twenty-Five on the private site, the operator judged that neither came close to round 2 and said go on a theme of our own on top of Twenty Twenty-Five. The branch also carries session 69's records.
- **Readers see:** nothing yet; the WordPress site is still private (Coming Soon). There, signed in: round 2's look, Night following the device, the header with Subscribe, the footer with Buy me a coffee, the phone's Calendar · Home · Learn bar, and the home (page 5053, the front page) with times in the reader's zone.
- **Editors get:** design changes live in `wp-theme/paddock/` and reach the site as a zip uploaded by the operator; nothing is to be changed in WordPress's design editor, which would override the theme's files.
- **Files (28):**
  - `wp-theme/paddock/theme.json`, `style.css`, `functions.php`, `parts/header.html`, `parts/footer.html`, `templates/front-page.html`, `assets/js/paddock.js`, `assets/fonts/` (two Archivo woff2 files and OFL.txt), `screenshot.png` · new: the theme.
  - `wp-theme/preview/blueprint.json`, `home.html`, `f1.html`, `post.html`, `post-excerpt.txt`, `media/` (two stand-in photos) · new: the Playground preview.
  - `.gitignore` · the theme zip.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · O10's merge and O11 opened and built; two dated changes (the design passes; the theme of our own).
  - `docs/HANDOFF.md` · the session's pickup, brought up to date twice. `IDEAS.md` · six Inbox lines, five from the feeds and one from the site.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json`, `docs/pull-requests.md` · 1.0.279.
- **Verified:** `theme.json` parses; `node --check` passes on the script; Playground (CLI 3.1.57) serves the home with no PHP warning; Playwright at 1440 and 390 px, Day and Night, against round 2; the private site signed in at 390 px after the operator's upload. After the operator's first look (theme 0.1.1: the search's focus ring, the header between 600 and 1023 px, the home's frozen clock): Playwright in a fresh context, Subscribe on one line and no sideways scroll at fourteen widths, the ring square in Day and Night, Next turning Live under Playwright's clock, the preview pin ignored on a non-local host.
- **Review:** a fresh-context Sonnet reader (424k tokens, 108 tool calls): merge after fixes, with one high (search dead below 860 px), three medium (the countdown never hid; the hero button's text at 2.85:1; hook attributes the block editor would reject) and thirteen low. All four and eleven of the lows fixed in theme 0.1.2 and checked in Playground; L6 (the Night live pill at 3.91:1, round 2's own colour) waits for the operator; L12 (the preview command) recorded in the handoff with WordPress pinned to 7.1.3.

## #1165 · 1.0.278 · O10 (the publisher: standings, results and calendars to WordPress) · opened 2026-10-20 into `next` on “build go” for the COST-3 brief’s plan; the merge on the word
**The publisher.** The operator closed Cloudflare and Supabase on 20 October and moved the site to WordPress.com Personal; the blog, the standings, the results and the calendar stay. GitHub Actions runs the production fetchers the old loader ran, keeps what they return as JSON on the `paddock-data` branch (a commit only on change) and writes about sixty finished pages through the WordPress REST API. A failed or short feed keeps its last committed data and shows as STALE on /status/. No feed’s page is ever written from an empty fetch, and a page the publisher did not write is never overwritten.
- **Readers see:** nothing yet. The workflow runs only from the default branch, which waits for the word, and the WordPress site does not exist yet. Once both are in place: /calendar/, /series/, /status/ and each series’ page, standings, results and calendar, times in UTC and Athens time. The release notes carry one line.
- **Editors get:** nothing in the old designer. On WordPress the publisher’s pages are machine-written (a hand edit is overwritten at the next change); a page made by hand at one of its addresses is left alone and reported.
- **Files (17):**
  - `lib/wp/render.ts` · new: the payloads as tables, the calendar through the site’s weekend grouping, the pages as block markup with every feed string escaped, the marker (with the page’s own address) and the sync plan.
  - `lib/wp/health.ts` · new: the stale rule, the short-results rule and the /status/ page.
  - `lib/wp/render.test.ts`, `lib/wp/health.test.ts` · new: 38 tests over the shapes, the escaping, the time zones, the stale and short-results rules and the page ownership.
  - `scripts/wp-publish.mts` · new: fetch, keep, render, publish; `--dry-run --out`, `--data`, `--from-ref`, `--test-page`.
  - `scripts/wp-backup.mts` · new: the weekly copy of the published posts, the published hand-made pages and the media list; nothing unpublished, as the branch is public.
  - `.github/workflows/wp-publish.yml` · new: cron `13,43 * * * *`, dispatch with three modes, one issue per outage, the data committed even when publishing fails.
  - `.github/workflows/wp-backup.yml` · new: Sundays; one concurrency group with the publisher.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · slot O10 and two dated changes (the change of direction; the slot).
  - `IDEAS.md` · five Inbox lines (venue-local times possible from circuits.json, IMSA’s crew names, GitHub’s 60-day rule, an issue for a feed STALE for days, a last dump before the database is deleted).
  - `docs/HANDOFF.md` · the session’s pickup.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.278 (1.0.277 is #1163’s, still open).
  - `docs/pull-requests.md` · this entry.
- **Verified (after the folds):**
  - `npx tsc --noEmit` → exit 0; eslint on the six code files → exit 0; `npx vitest run lib/wp lib/design/plan-ledger.test.ts` → 44 passed. The ten new cases fail on the code before the folds.
  - A dry run with live fetches before the review: 42 of 42 feeds OK and 60 pages in about a minute. A second run changed one data file (F1’s results, from a label edit made in between) and no other. The pages were read in a browser.
  - Against a local stand-in for the REST API that renames the top-level slug “status”, as WordPress does when a file holds it:
    - the first publish created 59 pages, left a hand-written /calendar/ alone and reported /status/ as moved (exit 1, as designed), and NLS’s empty answer that run kept the stored results as STALE;
    - the second created nothing (61 pages, one status page) and still reported the move.
  - `--test-page` passed its five checks every run, the marker’s address included.
  - The backup against the stand-in kept only the published, unprotected post (a draft, a private and a password-protected one left out, no password field) and the media list from the public view. It exits 0 three runs out of three; a wrong password gives exit 1 and “HTTP 401”.
  - `--from-ref` rendered the 60 pages from stored data with the statuses that run recorded.
  - UNVERIFIED until the site exists: Basic auth with an application password on WordPress.com, which documents its application passwords only for the OAuth2 password grant. The live test page is the proof. Also the first CI dry run’s times on Node 22 (the tests ran on Node 24).
- **Review:** a fresh-context Sonnet reviewer, 336k tokens. **MERGEABLE AFTER FIXES**, every blocking and should-fix item folded:
  - B1: the backup no longer copies drafts, private or protected posts to the public data branch.
  - S1: a carried-over feature race keeps its number.
  - S2: a sprint weekend is dated by its race.
  - S3: a short results answer (fewer rounds or races than stored) is STALE.
  - S4: the data commits even when publishing fails.
  - S5: an IndyCar race outside the schedule stays apart.
  - S6: a page WordPress renames is found again, not created every run.
  - NITs folded: N1 (secrets on one step), N2 (`ls-remote`), N3 (/status/ by the day), N4 (`--from-ref` keeps the recorded statuses), N5 (no series, no run), N7 (undated rounds last on the page), N8 (the marker anchored), N11 (a line for pages under a hand-made parent).
  - NITs left: N6 (an issue when a feed stays STALE for days, an Inbox line), N9 (the rest of the page-builder tests), N10 (the times on Node 22).

## #1162 · 1.0.276 · B6 (F1’s teams named as formula1.com names them) · opened 2026-10-13 into `next` on the operator’s “find open items, do them” and the plan’s approval; the merge on the word
**F1’s teams named as formula1.com names them.** jolpi.ca names four 2026 teams by older names (Red Bull, RB F1 Team, Alpine F1 Team, Cadillac F1 Team); formula1.com, the roster and OpenF1 print Red Bull Racing, Racing Bulls, Alpine and Cadillac, and the Racing Bulls rows linked to no team page. A curated map per season is applied where jolpi.ca’s current season is parsed, so every surface agrees.
- **Readers see:** after the deploy and the loader’s next run, the F1 standings, results, home and chart name all eleven teams as formula1.com does, and the Racing Bulls drivers link to their team page; the release notes carry one line.
- **Editors get:** nothing.
- **Files (15):**
  - `content/series/f1/team-names.json` · new: jolpi.ca’s name against formula1.com’s, per season.
  - `lib/series-content.ts` · `loadTeamNames()` and `officialTeamName()`.
  - `lib/standings/f1.ts`, `lib/results/f1.ts` · the payload’s and each race’s season pick the names.
  - `lib/standings/f1.test.ts`, `lib/results/f1.test.ts` · a 2026 payload renamed, a 2025 one untouched, every 2026 name with a chart colour.
  - `components/LazySeasonTrendChart.tsx` · the four new names share the old names’ colours; `F1_TEAM_COLORS` exported for the test.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · slot B6 and its dated change.
  - `IDEAS.md` · the Inbox line of 13 October marked as taken.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.276.
  - `docs/pull-requests.md` · this entry.
- **Verified:** `npx vitest run lib/standings lib/results components` → 87 files, 754 tests passed (with the constructors’ rename removed, the new case fails); `npx tsc --noEmit` → exit 0; eslint on the six changed files → exit 0; `DATA_SOURCE=db npm run cf:build` → exit 0. UNVERIFIED until the deploy and one loader run: the live tables.
- **Review:** on the operator’s word: a fresh-context review, or the merge without one.

## #1161 · 1.0.275 · X17 (the cleanup, PR 3) · opened 2026-10-13 into `next` on the operator’s “find open items, do them”; the slot needs no word; the merge on the word
**The decoder’s headshots named, the social pages’ canonicals.** The census of 7 October found 19 pages with an image lacking a description, every one an F1 qualifying or sprint-qualifying page: the qualifying decoder’s driver headshots carried an empty `alt`, and each now names its driver. /social and /social/threads, indexable and without a canonical, now name their own address. The ledger also records O2 done and O3’s loader runs so far.
- **Readers see:** nothing; screen readers hear the driver’s name on each headshot; the release notes carry one line.
- **Editors get:** nothing.
- **Files (10):**
  - `components/f1/QualifyingDecoder.tsx` · the headshots’ `alt` names the driver, with the reason beside it.
  - `app/(app)/social/page.tsx`, `app/(app)/social/threads/page.tsx` · `alternates.canonical`, each its own address.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · X17’s evidence; O2 done (the compressed car loads and renders in the live replay); O3’s loader runs so far and the census issue #1157 closed.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.275.
  - `docs/pull-requests.md` · this entry.
- **Verified:** `npx tsc --noEmit` → exit 0; eslint on the three files → exit 0; `npx vitest run components/f1 lib/design/plan-ledger.test.ts "app/(app)/changelog"` → 4 files, 30 tests passed. UNVERIFIED until the deploy: the live canonicals and the next census.
- **Review:** none, on the operator’s word (13 October): three lines of code.

## #1160 · 1.0.274 · records (session 68 closed) · opened 2026-10-13 into `next` on the operator’s “go” to close the day’s records; the merge on the word
**Session 68 closed.** The state of 13 October in the repo: the handoff’s LATEST section (the robots’ bill and its cause, the two Cloudflare rules and the edit still owed, Supabase’s quotas, what went live with the daily merge and what waits in next, the landmines learned), the ledger’s evidence for every merge and the deploy, B4 done on the live check, slot O8 planned with the operator’s 60-second window, and seven Inbox lines.
- **Readers see:** nothing; the release notes carry one line.
- **Editors get:** nothing.
- **Files (9):**
  - `docs/HANDOFF.md` · the LATEST section for 13 October; the section of the 9th no longer marked LATEST.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · B4 done; the evidence of PF5, O6, N1, B5 and O7; slot O8 planned and its dated change.
  - `IDEAS.md` · seven Inbox lines (the light rebuild asked and not chosen, the rule’s exemptions, the sitemap’s 403, the team names, the lookup-skipping pair, a budget alert, the parsers per call), with the line of 10 October this branch already carried.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.274.
  - `docs/pull-requests.md` · this entry.
- **Verified:** `npx vitest run lib/design/plan-ledger.test.ts "app/(app)/changelog"` → 3 files, 28 tests passed (the ledger canonical, every scope hash matching, the plan rendered).
- **Review:** none, on the operator’s word (13 October): records only, no code.

## #1159 · 1.0.273 · O7 (a long browser cache for the script files) · opened 2026-10-13 into `next` on the operator’s “go” on E of the cost plan; the merge on the word
**A long browser cache for the script files.** The script and style files under `/_next/static/` were served with Cloudflare Static Assets’ default (`max-age=0, must-revalidate`), so every page view asked again for each one, and each of those requests counts against the 10 million included. Their names carry a hash of their content, so `public/_headers` now gives them a year’s immutable cache, as OpenNext’s caching guide recommends; Cloudflare applies the file to static assets only.
- **Readers see:** pages a little faster on repeat visits; the release notes carry one line.
- **Editors get:** nothing.
- **Files (8):**
  - `public/_headers` · new: `/_next/static/*` with `Cache-Control: public,max-age=31536000,immutable`.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · slot O7 and its dated change.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.273.
  - `docs/pull-requests.md` · this entry.
- **Verified:** `npm run cf:build` → exit 0, `.open-next/assets/_headers` holds the rule; `npx vitest run lib/design/plan-ledger.test.ts "app/(app)/changelog"` → 3 files, 28 tests passed. The local `wrangler dev` answered a script file with `Cache-Control: no-store`, its own local behaviour. UNVERIFIED until the daily deploy: a live script file answering the new header.
- **Review:** none, on the operator’s word (13 October): two lines of configuration, the rule OpenNext’s caching guide recommends, touching only files whose names change with every build.

## #1156 · 1.0.272 · B5 (the weekend page never shows the sprint as the race) · opened 2026-10-11 into `next` on the operator’s “dont just have f1 on jolpica, have openf1 as backup” and the plan’s approval in plan mode; narrowed on the operator’s “go” after its review (13 October); the merge on the word
**The weekend page never shows the sprint as the race.** On 11 October, while jolpi.ca still lacked Singapore’s race, the weekend page showed the sprint’s classification under the Grand Prix’s name. F1’s sprints are now marked in the weekend pool and a lone sprint is never returned for a race session. The PR first carried OpenF1 as F1’s backup; its review found that unsafe (a partial jolpi.ca read would count races twice, team changes went to the old team, the trigger missed races), so on the operator’s word the backup and the trigger were dropped and the manual paths stand: the loader run by hand once jolpi.ca has the race, a correction file for a wrong source.
- **Readers see:** on an F1 weekend whose race result is not in yet, the race session shows no classification instead of the sprint’s; the release notes carry one line.
- **Editors get:** nothing.
- **Files (9):**
  - `lib/results/session-classification.ts` · F1’s sprints marked “· Sprint” in the weekend pool; a lone sprint never returned for a race session.
  - `lib/results/session-classification.test.ts` · its case: a race session gets nothing from a lone sprint, a sprint session keeps it, and with both the right one each.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · slot B5, narrowed, and its two dated changes.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.272.
  - `docs/pull-requests.md` · this entry.
- **Verified:** after the narrowing, `npx vitest run --maxWorkers=4` → 276 files, 2,717 tests passed; `npx tsc --noEmit` → exit 0; eslint on the two changed files → exit 0; no code still names the dropped backup (`git grep` for its symbols). The reviewer verified the sprint fix on real data: the race session gets nothing while the race is absent, the sprint session keeps its sprint.
- **Review:** a fresh-context Sonnet reviewer (2026-10-13, 435,539 tokens) on the full backup: no blocker; four should-fix, all in the backup and the trigger: a partial jolpi.ca read (one page refused) made rounds look missing and added their points again (Antonelli 340 → 355 in its probe), with the standings asking jolpi.ca 19 times instead of 9; a driver who changed team was credited to the old one, and OpenF1 spells 4 of 11 team names differently; the trigger missed a race a reader’s visit warmed first; the release note called a community feed “official”. Eight nits, all in the dropped code but one (a sprint’s provisional note, moot without the backup). Resolution: the operator’s “go” to drop the backup and the trigger (kept in the branch’s history at cf52d57c) and keep the sprint fix the reviewer verified.

## #1155 · 1.0.271 · B4 (F1’s standings without the Monaco appeal counted twice) · opened 2026-10-11 into `next` on the operator’s “go” after the standings check, ahead of the order as a wrong fact (rule 11); the merge on the word
**F1’s standings without the Monaco appeal counted twice.** The standings check of 11 October found five drivers and four teams wrong on the F1 standings tab and the home’s championship box (Gasly 32 for 41, Piastri 130 for 128, Hadjar 99 for 96, Lawson 71 for 69, Lindblad 40 for 38): a correction file from 4 September added the Court of Appeal’s Monaco decision on top of jolpi.ca, which now carries it itself. Both correction files are deleted, as their notes asked.
- **Readers see:** the five drivers’ and four teams’ official totals on the F1 standings and the home’s championship box; the release notes carry one line.
- **Editors get:** nothing.
- **Files (13):**
  - `content/series/f1/standings-overrides.json`, `content/series/f1/results-overrides.json` · deleted (an absent file reads as no overrides).
  - `tests/f1-overrides-integrity.test.ts` · the results suite’s deleted-file case, as its standings suite already had (the operator’s choice).
  - `lib/standings/overrides.test.ts` · the fixture’s comment in the past tense.
  - `lib/types.ts`, `lib/standings/overrides.ts` · the `pointsDelta` docblocks: a delta holds only until upstream carries the correction (the review’s second nit).
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · slot B4 and its dated change.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.271.
  - `docs/pull-requests.md` · this entry.
- **Verified:** `npx vitest run` → 275 files, 2,705 tests passed; `npx vitest run tests/f1-overrides-integrity.test.ts lib/standings/overrides.test.ts` → 2 files, 11 passed; `npx tsc --noEmit` → exit 0; `npm run lockfile:check` → exit 0; prod’s `standing_current` (read-only) holds the five official totals the page shows once the deltas are gone. After the review’s fold: `npx vitest run tests/f1-overrides-integrity.test.ts lib/standings lib/design/plan-ledger.test.ts "app/(app)/changelog"` → 20 files, 196 passed; `npx tsc --noEmit` → exit 0. UNVERIFIED until the daily deploy: the live table.
- **Review:** a fresh-context Sonnet reviewer (2026-10-13, 354,552 tokens): no blocker, no should-fix. It confirmed the premise against jolpi.ca (round 6 equals the deleted block; after the deletion the table equals jolpi.ca’s round-17 standings) and that prod stops double counting at the deploy, since the correction applied at read time. Two nits, both folded: the records’ Singapore wording dated, with the totals the page must show after the deploy (Piastri 138, Hadjar 97, Lawson 75, Gasly 41, Lindblad 38), and the `pointsDelta` docblocks.

## #1154 · 1.0.270 · PF5 (one design snapshot) · opened 2026-10-11 into `next` on the operator’s “go” for PF5’s plan and its approval in plan mode (10 October); the merge on the word
**One design snapshot.** Supabase’s gateway logged 342,037 calls in a day, 89% of them on the designer’s tables: twelve loaders each read their own table once a minute per isolate, about 19,000 times a day each. They now share one read of the application row with every design table embedded (no migration: each references `application(key)`), once a minute per isolate. Per-request reads stay, so a publish still shows on the next render. The scope narrowed with the plan’s approval: the cross-isolate cache with a tag waits for a week’s numbers.
- **Readers see:** nothing; the release notes carry one line.
- **Editors get:** nothing; a design save shows on its own isolate at once and on the others within the minute, as before.
- **Files (36):**
  - `lib/design/snapshot.ts` · new: one read of the application row with the design tables embedded, once a minute per isolate, shared by loaders that ask together; a failure never kept; a save’s reset outranks a read under way; no render waits on it longer than 3 s; a failure logged at most once a minute.
  - `lib/design/appearance.ts`, `application.ts`, `themes.ts`, `settings.ts`, `text.ts`, `search-hints.ts`, `authz.ts`, `shortcuts.ts`, `build-options.ts`, `definitions.ts`, `lists.ts`, `page-frame.tsx` · the twelve loaders read their rows from the snapshot; their own memos go; each `reset…Memo()` clears the snapshot.
  - `lib/design/pages.ts` · `destinationsFromRows()`, the destinations’ loop, shared by the per-request read and the snapshot.
  - `lib/design/snapshot.test.ts` · new, 11 cases: one read, the minute memo, failures, a save during a read (twice), a read that never answers, the columns held to the parsers and to `supabase/migrations`, rows the old filters left out, a list entry naming a code page.
  - `lib/design/appearance.test.ts`, `application.test.ts`, `authz.test.ts`, `build-options.test.ts`, `definitions.test.ts`, `lists.test.ts`, `page-frame.test.ts`, `search-hints.test.ts`, `settings.test.ts`, `shortcuts.test.ts`, `text.test.ts`, `themes.test.ts` · their mocks answer the snapshot’s read; `live-page.test.ts` stubs the snapshot (it counts the page’s own reads).
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · PF5 started, its narrowed scope and its dated change.
  - `IDEAS.md` · five Inbox lines: the deferred cache, the page embed narrowed for bytes, the Security Advisor’s two warnings, a hydration warning seen on `next` in development.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.270.
  - `docs/pull-requests.md` · this entry.
- **Verified:** `npx vitest run` → 276 files, 2,717 tests passed; `npx vitest run lib/design/snapshot.test.ts` → 7 passed; `npx tsc --noEmit` → exit 0; eslint on the changed files → exit 0; `npm run lockfile:check` → exit 0. Locally (local Supabase, `next dev`, six pages on `next` and on the branch): design-table reads 65 → 9, all gateway reads 93 → 38; header, navigation, footer, meta tags and `<html>` attributes identical; the bodies identical but for live data that changed between runs; the home’s screenshot the same once hydrated. `npx wrangler deploy --dry-run` → Total Upload 40,687.56 KiB / gzip 8,883.36 KiB, 62% of 64 MiB (over the local build of 27 Aug; UNVERIFIED for this PR’s own build). UNVERIFIED until the daily deploy: the minute-cached tables near zero in the gateway logs, `application` at about one read per isolate-minute. The calls fall, the bytes do not: egress is read on Supabase’s usage page after the deploy. After the review’s fold: `npx vitest run --maxWorkers=4` → 276 files, 2,721 tests passed; `npx tsc --noEmit` → exit 0; eslint on the two changed files → exit 0.
- **Review:** a fresh-context Sonnet reviewer (2026-10-13, 443,290 tokens): no blocker; the twelve loaders byte-identical to `next`’s on a shared dataset (13 requests against 1). Should-fix, all folded: the shared read had no deadline (on workerd a read started by a request that answered first never settled and held every later render in the isolate; each render now gives up after 3 s and the next reads afresh); one unknown column fails the read for every loader (a test holds the columns to `supabase/migrations`, the rule beside `SNAPSHOT_SELECT`, a failure logged at most once a minute); the bytes do not fall (34,339 B in 14 reads against 34,625 B in one; said here, the embed’s narrowing an Inbox line); two guards no test pinned (two cases). Nits: 18 routes clear the snapshot, not 20 (corrected); two citations added; the parsers re-run per call, about 145 µs a render (NOTED, not done). After the fold, each of four mutants (the save guard, the row-page filter, the deadline, an unmigrated column) fails `lib/design/snapshot.test.ts`.

## #1153 · 1.0.269 · N1 (notifications reach the old subscribers again) · opened 2026-10-10 into `next` on the operator’s “go”, ahead of the order under rule 11 (notifications reached no one); the merge on the word
**Notifications reach the old subscribers again.** All five push subscriptions in prod were made from May to July under the key that left with the Vercel account, and every send to them fails (403 from FCM, 400 from Apple). The old restore path only re-subscribed a browser holding no subscription, so these never healed. On a visit with permission already granted, a subscription made under another key is now dropped on the server and in the browser and replaced silently under the current key; after this is live, the dead entries go from the store.
- **Readers see:** on devices that turned notifications on before August, notifications start arriving again after their next visit, with no new prompt; nothing else.
- **Editors get:** nothing.
- **Files (9):**
  - `lib/pushClient.ts` · `hasStaleKey()`; `restorePushSubscription()` replaces a stale subscription, and leaves it for the next visit when signed out, offline or on a server error; `subscribeSilently()` shared by both restore paths, its rollback now also when the register call never arrives.
  - `lib/pushClient.test.ts` · six new cases: a stale key replaced without the opt-in flag (the old subscription first), a current key kept, a stale key left alone while signed out, replaced when the row is another account’s, the intent kept when the new subscribe throws, the rollback when the register call never arrives; the signed-out status corrected to 404.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · slot N1 and its dated change.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.269.
  - `docs/pull-requests.md` · this entry.
- **Verified:** `npx vitest run lib/design/plan-ledger.test.ts "app/(app)/changelog" lib/pushClient.test.ts` → 4 files, 44 tests passed (the push client’s 16, six of them new); the two new cases for the rollback and signed out fail on the pre-fold code (2 failed | 14 passed); `npx tsc --noEmit` → exit 0; eslint on the two files → exit 0; `npm run lockfile:check` → exit 0. UNVERIFIED until the daily deploy: a device of the five holds a subscription under the current key after its next visit and receives a test push (a real browser with a stale subscription cannot be staged locally).
- **Review:** a fresh-context Sonnet reviewer (review-1153.md, 304,487 tokens): no blocker; should-fix: a register call that never arrives skipped the rollback, so the browser kept a subscription the server never got (rolled back now); a signed-out visit dropped a stale subscription it could not replace (now left for a signed-in visit; a 403, the row another account’s, goes on); the opt-in flag set after the browser’s unsubscribe, so a page closed in between never healed (set before now); nits: two mutants survived the tests (now caught: the order of unsubscribe and subscribe, the intent after a failed subscribe), a stale-key device removed from another device or turned off offline is re-enrolled (an accepted default in the ledger), a browser misreporting its key would churn, “the opt-in flag predates it” inverted, 401 where the middleware answers 404, the key change cited at 0.255.1 only (0.255.2 added; the reviewer’s 0.256.0 is the About page), one `/api/push/status` call per page load on a subscribed device (accepted: environment reads only). All folded in before the merge. NOTED (not done): a page closed between the register call and its answer; a browser misreporting its key; turning notifications off while offline leaves the browser subscribed (`unsubscribeFromPush`, before this PR).

## #1152 · 1.0.268 · O6 (fewer log lines) · opened 2026-10-10 into `next` on the operator’s “c - find why so many logs, remove as much as possible if possible” and “go”; the merge on the word
**Fewer log lines.** Supabase’s log rows are 89% the designer’s reads at each page build, which only PF5 removes (it moves up to right after this slot). On the Worker, most events were Cloudflare’s automatic records of the page-tag cache’s calls, and most code lines were one notification re-sent every minute to five devices that answer 403 or 400. Invocation logs go off, every line the code writes stays and an uncaught exception now writes one of its own; the scheduled jobs log only failures; the notification job re-queues a batch only for a failure that may not repeat, and deletes nothing on a 403.
- **Readers see:** nothing; a device that cannot receive a notification is no longer tried again every minute.
- **Editors get:** nothing.
- **Files (13):**
  - `wrangler.jsonc` · `observability.logs`: `enabled: true` and `invocation_logs: false`, the reason beside it.
  - `worker.ts` · an uncaught exception writes its own line (method and path); a scheduled job logs only a failed run.
  - `lib/push.ts` · a failed send reports `transient` (no status, 429, 5xx); 400 and 403 neither gone nor transient (RFC 8292 §4.2).
  - `app/api/cron/notify/route.ts` · re-queue only on a transient failure, through `shouldRetryAfterTotalFailure` given the transient count; `errored` in the response.
  - `lib/notify-ledger.ts` · the predicate’s doc says which caller counts what.
  - `lib/push.test.ts` · five cases: the failure kinds and an endpoint off the allowlist.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · slot O6 and two dated changes (O6; the designer kept and PF5 moved up).
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.268.
  - `docs/pull-requests.md` · this entry.
- **Verified:** `npx vitest run lib/design/plan-ledger.test.ts "app/(app)/changelog" lib/push.test.ts lib/notify-ledger.test.ts` → 5 files, 47 tests passed; `npx tsc --noEmit` → exit 0; eslint on the five code files → exit 0; `npm run lockfile:check` → exit 0; `npx wrangler deploy --dry-run` accepts the setting, Total Upload 40,687.56 KiB / gzip 8,883.36 KiB, 62% of 64 MiB (over the local build of 27 Aug; UNVERIFIED for this PR’s own build). UNVERIFIED until the daily deploy: the dashboard’s Workers Logs without invocation records and with the code’s own lines, no success lines, and a failed push logged once per notification.
- **Review:** a fresh-context Sonnet reviewer (review-1152.md, 332,986 tokens): blocker: the branch conflicted with `next` after #1151 (next merged in at 987f5c60, union-resolved); should-fix: the trade-off understated, since what Cloudflare keeps without invocation logs is unverified (`worker.ts` now logs an uncaught exception itself; a run killed for CPU or memory leaves no line, accepted), `logs.enabled` left to the API (written out), a `wrangler tail` sample cannot show the effect (the acceptance reads the dashboard’s Workers Logs), the re-queue rule untested (the route calls the tested predicate with the transient count; the route’s own wiring has no test); nits: web-push’s validation errors count as transient (noted in the code), “Files” undercounted, the acceptance named hook tests, “five of six devices” (five), an off-allowlist case added. All folded in before the merge. NOTED (not done): betting-notify and notify-blog still retry a 400 or 403 (they count every non-gone failure).

## #1151 · 1.0.267 · O5 (the four public views made private) · opened 2026-10-10 into `next` on the operator’s “go go go, fix data exposure first”; the database change applied on “apply o5-views” at 12:53:32Z; the merge on the word
**The four public views made private.** The cost plan’s database check found the four views in `public` running with their owner’s rights and granting `anon` and `authenticated` every privilege, so the project’s public key could read them through the Data API, the betting balances included, and write through `league_leaderboard` (a view of one table, which Postgres can update). They now run with the caller’s rights and the two public roles hold nothing on them; the site reads them on the server through the service role and sees no change. The change is live in the database already; this PR records it.
- **Readers see:** nothing; the release notes carry one line.
- **Editors get:** nothing.
- **Files (9):**
  - `supabase/migrations/20261010120000_views_private.sql` · new: `security_invoker = on` on the four views, `revoke all … from anon, authenticated`.
  - `supabase/README.md` · every new view in `public` with `security_invoker = on` and a revoke from `anon` and `authenticated`.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · slot O5, done, and its dated change.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.267.
  - `docs/pull-requests.md` · this entry.
- **Verified:** rehearsed inside `begin … rollback` through the Management API (as the service role 14, 344, 1,373 and 5 rows before and after; the two public roles read none; prod unchanged afterwards); applied at 12:53:32Z and read back (the same counts; `has_table_privilege` false for `anon` and `authenticated` on all four; `security_invoker=on` on all four, and they are every view in `public`; `heatmap_element_stats`, named by the Advisor on 7 October, no longer exists); `npx vitest run lib/design/plan-ledger.test.ts "app/(app)/changelog"` → 3 files, 28 tests passed; `npm run lockfile:check` → exit 0.
- **Review:** a fresh-context Sonnet reviewer (review-1151.md, 282,854 tokens): no blocker; should-fix: `heatmap_element_stats`, named by the Advisor on 7 October, absent from the migration with no reason recorded (it no longer exists on prod: 42P01, and the four are every view in `public`); nits: the standings pages’ 200 could not fail as a check (the service-role reads are the check), “Files” undercounted, “Readers see” without the release line, the exposure was also a write through `league_leaderboard`, and nothing stopped the next view repeating it (now a rule in `supabase/README.md`). All folded in before the merge. Noted, not done: a tamper check of `league_member` against the bets’ outcomes, offered to the operator.

## #1150 · 1.0.266 · records (sessions 66 to 68, into next) · opened 2026-10-08 into `next` on the operator’s order for session 68 (“One records PR from records/session-67-close into next, which closes #1145”); the merge on the word
**Sessions 66 to 68’s records.** Records only, no code: #1145 (session 66’s close), which targeted `main` and cannot merge there under the ruleset, folded in; session 67’s handoff and session 68’s LATEST section; O4 done in the ledger, O2 and O3 live with the checks each still owes (#1126 closed itself on 8 Oct); #1149’s entry and this one; the operator’s rule of 9 October, how we pick what to finish (rules.md § 11). `next` was merged in first (7d1a02e8), every conflict resolved by union.
- **Readers see:** nothing; the release notes carry one line.
- **Editors get:** nothing.
- **Files (11):**
  - `docs/HANDOFF.md` · session 66’s LATEST section (from #1145), session 67’s, and session 68’s, whose order follows the new rule.
  - `docs/plan/rules.md`, `CLAUDE.md` · group 11, how we pick what to finish (the order, what may go first, new items), on the operator’s “rule. go”; the session’s end sorts the Inbox by it.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · O4 done; O2 and O3 live; session 66’s two dated changes (from #1145) beside next’s five, and the rule’s dated line of 9 Oct; X17’s evidence (from #1145).
  - `docs/pull-requests.md` · #1145’s entry and #1144’s landing line (from #1145); #1149’s entry and this one.
  - `SCHEDULE.md` · session 66’s line for #1144’s landing (from #1145).
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio: #1145’s 1.0.262 entries kept in their place, this PR’s 1.0.266.
- **Verified:** `npx vitest run lib/design/plan-ledger.test.ts "app/(app)/changelog"` → 3 files, 28 tests passed; `npm run lockfile:check` → exit 0; `node .claude/hooks/test.mjs` → 93 passed, 0 failed; `node docs/plan/render-ledger.mjs` → 91 slots; no conflict markers left; no code file in the diff against `next`.
- **Review:** a fresh-context Sonnet reviewer in two runs (review-1150.md). The first, stopped by the operator on the 8th, found the union merge (every section and entry of both parents present once, no ledger change lost, components-programme.md identical to its render), every git and gh fact, and the tests clean. The second (279,848 tokens): no blocker; should-fix: this PR’s description silent on the rule of 9 Oct, the handoff’s “stopped here” block stale after 9 Oct, the landing lines missing from #1146 to #1148 and #1145 still said to merge; nits: a line citation into the handoff that this PR shifts, the old “live first” lines without a pointer to their correction, O4’s open check missing from the handoff, session-only point numbers, two times, the Singapore drafts unplaced in the order, CLAUDE.md’s wording and #1145’s second dated line. All folded in before the merge.

## #1149 · 1.0.265 · the daily merge of 8 October (next into main) · opened by the operator 2026-10-08 as session 68’s daily-merge step; merged by the operator at 12:12:18Z with a merge commit, 613e33b9; prod on 1.0.265 at 12:18:42Z
**The first daily merge.** `next` into `main`, the day’s only deploy under O4: #1146 (O2), #1147 (O3) and #1148 (O4) went live together. Before it, the operator set Cloudflare’s deploy command to `npm run deploy:cf` and the build watch paths, and checked the build token’s storage right; the cleanup’s marker was set to the live build `5XT7GwG74-J8v3eCU8E2k`. The `from-next` check passed in 4 s, and the ruleset left only “Create a merge commit”.
- **Readers see:** the 3D car in the F1 qualifying replay at a ninth of its old size; nothing else (the rest is behind the scenes).
- **Editors get:** nothing.
- **Files (76 changed):** the three pull requests’ files, each listed in #1146’s, #1147’s and #1148’s entries.
- **Verified:** Workers Builds: motorsport → success at 12:18:42Z on 613e33b9 (parents 78dc66e6 and 6d98a980); `/changelog` lists 1.0.265 (12:19:17Z, cache MISS); the home page carries the build `rGWQ5oZgY8tBM62WVNuwd`; `npx wrangler r2 bucket lifecycle list paddock-inc-cache` lists `keep-live-2026-10-08-5XT7GwG74-J8v3eCU8E2k` (expire after 1 day), and the marker names `rGWQ5oZgY8tBM62WVNuwd`. UNVERIFIED: the single cache fill in the build log (not read).
- **Review:** none of its own: a release of three reviewed pull requests.

## #1148 · 1.0.265 · O4 (one deploy a day, as the foundation) · opened 2026-10-08 into `next` on the operator’s “Ok, so only I merge and i can do so once a day? Build as ledger slot O4, GO!”, on session 67’s point 4 proposal; squash-merged into next 2026-10-08 11:48:28Z as 6d98a980; live 12:18:42Z with the daily merge #1149
**Only the operator merges into main, and each deploy keeps only the live cache.** The operator’s rule of 7 October (at most one deploy a day, through `next`) lived only in memory. Claude’s push guard now refuses every way Claude could put a change on `main`: a pull request not based on `next`, a merge of one whose base is not `next`, merges, branch writes and ruleset edits through `gh api`, and pushes to main. It reads a command the way a shell does, so a commit message naming those commands passes, while a command after a heredoc, behind a wrapper or inside a nested script is still read. A check on GitHub, `from-next`, fails any pull request into `main` that is not this repository’s `next`; the ruleset on `main` that requires it is created once this is in `next`. Each deploy is now OpenNext’s own deploy: the new build’s cache is filled once, before going live, and the previous build’s cache folder is marked for deletion a day later. Session 67 had read the dashboard’s command as “live first, cache second”; in fact a plain `wrangler deploy` hands off to OpenNext’s deploy (wrangler 4.114.0, `wrangler-dist/cli.js:296662-296685, 296742`), so that command fills the cache twice, before going live and again after.
- **Readers see:** nothing on the page; changes reach the site once a day, and each deploy fills the page cache once instead of twice.
- **Editors get:** nothing.
- **Files (4 code and config, 4 trio, 5 records):**
  - `.claude/hooks/push-guard.mjs` · reads commands as a shell does (heredoc bodies, quotes, wrappers, nested scripts); refuses PRs and base edits off `next`, merges of PRs whose base is not `next` (each looked up through `gh pr view`, 8 s for all lookups), merges, branch writes and ruleset or protection edits through `gh api`, pushes to main (refspec, `git -C`/`-c`, `--all`, `--mirror`, a plain push on main) and force pushes.
  - `.claude/hooks/test.mjs` · 62 new cases, 93 pass; a scratch checkout on `main` and one on a branch for the plain push.
  - `.github/workflows/main-from-next.yml` · new: the job `from-next` fails a pull request into `main` whose head is not this repository’s `next` (ref and repository both, read through `env:`).
  - `scripts/keep-live-cache.mts` · new: after the deploy, a one-day expiry rule for the previous build’s folder, the marker `keep-live/live-build.txt` names the new build, keep-live rules older than three days removed; no bucket listing; `--dry-run` writes nothing.
  - `package.json`, `package-lock.json`, `CHANGELOG.md`, `RELEASES.md` · the trio, 1.0.265; `package.json` also: `deploy:cf` is `opennextjs-cloudflare deploy --cacheChunkSize 5` then the keep-live cleanup, and `deploy` runs `cf:build` then `deploy:cf`.
  - `CLAUDE.md`, `CONTRIBUTING.md` · the laws on pushing and deploying (the daily merge a merge commit, never a squash); two branches, no preview copies, PRs into `next`; GitHub enforces where `main`’s changes come from, Claude’s guard who merges.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md`, `docs/pull-requests.md` · slot O4, its two dated changes (the slot; the merge commit), its evidence’s correction and defaults; this entry.
- **Verified:** `node .claude/hooks/test.mjs` → 93 passed, 0 failed (44 of the new cases fail against the first draft, run from a copy); two real lookups through `gh`: `gh pr merge 1145 --squash` refused (“#1145 targets main”), `gh pr merge 1148 --merge` exit 0; `npx tsc --noEmit` → exit 0; `npx eslint scripts/keep-live-cache.mts` → exit 0; `npx vitest run lib/design/plan-ledger.test.ts "app/(app)/changelog"` → 3 files, 28 tests passed; `npm run lockfile:check` → exit 0; `npx opennextjs-cloudflare deploy --help` lists `--cacheChunkSize`; `npx tsx scripts/keep-live-cache.mts --dry-run` against the real bucket → “live build SFKun9yZTSJc3anxrp231; previous (none recorded) … dry run, nothing written.”; no build or check on the branch (`gh pr checks 1148`: none). UNVERIFIED until the first daily merge with the new deploy command: one cache fill in the build log, the keep-live rule for the previous build, the marker naming the new build. UNVERIFIED: the hand-off line in the live build log of 7ca4d086 (the API read was refused).
- **Review:** a fresh-context Sonnet reviewer (review-1148.md, 307,834 tokens): one blocker, eight should-fix, three nits, all folded in before the merge. The blocker: the guard read only the text before a heredoc, so Claude Code’s usual commit form followed by `&& gh pr merge` passed. Should-fix: commands behind wrappers and in nested scripts; only the first command of each kind checked, and the number taken from anywhere; `gh api`’s other doors (branch merges, ref writes, GraphQL, ruleset deletion); the push rules reading raw text (false refusals) and missing `git -C`, `--all` and a plain push on main; the docs calling the ruleset in force and the guard GitHub’s; the daily merge’s method unstated (a squash makes the next day’s merge conflict, reproduced in a scratch repository); the double cache fill; base flags hidden by punctuation. Nits: no time limit on the lookup, wrangler’s colour codes and a bad marker in the keep-live script, the tests’ gaps. Noted, not done: the lookup stand-in `PUSH_GUARD_PR_BASE` stays an environment variable, which the hook reads only from Claude Code’s own environment; the guard follows `cd` in the order commands appear, not into subshells.

## #1147 · 1.0.264 · O3 (the freshness check’s false alarm, and the loader’s schedule) · opened 2026-10-08 into `next` on the operator’s “GO on 1 and 2”, after session 67’s point 3 diagnosis; squash-merged into next 2026-10-08 10:15:12Z as 6d16849a; live 2026-10-08 12:18:42Z with the daily merge #1149
**The false stale-data alarm, and quieter minutes for the loader.** Issue #1126 (and #1072 before it) said the site’s data had gone stale while it was arriving: freshness run 37735116980 found the newest snapshot 2.5 h old and failed only on the row tier’s `session-result:f1:2026:16:bahrain-gp-practice-1` at 144.0 h. A session result is captured once, in the 6 hours after its session ends, so its age measured the calendar. The row tier now skips `session-result:` keys; the two writers of `source_run` are `standings:<slug>` (recurring) and `session-result:` (one-time, from the warm-sessions cron and the by-hand backfill). The loader’s schedule moves from `*/20` to `7,27,47`, off the start of the hour that GitHub names its high-load time; its runs a day are counted for a week after the daily merge (measured at `*/20`: 181 scheduled runs from 8 September to 8 October, about 6 a day).
- **Readers see:** nothing on the page; the stale-data issue stops opening after every F1 weekend, and #1126 closes itself on the first green scheduled check after the merge.
- **Editors get:** nothing.
- **Files (2 code and config, 4 trio, 3 records):**
  - `scripts/check-data-freshness.mts` · the row tier skips `session-result:` keys and calls its sources “recurring”; the threshold’s comment carries the measured gaps (7.9 h between scheduled runs, 14.4 h between successful ones).
  - `.github/workflows/warm-live-data.yml` · cron `7,27,47`, the measured cadence and GitHub’s words beside it.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.264.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md`, `docs/pull-requests.md` · slot O3, its dated change (with the audit’s point 7, an API map), this entry.
- **Verified:** `npx tsc --noEmit` → exit 0; `npx eslint scripts/check-data-freshness.mts` → exit 0; `npx vitest run lib/design/plan-ledger.test.ts` 6 passed; `npx vitest run "app/(app)/changelog"` 22 passed; `npm run lockfile:check` → exit 0; the fixed check run once against the live data (2 queries): “row tier: 10 recurring sources; oldest OK load standings:f1 — 6.1 h old … OK: data is arriving.”, exit 0.
- **Review:** a fresh-context Sonnet reviewer (o3-review.md, 296,473 tokens): FIX FIRST on the records and one comment, the code, the cron, the ledger and the versions right; its offline probe reproduced run 37735116980 (old text: exit 1 at 144.0 h; new: exit 0, 10 recurring sources; a standings key 13 h stale still exits 1). Both gaps folded in before the merge: this entry, and the threshold comment’s gaps. Noted, not done: the newest-300 window spans about 10 hours if the loader ever runs three times an hour, so one stale series could slip out of it; the designer’s Loads panel (lib/design/data.ts:177) marks session results stale after 65 minutes.

## #1146 · 1.0.263 · O2 (session 67’s cleanup) · opened 2026-10-07 into `next`, the first PR under the one-deploy-a-day rule, on the operator’s words “delete testing. i am the last say.”, “keep the lightest”, “1. yes 2. yes 3. yes” and “A”; squash-merged into next 2026-10-07 12:06:50Z as e1c864f5; live 2026-10-08 12:18:42Z with the daily merge #1149
**Session 67’s cleanup.** Removes what the audit of 7 October found dead and gives the replay a lighter car. The setups of the three preview Workers (`wrangler.testing.jsonc`, `wrangler.paris.jsonc`, `wrangler.panagiotis.jsonc`; the Workers are gone from Cloudflare, the testing one deleted with `wrangler delete` before this PR) with their nine npm commands, and `scripts/sync-worker-secrets.mts` with `secrets:sync`, which only served them. 48 docs (D1–D52 of the Session 67 page less D2, D26, D27 and D47, which other docs build on) and the root `ONBOARDING.md` pointer, with README’s link to it. The onboard replay’s car, 2,890 KB → 319 KB (meshopt, 12 parts, 40,558 triangles, the same 4.458 × 1.782 × 1.077 dimensions), its `ATTRIBUTION.md` recording the change as CC BY 4.0 asks; the service worker skips `public/models`, so the car still reaches only readers who open the replay. Instructions for the deleted copies corrected in `docs/perf-handoff.md` and `docs/launch-checklist.md`.
- **Readers see:** the 3D car in the F1 qualifying replay at a ninth of its old size, the same shape; nothing else.
- **Editors get:** nothing.
- **Files (16 changed, 53 deleted):**
  - `app/serwist/[path]/route.ts` · `globIgnores` with Serwist’s default entry and `public/models/**/*`, the reason beside it.
  - `public/models/f1-2022/car.glb`, `public/models/f1-2022/ATTRIBUTION.md` · the compressed car; the change recorded.
  - `lib/analytics/cloudflare.ts`, `scripts/seo-census.mts` · a comment and a usage line stop naming the deleted Workers.
  - `wrangler.testing.jsonc`, `wrangler.paris.jsonc`, `wrangler.panagiotis.jsonc`, `scripts/sync-worker-secrets.mts`, `ONBOARDING.md` · deleted.
  - 48 files under `docs/` · deleted (the Session 67 page’s D-list less D2, D26, D27 and D47).
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.263; `package.json` also loses the ten commands.
  - `CLAUDE.md`, `README.md` · the command list without `deploy:testing`; the dead link removed.
  - `docs/perf-handoff.md`, `docs/launch-checklist.md` · instructions for the deleted copies corrected.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md`, `docs/pull-requests.md` · slot O2, its two dated changes, this entry.
- **Verified:** `npx tsc --noEmit` → 0 errors; eslint on the changed code files → 0; `npx vitest run lib/design/plan-ledger.test.ts` 6 passed; `npx vitest run "app/(app)/changelog"` 22 passed; Serwist’s own `getManifest` over `public/**/*`: 71 files with the car before, 69 without it after; the car drawn beside the old one with three.js’s loader and meshopt decoder, identical, the same bounding box; no Cloudflare build on the PR’s commit (0 check runs after 60 s). UNVERIFIED inside the site: the decoder’s 3D view needs session data the local database lacks; to confirm after the daily deploy, open an F1 qualifying page’s decoder and pick two drivers.
- **Review:** a fresh-context Sonnet reviewer (o2-review.md, 238,124 tokens): FIX FIRST with no code defect and five gaps, all folded in before the merge: the car fitting the 2 MiB precache cap and reaching every reader (the operator chose A, skip `public/models`), stale instructions in `docs/perf-handoff.md` and `docs/launch-checklist.md`, “52 docs” in the ledger’s change line (48), this entry, and the in-site check stated as UNVERIFIED.

## #1145 · 1.0.262 · records (session 66’s close) · opened 2026-10-07 on the operator’s “Yes, write it now”; never merged: it targeted main, which the ruleset of 8 Oct closes to all but next; folded into #1150 and closed when #1150 is in next
**Session 66’s close.** Records only, no code: the handoff’s LATEST section (the next session’s order, what shipped, the decisions of the 7th, the costs to watch, the living ledger page, the landmines); #1144’s landing and its audit on prod with the census’s first results file; X17’s evidence and a dated line for the operator’s order; schedule item 27; the trio at 1.0.262.
- **Readers see:** nothing; the release notes carry one line.
- **Editors get:** nothing new.
- **Files (9):** docs/HANDOFF.md (the LATEST section); docs/pull-requests.md (#1144’s landing, this entry); docs/plan/ledger.json and docs/plan/components-programme.md (X17’s evidence; two dated lines of 7 Oct: the order, and at most one deploy a day, the second added by 29bea7af); SCHEDULE.md (item 27); CHANGELOG.md, RELEASES.md, package.json, package-lock.json (the trio, 1.0.262).
- **Verified:** node docs/plan/render-ledger.mjs → 88 slots; lib/design/plan-ledger.test.ts 6 green; no code file in the diff.
- **Review:** a fresh-context Sonnet reviewer: FIX FIRST on the records only (a false sentence on the reviews, this entry’s missing Files line, the PR body’s why), folded; it also found issue #1126 (the site’s data stale since 2 October), now first in the handoff. It never merged: its content reaches next with #1150.

## #1144 · 1.0.261 · X17, PR 2 (the cleanup’s decision-free remainder) · opened 2026-10-07 on the operator’s choice “Finish the search cleanup” (“I build it, test it, put it live and check it”); squash-merged 2026-10-07 08:10:42Z as 78dc66e6; prod on 1.0.261 at 08:14:22Z
**The cleanup’s decision-free remainder.** Four parts. The census keeps its results file: `.github/workflows/seo-census.yml` uploaded the hidden `.seo-census` folder, which `actions/upload-artifact` skips by default, so no run had kept its per-page table; the step sets `include-hidden-files: true` (the input read from the action’s own `action.yml` at v7). Canonicals on two of the four live, indexable pages outside the census: `/information/map` and `/teams/<slug>` answered “index, follow” on prod with no canonical and are not in the sitemap; their base metadata names their own address (`findTeamBySlug` matches exactly; `/contribute` and `/feedback` are noindex). `/social` and `/social/threads` are the other two: indexable in the page registry (lib/design/page-registry.ts), “index, follow” on prod, no canonical, outside the sitemap; noted for X17’s next PR. The author photos on the blog bylines, the authors index and the author pages had an empty `alt`, the accessibility rule since the name stands beside each photo, but counted as missing by the census and Seobility; they carry the name and `aria-hidden="true"`, so screen readers hear exactly what they heard before. The calendar’s older deep link `/calendar?s=<series>`, still written by the series pages and their tabs and answered noindex with a canonical to `/calendar`, is kept from crawlers in `app/robots.ts` as R15 did for the filter addresses; `app/robots.test.ts` follows the intended change (R15 had listed `/calendar?s=f1` as allowed) and guards `/calendar?series=`, `/calendar?sessions=` and another page’s `?s=` from the new rule.
- **Readers see:** nothing on the page; search engines get one clear address for the circuit map and every team page, see the authors’ names on their photos, and stop crawling the calendar’s duplicate addresses.
- **Editors get:** nothing new; the weekly census now keeps its per-page table as a download, so a flagged page can be named.
- **Files (8 code, 4 trio, 5 records):**
  - `.github/workflows/seo-census.yml` · `include-hidden-files: true` on the upload, with the reason.
  - `app/(app)/information/map/page.tsx`, `app/(app)/teams/[slug]/page.tsx` · the canonical, the page’s own path.
  - `app/(app)/authors/[slug]/page.tsx`, `app/(app)/authors/page.tsx`, `components/blog/PostHeader.tsx` · the author photo’s `alt` the author’s name, with `aria-hidden="true"`.
  - `app/robots.ts`, `app/robots.test.ts` · `/calendar?s=` disallowed, the reason beside it; the test’s expected list, a blocked case and a guard case.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.261.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md`, `docs/pull-requests.md`, `SCHEDULE.md`, `IDEAS.md` · X17’s evidence and brief for PR 2; the operator’s two decisions of the 7th as dated change lines; #1143’s landing and audit; this entry; schedule items 25 and 26; two notes in the Inbox (the sitemap’s weekend family 988 against 1,002, from the data; a stale comment in the team route).
- **Verified:** `npx tsc --noEmit` → 0; eslint on the changed files → 0; `npx vitest run app/robots.test.ts` 4 green; the full suite 275 files, 2,699 tests green on d0c6caf4 (07:42:49Z). The build (`DATA_SOURCE=db npm run cf:build`): `/information/map` prerendered with `<link rel="canonical" href="https://paddock-tracker.com/information/map"/>`; `robots.txt` with `Disallow: /calendar?s=`; `/authors` and `/authors/paris-paraskevas` with `alt="Paris Paraskevas" aria-hidden="true"`. The testing Worker (version 502b4e23, `Total Upload: 40687.39 KiB`, 62.1 % of 64 MiB), probed with the census’s page check: the map and two team pages (Red Bull Racing, Ferrari) canonical exactly their own address; `/authors`, the two author pages with a photo (the third has none) and two blog posts with no image lacking a description and every author photo named; `robots.txt` carrying `/calendar?s=` and keeping `/*?*filter=`: 9 of 9. On prod after the merge, Verified: squash-merged 2026-10-07 08:10:42Z as 78dc66e6, prod 1.0.261 at 08:14:22Z; the probe of the map, two team pages, the authors index, both author pages with a photo, two blog posts and robots.txt: 9 of 9; the census workflow (run 37592526486, 08:15Z–08:26Z) downloaded its results file for the first time: 2,042 pages, 0 without a canonical, no blog or author page with an image lacking a description, and 19 pages with one, all F1 qualifying and sprint-qualifying session pages (the qualifying decoder’s images, components/f1/QualifyingDecoder.tsx, alt=""), the next PR’s first item.
- **Review:** a fresh-context Sonnet reviewer (x17b-review.md): FIX FIRST on the records only, the claim “the two live, indexable pages outside the census” not exhaustive (`/social` and `/social/threads` too); reworded to “two of the four” and the other two noted for the next PR. It found the code right: `include-hidden-files` a real input of upload-artifact v7, the folder holding page metadata only; each canonical the page’s own path, nothing overriding it; the photos’ `aria-hidden` leaving screen readers as before and no link’s name changed; `/calendar?s=` the narrowest rule, the sitemap holding no query; tsc and eslint clean. Its small notes folded (this entry’s test line, the author pages’ count, #1143’s opening time in UTC).

## #1143 · 1.0.260 · X17, PR 1 (the census’s 155 pages without a canonical name their own address) · opened 2026-10-06 22:44:24Z on the operator’s “now pick a task and plan and complete it, merge on prod and audit to make sure it was done”; squash-merged 2026-10-06 23:41:38Z as a54b5e67 on that word; prod on 1.0.260 at 23:48:18Z
**The census’s 155 pages without a canonical name their own address.** The census workflow’s full run of 2026-10-06 (run 37436895755, all 2,042 sitemap pages) found 155 pages with no canonical link, in five families: every driver page (135), every Learn topic index (10), the Learn hub (`/information`), eight site pages (`/about`, `/changelog`, `/privacy`, `/terms`, `/cookies`, `/accessibility`, `/do-not-sell`, `/imprint`) and the blog index; the census’s own checks (`scripts/seo-census.mts`: `parseSitemap`, `familyOf`, `auditPage`) confirmed them against prod on the 7th. Their 12 routes now set `alternates: { canonical }` in their base metadata, as the sibling routes do, relative and resolved by the `(app)` layout’s `metadataBase`; the page frame’s `applyFrame` keeps the field. The driver and topic routes take the slug from the URL, which is safe because `findDriverBySlug` and `getTopic` match exactly.
- **Readers see:** nothing on the page; search engines get one clear address for each of these pages.
- **Editors get:** nothing new.
- **Files (12 code, 4 trio, 4 records):**
  - `app/(app)/drivers/[slug]/page.tsx`, `app/(app)/information/[topic]/page.tsx` · the canonical from the slug or topic.
  - `app/(app)/information/page.tsx`, `app/(app)/blog/page.tsx`, `app/(app)/about/page.tsx`, `app/(app)/changelog/page.tsx`, `app/(app)/privacy/page.tsx`, `app/(app)/terms/page.tsx`, `app/(app)/cookies/page.tsx`, `app/(app)/accessibility/page.tsx`, `app/(app)/do-not-sell/page.tsx`, `app/(app)/imprint/page.tsx` · the canonical, the page’s own path.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.260.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md`, `docs/pull-requests.md`, `SCHEDULE.md` · X17 started with its brief and the dated change line (several PRs); R19 and R20 done on the operator’s verdicts; #1142’s landing and its proof on prod; this entry; schedule items 23 and 24.
- **Verified:** `npx tsc --noEmit` → 0; eslint on the 12 routes → 0; the full suite 275 files, 2,698 tests green on the final code (23:27:40Z). The build (`DATA_SOURCE=db npm run cf:build`): all 12 routes prerendered (○ or ●); the census’s `auditPage` over the build’s HTML of the five families’ 156 sitemap pages under their prod addresses (the hub family’s second page already had its canonical): the 21 prerendered pages canonical exactly their own address, 0 missing, 0 other; the 135 driver pages have no prerendered HTML by design (`generateStaticParams` returns none; they render on first request and are kept 3,600 s). The testing Worker (version b43f5561, `Total Upload: 40687.06 KiB`, 62.1 % of 64 MiB), probed in sequence with the census’s user agent: the eight site pages, the blog index, both hub pages and 20 of the 135 drivers spread across the list, canonical exactly their own address, 31 of 31; the 10 topic indexes answer 404 on testing because that route sets `dynamicParams = false` and testing deploys skip the cache upload (prod’s deploy runs it and prod serves those pages; the reviewer’s control, `/changelog/lights-out`, untouched and also `dynamicParams = false`, answers 404 on testing too). On prod after the merge, Verified: the census’s page check over all 156 sitemap pages of the five families, one at a time with its user agent (23:48:47Z–23:52:18Z), every driver included: 156 of 156 name exactly their own address; the census workflow (run 37548954219, 23:52:47Z–00:04:25Z, all 2,028 sitemap pages): no canonical finding in any family, 0 contradict the sitemap.
- **Review:** the first fresh-context Sonnet pass (x17-review.md, 293k tokens): FIX FIRST on the records only, the count one short: the census’s full run lists the Learn hub too, which the first probe’s family list had left out. Its named alternative is taken: the hub’s canonical folded in (12 routes, 155 pages), the build audited and testing probed again. Its other notes, folded: the public note’s wording (“About, Changelog and legal pages”, since “information pages” read as the Learn hub); R19’s closing line; X17’s evidence carrying the figures; the gate after the merge reading the whole census summary. It found the code correct: each canonical its own path, `metadataBase` the prod origin, `applyFrame` keeping the field, Next 16.2.12 adding no trailing slash, the lookups exact (`/drivers/Max-Verstappen` 404, `/drivers/max-verstappen/` a 308 to the plain address). NOTED (not done): `og:url` falls back to the site root on most of these routes (pre-existing); no test pins the canonicals and the census does not fail on a missing one (a change to the census’s rules is the operator’s call). The second pass (x17-review-2.md): PASS WITH NOTES, nothing blocking: the hub line correct and inside the base metadata `pageMetadata` wraps, `withSocialMeta` unable to override it (it returns `openGraph` and `twitter` only), the count of 155 the census’s full set, the testing Worker carrying exactly `https://paddock-tracker.com/information` on the hub, prod still without one before the merge, the fold one code line and records; its notes folded (the doubled word, “five families”, the change line saying the split is X17’s own default, this verdict, the headline scoped to the census’s 155). NOTED (not done), for X17’s next PR: pages outside the census’s view, not in the sitemap, also set no canonical: /information/map (indexable, linked from the hub’s Circuit map card), and the routes of /contribute, /feedback and /teams/<slug> (their indexability unchecked).

## #1142 · 1.0.259 · R20 (Google’s button in either order) · opened 2026-10-06 18:05:50Z on the word “google go” (~17:53Z); squash-merged 2026-10-06 18:57:04Z as fab4ec67 on “merge 1142”; prod on 1.0.259 at 19:01:22Z
**The Sign in with Google button in either order.** The button on the sign-in and sign-up pages drew only when Google’s script loaded before the site’s nonce. `next/script` runs its loader once, from the props of its mount, and calls that `onLoad` when the script lands; the component passed `onLoad={draw}`, and the mount’s `draw` held no nonce, so when the nonce landed first the button never drew. The operator’s phone showed exactly that (the OR divider with an empty space above it), and holding Google’s script back 2.5 s on prod at phone width reproduced it, while holding the nonce back drew the button. The load is now a state the draw reads, set through React’s stable setter by both `onLoad` and `onReady`, and true from the start when Google’s library is already on the page.
- **Readers see:** the Sign in with Google button whichever part of the page arrives first; proven at phone width in both orders.
- **Editors get:** nothing new.
- **Files (2 code, 4 trio, 4 records):**
  - `components/auth/GoogleButton.tsx` · the load a state the draw reads (`loaded`, true when `window.google` is present at the mount), set by `onLoad` and `onReady` through the stable setter; the draw needs it; `onLoad={draw}` gone; the comment says when next/script fires each handler.
  - `components/auth/GoogleButton.test.tsx` · the mock of `next/script` keeps its first props, as the real component keeps its mount’s handlers; a case lands the nonce before Google’s library and fires exactly those handlers; two more cases fire `onLoad` alone (a load the mount finds in flight) and `onReady` alone (before the library is up, the nonce last).
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.259.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md`, `docs/pull-requests.md`, `SCHEDULE.md` · the slot R20 and its change line; #1141’s landing; this entry; schedule items 21 and 22.
- **Verified:** the new case red on the old component (“expected "vi.fn()" to be called 1 times, but got 0 times”) and green on the new; the GoogleButton, SignInForm and SignUpForm tests 7 green; `npx tsc --noEmit` → 0; eslint on the two files → 0. The testing build: `Total Upload: 40686.37 KiB` (62.1 % of 64 MiB), version 776113b2 at 18:13:48Z. The browser proof at phone width (412 px), in a fresh browser context with service workers blocked so that the hold applies (the site’s service worker otherwise serves Google’s script from its cache, out of the routing’s reach), Google’s script held 2.5 s and the order measured in the page: prod 1.0.258 with the old button, the nonce at 1,457 ms and Google at 3,782 ms, no button, and again the nonce at 820 ms and Google at 3,136 ms, no button; testing with R20, the nonce at 1,228 ms and Google at 3,394 ms, the button (340×44), and again the nonce at 862 ms and Google at 3,128 ms, the button; on testing without the hold, Google first at 353 ms and the nonce at 551 ms, the button; and in the first run on testing (18:14Z, service workers not blocked), with the nonce held 2.5 s, Google’s script at 640 ms, the nonce at 3,069 ms and the button at 3,273 ms (340×44). The full suite: 275 files, 2,696 tests green on b7ba3e7b (18:21:23Z), the new case included. After the review: the two single-handler cases, each seen red with its handler taken out of the component (the mutation checks), and the full suite again on the final head d031b8a3 (18:46:02Z–18:48:27Z): 2,696 passed and 2 failed, both timing out at 5 s in components/designer/PageDesigner.test.tsx (P2.2, the Data region from the Gallery; P2.24 A, the Source offering Posts and News), a file this PR does not touch, with the machine at 1.58 GB free of 15.5 GB; the same two pass alone with a 60 s limit (13.7 s together, about 7 s each) and passed inside 5 s in every quiet run today, the 18:21Z run on b7ba3e7b included. The full suite whole, verified after the merge on main’s head fab4ec67, whose tree is the final head’s: 275 files, 2,698 tests green (18:59:39Z, with 3.82 GB free; the two page-designer cases inside their limit). On prod 1.0.259, service workers blocked and Google’s script held 2.5 s: the button drew in all four runs (sign-in with the nonce first, twice; sign-up with the nonce first; sign-in with Google first). On the operator’s phone: “it showed up all good”.
- **Review:** a fresh-context Sonnet reviewer read the diff from git refs (r20-review.md, 244k tokens): PASS WITH NOTES, nothing to fix first. It ran the real next/script 16.2.12 in jsdom with the load dispatched by hand: the new component draws exactly once nonce-first, Google-first, in both StrictMode orders, on a remount after the load, on a second mount in flight in both orders, after an unmount before the load (no console error) and on hydration (no warning); the old component draws nothing nonce-first; the committed test against main’s component fails with the quoted line. Its notes, folded: the two “every time” phrases (this entry and the public note); one case per handler, since the first case fires both; the records that lagged (the suite, the run with the nonce held, schedule item 22). NOTED (not done), pre-existing: a third mount while Google’s script is loading, nonce first, draws nothing in the old and the new component alike (next/script, `script.js`:78); `components/auth/Turnstile.tsx`:49 has the same third-mount gap, and its cleanup never removes a widget drawn by its `onLoad`; in development StrictMode posts the nonce twice.

## #1141 · 1.0.258 · PF3 (PR D-1 follow-up, the expired copy withdrawn) · opened 2026-10-06 13:25:46Z on the reviewer’s FIX FIRST of #1140 (pf3-swr-review.md); squash-merged 2026-10-06 17:56:40Z as 5960b20d on “merge 1141”; prod on 1.0.258 at 18:00:52Z
**The expired copy for a stale answer withdrawn; the first rule stays.** 1.0.257 gave the edge an already-expired copy (`max-age=0, stale-while-revalidate=86400, stale-if-error=86400`) of a STALE or regenerating answer, so that every reader after a page’s window would be answered at once. The fresh-context review of #1140, which landed after its merge, measured that copy in quiet traffic on testing: the regeneration behind it did not converge (stale answers 91 and 103 s after the first reader past the window, one window with no regeneration seen for about nine minutes in the reviewer’s run (its notes; those probes were not logged), HIT copies carrying `no-store` that no rule explains), and the copy carried no `Cache-Tag`, so no purge by tag could reach it. A stale page that no purge by tag can evict is worse than the second reader paying the render, so the two branches in `edgeCacheRules` say plain `no-store` again. The first rule stays: the first reader after a window is answered at once from the old copy (prod at 13:20Z, the calendar page: UPDATING in 0.17 s).
- **Readers see:** the first visitor after a quiet spell is still answered at once; the next one pays the render while the page refreshes, about as long as the first visitor used to before 1.0.257 (2.7 s on testing for that second reader; the first used to take 1.8 to 2.3 s on prod).
- **Editors get:** nothing new.
- **Files (2 code, 4 trio, 4 records):**
  - `lib/cache-headers.ts` · the STALE and regenerating branches back to `{ cacheControl: 'no-store' }`; the `EXPIRED_COPY` constant gone; the comment block says what was tried, what the quiet runs showed and what must hold before an expired copy returns.
  - `lib/cache-headers.test.ts` · the two cases expect no edge line again; the wrapper test expects none for a STALE answer or the regenerating window; one assertion pins a STALE answer with a long window (s-maxage=300) to no-store, which the regenerating rule had masked.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.258; the public note of 1.0.257 corrected to what holds (the first visitor after a quiet spell answered at once; the failure claim removed until stale-if-error is proven).
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md`, `docs/pull-requests.md`, `SCHEDULE.md` · PF3’s evidence, brief and defaults; #1140’s entry closed with the review’s verdict and prod’s numbers; this entry; schedule item 20.
- **Verified:** `lib/cache-headers.test.ts`, `app/api/cron/revalidate/route.test.ts` and `lib/design/plan-ledger.test.ts` 37 green; `npx tsc --noEmit` → 0; eslint on the two files → 0; the full suite 275 files, 2,695 tests green on 7c653bad (13:29:07Z) and again on d7600838 after the fold (17:55:34Z). On prod after the merge, Verified (prod-1258-check.log, 18:00:52Z–18:12:25Z): the calendar page filled (MISS 5.6 s, then HIT 0.12 s); after its first window the first reader got the old copy at once (UPDATING 0.55 s) and the next a fresh copy that the regeneration had already put on the edge (HIT 0.24 s, age 3); after the second window UPDATING 0.21 s, then a MISS answered from the Worker’s own cache in 1.75 s, then HIT 0.17 s; the four navigation segments went UPDATING then HIT in both windows, every answer `text/x-component`; no answer marked STALE came from the edge (the log’s own check: none). The order predicted before the merge (the second reader reaching the Worker’s STALE path) did not occur in these runs: the regeneration’s request refilled the edge first. The 13:48Z anomaly (a navigation segment served from the edge marked STALE with `s-maxage=84`, under 1.0.257) did not recur.
- **Review:** a fresh-context Sonnet reviewer read the diff from git refs (pf3-revert-review.md, 279k tokens): PASS WITH NOTES. The revert is exact against #1140’s head before its second rule (2ddab8a2), the first rule intact, the changed cases failing against the old code; its notes were wording that claimed more than was measured (no purge by tag, not no purge; the timing measured from the first reader past the window; three conditions before an expired copy returns, joined by and; stale-if-error documented, not exercised; the staleness bound scoped to the paths a purge names; two RELEASES phrases; this check labelled UNVERIFIED) and one test gap (a STALE answer with a long window), all folded; no second review asked for.

## #1140 · 1.0.257 · PF3 (PR D-1, stale answers served while refreshing) · opened 2026-10-06 ~12:20Z on the word “swr go” (~12:12Z); squash-merged 13:07:52Z as acce070e on “just merge everything”; prod on 1.0.257 at 13:15:05Z
**The first reader after a page’s window no longer pays the render.** Measured from Athens at 11:57Z on 1.0.255 with the front cache on: the home answered BYPASS in 1.8 s (Next served a stale copy and regenerated; the edge never stores a stale answer), then MISS in 0.5 s, then HIT in 0.11 s; a reader who visits once in a while is nearly always the first, which is what the operator’s phone saw while a desktop right after someone else saw 0.1 s. The Workers Cache honours `stale-while-revalidate` and `stale-if-error` and reads `cloudflare-cdn-cache-control` before `Cache-Control`; Next’s `must-revalidate` forbids serving stale. So every cacheable response now carries the edge’s own line, `max-age=<the page’s s-maxage, else its max-age>, stale-while-revalidate=86400, stale-if-error=86400`, and a STALE or regenerating answer carries `max-age=0` with the same allowances (an already-expired copy: every reader answered at once while the Worker keeps running behind, the revalidation HEAD included, until a fresh answer replaces it) while its Cache-Control stays `no-store` for browsers; private answers and bare redirects get no line; staleness stays bounded by the purges after every revalidation.
- **Readers see:** the pages they open answer at once even when the edge is refreshing them, and keep answering from the last good copy while the Worker fails; content still changes within one loader run or one design save, as before.
- **Editors get:** nothing new.
- **Files (2 code, 4 trio, 3 records):**
  - `lib/cache-headers.ts` · `edgeCacheRules` returns `cdnCacheControl` for a cacheable response (the window from its s-maxage, else its max-age) and the expired-copy line for a STALE or regenerating answer; `withEdgeCacheRules` sets `cloudflare-cdn-cache-control`; the comment block says why, with the two proofs’ numbers.
  - `lib/cache-headers.test.ts` · the cacheable cases carry the line (a page, a route handler, a media file, s-maxage over max-age); a STALE or regenerating answer carries the expired-copy line with no-store for browsers; a private page and a bare answer carry none; the wrapper sets it.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.257 (1.0.256 is R19’s, on its branch).
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md`, `SCHEDULE.md` · PF3 started with its brief and the change line; this entry.
- **Verified:** `lib/cache-headers.test.ts` and `app/api/cron/revalidate/route.test.ts` 31 green, `lib/design/plan-ledger.test.ts` 6 green; `npx tsc --noEmit` → 0; eslint on the two files → 0; the full suite 275 files, 2,695 tests green on 32dced29 (12:47:22Z). The proof on testing (version aee3b340, the calendar page, its window 300 s): filled at 12:37:32Z (MISS 5.9 s, then HIT 0.10 s); after the window, six requests from 12:42:53Z answered 0.19, 0.14, 0.11, 0.10, 0.10 and 0.09 s: UPDATING twice on the old copy (age 315, 321), UPDATING twice on the stale answer stored as the expired copy (age 5, x-opennext-cache STALE), then HIT on the fresh copy (s-maxage=294). The first build without the second rule (version 72782fee, 12:23:59Z) had answered UPDATING 0.12 s, then BYPASS 2.7 s and 0.36 s on the stale answer the edge had dropped, then MISS 0.33 s. Testing is built from a scratch merge with R19’s branch so the bar’s device look stays valid; this PR’s diff is against main alone.
- **Review:** the fresh-context Sonnet reviewer (pf3-swr-review.md, 515k tokens) landed after the merge: FIX FIRST on the second rule (the expired copy for a STALE answer: not converging in quiet traffic on testing, stale answers 91 and 103 s after the first reader past the window, one window with no regeneration seen for about nine minutes in the reviewer’s run (its notes; those probes were not logged), HIT copies carrying no-store unexplained; the copy untagged, so no purge by tag could reach it) and PASS on the first (the CDN line read first, stripped from the client, no double count of the window, purges reaching stale copies); withdrawn on #1141. Prod on 1.0.257 (13:15Z, the calendar page): MISS 6.5 s, HIT 0.14 s, then after the window UPDATING 0.17 s, UPDATING on the stale copy 0.10 and 0.16 s, HIT 0.15 s.

## #1139 · 1.0.256 · R19 (the bar under the gesture bar) · opened 2026-10-06 09:23:36Z on the word “3. this may be done next” (~09:12Z); squash-merged 2026-10-06 13:03:37Z as 1eef110e on “just merge everything”, the device verdict open
**The bottom bar above the gesture bar on the first paint.** On the operator’s installed Android app the bar sat under the gesture bar until the first scroll: Chrome draws installed apps edge to edge and, on the operator’s Pixel, the live `env(safe-area-inset-bottom)` arrived only after that scroll (Chrome’s guide describes the inset as dynamic); the site never declared `viewport-fit=cover`. The `(app)` layout opts in; the bar reserves the static `env(safe-area-max-inset-bottom)` as its bottom padding at `bottom: 0` (the guide’s reserved zone that does not jump around), and the main, the nav panel, the assistant launcher and the wizard clear the same reserve; nothing is positioned by the live inset, which on the Pixel read 0 on the installed app’s first paint and moved in a Chrome tab while the viewport’s edge did not (a slide driven by it, tried at 01ca0041 after a misread of two screenshots from two contexts, bounced the bar and is out again); and because `cover` switches off the browser’s own insetting, the header-coupled offsets and the screen’s side edges are padded by the insets too, so the opt-in should regress nothing on iPhones (by class arithmetic; UNVERIFIED on an iPhone).
- **Readers see:** on Android with the app installed, the bar above the gesture bar from the first moment; on a notched iPhone in landscape, the content clear of the sensor housing (by class arithmetic; UNVERIFIED on an iPhone); the home’s first lines and the series tab strip where they were.
- **Editors get:** nothing new.
- **Files (13 code, 4 trio, 4 records):**
  - `app/(app)/layout.tsx` · `viewportFit: 'cover'` in the viewport export.
  - `components/BottomBar.tsx` · the static max inset as padding at bottom 0; side insets; the comment says why the live inset positions nothing.
  - `components/AppShell.tsx` · the header row’s side paddings; the main’s top padding follows the header’s height, its bottom padding the bar’s reserve (the max inset), its sides the insets.
  - `components/assistant/AssistantWidget.tsx`, `components/NavPanel.tsx` · the bottom offsets on the same reserve; the panel’s side paddings.
  - `components/SeriesTabs.tsx`, `components/data/DataRegionViews.tsx` · the sticky strips at 3.5rem plus the top inset.
  - `app/(app)/series/[slug]/weekend/[round]/page.tsx`, `components/weekend/WeekendNote.tsx` · the anchors’ scroll margins plus the top inset.
  - `components/OnboardingWizard.tsx` · both bottom paddings read the same reserve.
  - `public/inset-probe.html` · TEMPORARY, removed before the merge (it stayed on testing’s build of 12:37Z): a page that prints the viewport and the eight insets live while scrolling and draws three bars (the slide, the static reserve, the live padding) so one screenshot from the Pixel shows which keeps still.
  - `components/calendar/SeasonView.tsx`, `components/blog/PostHeader.tsx` and the Data region’s remaining anchors in `components/data/DataRegionViews.tsx` · the scroll margins plus the top inset.
  - `lib/design/component-render.test.tsx` · the four Roll-of-honour pins (the Jump-to strip, the honours section, the era box, the decade sections) follow the new classes (the change is intended).
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.256.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md`, `docs/pull-requests.md`, `SCHEDULE.md` · the slot R19 with the first brief, X13’s seed PR and PF2’s dev. rule recorded, this entry.
- **Verified:** `npx tsc --noEmit` → 0; eslint on the thirteen files → 0; `lib/design/plan-ledger.test.ts` 6 green and `lib/design/component-render.test.tsx` green after its four pins followed the new classes; the full suite 275 files, 2,694 tests green on 54012b30 (10:37:25Z) and on 01ca0041 2,692 green with two PageDesigner timeouts (5 s, run while the Cloudflare build held the CPU) that pass alone afterwards (57 of 57, 11:21Z); testing carries the sliding bar since 11:19:14Z (version 8b2ed86b; the stylesheet with the slide and the max padding); the testing deploy of the completed build at 10:17:22Z (version a75b5f79; `Total Upload: 40685.16 KiB`, 62.1 % of 64 MiB; the home’s meta `viewport-fit=cover`; the stylesheet with eight max-inset paddings and the sticky offset); the testing build’s CSS carries `padding-bottom:calc(3.5rem + env(safe-area-max-inset-bottom,env(safe-area-inset-bottom,0px)))` and 1,182 prerendered pages carry `viewport-fit=cover` (the reviewer’s quotes). The device: UNVERIFIED until the operator opens the installed app from cold against testing; the result is written here before the merge.
- **Review:** a fresh-context Sonnet reviewer read the diff from git refs (r17-review.md, 306k tokens): FIX FIRST on the records (R17 was taken by #1114, so the slot is R19; the change line lacked its word; this entry was missing; the CHANGELOG had lost its code spans to the shell and claimed the device check early) and one Medium on the code (`cover` leaves a landscape iPhone’s content under the sensor housing without side insets) with three Low (the wizard’s bottoms, the header-coupled sticky strips and anchors); CSS validity and Tailwind’s output confirmed PASS. Every item folded. The second pass (r19-review-2.md, 300k tokens): FIX FIRST on one High (the Roll-of-honour test pinned the old classes; its four pins now follow the intended offsets) and two Medium (the PR body and the slot’s defaults still called the side insets untouched; both corrected); the first pass confirmed closed; the five remaining header-coupled scroll margins it listed as Low are folded too; the iPhone claims are marked UNVERIFIED. The third pass (r19-review-3.md): PASS WITH NOTES, the pins exact and neither looser nor stale, the margins each the old value plus the inset, Tailwind’s output correct; its notes (the entry’s iPhone lines marked UNVERIFIED, the four pins named, the first-scroll claim worded as observed, testing redeployed from the final head) folded. The operator’s second look (11:03Z) showed two heights, which I read as one context switching and answered with the slide (01ca0041); the operator then reported the bar bouncing in a Chrome tab (they have no installed testing app, so every testing look is a tab), and the fourth pass (r19-review-4.md, 291k tokens: PASS WITH NOTES) measured the slide as right only where a live inset of 0 means the viewport ends above the gesture bar, which is not the installed app’s first paint, and named the live-inset padding on the main and the wizard as the guide’s anti-pattern. The static reserve is back everywhere; the probe page ships on testing for one measurement.

## #1138 · 1.0.254 · PF2 (PR C) · opened 2026-10-06 07:21:52Z on the word “front cache on prod” (~06:45Z); squash-merged 2026-10-06 08:26:52Z as 68e9e7b3 on the word “merge pf2 c”; prod carries it from 08:30:47Z
**The front cache on prod.** `"cache": { "enabled": true }` in `wrangler.jsonc`: Workers Cache keeps a copy of every cacheable response in front of the production Worker (the rules of #1136 are already on main). Every route that revalidates a page also purges the edge through `purgeEdgeAfterRevalidate` (`lib/cache-headers.ts`): now, and once more after the Worker’s five-second regional tag window, the purges inside a window sharing one second pass over the union of their tags; the Worker’s allowance is five purges a minute and a refusal is logged, never thrown. The designer’s saves purge everything (the `site` tag), the blog, author, Learn-topic and publish routes their pages, the loader’s revalidate route its paths; a scan test fails any file under app/ or lib/ that revalidates without purging.
- **Readers see:** the pages readers open most answered from Cloudflare’s cache in a fraction of the time (warm hits 0.13–1.16 s over 27 requests on the testing Worker, all but one under 0.4 s); the home, the series pages and the standings refreshed as soon as the loader lands new results; a design save visible at once.
- **Editors get:** nothing new; a save’s purge is logged, not shown (an Inbox line).
- **Files (29):**
  - `wrangler.jsonc` · the cache key with its reason and the rollback beside it.
  - `lib/cache-headers.ts`, `lib/cache-headers.test.ts` · `purgeEdgeTags`, `purgeEdgeAfterRevalidate` (the Worker context through a dynamic import, the second pass over the pending tags’ union), the helper’s tests (absent, refused, thrown, done; the second pass and the shared window; no waitUntil) and the scan of every revalidating file under app/ and lib/.
  - `app/api/cron/revalidate/route.ts` · uses the shared helper (its nine tests unchanged).
  - the 17 design routes under `app/api/admin/design/` · `purgeEdgeAfterRevalidate(['site'])` after each layout-wide revalidation; a concrete page path its own tag; a route pattern the site (pages, revisions, views).
  - `app/api/author/route.ts`, `app/api/blog/[id]/route.ts`, `app/api/cron/publish-posts/route.ts` · the author, Learn-topic and post paths purged.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.254 (the footer seed, #1137, takes 1.0.255 behind it).
- **Verified:** lib/cache-headers.test.ts and app/api/cron/revalidate/route.test.ts 30 green together; `npx tsc --noEmit` → 0; eslint on the changed files clean; the full suite 275 files, 2,693 tests green (07:24Z); `npx wrangler deploy --dry-run -c wrangler.jsonc` → Total Upload 40,684.49 KiB (39.7 MiB, 62.1 % of the 64 MiB ceiling; gzip 8,882.91 KiB) on a db-mode build whose route table shows the home ○ 5m (08:16Z); Cloudflare’s own build of the branch, #7d0530d1, green. The two gates of the slot: the www 301 as the zone’s “Redirect from WWW to root” rule (the operator, ~06:50Z; `www.paddock-tracker.com/calendar?series=f1` answers Cloudflare’s own 301 with the query kept; http answers Always Use HTTPS at the edge) and the dev. lock kept (the operator’s “ok” on the default, ~07:00Z). The cache itself is proven only on prod, in the first minute after the merge: www and http 301 on a warm path, dev.’s lock on a cold path, a ?tab= 308 BYPASS with no-store, /api/cron/health BYPASS, a page MISS then HIT, the loader’s run logging the purge, a design save by the operator’s hand purging at once. Rollback: the line removed, one merge.
- **Review:** a fresh-context Sonnet reviewer read the diff from git refs (pf2c-review.md, 219,715 tokens): FIX FIRST, three Medium (a later narrower purge dropped an earlier broader second pass; this entry absent; the public note overclaimed), five Low (a saved view on a route pattern tagged with the pattern; the scan limited to app/api route files and per file; the fake-timer afterEach in the wrong describe and two cases untested; the design routes discarding the purge’s answer; the changelog’s latency range). Folded: the second pass over the union of the window’s pending tags (tested); a pattern path purges the site in the views routes; the scan over app/ and lib/ for revalidatePath, revalidateTag and updateTag; the afterEach at file level, the thrown and waitUntil-less cases; the note and the range corrected. Recorded instead of built: the design routes’ JSON gains an `edgePurged` flag in a later slot (an Inbox line).

- **Prod, the first minute (08:31–08:35Z):** www 301 answered by the zone in 0.12 s (no Worker header); http 301 no-store, BYPASS; dev. on a cold key 307 private, no-store, BYPASS; the ?tab= 308 no-store, BYPASS; /api/cron/health 401 no-store, BYPASS; /settings private, BYPASS; /calendar MISS in 6.1 s then HIT in 0.086 s; / HIT at 0.08 s (a reader had warmed it, Age 36); /calendar?series=f1 MISS 2.4 s then HIT 0.09 s; /series/f1/standings MISS 2.4 s then HIT 0.08 s. The purge end to end: the loader’s dispatched run (37436891471) logged `revalidate: HTTP 200 for 27 paths; edge purged` at 08:34:39Z, and /series/f1/standings, stored at 08:31:28Z with 1,164 s to live, answered MISS at 08:34:55Z and HIT with Age 0 after it. The census after the cache (run 37436895755, 08:33–08:42Z): 2,042 pages fetched, 0 contradict the sitemap. Rollback: the one line in `wrangler.jsonc` removed, one merge.
- **Finding, closed (found 08:31:31Z, the rule verified 09:15:57Z):** the cache key carries no hostname, so `dev.paddock-tracker.com` answers a WARM public key from prod’s copy: dev./calendar HIT and dev./ HIT (the designer’s root shows the home) where the middleware would 307 or 404; cold keys and every /admin, /api and sign-in path still reach the lock, and nothing of dev.’s own is ever stored (private, no-store). The fix: the zone Redirect Rule “Dev Redirect” (307 to /admin/designer for extension-less paths outside /admin, /api, /sign-*, /_next and ?hm=1), deployed by the operator and verified 09:15:57Z (PF2’s evidence).

## #1137 · 1.0.255 · X13 (the footer seed) · opened 2026-10-06 ~07:12Z on the word “apply footer seed” (the 6th, ~06:45Z); the merge on the word
## #1137 · 1.0.255 · X13 (the footer seed) · opened 2026-10-06 ~07:12Z on the word “apply footer seed” (the 6th, ~06:45Z); squash-merged by the operator’s hand 2026-10-06 09:08Z as 87ed53e0; prod on 1.0.255 at 09:16Z
**The footer’s Series list seeded for the designer.** The migration `20261006070000_design_list_footer_series.sql` seeds the `footer-series` list, its fifteen entries (the same fifteen as `lib/design/lists.ts` DEFAULT_NAV.footerSeries, in the same order) and the heading’s text row `footer.series` (left out by the Text Messages seed of 20260908150000), insert where absent in the shape of the shell lists’ seed (20260908130000).
- **Readers see:** nothing new; the third column is the same fifteen before and after.
- **Editors get:** the footer’s Series list and its heading in the designer’s Lists and Text Messages, editable.
- **Files (5):** `supabase/migrations/20261006070000_design_list_footer_series.sql` · the seed. `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.255.
- **Verified:** the statements mirror the applied seeds’ shape (list on conflict (application_key, key); list_entry where the list has no entries; text_message on conflict); rehearsed on prod inside begin…rollback through the Management API (0/0/0 → 1/1/15 → 0/0/0 at 07:59Z, after the database’s restart) and applied 2026-10-06 08:02:08Z on “apply footer seed”: 1 text row, 1 list, 15 entries in order (Formula 1 → NLS Nürburgring).
- **Review:** none; a seed in the shape of 20260908130000.

## #1136 · 1.0.253 · PF2 (PR B) · opened 2026-10-05 22:13:24Z; squash-merged 2026-10-06 06:58Z as 73d592ba on the word “merge pf2”; prod carries it from 08:11Z (the first build failed at the prerender during the database outage; the operator’s retry of 08:05Z passed); the prod checks at 08:11Z: the ?tab= 308 answers no-store, dev.’s lock 307 private, no-store, /api/cron/health 401 no-store, /settings private, a page keeps its s-maxage with no cache status (the cache is off there), www answers the zone rule’s 301
**Workers Cache on the testing Worker.** Phase 2 of the performance programme (docs/perf-handoff.md), design D picked by the operator on the 5th: the cache Cloudflare keeps in front of the Worker, keyed by path and query (not the hostname), governed by the response’s own Cache-Control; a hit runs no code and bills no CPU. Testing only; prod is PR C on the word.
- **Readers see:** nothing new on prod: the cache is off there until PR C, while the header rules run there from the merge (the redirects say no-store, the dev. host answers private, cacheable pages carry a Cache-Tag). On testing.paddock-tracker.com, cached pages answer from Cloudflare’s cache with `Cf-Cache-Status: HIT`.
- **Editors get:** nothing new.
- **Files (13):**
  - `wrangler.testing.jsonc` · `"cache": { "enabled": true }` with the reason beside it.
  - `lib/cache-headers.ts`, `lib/cache-headers.test.ts` · `edgeCacheRules` and `withEdgeCacheRules`: the dev. host private, no Cache-Control means no-store, a STALE answer no-store (its one-second copy would answer OpenNext’s revalidation HEAD through the self binding), every response with a positive window tagged `path:<pathname>,site`; eighteen tests.
  - `worker.ts` · the rules applied to every response after `withBrowserSafeCache`.
  - `app/api/cron/revalidate/route.ts`, `app/api/cron/revalidate/route.test.ts` · the loader’s revalidation purges the path tags through the Worker’s execution context, reads the purge’s `success`, logs a refusal and purges once more six seconds later (the regional tag answer’s window); seven tests (the purge reported, refused, absent, repeated).
  - `scripts/warm-live-data.mts` · the loader logs whether the edge was purged.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · the phase PF with PF0–PF6 and the dated change line; PF2 started; the rendered plan page.
  - `SCHEDULE.md`, `docs/HANDOFF.md`, `docs/pull-requests.md` · item 11; the LATEST; this entry.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.253.
- **Verified:** tests first for the rules (13 green); `npx tsc --noEmit` → 0; eslint on the four code files clean; `npx wrangler deploy --dry-run -c wrangler.testing.jsonc` accepts the cache key (Total Upload 40,666.23 KiB, 39.7 MiB, 62.0 % of the 64 MiB ceiling). On the testing Worker, version 381f21ee (22:20Z): a session page’s first request MISS at 5.36 s (a render), the second and third HIT at 0.28 s and 0.15 s from Cloudflare’s cache with no Worker run; /calendar MISS 6.2 s then HIT 0.14 s and /calendar?series=f1 MISS 1.4 s then HIT 0.13 s, two entries; /settings BYPASS (private); the ?tab= 308 BYPASS with `Cache-Control: no-store` and /api/cron/health BYPASS with no-store (the edge rules); the RSC payload a variant of its own (MISS then HIT) and the HTML and RSC variants coexisting after a single miss when a new variant is first stored (H MISS·HIT, R MISS, H MISS, R HIT, H HIT·HIT; a prefetch variant the same); the loader’s purge: POST /api/cron/revalidate answered `edgePurged: true` and the page came back MISS once, then HIT. The Phase 0 script cold and warm: below, before the merge.
- **Verified, after the fold:** the two touched test files 26 green; the full suite 275 files, 2,687 of 2,690 green; the three at the 5 s timeout: lib/sitemap-data.test.ts’s two X13 cases (22 green alone) and lib/design/component-render.test.tsx’s Filters case, whose render reaches calendar.google.com and took 10.5 s on the night’s slow network (an Inbox line); `npx tsc --noEmit` → 0; eslint on the five files clean; the dry run 40,669.17 KiB (39.7 MiB, 62.1 % of the 64 MiB ceiling; gzip 8,882.24 KiB). The first test build had been made without `DATA_SOURCE=db` (the home and the series tabs dynamic, the home at 2.8–6.9 s on every request); rebuilt with it and redeployed as 83b8c266 at 2026-10-05 23:33:01Z (the home ○ 5m in the route table). On the corrected build: Pass A (the fill, 00:00:01Z): / BYPASS/STALE 0.35 s, /series/f1 BYPASS/STALE 0.30 s, /series/f1/standings MISS/HIT 0.51 s, /series/f1/weekend/17 BYPASS/STALE 0.27 s, /calendar BYPASS/STALE 1.49 s, /news BYPASS/STALE 0.97 s, /drivers/kimi-antonelli HIT 0.34 s, /information HIT 0.64 s, /blog BYPASS/STALE 0.68 s; a STALE answer now says no-store (BYPASS, not stored) and the very next request is a fresh HIT from the Worker, stored (the revalidation landed within the second). Pass B (warm, 00:00:48Z): every cacheable page HIT, 0.13 s–1.16 s over 27 hits (the article BYPASS, private: PF1). Pass C (cold, after fifteen idle minutes, 00:16:18Z): 2 pages still HIT (/series/f1/standings 0.19 s, /information 0.28 s); the pages whose window had ended: / BYPASS/STALE 5.64 s → BYPASS/STALE 0.69 s → BYPASS/STALE 0.64 s; /series/f1 BYPASS/STALE 2.22 s → BYPASS/STALE 0.35 s → BYPASS/STALE 0.32 s; /series/f1/weekend/17 BYPASS/STALE 1.70 s → BYPASS/STALE 0.38 s → BYPASS/STALE 0.81 s; /calendar BYPASS/STALE 1.42 s → BYPASS/STALE 0.72 s → BYPASS/STALE 0.33 s; /news BYPASS/STALE 1.62 s → BYPASS/STALE 0.37 s → BYPASS/STALE 0.67 s; /drivers/kimi-antonelli BYPASS/STALE 1.64 s → BYPASS/STALE 0.39 s → BYPASS/STALE 0.64 s; /blog MISS/HIT 4.42 s → HIT/HIT 0.23 s → HIT/HIT 0.19 s. The purge check on /series/f3 (00:00:05Z): fill MISS 2.95 s, warm HIT 0.15 s; POST /api/cron/revalidate answered edgePurged:true; the next request MISS at 1.35 s (a fresh render), then HIT 0.14 s; nine seconds later MISS 0.38 s with x-opennext-cache HIT (the second purge had removed the copy, the Worker answered from its fresh entry), then HIT 0.34 s and 0.34 s. The STALE rule seen on every short-window page of pass A (x-opennext-cache STALE, Cache-Control no-store, Cf-Cache-Status BYPASS, then a fresh HIT) and on the home at 23:46Z before the chain (STALE no-store three times in 30 s, then x-opennext-cache HIT with s-maxage=245 stored). The populate of the corrected build stopped at 29 % (R2 writes answered 500 fourteen times, a Cloudflare-side fault of the night) and was re-run after the measurements; the ten pages rendered on demand meanwhile.
- **Review:** a fresh-context Sonnet reviewer read the diff from git refs (pf2-review.md, 260,847 tokens): FIX FIRST, one High (a STALE answer, s-maxage=1, was stored, and OpenNext’s revalidation HEAD through the self binding, which the same cache answers, could be served that copy), five Medium (the purge’s success flag unread; the acceptance’s “API routes never cached” against the public API routes that declare s-maxage; the www and http 301 and the dev. lock behind a hostname-blind cache; the layout-wide revalidations of the design saves beyond a path tag; the purge inside the regional tag answer’s 5 s window), four Low (the untagged max-age responses of /media and /api/search; the records’ “prod untouched”; the loader’s log; two tests). Folded: a STALE or regenerating answer says no-store; the tag path:<pathname>,site on every positive window; the route reads success, logs a refusal and purges again after 6 s inside waitUntil; the loader logs the answer; the 301-through-the-wrapper and the three purge cases tested. Recorded instead of built: the two PR C gates (the www/http 301 as a zone Redirect Rule; the dev. lock) in the slot’s needsWord and acceptance; the API purge list in PF3; the wording in the trio and here.

## #1135 · 1.0.252 · X10 (the leftovers) · opened 2026-10-05 21:02:34Z; rebased onto main after X14’s squash (the two commits replayed; CHANGELOG, RELEASES, package.json and this file union-resolved, 1.0.252 over 1.0.251; the four files’ line endings restored to LF after the resolve wrote CRLF, b1ad7bbf), the tests, tsc and lint re-run green, `DATA_SOURCE=db npm run cf:build` clean and `npx wrangler deploy --dry-run` → Total Upload 40,665.17 KiB (39.7 MiB, 62.0 % of the 64 MiB ceiling; gzip 8,881.54 KiB); the merge on the word “merge leftovers”
**The titles and descriptions the crawl of the 5th still flagged.** Five pages after X10 and X10b (the operator’s “lets first complete all fixes”): the GT driver ratings question (615 px bare, its suffix already dropped) and Toyota Gazoo Racing’s endurance history (578 px) against 570 px, the up-and-coming drivers watchlist, the descriptions of /social/threads (1,148 px) and /f1/analysis (1,115 px) at 14 px against 985 px.
- **Readers see:** three shorter questions as the pages’ titles and headings (“What do GT driver ratings mean?”, “What is Toyota Gazoo Racing’s endurance history?”, “Which up-and-coming drivers should you watch?”) and two shorter descriptions in search results.
- **Editors get:** nothing new.
- **Files (9):** `content/information/answers/what-do-gt-driver-ratings-mean.md`, `content/information/team-histories.json`, `lib/information/curated.ts` · the three questions. `app/(app)/social/threads/page.tsx`, `app/(app)/f1/analysis/page.tsx` · the two descriptions, each with its measured width in a comment. `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.252.
- **Verified:** each string measured with `textWidth` from lib/site.ts at the site’s sizes (the questions 296 and 456 px bare, the watchlist’s under 450; the descriptions 938 and 811 px at 14 px); `npx tsx scripts/bundle-content.mts` → 320 files; `npx vitest run lib/information lib/site.test.ts` → 38 green; `npx tsc --noEmit` → 0; eslint on the three code files clean. No route, slug or URL changes. The duplicate team title (Mercedes-AMG Team Verstappen Racing #3 in two series) stays for X17.
- **Review:** none; five strings measured by the site’s rule (a reviewer on the word).
## #1134 · 1.0.251 · X14 · opened 2026-10-05 20:22:22Z; squash-merged 2026-10-05 21:52:55Z as 46efb9bc on the word “merge x14”; prod carries it from 21:58:33Z (the footer 1.0.251): /series/indycar/weekend/11/indycar-final-practice 308 to round 12, /11/indycar-practice-1 200 (shared), /series/f2/weekend/12/feature-race 308 to feature-race-1, the Content-Security-Policy with `media-src 'self' https://livetiming.formula1.com`, the MotoGP hub without a weekend/0 link, the Bahrain race page’s audio elements without src, the post page’s share link on api.whatsapp.com. X14 stays started until the next Seobility crawl (its acceptance), which waits for the front cache by the operator’s word.
**Nothing broken.** The fourth of the seven Seobility slots (the plan page f4b91e27, every crawl fact re-checked on prod; the operator’s word of ~19:25Z, “lets first complete all fixes then make the worker”): the crawls of 1 and 5 October listed 259 then 214 unretrievable file sources, 45 then 9 pages with technical problems, seven canonical errors and 40 host changes; X13’s reviewer four dead links; B3 the old Baku address.
- **Readers see:** the team radio playing (it had been mute on prod: the Content Security Policy had no media-src for livetiming.formula1.com, found by the browser check), a test weekend’s row without a link to a missing page, IndyCar’s old addresses and Baku’s old feature-race address landing on the right pages, the F1 analysis page’s links reaching the right sessions, the WhatsApp share going straight to api.whatsapp.com.
- **Editors get:** nothing new.
- **Files (14):**
  - `components/f1/TeamRadioPlayer.tsx` · no `src` on the audio element; `preload="none"`; the address attached imperatively on the first play inside the click.
  - `next.config.ts` · `media-src 'self' https://livetiming.formula1.com` in the CSP (the Baku entry first added to `redirects()` was replaced by the data rule below).
  - `app/(app)/series/[slug]/page.tsx` · the season list’s round-0 row as a div; the Last round and Next round aside without Report, Preview or the podium line at round 0.
  - `app/(app)/drivers/[slug]/page.tsx` · the Next out block without “Round 0” and without a Preview link at round 0.
  - `app/(app)/archive/[season]/[slug]/page.tsx`, `app/(app)/archive/[season]/[slug]/weekend/[round]/page.tsx`, `lib/sitemap-data.ts` · round-0 weekends skipped in the archive’s season page and sitemap; the archive weekend page’s canonical its own address and no live link at round 0.
  - `lib/weekend.ts`, `lib/weekend.test.ts` · `RENUMBERED_ROUNDS` (indycar, season 2026, rounds 11–17 shifted by one), `renumberedSessionTarget`, `splitSessionTarget`; eight tests (the moved slug, the shared slug, the unknown slug and another series, the span’s end, the season guard, the split and its no-ops).
  - `app/(app)/series/[slug]/weekend/[round]/[session]/page.tsx`, its `page.test.tsx` · the two permanent redirects in `resolve()` (before the weekend for the renumbering, after it for the split), from generateMetadata too; the source test anchors them.
  - `app/(app)/f1/analysis/page.tsx` · the qualifying and race links resolved from the weekend’s sessions through `sessionSlug`; none drawn when a session is missing.
  - `components/blog/BlogShare.tsx` · api.whatsapp.com.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.251.
- **Verified:** tests first (red: the lookup missing, the redirect absent; one fixture slug corrected, IndyCar’s titles keep their series prefix) then green: 22 in the two files; `npx tsc --noEmit` → 0; `npm run lint` → 0 errors; the full suite → 275 files, 2,674 tests green before the fold (`npm test -- --maxWorkers=4`); the testing Worker 448c71cf (the first commit): /series/indycar/weekend/11/indycar-final-practice and /11/indycar-borchetta-bourbon-music-city-grand-prix 308 to round 12, /15/indycar-hy-vee-milwaukee-mile-race-1 308 to 16, /11/indycar-practice-1 200 (shared), /series/f2/weekend/12/feature-race 308 to feature-race-1, the Bahrain race page’s nine audio elements without src, the post page’s share link on api.whatsapp.com, the MotoGP hub without a weekend/0 link (the Sepang rows kept), the analysis page’s Bahrain links on bahrain-gp-qualifying and bahrain-gp-race, the archive’s MotoGP season page without a round-0 row; the fold on the local server: the split 308, the media-src header present, /archive/2026/f2/weekend/0 200 with its own canonical and no live link, and the Bahrain race page’s first radio clip playing to its end after a click in the browser (12 s, no media error; on the testing Worker before the CSP line the same click left the element paused with a CSP violation in the console). After the fold: the full suite → 275 files, 2,677 tests green (`npm test -- --maxWorkers=4`, 20:42Z); `DATA_SOURCE=db npm run cf:build` clean; `npx wrangler deploy --dry-run` → Total Upload 40,661.09 KiB (39.7 MiB, 62.0 % of the 64 MiB ceiling; gzip 8,881.49 KiB); the testing Worker redeployed as version 01cc91bd with its cache populated (21:27Z); on it: /series/f2/weekend/12/feature-race 308 to feature-race-1 by the data rule, the Content-Security-Policy header carrying `media-src 'self' https://livetiming.formula1.com`, the Bahrain race page’s first radio clip playing to its end after a click in the browser (12 s, no media error), /archive/2026/f2/weekend/0 200 with its own address as canonical and no live link, the archive’s MotoGP season page and the MotoGP hub without a weekend/0 link, the sitemap 2,042 URLs as before the slot.
- **Review:** a fresh-context Sonnet reviewer read the diff from git refs (x14-review.md, 209k tokens): FIX FIRST, nine findings, all folded in c2440f8a: the aside and driver-page links at round 0; the archive weekend page’s live link and the archive sitemap; `RENUMBERED_ROUNDS` without a season; the static Baku redirect wrong at the roll-over (replaced by `splitSessionTarget`); the two test files rewritten with CRLF (re-saved LF); the session test’s loose anchor; the CHANGELOG’s claim that the HTML carried no mp3 address (the moments’ props still carry them as text; reworded, the next crawl is the check); the missing span-end and season tests.

## #1133 · 1.0.250 · docs · opened 2026-10-05 19:30:32Z; the merge on the word of the evening (“place the per handoff in docs if its not there and start”)
**The performance programme’s file in the repo, and the Phase 2 pick recorded.** The operator’s file of 5 October placed verbatim at `docs/perf-handoff.md` (26,929 bytes, byte-identical to the Downloads copy); the ledger’s dated change line records the Phase 2 design D (Workers Cache: the experiment on the testing Worker first, C behind it, A the fallback) and the evening’s order (the fixes first, then the front cache for the new numbers, then the next step; the Seobility re-crawl after the front cache).
- **Readers see:** nothing; the release notes carry one line.
- **Editors get:** nothing.
- **Files (7):** `docs/perf-handoff.md` · new, the operator’s file verbatim. `docs/plan/ledger.json`, `docs/plan/components-programme.md` · the dated change line with the words; the rendered plan page. `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.250.
- **Verified:** `cmp` of the two files → identical; `node docs/plan/render-ledger.mjs` → 79 slots; `npx vitest run lib/design/plan-ledger.test.ts` → 6 green; no code changed.
- **Review:** none; a verbatim document and a ledger line.

## #1132 · 1.0.249 · records · opened 2026-10-05 19:19:08Z; the merge on the standing word
**The crawl of the 5th read against the slots.** The operator’s export (2026-10-05_venture-full-export.pdf; the MCP still without credits) read slot by slot on the page c1eeffaf: Tech. & Meta 84 % (+17), Structure 54 % (+11), Content 57 % (+5); X10 (X10b folded into it) DONE on titles 982 → 3, descriptions 1,500 → 2, duplicate titles 31 → 2, the five leftovers and the duplicate team named for X17; X12 and X13 not judged (the crawl ran from about 08:30Z, before their deploys) with the next crawl as their acceptance; the baselines for X14 (seven archive round-0 canonical errors folded into its plan, the page f4b91e27 updated) and X16 (the response times during the flood).
- **Readers see:** nothing; the release notes carry one line.
- **Editors get:** nothing.
- **Files (9):** `docs/plan/ledger.json`, `docs/plan/components-programme.md` · X10 done with the crawl’s numbers; X12, X13, X14 and X16 evidence; the rendered plan page. `SCHEDULE.md` · item 8 of session 65. `docs/HANDOFF.md` · the words list (the next crawl by the operator’s hand) and the ledger line of the pickup prompt. `docs/pull-requests.md` · this entry. `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.249.
- **Verified:** `node docs/plan/render-ledger.mjs` → 79 slots; `npx vitest run lib/design/plan-ledger.test.ts` → 6 green; no code changed.
- **Review:** none; records.

## #1131 · 1.0.248 · records · opened 2026-10-05 19:05:58Z; the merge on the standing word
**X14’s plan written.** The decision-free overnight task of the handoff: the crawl’s broken files, pages and links re-checked on prod, six changes with their files and tests, the acceptance, the pre-mortem and the decision scan, in x14-plan.md (the paddock-x10 scratch directory) and on the page f4b91e27; built on “x14 go” after Phase 2.
- **Readers see:** nothing; the release notes carry one line.
- **Editors get:** nothing.
- **Files (8):** `docs/plan/ledger.json` · X14’s evidence (status planned). `SCHEDULE.md` · item 7 of session 65. `docs/HANDOFF.md` · a sentence in the LATEST body and one in the pickup prompt. `docs/pull-requests.md` · this entry. `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.248.
- **Verified:** `node docs/plan/render-ledger.mjs` → 79 slots; `npx vitest run lib/design/plan-ledger.test.ts` → 6 green; no code changed.
- **Review:** none; records.

## #1130 · 1.0.247 · records · opened 2026-10-05 18:53:45Z; the merge on the standing word
**The session-65 records.** B3 (#1128) merged and DONE on prod, X13 (#1129) rebased, re-gated and merged, the handoff’s session-65 LATEST with the evening’s two pages (Four Front Caches: the Phase 2 pick with Workers Cache as design D; The Two Bills: the Supabase and Cloudflare costs read against the logs), the schedule, the Inbox, the trio.
- **Readers see:** nothing; the release notes carry one line.
- **Editors get:** nothing.
- **Files (9):** `docs/plan/ledger.json`, `docs/plan/components-programme.md` · B3 done with its prod evidence, X13’s merge evidence; the rendered plan page. `SCHEDULE.md` · session 65. `docs/HANDOFF.md` · the LATEST section and the session-66 pickup prompt. `docs/pull-requests.md` · the #1128 and #1129 merge lines, this entry. `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the trio, 1.0.247.
- **Verified:** `node docs/plan/render-ledger.mjs` → 79 slots; `npx vitest run lib/design/plan-ledger.test.ts` → 6 green; the handoff’s LATEST header at line 9; no code changed.
- **Review:** none; records.

## #1129 · 1.0.246 · X13 · opened 2026-10-05 16:14:47Z; rebased onto main after B3’s squash (the seven commits replayed clean onto c2e09e63 with `git rebase --onto`, the tree unchanged, 6a07044d), the PR retargeted to main ~17:38Z; the gates re-run on the rebased branch: the full suite → 275 files, 2,669 tests green (`npm test -- --maxWorkers=4`), `DATA_SOURCE=db npm run cf:build` clean, `npx wrangler deploy --dry-run` → Total Upload 40,361.10 KiB (39.4 MiB, 61.6 % of the 64 MiB ceiling; gzip 8,808.57 KiB); squash-merged 2026-10-05 18:34:11Z as 3050910c on the word “merge x13” of the 5th; prod carries it from 18:40:31Z (the footer 1.0.246); the checks on prod: the sitemap lists 2,028 URLs (976 session pages across thirteen series, DTM 55; the testing Worker’s count was 2,035, the difference not yet explained), a sample of three session pages per series (39) all 200 and index, follow, the footer’s Series column with its fifteen hub links photographed at 390 (two columns under the other two) and 1440 (the third column); the full census over the sitemap waits for the word after the cost reading of the same evening; X13 stays started until the Seobility re-crawl by the operator’s hand
**Three clicks to any session.** The third of the eight Seobility PRs (the plan page of the 5th; the operator’s word “x13 go”): 1,350 pages sat at click depth 4 and 47 at 5 because every session page was reached only through home → /series → hub → weekend.
- **Readers see:** a third footer column, Series, naming the fifteen championships on every page; DTM’s weekend schedules linking their session pages; the sitemap carrying every session page of the thirteen series whose schedules link them.
- **Editors get:** a fifth shell list, “Footer: Series”, in the designer’s catalogue, the row pages’ List region and the list editor (its footer preview draws the other columns as stored); the chrome text “Series” for its heading. The list’s row is not seeded by this PR (a migration on the word), so the editor lists it once the row exists.
- **Files (36):**
  - `lib/design/destinations.ts`, `lib/design/lists.ts`, `lib/design/text-defaults.ts`, `components/designer/catalogue.ts`, `components/page/RowPageView.tsx` · the fifth list: its key, its type field, its fifteen default entries, its role, its heading text, its catalogue copy, the region mapping.
  - `components/Footer.tsx`, `components/AppShell.tsx` · the third column (under the two on a phone); the shell passes it.
  - `components/designer/ListEditor.tsx`, `components/designer/Designer.tsx`, `components/designer/PageDesigner.tsx` · the footer preview’s columns by key; the list keys and roles; the footer’s link count.
  - `lib/weekend.ts`, `app/(app)/series/[slug]/weekend/[round]/page.tsx`, `lib/sitemap-data.ts` · `SESSION_PAGE_SERIES` with DTM; the weekend page reads it; the sitemap’s session URLs.
  - `lib/design/lists.test.ts`, `lib/sitemap-data.test.ts`, `components/NavGating.test.tsx`, `lib/design/page-frame.test.ts`, `app/(app)/[...catchall]/page.test.tsx` · the new tests; the fixtures naming the fifth list.
  - `IDEAS.md`, `components/designer/catalogue.test.ts`, `lib/design/text.test.ts`, `docs/plan/components-programme.md` · the inbox items; the catalogue and chrome-text counts; the rendered plan page.
  - `components/designer/ListsEditor.tsx`, `components/designer/page-designer-model.ts`, `lib/design/list-edit.ts`, `app/(admin)/admin/designer/page.tsx`, `app/api/admin/design/lists/route.ts`, `app/api/admin/design/lists/[key]/route.ts` · the reviewer’s fold: “five” where the shell’s lists are counted, the footer tile’s words.
  - `docs/plan/ledger.json`, `SCHEDULE.md`, `docs/HANDOFF.md`, `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · the X13 slot started; the day’s item; this entry and the trio, 1.0.246.
- **Verified:** tests first, then green; the full suite → 275 files, 2,666 tests green (`npx vitest run --maxWorkers=2`, after the last edit); `npx tsc --noEmit` → 0; `npm run lint` → 0 errors; `DATA_SOURCE=db npm run cf:build` clean; `npx wrangler deploy --dry-run` → Total Upload 40,357.50 KiB (39.4 MiB, 61.6 % of the 64 MiB ceiling; gzip 8,806.82 KiB); the testing Worker: deployed as version 31a8dccb (a first deploy failed on a transient Cloudflare authentication error and the retry passed) and the cache populated with 11,889 entries; the home, the Formula 1 hub, DTM’s weekend 1 and its race-1 page 200, the footer’s Series column live (WorldSBK → /series/wsbk), DTM’s weekend page linking its seven sessions, the sitemap 2,035 URLs with 983 session URLs and the 12 weekend URLs as before; the click depth over the testing crawl: over a 3,213-page crawl of the testing Worker (3,200 answering 200), the click-depth distribution 0: 1 · 1: 93 · 2: 605 · 3: 2,244 · 4: 18 · 5: 211, against 1,410 at four clicks and 53 at five on the crawl before X13; of the 229 pages at four clicks or more, 226 are the noindex archive pages (211 at five, 15 at four) and 3 are team pages at four, so the indexable pages at four clicks or more are 3 (the acceptance asks for under 50); the footer photographed at 390 and 1440.
- **Review:** a fresh-context Sonnet reviewer read the diff (x13-review.md): FIX FIRST (small), no code defect in the list model, the Footer’s gating, the sitemap or DTM’s links; sixteen items, folded: the Series list in two columns on a phone as the plan page drew it; prefetch off for the fifteen hub links (the operator may flip it); the branch rebased onto B3’s fold with the suite and the dry run re-run (,); the file count; fourteen stale “four lists” and “two columns” comments; the Lists page’s and the footer tile’s words; the seed migration named with its `text_message` row; three records sentences; three assertions (the Series list in the partial-rows case, every listed F1 session URL resolved through the session route’s own lookup and distinct, one import); the heatmap rows, the F1 analysis page’s 404 session links and the accented slugs noted for X14. The reviewer’s hand-back also said the rebase gave docs/HANDOFF.md CRLF endings: it has them on main too (2,204 CR lines in both), so nothing changed. After the fold: the twelve files the change feeds → 201 tests green; `npx tsc --noEmit` → 0.

## #1128 · 1.0.245 · B3 · opened 2026-10-05 14:46:35Z; squash-merged 2026-10-05 17:34:49Z as c2e09e63 on the word of the 5th (“merge b2. merge x13.”, read as B3: no B2 PR open, X13 stacked on B3; the trend fold’s reach kept, the default); prod carries it from 17:38:49Z (the footer 1.0.245); the loader’s run dispatched 17:40:40Z (warm-live-data run 37350209256, success 17:42:38Z); the acceptance on prod: the F2 standings page rendered after the run (s-maxage=1200 at 17:47Z) with the season trend’s running totals CAM 207, TSO 200, DUN 189, MIN 163 equal to the table’s over twelve rounds (the legend reads lib/season-trend.ts’s running totals; photographed, b3-photo-f2-chart-prod.png), the F3 page UGO 159; /series/f2/results lists Baku’s Sprint Race, Feature Race 1 and Feature Race 2 (18:23Z) and /series/f3/results, re-rendered at 18:26Z, Spain’s Sprint Race, Feature Race 1 and Feature Race 2; /series/f2/weekend/12 links feature-race-1 and feature-race-2
**A round with three races, and Formula 3’s round numbers.** The operator’s word “fix f2” of the 5th on the ESPA page: the F2 trend chart stopped one race short because Baku ran three races and the FOM reader assumed two; reading the reader found Formula 3’s results one round low since its skipped round 2. The standings tables were right throughout.
- **Readers see:** the F2 and F3 season charts ending on the tables’ totals and the results tabs listing Baku’s and Madrid’s three races once the loader has run the reader (the warm workflow after the merge); Formula 3’s results under their right rounds with their links on the right weekend pages; Baku’s weekend page with its three races and their times, the second feature race with a page of its own (/series/f2/weekend/12/feature-race-2; the old /feature-race address goes, for X14’s redirects). Beyond the slot, named on the reviewer’s finding and asked at the merge: the season trend folds every round’s races into one point for every series the builder serves, so WorldSBK’s chart shows one tick a round instead of three and Formula 3’s one instead of two, and the home’s movers for Formula 3 compare round over round; the home card and the results tab’s opening row take the later race of a round when two share a date.
- **Editors get:** nothing new.
- **Files (19):**
  - `lib/results/fom-api.ts`, `lib/results/fom-api.test.ts` · every race session fetched, each race’s points at its own cell, the feed’s names, a feature win in any cell, `roundOfMeeting` by date overlap, the curated calendar through the content file system; the four B3 tests.
  - `lib/season-trend.ts`, `lib/season-trend.test.ts` · the races of one round fold into one point named after the round’s last race (the trend reader’s contract); the test.
  - `lib/design/source-read.ts` · the trend reader’s comment: the builder now hands one point per round.
  - `lib/home-results.ts`, `lib/home-results.test.ts`, `components/tabs/ResultsTab.tsx` · the later race of a round wins a date tie (the home card, the tab’s opening row); the test.
  - `lib/betting/series-sources.ts` · the settlement comment: a carried-over round settles on its first feature.
  - `content/series/f2/sessions.json` · Baku’s three races with the feed’s times.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · the B3 slot; X12’s merge and prod gate recorded (the records branch).
  - `SCHEDULE.md`, `docs/HANDOFF.md` · the day’s items; the late state (X12 on prod, the drafts, the plan pages).
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · this entry, X12’s merge line, and the trio, 1.0.245.
- **Verified:** tests first (four red), then green: 90 tests across the eight files the reader feeds; the live probe against api.formula1.com (every F2 and F3 driver’s race points equal to the manifest’s totals: 0 of 23 and 0 of 34 off; Baku’s and Madrid’s three races under rounds 12 and 10); the full suite → 275 files, 2,664 tests green (`npx vitest run --maxWorkers=2` after the last edit; the chain’s first run had four red: three designer timeouts under the machine’s load and the trend reader’s test, answered by the last-race name); `npx tsc --noEmit` → 0; `npm run lint` → 0 errors; `DATA_SOURCE=db npm run cf:build` clean; `npx wrangler deploy --dry-run` → Total Upload 40,373.03 KiB (39.4 MiB, 61.6 % of the 64 MiB ceiling; gzip 8,809 KiB); the testing Worker (the build, the deploy with wrangler.testing.jsonc, the cache populated): deployed as version cf1fc07c and the cache populated with 11,887 entries; /series/f2/weekend/12 lists sprint-race, feature-race-1 and feature-race-2 with practice and qualifying, the three race pages 200, the old /feature-race 404, the F2 and F3 standings and results tabs 200, a DTM practice page 200, the footer 1.0.245. After the reviewer’s fold: the nine files the fold feeds (`lib/results/fom-api.test.ts` with two new tests, `lib/season-trend.test.ts`, `lib/design/source-read.test.ts`, `lib/home-results.test.ts`, `components/tabs/ResultsTab.test.tsx`, the betting tests) → 108 tests green; `npx tsc --noEmit` → 0.
- **Review:** a fresh-context Sonnet reviewer read the diff (b3-review.md): FIX FIRST, the reader’s logic confirmed end to end against the live feed (F2 23 of 23 and F3 34 of 34 drivers reconciled to the totals, the three vitest files 50 of 50), eleven findings, every one folded: the KV key versioned so the post-merge loader run cannot re-persist the old bundle; the WorldSBK, Formula 3 and movers effects of the fold named (the operator’s nod asked at the merge); two tests for the untested paths; the files count and two sentences corrected; the dated change line; the orphaned docblock and four stale comments; `loadRounds` in place of a second reader; the date tie-breaks; the settlement comment; the constructors’ point named after the last race.

## #1127 · 1.0.244 · X12 · opened 2026-10-05 10:22:13Z; squash-merged 2026-10-05 11:52:02Z as 3497e914 on the word “merge x12” of the morning, the reviewer’s fold in (ea999451); the prod check and the gate on prod the prod check at 11:59Z (the footer 1.0.244; the rail’s hidden spans, “Back to the Formula 1 Azerbaijan Grand Prix weekend →”, the classification words, the Formula E round words all live); the gate on prod (x12-prod3-gate.log, the crawl of 3,190 pages at ~12:50Z): texts leading to two or more pages 234 → 10 (the nine blog posts’ editorial links, X15’s, and the archive pages’ round-0 row, X14’s), pages carrying one 2,372 → 24, targets reached 1,342 → 23, texts repeated within one page 37 → 0; with the blog posts’ source pages left out, one text, the round-0 row. X12 stays STARTED until the Seobility crawl that is its external check (the operator starts it by hand)
**Every link says where it goes.** The second of the eight Seobility PRs (the operator’s word of the 2nd on the plan page, its defaults). Seobility judges a link text site-wide, so “FP1” leading to 97 session pages was one fault on every page with the rail; a Sonnet critic replayed the rule over a 3,190-page crawl of prod (237 texts leading to two or more pages; the hidden spans read, `title` and `aria-label` not) and the plan’s second version folded its findings. No href changes.
- **Readers see:** the back links on a session page read “Back to the {series} {round} weekend →”; the calls to action on the weekend pages, the hubs and the tabs name their series (“Formula 1 standings →”, “Formula 1 news →”, “Formula 1 season results →”); the home’s “Also racing” row names each weekend beside its series; the changelog index names the release; the current session’s chip in the rail is no longer a link and the chips no longer show the session’s full title on hover (the hidden span carries those words now); the blog covers are no longer tab stops of their own; everything else is for screen readers and crawlers (a hidden identity after “FP1”, “Preview →”, “Report →”, “Classification →”, “Circuit guide →”, “.ics” and the rest).
- **Editors get:** nothing new.
- **Files (33):**
  - `lib/weekend.ts`, `lib/weekend.test.ts` · `weekendAnchorName` and `sessionAnchorName`; the unit cases and the injectivity over every curated weekend and session.
  - `app/(app)/series/[slug]/weekend/[round]/[session]/page.tsx` · the rail’s hidden identities and its current chip as a span, the arrows, the back links, the season results link.
  - `app/(app)/series/[slug]/weekend/[round]/page.tsx`, `components/weekend/WeekendSchedule.tsx` · the schedule and result rows, the race page, the circuit guide, the preview, the news, standings, table and next-round links, the calendar link.
  - `app/(app)/series/[slug]/page.tsx`, `components/SeriesPageView.tsx`, `components/SeriesPageView.test.tsx` · the reference strip and the phone cards, the report and preview links, the standings block, the calendar link; the tab foot’s suffix, tested.
  - `components/HomeLead.tsx`, `app/(app)/blog/page.tsx`, `components/data/DataRegionViews.tsx`, `lib/design/component-render.test.tsx` · the “Also racing” row’s words, the blog covers’ hidden titles (the covers `aria-hidden`, out of the tab order), the weekend report links, the circuit view’s guide; the Podium and Circuit assertions re-pointed to the new words.
  - `content/information/answers/what-is-gt-world-challenge.md`, `content/information/answers/what-is-the-nascar-cup-series.md`, `content/information/answers/how-rally-racing-works.md` · the “how a race weekend works” links name their series; the second “World Rally Championship” link says what it leads to.
  - `app/(app)/information/page.tsx`, `app/(app)/information/series-guides/page.tsx`, `app/(app)/f1/analysis/page.tsx` · the weekend chips and the per-series guides, the four guide links per series, the qualifying and race-story links.
  - `components/tabs/ResultsTab.tsx`, `components/tabs/ResultsTab.test.tsx`, `components/tabs/DriversTab.tsx` · the classification links’ words through `RoundLinks.seriesName`, the race titles’ hidden words with the series and the round (Formula E’s doubleheaders share a name); the counts moved to the new words; the drivers tab’s standings link.
  - `app/(app)/drivers/[slug]/page.tsx`, `app/(app)/changelog/page.tsx`, `app/(app)/archive/[season]/[slug]/weekend/[round]/page.tsx` · the preview and compare links, the release link, the live-page link.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · X12 started; its scope, defaults and acceptance rewritten to the plan’s second version; the evidence.
  - `SCHEDULE.md`, `docs/HANDOFF.md` · the slot; the late state of the 2nd and the 5th (the schedule file’s line endings restored to CRLF after the rebase).
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · this entry and the trio, 1.0.244.
- **Verified:** tests first (nine red across four files), then green (the helpers, the injectivity, the classification links, the Podium and Circuit views, the foot); the full suite → 275 files, 2,660 tests green after the last edit (two workers, 99 s); `npx tsc --noEmit` → 0; `npm run lint` → 0 errors; `DATA_SOURCE=db npm run cf:build` clean; `npx wrangler deploy --dry-run` → Total Upload 40,230.55 KiB / gzip 8,778.38 KiB (1.0.243: 40,202.38 / 8,773.67; 61 % of the ceiling); the testing Worker through `npm run deploy:testing`: version c8de83bc with the prerender cache filled (11,880 entries; the gate numbers were first read on 86757a5f and held after the reviewer’s fold); the first gate on the testing Worker 237 → 53 texts before the follow-ups (the nofollow chips the critic’s crawler mis-read, the race titles, the covers, two content links); the gate after them → over 3,191 pages, texts leading to two or more pages 234 → 10 (the nine blog posts’ editorial links, X15’s, and the archive pages’ round-0 row, X14’s), pages carrying one 2,372 → 24, targets reached 1,342 → 23, texts repeated within one page 37 → 0, link texts over 120 characters 426 → 431 on the whole site (the reviewer counted +20 before its fold); with the blog posts’ source pages left out, one text left: the round-0 row (the baseline re-crawled with the repaired crawler: 234 texts leading to two or more pages (230 beyond the chrome), 2,372 pages carrying one, 1,342 targets reached, 37 texts repeated within one page on 417 page-text pairs (x12-prod2-gate.log, the night of the 2nd)); the 137-page title sweep unchanged (136 pages across every family: titles over 60 characters 0, repeating a word 1, duplicate titles 0, descriptions under 70 characters 1 and over 155 1, as before X12; /series/imsa/weekend/0 answers 404, X14’s); photographed at 390 and 1440 (x12-photo-session-390/1440, x12-photo-weekend-390/1440 and x12-photo-hub-390/1440.png in the paddock-x10 scratch directory: the rails unchanged to the eye, the current chip lit as before, the back links on two lines at 390 px, the calls to action reading as planned).
- **Review:** a fresh-context Sonnet reviewer (one agent, ~340,000 tokens, 25 min) read the diff once the PR was open: MERGEABLE AFTER FIXES; the helpers injective by its own probe over the curated files, no href changed, every hidden span inside its link after the label, every call site threaded, no test weakened, the gate numbers matching their logs. Its fixes, folded in the follow-up commit: the hidden weekend name pushed 20 links on 16 pages over Seobility’s 120-character length (the race rows that carry a winner now keep their winner and margin as their identity; a session named after its event says the weekend once), the one text the gate leaves is on the 2026 archive pages of NASCAR Cup and MotoGP (not the F2 and F3 hubs), a stray heading and a stale paragraph in the records, the file count, the entries’ dates, the schedule file’s line endings, the populate count, lint rerun after the last edit, two dated lines in the ledger’s changes for the X10 and X12 scope rewrites. Named and left: the class, cup and round words, the rail, the arrows and the rows are proven by the crawl, not by a unit test; components/data/DataRegionViews.tsx keeps a race title of its own without the series words (latent: no page renders it today).

## #1125 · 1.0.243 · X10b · opened 2026-10-02 18:43:05Z; squash-merged 2026-10-02 20:32:16Z as 512ac6dd on the word “restart x12, merge”; prod carries it from 20:38:18Z (the Carb Day Practice title without its stub, the footer 1.0.243)
**The reviewer’s findings on the titles and descriptions, folded.** #1124’s fresh-context reviewer reported after the merge (MERGEABLE AFTER FIXES; the width model measured against the Arial file, all 1,158 weekend and session pages crawled on the testing Worker). Two defects were live: 23 session titles ending in a dangling “·” and 16 event-named weekends sharing their title with their only session page.
- **Readers see:** no title ending in “·”; an IndyCar or NASCAR race page titled “… race” apart from its weekend page; long team and release names fitting the tab; the Greek headline cut a word earlier; the series-guides page’s title and snippet fitting; the news tab’s snippet naming its one source; nothing on the pages.
- **Editors get:** nothing new.
- **Files (24):**
  - `lib/site.ts`, `lib/site.test.ts` · the trailing separators and the “· round” stub (the second review), the parenthesis, the glyph widths and the capital default, the suffix from `SITE_TITLE`, the suffix’s words as repeats, the full-stop clause, the empty tail, `titleFits` inlined; the calibration and the array form tested.
  - `lib/weekend.ts`, `lib/weekend.test.ts` · the race kind for an event-named session, the session name’s prefix, the feed code as one word, the race keeping the series and the round number when even “… race” is too wide (“Race · IndyCar round 14”), the weekend page’s own title filtered out of the session’s variants; the pairs distinct.
  - `lib/tabs.ts`, `lib/tabs.test.ts` · the news source; the single-event hub’s description.
  - `components/SeriesPageView.tsx` · the hub’s kind passed; one import line for lib/tabs.
  - `app/(app)/series/[slug]/weekend/[round]/[session]/page.tsx`, `app/(app)/series/[slug]/weekend/[round]/page.tsx` · the race kind passed; the descriptions through `fitDescription`.
  - `app/(app)/teams/[slug]/page.tsx`, `app/(app)/changelog/[release]/page.tsx`, `app/(app)/information/series-guides/page.tsx`, `app/(app)/information/[topic]/[slug]/page.tsx`, `app/(app)/blog/[slug]/page.tsx` · the titles fitted; the width check inlined; no tail on a short summary.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · X10 back to started until the crawl that is its acceptance; its scope, defaults and acceptance in pixels; the evidence.
  - `SCHEDULE.md`, `docs/HANDOFF.md`, `IDEAS.md` · the follow-up; the crawl to start by hand.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · this entry, the corrections to #1124’s, and the trio, 1.0.243.
- **Verified:** tests first (six red across three files), then green (five files, 27 tests); the data probe over the curated files; the full suite → 275 files, 2,657 tests green (the default worker count, 4 GB free) after the second review’s fold (2,656 before it); `npx tsc --noEmit` → 0; `npm run lint` → 0 errors; `DATA_SOURCE=db npm run cf:build` clean; `npx wrangler deploy --dry-run` → Total Upload 40,202.38 KiB / gzip 8,773.67 KiB (1.0.242: 40,177.09 / 8,764.16; 61 % of the ceiling); the testing Worker through `npm run deploy:testing`: version b75a8ecc with the prerender cache filled (11,870 entries); the 137-page sweep across every family measured in Arial: titles over 580 px 0, repeating a word 1 (the editorial question’s “the”), duplicate titles 0, descriptions over 1,000 px 0 and under 440 px 1 (/changelog/broadcast at 430 px, above Seobility’s 400), the widest title 567 px, the widest description 983 px; the reviewer’s crawl of every weekend and session page there → 1,158 pages (217 weekends, 941 sessions), 1,153 answering 200 and the five round-0 addresses 404 on both crawls (X14’s): titles ending in a separator 23 → 0, titles shared by two pages 16 → 0, descriptions over 1,000 px 3 → 0, no title over 580 px before or after, the widest title 570 → 569 px, the widest description 1,126 → 976 px; 80 titles changed in all (23 for the separator, 16 for the shared title, 41 for the corrected glyph widths and the feed-prefix rule).
- **Review:** a fresh-context Sonnet reviewer (one agent, ~380,000 tokens, ~20 min) read the diff once the PR was open: MERGEABLE AFTER FIXES; it re-measured the model in Arial over the 1,153 crawled pages and 2,038 curated rows (no separator, no shared title, none over 580 px) and gave three fixes, folded in the follow-up commit: the “· round” stub six live titles still ended in, the team titles’ middle variant (the Corvette pair apart; the Mercedes pair named), the social-cards sentence still wrong in the code comment, the ledger and 1.0.242’s entry; its nits named in the entry and left for the next pass.

## #1124 · 1.0.242 · X10 · opened 2026-10-02 15:20:30Z; squash-merged 15:24:05Z as 7a353666 on “merge” (~15:23Z); prod carries it from 15:32Z (checked on eight pages: “Formula 1 2026 standings”, “Who won the 2020 Formula 1 championship?” without the suffix, “Formula 1 2026 season” for the hub, “Norris takes the last Dutch Grand Prix” for a post, the descriptions 83–159 characters)
**Titles and descriptions, the first of the eight Seobility PRs.** The operator’s word of the 2nd (“merge pr e and go on the seven prs”) on the plan page https://claude.ai/code/artifact/20564572-68db-4f4e-ba6d-7e19ead87ef4. Every page’s `<title>` fits Seobility’s 580 px with the layout’s suffix (a width model of Arial, the crawl’s rows reproduced within one per cent), repeats no word and is never cut mid-word; every meta description sits between a 440 px floor and the 985 px ceiling. A Sonnet plan critic before code (its notes folded; the agent died on the session limit).
- **Readers see:** the browser tab’s title and the search snippet, nothing on the page: a session reads “Race, Azerbaijan Grand Prix — Formula 1”, a Formula 2 qualifying “Qualifying, Australian Grand Prix — F2”, a tab “Formula 1 2026 standings”, a hub “Formula 1 2026 season”, a post its headline’s first clause; the eight Indianapolis 500 sessions no longer share one title; an answer whose question does not fit beside “ — Paddock Tracker” keeps the question whole and drops the suffix (most “who won” questions): the operator’s call whether a shorter brand suffix should replace that.
- **Editors get:** nothing new.
- **Files (29):**
  - `lib/site.ts` · the width model and the three rules: fitTitle, shortTitle, fitDescription.
  - `lib/site.test.ts` (new) · the rules’ tests.
  - `lib/weekend.ts`, `lib/weekend.test.ts` · sessionPageTitle, weekendPageTitle, roundShortLabel and their cases (the crawl’s own titles).
  - `lib/tabs.ts`, `lib/tabs.test.ts` · describeTab through the rules with the single-event roll as past winners; describeHub; every series × tab × kind within the budgets.
  - `components/SeriesPageView.tsx` · the hub reads describeHub; the tabs pass the series’ kind.
  - `app/(app)/series/[slug]/weekend/[round]/[session]/page.tsx`, `app/(app)/series/[slug]/weekend/[round]/page.tsx` · the two titles, the place and the feed’s code passed.
  - `app/(app)/drivers/[slug]/page.tsx`, `app/(app)/teams/[slug]/page.tsx` · the descriptions as variants.
  - `app/(app)/information/[topic]/[slug]/page.tsx`, `app/(app)/information/[topic]/page.tsx`, `app/(app)/information/page.tsx` · the question kept whole, without the suffix when it does not fit beside it; the topic index’s title fitted; the summaries, the indexes and the index through the rules (the social card keeps the whole summary).
  - `app/(app)/blog/[slug]/page.tsx` · the headline’s first clause and the summary’s first sentence for the tab and the snippet.
  - `app/(app)/series/page.tsx`, `app/(app)/write-for-us/page.tsx` · one clause shorter; the title “Write for us”.
  - `app/(app)/changelog/[release]/page.tsx`, `app/(app)/changelog/[release]/page.test.tsx` · a one-line story gets the release notes’ sentence; the test follows.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · R18 DONE with PR D’s and PR E’s merges; the eight Seobility slots X10–X17 with the dated line of the word; X10’s evidence; 78 slots rehashed.
  - `SCHEDULE.md`, `docs/HANDOFF.md` · the merges, the plan’s word, X10.
  - `IDEAS.md` · three lines: the editor’s short title for posts, the suffix alternative, the testing deploy’s cache (listed late: the reviewer counted 29 files against 28 named).
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · this entry, the merge lines of #1122 and #1123, and the trio, 1.0.242.
  - Corrected by #1125: the social cards carry the fitted strings (the sentence “nothing on the page” holds; the “social cards keep today’s full strings” claim did not); the topic indexes read “Formula 1 & Open-Wheel answers”; the testing Worker’s numbers describe a build before the last two folds.
- **Verified:** tests first (ten red across three files, then the changelog test on the new tail), then green: the four files → 21 tests; the data probe over the curated files (150 tab titles and descriptions, 15 hubs, 647 drivers, 252 teams, 10 topic indexes, 929 sessions, 199 weekends: nothing over a budget, no duplicate, no ellipsis, one inherent repeat); the full suite (npx vitest run) → 275 files, 2,654 tests green at the default timeouts with four workers (the machine had 2.9 GB of memory free with Docker and the browsers open; the default worker count swapped and timed out the heavy designer and calendar tests, which pass alone, 120 of 120); `npx tsc --noEmit` → 0; `npm run lint` → 0 errors (the two known warnings); `DATA_SOURCE=db npm run cf:build` clean; `npx wrangler deploy --dry-run` → Total Upload 40,177.09 KiB / gzip 8,764.16 KiB (1.0.241: 39,961.41 / 8,697.45; 61 % of the ceiling; the width table rides in every route chunk); the testing Worker: 137 pages across every family on version 82c62596 with the prerender cache filled: titles over 580 px 78 → 0, repeating a word 35 → 1 (an editorial question’s “the”), duplicate titles 3 → 0, descriptions over 1,000 px 66 → 1 (/series, trimmed in the last fold to 973 px) and under the floor 2 → 1 (/changelog/broadcast, its tail renamed in the last fold to 430 px, above Seobility’s 400); the four prerendered pages that answered 404 before the cache was filled answer 200; `npx tsx scripts/parity-page.mts` on three bodies → identical: 3 pages (a race session, a driver, an answer).
- **Review:** a fresh-context Sonnet reviewer was reading the diff when the operator’s word “merge” came (~15:23Z); the merge went first on the word, and the reviewer’s report, once in, is folded as a follow-up PR if it finds anything

## #1123 · 1.0.241 · R18 PR E · opened 2026-10-02 11:55:50Z; squash-merged 12:38:50Z as 907b1431 (rebased onto main after PR D’s squash, its five commits replayed clean, the PR retargeted to main), prod checked 12:43Z
**The search box, the champions’ links across every roster, the back-link strip, the desktop season strip.** The operator’s words of the 2nd: “search box next”, the two defaults let stand, and “D but the words points wins and margin should be above the value”. A Sonnet plan critic before code; its two blocking findings folded (the island’s root, the lookup’s fourteen). Stacked on #1122 (PR D): the branch is rebased onto main after D’s squash, the trio union-resolved. New files (the law): the island and its test, named in the plan; the merge word covers them.
- **Readers see:** a search box in the roll of honour’s bar (type a driver, a team or a year); on wide screens every season as a strip of its own with the cells aligned down the page; fourteen champions’ names linking to their driver pages; no stray “← Formula 2” under the tabs; nothing else (the parity below).
- **Editors get:** nothing new (the Roll of honour view carries the box and the strip for any series composed over the Champions source).
- **Files (20):**
  - `components/data/RollOfHonourSearch.tsx` (new) · the client island: the box, the match rule over the slugified haystack, the hiding and the counts.
  - `components/data/DataRegionViews.tsx` · the bar with its chip scroller and the box; the season wrappers with their haystacks; the strip from lg with its seven cells; the era row’s box everywhere; the empty line.
  - `lib/people.ts` · `driverAnywhere(series, name)`.
  - `lib/design/source-read.ts` · the champions reader links the champion through every roster.
  - `components/SeriesPageView.tsx` · no back link on the composed page; the stale banner’s strip only when it speaks.
  - `components/data/RollOfHonourSearch.test.tsx` (new) · the match rule; the box over the real view; two regions apart; hydration.
  - `lib/design/component-render.test.tsx`, `lib/people.test.ts`, `lib/design/source-read.test.ts`, `components/SeriesPageView.test.tsx` · the strip, the bar, the wrappers; the lookup; the links; the shell.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · R18’s evidence with PR E, the needsWord line at PR E, the dated line of the 2nd’s words; `node docs/plan/render-ledger.mjs --rehash` → 70 slots rehashed.
  - `docs/HANDOFF.md` · the LATEST block at PR E and the crawl’s pickup.
  - `SCHEDULE.md`, `IDEAS.md` · the session-63 item 14; the search line closed into PR E; the stale banner’s words.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · this entry and the trio, 1.0.241.
- **Verified:** tests first (five failing tests across four files, the island’s own test file not yet loading), then green; the full suite (npx vitest run) → 274 files, 2,642 tests green at the default timeouts; `npx tsc --noEmit` → 0; `npm run lint` → 0 errors (the two known warnings); the local server at 1440 (the strips, the box, a query typed and photographed) and 390 (the box under the chips, a chip tapped); `DATA_SOURCE=db npm run cf:build` clean; `npx wrangler deploy --dry-run` → Total Upload 39,954.88 KiB / gzip 8,694.32 KiB (1.0.240: 39,853.15 / 8,673.15; 61 % of the ceiling) (the island weighs 1,823 B minified, 965 B gzip, and rides inside the route chunks that already carry the frame’s client pieces (thirty chunks of 63–94 KB carry it in this build), no chunk of its own); the testing Worker: version 1920afd2: /series/f2/champions 368,148 · 27,700 · 194,125 bytes of HTML · wire · flight, the box, 21 strips, 14 driver links, no back link; `npx tsx scripts/parity-page.mts` on the fourteen other champions tabs → identical: 14 pages. After the review’s fold: the six files 104 green (5 files, 83 before the island’s own), `npx tsc --noEmit` 0, `npm run lint` 0 errors, the ledger test green after the rehash, the full suite (npx vitest run) → 274 files, 2,642 tests green in 53 s at the default timeouts.
- **Review:** a fresh-context Sonnet reviewer read the diff, read-only, ran the six files, tsc and lint, and worked the testing Worker in its own browser (real keystrokes, the chips tapped, the bar measured): MERGEABLE AFTER FIXES, no blocking finding; two should-fixes (this entry’s file count; the ledger’s needsWord line still naming the defaults PR, no dated line for the 2nd’s words) and six nits (the strip’s first cell showing square at the rounded corners; the box’s 13 px from 640 px, so an iPad zooms on focus; the root’s unused id; three cases unpinned: the decades’ scroll margins, the fault path’s back link, the unconfigured strip; the records’ precision: the red count, the critic’s should-fix count, a whitespace-only schedule line, two Inbox lines built but not closed, the stacked branch unnamed; the wrapper’s indentation). All folded: `overflow-hidden` on the strip, the 13 px from lg, the id dropped, the three asserts, the records corrected, the dated line in the ledger. Its final report added one should-fix, typing from inside the roll stranding the reader (the shorter roll carries the sticky bar out of view): folded, the island brings the roll’s top back under the header when the reader had scrolled in, and Enter closes the phone keyboard (a nit), each with a test; the testing Worker (the second deploy, Total Upload 39,961.41 KiB / gzip 8,697.45 KiB): typing “ga” and “hamilton” from inside the roll (scrolled 2,834 px at 1440, 5,198 px at 390) brings the roll’s top to 56 px under the header, the box at 65 px (1440) and 99 px (390), the first match at 182 and 220 px, the focus kept, Enter blurring the box; the parity on the fourteen other champions tabs → identical: 14 pages; the full suite after the fold → 274 files, 2,643 tests green. On phones the sticky bar is 88 px tall under the 51 px header for the length of the roll: named, the operator’s call. Its own full suite twice had one unrelated 5 s timeout (the calendar Filters case); my rerun after the fold: 274 files, 2,642 tests green in 53 s at the default timeouts.

## #1122 · 1.0.240 · R18 PR D · opened Fri 2 Oct 12:17 (09:17Z); squash-merged 12:37:31Z as b2679a30 on “merge pr e and go on the seven prs” (PR E carried PR D), prod checked 12:43Z
**Fornaroli’s photo beside the Reigning champion card; the phone card after the operator’s drawing.** Two words of the 2nd: “also upload it” (the photo went to prod by the build session’s hand: the file into the media bucket, the asset row through the Management API after a rehearsal) and the drawing of the roll of honour’s phone card (a season band with points and wins, the two champions side by side, the runner-up’s row with points and margin, every cell ruled).
- **Readers see:** the photo beside the reigning champion from lg (the halves stack below it); on phones every season’s card in the drawn shape, each its own box with space between, the season in bold capitals in the brand colour; nothing else (the parity below).
- **Editors get:** nothing new (the photo is an asset of the store like any other, with its caption, credit and licence).
- **Files (14):**
  - `lib/design/components.ts` · `F2_CHAMPION_PHOTO` the uploaded asset’s id (the comment states the invariant); `reigning` a half, the `photo` image half beside it.
  - `components/data/DataRegionViews.tsx` · the Roll of honour’s card below lg after the drawing, then the operator’s second look (each card its own rounded box with space between, the season band in red bold capitals, the points in red); the stat line gone; `CARD_LABEL`.
  - `lib/design/components.test.ts`, `lib/design/component-render.test.tsx` · the halves and the pinned id; the cards’ bands, champions, rookie lines and runner-up rows, the bare season.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · R18’s evidence with PR D; needsWord; 70 slots rehashed.
  - `SCHEDULE.md`, `IDEAS.md` · the session-63 item 13; the phone card line closed into PR D with the data gap named and the search box proposed.
  - `docs/HANDOFF.md` · the session-64 pickup block at PR D.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · this entry and the trio, 1.0.240.
- **Verified:** tests first (two red, then green); the full suite (npx vitest run) → 273 files, 2,637 tests green at the default timeouts; `npx tsc --noEmit` → 0; `npm run lint` → 0 errors (the two known warnings); the local server (the asset row mirrored into the local database): /series/f2/champions at 390 (the cards: the band, the two champions, the runner-up’s row, measured 346 px wide) and 1440 (the two halves, the figure with its caption; the image itself answers 404 locally, no bucket); the first commit’s build (the later commits change the card’s markup and classes alone): `DATA_SOURCE=db npm run cf:build` clean; `npx wrangler deploy --dry-run` → Total Upload 39,853.15 KiB / gzip 8,673.15 KiB (1.0.239: 39,849.49 / 8,672.57; 61% of the 64 MiB ceiling); the testing Worker: version 37803c92: /series/f2/champions 296,281 · 25,620 · 156,593 bytes of HTML · wire · flight, the photo drawn beside the Reigning champion card with its caption, credit and licence, the 21 phone cards in the drawn shape, a 200; `npx tsx scripts/parity-page.mts` on the fourteen other champions tabs → identical: 14 pages; the photo on prod: https://paddock-tracker.com/media/2026/10/4923cb28-fb30-4faf-8baf-1ef2f3862be1.jpg answers 200 image/jpeg, immutable; the asset row read back (id 56d86c87-b357-4355-a45f-80be810b7401, 1200 × 675, 175,571 bytes).
- **Review:** a fresh-context Sonnet reviewer (389,692 tokens, the four commits): MERGEABLE AFTER FIXES, no blocking finding; the should-fixes folded (a cell only with its value, since the Champions preset serves series whose files lack wins or the runner-up’s points: the band’s PTS and WINS cells and the runner-up row’s Points and Margin cells draw only with a number, the row’s columns sized to its cells, with tests; the entry’s file count and the handoff line; the gate lines named as the first commit’s; “red” as the brand colour put to the operator as a question, since the brand token is amber on the default dark theme and red on Paper) and the nits (a test for a card whose champion’s team differs from the teams’ champion, a decimal points figure, the era row’s box; the names wrap anywhere at 320 px; the photo constant’s comment states the invariant; the second look’s visible changes in the release line and the entry); not taken and named: the first image’s preload on phones (the stacked photo starts below the fold; the rule stands for the page’s first photo), the Commons file page link (the asset model has no field), Assets › Delete checking no recipe (rule 10’s gap, an Inbox line). The reviewer verified the photo on prod (200, image/jpeg, 175,571 bytes, 1200 × 675), the testing Worker’s halves and 21 cards with no overflowing cell at 390, the second look by an in-memory Tailwind compile and a class swap on the live page, the desktop rows byte-identical from lg, the F3 tab identical, tsc 0, lint 0 errors, the named tests green, no assertion weakened.

## #1121 · 1.0.239 · records · opened Fri 2 Oct 04:43 (01:43Z); the merge on the standing word
**The session-63 close: R18’s three PRs on prod, the operator’s six points of the 2nd.** Records only: the ledger’s evidence with the apply and PR C’s merge and prod check, the Inbox’s six lines, the schedule’s item 12, the handoff’s pickup block for session 64, the trio.
- **Readers see:** nothing.
- **Editors get:** nothing.
- **Files (10):**
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · R18’s evidence (the apply at ~01:29Z with its counts, #1120 merged 01:31:08Z as b2b4ff27, prod checked ~01:42Z: 235,517 · 23,338 · 123,637 bytes of HTML · wire · flight, the two card rows, no mono foot, the fourteen tabs identical) and its needsWord (the phone card’s drawing, “upload it”, the trend chart slot’s place); 70 slots rehashed.
  - `IDEAS.md` · the six points of ~01:20Z on the 2nd, one line each, with the ESPA page.
  - `SCHEDULE.md` · the session-63 item 12.
  - `docs/HANDOFF.md` · the session-64 pickup block: R18’s three PRs on prod, the words the next steps wait for, the recipe of the photo’s upload by my hand, the defaults PR, the trend chart and driver database slots.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · this entry and the trio, 1.0.239 (the lockfile’s two version fields).
- **Verified:** node docs/plan/render-ledger.mjs --rehash → 70 slots; npx vitest run lib/design/plan-ledger.test.ts → 6 green; prod’s /series/f2/champions fetched after the merge (the twelve cards with their sentences, the archive card’s new words, a cache HIT); scripts/parity-page.mts on the fourteen other champions tabs → identical: 14 pages.
- **Review:** none; records.

## #1120 · 1.0.238 · R18 PR C · opened Fri 2 Oct 00:56 (21:56Z on the 1st); the apply on “apply 20261001213000”, then the merge
**The doorways at the foot of the Formula 2 champions page.** The operator’s point of the 1st, drawn as three options and chosen as C: two card lists under their own headings, “More Formula 2” and “Around the site”, each card with a sentence written in the list editor; the shell’s mono foot leaves the composed page; the calendar box stays as the closing call. A sentence on a list entry is a new column, applied to prod before the merge.
- **Readers see:** the foot of /series/f2/champions as two rows of cards with a line each (the review page); nothing else (the parity below).
- **Editors get:** a Note on every entry of a list of their own (Shared Components › Lists), shown in the preview and drawn by the cards style.
- **Files (28):**
  - `supabase/migrations/20261001213000_list_entry_note.sql` (new) · the column with its cap; design_save_list re-created with it.
  - `lib/design/destinations.ts` · NavEntry.note.
  - `lib/design/list-edit.ts` · LIST_NOTE_MAX; the emptied note leaves; sameEntries compares it.
  - `lib/design/lists.ts` · parseEntries carries the note; the editor’s read and the pages’ lists select it; the shell’s loader does not.
  - `app/api/admin/design/lists/[key]/route.ts` · the note validated by role, trimmed, capped in words, sent only when present; a list a page’s recipe names cannot be deleted.
  - `components/designer/ListEditor.tsx`, `components/designer/ListsEditor.tsx` · the Note column, the preview, the sideways scroll; the help.
  - `components/page/RowPageView.tsx` · the card’s four parts; three columns from lg for a wide body list.
  - `lib/design/components.ts` · the recipe’s two doorway lists.
  - `components/SeriesPageView.tsx`, `components/tabs/ComposedTab.tsx` · no mono foot on the composed page; the node before alone.
  - `lib/design/lists.test.ts`, `lib/design/list-edit.test.ts`, `app/api/admin/design/lists/[key]/route.test.ts`, `components/designer/ListsEditor.test.tsx`, `components/page/RowPageView.test.tsx`, `lib/design/components.test.ts`, `components/SeriesPageView.test.tsx`, `components/tabs/ComposedTab.test.tsx` · the tests above, first red.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · PR B merged and checked on prod; R18’s scope with PR C, the dated line with the operator’s words, the evidence; 70 slots rehashed.
  - `SCHEDULE.md`, `IDEAS.md` · the session-63 item 11; the operator’s point closed into PR C.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · this entry and the trio, 1.0.238.
- **Verified:** tests first (seven red across six files, then green); the full suite (npx vitest run) → 273 files, 2,637 tests green at the default timeouts (after the review’s fold); `npx tsc --noEmit` → 0; `npm run lint` → 0 errors (the two known warnings); the local server with the migration and the seed applied: /series/f2/champions at 1440 and 390 (the two card rows with their sentences, the call-out, no mono foot); the Note column stands on its test (the local designer needs the operator’s sign-in); `DATA_SOURCE=db npm run cf:build` clean; `npx wrangler deploy --dry-run` → Total Upload 39,849.49 KiB / gzip 8,672.57 KiB (1.0.237: 39,847.02 / 8,671.81; 61% of the 64 MiB ceiling); the testing Worker: /series/f2/champions 217,984 · 22,150 · 114,422 bytes of HTML · wire · flight (the two list regions present and empty, no mono foot, the call-out) (prod’s design rows, the lists absent until the apply); `npx tsx scripts/parity-page.mts` on the fourteen other champions tabs → identical: 14 pages (the release string masked); the prod rehearsal in begin…rollback: the column, two lists, twelve entries with twelve notes, nothing stuck after the rollback.
- **The seed (on “apply 20261001213000”, the operator’s to edit after):** More Formula 2 → The 2026 title race (series:f2:standings; “Drivers and teams, updated after every round.”), The 2026 grid (series:f2:drivers; “Every driver on this year’s grid, with a profile for each.”), Every race of 2026 (series:f2:results; “Sprint and feature, with the full classification.”), Formula 2 in 2026 (series:f2; “The rounds, the next weekend and what changed.”), Formula 2 pieces (series:f2:blog; “Our own writing on the championship, as it comes.”), The wire (series:f2:news; “Formula 2 headlines from the sources we read.”). Around the site → Every session, your time (calendar; “Every championship we follow in one calendar, in your own time zone.”), The sport, explained (learn; “Plain answers to the questions fans ask.”), This weekend (home; “What is on across every series we follow, and what just happened.”), World champions (series:f1:champions; “Every Formula 1 champion since 1950, year by year.”), Formula 3 champions (series:f3:champions; “The feeder series’ roll of honour.”), Season archive (archive; “Race weekends of every championship, captured as they were run.”).
- **Review:** a fresh-context Sonnet reviewer (437,080 tokens): MERGEABLE AFTER FIXES, then folded: one blocking finding in the seed (the archive card said “frozen as it ended” of an archive whose one season still runs: reworded in the archive’s own words), four should-fixes (the records called the Formula 2 blog tab empty: it holds one post, noindex by every blog tab’s rule; the deploy-order guard had no test: the fake records the select strings now; the two recipe lists could be deleted with nothing saying so: refused in words now; the apply’s proof step: the testing page re-fetched past its cache for the twelve cards) and the nits (the import’s shape, a comment’s wrap, the aside gate on the third column, the seed’s divergences from the mockup named, the twelve rows quoted here, the ledger’s word on one apply). The reviewer verified: the nine files 141 green, the full suite 273 files and 2,635 tests, tsc 0, lint 0 errors, the fourteen other champions tabs and Home identical between prod 1.0.237 and testing 1.0.238, the testing page as the PR says, no assertion weakened.

## #1119 · 1.0.237 · R18 PR B · opened Thu 1 Oct 22:35 (19:35Z); the merge on the word
**The Formula 2 champions page in the operator’s design.** The second of R18’s two PRs: `/series/f2/champions` takes the shape of the operator’s Claude Design page in the site’s faces with the Appearance corners (“B”): the masthead with its eyebrow and standfirst, the Reigning champion card the full width (its photo half follows the upload), the roll of honour by decade with the era row and the sticky Jump-to bar, the two title tallies, the Keep exploring list (absent until the operator authors it) and the calendar call-out. Every piece is general and in the catalogue; the page is a recipe keyed by its concrete address, drawn by the tab route through the frame’s own assembly; the fourteen other champions tabs are byte-identical. The review page: https://claude.ai/code/artifact/c439f1f5-371e-4262-8e93-c7a533ce8c09
- **Readers see:** the Formula 2 champions page in its new shape (the 1440, 800 and 390 px views on the review page); any list cut to its first rows says “+ n more”; nothing else changes (the parity below).
- **Editors get:** the Page heading’s Eyebrow and Standfirst; the Data region’s Reigning champion and Roll of honour views over the Champions source; the series tabs as destinations in the Page Designer’s Target, link and go selects (under Series) and in the list editor’s selects.
- **Files (37):**
  - `lib/design/components.ts` · the heading’s eyebrow and standfirst (summarised: false; the help says ours); the View options reigning and honours; RecipeEntry a union over every region kind; recipeRegions; the F2 recipe (the card the full width, no photo half yet).
  - `lib/design/presets.ts` · the Champions preset’s view honours; Preset['view'] knows the two.
  - `lib/design/component-render.tsx` · the heading draws its eyebrow and standfirst; the dispatch of the two views on the honour-rows shape; the List’s `more`.
  - `components/data/DataRegionViews.tsx` · DataRegionReigning (the strip sized to its tiles, dt before dd), DataRegionHonours (the table from lg, the cards below it, the nav, the era row clear of the bar, a card’s pair only with its value), MoreFoot.
  - `lib/design/destinations.ts` · series:<slug> and series:<slug>:<tab> by rule, own-key lookups; seriesDestinationOptions.
  - `components/designer/ListEditor.tsx` · the series tabs in the two selects, flat by label.
  - `components/designer/page-designer-model.ts` · goOptions’ Series group; splitRecipe names component entries only.
  - `components/designer/PageDesignerProperties.tsx` · DestinationOptions draws the Series group.
  - `lib/design/page-frame.tsx` · composedBody out of framed.
  - `components/tabs/ComposedTab.tsx` (new) · the composed tab between the shell’s nodes before and after; the children (the whole legacy layout) on the fault path.
  - `components/SeriesPageView.tsx` · the composed branch around the frame’s assembly; the legacy layout one node, handed to ComposedTab whole.
  - `components/page/RowPageView.tsx` · the first Body image’s priority.
  - `scripts/parity-page.mts` (new) · the served body of an address before and after, normalised and compared, the footer’s release string masked.
  - `components/SeriesPageView.test.tsx` (new) · the composed branch (the back link, one BreadcrumbList, the foot, no shell masthead), the fault path’s whole legacy layout with its h1, the F3 tab legacy.
  - `components/tabs/ComposedTab.test.tsx` (new) · the F2 address composed between the nodes, the F3 one the children alone, the fallback on a throw and without a row.
  - `lib/design/component-render.test.tsx` · the two views from a saved document; the List’s foot; the heading’s eyebrow and standfirst; the tiles’ order and count; the roll’s breakpoint, nav, era offset and the card’s pairs.
  - `lib/design/components.test.ts` · the View options; the recipe check kind-aware; the F2 recipe with every kind; the round trip; the heading’s tile summary.
  - `lib/design/destinations.test.ts` · the rule, the lists held equal to the catalogue’s and the content’s, every option a tab the series renders, own keys.
  - `lib/design/page-frame.test.ts` · composedBody; the body-once invariant.
  - `lib/design/presets.test.ts`, `lib/design/definitions.test.ts`, `lib/design/component-definitions.test.ts`, `app/api/admin/design/definitions/[key]/route.test.ts` · the Champions preset’s view; the heading’s pins move by two (named).
  - `components/designer/page-designer-model.test.ts` · goOptions’ Series group after the catalogue’s and before the pages.
  - `components/designer/PageDesigner.test.tsx` · the Target select’s Series group; the two greyed-option notes name the Champions views (a model change the review found).
  - `components/designer/ListsEditor.test.tsx` · the list editor’s select lists the series tabs flat.
  - `components/page/RowPageView.test.tsx` · the first Body image’s priority.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · R18’s evidence with PR B’s gates and the review, corrected; 70 slots rehashed.
  - `SCHEDULE.md`, `IDEAS.md` · the session-63 items 4–5; the recipe refs gap, describeTab’s champions line, the pieces left out, the bar’s offset and the table’s roles, the operator’s point on the page’s bottom.
  - `docs/HANDOFF.md` · the mid-build pickup for the compaction and the review’s to-do.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · this entry and the trio, 1.0.237.
- **Verified:** tests first (red, then green) for each piece and for each review finding; `npx tsc --noEmit` → 0; `npm run lint` → 0 errors (the two known warnings); `npx vitest run` → 273 files, 2,633 tests green at the default timeouts; `DATA_SOURCE=db npm run cf:build` clean; `npx wrangler deploy --dry-run` → Total Upload 39,847.02 KiB / gzip 8,671.81 KiB (1.0.236: 39,523.55 / 8,586.69; 61% of the 64 MiB ceiling); the local server at 1440, 800 and 390 (the card the full width with its four tiles, the cards below lg with no name cut, one h1, one BreadcrumbList, the foot); the testing Worker: /series/f2/champions 219,849 · 22,369 · 115,363 bytes of HTML · wire · flight against 163,666 · 17,781 · 82,840 on prod 1.0.236; `npx tsx scripts/parity-page.mts` on the fourteen other champions tabs, prod before against the testing Worker after → identical: 14 pages; `scripts/parity-home.mts` → identical: 35 regions; a tab page’s client JS 834,012 → 835,025 bytes over 15 files. The prod-after check follows the deploy.
- **Review:** a fresh-context Sonnet reviewer (457,689 tokens): NOT MERGEABLE on one blocking finding, a correction of the author’s own (the two Page Designer cases failed on the greyed-option note’s new words, not at a timeout, and four records said otherwise); seven should-fixes (the photo half blank until the upload; the designer’s selects never drew the Series options; the table at md cut names; a hidden tile left a hole; the fallback lost the masthead; three tests missing) and the nits folded; two nits not taken and named (the bar’s offset and the table’s roles; the title-race link for a single-event series). The reviewer verified: tsc 0, lint 0, parity identical for the fourteen tabs and nine other tab kinds, Home identical, the testing page 200 with one h1 and one BreadcrumbList, every number equal to the content file, no test weakened.

## #1118 · 1.0.236 · R18 PR A · opened Thu 1 Oct 20:58 (17:58Z); the merge on the word
**The Formula 2 roll of honour: the facts and the Champions source.** The first of R18’s two PRs: the 21 seasons’ points, wins, podiums, runner-up and margin, nationality, era and rookie note, every row citing the archived official standings page and the season article it was read from; the Champions source, its shapes, presets and reader in the catalogue. One difference from the operator’s design: 2014’s runner-up points (229 against 204).
- **Readers see:** the Formula 2 champions tab’s depth line under each champion (“211 pts · 4 wins · beat Jak Crawford by 36”); the 21 Formula 2 “who won” Learn answers gaining “, clinching the title on N points”; the 2014 and 2017 answers’ notes reworded (the clinch totals were stated as the season’s).
- **Editors get:** the Champions source in the Data region’s Source picker with its three presets (Champions on the Table until PR B’s Roll of honour view; Drivers’ titles and Teams’ titles on the List).
- **Files (27):**
  - `content/series/f2/champions.json` · the 21 rows filled and cited (points, wins, podiums, runnerUp, runnerUpPoints, nationality, rookie where a page says so, era, sources).
  - `content/series/f2/champion-notes.json` · the 2014 and 2017 notes reworded, the official pages in their sources.
  - `lib/types.ts` · `Champion`: podiums, nationality, rookie, era, sources; the comments on wins and constructor.
  - `lib/nationalities.ts` (new) · the FIA codes and the countries; `countryName`.
  - `lib/design/sources.ts` · the eighteenth source, Champions: 27 columns; the count comment.
  - `lib/design/source-read.ts` · the reader: the derived columns, the suffix stripped, the roster links, every column on every row, the two tallies.
  - `lib/design/presets.ts` · the kinds, the source, the shapes honour-rows and title-rows, the group Champions, the three presets.
  - `lib/design/components.ts` · the Data region reads champions.
  - `lib/design/sources.test.ts`, `lib/design/presets.test.ts`, `lib/design/components.test.ts`, `lib/design/page-document.test.ts`, `lib/design/source-read.test.ts`, `components/designer/DataSourcesEditor.test.tsx`, `components/designer/DataWorkspace.test.tsx`, `components/designer/PluginsEditor.test.tsx`, `app/api/admin/design/data/sources/route.test.ts` · the counts and lists moved to eighteen sources, twenty-five groups and forty-six presets (each named as a model change); the reader’s two cases (a two-era fixture with a repeat champion and the roster’s names; the real Formula 2 file).
  - `lib/champions-integrity.test.ts` · nationality a code the site names, podiums hold the wins, an era on every row or none, sourced rows name https pages once each with an official host beside Wikipedia where they carry points, Formula 2’s eras split at 2017.
  - `lib/information/information.test.ts` · the Learn answers clinch a Formula 2 title on the curated points, in both eras.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · R18 STARTED on the plan’s approval, the dated line with the eight words and the plan critic, the evidence with the gates and the review; 70 slots rehashed.
  - `SCHEDULE.md`, `IDEAS.md` · the session-63 items 3–4; the Seobility export of the 1st for its turn; the designer tests’ timeouts noted.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · this entry and the trio, 1.0.236.
- **Verified:** tests first (12 red across nine files, then green); `npx tsx scripts/bundle-content.mts` then `npx vitest run` on the thirteen files → green; the full suite (npx vitest run) → 271 files, 2,618 tests green at the default timeouts; `npx tsc --noEmit` → 0; `npm run lint` → 0 errors (the two known warnings); the local server at `PADDOCK_ENV=production`: /series/f2/champions draws “211 pts · 4 wins · beat Jak Crawford by 36” and “beat Stoffel Vandoorne by 47”, /information/feeder-series/who-won-the-2025-formula-2-championship reads “clinching the title on **211** points”; every figure compared by script against the archived tables (the official surnames against the file’s and the article’s, the official points against the article’s) and by eye for 2005, 2014, 2017 and 2025. The Page Designer test file’s two heavy cases (P2.2, P2.24 A) pass only with time on this machine today, on main itself (4.1 s and 8.0 s on two runs of main’s own file), noted in the Inbox.
- **Review:** a fresh-context Sonnet reviewer (458,379 tokens): the 21 rows re-verified against their cited pages (0 differences, 21/21 archive URLs answering), no test weakened; two blocking findings (the public line said podiums, which PR B draws; the 2014 and 2017 notes stated the clinch totals as the season’s), five should-fixes (the fixture asserted no running count and no link; the official-source rule took any non-Wikipedia host; no pull-requests entry yet; the PR body’s placeholder and stale count) and the nits (the 2017 rookie citation, the type’s comments, the constructor-key guard, the Inbox path, the era-boundary test), all folded; MERGEABLE after the two text edits.
## #1117 · 1.0.235 · records · opened Thu 1 Oct 16:48 (13:48Z); the merge on the standing word
**R18, the champions page from the operator’s design, enters the ledger.** Records only: the slot with its decision scan (four questions for the word), the session-63 block in the schedule, the trio.
- **Readers see:** nothing.
- **Editors get:** nothing.
- **Files (8):**
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · the R18 slot (phase P2, planned) with its scan: the Formula 2 champions page in the shape of the operator’s Claude Design page, from general components over a Champions source, the 21 seasons’ facts curated first; the dated line with the operator’s word; 70 slots rehashed.
  - `SCHEDULE.md` · the session-63 block: the time plan, the won’t-touch line, the Active line.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · this entry and the trio, 1.0.235 (the lockfile’s two version fields).
- **Verified:** node docs/plan/render-ledger.mjs --rehash → 70 slots; npx vitest run lib/design/plan-ledger.test.ts → green; the design read after /design-login: get_project (F2 Champions Layout Design, PROJECT_TYPE_PROJECT, canEdit), list_files (five paths), get_file for the page, image-slot.js, support.js and .image-slots.state.json (the photo as a 67 KiB webp data URL with no credit).
- **Review:** none; records.
## #1116 · 1.0.234 · records · opened Thu 1 Oct 16:34 (13:34Z); the merge on the standing word
**B2 on prod and done with the check; the session-62 close.** Records only: the merge and prod measured, the slot closed; the baselines’ B2 section; the two follow-ups for the word in the Inbox; the handoff for session 63.
- **Readers see:** nothing (the classifications and the lighter tabs are 1.0.233’s).
- **Editors get:** nothing.
- **Files (11):**
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · B2 DONE with prod’s numbers; the dated line (B2 DONE, the two follow-ups for the word).
  - `docs/perf-baselines.md` · the B2 section: the method, the three tabs before, on the testing Worker and on prod, the race pages, the Worker, the review page.
  - `docs/HANDOFF.md` · the LATEST block: the session-63 build prompt (B2 done; the two follow-ups first for the word; X9’s idle count, the AdSense reading, P2.13 and the Phase 2 order; the state; the landmines with this session’s two new ones); the session-61 block demoted, its learning prompt kept there.
  - `SCHEDULE.md`, `IDEAS.md` · the session-61 items 17–18; the B2 Inbox line closed.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · this entry and the trio, 1.0.234 (the lockfile’s two version fields).
- **Verified:** node docs/plan/render-ledger.mjs --rehash → 69 slots; npx vitest run lib/design/plan-ledger.test.ts lib/record-notes-integrity.test.ts → green; prod 1.0.233 checked 2026-10-01T13:32:12Z (the tabs NASCAR 225,755 · 18,910 · 114,691, IndyCar 156,248 · 16,599 · 78,447, DTM 136,955 · 15,815 · 68,171; the Hollywood Casino 400 page 200 with its table, the Indianapolis 500 page 200 with its table, Mid-Ohio's race page 200 with its table and its weekend page 200 (“IndyCar · Honda Indy 200 at Mid-Ohio · Round 11”), round 18 200 (“IndyCar · WeatherTech Raceway Laguna Seca (Season Finale) ·…”), DTM's /series/dtm/weekend/1/race-2 200 with its table; the old Music City race address 404 (as named); the tabs' Classification occurrences 58 · 34 · 26 (two per earlier round), the IndyCar tab naming Mid-Ohio 3 times; every tab a cache HIT).
- **Review:** none; records.
## #1115 · 1.0.233 · B2 · opened Thu 1 Oct 15:12 (12:12Z); the merge on the word
**The event-named races: NASCAR, IndyCar and DTM get their classifications.** The three results tabs X6 B left heavy take its shape, and the race session pages of the three series show their tables; IndyCar’s results are keyed by date against the curated rounds (its rows from round 12 on linked the wrong pages), DTM’s pages read the per-race source its tab reads. The review page: https://claude.ai/code/artifact/75d8a7b2-0e2a-491d-8869-23f78265c7c4.
- **Readers see:** the NASCAR, IndyCar and DTM results tabs with the latest round open and every earlier round one line with Classification →; those series’ race session pages with the classification table (positions, drivers, teams, time or status, points) where they said practice and qualifying classifications are not published; the NASCAR and IndyCar weekend pages marking their race with the winner’s box; the DTM weekend page’s real race table in place of the chart-derived one; IndyCar’s calendar with the Honda Indy 200 at Mid-Ohio as round 11 (its weekend and race pages new, its row on the tab linking them) and the rounds from Music City on moved up one number, their addresses with them (/series/indycar/weekend/11–17 change meaning, /18 appears; the old race-page addresses of those rounds answer 404 with no redirect; the frozen 2026 archive keeps the old numbering until re-captured); every IndyCar row reaching the right page; MotoGP’s and Formula E’s race pages showing no number on a DNF row (the parsers’ 100) as DTM’s and IndyCar’s do.
- **Editors get:** nothing.
- **Files (22):**
  - `docs/HANDOFF.md` · the LATEST block: B2’s state at the close of session 61 first, the state line, the agenda; the word of ~12:24Z.
  - `content/series/indycar/rounds.json` · the Honda Indy 200 at Mid-Ohio as round 11 (3–5 July); the later rounds 12–18.
  - `content/series/indycar/sessions.json` · the Mid-Ohio block (five timed sessions: the starts from indycar.com and Fox, the ends from the track’s timetable, the race’s an estimate as the other blocks’ are); the three later blocks’ numbers.
  - `content/circuits.json` · the Mid-Ohio circuit (Wikipedia’s coordinates, America/New_York).
  - `lib/rounds-calendar.test.ts` · the IndyCar 2026 calendar’s guards (18 contiguous rounds, Mid-Ohio at 11, every override inside its round’s dates).
  - `lib/results/session-classification.ts` · `EVENT_NAMED_RACE_SERIES`, `mainRaceSession`, `isRaceSession`, `indycarRoundByDate`, `raceResultPool`, `raceFor`; `dtm` in `RACE_SESSION_SERIES`; `fetchRoundClassification` through them, with the null positions and the empty time column for a bare Finished.
  - `lib/results-cache.ts` · the session classification key at v3 for every series but F1 (v2 was written by the testing Worker’s first B2 build into the store prod shares; F1’s entries carry past sessions through OpenF1’s lockouts and keep their key).
  - `components/tabs/ResultsTab.tsx` · `raceSessionFor` through `isRaceSession` with the round’s dates; the IndyCar panel on `raceResultPool`; the comments corrected.
  - `app/(app)/series/[slug]/weekend/[round]/[session]/page.tsx` · the race decided by `isRaceSession` for the video and the empty-state wording; the page-local flag renamed.
  - `app/(app)/series/[slug]/weekend/[round]/page.tsx` · the race session through `isRaceSession`; the race block through `raceResultPool` and `raceFor`; the decisive marking follows the race.
  - `lib/results/session-classification.test.ts`, `components/tabs/ResultsTab.test.tsx`, `lib/results-cache.test.ts` · nine new cases, the DTM case flipped, the key’s literal at v3.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · the B2 slot with its scan and evidence; R17 DONE on prod; the dated line; 69 slots rehashed.
  - `IDEAS.md`, `SCHEDULE.md` · Bing’s site scan mapped; the B2 line started; the session-61 items 13–16.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · this entry and the trio, 1.0.233.
- **Verified:** the tests first red (nine cases), then green · `npx tsc --noEmit` 0 · `npm run lint` 0 errors (the two known warnings) · `npx vitest run` 271 files, 2,579 tests · `DATA_SOURCE=db npm run cf:build` clean · `npx wrangler deploy --dry-run` Total Upload 39572.66 KiB / gzip 8600.58 KiB on the final build (1.0.232: 39460.94 / 8574.37; 60% of the ceiling) · the testing Worker (deployed, populated): the tabs’ HTML · wire · flight NASCAR 225,024 · 19,000 · 114,691 (prod 2,161,913 · 55,964 · 1,157,139), IndyCar 152,539 · 16,695 · 76,728 (826,895 · 29,417 · 442,454), DTM 136,568 · 15,911 · 68,171 (590,939 · 27,564 · 313,680), with 58, 32 and 26 Classification → links and one open accordion each; IndyCar’s round 11 row linking Music City’s page and round 12 Portland’s, rounds 15 and 16 the two Milwaukee races (by computation on the keyed pool; the D.C. row and the IndyCar and DTM pages at 390 not opened) · the browser on the testing Worker at 1440: the Hollywood Casino 400 page with its 36 classified cars (Larson first, the points column), the 110th Indianapolis 500 page with its 33 (Rosenqvist first; the week’s Fast Six and Pit Stop Challenge not the race), Portland’s page as round 12, DTM’s Zandvoort Race 2 with real gaps; at 390: the NASCAR race page, the NASCAR weekend page with the race marked and “Kyle Larson (CC) wins”, the DTM weekend page with the real table and the winning margin · the session page’s time column empty for NASCAR’s and IndyCar’s bare Classified or Finished (the mapper; re-shot after the fix); the weekend page’s block and the tab show the parsers’ statuses as before (NOTED: the NASCAR parser’s “(CC)” suffix and the status words are a parser clean-up of their own) · THE CURATION (~12:25Z–12:40Z): `npx tsc --noEmit` 0 · `npm run lint` 0 errors (the two known) · `npx vitest run` 271 files, 2,583 tests (one designer test timed out at 5 s under the full run and passed alone, 57/57; unrelated) · the venue match probed (`matchCircuitEntry` on the location and on the title alone → mid-ohio, America/New_York) · the dry run 39523.55 KiB / gzip 8586.69 KiB · the testing Worker on the curated build: the IndyCar tab 155,861 · 16,791 · 78,447 bytes of HTML · wire · flight (from 152,539 · 16,695 · 76,728 with Mid-Ohio's row added), 34 Classification → links for the 17 earlier rounds, one open accordion; Mid-Ohio's row linking /series/indycar/weekend/11/indycar-honda-indy-200-at-mid-ohio, Music City's round 12, Portland's 13, Laguna Seca round 18; the browser at 1440: Mid-Ohio's weekend page (Round 11 · 3–5 Jul, “Pato O'Ward wins”, the classification block with 25 classified, the five sessions in the reader's zone, the venue Mid-Ohio Sports Car Course with its circuit guide, “Round 11 of the 2026 season”) and its race page (the table: O'Ward 51 first, Lundgaard, Kirkwood; “15 more classified · Show all 25”; the chips FP1 · FP2 · Quali · Warm-up · Honda Indy 200); at 390: the tab's top; rounds 12 and 18 answering as Music City and Laguna Seca (curl)
- **Review:** a fresh-context Sonnet reviewer (379,613 tokens, 117 reads and runs): one blocking finding, Mid-Ohio’s row leaving the IndyCar tab and the round chips following the curated numbers, unnamed in the records, taken to the operator (named above now); six should-fixes folded (F1’s cache key left unversioned through OpenF1’s lockouts; the end-date rule ranking a race by its words before a same-day session, tested on two race-like days, and DTM’s Race 2 picked when present; MotoGP’s and Formula E’s DNF rows named; the records’ v3, dry-run numbers, file count and stamps; RELEASES’ size claim and “from Music City on”; the weekend block’s raw positions added to the Inbox line); its nits taken or noted (the race-number guard on every series, recorded in the ledger; F3’s curated “Feature Race 1/2” against FOM’s unnumbered name gives null, no visible change today). Verified sound: the call sites, the IndyCar dates in their windows, the real weekends’ main races, the overrides on DTM’s pool, the shared key function, the trio, no secrets, no weakened check. The operator’s word on the blocking finding (~12:24Z, three options drawn as the tab’s rows): the round curated first, then the merge. A second fresh-context Sonnet reviewer on the curation delta (commit e7e45f0e; 360,137 tokens, 133 reads and runs; its notes in the scratchpad): MERGEABLE, no blocking finding. Verified sound: the four sources fetched (indycar.com’s event page, the Mid-Ohio track’s timetable, Fox’s schedule, Wikipedia’s infobox; OpenStreetMap 0.11 km from the circuit entry, Open-Meteo’s zone) and every date, time, the day of week and the coordinates checked by node; the real pipeline run in a scratchpad vitest (the live feed, the overrides, groupByWeekend, rounds.json: 18 weekends, round 11 Mid-Ohio with five sessions, with an empty feed too); all 18 pool dates in exactly one window with the column index + 1 equal to the round, the testing build’s winners for rounds 11–18 equal to Wikipedia’s; the 7 targeted test files (92) and the full suite (271 files, 2,583) green, tsc 0, nothing weakened; the entry’s 22 files equal to the diff; the programme md byte-identical to a fresh render; the KV keys carrying the session slug (no old and new pair collides), the OpenNext cache keys carrying the build id, the sitemap without IndyCar weekends. Its should-fixes folded: the two placeholders filled; the PR body’s first paragraph corrected; two consequences named in the records (the old race-page addresses of the renumbered rounds answer 404 with no redirect, the operator’s call in the handoff; the frozen 2026 archive keeps the old numbering until re-captured). Its nits folded: CHANGELOG’s earlier bullet, two stale comments (session-classification.ts, indycar.ts), the calendar guard’s title, the records’ wording on the race’s end (an estimate, as the other blocks’ are); the Music City Monday race confirmed right (indycar.com lists the race on Monday 20 July after a Sunday rainout), its Inbox line closed; the dry run 49 KiB below the previous build, unverified by the reviewer, harmless at 60%.

## #1114 · 1.0.232 · R17 · opened Thu 1 Oct 13:48 (10:48Z); the merge on the word
**The home’s weekend box times in the reader’s zone.** The This weekend boxes drew each session’s start in the server’s clock (UTC: “04:30” for a 07:30 Athens start); now the three times go through the LocalTime piece as every other session time on the site. The review page: https://claude.ai/code/artifact/1311f2a3-0012-4d55-a10e-5269a25bc678.
- **Readers see:** the home’s This weekend boxes with the session’s start in their own time zone and the weekday beside it (“Fri 07:30”), the server’s first paint carrying the Athens time with its zone label until the page is interactive.
- **Editors get:** nothing.
- **Files (13):**
  - `components/HomeLead.tsx` · `timeLabel` replaced by `localTime`, a node through LocalTime, at the three sites; the countdown’s label is the session’s name.
  - `components/NextRaceCountdown.tsx` · the optional `labelNode` drawn above the digits; `label` keeps the aria text.
  - `components/HomeLead.test.tsx` · the R17 case (the Athens-fixed strings on the server render, no bare clock, the aria names the session).
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · the R17 slot with its scan and evidence; the dated line with the operator’s numbered words of ~11:05Z; 68 slots rehashed.
  - `IDEAS.md`, `SCHEDULE.md`, `docs/HANDOFF.md` · the chrome’s chunk experiment’s result (the count stays at 14; no slot; the toolbar’s weight declined); the session-61 items 10–13; the handoff’s experiment paragraph, its R17 paragraph and its state line for session 62.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · this entry and the trio, 1.0.232 (the lockfile’s own version field).
- **Verified:** the test first red (the Athens-fixed string absent), then green · `npx tsc --noEmit` 0 · `npm run lint` 0 errors (the two known warnings) · `npx vitest run` 270 files green and one designer test (components/designer/PageDesigner.test.tsx, the Appearance group’s dialog) timed out at 5 s once while the dev server compiled beside it, then green twice on its own (57 tests; a flake under load, unrelated to the change) · the local server at 390 and 1440 in an Athens browser: the box reads “Fri 07:30” above the digits for the 04:30Z start, the Also Friday row “Fri 11:00”, Also racing “Fri 10:00”, the aria “Time until F1 Bahrain GP - Practice 1” · `DATA_SOURCE=db npm run cf:build` clean · `npx wrangler deploy --dry-run` Total Upload 39460.94 KiB / gzip 8574.37 KiB (1.0.230: 39433.18 / 8564.55; +27.76 KiB: the LocalTime client reference joining the home’s server chunk and the day’s content bundle, not measured apart; 60% of the ceiling).
- **Review:** a fresh-context Sonnet reviewer (261,521 tokens, 65 reads and runs): one blocking finding folded (the new test read the real clock and would have gone red once the fixture’s session had passed; the clock is pinned as lib/home-model.test.ts does), three should-fixes folded (this entry’s file list and count, the stamps re-read from the real clock, the handoff’s lines that still said R17 was ahead), its nits taken (the unparsable-start claim reworded: unreachable, the loader’s toISOString throws first; the UTC-bucketed “Also <day>” heading beside a device weekday noted as a known edge west of UTC; the dry run’s growth explained). Verified sound: the six other countdown callers unchanged with their aria text, LocalTime’s hydration contract, the trio, the ledger’s hashes, no secrets, no weakened check.

## #1113 · 1.0.231 · records · opened Thu 1 Oct 13:35 (10:35Z); the merge on the standing word
**X9 on prod and done with the check; the learning track; the session-61 close.** Records only: the merge and prod measured, the slot closed; the baselines’ X9 section; the learning track decided and recorded; the handoff for session 62 and the learning session’s start prompt.
- **Readers see:** nothing (the lighter pages are 1.0.230’s).
- **Editors get:** nothing.
- **Files (11):**
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · X9 DONE with prod’s numbers and Seobility’s verdict; the dated lines for X9 on prod and for the learning track.
  - `docs/perf-baselines.md` · the X9 section: the method, the three pages before and after (testing and prod), the home’s files raw and wire, the Worker, Seobility’s verdict, the next lever.
  - `docs/HANDOFF.md` · the LATEST block: the session-62 build prompt and the learning session’s start prompt; the previous block demoted.
  - `SCHEDULE.md`, `IDEAS.md` · the session-61 items closed; the Inbox line for R17 (the home’s UTC times).
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json`, `package-lock.json` · this entry and the trio, 1.0.231 (the lockfile’s own version field).
- **Verified:** node docs/plan/render-ledger.mjs --rehash → 67 slots; npx vitest run lib/design/plan-ledger.test.ts lib/record-notes-integrity.test.ts → green; prod 1.0.230 measured at 09:36Z (15 · 17 · 15 script files with the beacon; the home’s 14 files 811 KiB raw / 256 KiB wire); Seobility’s live seo_check of prod’s home at 09:38Z without the JavaScript-files hint; the worktree `C:\Dev\Personal\Motorsport-learn` on branch `learn` with `npm ci` done.
- **Review:** none; records.

## #1112 · 1.0.230 · X9 · opened Thu 1 Oct 12:10 (09:10Z); the merge on the word
**The JavaScript count: the no-op browser Sentry leaves, one error boundary fewer.** Seobility counted 16 script files on the home; two of ours did nothing for a reader (the Sentry browser SDK with no DSN, a no-op on every page; `app/error.tsx`, a boundary above both root layouts that could never render inside one). Both leave, and with the last `@sentry/nextjs` import the server SDK the 0.288.0 diet had missed leaves the Worker bundle too. The review page: https://claude.ai/code/artifact/b9be6dd9-cd2e-416f-ac42-889da9e0522c.
- **Readers see:** nothing on any page; one script file fewer and about 244 KiB less script (80 KiB on the wire) on every page. Only in a fault: a fault inside the chrome (the header, the consent modal, the toolbar) or on an admin screen now lands on the global error page's own styled document instead of a boundary that drew above the root layout without its stylesheet; page faults keep their in-layout boundary.
- **Editors get:** nothing.
- **Files (16):**
  - `package.json`, `package-lock.json` · `@sentry/nextjs` out (`npx --yes npm@10 uninstall`, 92 packages by npm's count, 122 lockfile entries); the version 1.0.230.
  - `instrumentation-client.ts`, `instrumentation.ts`, `app/error.tsx` · deleted (the operator’s `git rm`; the files pasted in the plan).
  - `app/global-error.tsx` · the Sentry import and `captureException` gone; the console line and one comment stay.
  - `next.config.ts`, `docs/launch-checklist.md`, `IDEAS.md` · the comments and lines that claimed browser reporting corrected; IDEAS gains three Inbox lines (the stale prefetch chunks that 404 after a deploy; `lib/version.ts` shipping `package.json` whole; the layout’s and the renderers’ chunking as weight).
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · X9 STARTED with its scan, defaults and evidence; R16 “the calendar on phones” planned at the end of the order (the operator’s word of ~07:00Z); the Seobility MCP’s two defaults on “ok”; the X6 calendar number measured on prod; three dated lines; the acceptance’s number named (the HTML’s script files with a browser user agent, by the plan’s approval); the ledger rehashed (R16’s hash new).
  - `docs/perf-baselines.md` · the X6 calendar row: 442,552 · 43,446 · 352,739 on prod at 06:45Z.
  - `SCHEDULE.md` · the session-61 entry.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md` · this entry and the trio.
- **Verified:** `npm run lockfile:check` green on main and on the branch · `npx tsc --noEmit` 0 · `npm run lint` 0 errors (the two known warnings) · `npx vitest run` 271 files, 2,569 tests · `DATA_SOURCE=db npm run cf:build` clean, rootMainFiles 6 → 5, no SDK left in the build output · `npx wrangler deploy --dry-run` Total Upload 39433.18 KiB / gzip 8564.55 KiB (main 41338.39 / 8982.35; 60% of the ceiling) · the testing Worker (deployed, populated), the HTML’s script files with a browser user agent: the home 15 against prod’s 16, the session page 17 (18), the calendar 15 (16); the home’s own script files 811 KiB raw / 256 KiB wire against prod’s 1,055 / 336; the browser after idle: the home 20 of ours with the router’s prefetches and 1 stale (prod this morning 14 and 12 stale 404s); Seobility’s live check of the testing home with no JavaScript-files hint · the local server: the three pages at 1440 and the home at 390, the phone bar’s Calendar tap, the toolbar for the admin, the designer; the consent modal on a fresh visit of the testing Worker at 390, Allow all closing it; a throwaway `throw` in AppShell and in DesignerLoader landing on the global error page, both reverted.
- **Review:** a fresh-context Sonnet reviewer (298,648 tokens, 73 reads and runs): one blocking finding (the programme page rendered before the last ledger edit) and five should-fixes, all folded (the acceptance’s number named by the plan’s approval in a dated line; the browser’s idle counts and the wire bytes on the review page and in the records; the consent modal proven on the testing Worker; every Sentry hit dispositioned; the baselines’ cell marked as the placeholder’s replacement); its nits taken (the package count by npm, the ceiling share, the comment’s wording, the IDEAS line). Verified sound: the sixteen files and nothing outside them, no SDK left anywhere, the lockfile self-consistent, the laws kept.

## #1111 · 1.0.229 · records · opened Thu 1 Oct 09:35 (06:35Z); the merge on the standing word
**X6 on prod and done with the check; the perf baselines; the session-60 close.** Records only: the three merges and the apply, prod measured, the slot closed; the baselines’ X6 section; the two Inbox follow-ups; the handoff for session 61; the board regenerated.
- **Readers see:** nothing (the lighter pages are 1.0.226–1.0.228’s).
- **Editors get:** the Release notes row in the App Builder (the correction applied on prod at 05:50:48Z).
- **Files (10):**
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · X6 DONE (the three PRs on prod, the apply, prod’s numbers); a dated line for the word.
  - `docs/perf-baselines.md` · the X6 section: the three PRs, the testing Worker and prod before and after.
  - `docs/HANDOFF.md`, `SCHEDULE.md`, `IDEAS.md` · the pickup for session 61 (X9 first in plan mode; B2 and the AdSense decisions pending), the minutes, the two Inbox lines.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.229.
- **Verified:** node docs/plan/render-ledger.mjs → 66 slots; npx vitest run lib/design/plan-ledger.test.ts lib/record-notes-integrity.test.ts → green; prod /changelog 1.0.228 by ~06:03Z (1.0.227); 1.0.228 built with success by ~06:15Z, its cached pages rolling over; the three families measured on prod (the tables in docs/perf-baselines.md); the board https://claude.ai/code/artifact/e48d9f01-f919-42c8-b726-3f413692f45e (53 of 66 done).
- **Review:** none; records.
## #1110 · 1.0.228 · X6 C · opened Thu 1 Oct 02:40 (23:40Z on the 30th); the merge on the word
**The calendar’s payload carries what the views read.** The round map keyed by the feed’s ids and each session’s ICS uid left the flight payload; each entry brings its round and a short key. PR C of three of X6 (page weight).
- **Readers see:** nothing new: the same calendar, lighter.
- **Editors get:** nothing.
- **Files (14):**
  - `components/calendar/types.ts` · `CalendarEntry.round?`.
  - `lib/design/families/calendar.tsx` · the round on each entry through `roundFor`, the short key, the map gone from the model.
  - `components/calendar/CalendarView.tsx`, `MonthView.tsx`, `WeekView.tsx`, `DayView.tsx`, `SeasonView.tsx` · `e.round` in place of the map lookups; the `roundByKey` prop gone; the FINALE badge’s last round from the entries.
  - `lib/design/component-render.tsx` · the calendar handed no map.
  - `components/calendar/MonthView.test.tsx`, `components/calendar/DayView.test.tsx` (NEW), `lib/design/component-render.test.tsx` · the cases.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · X6’s evidence: B on prod, C’s trio.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.228.
- **Verified:** the tests written before the code (three cases red), green after it; tsc 0; lint 0 errors (the two known warnings); vitest 268 files, 2547 tests; `DATA_SOURCE=db npm run cf:build` exit 0; `npx wrangler deploy --dry-run` Total Upload 41605.51 KiB / gzip 9057.54 KiB (X7’s figure; 63% of the ceiling). The local server at 1440 and 390: the month grid with its banners and This weekend cards, the week, the day with its cards, the season with the rounds, /calendar?m=2026-11 opening November; the review page https://claude.ai/code/artifact/c62e4fea-a017-4944-bce2-074713f54f28. The testing Worker (version 6419fe15), bytes, before → after: /calendar 544,934 · 54,468 · 454,014 → 442,552 · 43,456 · 352,739 (html · gzip · flight). curl -s -o /dev/null -w '%{size_download}': plain (the HTML), --compressed (the wire), with RSC: 1 (the flight payload); the testing Worker before (the previous build) and after (this PR’s build). The flight payload falls by 101 kB (a fifth): the round map and the ICS uids were what the plan named, and they weighed what they weighed (the uids run shorter than the plan assumed). What remains is the sessions themselves, about 230 bytes each for 1,500 sessions: two dates, a title, the series’ name, slug and colour, a location where the feed gives one; the views read every one of them. The plan’s estimate (a flight under 300 kB, the HTML under 400 kB) was optimistic by about 50 kB; the calendar is trimmed of what the client never read, which was the slot’s wording. One further cut is possible and not built: a table of the fifteen series (name, slug, colour) referenced by index from each entry would save about 60 kB more, at the price of every view’s reads changing; offered, not taken.
- **Review:** a fresh-context Sonnet reviewer (174,562 tokens, 44 reads and runs: the plan, every changed file in full, the round’s derivation traced to the same lookup before the key rewrite, every remaining uid read in the repo (React keys and the round lookups alone; the notification ledger and the .ics export read the series, never the calendar’s model), the Filters facets reader, the payload estimate, the three test files run green, tsc and eslint): SOUND WITH NITS, no blocking finding; it judged the nested session kept in place of the plan’s “flat” entry the right call (the same saving, a smaller diff, SessionCard and calendar-grid untouched); its should-fix folded (the plan’s named tests: a size bound on the serialised model per session in the real-loader case, and a DayView case that the cards draw the pin, the tier and the note from the entry; the calendar-grid case moot with the nested shape); its nits recorded (the pre-existing truthy checks on the round, out of scope; the trio following the merges as the build order says).
## #1109 · 1.0.227 · X6 B · opened Thu 1 Oct 02:05 (23:05Z on the 30th); the merge on the word
**The results tabs: the latest round open, the earlier rounds one line each.** A results tab carried every round’s full classification in the page, folded but shipped twice (NASCAR 2.38 MB); the latest round now opens with its classification and every earlier round is one line with “Classification →” to the race session page where that page can answer, the accordion kept where it cannot. PR B of three of X6 (page weight).
- **Readers see:** the results tab with the latest round open and the earlier rounds one line each (the round, the race to its weekend page, the date, the winner, “Classification →”); NASCAR, IndyCar, DTM and WRC as before (their rounds keep the accordion).
- **Editors get:** nothing.
- **Files (8):**
  - `components/tabs/ResultsTab.tsx` · `latestOf`, `raceSessionFor`, `roundLinks`, the mode on `RoundRow` and the two class cards, the link in `RowMeta`, the panels over one `links` object.
  - `components/tabs/ResultsTab.test.tsx` · NEW: nine cases from fixture seasons (F1, F2, WEC, GT World, DTM, NLS, WRC, the order, the picker).
  - `lib/results/session-classification.ts` · `RACE_SESSION_SERIES` exported (the set the link rule shares with the session page).
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · X6’s evidence: A on prod and its row applied, B’s trio.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.227.
- **Verified:** the tests written before the code (six cases red), green after it, the DTM case red before the reviewer’s fix and green after; tsc 0; lint 0 errors (the two known warnings); vitest 268 files, 2553 tests; `DATA_SOURCE=db npm run cf:build` exit 0 (twice, the second with the fix); `npx wrangler deploy --dry-run` Total Upload 41206.52 KiB / gzip 8954.77 KiB (the build’s own variation under X7’s figure; 63% of the ceiling). The local server at 1440 and 390: /series/f1/results (round 15 open, fourteen lines), /series/wec/results (the latest round’s classes open), /series/gt-world/results (the latest race’s cups open), /series/nascar-cup/results with its accordions; the review page https://claude.ai/code/artifact/41419d05-d1b2-4cf9-9bc4-933de9bccb3f. The testing Worker (version bf63dd38), bytes, before → after:

  | tab | before: html · gzip · flight | after: html · gzip · flight | why |
  |---|---|---|---|
  | /series/nascar-cup/results | 2,383,067 · 59,362 · 1,276,083 | 2,162,042 · 56,515 · 1,157,139 | the accordions stay: the rounds are named by event, no race session page shows their classification (the question above) |
  | /series/motogp/results | 1,262,093 · 43,555 · 676,610 | 190,816 · 17,181 · 96,536 |  |
  | /series/f1/results | 756,661 · 30,045 · 401,266 | 146,401 · 16,593 · 73,185 |  |
  | /series/wec/results | 530,430 · 26,136 · 277,389 | 161,970 · 18,096 · 81,137 | the latest round’s every class open |
  | /series/imsa/results | 481,653 · 28,475 · 249,709 | 145,095 · 17,275 · 71,892 |  |
  | /series/gt-world/results | 1,146,361 · 46,684 · 600,214 | 282,585 · 20,990 · 143,538 | the latest race’s cups open; the season listed oldest first as the feed does |
  | /series/f2/results | 1,173,920 · 39,360 · 625,210 | 219,925 · 18,355 · 112,229 | the feature and the sprint panels each open their latest |
  | /series/indycar/results | 867,764 · 30,072 · 464,564 | 826,895 · 29,795 · 442,454 | the accordions stay: the rounds are named by event (the question above) |
  | /series/dtm/results | 590,622 · 27,357 · 313,405 (prod) | 590,982 · 27,954 · 313,680 | the accordions stay: the session page has no per-race source for DTM (the reviewer’s finding; the question above) |
  | /series/wrc/results | 351,617 · 21,157 · 182,961 | 351,864 · 21,502 · 183,176 | rallies: the classification lives on the tab, under the bar already |

  curl -s -o /dev/null -w '%{size_download}': plain (the HTML), --compressed (the wire), with RSC: 1 (the flight payload). Before: the testing Worker on the previous build (the tabs as prod has them); after: the testing Worker on this PR’s build (version bf63dd38, the build with the reviewer’s fix), the tabs rendered on demand. Every tab whose rounds carry a race session falls under the slot’s 400 kB (F1 146 kB from 757, MotoGP 191 kB from 1.26 MB, F2 220 kB from 1.17 MB, GT World 283 kB from 1.15 MB, WEC 162 kB, IMSA 145 kB); NASCAR, IndyCar and DTM keep their accordions and their weight until the question above is answered; prod is measured the same way after the merge.
- **Review:** a fresh-context Sonnet reviewer (208,548 tokens, 35 reads and runs: the plan, the whole results tab and its test, the session page’s classification paths, the weekend grouping, the results feeds’ race names, the test file, tsc and eslint): REQUIREMENT GAP, one blocking finding folded: DTM’s earlier rounds linked a race session page that can never show a classification (DTM is outside RACE_SESSION_SERIES, “no per-race source yet”), a dead end where the accordion had the rows; the classification link is now given only where the session page answers (F1 through OpenF1, the class series per class, the RACE_SESSION_SERIES from their season feed), DTM keeps its accordions, a DTM case red before the fix and green after; its should-fix folded (an NLS case beside WRC’s); its scope check of the event-named series (no other series shares the NASCAR/IndyCar/WRC naming; a “Raceway” title reads as a race by accident but the session page it links answers with the round’s one race, no mislink found); its nit recorded (isRaceLikeTitle is a substring test, pre-existing).
## #1108 · 1.0.226 · X6 A · opened Thu 1 Oct 01:15 (22:15Z); the merge on the word
**The changelog on pages of its own releases.** /changelog carried all 1,014 updates twice (markup and flight payload), 2.1 MB; it now lists the releases with the newest release’s 30 newest updates inline, and every release has a page of its own with every update, prerendered at build and listed in the sitemap from a bundled release index (RELEASES.md stays out of the Worker). PR A of three of X6 (page weight).
- **Readers see:** the changelog’s releases as before, the newest release’s 30 newest updates inline and “All 226 updates →”, a page per release (`/changelog/lights-out`, `/changelog/the-finishing-pass`, …) with every update; an unknown address under /changelog answers the site’s 404.
- **Editors get:** the Release notes row in the App Builder once the seed is applied on prod (“apply”).
- **Files (21):**
  - `app/(app)/changelog/page.tsx` · the releases list with the newest 30 inline and the links; the heading and the list drawn by the shared components.
  - `app/(app)/changelog/[release]/page.tsx`, `app/(app)/changelog/[release]/page.test.tsx` · NEW: one release’s every update (force-static, dynamicParams false, the params from the bundled index, the metadata through the frame, the BreadcrumbList); its test.
  - `components/changelog/ReleaseEntries.tsx` · NEW: `ReleaseHeading`, `ReleaseUpdates`, `isRunningRelease`, moved from the page as they were.
  - `lib/release-index.ts`, `lib/release-index.test.ts` · NEW: the release headers to key, label and slug; the grammar shared with the parser; its test with the drift check against the bundled index.
  - `app/(app)/changelog/releases.ts`, `app/(app)/changelog/releases.test.ts` · the header grammar from the index module, `releaseSlug`, `findRelease`; their cases.
  - `scripts/bundle-content.mts` · `RELEASE_INDEX` emitted beside the content bundle; the comments on the file’s readers.
  - `lib/sitemap-data.ts`, `lib/sitemap-data.test.ts` · the release pages after /changelog from the bundled index; the case with RELEASES.md unreadable.
  - `lib/design/page-registry.ts`, `lib/design/page-registry.test.ts` · the row `/changelog/[release]`; the breadcrumb set and its size.
  - `supabase/migrations/20260930212400_pages_seed_changelog_release.sql` · NEW: the row’s seed insert (the preview route’s shape); prod on “apply”.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · X6 STARTED with the scan, the words and PR A’s evidence; a dated line.
  - `SCHEDULE.md` · the session-60 item.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.226.
- **Verified:** the tests written before the code (three files unresolved, one case red), green after it; tsc 0; lint 0 errors (the two known warnings); vitest 269 files, 2557 tests; `DATA_SOURCE=db npm run cf:build` exit 0; `.next/prerender-manifest.json` lists `/changelog/[release]` under `dynamicRoutes` and the sixteen release pages under `routes`; `npx wrangler deploy --dry-run` Total Upload 41738.08 KiB / gzip 9082.98 KiB (up 132.21 KiB on X7’s 41605.87: the new route’s manifests and chunks; 64% of the ceiling). The local server (PADDOCK_ENV=production npm run dev): /changelog at 1440 and 390 (the newest release open with its 30 updates and “All 226 updates →”, fifteen releases folded with “Every update in this release →”), /changelog/lights-out and /changelog/the-finishing-pass at 390 and 1440, /changelog/no-such-release the 404; the review page https://claude.ai/code/artifact/1a28c9a4-bec4-4411-89db-25d386bc6da6. The testing Worker (the same build): /changelog 163,003 bytes of HTML (17,652 on the wire, the flight 81,179), the page with the newest release’s 30 updates and “All 226 updates →” and fifteen folded releases; /changelog/lights-out 456,152 (35,102; 233,853) with its 226 updates as built (this PR’s own 1.0.226 note makes it 227 on prod), /changelog/the-finishing-pass 381,498 (36,765; 193,082), /changelog/first-light 49,925 (11,206; 22,475); /changelog/no-such-release a 404 (23,492); before: /changelog 2,125,983 bytes of HTML (171,961 on the wire, the flight 1,088,873); a release page a 404. PSI mobile and desktop: the operator’s pagespeed.web.dev runs before A and after C (the API’s daily quota was spent).
- **Review:** a fresh-context Sonnet reviewer (232,908 tokens, 68 reads and runs: the plan, every changed file in full against main, the installed docs for dynamicParams and generateStaticParams, Next’s page-export allow-list, the build chain from opennextjs-cloudflare build through npm run build and its prebuild to the regenerated bundle, the module resolution of the sitemap test’s mock, the full vitest, tsc and lint re-run): SOUND WITH NITS, no blocking finding and no requirement gap; its two should-fix items folded (the records counted the newest release’s updates as measured, 226, while this PR’s own release note makes it 227, now said so; the dry run’s share of the ceiling 64%, not 65%); its nits recorded (the release page draws its updates without the changelog list’s indent, on purpose, there being no fold to nest under; the Files count corrected to 21).
## #1107 · 1.0.225 · records · opened Thu 1 Oct 00:05 (21:05Z); the merge on the standing word
**X7 on prod and done with the check; the perf baselines; the session-60 close.** Records only: the merge, the apply, the deploy, prod measured before and after, the slot closed; the baselines appended; the handoff for session 61; the board regenerated.
- **Readers see:** nothing (the faster pages are 1.0.224’s).
- **Editors get:** the Session page’s row reads Cached in the App Builder (the correction applied on prod at 20:29:05Z).
- **Files (10):**
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · X7 DONE (#1106 on prod, the apply, prod’s numbers before and after); a dated line for the word.
  - `docs/perf-baselines.md` · the X7 section: the testing Worker and prod before and after, the method, what to expect.
  - `docs/HANDOFF.md`, `SCHEDULE.md`, `IDEAS.md` · the pickup for session 61 (X6 first in plan mode, then X9; the AdSense decisions pending), the minutes, the R13 C2 Inbox line closed by X7.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.225.
- **Verified:** node docs/plan/render-ledger.mjs → 66 slots; npx vitest run lib/design/plan-ledger.test.ts lib/record-notes-integrity.test.ts → green; prod /changelog 1.0.224 by 20:34:43Z; the six pages on prod `s-maxage=300` then `x-opennext-cache: HIT` (the table in `docs/perf-baselines.md`); the board https://claude.ai/code/artifact/e48d9f01-f919-42c8-b726-3f413692f45e (52 of 66 done).
- **Review:** none; records.
## #1106 · 1.0.224 · X7 · opened Wed 30 Sep 23:35 (20:35Z); the merge on the word
**Edge cache for the session pages and the designer-made pages.** Every session page and every page the catch-all serves (the calendar, the news, a row page) rendered per visitor behind `private, no-cache, no-store`; both routes now take the ISR model of the drivers and weekend pages (`revalidate = 300` and an empty `generateStaticParams`, the export that puts a route in the prerender manifest OpenNext’s cache interception keys on), so they answer `s-maxage` from the edge and, on the second request, `x-opennext-cache: HIT`. The first slot of phase X (Seobility’s findings).
- **Readers see:** the same pages, faster: on the testing Worker the F1 qualifying page of round 15 answers in 0.19–0.25 s to the first byte from the cache where it took 2.3–4.9 s, the calendar in 0.29–0.58 s where it took 1.5–3.1 s; a session’s result may show up to five minutes later than before; a designer publish still shows within seconds.
- **Editors get:** nothing new; the Session page’s row reads Cached in the App Builder once the seed correction is applied on prod (“apply 20260930194100”).
- **Files (14):**
  - `app/(app)/[...catchall]/page.tsx` · `generateStaticParams() { return []; }` beside `revalidate = 300`, with the reason; nothing else in the render path.
  - `app/(app)/[...catchall]/page.test.tsx` · the X7 case: `generateStaticParams()` answers `[]`.
  - `app/(app)/series/[slug]/weekend/[round]/[session]/page.tsx` · `force-dynamic` and its comment out; `revalidate = 300` and `generateStaticParams` in; the comment rewritten to the measured truth (the ƒ misread, the missing export, the one no-store POST behind a stored snapshot).
  - `app/(app)/series/[slug]/weekend/[round]/[session]/page.test.tsx` · NEW (on the plan’s word): the route-scan test that reads the route file and holds the two exports and the absence of `dynamic`/`fetchCache`.
  - `lib/design/page-registry.ts` · the Session row’s rendering to `cached`.
  - `lib/design/page-registry.test.ts` · the seed case reads a rendering correction as it reads R14’s indexable one (the last word wins over the insert).
  - `supabase/migrations/20260930194100_pages_seed_rendering.sql` · NEW (a step the plan did not name; the R14 correction’s shape): the seed row to `cached`, because the registry test holds the seed migrations to the registry and an applied migration is never edited; a display value for a code page, readers see nothing; prod only on “apply 20260930194100”.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · phase X opened before phase O: X7 STARTED with the build’s evidence, X6 (page weight) and X9 (the JavaScript count) planned; a dated line for the start and the seed-row default.
  - `SCHEDULE.md` · the session-60 items.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.224.
- **Verified:** the tests written before the code (four red: the route-scan test’s three, the catch-all’s case), green after it; the registry test red on the row (dynamic against cached) until the row flipped, then red on the seed until the correction migration and its reading; tsc 0; lint 0 errors (the two known warnings); vitest 267 files, 2544 tests; `DATA_SOURCE=db npm run cf:build` exit 0 (eight information/tracks prerenders retried once past the 60 s timeout, then built); `.next/prerender-manifest.json` lists `/[...catchall]` (its routeRegex matching any one-or-more-segment path) and `/series/[slug]/weekend/[round]/[session]` under `dynamicRoutes` in the drivers’ shape (fallback null, a dataRoute, the bypass headers), where the build before the change listed neither; `npx wrangler deploy --dry-run` Total Upload 41605.87 KiB / gzip 9057.62 KiB (up 3.34 KiB on P2.15; 63% of the ceiling). The testing Worker (`wrangler deploy -c wrangler.testing.jsonc` of the same build, version 23484fc8, then `cf:populate:testing`), `curl -D -` twice per page, the time to first byte from Greece:

  | page | before: cache-control · #1 → #2 | after: cache-control · #1 (cold, the populate running) → #2 | steady state, both HIT |
  |---|---|---|---|
  | /series/f1/weekend/15/qualifying | private, no-cache, no-store · 4.87 s → 2.28 s | s-maxage=300 · 12.10 s → HIT 0.25 s | 1.21 s → 0.19 s |
  | /series/wec/weekend/6/6-hours-of-fuji-race | private, no-cache, no-store · 0.48 s → 0.27 s | s-maxage=300 · 3.57 s → HIT 1.41 s | 0.24 s → 0.22 s |
  | /series/dtm/weekend/6/race-1 | private, no-cache, no-store · 0.54 s → 0.40 s | s-maxage=300 · 2.72 s → HIT 0.96 s | 0.18 s → 0.20 s |
  | /calendar | private, no-cache, no-store · 3.06 s → 1.48 s | s-maxage=300 · 4.16 s → HIT 0.46 s | 0.29 s → 0.58 s |
  | /news | private, no-cache, no-store · 0.71 s → 1.23 s | s-maxage=300 · 3.18 s → HIT 0.22 s | 0.43 s → 0.67 s |
  | /history/monza (a 404 on the testing host) | private, no-cache, no-store · 0.26 s → 0.26 s | private (the 404’s first render) 0.76 s → HIT 0.20 s | 0.22 s → 0.21 s |

  At steady state every page answered `x-opennext-cache: HIT` with the window counting down (`s-maxage=6` … `21`), the proof that the entries live in the cache. Not done, on purpose: the plan’s “a designer publish on the testing host shows within seconds”; the testing Worker reads prod’s design rows, so a publish there is a prod write, which only an “apply” allows; the publish path is unchanged code (revalidatePath through the sharded tag cache, proven 2026-08-03), and the first publish after the merge is the check, on prod, by the operator’s hand. Prod is measured the same way after the merge and `docs/perf-baselines.md` appended.
- **Review:** a fresh-context Sonnet reviewer (211,486 tokens, 43 reads and runs: the plan whole, the diff against main, both route files, the registry test’s seed case against the seed rows, the migration against R14’s and the table’s check constraint, the WEC call chain down to the snapshot read, the model routes, the six test files run green): the code, the tests and the migration match the plan with no gap; REQUIREMENT GAP in the records alone: this entry’s Verified bullet had the file’s own header spliced into it (a `$` and backtick sequence read by a string replacement), rebuilt with a slice-and-join; its should-fix (a placeholder line in SCHEDULE.md) and its nit (no blank line before 1.0.223 in the CHANGELOG) fixed.
## #1105 · 1.0.223 · records · opened Wed 30 Sep 21:25 (18:25Z); the merge on the standing word
**X7 planned and approved; the session-59 close.** Records only: the X7 plan (approved ~18:35Z with the critic's two blocking fixes folded) carried in the handoff for session 60; the operator's search and analytics numbers answered; the minutes.
- **Readers see:** nothing.
- **Editors get:** nothing new.
- **Files (7):**
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · a dated line: X7 planned and approved, its build next session.
  - `docs/HANDOFF.md`, `SCHEDULE.md` · the session-60 pickup with the X7 plan verbatim and the pending AdSense decisions; the minutes.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.223.
- **Verified:** node docs/plan/render-ledger.mjs → 63 slots; npx vitest run lib/design/plan-ledger.test.ts lib/record-notes-integrity.test.ts → green.
- **Review:** none; records.

## #1104 · 1.0.222 · records · opened Wed 30 Sep 20:55 (17:55Z); the merge on the standing word
**P2.15 on prod and done; the AdSense reading; the order after the slot.** Records only: the merge, the deploy, the slot closed; the operator’s order for what follows (X7, X6, the JavaScript count, each in plan mode); the AdSense ESPA as an artifact; the board regenerated.
- **Readers see:** nothing.
- **Editors get:** nothing new (the Circuit of 1.0.221 stands).
- **Files (9):**
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · P2.15 DONE (#1103 on prod); dated lines for the words of the 30th.
  - `docs/HANDOFF.md`, `SCHEDULE.md`, `IDEAS.md` · the pickup for session 60 (X7 first in plan mode; the AdSense decisions pending), the minutes, the reading’s pointer.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.222.
- **Verified:** node docs/plan/render-ledger.mjs → 63 slots; npx vitest run lib/design/plan-ledger.test.ts lib/record-notes-integrity.test.ts → green; prod /changelog 1.0.221 by 17:42:30Z; the board https://claude.ai/code/artifact/e48d9f01-f919-42c8-b726-3f413692f45e (51 of 63 done); the AdSense reading https://claude.ai/code/artifact/2e8db33a-ccdf-47df-b7bf-dac6a0536951; the Seobility triage https://claude.ai/code/artifact/4c2f6e9c-8fee-407d-accb-40c1cbdb90f5.
- **Review:** none; records.

## #1103 · 1.0.221 · P2.15 · opened Wed 30 Sep 20:35 (17:35Z); the merge on the word
**Circuit.** The round's venue as a Series-group component: the circuit's name and place, its facts from the Learn hub's circuit guide, its curated layout drawing with its credit, and its place on a map through the Map's frame on a named background; the page's weekend or a series' next, the curated venue first (the rule of 1.0.97: round 14 shows Madring, the Bahrain Grand Prix shows Sepang).
- **Readers see:** nothing until an editor places a Circuit region.
- **Editors get:** the Circuit in the gallery's Components with Series, Heading, Background and Height (while the map is on) and the Shows group (Layout drawing, Map, Facts, Circuit guide link); Map Backgrounds' Used on naming the pages with a Circuit's map.
- **Files (14):**
  - `lib/design/components.ts`, `lib/design/components.test.ts` · the Circuit's definition; its case.
  - `lib/design/component-render.tsx`, `lib/design/component-render.test.tsx` · the two thunks, `weekendInContext` shared with the Weather, `countryName`, the renderer, READS; the render cases from saved documents (Madring by the title, Baku across the bridge, a circuit without a guide, the hub's next weekend, the switches, the one line).
  - `components/data/DataRegionViews.tsx` · `CircuitFact`, `CircuitData`, `DataRegionCircuit`.
  - `lib/design/definitions.ts`, `lib/design/definitions.test.ts` · the Utilization counts a Circuit region with its map on.
  - `lib/circuits.test.ts` · the acceptance over the real content: "Spanish Grand Prix (Madrid)" resolves to Madring, the Catalan circuit to Barcelona.
  - `components/designer/PluginsEditor.test.tsx` · eighteen definitions.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · P2.15 started with the build's evidence; two dated lines (the X slots behind Phase 2 on the word; P2.15's start).
  - `SCHEDULE.md` · the session-59 item.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.221.
- **Verified:** the tests written before the code across five files (four red; the Madring case over the real content green at once), the first run after the code green; tsc 0; lint 0 errors (the two known warnings); vitest 266 files, 2540 tests; `DATA_SOURCE=db npm run cf:build` clean; `npx wrangler deploy --dry-run` Total Upload 41602.53 KiB / gzip 9057.60 KiB (up 23 KiB on P2.12: one server renderer and one view, the map through the Map’s own chunks; 63% of the ceiling); the local designer (PADDOCK_ENV=production npm run dev): a Circuit region in the Body of the Race weekend page at its defaults, published 17:01Z: /series/f1/weekend/14 drew Madring by its title (the place line "Madring, Madrid", Spain · Street · 5.416 km · 22 · 2026, one marker on Esri's canvas, "Circuit guide →", no drawing), /series/f1/weekend/15 Baku with the f1db drawing and its CC BY 4.0 credit, the map, the facts and the guide to /information/tracks/baku-city-circuit; the dark set on Midnight through the picker; 390 px without sideways scroll (scrollWidth 380); a Circuit with Series Formula 1 on the Series hub drew the next weekend's venue, the Bahrain Grand Prix at Sepang with Country Malaysia from the code and no guide; Shared Components › Map Backgrounds listed the Race weekend and the Series hub pages under Used on; the screenshots on the review page https://claude.ai/code/artifact/f068e56e-585d-42c5-a2cb-b92cdcdadfe2.
- **Review:** a fresh-context Sonnet reviewer (192,356 tokens, 54 reads and runs: the plan, every diffed file in full, the helper’s extraction compared line by line with the Weather’s old block, the bridge and the candidate order traced, the two test groups run green), SOUND WITH NITS, no blocking finding and no requirement gap; its one should-fix folded (the place line drawn as the rail draws it, the undocumented same-as-name guard dropped); its nits recorded (the double circuit match the weekend page also makes; READS unpinned by a test as the Weather’s is).

## #1102 · 1.0.220 · records · opened Wed 30 Sep 11:35 (08:35Z); the merge on the standing word
**P2.12 on prod and done; the Seobility export read.** Records only: the merge, the deploy, the slot closed; the triage of Seobility’s full export as an artifact with eight proposed slots awaiting the word; the board regenerated.
- **Readers see:** nothing.
- **Editors get:** nothing new (the Map and Map Backgrounds of 1.0.219 stand).
- **Files (9):**
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · P2.12 DONE (#1101 on prod); a dated line for the word.
  - `docs/HANDOFF.md`, `SCHEDULE.md`, `IDEAS.md` · the pickup for session 60 (the Seobility slots for the word, else P2.15 Circuit), the minutes, the triage’s pointer in the Inbox.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.220.
- **Verified:** node docs/plan/render-ledger.mjs → 63 slots; npx vitest run lib/design/plan-ledger.test.ts lib/record-notes-integrity.test.ts → green; prod /changelog 1.0.219 by 08:22:10Z; GET /api/admin/design/maps on prod answers 404 to an anonymous request (the admin gate); the board https://claude.ai/code/artifact/e48d9f01-f919-42c8-b726-3f413692f45e (50 of 63 done); the triage https://claude.ai/code/artifact/4c2f6e9c-8fee-407d-accb-40c1cbdb90f5.
- **Review:** none; records.

## #1101 · 1.0.219 · P2.12 · opened Tue 29 Sep 21:40 (18:40Z); the merge on the word
**Map and Map Backgrounds.** APEX's Map region as a component editors place: the markers of a preset's rows on a named background whose tiles follow the theme's family, the popup with the row's page; Map Backgrounds as the shared component behind it (one named background, Canvas, Esri's grey pair, key-less); the Circuit guides as the catalogue's seventeenth source, the Circuit Map's own markers as rows.
- **Readers see:** nothing until an editor places a Map region.
- **Editors get:** the Map in the gallery's Components with Preset, Background, Heading, Height, the Layer group (Latitude, Longitude, Title, Body, Link, Colour, Row rule, each opening on "Preset's own (<column>)"), Initial Position and Zoom (Type: Automatic · World) and Controls (Navigation Bar, Scale Bar, Mousewheel Zoom); Shared Components › Map Backgrounds with Canvas's tiles, key, zoom ceiling, Used on and History; the Circuit guides and the Circuits presets under Data Sources.
- **Files (44):**
  - `lib/design/map-backgrounds.ts`, `lib/design/map-backgrounds.test.ts` · the shared component's declarations (Canvas, `tilesFor`, `fillKey`), import-pure (both new, on the plan's word).
  - `components/data/MapFrame.tsx`, `components/data/MapCanvas.tsx` · the client frame (the box, the family from the root's class through a store and an observer, the gate, the hidden list) and the Leaflet canvas behind next/dynamic (both new, on the plan's word).
  - `components/data/MapFrame.test.tsx`, `components/data/MapCanvas.test.tsx` · their cases in jsdom (next/dynamic and the observer stubbed; react-leaflet stood in by components recording their props) (both new).
  - `components/designer/MapBackgroundsEditor.tsx`, `components/designer/MapBackgroundsEditor.test.tsx` · the Shared Components screen and its cases (both new).
  - `app/api/admin/design/maps/route.ts`, `app/api/admin/design/maps/route.test.ts` · the backgrounds' Utilization and key state, admin-only; a key's value never in the body (both new).
  - `lib/information/types.ts`, `components/information/TracksMapInner.tsx` · the category colours moved to the hub's types and imported back; the map unchanged in behaviour.
  - `lib/design/presets.ts`, `lib/design/presets.test.ts` · `PresetSource` and `ShapeKey` widened, `Shape.map`, the `track-rows` and `guide-rows` shapes, the Circuits and Circuit guides groups and presets; forty-three presets, twenty-four groups.
  - `lib/design/sources.ts`, `lib/design/sources.test.ts` · the Circuit guides source, the seventeenth.
  - `lib/design/source-read.ts`, `lib/design/source-read.test.ts` · the guides reader over the information registry (mocked in the tests), the every-source loop covering it.
  - `lib/design/components.ts`, `lib/design/components.test.ts` · the Map's definition and its summary; the Data region and the Metric cards read the two sources too.
  - `lib/design/definitions.ts`, `lib/design/definitions.test.ts` · `mapBackgroundUsageFromRows` and `loadMapBackgroundUsage`.
  - `lib/design/component-render.tsx`, `lib/design/component-render.test.tsx` · the renderer (the mapping, the rule, the link, the markers, the filled tile sets, the one line), READS; the render cases from saved documents.
  - `components/data/DataRegionViews.tsx` · `DataRegionMap`.
  - `components/designer/PageDesignerProperties.tsx` · the Preset's own label for the Layer group and the Map's Link.
  - `components/designer/catalogue.ts`, `components/designer/catalogue.test.ts`, `components/designer/Designer.tsx`, `components/designer/Designer.test.tsx` · Map Backgrounds editable under User Interface (eighteen editors), mounted from `?sc=maps`.
  - `app/globals.css` · the accent marker's class.
  - `lib/design/page-document.test.ts` · a Map's mapping and link checked against its preset's shape, its preset against its Source; the Source list's new members.
  - `components/designer/PluginsEditor.test.tsx`, `components/designer/DataSourcesEditor.test.tsx`, `components/designer/DataWorkspace.test.tsx`, `app/api/admin/design/data/sources/route.test.ts` · seventeen definitions, seventeen sources.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · P2.12 started with the build's evidence; a dated line.
  - `SCHEDULE.md` · the session-59 item.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.219.
- **Verified:** the tests written before the code across eighteen files (13 red and five unresolved modules), the first run after the code green with the counts aligned, the designer-flow case (PageDesigner.test.tsx) green first run; tsc 0; lint 0 errors (the two known warnings); vitest 266 files, 2536 tests; `DATA_SOURCE=db npm run cf:build` clean; `npx wrangler deploy --dry-run` Total Upload 41579.43 KiB / gzip 9067.57 KiB (up 234 KiB on P2.11: the Map’s frame and canvas as chunks of their own, Leaflet riding in the canvas’s as the Circuit Map’s does, the guides reader behind the readers’ thunk; 63% of the ceiling); the local designer (PADDOCK_ENV=production npm run dev): a Map region in the Body of the /information/map page over Circuit guides, preset Circuit guides, background Canvas, published 18:06Z: 139 markers in their categories' colours on Esri's light canvas under Paper, the popup "South Garda Karting · Italy · Open" to /information/tracks/south-garda-karting, the foot "139 markers · Canvas", the 139 places as a hidden list of links, the zoom control and the attribution; the tiles swapped to World_Dark_Gray_Base without a reload on the picker's mutation of the root (data-theme midnight, the dark class), and Midnight chosen through the picker at /settings/theme opened the map dark from the first paint; at 390 px the page never scrolled sideways (scrollWidth 380); republished over Tracks with the Circuits preset and the Automatic view: 98 markers in the theme's accent without a link ("Lusail International Circuit · QA"), the foot "98 markers · Canvas"; Shared Components › Map Backgrounds listing Canvas (two Esri hosts, no key, max zoom 16) with Used on naming the Tracks map page (the button opened it in the App Builder); the screenshots on the review page https://claude.ai/code/artifact/229737c4-317b-4bbd-a6dc-e4b28f4332f2.
- **Review:** a fresh-context Sonnet reviewer (228,083 tokens, 92 reads and runs: the ten new files in full, every diff cross-checked, 18 test files run green), SOUND WITH NITS, no blocking finding and no requirement gap (the link resolution hand-traced through its three cases against the parser’s rowLinks check; the guides reader’s filter byte-equivalent to the Circuit Map page’s; Leaflet imported by the two canvases alone, both behind next/dynamic; the frame’s family read traced through hydration; the usage scan diffed against the sources’; the accent class against the cascade); its two should-fix items folded (a keyed test background beside the catalogue, so the route’s key state and secrecy and the editor’s Key cell are exercised for real) and its nit answered (a designer-flow case for the Map in PageDesigner.test.tsx: the Layer selects and the Link opening on the preset’s own, the Background and Type pills, Save).


**P2.11 on prod and done.** Records only: the merge, the deploy, the slot closed; the board at a new link.
- **Readers see:** nothing.
- **Editors get:** nothing new (the Chart of 1.0.217 stands).
- **Files (8):**
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · P2.11 DONE (#1099 on prod); a dated line for the word.
  - `docs/HANDOFF.md`, `SCHEDULE.md` · the pickup (P2.12 Map and Map Backgrounds next), the minutes.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.218.
- **Verified:** node docs/plan/render-ledger.mjs → 63 slots; npx vitest run lib/design/plan-ledger.test.ts lib/record-notes-integrity.test.ts → green; prod /changelog 1.0.217 by 16:08:28Z; the board https://claude.ai/code/artifact/e48d9f01-f919-42c8-b726-3f413692f45e (49 of 63 done).
- **Review:** none; records.

## #1099 · 1.0.217 · P2.11 · opened Tue 29 Sep 18:55 (15:55Z); the merge on the word
**Chart.** APEX's Chart region as a component editors place: a line, bars or an area for a value column by a label column over a preset's rows, one series or one per distinct value of a column; the Season trend as the catalogue's sixteenth source, the standings tab's charts as rows; the page's own team drawn thick on its page.
- **Readers see:** nothing until an editor places a Chart region.
- **Editors get:** the Chart in the gallery's Components with Preset, Type, Heading, Height, the Series group (Label, Value, Series Name, Row rule), the Axes group (the titles, Start at zero) and the Legend group (Show Legend, Series shown at first, Emphasis); the Season trend under Shared Components › Data Sources with two presets; the mapping selects opening on "Preset's own (<column>)".
- **Files (27):**
  - `components/data/ChartFrame.tsx`, `components/data/ChartCanvas.tsx` · the client frame (the box, the chips, the gate, the hidden table) and the Recharts canvas behind next/dynamic (both new, on the plan's word).
  - `components/data/ChartFrame.test.tsx`, `components/data/ChartCanvas.test.tsx` · their cases in jsdom (the canvas mounted with render(), the critic's probe: renderToStaticMarkup draws Recharts' wrapper alone) (both new).
  - `lib/design/presets.ts`, `lib/design/presets.test.ts` · `PresetSource` widened, `Shape.chart` on six shapes, the `trend-rows` shape, the Season trend group and its two presets, `numeric` exported; forty-one presets, twenty-two groups.
  - `lib/design/sources.ts`, `lib/design/sources.test.ts` · `TREND_SERIES` and the Season trend source, the sixteenth.
  - `lib/design/source-read.ts`, `lib/design/source-read.test.ts` · the trend reader over the snapshot dispatch and lib/season-trend, one row per driver and round, MotoGP's split, the refusals.
  - `lib/design/components.ts`, `lib/design/components.test.ts` · the Chart's definition and its summary; the Data region and the Metric cards read the trend too.
  - `lib/design/component-render.tsx`, `lib/design/component-render.test.tsx` · the renderer (the mapping, the rule, the ranking, the emphasis through the rosters, the one line), READS, the people thunk; the render cases from saved documents (Racing Bulls among them).
  - `components/data/DataRegionViews.tsx` · `DataRegionChart`.
  - `components/LazySeasonTrendChart.tsx` · `buildLineStyles` exported for the frame.
  - `components/designer/PageDesignerProperties.tsx`, `components/designer/PageDesigner.test.tsx` · the Preset's own label for the Chart's Series group; the designer case (Source Season trend, the mapping selects, the Type pills, Save).
  - `lib/design/page-document.test.ts` · a Chart's mapping and rule checked against its preset's shape, its preset against its Source.
  - `components/designer/PluginsEditor.test.tsx`, `components/designer/DataSourcesEditor.test.tsx`, `components/designer/DataWorkspace.test.tsx`, `app/api/admin/design/data/sources/route.test.ts` · sixteen definitions, sixteen sources.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · P2.11 started with the build's evidence; a dated line.
  - `SCHEDULE.md` · the session-59 items.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.217.
- **Verified:** the tests written before the code across eleven files (17 red), the first run after the code green with the counts and labels aligned; tsc 0; lint 0 errors (the two known warnings); vitest 261 files, 2515 tests; `DATA_SOURCE=db npm run cf:build` clean; `npx wrangler deploy --dry-run` Total Upload 41345.47 KiB / gzip 9022.83 KiB (up 392 KiB on P2.14: the Chart’s frame and canvas as chunks of their own, the trend reader behind the readers’ thunk; 63% of the ceiling); the local designer (PADDOCK_ENV=production npm run dev): a Chart region in the Body of the /teams/[slug] page over Season trend · Formula 1 · 2026, preset Constructors' season trend, Emphasis This page's driver or team, published 14:54Z: /teams/mclaren drew every constructor's line with McLaren's 3.5 px wide and always shown, the top six as chips, "+5 more", the foot "Points by Round · McLaren highlighted"; /teams/racing-bulls thickened "RB F1 Team" through Hadjar's and Lawson's rows; a Chart region on the /series/[slug]/[tab] page over the Drivers' season trend: /series/f1/standings drew the lines with the chips' totals equal to the drivers' table and the tab's own chart (302, 236, 199, 186, 179, 163), /series/motogp/standings one tick per round with the sprints folded (15, as the tab's), its totals the riders' table's (306, 294, 264), F3's and WorldSBK's totals the tab's own chart's (141/141, 602/469) once a round with several races answered one row; republished over Standings · Formula 1 (Drivers) the bars of points by driver in the championship's colour; over Session results the one line (the local Baku qualifying carries no gaps); at 1440 and 390 px; the screenshots on the review page https://claude.ai/code/artifact/0884fa7a-31c4-425b-9a94-af52292ba014.
- **Review:** a fresh-context Sonnet reviewer (242,026 tokens, 69 reads and runs), SOUND, no blocking finding and no requirement gap (the invariant traced through the eight series’ pointsExact flags and MotoGP’s split against the tab’s; the emphasis traced by hand for Racing Bulls; every Recharts prop checked against the installed types; the bundle rule: only lib/slug and a type join the frame’s chunk; every changed test raises a count or adds a case); its three nits folded (two stray blank lines, aria-expanded on the legend’s fold buttons).


**P2.14 on prod and done; the session-58 handoff.** Records only: the merge, the deploy, the Sepang check on prod, the slot closed; the handoff block for session 59.
- **Readers see:** nothing.
- **Editors get:** nothing new (the Weather of 1.0.215 stands).
- **Files (8):**
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · P2.14 DONE (#1097 on prod); a dated line closing session 58.
  - `docs/HANDOFF.md`, `SCHEDULE.md` · the session-59 pickup block (the prompt, the state, the recipes, the landmines), the minutes.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.216.
- **Verified:** node docs/plan/render-ledger.mjs --rehash → 63 slots; npx vitest run lib/design/plan-ledger.test.ts → 6 passed; prod /changelog 1.0.215 by 13:05:54Z; prod /series/f1/weekend/16 “Source: Open-Meteo · Petronas Sepang International Circuit”.
- **Review:** none; records.

## #1097 · 1.0.215 · P2.14 · opened Tue 29 Sep 15:56 (12:56Z); the merge on the word
**Weather.** The forecast at the track for a weekend as a component editors place, by venue-local time: hour by hour across each session, or day by day with the sessions; the site's one reader as the source; the weekend page's strip and the session page's forecast corrected to the round's curated venue.
- **Readers see:** Sepang's forecast on the Bahrain Grand Prix page (it read Sakhir's); nothing else until an editor places a Weather region.
- **Editors get:** the Weather in the gallery's Components with Series, View, Heading and Rows per session.
- **Files (17):**
  - `lib/weather.ts`, `lib/weather.test.ts` · `sessionTiles`, `dayTiles`, `dayLabel`, `hourLabel` (the strip’s builders, shared) and their cases; the stale SessionCard note corrected.
  - `lib/weekend.ts`, `lib/weekend.test.ts` · `nextWeekend`, `nextSessionAcross` on it.
  - `components/weekend/WeekendWeatherStrip.tsx`, `components/weekend/SessionForecast.tsx` · the shared builders; a `venue` prop resolved through `venueCandidates` (the fix on the word).
  - `app/(app)/series/[slug]/weekend/[round]/page.tsx`, `app/(app)/series/[slug]/weekend/[round]/[session]/page.tsx` · the curated venue handed to the pieces.
  - `lib/design/build-option-defaults.ts` · the Weather option's words name the region.
  - `lib/design/components.ts`, `lib/design/components.test.ts` · the definition and its catalogue test.
  - `components/data/DataRegionViews.tsx` · `DataRegionWeather`.
  - `lib/design/component-render.tsx`, `lib/design/component-render.test.tsx` · the renderer behind dynamic imports, the READS entry, the render test from a saved document.
  - `components/designer/PluginsEditor.test.tsx` · fifteen definitions listed (the Weather joins).
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · P2.14 started with the build's evidence; a dated line.
  - `docs/HANDOFF.md`, `SCHEDULE.md` · the pickup, the minutes.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.215.
- **Verified:** the tests written before the code across five files, the first run after the code green; tsc 0; lint 0 errors (the two known warnings); vitest 259 files, 2500 tests; `DATA_SOURCE=db npm run cf:build` clean; `npx wrangler deploy --dry-run` Total Upload 40953.14 KiB / gzip 8926.15 KiB (up 1.3 MiB on P2.10: the weather reader and its KV client as an on-demand chunk of their own; 62% of the ceiling); the local designer: a Weather region in the Page Header of the /series/[slug]/weekend/[round] page, published locally 12:37Z: /series/f1/weekend/16 (the Bahrain Grand Prix at Sepang, 2–4 October) drew FP1 · FP2 · FP3 · QUALI · RACE hour by hour in venue-local time with Source: Open-Meteo · Petronas Sepang International Circuit, and the page's own strip further down the identical tiles naming Sepang (by name alone it read Sakhir); the region republished as Day by day (12:39Z) drew a tile per venue-local day (2, 3, 4 October) with the sessions and their hour's reading under each; a Weather region with Series Formula 1 on /series/f1 (12:41Z) drew the same next weekend; at 1440 and 390 px; the screenshots p214-weekend-desktop, p214-weekend-strip, p214-weekend-phone, p214-daily-desktop, p214-hub-desktop; the review page https://claude.ai/code/artifact/109f380c-c13c-4dfb-ad27-ba4ac3c4d9a1.
- **Review:** a fresh-context Sonnet reviewer (166,827 tokens), SOUND, no blocking finding (the tile arithmetic hand-checked against the fixtures, the venue fix wired at both call sites, the bundle rule, the strip's markup byte-identical but for the prop); its notes taken (the build option checked before the views load; the day fallback's markup shared with the strip left for Phase 3; the drafts kept out of the commit)

## #1096 · 1.0.214 · records · opened Tue 29 Sep 15:05 (12:05Z); the merge on the standing word
**P2.10 on prod and done.** Records only: the merge, the deploy, the slot closed; the Bing slots behind Phase 2 on the word.
- **Readers see:** nothing.
- **Editors get:** nothing new (the Tabs of 1.0.213 stand).
- **Files (8):**
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · P2.10 DONE (#1095 on prod); a dated line for the word.
  - `docs/HANDOFF.md`, `SCHEDULE.md` · the pickup (P2.14 Weather next), the minutes.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.214.
- **Verified:** node docs/plan/render-ledger.mjs --rehash → 63 slots; npx vitest run lib/design/plan-ledger.test.ts → 6 passed; prod /changelog 1.0.213 by 12:04:55Z.
- **Review:** none; records.

## #1095 · 1.0.213 · P2.10 · opened Tue 29 Sep 14:44 (11:44Z); the merge on the word
**Tabs.** APEX's Region Display Selector as a component editors place: a tab strip over the page's regions that opt in (one at a time, or all with a scroll to each, the choice remembered, icons when asked), or a strip of links over the sibling pages.
- **Readers see:** nothing until an editor places a Tabs region; then the strip.
- **Editors get:** the Tabs in the gallery's Components with Over, Mode, Include Show All, Remember Last Selection and Display Region Icons; Region Display Selector (Advanced) and Icon (Appearance) on every region.
- **Files (25):**
  - `components/page/RegionTabs.tsx`, `components/page/RegionTabs.test.tsx` · the client strip and its cases in jsdom (both new, on the plan’s word).
  - `lib/design/destinations.ts`, `components/BottomBar.tsx` · `ICON_NAMES` as a plain list; the bar keyed by it, `BAR_ICON_NAMES` the alias, `BAR_ICONS` for the strip.
  - `lib/design/page-document.ts`, `lib/design/page-document.test.ts` · `selector` and `icon` on a region, the parser, `tabsOf`, `applyTabs`.
  - `components/page/RowPageView.tsx`, `components/page/RowPageView.test.tsx` · `applyTabs` before the regions are drawn, on a row page and around a code page.
  - `components/designer/PageDesignerProperties.tsx`, `components/designer/PageDesigner.test.tsx` · Region Display Selector (Advanced), Icon (Appearance), saved on the region.
  - `lib/design/components.ts`, `lib/design/components.test.ts` · the definition and its catalogue test.
  - `lib/design/breadcrumb.ts`, `lib/design/breadcrumb.test.ts` · `siblingPages` from the address.
  - `components/data/DataRegionViews.tsx` · `DataRegionPageTabs`.
  - `lib/design/component-render.tsx`, `lib/design/component-render.test.tsx` · `RenderContext.tabs`, the renderer behind dynamic imports, the READS entry, the render test from a saved document.
  - `components/designer/PluginsEditor.test.tsx` · fourteen definitions listed (the Tabs join).
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · P2.10 started with the build's evidence; a dated line.
  - `docs/HANDOFF.md`, `SCHEDULE.md` · the pickup (the board’s new link), the minutes.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.213.
- **Verified:** tests first (8 red across eight files), then green; tsc 0; lint 0 errors (the two known warnings); vitest 259 files, 2494 tests; `DATA_SOURCE=db npm run cf:build` clean; `npx wrangler deploy --dry-run` Total Upload 39673.91 KiB / gzip 8688.42 KiB (measured before the reviewer’s one-line fold in page-document.ts); the local designer: on /history/imola a Tabs region from the gallery and a Preview and a Report region with Region Display Selector on, published locally 11:22Z: the strip Show all · Preview · Report, Preview shown and Report hidden in the page source, the Report tab switching and the choice kept across a reload (paddock:tabs:/history/imola:tabs = text-2), Show all showing both, Scroll Window (republished 11:28Z) hiding none and scrolling the page to the region; on /series/[slug]/[tab] a Tabs over Sibling pages in the Breadcrumb Bar (published 11:26Z): /series/f1/standings drew Calendar · Standings · Results · Rounds · Drivers · Champions · Blog · News with Standings current, /series/f1/drivers Drivers current; at 1440 and 390 px; the screenshots p210-single-desktop, p210-single-report, p210-single-phone, p210-pages-desktop, p210-pages-phone; the review page https://claude.ai/code/artifact/f48e0ca2-023c-4e11-866f-95437f5fa758.
- **Review:** a fresh-context Sonnet reviewer (185,293 tokens), SOUND WITH FIXES, one blocking finding folded with its test (applyTabs shows the first tab when it was stored Hidden at first, since the strip marks it selected); its notes taken (two Tabs regions over one position would share the tab set; the drafts stay out of the commit)

## #1094 · 1.0.212 · records · opened Tue 29 Sep 13:39 (10:39Z); the merge on the standing word
**P2.17 on prod and done.** Records only: the merge, the deploy, the slot closed.
- **Readers see:** nothing.
- **Editors get:** nothing new (the Breadcrumb of 1.0.211 stands).
- **Files (8):**
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · P2.17 DONE (#1093 on prod); a dated line for the word.
  - `docs/HANDOFF.md`, `SCHEDULE.md` · the pickup (P2.10 Tabs next), the minutes.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.212.
- **Verified:** node docs/plan/render-ledger.mjs --rehash → 63 slots; npx vitest run lib/design/plan-ledger.test.ts → 6 passed; prod /changelog 1.0.211 by 10:38:44Z.
- **Review:** none; records.

## #1093 · 1.0.211 · P2.17 · opened Tue 29 Sep 13:25 (10:25Z); the merge on the word
**Breadcrumb.** The page's place in the site from its address as a component editors place in the Breadcrumb Bar: Home, the pages above as links, the page itself, a separator; its BreadcrumbList where the page's code prints none.
- **Readers see:** nothing until an editor places a Breadcrumb; then the trail above the page.
- **Editors get:** the Breadcrumb in the gallery's Components with Show Home, Separator and This page; Create › Breadcrumb Region alive.
- **Files (23):**
  - `lib/design/breadcrumb.ts`, `lib/design/breadcrumb.test.ts` · the trail and its cases (both new, on the plan’s word).
  - `lib/design/composed-page.ts` · `matchCodePage` over every registry row; `matchComposedPage` on it.
  - `lib/design/page-registry.ts`, `lib/design/page-registry.test.ts` · `OWN_BREADCRUMB_LD` and the test holding it to the route files, their components and the families.
  - `lib/design/components.ts`, `lib/design/components.test.ts` · the definition and its catalogue test.
  - `components/data/DataRegionViews.tsx` · `DataRegionBreadcrumb`.
  - `lib/design/component-render.tsx`, `lib/design/component-render.test.tsx` · the renderer behind a dynamic import, the READS entry, the render test from a saved document.
  - `lib/design/page-frame.tsx`, `lib/design/page-frame.test.ts` · the route's address parts into the components (`routeParams`).
  - `components/designer/PageDesigner.tsx`, `components/designer/PageDesigner.test.tsx` · Create › Breadcrumb Region alive; the entry and its placement tested.
  - `components/designer/PluginsEditor.test.tsx` · thirteen definitions listed (the Breadcrumb joins).
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · P2.17 started with the build's evidence; the Phase 2 order and Phase O with O1 as dated lines.
  - `docs/HANDOFF.md`, `SCHEDULE.md` · the pickup, the minutes.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.211.
- **Verified:** tests first (4 red across four files, the catalogue's and the registry's tests red on the missing pieces), then green; tsc 0; lint 0 errors (the two known warnings); vitest 258 files, 2483 tests; `DATA_SOURCE=db npm run cf:build` clean; `npx wrangler deploy --dry-run` Total Upload 39457.97 KiB / gzip 8630.07 KiB; the local designer: Create › Breadcrumb Region on the /series/[slug]/[tab] page, saved and published locally 10:08Z; /series/f1/standings drew HOME › SERIES › FORMULA 1 › STANDINGS above the tab's masthead at 1440 and 390 px, /series/f1/drivers … › DRIVERS, the page source carrying one BreadcrumbList (the page's own); the designer-made /history/monza (published 10:12Z): HOME › MONZA, A HISTORY under the title with the region's BreadcrumbList (the page's code prints none), one in the source; the screenshots p217-tab-desktop, p217-tab-phone, p217-row-desktop; the review page https://claude.ai/code/artifact/3b0bc458-72a2-4e7e-8180-a3c33e48a7ea.
- **Review:** a fresh-context Sonnet reviewer (163,866 tokens), SOUND, no blocking finding and no fix (the ownership set cross-checked against the call sites, the trail rules against the plan, the frame's params against every renderer, the escaping, the bundle rule); its notes taken (a part carrying a slash would desync the prefix walk, cosmetic; the /social pages carry no resolver by design)

## #1092 · 1.0.210 · records · opened Tue 29 Sep 11:51 (08:51Z); the merge on the standing word
**P2.8 on prod and done.** Records only: the merge, the deploy, the slot closed.
- **Readers see:** nothing.
- **Editors get:** nothing new (the Countdown of 1.0.209 stands).
- **Files (8):**
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · P2.8 DONE (#1091 on prod); a dated line for the word.
  - `docs/HANDOFF.md`, `SCHEDULE.md` · the pickup (the Seobility export next), the minutes.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.210.
- **Verified:** node docs/plan/render-ledger.mjs --rehash → 62 slots; npx vitest run lib/design/plan-ledger.test.ts → 6 passed; prod /changelog 1.0.209 by 08:50:02Z.
- **Review:** none; records.

## #1091 · 1.0.209 · P2.8 · opened Tue 29 Sep 11:35 (08:35Z); the merge on the word
**Countdown.** The next session of one series or the nearest across every series as a component editors place: its name, its weekend, the reader's time and the time at the track, the digits, LIVE while it runs.
- **Readers see:** nothing until an editor places a Countdown; then the box.
- **Editors get:** the Countdown in the gallery's Components with Series, Heading, Time at the track and Links.
- **Files (16):**
  - `lib/weekend.ts`, `lib/weekend.test.ts` · `nextSessionAcross` and its cases (new test file, on the plan’s word).
  - `lib/circuits.ts`, `lib/circuits.test.ts`, `content/circuits.json`, `scripts/fetch-circuit-timezones.mts` · the `tz` on every circuit, its check, the lookup script (new, on the plan’s word).
  - `lib/design/components.ts`, `lib/design/components.test.ts` · the definition and its catalogue test.
  - `components/data/DataRegionViews.tsx` · `DataRegionCountdown`.
  - `lib/design/component-render.tsx`, `lib/design/component-render.test.tsx` · the renderer behind dynamic imports, the READS entry, the render test from a saved document.
  - `components/designer/PluginsEditor.test.tsx` · twelve definitions listed (the Countdown joins).
  - `eslint.config.mjs` · the crawlers’ output folders ignored.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · P2.8 started with the build's evidence; a dated line.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.209.
- **Verified:** tests first (7 red across four files), then green; tsc 0; lint 0 errors (the two known warnings); vitest 257 files, 2468 tests; `DATA_SOURCE=db npm run cf:build` clean; `npx wrangler deploy --dry-run` Total Upload 39352.23 KiB / gzip 8555.89 KiB; the local designer: the tile in the gallery, Add To → Body, Series Formula 1, saved and published locally, /series/f1 drawing the Bahrain Grand Prix's Practice 1 with the reader's time and Sepang's (GMT+8), the same weekend and session as the driver page's Next out; the review page https://claude.ai/code/artifact/3cdd1ce5-03ac-4d65-8739-1048fc2c4e42.
- **Review:** a fresh-context Sonnet reviewer (210k tokens), SOUND WITH FIXES, one blocking finding folded with its test (first in the Body without a heading, the empty state's line is the page's h1) and its notes taken (formatLocal for the track's time; the site's box outline and shadow with the series' colour as the eyebrow's bar; the weekend page's location rule; the tz script keeps the file's shape; the editor test's comment; the live tie-break noted)

## #1090 · 1.0.208 · records · opened Tue 29 Sep 10:00 (07:00Z); the merge on the standing word
**R15 on prod and done.** Records only: the merge, the deploy, prod's robots.txt, the census, the pickup for the Seobility crawl.
- **Readers see:** nothing.
- **Editors get:** nothing new.
- **Files (8):**
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · R15 done with the checks; a dated line with the day's order.
  - `docs/HANDOFF.md`, `SCHEDULE.md` · the pickup (the Seobility export next), the minutes.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.208.
- **Verified:** node docs/plan/render-ledger.mjs --rehash → 62 slots; npx vitest run lib/design/plan-ledger.test.ts → 6 passed; the prod checks and the census quoted in the ledger.

## #1089 · 1.0.207 · R15 · opened Tue 29 Sep 05:31 (02:31Z); the merge on the word
**Crawlers kept off the filter chips' combination URLs.** One robots.txt line, `Disallow: /*?*filter=`, with a test over Google's matching rules.
- **Readers see:** nothing.
- **Editors get:** nothing new.
- **Files (8):**
  - `app/robots.ts`, `app/robots.test.ts` · the line and its cases (a filtered calendar or news URL blocked, the plain pages, the sitemap, a series link with another query and every sitemap page allowed).
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · R15's evidence; a dated line with the operator's order for the next day.
  - `docs/HANDOFF.md`, `SCHEDULE.md` · the pickup, the minutes.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.207.
- **Verified:** tests first (2 of 3 red), then green; tsc 0; lint 0 errors (the two known warnings); vitest 256 files, 2461 tests; `DATA_SOURCE=db npm run cf:build` clean; `npx wrangler deploy --dry-run` Total Upload 39244.61 KiB / gzip 8536.74 KiB; the dev server's /robots.txt carries the line.
- **Review:** a fresh-context Sonnet reviewer (97k tokens), SOUND, 0 blocking; its two notes taken: the sort and view links are a handful per page, not a combination graph, and stay crawlable by design, and a test case pins that boundary

## #1088 · 1.0.206 · records · opened Tue 29 Sep 01:25 (28 Sep 22:25Z); the merge on the standing word
**R14 on prod and done; the crawlers’ reports; R15 proposed.** Records only: the merge, the deploy, the prod checks, the census and the workflow’s first run, the Ahrefs overview and the filter-combination finding, the pickup.
- **Readers see:** nothing.
- **Editors get:** nothing new.
- **Files (9):**
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · R14 done with the checks; R15 planned with its decision scan; two dated lines.
  - `docs/HANDOFF.md`, `SCHEDULE.md`, `IDEAS.md` · the pickup (R15 on the word), the minutes, the Inbox lines.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.206.
- **Verified:** node docs/plan/render-ledger.mjs --rehash → 62 slots; npx vitest run lib/design/plan-ledger.test.ts → 6 passed; the prod checks, the census and the workflow run quoted in the ledger.

## #1087 · 1.0.205 · R14 B · opened Mon 28 Sep 22:23 (19:23Z); the merge on the word
**The index's shape, the registry's three rows, and a census of every page.** The registry corrected with its seed migration and test; the weekend pages indexed only with a written note and the four table tabs out of the index and the sitemap, one predicate each for the page and the sitemap; the census script with its weekly workflow.
- **Readers see:** nothing; every page stays reachable. Search engines see the Learn and author pages, the noted weekends and the hubs; the data-only pages ask to stay out.
- **Editors get:** a weekend page back in the index by writing its note in `content/series/<slug>/weekend-notes.json`.
- **Files (17):**
  - `lib/design/page-registry.ts`, `lib/design/page-registry.test.ts`, `supabase/migrations/20260928190000_pages_seed_indexable.sql` · the three rows on, the seed correction, the last-word rule and the rows' test.
  - `lib/tabs.ts`, `lib/tabs.test.ts` · `NOINDEX_TABS` and `tabIsIndexed`.
  - `lib/series-content.ts`, `lib/series-content.test.ts` · `hasWeekendNote`.
  - `app/(app)/series/[slug]/weekend/[round]/page.tsx`, `components/SeriesPageView.tsx` · the robots rules.
  - `lib/sitemap-data.ts`, `lib/sitemap-data.test.ts` · a weekend only with a note, no tab of the list; the F1 count derived from the notes.
  - `scripts/seo-census.mts`, `scripts/seo-census.test.ts`, `.github/workflows/seo-census.yml`, `.gitignore` · the census, its checks over fixtures, the weekly run, the output ignored.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · R14's evidence.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.205.
- **Verified:** tests first (4 red across two files), then green; tsc 0; lint 0 errors (the two known warnings); vitest 255 files, 2458 tests; `DATA_SOURCE=db npm run cf:build` clean; `npx wrangler deploy --dry-run` Total Upload 39248.85 KiB / gzip 8537.13 KiB; on the local server with the migration applied: weekend 1 index, weekend 18 noindex, the four tabs noindex, champions, the hub, a Learn answer, a topic and /authors index; the local sitemap 996 URLs (f1 weekends 12, no thin tab, champions 15); the census against prod 1,279 pages, 0 contradictions.
- **Review:** a fresh-context Sonnet reviewer (231k tokens), SOUND WITH FIXES, 0 blocking; its five fixes and its note folded before the PR (tabIsIndexed at both call sites; the migration wrapped in begin…commit like its siblings; the workflow closes its issue on the next green run; actions/upload-artifact@v7 confirmed as the latest release through the GitHub API; /information/series-guides and /information/map counted with the hub; one user agent)

## #1086 · 1.0.204 · records · opened Mon 28 Sep 21:36 (18:36Z; first written 18:50Z, corrected); the merge on the standing word
**R13 C2 on prod and done; the Learn pages back in the index; the SEO and AdSense report; R14 opened.** Records, plus the record of one production change made by hand on "apply".
- **Readers see:** nothing on the pages; search engines see the Learn and author pages again.
- **Editors get:** nothing new.
- **Files (10):**
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · R13's C2 on prod with the checks and R13 done; R14 opened with its decision scan and the apply's evidence; two dated lines.
  - `docs/perf-baselines.md` · C2's prod numbers under the testing measurement.
  - `docs/HANDOFF.md`, `SCHEDULE.md`, `IDEAS.md` · the pickup (R14's build first, the report's later steps), the day's minutes, four Inbox lines.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.204.
- **Verified:** node docs/plan/render-ledger.mjs --rehash → 61 slots; npx vitest run lib/design/plan-ledger.test.ts → 6 passed; the prod checks quoted in the ledger (curl, 18:31–18:36Z); the apply's three verify reads (HTTP 201) in the ledger.

## #1085 · 1.0.203 · R13 C2 · opened Mon 28 Sep 18:15 (15:15Z); the merge on the word
**The Worker answers a cached page from the routing layer.** OpenNext's cache interception on, measured on the testing Worker first; the prod switch is the operator's.
- **Readers see:** the same pages, a little sooner and steadier when cached; nothing else.
- **Editors get:** nothing new.
- **Files (11):**
  - `open-next.config.ts` · `enableCacheInterception: true` with the why.
  - `docs/perf-baselines.md` · the testing measurement, the cold samples, the middleware checks, the next lever.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · R13's PR C2 evidence.
  - `docs/HANDOFF.md`, `SCHEDULE.md`, `IDEAS.md` · the pickup (the prod switch on the word, then the catch-all's pages), the minutes, one Inbox line.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.203.
- **Verified:** `DATA_SOURCE=db npm run cf:build` clean (the home ○ in the manifest, revalidate 300); deployed to testing (version f555ad91, 11,755 entries populated); twenty interleaved fetches against prod per page and two cold samples (the table in docs/perf-baselines.md); the middleware checks on testing; tsc 0; lint 0 errors (the two known warnings); vitest 252 files, 2447 tests; `npx wrangler deploy --dry-run` Total Upload 39235.19 KiB / gzip 8533.75 KiB.
- **Review:** a fresh-context Sonnet reviewer (239k tokens), SOUND WITH FIXES, 0 blocking; its two fixes folded before the word (this review line; a caveat in the perf section: the /calendar control answers about 27% faster on testing than on prod either way, so part of the home, series and blog gap is a testing-versus-prod offset and the real read is prod's own before and after once switched) and its notes taken (the measurement script reads x-opennext-cache too for the next run; the two cold samples' seconds stand in the record, their curl output was not kept; tsc and lint were run, their logs not kept)

## #1084 · 1.0.202 · records · opened Mon 28 Sep 17:18 (14:18Z; first written 14:40Z, corrected); the merge on the standing word
**R13 C1 on prod; the numbers after; the contact form connected; the session-58 pickup.** Records only: the merge, the deploy, the plan's prod checks, the Lighthouse run after, the contact form's connection, the pickup.
- **Readers see:** nothing.
- **Editors get:** nothing new.
- **Files (10):**
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · R13's PR C1 on prod with the checks and the numbers; a dated line.
  - `docs/perf-baselines.md` · the Lighthouse run of the home on 1.0.201, mobile and desktop, beside the baseline.
  - `docs/HANDOFF.md`, `SCHEDULE.md`, `IDEAS.md` · the session-58 pickup (PR C2 first, the contact form's state), the day's minutes, two Inbox lines.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.202.
- **Verified:** node docs/plan/render-ledger.mjs --rehash → 60 slots; npx vitest run lib/design/plan-ledger.test.ts → 6 passed; the prod checks quoted in the ledger (curl, 14:05–14:15Z); Lighthouse's JSON in the session's scratchpad.

## #1083 · 1.0.201 · R13 C1 · opened Mon 28 Sep 14:55 (11:55Z); the merge on the word
**The covers at the size their boxes need.** Every cover from Wikimedia Commons through the thumbnail service's bucketed widths, with a srcset on the lead covers and lazy loading below the fold; the drivers page on the shared rule.
- **Readers see:** the same pictures, a tenth of the bytes; the first picture sooner.
- **Editors get:** nothing new; a cover pasted as a Commons original or as any Commons thumb is drawn right either way.
- **Files (14):**
  - `lib/commons-thumb.ts`, `lib/commons-thumb.test.ts` · new (on the plan's word): the rule and its cases.
  - `components/data/DataRegionViews.tsx`, `components/HomeLead.tsx` · the lead cover (960, srcset, sizes), the thumbnails (250, lazy), the Cards media (120, lazy), the Table picture (250, lazy); the twins.
  - `app/(app)/blog/page.tsx` · the list's lead (960, srcset, its sizes the true box beside the rail with the 520 px cap from 1582 px) and the rows (500, lazy from the fourth), both with the post's title as alt.
  - `components/blog/PostHeader.tsx` · PostHero (960, srcset up to 1920, the high fetch priority, the article column's sizes).
  - `app/(app)/drivers/[slug]/page.tsx` · the private helper replaced by the import, the portrait at 500 as before.
  - `lib/design/component-render.test.tsx`, `components/HomeLead.test.tsx` · Commons-shaped fixtures; the rebucketed src, the srcset, the sizes and the lazy loading asserted.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · PR C1's evidence.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.201.
- **Verified:** tests first (three red across two files), then green; tsc 0; lint 0 errors (the two known warnings); vitest 252 files, 2447 tests; cf:build clean; `npx wrangler deploy --dry-run` Total Upload 39226.12 KiB / gzip 8532.20 KiB; on the local server: the driver page's Commons portrait through the shared helper at 500 and the home's and the blog list's site-local covers drawn as they are (the local database holds no Commons cover: the Commons path is the unit tests' and, after the deploy, prod's HTML); after the deploy: Lighthouse against prod's home, appended to docs/perf-baselines.md.
- **Review:** a fresh-context Sonnet reviewer, SOUND WITH FIXES, 0 blocking; its three fixes folded before the PR (the thumbnails at 250 for their 104 px box, the blog list lead's sizes with the true box beside the rail, the high fetch priority on the post's cover); noted, not done: the Cards media and the Table pictures lazy wherever their region sits, a 36 or 64 px picture never a page's largest element

## #1082 · 1.0.200 · records · opened Mon 28 Sep 12:35 (09:35Z); the merge on the standing word
**R13 A and B on prod; the performance baseline; the session-57 handoff.** Records only: the two merges, the deploy, the plan's prod checks, a Lighthouse baseline for PR C, the pickup for session 58.
- **Readers see:** nothing.
- **Editors get:** nothing new.
- **Files (8):**
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · R13's PR A and PR B on prod with the checks; a dated line.
  - `docs/perf-baselines.md` · the Lighthouse baseline of the home on 1.0.199, mobile and desktop (appended).
  - `docs/HANDOFF.md`, `SCHEDULE.md` · the session-57 close and the session-58 pickup.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.200.
- **Verified:** node docs/plan/render-ledger.mjs --rehash → 60 slots; npx vitest run lib/design/plan-ledger.test.ts → 6 passed; the prod checks quoted in the ledger (curl, 09:21Z); Lighthouse's JSON in the session's scratchpad.
- **Review:** none; records.

## #1081 · 1.0.199 · R13 B · opened Mon 28 Sep 01:55 (27 Sep 22:55Z); the merge on the word
**The SEO check of 2026-09-27, PR B: the images' words.** Content images name their content; the look does not change.
- **Readers see:** nothing new on the page; a screen reader hears the story's title on a thumbnail beside its title (the cover's link stays hidden, a card's link names itself).
- **Editors get:** nothing new.
- **Files (9):**
  - `components/data/DataRegionViews.tsx` · the lead's cover and thumbnails, the Cards media, the Table picture.
  - `components/HomeLead.tsx` · the twins of the cover and the thumbnails.
  - `lib/design/component-render.test.tsx`, `components/HomeLead.test.tsx` · the assertions of the title as the alt, the Cards media case, the lead's twin.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · PR B's evidence.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.199.
- **Verified:** tests first (three red across two files), then green; tsc 0; lint 0 errors (the two known warnings); vitest 251 files, 2443 tests; cf:build clean; `npx wrangler deploy --dry-run` Total Upload 39186.50 KiB / gzip: 8521.43 KiB; on prod after the deploy: every image on the home with a non-empty alt (pasted into the ledger).
- **Review:** a fresh-context Sonnet reviewer (154,652 tokens): SOUND, nothing to fix: every alt resolves to the content's words or stays empty where none exists, the cover's link hidden from a reader, the card's media inside its own aria-hidden span, the thumbnails and the Table picture heard twice beside their title (the plan's accepted trade); the two signed-in avatars stay decorative

## #1080 · 1.0.198 · R13 A · opened Mon 28 Sep 01:40 (27 Sep 22:40Z); the merge on the word
**The SEO check of 2026-09-27, PR A: the server and the head.** Every finding verified on prod first; the code fixes that need no look change.
- **Readers see:** a plain http or a www link lands on the apex over https (one 301); the home's title and description in search results are shorter; nothing on the pages changes.
- **Editors get:** nothing new; a Page heading region that is not first in the Body is an h2 of the same look.
- **Files (13):**
  - `middleware.ts`, `middleware.test.ts` · the two 301s before the session read, by exact host; three cases (http, www, the other hosts untouched).
  - `next.config.ts` · `poweredByHeader: false`.
  - `app/(app)/layout.tsx` · `icons.apple`; the Organization and WebSite JSON-LD on every page.
  - `app/(app)/page.tsx` · the title (53 characters) and the description (148).
  - `lib/design/component-render.tsx`, `lib/design/component-render.test.tsx` · page.heading an h1 only when first in the Body.
  - `IDEAS.md` · the anchors and the copy left by design.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · R13 on the word; PR A's evidence.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.198.
- **Verified:** tests first (three red across two files), then green; tsc 0; lint 0 errors (the two known warnings); vitest 251 files, 2442 tests; cf:build clean; `npx wrangler deploy --dry-run` Total Upload 39186.43 KiB / gzip: 8521.38 KiB; on the local server: the head carries the Apple icon link and two ld+json blocks, the title and the description as written; the redirects cannot fire locally by design (the unit tests carry them); on prod after the merge: the curl checks of the plan, pasted into the ledger.
- **Review:** a fresh-context Sonnet reviewer (207,798 tokens): SOUND WITH FIXES, none blocking; it traced the favicon suppression the local server had shown (an icons object in the metadata ends Next's file-based icon merge, resolve-metadata.js) and confirmed /icon.png as the favicon's route; the redirects' loop-safety traced to the Worker's own request scheme, OpenNext's Location normalisation, the header flag, the JSON-LD, the lengths and the heading level confirmed; its one gap, the records, closed in this commit

## #1079 · 1.0.197 · records · opened Sun 27 Sep 23:06 (20:06Z); the merge on the standing word
**P2.7 done on prod.** Records only: the merge, the deploy, the slot closed.
- **Readers see:** nothing.
- **Editors get:** nothing new (the Metric cards of 1.0.196 stand).
- **Files (6):**
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · P2.7 DONE (#1078 on prod); a dated line for the word.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.197.
- **Verified:** node docs/plan/render-ledger.mjs --rehash → 59 slots; npx vitest run lib/design/plan-ledger.test.ts → 6 passed; prod /about 1.0.196 by 20:03:21Z.
- **Review:** none; records.

## #1078 · 1.0.196 · P2.7 · opened Sun 27 Sep 17:01 (14:01Z); the merge on the word
**Metric cards.** APEX 26.1's Metric Card as a component over the catalogue's sources: a card per figure (a column of a row, or the count of rows), its label, description and trend; the Preset without the Data region's resets.
- **Readers see:** nothing until an editor places a Metric cards region on a page.
- **Editors get:** a Metric cards component in the Gallery: the Source and the Preset, a Heading, Columns per row, four cards each with a label, a figure (a column's value or the row count), a value, a description and a trend column and a row rule; the tile naming the preset, the columns and the cards; every column choice outside the Data region's Card slots starting at None.
- **Files (11):**
  - `lib/design/components.ts` · the `data.metrics` definition (the preset options without `sets`, the Heading, the Columns, four Card groups, the six sources); `settingsSummary`'s branch for it.
  - `lib/design/component-render.tsx` · the renderer (the Data region's read path, every row the preset keeps, a card per figure with its row rule bound to the shape), READS.
  - `components/data/DataRegionViews.tsx` · `MetricCard` and `DataRegionMetrics` (the figures through `cellValue`, a share as a percent, the dash, the trend for a reader, the site's box, the grid).
  - `components/designer/PageDesignerProperties.tsx` · the columns select's empty option: Preset's own for the Card slots alone, None elsewhere.
  - `lib/design/components.test.ts`, `lib/design/page-document.test.ts`, `lib/design/component-render.test.tsx`, `components/designer/PluginsEditor.test.tsx`, `components/designer/PageDesigner.test.tsx` · the tests, first red (six across five files).
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · P2.7 started on the approved plan; the evidence; a dated line.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.196.
- **Verified:** tests first (six red across five files), then green; tsc 0; lint 0 errors (the two known warnings); vitest 251 files, 2439 tests; cf:build clean; `npx wrangler deploy --dry-run` Total Upload 39316.01 KiB / gzip: 8556.29 KiB; in the browser on the local designer: a Metric cards region added to /series/f1 from the Gallery (Source Standings · Formula 1 · 2026, Preset Drivers, four cards: Leader = the name with the points beneath, Gap to second = the gap of position.eq:2 with the name beneath, Wins, Drivers classified as a count; Columns 4; the heading), saved and published locally, the hub at 1280px and 390px with the cards above its body (the screenshots in the review page).
- **Review:** a fresh-context Sonnet reviewer (220,242 tokens): BLOCKING on a link column drawing a live link inside the figure (the plan: no link on a card in this slot), fixed to the words alone; its four fixes taken (a name column's default label from the preset, a count card ignoring fields left from before, the heading as the page's h1 when first in the Body, stable keys), each with a test; the rest left as it was with its reasons

## #1077 · 1.0.195 · records · opened Sun 27 Sep 12:58 (09:58Z); the merge on the standing word
**R12 and P2.5 C done on prod.** Records only: the two merges, the deploys, the prod checks (the phone grid in the browser, the news parity by curl).
- **Readers see:** nothing.
- **Editors get:** nothing new.
- **Files (6):**
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · R12 DONE (#1075 on prod, the 390px check); P2.5 DONE (PR C #1076 on prod, the parity of /news); a dated line for the word.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.195.
- **Verified:** node docs/plan/render-ledger.mjs --rehash → 59 slots; npx vitest run lib/design/plan-ledger.test.ts → 6 passed; prod /about 1.0.194 by 09:53:58Z; prod /calendar at 390px in the browser (the month grid with its bars and counts); prod /news against the capture of 01:37Z (the fields above).
- **Review:** none; records.

## #1076 · 1.0.194 · P2.5 C · opened Sat 27 Sep 05:20 (02:20Z); the merge on the word
**The news page on the Filters region and the Headlines view.** The last of P2.5's three PRs: `/news` off its route file, composed as the heading, a Filters region over the wire's series and the wire on the Headlines view, every row shown.
- **Readers see:** the same page (title, description, card, breadcrumb, the h1 "The wire", the same rows in the same order) with every headline at once in two columns instead of twenty and Load more; one Series chip (the Filters region, a pick in the address) instead of the thirteen series chips; Everything / Yours only as before for a reader who follows series (a pick in the address starts at Everything; an empty Yours only says so); the standfirst and the footer gone; the masthead at the site's page-heading size (34px, 40px from md) instead of the route's own 38px, 46px (the reviewer's finding, named as the operator's call).
- **Editors get:** the news page in the designer as a composed page (Quick Edit, Customize, the Filters region's facets); the Headlines view for a news region; a Filters region over a Headlines region; the Rows cap at 150.
- **Files (25):**
  - `app/(app)/news/page.tsx`, `app/(app)/news/NewsPageContent.tsx`, `app/(app)/news/loading.tsx` · deleted: the route file, its rows and chips, its skeleton.
  - `lib/design/families/news.tsx` · new: the metadata and the breadcrumb the route printed (the calendar family's shape).
  - `lib/design/page-registry.ts`, `lib/design/page-families.ts` · `/news` served from rows, its name News; the family mapped.
  - `lib/design/components.ts`, `lib/design/presets.ts` · the Headlines view option and the view union; the Rows cap 150; `SPLITS['/news']`.
  - `components/data/DataRegionViews.tsx`, `components/data/FollowedRows.tsx` · the Headlines view; FollowedScope (Everything / Yours only, the pick in the address winning, the empty note).
  - `lib/design/component-render.tsx`, `lib/design/page-document.ts` · the view dispatched; a Headlines region as a Filters target (FILTER_VIEWS; the parser's list and message).
  - `lib/design/page-registry.test.ts`, `lib/design/composed-page.test.ts`, `lib/design/components.test.ts`, `lib/design/component-render.test.tsx`, `components/data/FollowedRows.test.tsx`, `lib/design/page-document.test.ts`, `components/designer/PageDesigner.test.tsx` · the tests, first red (the designer's note names the Headlines view).
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · P2.5 pages `/news`, done on the merge; the evidence; a dated line.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.194.
- **Verified:** tests first (eight red across six files), then green; tsc 0; lint 0 errors (the two known warnings); vitest full green (251 files, 2435 tests); cf:build clean; `npx wrangler deploy --dry-run` Total Upload 39288.68 KiB / gzip: 8549.71 KiB; in the browser on the local designer: /news at 1280px (the heading, the Series chip, Everything / Yours only for the signed-in operator who follows Formula 1, the two columns), Everything showing every series, MotoGP picked through the chip narrowing the list by the address with Everything active, /news at 390px in one column (the four screenshots in the review page); PARITY of /news (prod's HTML before, 01:37Z, against the local page after): title, description, canonical, og:title, h1 and the breadcrumb identical, the same rows in the same order (the first three quoted in the PR), 130 rows at once against 20 and Load more, the thirteen series chips against one Series chip, the standfirst and the footer gone, the masthead at the site's heading size (34/40 against the route's 38/46), Yours only absent from the server HTML in both (the browser draws it for a reader with follows).
- **Review:** a fresh-context Sonnet reviewer: SOUND WITH FIXES, none blocking: the trio (in this records commit) and the masthead's size (the route's 38/46px against the site's page heading at 34/40px), named in the parity as the operator's call, the component not special-cased; its first-read gap (an empty Yours only) fixed during the review with a note and a test; the browser proof done here (four screenshots)

## #1075 · 1.0.193 · R12 · opened Sat 27 Sep 04:40 (01:40Z); the merge on the word
**The month grid on phones.** The operator's word for the desktop calendar on mobile: the seven-column grid at every width, the phone agenda gone, a day's sessions as series bars below md, a tap opening the day.
- **Readers see:** on a phone, the month as a grid (the date, the day's count, a bar per series) instead of the agenda list; a tap opens the day as before. The desktop as it was.
- **Editors get:** nothing new.
- **Files (8):**
  - `components/calendar/MonthView.tsx` · the grid at every width; the agenda, its comment and its day formatter removed; the bars below md sharing the cell's width; the cell's floor 52px below md, the desktop's 100px as it was; the day's name for a phone reader (visually hidden, below md only).
  - `components/calendar/MonthView.test.tsx` · the grid at every width, the bars and the lines, the one desktop floor, the reader's name, the tap, the three-bar cap (replacing R11's agenda case, whose gutter is gone with the agenda).
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · R12 on the word; its evidence.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.193.
- **Verified:** tests first (the grid case red on the agenda), then green; tsc 0; lint 0 errors (the two known warnings); vitest full green (251 files, 2429 tests); cf:build clean; `npx wrangler deploy --dry-run` Total Upload 39508.31 KiB / gzip: 8590.15 KiB; in the browser on the local server at 390px: the month grid with its bars and counts, a day tapped opening the Day view; at 1280px the desktop grid as it was (screenshots .playwright-mcp/r12-01..03; the review page as an artifact).
- **Review:** a fresh-context Sonnet reviewer: BLOCKING on a leftover desktop floor (a 72px md floor beside main's 100px on one cell, the winner undecidable from the source), fixed to main's floor alone; its two fixes taken (the bars sharing the cell's width, the day's name for a phone reader) and its cap test written; the empty month left as the desktop has it

## #1074 · 1.0.192 · R11 · merged Sat 27 Sep 04:00 (01:00Z) under the standing word
**The operator's phone report: the boxed result spilling past the screen, the Learn hint cut short, the calendar's floating date, the contact form's silent email.** Three of the four items fixed; the fourth, the calendar's mobile shape, is a question in the ledger's R11 slot.
- **Readers see:** on a phone the Podium box (Home's latest result, and any Podium region) stays inside the screen, its long names truncated as on desktop; the Learn field's hint reads whole ("Ask a question — try “what is DRS”"); the calendar agenda's date sits at the top of its day; the contact form says "message stored, a reply may take longer" when its email did not go, and "could not be delivered" when nothing kept the message.
- **Editors get:** nothing.
- **Files (19):**
  - `components/data/DataRegionViews.tsx` · min-w-0 on the Podium's classification column.
  - `components/HomeLead.tsx` · the same on Home's own Latest result, the verbatim twin.
  - `lib/design/component-render.test.tsx` · the Podium case asserts the column's class.
  - `components/information/AskField.tsx`, `components/information/AskField.test.tsx` · the hint at 34 characters; the test holds it under forty with its example.
  - `components/calendar/MonthView.tsx`, `components/calendar/MonthView.test.tsx` · self-start on the date gutter; the test finds it on a day of two sessions.
  - `app/api/contact/route.ts`, `app/api/contact/route.test.ts` · stored as the write's truth, the failures logged with a phase, 503 when nothing kept the message; three cases.
  - `components/ContactModal.tsx` · the honest line on emailed: false.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · R11 with its question and default, the dated line.
  - `IDEAS.md`, `docs/HANDOFF.md`, `SCHEDULE.md` · one Inbox line; the session block; the day.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.191.
- **Verified:** the other session's tests first (five red across four files) and its phone proof in Chromium and WebKit at 390px on prod's mirrored Home (the column's right edge 337 against the section's 357 after); here: tsc 0; lint 0 errors (the two known warnings); vitest full green; cf:build clean; `npx wrangler deploy --dry-run` Total Upload 39514.40 KiB (39513.89 before; the edits after that build were tests alone).
- **Review:** a fresh-context Sonnet (~150k said, 162,962 measured, 50 tool uses): BLOCKING on one finding of the take itself, not of the fixes: the taken test file predated PR B and would have erased the calendar Filters tests; restored from main with the Podium's assertion re-applied (b8b660e2), the twin in HomeLead asserted too; the four fixes found correct, in scope and covered; the version collision named and redone at 1.0.192.

## #1073 · 1.0.191 · P2.5 PR B · merged Fri 25 Sep 21:15 (18:15Z) under the standing word
**The calendar page on the Filters region.** The live /calendar rebuilt on the Filters box (the operator's "swap the pages"): the series and the sessions as facets of the calendar's own model, the picks from the address, the old links kept, the filter box gone.
- **Readers see:** two chips (Series, Sessions) with counts above the calendar instead of the filter box; a pick reloads the page under a shareable address; old links with ?s= or ?races= still narrow.
- **Editors get:** a Filters region may name the calendar as its filtered region; the calendar's facets in the Facets group.
- **Files (16):**
  - `lib/design/components.ts`, `lib/design/components.test.ts` · the facets field, CALENDAR_FACETS, the calendar's recipe with its Filters region.
  - `lib/design/component-render.tsx`, `lib/design/component-render.test.tsx` · the calendar's picks from the address; a component with facets as a Filters target; the rows from the calendar model.
  - `lib/design/view-state.ts`, `lib/design/view-state.test.ts` · calendarLegacySearch; bindViewState over any column list.
  - `middleware.ts`, `middleware.test.ts` · the shim for /calendar's old addresses.
  - `lib/design/page-document.ts`, `lib/design/page-document.test.ts` · a Filters region may name a component with facets.
  - `components/designer/PageDesignerProperties.tsx` · the Filtered region select offers such a component; its facets in the facet selects.
  - `components/calendar/CalendarView.tsx` · the picks as props; the local state, the memory and the mirroring gone.
  - `components/calendar/CalendarFilters.tsx` · removed (123 lines: the box's markup and handlers).
  - `components/designer/page-designer-model.test.ts`, `lib/design/composed-page.test.ts` · the compositions with the extra region.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md`, `IDEAS.md`, `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · the records and the trio, 1.0.191.
- **Verified:** tests first (five cases red across five files), then green; tsc 0; lint 0 errors (the two known warnings); vitest 248 files, 2422 tests; cf:build clean; `npx wrangler deploy --dry-run` Total Upload 39513.89 KiB (39423.21 before); in the browser on the local server: the Filters region added to the calendar page in the designer (the Filtered region select offering the calendar, its two facets), Save and Run Page: the Series chip (MotoGP (179) first) and the Sessions chip (practice, race, qualifying, other), Formula 1 tapped narrowing the months to Formula 1 under filter=seriesName.in:Formula 1, the old link /calendar?s=motogp&races=1 narrowing to MotoGP races with both chips marked (screenshots .playwright-mcp/p25b-01..02; the review page as an artifact); the parity of prod's /calendar before and after the deploy pasted in the ledger.
- **Review:** a fresh-context Sonnet (~250k said, 199,495 measured, 69 tool uses): BLOCKING on one decision, the Sessions chip's four kinds against the plan's two, taken to the operator, who chose four; the non-blocking items folded in fe63c269 (the refusal names the calendar, the shim states its limit, the designer test for the calendar as a filtered region); left with the reason: the shim drops a list of names over VALUE_MAX (the vocabulary's rule, stated in its comment; the series pages write one slug), and no call-count test for loadCalendarModel (the dedupe is React's cache, which the test's mock cannot show).

## #1071 · 1.0.190 · P2.5 PR A · merged Fri 25 Sep 20:45 (17:45Z) under the standing word
**Filters as a layer, PR A: a Filters region over another Data region's rows.** APEX's Smart Filters as a component of its own; the calendar and news pages follow in PR B and PR C.
- **Readers see:** nothing until an editor places a Filters region on a page.
- **Editors get:** a Filters component in the Gallery: a Filtered region, three facets over its columns with a label, Depending On and a picks-several switch; on the page, chips whose values narrow the table at a tap, one facet waiting on another, a search box inside a chip, "and N more" past forty values, Reset.
- **Files (14):**
  - `lib/design/components.ts`, `lib/design/components.test.ts` · the data.filters definition, the facets option kind, the parser's rule for Depending On, the summary's silence on what is not set.
  - `lib/design/presets.ts`, `lib/design/presets.test.ts` · facetValues and FACET_VALUES_MAX.
  - `lib/design/page-document.ts`, `lib/design/page-document.test.ts` · the Filters checks; a Filters panel never takes the h1.
  - `lib/design/component-render.tsx`, `lib/design/component-render.test.tsx` · the target reads its keys, one shared read per request, the data.filters renderer, READS.
  - `components/data/DataRegionFilters.tsx`, `components/data/DataRegionFilters.test.tsx` · the chips, the links, the picks-several form, the constant script, Reset; the hrefs, the hidden inputs and the escaping asserted.
  - `components/designer/PageDesignerProperties.tsx`, `components/designer/PageDesigner.test.tsx` · the Facets group's selects over the filtered region's columns and the other facets.
  - `components/designer/PluginsEditor.test.tsx` · six definitions listed.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · P2.5 started on the revised plan; PR A's evidence.
  - `IDEAS.md` · the hydration warning seen on the run page too.
  - `docs/pull-requests.md`, `CHANGELOG.md`, `RELEASES.md`, `package.json` · this entry and the trio, 1.0.190.
- **Verified:** tests first (seven cases red across six files and one new), then green; tsc 0; lint 0 errors (the two known warnings); vitest 248 files, 2415 tests; cf:build clean; `npx wrangler deploy --dry-run` Total Upload 39423.21 KiB (39351.47 before); in the browser on the local server: the Gallery's Filters entry, the Facets group on the Monza page over its Session results region (Team, then Driver depending on Team), Save and Run Page: the Team chip with counts, Ferrari picked narrowing the table to Leclerc and Hamilton and opening the Driver chip with those two, Reset back to twenty-two rows (screenshots .playwright-mcp/p25a-01..02).
- **Review:** a fresh-context Sonnet (~250k said, 228,850 measured, 29 tool uses): SOUND WITH FIXES, none blocking; the five folded in 8b381088 (a cleared facet clears its dependents, a comma value picked alone as eq, READS equal for both Data regions, the 80-character note in the help, the script bound once per region and tested in jsdom); the gates re-run after: vitest 248 files, 2418 tests, cf:build clean, the dry run 39423.21 KiB.

## #1070 · 1.0.189 · records · opened Fri 25 Sep 17:05 (14:05Z); the merge on the word
**P2.25 done on prod; the session-57 handoff.** Records only: the merge, the migration and the backfill on prod, and where session 58 starts.
- **Readers see:** nothing.
- **Editors get:** nothing new; the Session results source holds the season since the backfill.
- **Files (7):**
  - `docs/plan/ledger.json` · P2.25 DONE with the merge, the apply and the backfill's counts; the dated line.
  - `docs/plan/components-programme.md` · re-rendered (57 slots, 37 done).
  - `docs/HANDOFF.md` · the LATEST block: P2.5 next with "swap the pages", the known facts of the day (the local key override, the helper's captcha token, OpenF1's lockout and 429s).
  - `SCHEDULE.md` · the session-57 block to ~14:00Z.
  - `docs/pull-requests.md` · #1069 merged; this entry.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json` · the trio, 1.0.189.
- **Verified:** node docs/plan/render-ledger.mjs → 57 slots; npx vitest run lib/design/plan-ledger.test.ts → 6 passed; the counts read from prod through the Management API (session_result_current: 1175 rows, 54 sessions).
- **Review:** none; records.

## #1069 · 1.0.188 · P2.25 · merged Fri 25 Sep 16:42 (13:42Z), prod 1.0.188 at 16:47
**Session results: practice and qualifying classifications as rows, a Session preset, the cron writing beside its KV write, a backfill.** The operator's ask of the day: the Results source carries races alone, so a Data region could not show a practice or a qualifying.
- **Readers see:** nothing until an editor places a Session region on a page.
- **Editors get:** a fifteenth source, Session results (F1), with Series, Season, Round ("Latest captured" or one of 24) and Session (the three practices, qualifying, sprint qualifying); a Session preset (Table, thirty rows) with the driver linked, code, team, laps, time, gap, interval, Q1 to Q3, the tyre of the best lap and status.
- **Files (28):**
  - `supabase/migrations/20260925130000_session_result.sql` · the session_result table and its session_result_current view, the Phase 0 pattern; on prod on "apply 20260925130000".
  - `lib/session-result-rows.ts`, `lib/session-result-rows.test.ts` · the writer (a run per capture, ok last, failed on error), the readers (a numbered round or the latest, bounded), the backfill's skip check; the compound helper's test beside them.
  - `app/api/cron/warm-sessions/route.ts`, `app/api/cron/warm-sessions/route.test.ts` · the rows written beside the KV write under the hasResolvedDrivers guard; the report's db note; the cases: written, neither on a nameless or empty classification, a failed row write never blocking the KV write.
  - `lib/results/openf1.ts` · the compound of each driver's best lap from /laps and /stints (bestLapCompounds), two more fail-soft calls per capture.
  - `lib/design/sources.ts`, `lib/design/sources.test.ts` · the session-results source (SESSION_KINDS, the round options); the fifteen.
  - `lib/design/presets.ts`, `lib/design/presets.test.ts` · the session-rows shape, the Session group and preset; thirty-nine presets, twenty-one groups.
  - `lib/design/components.ts`, `lib/design/components.test.ts` · the Data region reads the sixth source; the preset option sets thirty rows.
  - `lib/design/source-read.ts`, `lib/design/source-read.test.ts` · the reader over the view: the latest round by default, the driver's page through the rosters, the weekend link; every column answered.
  - `lib/design/page-document.test.ts`, `app/api/admin/design/data/sources/route.test.ts`, `components/designer/DataSourcesEditor.test.tsx`, `components/designer/DataWorkspace.test.tsx`, `components/designer/PluginsEditor.test.tsx` · the counts and names that list the sources, now fifteen.
  - `scripts/backfill-session-results.mts`, `scripts/backfill-session-results.test.ts` · the season's finished sessions not yet captured; a dry run by default; --write, --season, --round; runBackfill and the cron's matcher tested without a network.
  - `docs/plan/ledger.json`, `docs/plan/components-programme.md` · P2.25 started on the plan, its evidence; P2.5's decision of the day (the two live pages rebuilt on the Filters box); the dated lines.
  - `IDEAS.md` · two Inbox lines: OpenF1's 429s under the paced client during the backfill; the designer's hydration warning seen in the proof.
  - `docs/pull-requests.md` · this entry.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json` · the trio, 1.0.188.
- **Verified:** tests first, twelve files red, then green; tsc 0; lint 0 errors (the two known warnings); vitest 247 files, 2405 tests; cf:build clean; `npx wrangler deploy --dry-run` Total Upload 39351.47 KiB (39314.62 before); the migration applied locally (`supabase migration up --local`); the backfill's dry run then `--round 14 --write` locally (86 rows across Monza's four sessions); the cron run locally against Baku's finished sessions (two warmed, each `db: written`); in the browser on the local server: the Data Sources list, the Property Editor's Source group, the Session table on the run page with the driver linked and the tyre column (screenshots .playwright-mcp/p225-01..03; the review page as an artifact).
- **Review:** a fresh-context Sonnet, SOUND WITH FIXES, none blocking; the three folded in c35a921d.

## #1068 · 1.0.187 · records · opened Fri 25 Sep 14:55 (11:55Z); the merge on the word
**PA A3 done on the next-day check; the operator's sign-in asks recorded.** Records only: the check that closes the accounts move, and the six asks the operator made while doing it.
- **Readers see:** nothing.
- **Editors get:** nothing.
- **Files (8):**
  - `docs/plan/ledger.json` · A3 DONE: the next-day check's evidence (the Management API reads, the prod probes, the operator's dashboard reads and words, what could not be read) and the dated line.
  - `docs/plan/components-programme.md` · re-rendered (56 slots, 36 done).
  - `IDEAS.md` · six Inbox lines: the header's signed-out flash, the code and forgot links without an email, the "was it you?" email, the view-password toggle, the password rules with a strength line, the honeypot question answered.
  - `docs/HANDOFF.md` · the LATEST block: A3 DONE; the sign-in asks as the next slot proposal; the agenda.
  - `SCHEDULE.md` · the session-57 block: the intent, the check, the close, the won't-touch line.
  - `docs/pull-requests.md` · this entry.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json` · the trio, 1.0.187.
- **Verified:** node docs/plan/render-ledger.mjs → 56 slots; npx vitest run lib/design/plan-ledger.test.ts → 6 passed.
- **Review:** none; records.

## #1067 · 1.0.186 · chore · opened Fri 25 Sep 13:55 (10:55Z); the merge on the word
**The server-only package declared; the writing scripts run with the react-server condition; R10’s merge and the session’s close in the records.** Found by the blog writer: scripts/draft-post.mts had failed since PA A1a.
- **Readers see:** nothing.
- **Editors get:** the blog draft script working again.
- **Files (10):**
  - `package.json`, `package-lock.json` · server-only ^0.0.1 declared; the lockfile regenerated with npm 10 (the nested @swc/helpers pin kept); the trio’s version 1.0.186.
  - `scripts/draft-post.mts` · the usage with --conditions=react-server and why.
  - `IDEAS.md` · the two Inbox lines of the day (session results in regions; the weekend articles), the newsletter decided.
  - `docs/plan/ledger.json` · R10’s merge, review and probe; the dated line; the session’s evidence.
  - `docs/plan/components-programme.md` · re-rendered (56 slots).
  - `docs/HANDOFF.md` · the LATEST block for session 57: the next-day check, then the session-results slot from its brief, then Phase 2 in order.
  - `SCHEDULE.md` · step 29; the day’s active time.
  - `docs/pull-requests.md` · #1066 merged; this entry.
  - `CHANGELOG.md`, `RELEASES.md` · the trio.
- **Verified:** npx tsx --conditions=react-server --env-file=.env.blog scripts/draft-post.mts drafts/f1-baku-2026-practice.md --dry → DRY RUN parsed; npm run lockfile:check clean; the plan-ledger test 6 passed.
- **Review:** none; a dependency and records.

## #1066 · 1.0.185 · R10 · merged Fri 25 Sep 13:39 (10:39Z), prod 1.0.185 at 13:43
**The dev host lets the sign-in routes and the account routes through; the lock redirected the sign-in itself.** A quick fix on the operator’s critical report: on dev.paddock-tracker.com every sign-in method failed because the dev host’s lock exempted the two sign-in pages alone, and since A3 the sign-in posts to /api/auth/* on the same host.
- **Readers see:** nothing on the site; the admin host signs in again.
- **Editors get:** the designer reachable again after a sign-in on the dev host.
- **Files (7):**
  - `middleware.ts` · one condition: /sign-in, /sign-up, /api/auth/* and /api/account* skip the dev host’s lock.
  - `middleware.test.ts` · the case: a signed-out sign-in passes, a reader signs out, the account read passes, the rest keeps its lock.
  - `docs/plan/ledger.json` · R10 STARTED with the cause and the fix; the dated line on the report.
  - `docs/plan/components-programme.md` · re-rendered (56 slots).
  - `CHANGELOG.md`, `RELEASES.md`, `package.json` · the trio at 1.0.185.
- **Verified:** middleware.test.ts 6 tests green; tsc 0; lint 0 errors; the cause probed on prod (a signed-out POST /api/auth/password on the dev host answered 307, on the main host the route’s 400).
- **Review:** a fresh-context Sonnet reviewer (10 tool uses): SOUND WITH FIXES; folded: /api/account matched on a path boundary. Probed after the deploy: a signed-out POST /api/auth/password on the dev host answers the route.

## #1065 · 1.0.184 · records · opened Fri 25 Sep 12:45 (09:45Z), merged under the same word
**The switch to Supabase Auth on prod (PA A3), the session-57 handoff.** Records only.
- **Readers see:** nothing.
- **Editors get:** nothing.
- **Files (8):**
  - `docs/plan/ledger.json` · A3’s evidence: the switch’s steps, the merge, the prod probes, the Turnstile finding; two dated lines on the operator’s words; A3 STARTED until the sign-ins and the next-day check.
  - `docs/plan/components-programme.md` · re-rendered from the ledger (55 slots).
  - `docs/pull-requests.md` · #1064’s entry updated with the merge and the review; #1063 noted as closed; this entry.
  - `docs/HANDOFF.md` · the LATEST block: close A3 (the sign-ins, the next-day check), then E1’s plan, A4 on 2026-10-25; the State paragraph for prod’s auth configuration and the Worker secrets.
  - `SCHEDULE.md` · step 28; the day’s active time.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json` · the trio at 1.0.184.
- **Verified:** node docs/plan/render-ledger.mjs → 55 slots; npx vitest run lib/design/plan-ledger.test.ts → 1 file, 6 tests passed.
- **Review:** none; records only.

## #1064 · 1.0.183 · PA A3 · merged Fri 25 Sep 12:28 (09:28Z), prod 1.0.183 at 12:32
**Supabase Auth inside the seam: sessions on the Worker, the site’s own sign-in, sign-up and Account pages, Clerk’s SDK gone.** The switch of phase PA: the seam over @supabase/ssr, the middleware refreshing sessions, the routes under /api/auth and /api/account, the site’s own screens, the templates, the Clerk webhook deleted.
- **Readers see:** after the merge, the site’s own sign-in page (email and password, a code by email, Google), an Account details page under Settings, initials in the header without a photo, and no sign-out after a week. Until the merge, nothing.
- **Editors get:** the Data workspace’s accounts card over Supabase Auth; the tree’s Authentication label.
- **Files (64):**
  - `.gitignore` · supabase/signing_keys.json (the local JWT signing key) ignored.
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.183).
  - `RELEASES.md` · the release trio: the public note (1.0.183).
  - `SCHEDULE.md` · records: step 27.
  - `app/(admin)/layout.tsx` · AuthProvider without a look; the comment.
  - `app/(app)/layout.tsx` · AuthProvider without a look; the Clerk preconnect gone; the toolbar comment.
  - `app/(app)/settings/account/page.tsx` · new: the Account details page (name, photo, email, password, providers, every device, deletion); ?reset=1 opens the password row.
  - `app/(app)/settings/page.tsx` · the Account details row (signed in).
  - `app/(app)/sign-in/[[...sign-in]]/page.tsx` · the site’s own sign-in page (next or redirect_url; a signed-in person goes on).
  - `app/(app)/sign-up/[[...sign-up]]/page.tsx` · the site’s own sign-up page.
  - `app/api/account/photo/route.test.ts` · new: its tests.
  - `app/api/account/photo/route.ts` · new: POST a PNG/JPEG/WebP of 2 MB at most into the avatars bucket; DELETE.
  - `app/api/account/route.test.ts` · new: its tests.
  - `app/api/account/route.ts` · new: GET the account, its flags and providers; PATCH name, email, password, flags; DELETE on the session’s sub after the words.
  - `app/api/auth/[action]/route.test.ts` · new: its tests.
  - `app/api/auth/[action]/route.ts` · new: password, code, verify, sign-up, reset, google, sign-out.
  - `app/api/webhooks/clerk/route.ts` · deleted: the welcome moved to verify (lib/email.ts sendWelcomeEmail).
  - `components/AccountIdentity.tsx` · the strip’s line about the avatar.
  - `components/AppShell.tsx` · initials in the header when there is no photo.
  - `components/auth/AccountForm.test.tsx` · new: its tests.
  - `components/auth/AccountForm.tsx` · new: the Account page’s rows.
  - `components/auth/GoogleButton.tsx` · new: Google’s button with a browser-made nonce.
  - `components/auth/SignInForm.test.tsx` · new: its tests.
  - `components/auth/SignInForm.tsx` · new: password, code, reset, the notice.
  - `components/auth/SignUpForm.tsx` · new: name, address, password, the code step.
  - `components/auth/Turnstile.tsx` · new: the widget.
  - `components/auth/fields.tsx` · new: the forms’ pieces (Field, inputs, Problem, Note, call, go).
  - `components/designer/PageDesignerTree.tsx` · the tree’s Authentication label.
  - `components/page/DeveloperToolbar.tsx` · the Session entry’s title.
  - `docs/HANDOFF.md` · records: the LATEST block for the switch.
  - `docs/plan/components-programme.md` · records: re-rendered.
  - `docs/plan/ledger.json` · records: A3 STARTED with the evidence and the dated line.
  - `docs/pull-requests.md` · records: this entry.
  - `lib/auth/boundary.test.ts` · no @clerk/ import anywhere; the session library in the seam alone.
  - `lib/auth/client-pieces.tsx` · the site’s own SignInLink, SignOutButton, AccountButton.
  - `lib/auth/client-provider.tsx` · AuthProvider over GET /api/account.
  - `lib/auth/client.test.tsx` · rewritten for the routes.
  - `lib/auth/client.tsx` · the context, useAccount, useAccountFlags, hasSignedInCookie, initialsOf.
  - `lib/auth/directory.test.ts` · new: its tests.
  - `lib/auth/directory.ts` · over the three service-role functions.
  - `lib/auth/server.test.ts` · rewritten for the claims.
  - `lib/auth/server.ts` · over getClaims: legacy_id before sub; flagsFromClaims.
  - `lib/auth/supabase.test.ts` · new: its tests.
  - `lib/auth/supabase.ts` · new: the client factory, the cookie rules, the request jar, the request checks.
  - `lib/design/data-services.test.ts` · its key.
  - `lib/design/data-services.ts` · the Clerk service becomes Supabase Auth.
  - `lib/design/data.test.ts` · the env names.
  - `lib/design/data.ts` · the reader auth(); the comment.
  - `lib/design/page-registry.ts` · /settings/account; the sign-in pages’ descriptions.
  - `lib/email.ts` · sendWelcomeEmail (from the webhook).
  - `middleware.test.ts` · new: its tests.
  - `middleware.ts` · the session first; the cookies on every response; the dev host failing closed; the user-scoped APIs 404 anonymous.
  - `next.config.ts` · the CSP: Turnstile and Google’s button in, Clerk out.
  - `package-lock.json` · regenerated with npm 10 (the nested @swc/helpers pin kept for CI’s npm ci).
  - `package.json` · the trio’s version bump; @clerk/nextjs removed; @clerk/backend a devDependency for the import script; @supabase/ssr added; supabase-js raised to ^2.117.1.
  - `scripts/sync-worker-secrets.mts` · SUPABASE_SECRET_KEY in the preview set.
  - `supabase/config.toml` · the local stack: the mail viewer, confirmations, codes, the captcha, Google (off), the templates, the signing key.
  - `supabase/migrations/20260924234000_pages_seed_account.sql` · new: the page row for /settings/account (prod on “apply 20260924234000”).
  - `supabase/templates/confirmation.html` · new: the sign-up code email.
  - `supabase/templates/email_change.html` · new: the new-address code email.
  - `supabase/templates/magic_link.html` · new: the sign-in code email.
  - `supabase/templates/recovery.html` · new: the reset code email.
  - `vitest.config.ts` · middleware.test.ts included.
  - `docs/pull-requests.md` · records: this entry.
- **Verified:** tests first (twelve files); tsc 0 · lint 0 errors · vitest 242 files, 2379 tests green (three designer tests time out at their 5 s limit only under load) · wrangler deploy --dry-run Total Upload 39314.62 KiB (41151.04 KiB before: Clerk’s SDK gone) · the local stack’s secret key proven to drive a sign-in first · every flow in the browser on the local stack (the sign-in page, the helper’s sign-in, Settings, the Account page’s rows, sign-up with the emailed code, sign in by code, the reset, the deletion), the dev host’s lock by curl. Not proven locally: Google’s button, the platform’s User-Agent rule and IP forwarding, an hour-old session’s headers on Workers, Home a cache HIT (testing.paddock-tracker.com before the merge).
- **Review:** a fresh-context Sonnet reviewer (about 150k said, 387,410 measured, 113 tool uses): SOUND WITH FIXES; folded: the Google nonce minted by the route into an httpOnly cookie (the blocking finding), tests for GoogleButton and SignUpForm, the Clerk publishable key out of the preview secrets; left with the reason: no KV cache on the one-function admin list, the provider’s mount effect as its own promise chain, a failed sign-out still reloads, the flags’ last-write-wins. After the review, two more commits: the Worker checks the Turnstile token with Cloudflare’s siteverify itself (Supabase Auth skips the captcha for secret-key requests, proven against prod) and the two public vars in the Worker configs. The switch: the two applies on prod, the secrets, testing deployed and probed, the operator’s word “straight to prod”, the import run again after the deploy (unchanged 18), prod probed (Home a HIT, the sign-in page, the captcha gate, the dev host’s lock).

## #1063 · 1.0.182 · records · opened Fri 25 Sep 01:35 (24 Sep 22:35Z); closed Fri 25 Sep 12:33 as shipped inside #1064’s squash (its two commits were the base of A3’s branch)
**Session 56: PA A2 DONE, the accounts imported; the session-57 handoff with A3 first.** Records only.
- **Readers see:** nothing.
- **Editors get:** nothing.
- **Files (7):**
  - `docs/plan/ledger.json` · A2 DONE: the import run from the session on the operator’s word (18 created on prod’s Supabase Auth, 13 without a password; the rerun unchanged 18; the directory answering BLOG_AUTHOR_ID; account_stats() 18, account_admins() 1); the dated line.
  - `docs/plan/components-programme.md` · re-rendered from the ledger (54 slots).
  - `docs/HANDOFF.md` · the LATEST block: PA A3 first with its decision scan; the State paragraph for A2’s run.
  - `SCHEDULE.md` · step 26; the day’s active time.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json` · the trio at 1.0.182.
- **Verified:** node docs/plan/render-ledger.mjs → 54 slots; npx vitest run lib/design/plan-ledger.test.ts → 1 file, 6 tests passed.
- **Review:** none; records only.

## #1062 · 1.0.181 · records · opened Fri 25 Sep 00:33 (24 Sep 21:33Z), merged by the operator’s hand
**Session 56: PA A2 on prod and its migration applied, the session-57 handoff with the operator’s import run first.** Records only.
- **Readers see:** nothing.
- **Editors get:** nothing.
- **Files (8):**
  - `docs/plan/ledger.json` · A2’s evidence: the merge of #1061 (21:20:46Z as f79e6330; prod 1.0.180 at 21:24:46Z) and the prod apply of 20260924200000 (rehearsed, applied 21:21:09Z, read back, rerun, account_stats() 0 accounts); the dated line on “merge, apply 20260924200000”; A2 STARTED until the operator’s run.
  - `docs/plan/components-programme.md` · re-rendered from the ledger (54 slots).
  - `docs/pull-requests.md` · #1061’s entry and this one.
  - `docs/HANDOFF.md` · the LATEST block: the operator’s run first (the export, the dry run, --write, the counts), then the directory check for BLOG_AUTHOR_ID, then PA A3; the State paragraph for A2.
  - `SCHEDULE.md` · step 25; the day’s active time.
  - `CHANGELOG.md`, `RELEASES.md`, `package.json` · the trio at 1.0.181.
- **Verified:** node docs/plan/render-ledger.mjs → 54 slots; npx vitest run lib/design/plan-ledger.test.ts → 1 file, 6 tests passed.
- **Review:** none; records only.

## #1061 · 1.0.180 · PA A2 · merged Fri 25 Sep 00:20 (24 Sep 21:20Z)
**The import of Clerk’s accounts into Supabase Auth, ids unchanged; the accounts migration.** The third PR of phase PA: the script the operator runs by hand with their Clerk export, and the migration that gives photos a bucket and the site three functions over auth.users.
- **Readers see:** nothing; nothing runs until the operator runs it.
- **Editors get:** nothing.
- **Files (10):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.180).
  - `RELEASES.md` · the release trio: the public note (1.0.180).
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: A2 STARTED with the build’s evidence and the dated line.
  - `package.json` · the release trio: the version bump (1.0.180).
  - `scripts/import-clerk-users.mts` · new: the import (the export parsed by column name, the plan by legacy id then address, the writer through the admin API, counts alone in the output).
  - `scripts/import-clerk-users.test.ts` · new: seven tests (the export, the mapping, the plan, the rerun, the matching, the writer, a redacted failure).
  - `supabase/config.toml` · the local auth and storage services on (the migration needs both).
  - `supabase/migrations/20260924200000_accounts.sql` · new: the avatars bucket and the three service-role functions over auth.users, search_path pinned; on prod 2026-09-24 21:21Z.
  - `vitest.config.ts` · includes scripts/**/*.test.ts.
- **Verified:** seven tests (written before the code; their first run came after it, since vitest did not include scripts/ until this PR). The migration on the local database: the bucket as declared, the functions answering the service role and refusing anon and authenticated, applied twice without error. Gates: tsc 0 · lint 0 errors · vitest 234 files, 2349 tests · wrangler deploy --dry-run Total Upload 41151.04 KiB (the Worker’s code untouched). On prod, on the word "apply 20260924200000": rehearsed inside begin…rollback through the Management API, applied 2026-09-24 21:21:09Z, read back (the bucket, the three functions with search_path pinned, execute for service_role alone), rerun without change, account_stats() answering 0 accounts.
- **Review:** SOUND WITH FIXES, nothing blocking (~150k tokens said, 228,844 measured, 41 tool uses). Folded: the primary address alone (the plan’s pre-mortem), Supabase ids redacted in failures with a test, the revokes in the repo’s form, the parser’s doubled quote tested, the wording of the dry run. Left with the reason: @clerk/backend stays transitive; declaring it re-resolved the lockfile and dropped the @swc/helpers pin of 4 September.

## #1060 · 1.0.179 · records · merged Thu 24 Sep 19:29 (19:29Z)
Records PA A1b's merge (#1059, squash-merged 19:19:09Z as 4ec78ab1): A1 DONE with its evidence, the operator's word to leave the two slow designer tests' limit, the session-57 handoff with A2 first, and the schedule's step 24.
- **Files (8):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.179).
  - `RELEASES.md` · the release trio: the public note (1.0.179).
  - `SCHEDULE.md` · records: step 24.
  - `docs/HANDOFF.md` · records: the LATEST block for session 57 (PA A2 first, its decision scan).
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: A1 DONE with A1b's evidence, the dated line with the two words.
  - `docs/pull-requests.md` · records: #1059's entry and this PR's.
  - `package.json` · the release trio: the version bump (1.0.179).
- **Review:** none (records)

## #1059 · 1.0.178 · PA A1b · merged Thu 24 Sep 22:19 (19:19Z)
**The account seam, browser: every browser file reads the signed-in person through lib/auth/client.** The second PR of slot A1 (phase PA): the seam’s browser half in three modules, the 18 browser files and the two layouts moved onto it, so that the switch to Supabase Auth (A3) touches the seam alone.
- **Readers see:** nothing; Clerk stays the provider, and the pages answer as before signed out and signed in.
- **Editors get:** nothing.
- **Files (34):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.178), with the Worker’s growth measured against a clean build of main.
  - `IDEAS.md` · records: the 1571 KiB the seam’s browser half added to the Worker, to be measured again at A3.
  - `RELEASES.md` · the release trio: the public note (1.0.178).
  - `app/(admin)/layout.tsx` · renders `AuthProvider look="console"` where Clerk’s provider was.
  - `app/(app)/layout.tsx` · renders `AuthProvider look="site"` where Clerk’s provider was.
  - `components/AccountIdentity.tsx` · the identity strip and R9’s Sign out row read the seam: `useAccount`, `AccountButton`, `SignInLink`, `SignOutButton`.
  - `components/AccountStaffLinks.tsx` · the staff rows read `account.role`.
  - `components/AppShell.tsx` · the header’s account menu reads `useAccount` (the name, the address, the avatar the provider shows, the role) and the seam’s `SignOutButton`.
  - `components/BottomBar.tsx` · the Account cell’s avatar from `useAccount().avatarUrl`.
  - `components/ContactModal.tsx` · the prefilled address from `account.email`.
  - `components/EnableNotifications.tsx` · reads `useAccount()` for the two flags where Clerk’s `useAuth` was.
  - `components/NavGating.test.tsx` · the mocks moved to `@/lib/auth/client` and `client-pieces`, the fixtures to account shapes.
  - `components/NotifPrefsSection.tsx` · reads `useAccount()` for the two flags where Clerk’s `useAuth` was.
  - `components/OnboardingWizard.tsx` · reads `useAccount()` for the two flags where Clerk’s `useAuth` was.
  - `components/SettingsClient.tsx` · reads `useAccount()` for the two flags where Clerk’s `useAuth` was.
  - `components/SupportPrompt.tsx` · the opt-out flag read and written through `useAccountFlags`.
  - `components/YourDevices.tsx` · reads `useAccount()` for the two flags where Clerk’s `useAuth` was.
  - `components/assistant/AssistantWidget.tsx` · reads `useAccount()` for the two flags where Clerk’s `useAuth` was.
  - `components/authors/WriteForUsForm.tsx` · the application form reads `account.role` and opens sign-in through `SignInLink`.
  - `components/blog/StudioLink.tsx` · the Studio pill reads `canAuthor(account)`.
  - `components/designer/Designer.test.tsx` · the mock moved to `@/lib/auth/client`.
  - `components/page/DeveloperToolbar.test.tsx` · the mock moved to `@/lib/auth/client`, the fixture to an account shape.
  - `components/page/DeveloperToolbar.tsx` · the admin flag from `account.role`.
  - `components/useVisitor.ts` · the browser’s visitor from `visitorFromAccount(account)`.
  - `components/whats-new/WhatsNewModal.tsx` · the dismissed announcement read and written through `useAccountFlags`.
  - `lib/auth/boundary.test.ts` · the allow-list down to four files: the middleware, the sign-in and sign-up pages, the webhook.
  - `lib/auth/client-pieces.tsx` · new: `SignInLink`, `SignOutButton`, `AccountButton` over Clerk’s pieces; the strip, the header and the form import it.
  - `lib/auth/client-provider.tsx` · new: `AuthProvider` over Clerk’s provider with the two layouts’ props and looks; the layouts alone import it.
  - `lib/auth/client.test.tsx` · new: the tests for the mapping (equal to the server’s), the hook’s four states, the flags and the provider’s two looks, written first.
  - `lib/auth/client.tsx` · the hooks (`useAccount`, `useAccountFlags`) and the browser mapping `accountFromBrowserUser` beside the `Account` type; imports Clerk’s `useUser` alone.
  - `lib/design/authz-check.test.ts` · the removed function’s test leaves with it.
  - `lib/design/authz-check.ts` · `visitorFromClerkUser` and `ClerkUserLike` leave; both hosts read `visitorFromAccount`.
  - `lib/useFollowedSeries.ts` · reads `useAccount()` for the two flags where Clerk’s `useAuth` was.
  - `package.json` · the release trio: the version bump (1.0.178).
- **Verified:** tests first, seen red (the seam’s own test), then green; the three client tests re-pointed with account fixtures. Gates: tsc 0 · lint 0 errors (2 known warnings) · vitest 233 files, 2340 of 2342 tests (the two longest designer tests time out at 5 s on the operator’s machine this evening, on main too; the limit untouched, the question asked) · cf:build exit 0 · wrangler deploy --dry-run Total Upload 41151.08 KiB / gzip 9087.62 KiB (+1571 KiB against a clean build of main, 63.0% of the ceiling: a one-module version cost 2012 KiB, the split into three took 441 KiB back, the rest is Turbopack’s cutting of the server’s shared chunks around a new module many client components import). Browser, local server: signed in, the Account page’s strip, the staff rows and Sign out, the header’s menu and Sign out through the seam (`.playwright-mcp/a1b-settings-signed-in.png`, `a1b-header-menu.png`); signed out, the page gate and Clerk’s modal through `SignInLink` (`a1b-sign-in-modal.png`).
- **Review:** SOUND WITH FIXES, no behaviour change found, nothing blocking (~250k tokens said, 200,689 measured, 34 tool uses). Folded: the count of moved files, a stray bold marker, the toolbar’s stale comment, a blank line. Left: two subscriptions to Clerk’s hook in the prompt and the announcement (negligible).
- **Corrections:** the edits began on `main` before a branch was made (nothing was pushed; moved onto the branch as found).

## #1058 · 1.0.177 · records · merged Thu 24 Sep 14:17 (14:17Z)
Records R9's merge (#1057, squash-merged 14:01:37Z as 64a5c6f5): R9 DONE with its evidence, the session-57 handoff with PA A1b first, and the schedule's step 23.
- **Files (8):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.177).
  - `RELEASES.md` · the release trio: the public note (1.0.177).
  - `SCHEDULE.md` · records: step 23.
  - `docs/HANDOFF.md` · records: the LATEST block for session 57 (PA A1b first, its decision scan and the lesson R9 leaves).
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: R9 DONE with its evidence and the dated merge line.
  - `docs/pull-requests.md` · records: #1057's entry and this PR's.
  - `package.json` · the release trio: the version bump (1.0.177).
- **Review:** none (records)

## #1057 · 1.0.176 · R9 · merged Thu 24 Sep 17:01 (14:01Z)
**The Account page’s Sign out row is drawn in the browser; the page answered 500 when signed in.** Found by PA A1a’s signed-in browser run: the page, a Server Component, handed a `<button>` child to Clerk’s `<SignOutButton>`, a Client Component, whose single-child check refused what arrived across the boundary.
- **Readers see:** the Account page opens again when signed in, with its Sign out row at the end of the list.
- **Editors get:** nothing.
- **Files (9):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.176).
  - `RELEASES.md` · the release trio: the public note (1.0.176).
  - `app/(app)/settings/page.tsx` · renders `<SignOutRow />` inside `{userId && …}`; its Clerk import leaves.
  - `components/AccountIdentity.tsx` · `SignOutRow`: the row’s markup and heatmap id, created in the browser beside the identity strip.
  - `components/NavGating.test.tsx` · the test for the row (its mock renders SignOutButton as its child), written first.
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: slot R9 opened and started, the dated line with the operator’s word.
  - `lib/auth/boundary.test.ts` · the allow-list loses the Account page (24 files).
  - `package.json` · the release trio: the version bump (1.0.176).
- **Verified:** tests first, seen red, then green. Gates: tsc 0 · eslint 0 on the changed files · vitest 232 files, 2339 tests · cf:build exit 0 · wrangler deploy --dry-run Total Upload 39579.74 KiB / gzip 8667.44 KiB. Browser, signed in through the helper: /settings 200 with the row (`.playwright-mcp/r9-settings-signed-in.png`); before the fix, 500 on main.
- **Review:** SOUND, nothing to fix (~80k tokens said, 129,313 measured, 37 tool uses): the mechanism traced to React’s and Clerk’s sources; the fix matches the header’s pattern; the markup byte-identical; the allow-list’s one removal load-bearing. Two nits left: the test file’s Clerk mock lacks SignInButton and UserButton (the row uses neither); the test guards the markup, the browser run the boundary.

## #1056 · 1.0.175 · records · merged Thu 24 Sep 13:34 (13:34Z)
Records PA A1a's merge (#1055, squash-merged 13:26:16Z as 21a5c518): A1 STARTED with its evidence, the signed-in run's finding (/settings 500 signed in, proposed as R9), the session-57 handoff and the schedule's step 22.
- **Files (9):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.175).
  - `RELEASES.md` · the release trio: the public note (1.0.175).
  - `SCHEDULE.md` · records: step 22.
  - `docs/HANDOFF.md` · records: the LATEST block for session 57 (R9 on the word, then A1b).
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: A1 STARTED with A1a's evidence and the dated merge line.
  - `docs/pull-requests.md` · records: #1055's entry and this PR's.
  - `package.json` · the release trio: the version bump (1.0.175).
- **Review:** none (records)

## #1055 · 1.0.174 · PA A1a · merged Thu 24 Sep 16:26 (13:26Z)
**The account seam, server: every server file reads the signed-in person through lib/auth.** The first PR of phase PA (the accounts’ move from Clerk to Supabase Auth): a seam of our own in front of Clerk, so that the switch (A3) later touches the seam alone and no caller.
- **Readers see:** nothing; Clerk stays the provider, and the pages answer as before signed out and signed in.
- **Editors get:** nothing.
- **Files (134):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.174).
  - `IDEAS.md` · records: the 331.9 KiB the new shared import added to the Worker, noted not fought.
  - `RELEASES.md` · the release trio: the public note (1.0.174).
  - `app/(admin)/admin/designer/page.tsx` · the greeting takes the first word of the account’s name (Clerk’s first name before).
  - `app/(app)/api/home/bets/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/(app)/api/home/social/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/(app)/blog/[slug]/page.tsx` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/(app)/f1/compare/page.tsx` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/(app)/feedback/page.tsx` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/(app)/preview/[rev]/page.test.tsx` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/(app)/settings/assistant/page.tsx` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/(app)/settings/author/page.tsx` · the suggested author name from the account’s one name.
  - `app/(app)/settings/page.tsx` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/(app)/social/friends/add/[id]/page.tsx` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/(app)/social/friends/page.tsx` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/(app)/social/leagues/[id]/page.tsx` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/(app)/social/leagues/join/[token]/page.tsx` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/(app)/social/leagues/page.tsx` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/(app)/social/page.tsx` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/(app)/social/threads/page.tsx` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/(app)/social/users/[id]/page.tsx` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/(app)/threads/[id]/page.tsx` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/appearance/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/appearance/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/application/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/application/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/assets/[id]/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/assets/[id]/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/assets/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/assets/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/authz/[key]/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/authz/[key]/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/authz/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/authz/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/build-options/[key]/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/build-options/[key]/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/build-options/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/data/[key]/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/data/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/data/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/data/runs/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/data/sources/[key]/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/data/sources/[key]/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/data/sources/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/data/sources/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/debug/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/debug/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/definitions/[key]/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/definitions/[key]/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/definitions/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/definitions/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/lists/[key]/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/lists/[key]/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/lists/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/lists/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/pages/[id]/revisions/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/pages/[id]/revisions/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/pages/[id]/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/pages/[id]/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/pages/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/pages/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/search-hints/[id]/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/search-hints/[id]/route.ts` · reads the seam; its local gate typed on the account’s role.
  - `app/api/admin/design/search-hints/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/search-hints/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/settings/[key]/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/settings/[key]/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/settings/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/shortcuts/[key]/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/shortcuts/[key]/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/shortcuts/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/shortcuts/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/text/[key]/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/text/[key]/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/text/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/themes/[key]/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/themes/[key]/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/themes/default/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/themes/default/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/themes/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/themes/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/views/[key]/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/views/[key]/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/admin/design/views/route.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `app/api/admin/design/views/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/assistant/feedback/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/assistant/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/author-request/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/author/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/bet/league/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/bet/market/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/bet/place/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/blog/[id]/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/blog/format/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/blog/headings/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/blog/preview/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/blog/reactions/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/blog/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/contact/route.ts` · reads the session’s id through `accountId()` where `const a = await auth()` was.
  - `app/api/feedback/[id]/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/feedback/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/friends/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/push/devices/route.ts` · reads the session’s id through `accountId()` where `const a = await auth()` was.
  - `app/api/push/inspect/route.ts` · reads the session’s id through `accountId()` where `const a = await auth()` was.
  - `app/api/push/subscribe/route.ts` · reads the session’s id through `accountId()` where `const a = await auth()` was.
  - `app/api/push/test/route.ts` · reads the session’s id through `accountId()` where `const a = await auth()` was.
  - `app/api/push/unsubscribe/route.ts` · reads the session’s id through `accountId()` where `const a = await auth()` was.
  - `app/api/threads/[id]/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/threads/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/user/mute-series/route.ts` · reads the session’s id through `accountId()` where `const a = await auth()` was.
  - `app/api/user/notif-prefs/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/user/onboarded/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `app/api/user/prefs/route.ts` · reads the seam: `currentAccount()` and `accountId()` where Clerk’s calls were.
  - `components/blog/StudioLink.tsx` · maps Clerk’s browser user to the helper’s shape itself until A1b.
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: the operator's order (A1a now, D1 after all phases), a dated line.
  - `lib/admin-guard.ts` · `requireAdmin` and `requireAuthor` read the account; `requireAuthor` returns it.
  - `lib/auth/boundary.test.ts` · the test that no file outside lib/auth and a 25-file allow-list imports @clerk/, and that every allow-listed file still does.
  - `lib/auth/client.tsx` · new: the `Account` type (id, email, name, username, imageUrl, role, donor); A1b adds the provider and the hooks.
  - `lib/auth/directory.ts` · new, server-only: `accountById`, `latestAccounts`, `accountCount`, `adminAccountIds` over Clerk’s Backend API, the id rule at its top.
  - `lib/auth/server.test.ts` · the tests for the mapping and the two reads, written first.
  - `lib/auth/server.ts` · new, server-only: `currentAccount()` and `accountId()` over Clerk, with the one mapping `accountFromClerkUser`.
  - `lib/author-identity.ts` · the byline from `accountById`; the photo gate now the seam’s.
  - `lib/betting/friends.ts` · `clerkDisplayName` became `accountDisplayName`: the name, the username, the address’s local part.
  - `lib/blog-notify.ts` · the admins from `adminAccountIds`, the author’s address from `accountById`; the fail-soft rules kept.
  - `lib/design/authz-check.test.ts` · the tests for `visitorFromAccount`.
  - `lib/design/authz-check.ts` · `visitorFromAccount` beside `visitorFromClerkUser` (the browser’s, until A1b); the ladder read from the role.
  - `lib/design/authz-evaluate.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `lib/design/authz-evaluate.ts` · `currentVisitor` reads the account through the seam.
  - `lib/design/data.test.ts` · the mock moved from clerkClient to the directory.
  - `lib/design/data.ts` · the accounts card from `accountCount` and `latestAccounts`.
  - `lib/design/page-frame.test.ts` · the mock moved to `@/lib/auth/server`, the fixtures to account shapes; no assertion changed.
  - `lib/threads.ts` · the four role helpers (isAdmin, isStaff, canAuthor, hasDonated) take an account’s role and donor.
  - `package.json` · the release trio: the version bump (1.0.174).
- **Verified:** tests first, seen red (the mapping; the boundary with 84 offenders before the move), then green. Gates: tsc 0 · lint 0 errors (2 known warnings) · vitest 232 files, 2338 tests · cf:build exit 0 · wrangler deploy --dry-run Total Upload 39581.68 KiB / gzip 8667.89 KiB (+331.9 KiB over 1.0.172, the chunk groups re-cut; IDEAS). Signed out on the local server: the pages and the gated routes answer as before. Signed in through the helper, on the word "helper go": the header’s account menu, /studio and /admin/designer as before (`.playwright-mcp/a1a-header-menu.png`, `a1a-designer.png`).
- **Review:** SOUND WITH FIXES, nothing blocking (~250k tokens said, 222,762 measured, 65 tool uses). Its one should-fix, stated in the record: the server’s visitor carries the account’s one address where Clerk’s user carried every address (fail-closed; prod holds four schemes, none of type email_domain). Its nit, the greeting’s first word, disclosed.
- **Finding, outside the PR:** /settings answers 500 when signed in, on main as on the branch: the Server Component hands a `<button>` child to Clerk’s `<SignOutButton>` and Clerk’s single-child check refuses what arrives across the boundary; signed out 200. Proposed as R9.

## #1053 · 1.0.172 · P2.4 PR C · merged Thu 24 Sep 15:07 (12:07Z)
**Master-detail: a region's rows filter another region through the address.** The third of P2.4's three PRs: a Data region's rows can filter
another Data region of the page, each row carrying a Show link that writes its value into the paired region's filter in the address, so the
page stays a cached variant and the choice can be shared.
- **Readers see:** nothing until a designer sets a Master Detail region and key; where set, each row of the master carries a Show link that
  narrows the paired region, the choice riding in the page's address so it can be shared.
- **Editors get:** a Master Detail group (Detail region, Detail key) on Data regions, drawn while the View is Table, Cards or List; the
  Property Editor lists the page's other Data regions to pick as the detail, None first.
- **Files (15):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.172).
  - `IDEAS.md` · records: the branch-rename finding (the push guard refuses "master" as a branch-name word).
  - `RELEASES.md` · the release trio: the public note (1.0.172).
  - `components/data/DataRegionViews.tsx` · `MasterSelect` and `DetailShowing`: the Show link on each Table, Cards and List row, and the "Showing <value> · Show all" line above a detail's rows.
  - `components/designer/PageDesigner.test.tsx` · the tests for the designer's Detail region and Detail key selects and the tile's words.
  - `components/designer/PageDesignerProperties.tsx` · the Detail region select (the page's other Data regions, None first) and the Detail key select.
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: P2.4 PR C's evidence and the dated merge line.
  - `lib/design/component-render.test.tsx` · the tests for the master/detail pairing, the address filter and line, and the audit's template-pairing fix.
  - `lib/design/component-render.tsx` · `renderComponents` pairs each master with its detail, threading the address's filter while keeping the detail's own sort, columns and view.
  - `lib/design/components.test.ts` · the tests for the Master Detail group and its two attributes.
  - `lib/design/components.ts` · the group Master Detail (seq 50), `detailRegion` (the new `optionsFrom: 'regions'`) and `detailKey`.
  - `lib/design/page-document.test.ts` · the tests for the parser's refusals and the master's own column rule.
  - `lib/design/page-document.ts` · the document-wide check: a Detail region must be another Data region drawn as Table, Cards or List, its key a column both shapes carry.
  - `package.json` · the release trio: the version bump (1.0.172).
- **Verified:** tests first, 5 failed across 4 files, then passed. Gates after the fixes: tsc 0 · lint 0 errors (2 known warnings) · vitest 230
  files, 2333 tests · cf:build exit 0 · wrangler deploy --dry-run Total Upload 39249.78 KiB / gzip 8580.90 KiB. Browser, local server over the
  local database: two results regions added to the Monza fixture with psql (restored after); the season list draws 14 Show links, "Show 3"
  narrows the race table to round 3 under "Showing 3 · Show all", and Show all or the variant address loaded directly draw the same.
- **Review:** SOUND WITH FIXES, nothing blocking (~200k tokens said, 244,062 measured, 27 tool uses). Folded: a Show value over the
  vocabulary's 80-character cap gets no link instead of a silently dropped filter; a detail must be drawn as Table, Cards or List; two masters
  on one detail each keep their own Showing line; the chosen row's `aria-current` matches the detail's own column test. Its nit that a bad
  master key would report twice proved false. The day's audit afterward found one more gap (a master drawn as a template still keyed its
  detail), folded in a third commit.
- **Corrections:** the plan's browser run named a "Weekends (Season)" master, but the Weekends source reads coming weekends only; the season
  list is the results List's per-race folds instead, which meets the slot's acceptance.

## #1052 · 1.0.171 · records · merged Thu 24 Sep 13:39 (10:39Z)
Records P2.4 PR B's merge (#1051, squash-merged 10:32:22Z as 48b1f5cf): the ledger's evidence and dated line, the handoff's LATEST block and session-57 prompt putting PR C first, and the schedule's step 20.
- **Files (7):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.171).
  - `RELEASES.md` · the release trio: the public note (1.0.171).
  - `SCHEDULE.md` · records: step 20.
  - `docs/HANDOFF.md` · records: the LATEST block and the session-57 prompt, PR C first.
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: P2.4 PR B's evidence and the dated merge line.
  - `package.json` · the release trio: the version bump (1.0.171).
- **Review:** none (records)

## #1051 · 1.0.170 · P2.4 PR B · merged Thu 24 Sep 13:32 (10:32Z)
**Links from the readers: a driver's or a team's name opens its page.** The second of P2.4's three PRs: a driver's or a team's name in a Data
region now links to its page on the site, computed by the site's own resolver (an exact name first, else its drift rule), never a typed
pattern; a row without a page draws exactly as before.
- **Readers see:** a driver's or a team's name in a Table, Cards or List Data region now opens that driver's or team's page on Paddock; a
  downloaded CSV carries the page's address beside the name.
- **Editors get:** every standings and results row carries its driver's, team's or constructor's page (null for a co-driver, a manufacturer or
  a car's crew); the Cards' zones offer "Driver → its page" at once on the shapes that carry one.
- **Files (25):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.170).
  - `IDEAS.md` · records: a module of its own for the people index (proposed, not built), and one fix for the card-slot pickers' link-zone label.
  - `RELEASES.md` · the release trio: the public note (1.0.170).
  - `app/(app)/f1/compare/page.tsx` · imports `namesMatch` from its new home, `lib/slug.ts`, instead of `lib/profile-stats.ts`.
  - `app/(app)/teams/[slug]/page.tsx` · the same import update as the compare page.
  - `app/api/data/csv/route.test.ts` · the tests for the CSV's text and address columns.
  - `app/api/data/csv/route.ts` · a link column now writes its text and, beside it, a "<Label> address" column (before it wrote the address alone).
  - `components/data/DataRegionViews.tsx` · a results `driver` link keeps the cell's look as text (the plan's "a link keeps the name's class" held for `name` only).
  - `components/designer/DataSourcesEditor.test.tsx` · the test for the standings source's column count (thirteen, with `profile`).
  - `components/designer/PageDesigner.test.tsx` · the tests for a standings card following the driver's page and the zone select offering it.
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: P2.4 PR B's evidence and the dated merge line.
  - `lib/design/component-render.test.tsx` · the tests for the Table's name link and the results driver's cell.
  - `lib/design/page-document.test.ts` · the tests for the parser binding a link column.
  - `lib/design/presets.test.ts` · the tests for `driver-rows`/`team-rows`/`race-rows`/`podium-rows` naming `name` or `driver` a link, crews staying text.
  - `lib/design/presets.ts` · `name` (driver-rows, team-rows) and `driver` (race-rows, podium-rows) become links over `profile`; car and cup crews stay text.
  - `lib/design/source-read.test.ts` · the tests for `withProfiles` over F1's drivers and constructor, and null for WRC's co-driver and IMSA's crews.
  - `lib/design/source-read.ts` · `withProfiles` adds `profile` to every standings and results row, null where the rosters are never asked or cannot load.
  - `lib/design/sources.test.ts` · the tests for the standings and results sources' new `profile` column.
  - `lib/design/sources.ts` · the standings and results sources declare `profile` ("Page", link) and read `content:series`.
  - `lib/people.test.ts` · the tests for the index, over fixtures and the real rosters.
  - `lib/people.ts` · `buildPeopleIndex` and `peopleIndex()`: a driver's or team's page by the site's drift rule, built once per process.
  - `lib/profile-stats.ts` · `namesMatch` moves out to `lib/slug.ts` (importing it here pulled this module into every server chunk carrying `lib/people.ts`).
  - `lib/slug.ts` · `namesMatch` moved here verbatim from `lib/profile-stats.ts`.
  - `package.json` · the release trio: the version bump (1.0.170).
- **Verified:** tests first, 13 failed across 6 files, then passed (three older tests now assert the new behaviour, each keeping its refusal
  case). Gates: tsc 0 · lint 0 errors (2 known warnings) · vitest 230 files, 2328 tests · cf:build exit 0 · wrangler deploy --dry-run Total
  Upload 39226.67 KiB / gzip 8576.12 KiB (66.8 KiB over 1.0.168, the index riding in each of fifteen server chunks). Browser, local server over
  the local database: `/history/monza`'s Drivers table draws its ten names as links, Andrea Kimi Antonelli's opens `/drivers/kimi-antonelli`;
  switched to Cards with Full Card on "Driver → its page", George Russell's card opens his page; the CSV reads `Pos,Driver,Driver address,...`
  with the address beside Antonelli's name.
- **Review:** PASS WITH NOTES, nothing blocking and nothing to fix (~200k tokens said, 247,625 measured, 67 tool uses). It recounted the 19
  shared team slugs against the real content and traced every standings/results path through `withProfiles`, finding no address built from
  upstream text. Its one nit is left, with the reason: the Property Editor names a link zone by the shape's own label, as the card-slot
  pickers already do; one fix for both is proposed in IDEAS.
- **Corrections:** the plan said a link keeps the name's class; that held for `name` only, not the results `driver` cell, fixed in
  `DataRegionViews.tsx`.

## #1050 · 1.0.169 · records · merged Thu 24 Sep 12:32 (09:32Z)
Records P2.4 PR A's merge (#1049, squash-merged 09:23:44Z as 2daa14fc): the ledger's evidence and dated line, the handoff's LATEST block and session-57 prompt putting PR B first, and the schedule's step 19.
- **Files (7):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.169).
  - `RELEASES.md` · the release trio: the public note (1.0.169).
  - `SCHEDULE.md` · records: step 19.
  - `docs/HANDOFF.md` · records: the LATEST block and the session-57 prompt, PR B first.
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: P2.4 PR A's evidence and the dated merge line.
  - `package.json` · the release trio: the version bump (1.0.169).
- **Review:** none (records)

## #1049 · 1.0.168 · P2.4 PR A · merged Thu 24 Sep 12:23 (09:23Z)
**Highlight rules: three row conditions with a style each, the followed-series tint.** The first of P2.4's three PRs (APEX: an Interactive
Report's Highlight): a Data region gains a Highlight group of three condition-and-style rules plus a Followed series toggle that tints the
reader's own followed rows after the page loads.
- **Readers see:** nothing from this PR alone; every rule slot ships empty and the Followed series toggle off.
- **Editors get:** the Highlight group (`highlight1`-`highlight3`, a condition each in the address's vocabulary; a style each,
  Brand/Emphasis/Muted; Followed series) on Data regions, drawn while the View is Table, Cards or List; the Property Editor flags a rule that
  will not read as it is typed.
- **Files (24):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.168).
  - `IDEAS.md` · records: proposes a backup job and marks an old "not in the plan" note as history (phase PA's plan, folded into this branch).
  - `RELEASES.md` · the release trio: the public note (1.0.168).
  - `SCHEDULE.md` · records: steps 17 and 18 (this slot and phase PA's planning, both folded into this branch).
  - `app/globals.css` · the `data-followed` tint (the brand paint at low alpha; adds, never removes).
  - `components/data/DataRegionViews.tsx` · styles the first rule a row meets on the Table's row, the Cards' card and both List paths, joining classes without a trailing space; today's markup byte for byte with no rule.
  - `components/data/FollowedRows.test.tsx` · the tests for marking the reader's followed rows, and nothing for "follow everything".
  - `components/data/FollowedRows.tsx` · new, client: after the page loads, reads the reader's followed series and marks the matching rows `data-followed`.
  - `components/designer/PageDesigner.test.tsx` · the tests for the Property Editor's live rule note and the tile.
  - `components/designer/PageDesignerProperties.tsx` · a rule that will not read gets a live note as it is typed.
  - `docs/HANDOFF.md` · records: the handoff's agenda names phase PA's order (folded into this branch).
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger, plus phase PA's four new slots.
  - `docs/plan/ledger.json` · records: P2.4 PR A's evidence and dated line, plus the operator's approved plan for phase PA (Clerk to Supabase Auth, slots A1 to A4).
  - `lib/design/component-render.test.tsx` · the tests for the round-grouped results' own highlight case and the resolved rules on the view props.
  - `lib/design/component-render.tsx` · resolves the region's rules once per render onto `highlight` on the view props.
  - `lib/design/components.test.ts` · the tests for the Highlight group and its seven attributes.
  - `lib/design/components.ts` · the group Highlight (seq 40): three rule/style pairs and Followed series.
  - `lib/design/page-document.test.ts` · the tests for a rule bound to the preset's shape.
  - `lib/design/page-document.ts` · binds a rule to the preset's shape as it binds a filter, refusing a column the shape lacks.
  - `lib/design/presets.test.ts` · the tests for `rowPasses`, the typed row test the filters already used.
  - `lib/design/presets.ts` · exports `rowPasses`.
  - `lib/design/view-state.test.ts` · the tests for `parseRule`.
  - `lib/design/view-state.ts` · exports `parseRule` (the vocabulary's one-condition reader, private until now).
  - `package.json` · the release trio: the version bump (1.0.168).
- **Verified:** tests first, seen red: 7 across 7 files, then green. Gates after the reviewer's fixes: tsc 0 · lint 0 errors (2 known
  warnings) · vitest 230 files, 2323 tests · cf:build exit 0 · wrangler deploy --dry-run Total Upload 39159.86 KiB / gzip 8557.34 KiB. Browser,
  local server over the local database (rules set on the Monza fixture with psql): `/history/monza` draws the leader row in the brand tint
  and rows 2-3 raised; with Formula 1 followed in the browser and the page reloaded, the three rows are marked `data-followed` and tinted
  (`.playwright-mcp/p24a-monza-highlight.png`).
- **Review:** SOUND WITH FIXES, nothing blocking (~120k tokens said, 227,972 measured, 55 tool uses). Folded: the results' round groups gained
  their own highlight test, proven non-vacuous by removing the highlight on purpose; the browser line now says how Formula 1 came to be
  followed (a leftover local Clerk session; nothing written to any KV); the Property Editor's rule note moved below the imports and names the
  preset's columns; the Followed series help says rows without a series stay as they are. Left, with the reason: a rule's 120-character cap
  sits well under the vocabulary's longest possible condition.

## #1048 · 1.0.167 · records · merged Thu 24 Sep 09:29 (06:29Z)
Records P2.3 DONE (the saved_view migration applied on prod) and P2.4's decision scan answered.
- **Files (7):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.167).
  - `RELEASES.md` · the release trio: the public note (1.0.167).
  - `SCHEDULE.md` · records: step 16.
  - `docs/HANDOFF.md` · records: the session-57 prompt, P2.4's plan in plan mode with a Sonnet critic as the first task.
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: **P2.3 DONE** (the `saved_view` migration applied on prod 2026-09-24T06:25:34Z on the word
    "apply 20260923220000", rehearsed first inside begin...rollback), and P2.4's decision scan answered (master-detail through the address;
    leader and podium highlight rules on the server, followed series as a client repaint; driver and team links from the readers).
  - `package.json` · the release trio: the version bump (1.0.167).
- **Review:** none (records)

## #1047 · 1.0.166 · records · merged Thu 24 Sep 01:25 (22:25Z)
Records P2.3 PR B's merge (#1046, squash-merged 22:17:00Z as f2f2fe79): the ledger's evidence, the slot staying STARTED until the migration
is applied on prod, and the session-57 handoff prompt.
- **Files (9):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.166).
  - `IDEAS.md` · records: three Inbox lines from PR B's run.
  - `RELEASES.md` · the release trio: the public note (1.0.166).
  - `SCHEDULE.md` · records: step 15.
  - `docs/HANDOFF.md` · records: the session-57 prompt (the prod migration apply first, then P2.4's decision scan and plan).
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: P2.3 PR B's evidence and the dated merge line; the slot stays STARTED until the migration applies on prod.
  - `package.json` · the release trio: the version bump (1.0.166).
- **Review:** none (records)

## #1046 · 1.0.165 · P2.3 PR B · merged Thu 24 Sep 01:17 (22:17Z)
**Saved views, the Views menu and Download CSV.** The second half of P2.3 (APEX: the Interactive Report's saved reports and Download): a
saved view is a named Alternative of one Data region's state (sort, columns, filter); readers pick one from a Views menu and share it by
link, and Download CSV gives the rows as shown.
- **Readers see:** nothing from this PR alone; the two toggles (Saved views, Download CSV) are off by default, and no view exists until a
  designer saves one.
- **Editors get:** a Views menu and a Download CSV link under Actions Menu, off by default; a new Shared Components › Saved Views editor
  (create, edit and delete named views, each with its own History and Utilization by page and region).
- **Files (30):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.165).
  - `RELEASES.md` · the release trio: the public note (1.0.165).
  - `app/api/admin/design/views/[key]/route.test.ts` · the tests for the one-view route (GET/PUT/DELETE, the shortcuts' refusal pattern).
  - `app/api/admin/design/views/[key]/route.ts` · new: PUT and DELETE for one saved view, bound to the page's live region.
  - `app/api/admin/design/views/route.test.ts` · the tests for the views-and-targets list route.
  - `app/api/admin/design/views/route.ts` · new: GET (the views and their targets) and POST (create), the shortcuts' pattern.
  - `app/api/data/csv/route.test.ts` · the tests for the CSV route's 404s, text and headers, a saved view applied, the row cap, the scheme refusal.
  - `app/api/data/csv/route.ts` · new, public GET: the rows as shown, from the source, RFC 4180 with a byte-order mark and CRLF, at most 5000
    rows, `no-store`.
  - `components/data/DataRegionControls.tsx` · the Views menu and the Download CSV link added to the Actions menu control built in PR A.
  - `components/data/DataRegionViews.tsx` · wires the Views menu and Download CSV control into the region views.
  - `components/designer/Designer.tsx` · fetches the saved views and their targets when the designer opens, and wires the new Saved Views
    editor into Shared Components.
  - `components/designer/PageDesigner.test.tsx` · the test for the Actions Menu group's new Saved Views row.
  - `components/designer/PageDesignerProperties.tsx` · a Data region's Actions Menu group gains a "Saved views" row pointing to Shared Components.
  - `components/designer/ViewsEditor.test.tsx` · the tests for the Saved Views editor.
  - `components/designer/ViewsEditor.tsx` · new: the Saved Views table (key, name, page, region, the definition validated live), History and
    Utilization per row.
  - `components/designer/catalogue.test.ts` · the test for seventeen shared-component editors.
  - `components/designer/catalogue.ts` · the catalogue entry `views`.
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: P2.3 PR B's evidence and the dated merge line.
  - `lib/design/component-render.test.tsx` · the tests for `?view=` resolution and override, the Views menu, the Download link, nothing read while off.
  - `lib/design/component-render.tsx` · resolves `?view=<key>` under the address's own parameters, draws the Views menu and Download link.
  - `lib/design/components.test.ts` · the tests for the two new Actions Menu attributes.
  - `lib/design/components.ts` · *Saved views* and *Download CSV* added under Actions Menu, off by default.
  - `lib/design/definitions.ts` · `PageLatest`, `latestRevisions` and `readUsageRows` exported (were private) so `views.ts` can reuse the
    Utilization scan.
  - `lib/design/view-state.test.ts` · the tests for the key and name rules, the stored definition, the override.
  - `lib/design/view-state.ts` · the key/name rules, `parseViewDefinition`, `definitionOf`, `applySavedView`.
  - `lib/design/views.test.ts` · the tests for the rows, the memo, the targets scan, the shape.
  - `lib/design/views.ts` · new: the loaders, the targets scan (pages with Data regions), the live region's shape a definition binds to.
  - `package.json` · the release trio: the version bump (1.0.165).
  - `supabase/migrations/20260923220000_saved_views.sql` · new: the `saved_view` table, in the shape of the other design tables, applied
    locally; prod waits for an explicit "apply".
- **Verified:** tests first across nine files, then green. Gates: tsc 0 · lint 0 errors (2 known warnings) · vitest 229 files, 2315 tests
  (2316 after the reviewer's fixes) · wrangler deploy --dry-run Total Upload 39160.25 KiB / gzip 8561.04 KiB (PR A: 39442.76 KiB). Browser,
  local server over the local database: the view "top-five" seeded and Monza Drivers' two toggles turned on with psql; the Monza page with
  `?view=top-five` draws the Views menu with "Top five" marked, the table sorted by points with the view's two columns, and the Download CSV
  link; the CSV route answers `text/csv`, `no-store`, with a byte-order mark and the sorted rows (`.playwright-mcp/p23b-monza-view-top-five.png`).
- **Review:** SOUND WITH FIXES, no blockers (~120k tokens said, 262,957 measured). Three should-fix items taken in a second commit: the CSV
  route now applies the page's conditions and Build Options as the served page does; a region with only Saved views or only Download CSV on
  counts as a region with controls; the migration wrapped in begin/commit as the other design-table migrations are. Two nits taken: the row
  route reads the region's shape once and DELETE refuses an unknown key; the Actions menu help no longer says the download comes later. Two
  declined, with the reason: no spreadsheet-formula prefixing on CSV cells (the site's own data, never a reader's); `seq` has no editor
  control yet (a default for a later slot).

## #1045 · 1.0.164 · records · merged Thu 24 Sep 00:11 (21:11Z)
Records P2.3 PR A's merge (#1044, squash-merged 20:59:37Z as a42c6dd1): the ledger's evidence, two honestly-recorded gaps (Home's parity void
by the operator's own publishes; the cached-variant check unverified on prod), and the session-57 handoff prompt.
- **Files (9):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.164).
  - `IDEAS.md` · records: three Inbox lines (prod's Calendar renders per request; the preview draws no controls; the reviewer's two nits).
  - `RELEASES.md` · the release trio: the public note (1.0.164).
  - `SCHEDULE.md` · records: step 14.
  - `docs/HANDOFF.md` · records: the session-57 prompt (PR B on the approved plan; two landmines: the catch-all's percent-encoded segment, a
    build beside the dev server corrupting `.next/dev/types`).
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: P2.3's evidence so far and the merge's dated line; the slot stays STARTED until PR B.
  - `package.json` · the release trio: the version bump (1.0.164).
- **Review:** none (records)

## #1044 · 1.0.163 · P2.3 PR A · merged Wed 23 Sep 23:59 (20:59Z)
**The URL vocabulary, the cached variant and the table's controls.** The first half of P2.3 (APEX: the Interactive Report): a
sort/columns/filter/view vocabulary in the query string, served from a cached variant address so the plain page stays shareable and
cacheable, plus sortable column headings and an Actions menu on Data regions.
- **Readers see:** nothing from this PR alone; every control is off until a designer turns it on.
- **Editors get:** an Actions Menu group (Sortable headings, Actions menu) on Data regions, drawn while the View is Table or Cards.
- **Files (20):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.163).
  - `RELEASES.md` · the release trio: the public note (1.0.163).
  - `app/(app)/[...catchall]/page.test.tsx` · the tests for the variant decode, the canonical and noindex, a junk segment.
  - `app/(app)/[...catchall]/page.tsx` · `addressOf` splits and decodes the `__view` segment, serving the plain address's page with the
    state; a variant is `noindex, follow` with the plain path as its canonical.
  - `components/data/DataRegionControls.tsx` · new: sortable headings as links with `aria-sort`; the Actions menu as a `<details>` (Select
    Columns, Sort by, Reset), no client JavaScript.
  - `components/data/DataRegionViews.tsx` · draws the sortable headings and the Actions menu control on the Table and Cards views.
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: P2.3 PR A's evidence and the dated line; the slot STARTED (PR B follows).
  - `lib/design/component-render.test.tsx` · the tests for `href`/`view`/`controlsKey`, byte parity with the toggles off, the sorted table,
    Select Columns, two regions under `r.<id>.`.
  - `lib/design/component-render.tsx` · `RenderPage` gains `href`, `view` and a per-region `controlsKey` (null where no state can arrive, for
    instance a framed code route).
  - `lib/design/components.test.ts` · the tests for the Actions Menu group and its two attributes.
  - `lib/design/components.ts` · the group Actions Menu (Sortable headings, Actions menu), booleans off by default.
  - `lib/design/page-document.test.ts` · the test for the reserved `/__view` prefix.
  - `lib/design/page-document.ts` · `/__view` joins `RESERVED_PREFIXES`.
  - `lib/design/presets.test.ts` · the tests for the typed filters, the sort with ties, the count, the results-shape flat sort.
  - `lib/design/presets.ts` · `presetRows(rows, preset, count, state?)` applies the filters and the sort (nulls last, ties in the preset's
    order) before the count.
  - `lib/design/view-state.test.ts` · the tests for the vocabulary's parse, bind, canonical encode, hrefs, the rewrite rule, the segment's
    round trip.
  - `lib/design/view-state.ts` · new: the vocabulary (`sort`, `cols`, `filter`, `view`), `parseViewState`, `bindViewState`,
    `encodeViewState`, `viewStateHref`/`sortHref`, and the middleware's `rewriteTarget`.
  - `middleware.ts` · after the dev-host block, a page carrying a state is rewritten to its cached variant `/__view/<segment>/<path>`; the
    address bar keeps the plain form.
  - `package.json` · the release trio: the version bump (1.0.163).
- **Verified:** tests first, seen red: 8 across 6 files plus the missing module, then green; byte parity with the toggles off asserted
  against today's markup. Gates: tsc 0 · lint 0 errors (2 known warnings) · vitest 224 files, 2292 tests · the ledger test 6/6 · cf:build exit
  0, 1189 pages · wrangler deploy --dry-run Total Upload 39442.76 KiB / gzip 8656.59 KiB (R7: 39411.02 KiB). Browser, local designer and
  served page (`PADDOCK_ENV=production`): the Actions Menu group turned on for a Monza Drivers table; `/history/monza` draws every heading
  as a link, Pts → `?sort=points` sorts the table with `aria-sort`; the Actions menu's Select Columns applies `?sort=-points&cols=...` with
  six columns (`.playwright-mcp/p23a-monza-sorted-actions.png`, `p23a-monza-cols.png`); `/?sort=points` (Home, a code route) untouched.
- **Review:** SOUND WITH FIXES, no blockers (~100k tokens said, 236,555 measured). Two should-fix items taken in a second commit: `cols` is
  written in one order whatever the address said (the shape's order, so two orders were two cache variants for one table); a cap on what one
  address may mint into the cache (at most 24 columns, 6 regions, a 1024-character canonical string, else the plain page serves). Two nits
  left as they are: the filter loop parses past the fourth before dropping; no integration test proves the segment survives the Worker's
  routing (the browser run and the deploy check stand for it).
- **Corrections:** the variant segment is base64url, not the plan's percent-escaped form: Next 16 hands a catch-all segment
  percent-encoded (a literal "=" arrived as "%3D"), so no escaped form could be decoded safely; an alphabet no router touches is.

## #1043 · 1.0.162 · records · merged Wed 23 Sep 21:01 (18:01Z)
Records R8's merge (#1042, squash-merged 17:50:58Z as 20b1eae7) and a correction to 1.0.161's release note.
- **Files (9):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.162).
  - `IDEAS.md` · records: four Inbox lines.
  - `RELEASES.md` · the release trio: the public note (1.0.162), correcting 1.0.161's "nothing changes on the pages you read today".
  - `SCHEDULE.md` · records: step 13.
  - `docs/HANDOFF.md` · records: the session-57 prompt (PR A on `feat/p2.3-a-view-state`; two landmines: corrupted `.next/dev/types`, the
    Bash tool's ~8 KB command cap).
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: R8 DONE with its evidence and the merge's dated line.
  - `package.json` · the release trio: the version bump (1.0.162).
- **Review:** none (records)

## #1042 · 1.0.161 · R8 · merged Wed 23 Sep 20:50 (17:50Z)
**A Data region follows its Source's series: the Latest result box leads, What's next names the series.** Two quick fixes on the operator's
reports: the Latest result preset moves to the head of the results presets, so a Data region switched to Results draws that championship's
last-result box by itself instead of landing on a season list; the Coming weekends template now names the Source's series in its corner
instead of always reading "All series".
- **Readers see:** yes, on Home: the two What's next boxes set to Formula 1 and Formula 2 now name them in the corner instead of "All series".
- **Editors get:** a Data region whose Type becomes Results opens on the Latest result preset by default; the Coming weekends template reads
  the Source's own series name.
- **Files (12):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.161).
  - `RELEASES.md` · the release trio: the public note (1.0.161).
  - `components/data/DataRegionViews.tsx` · the Coming weekends rule reads the series' name from the rows a named Source read, "All series"
    only for a Source across every series.
  - `components/designer/PageDesigner.test.tsx` · the tests for the Type change to Results and the Coming weekends render naming its series.
  - `components/designer/page-designer-model.test.ts` · the test for `withSourceChanged` landing on latest-result/podium/rows 3.
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: slot R8's evidence and the dated line with the operator's words.
  - `lib/design/component-render.test.tsx` · the test for the Coming weekends render over a named Source.
  - `lib/design/component-render.tsx` · `DataRegionViewProps` gains `series` (the Source's `series` parameter, handed to the view).
  - `lib/design/presets.test.ts` · the test for the catalogue's preset order (f1/f2/wec/nls).
  - `lib/design/presets.ts` · the Latest result preset moves to the head of the results presets.
  - `package.json` · the release trio: the version bump (1.0.161).
- **Verified:** tests first, seen red: 4 across 4 files, then green (two order-dependent assertions followed). Gates: tsc 0 · lint 0 errors
  (2 known warnings) · vitest 223 files, 2279 tests · the ledger test 6/6. Browser, local designer on Monza (`PADDOCK_ENV=production`): Type
  → Results + Series Formula 2 reads "Results · Formula 2 · 2026 · Preset Latest result · View Latest result · Rows 3", Messages 0; a
  Weekends region + Series Formula 1 reads "... Preset What's next · View What's next ..."; the saved draft's preview drew the F2 box (round
  11, the Spain Feature Race) and the What's next rule reading "Formula 1".
- **Review:** SOUND, nothing blocking (~60k tokens said, 195,217 measured); its one nit, the slug fallback on the Coming weekends rule being unreachable while the weekends reader names every row, left as is. Recorded in 1.0.162 and the ledger, not in the PR body.

## #1041 · 1.0.160 · records · merged Wed 23 Sep 20:02 (17:02Z)
Records R7's merge (#1040, squash-merged 16:53:19Z as 57b9d3d2) and P2.3's decision scan and plan approval.
- **Files (9):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.160).
  - `IDEAS.md` · records: four Inbox lines.
  - `RELEASES.md` · the release trio: the public note (1.0.160).
  - `SCHEDULE.md` · records: the afternoon's steps.
  - `docs/HANDOFF.md` · records: the LATEST header and the session-57 prompt (PR A on the approved P2.3 plan), the state and two landmines.
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: R7 DONE with its evidence and the dated merge line; P2.3's decision scan (four words) and plan approval.
  - `package.json` · the release trio: the version bump (1.0.160).
- **Review:** none (records)

## #1040 · 1.0.159 · R7 · merged Wed 23 Sep 19:53 (16:53Z)
**A change of Source picks the first preset it offers.** A quick fix: changing a Data region's Source (its Type or Series) now moves a
preset or template view the new Source does not offer to the first it does, with what that pick brings (view, rows, card slots and zones),
exactly as picking it by hand does, instead of blocking Save with a refused-binding message.
- **Readers see:** nothing (a designer-only fix).
- **Editors get:** `withSourceChanged` runs on every Type or Series change in the Property Editor; the parser's binding-refusal messages now
  name the setting ("Preset X is for a Y source; this region reads Z").
- **Files (11):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.159).
  - `RELEASES.md` · the release trio: the public note (1.0.159).
  - `components/designer/PageDesigner.test.tsx` · the tests for the Type change to Results and to Posts picking the first preset with no
    Messages.
  - `components/designer/PageDesignerProperties.tsx` · `setSource` now calls `withSourceChanged` for the Type select and every parameter's change.
  - `components/designer/page-designer-model.test.ts` · the tests for `withSourceChanged`'s rule across Standings, Results and the Live band.
  - `components/designer/page-designer-model.ts` · `withSourceChanged(region, next, spec)`, pure: moves an unsupported preset or view to
    the new Source's first offering.
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: slot R7's evidence and the dated line with the operator's word.
  - `lib/design/page-document.test.ts` · the tests for the parser's thirteen message strings naming the setting.
  - `lib/design/page-document.ts` · the two binding-refusal messages now name the setting ("Preset ... is for a ... source").
  - `package.json` · the release trio: the version bump (1.0.159).
- **Verified:** tests first, seen red: 6 across 3 files, then green (the P2.2 designer test's "stored preset stays visible" step changes on
  purpose: the Source change now picks for you). Gates after the reviewer's fixes: tsc 0 · lint 0 errors (2 known warnings) · vitest 223
  files, 2279 tests (a first run beside the foreground build timed one test out at 5s) · hooks 31/31 · cf:build exit 0, 1189 pages (439s
  beside the suite) · wrangler deploy --dry-run Total Upload 39411.02 KiB / gzip 8625.26 KiB (PR C: 39409.56 KiB).
- **Review:** PASS WITH NOTES, nothing blocking (~120k tokens said, 202,161 measured, 38 tool uses). Its two notes taken in the second
  commit: a DOM-level test for a Series change with a preset the new series does not offer; the redundant manual pick removed from the Posts
  step, and a no-op `?? null` dropped. Two nits noted, not taken: the "later" refusal message stays unprefixed, unreachable today; the
  Attributes tab's own note keeps its per-option words.

## #1039 · 1.0.158 · records · merged Wed 23 Sep 17:53 (14:53Z)
Records P2.24 PR C's merge (#1038, squash-merged 14:38:30Z as d340c4c1), P2.24 DONE, and the parity script's two normaliser rules learned
from the deploy.
- **Files (9):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.158).
  - `IDEAS.md` · records: ten Inbox lines.
  - `RELEASES.md` · the release trio: the public note (1.0.158, internal only).
  - `SCHEDULE.md` · records: the session block.
  - `docs/HANDOFF.md` · records: the LATEST header and the session-57 prompt (P2.3 first, then P2.4), the state, this run's landmines.
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: P2.24 DONE with PR C's evidence and the dated merge line.
  - `package.json` · the release trio: the version bump (1.0.158).
  - `scripts/parity-home.mts` · two normaliser rules learned from the deploy (the countdowns' big clock by its own typography, an empty
    class attribute); prod's before/after captures now read `identical: 7 regions`.
- **Review:** none (records)

## #1038 · 1.0.157 · P2.24 C · merged Wed 23 Sep 17:38 (14:38Z)
**The flip: a stored Home component upgrades on read, the six retire.** The third of P2.24's PRs: prod's Home is served from the operator's
own split document naming six Home-only components (`home.lead`, `home.live`, `home.result`, `home.changed`, `home.next`, `home.wire`).
This PR retires the six from the catalogue without touching that document: the parser upgrades a stored region naming one to its Data-region
or Live-band equivalent the moment it is read, so the served page, the preview, the designer and the next Save all agree.
- **Readers see:** nothing; the parity script proved prod's Home identical across the deploy (7 regions).
- **Editors get:** Home's designer view now shows 5 Data regions and a Live band instead of six special-purpose pieces; the Gallery has no
  Home group; a Data region's Series select offers "Home's series" (Results) or "Latest result" (Standings) first.
- **Files (34):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.157).
  - `RELEASES.md` · the release trio: the public note (1.0.157).
  - `app/api/admin/design/data/sources/route.test.ts` · the test fixture's stored region updated from `home.changed` to its `data.region`
    upgrade form.
  - `app/api/admin/design/settings/[key]/route.test.ts` · the tests swap the retired `home.wire_count`/`home.blog_suggested_count` keys for
    surviving ones (`home.lead_series`, `region.button.label`).
  - `components/designer/PageDesigner.test.tsx` · the Home-component tests removed; the Card-slots test's fixed wait replaced by a poll.
  - `components/designer/PluginsEditor.test.tsx` · the What it changed row now asserted by its key, not its retired name; nine catalogue rows.
  - `components/designer/page-designer-model.test.ts` · the tests for `splitRecipe` returning component keys from the new `RecipeEntry` shape.
  - `components/designer/page-designer-model.ts` · `splitRecipe` maps `RecipeEntry` objects (or plain strings) to their component key.
  - `components/page/RowPageView.test.tsx` · the test for the frame's shared `splitsBody` rule.
  - `components/page/RowPageView.tsx` · `CodePageFrame` reuses the frame's shared `splitsBody` rule instead of its own inline check.
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: P2.24 PR C's evidence and the dated lines (the flip's look, the upgrade-on-read correction, the plan
    approval).
  - `lib/design/component-definitions.test.ts` · the test for a definition without the six retired components.
  - `lib/design/component-render.test.tsx` · the tests for the renderer without the six, `LEGACY_UPGRADES` and the upgraded rendering.
  - `lib/design/component-render.tsx` · the six components' render branches leave; `renderComponents` reads every region through the
    parser's upgrade.
  - `lib/design/components.test.ts` · the tests for the catalogue without the six definitions.
  - `lib/design/components.ts` · the six definitions, renderers and READS leave the catalogue.
  - `lib/design/debug-trace.test.ts` · Home's fixture regions rewritten as Data-region/Live-band components; the trace assertions follow
    the new READS.
  - `lib/design/definitions.test.ts` · the tests for Utilization counting a stored old key under its upgrade.
  - `lib/design/definitions.ts` · `usageFromRows` counts a stored old key (`home.lead`, `home.wire`, etc.) under its Data-region upgrade.
  - `lib/design/page-document.test.ts` · the tests for the parser's upgrade table (each of the six, fields kept, a class-family Source refused).
  - `lib/design/page-document.ts` · `LEGACY_UPGRADES` and `upgradedKey`: a stored region naming an old key reads as its Data-region or
    Live-band template.
  - `lib/design/page-frame.test.ts` · the tests for the frame's memoised thunk (never for a split document, once otherwise, a rejection
    propagated once).
  - `lib/design/page-frame.tsx` · `framed` takes the code page's body as a memoised thunk, called at most once and never for a split document.
  - `lib/design/presets.ts` · a comment update: the two Application Settings that used to set the lead/wire counts retired here.
  - `lib/design/setting-defaults.ts` · `home.wire_count` and `home.blog_suggested_count` leave the settings catalogue; `SettingValue`
    widened to a plain union.
  - `lib/design/settings.test.ts` · the tests for the settings catalogue without the two retired keys.
  - `lib/home-layout.test.ts` · the tests for the layout without a pin.
  - `lib/home-layout.ts` · `pinnedSlug`/`pinnedLeadSlug` retire (a stored pin from the old console is ignored; the lead is the Lead story
    region's business now).
  - `lib/home-model.test.ts` · the tests for `liveStep`, `loadLiveModel` and the model without the retired pieces.
  - `lib/home-model.ts` · a pure `liveStep` and a cached `loadLiveModel` for the Live band and the race-weekend conditions;
    `changedFromStandings` and the pin retire.
  - `lib/series.ts` · `loadAllSeries`/`loadAllSeriesMeta` wrapped in React's `cache` (once per request).
  - `package.json` · the release trio: the version bump (1.0.157).
  - `scripts/parity-home.mts` · new: two captures of `/` compared region by region after normalising countdowns, ages, flight scripts,
    comments and whitespace.
- **Verified:** tests first, seen red: 17 failures across 10 files (plus the renderer test failing to load on the missing `loadLiveModel`),
  then green. Gates: tsc 0 · lint 0 errors (2 known warnings) · vitest 223 files, 2278 tests · hooks 31/31 · cf:build exit 0 in 196s, 1189
  pages · wrangler deploy --dry-run Total Upload 39409.56 KiB / gzip 8625.22 KiB (60.1% of 64 MiB). Browser, local server against prod's live
  document inserted verbatim (review page `1ce6f9ab-24e0-48a6-8f00-ea8219a62fde`, 5 screenshots): the designer opens the seven regions as
  five Data regions and the Live band with sources, presets, rows, templates and places kept; Save stores the upgraded form; the local `/`
  serves the seven boxes through the upgrade; the Gallery has no Home group. Parity: `scripts/parity-home.mts` calibrated on prod (two
  captures 25s apart, identical); prod's before/after captures across the deploy are compared in the next records (#1039).
- **Review:** PASS WITH NOTES, nothing blocking (~250k tokens said, 386,082 measured, 41 tool uses). Six notes, most watched rather than
  fixed: the wire's fallback when a headline's series does not resolve; the Podium's report link only when the round resolves, and reading
  the latest race through the results snapshots rather than KV podiums; the Leader template's binding refusal for a class-family Source on
  an old What it changed (none in prod's history). One taken in the second commit: the parity script's depth counter now reads after the
  flight `<script>` tags are stripped.

## #1037 · 1.0.156 · records · merged Wed 23 Sep 15:34 (12:34Z)
Records R6's merge (#1036, squash-merged 12:27:31Z as 74fd112d) and PR C's decision-scan answer on the flip's look.
- **Files (7):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.156).
  - `RELEASES.md` · the release trio: the public note (1.0.156).
  - `SCHEDULE.md` · records: the step.
  - `docs/HANDOFF.md` · records: the LATEST header and session-57 prompt carrying R6 and PR C's answered scan (APEX margins, later
    superseded; the half kept when one half is empty).
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: R6 DONE with its evidence and the dated merge line.
  - `package.json` · the release trio: the version bump (1.0.156).
- **Review:** none (records)

## #1036 · 1.0.155 · R6 · merged Wed 23 Sep 15:27 (12:27Z)
**The live band features the lead series once.** A quick fix: with every other region hidden, Home's live band boxed the same weekend
twice when the lead series was also listed among the featured series in Application Settings, because `rankLiveWeekends` built the featured
list as the lead then the majors with no exclusion. The lead is now excluded from the majors.
- **Readers see:** yes, the live band no longer boxes the lead series' weekend twice when it is also among the featured series.
- **Editors get:** nothing beyond the fixed ranking; the Application Setting `home.major_series` still lets an editor list the lead among
  the featured series (left valid, harmless).
- **Files (9):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.155).
  - `IDEAS.md` · records: two Inbox lines (prod's prefetched routes referencing a previous build's chunks; the settings editor allowing
    the overlap).
  - `RELEASES.md` · the release trio: the public note (1.0.155).
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: slot R6's evidence and the dated line with the operator's word.
  - `lib/home-model.test.ts` · the test for the overlap (lead f1, majors [f1, motogp] → featured f1 then motogp).
  - `lib/home-model.ts` · `rankLiveWeekends` excludes the lead series from the majors before ranking (one line).
  - `package.json` · the release trio: the version bump (1.0.155).
- **Verified:** tests first, seen red: the new home-model test failed before the change (1 of 14), passed after. Gates: tsc 0 · lint 0
  errors (2 known warnings) · vitest 223 files, 2280 tests · hooks 31/31 · cf:build exit 0, 1189 pages (52 first-attempt prerender retries,
  each passing) · wrangler deploy --dry-run Total Upload 39427.18 KiB / gzip 8630.11 KiB. Not proven in a browser: the duplicate needs the
  setting with the lead among the featured series; the unit test carries the case.
- **Review:** PASS WITH NOTES, nothing blocking (~60k tokens said, 116,961 measured). Its one note, the lead named among the majors while
  not racing, is asserted in the same test.

## #1035 · 1.0.154 · records · merged Wed 23 Sep 14:37 (11:37Z)
Records P2.24 PR B2's merge (#1034, squash-merged 11:27:37Z as dde6c4b6): the ledger's evidence, the slot staying started for PR C, and ten
Inbox lines.
- **Files (9):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.154).
  - `IDEAS.md` · records: ten Inbox lines.
  - `RELEASES.md` · the release trio: the public note (1.0.154).
  - `SCHEDULE.md` · records: the session-56 block.
  - `docs/HANDOFF.md` · records: the LATEST header with the session-57 prompt (PR C's decision scan first, then plan mode with a Sonnet
    critic, the parity script, the flip).
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: P2.24's evidence carries B2's merge; the slot stays STARTED for PR C.
  - `package.json` · the release trio: the version bump (1.0.154).
- **Review:** none (records)

## #1034 · 1.0.153 · P2.24 B2 · merged Wed 23 Sep 14:27 (11:27Z)
**The Podium and Leader templates: Home's Latest result and What it changed as Data-region templates.** The third of P2.24's PRs (the
second half of B): Home's two remaining boxes become View templates of the general Data region, bound to the Results and Standings sources
through a cross-series resolution no source carried before, the newest finished race across the series Home ranks.
- **Readers see:** nothing; Home stays on its own six pieces until PR C.
- **Editors get:** a Results Data region's Series select offers "Home's series" first (the Latest result / Podium template); a Standings
  region's offers "Latest result" first (the Leader template, the winner's row marked).
- **Files (22):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.153).
  - `RELEASES.md` · the release trio: the public note (1.0.153).
  - `components/data/DataRegionViews.tsx` · `DataRegionPodium` and `DataRegionLeader`, Home's `HomeLatestResult` and `HomeWhatChanged`
    copied verbatim as templates.
  - `components/designer/DataSourcesEditor.test.tsx` · the test for the Data Sources editor's special-value series options.
  - `components/designer/DataSourcesEditor.tsx` · `seriesChoices` draws "Home's series"/"Latest result" first, by their label.
  - `components/designer/PageDesigner.test.tsx` · the tests for the Series select, the Latest result and What it changed presets and
    their pills.
  - `components/designer/PageDesignerProperties.tsx` · the Property Editor's Series select draws the special values first.
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: P2.24's evidence carries B2's plan approval and merge.
  - `lib/design/component-render.test.tsx` · the tests for the Podium and Leader templates drawn from fixtures.
  - `lib/design/component-render.tsx` · dispatches Latest result and What it changed on their own shape alone (`podium-rows`, `driver-rows`).
  - `lib/design/components.test.ts` · the tests for the two new presets and their View options.
  - `lib/design/components.ts` · the View options "Latest result" and "What it changed" bound to their sources.
  - `lib/design/page-document.test.ts` · the test for the parser naming a value by its label in a refusal.
  - `lib/design/page-document.ts` · the preset-refusal message names the value by its label ("Drivers is not a preset of Latest result").
  - `lib/design/presets.test.ts` · the tests for the `podium-rows` shape and its date-ordered rule.
  - `lib/design/presets.ts` · new shape `podium-rows`; the presets Latest result (view `podium`, rows 3) and What it changed (view
    `leader`, rows 5).
  - `lib/design/source-read.test.ts` · the tests for `latestRaceAcross`, the "Home's series" join and the "Latest result" standings
    resolution.
  - `lib/design/source-read.ts` · `latestRaceAcross(slugs, season)`: the newest finished race across Home's series, once per request
    through React's `cache`; every row gains series facts, season-complete and champion/winner.
  - `lib/design/sources.test.ts` · the tests for the Results and Standings sources' special series values.
  - `lib/design/sources.ts` · the Results source's Series offers "Home's series" (key `home`) first; Standings' offers "Latest result"
    (key `latest`) first.
  - `package.json` · the release trio: the version bump (1.0.153).
- **Verified:** plan critic (Sonnet, said ~250k tokens, 293,409 measured): SOUND WITH FIXES, four blocking folded. Tests first, seen red:
  19 failures across 8 files (133 passing), then green. Gates: tsc 0 · lint 0 errors (2 known warnings) · vitest 223 files, 2279 tests ·
  hooks 31/31 · cf:build exit 0, 1189 pages (55 first-attempt prerender timeouts, each passing on retry) · wrangler deploy --dry-run Total
  Upload 39427.05 KiB / gzip 8629.93 KiB (60.2% of 64 MiB; B1: 40356.01 KiB). Browser, local server with the production flag (review page
  `bb8c0ea0-002d-4502-917e-52a6bec1cfbc`, 8 screenshots): the Podium on the Monza preview drew the very text of Home's Latest result box at
  the same moment (MotoGP round 15, Pedro Acosta, margin +1.017); the Leader drew Home's first five standings rows with the winner marked;
  the trace showed both regions' sources ending at the same instant.
- **Review:** PASS WITH NOTES, nothing blocking (~250k tokens said, 305,410 measured). Three notes: a stale comment atop `PRESETS` still
  counting thirty-five presets, taken in the second commit; the plan's prose named a richer return shape for `latestRaceAcross` than the
  code's `{ slug, rows, winner }` (the round, race and date ride on the rows, which both call sites and templates read); the champion's
  eligibility gate confirmed as `fetchFullDriverStandings`'s own null for a series without a drivers' brief.

## #1033 · 1.0.152 · records · merged Wed 23 Sep 11:18 (08:18Z)
Records the operator's six answers to the Phase 2 progress report (~08:05Z): P2.24 B2's cross-series default and PR C's four defaults
stand; P2.3 and P2.10 settled without a further question.
- **Files (7):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.152).
  - `RELEASES.md` · the release trio: the public note (1.0.152).
  - `SCHEDULE.md` · records: the step.
  - `docs/HANDOFF.md` · records: the LATEST close with the session-56 prompt, P2.24 B2 first, then PR C's four defaults, then P2.3's answer.
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: one dated line carrying the operator's six answers; P2.3 and P2.10 no longer carry a question.
  - `package.json` · the release trio: the version bump (1.0.152).
- **Review:** none (records)

## #1032 · 1.0.151 · records · merged Wed 23 Sep 10:49 (07:49Z)
Records P2.24 PR B1's merge (#1031, squash-merged 07:41:42Z as d7b5ba45) and publishes the Phase 2 progress report.
- **Files (9):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.151).
  - `IDEAS.md` · records: five Inbox lines.
  - `RELEASES.md` · the release trio: the public note (1.0.151).
  - `SCHEDULE.md` · records: the morning.
  - `docs/HANDOFF.md` · records: the LATEST close with the session-56 prompt (the operator's answers to the progress report's first group,
    then B2's decision scan and plan).
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: P2.24's evidence carries B1's merge; the slot stays STARTED (B2, PR C).
  - `package.json` · the release trio: the version bump (1.0.151).
- **Review:** none (records)

## #1031 · 1.0.150 · P2.24 B1 · merged Wed 23 Sep 10:41 (07:41Z)
**The Weekends source and the Coming weekends template: Home's What's next as a Data region.** The second of P2.24's PRs (B split into B1
and B2 at the plan's approval): the fourteenth catalogue source, the coming weekends across every series or one, and a Coming weekends View
template copied verbatim from Home's `HomeWhatsNext`.
- **Readers see:** nothing; Home stays on its own pieces until PR C.
- **Editors get:** a fourteenth Data Source, Weekends (Series optional, Count 1-50); a Coming weekends View template on Data regions.
- **Files (23):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.150).
  - `RELEASES.md` · the release trio: the public note (1.0.150).
  - `app/api/admin/design/data/sources/route.test.ts` · one of the reviewer's five stale "thirteen" comment fixes, reworded to fourteen.
  - `app/api/admin/design/data/sources/route.ts` · the same stale-comment fix as its test.
  - `components/data/DataRegionViews.tsx` · `DataRegionComingWeekends`, Home's `HomeWhatsNext` copied verbatim as a template.
  - `components/designer/DataSourcesEditor.test.tsx` · one of the reviewer's five stale "thirteen" comment fixes.
  - `components/designer/DataSourcesEditor.tsx` · the same stale-comment fix.
  - `components/designer/DataWorkspace.test.tsx` · the same stale-comment fix.
  - `components/designer/PageDesigner.test.tsx` · the tests for the Weekends Source Type, the What's next preset's view and rows.
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: P2.24's evidence carries B1's plan approval and merge.
  - `lib/design/component-render.test.tsx` · the test for the Coming weekends template drawn from a fixture.
  - `lib/design/component-render.tsx` · dispatches the Weekends source's `weekend-rows` shape to its template.
  - `lib/design/components.test.ts` · the tests for the fifth source and the What's next View option.
  - `lib/design/components.ts` · the View option "What's next" bound to the weekends source.
  - `lib/design/page-document.test.ts` · the test for the What's next binding.
  - `lib/design/presets.test.ts` · the tests for the `weekend-rows` shape and the What's next preset.
  - `lib/design/presets.ts` · new shape `weekend-rows`; the preset What's next (view `coming-weekends`, rows 3, every series).
  - `lib/design/source-read.test.ts` · the tests for the reader's order, count, columns and a throwing series.
  - `lib/design/source-read.ts` · the Weekends reader: Home's What's next rule (every series' weekends not past, sorted by first
    session, cut to Count).
  - `lib/design/sources.test.ts` · the tests for the fourteenth source's columns, parse and label.
  - `lib/design/sources.ts` · the Weekends source: Series (optional), Count (1-50, default 10); nine columns; reads `content:series` and
    `live:ics`.
  - `package.json` · the release trio: the version bump (1.0.150).
- **Verified:** plan critic (Sonnet, said ~250k tokens, 297,236 measured): SOUND WITH FIXES, three blocking folded. Tests first, seen red:
  13 failures across 9 files, then green. Gates: tsc 0 · lint 0 errors (2 known warnings) · vitest 223 files, 2272 tests · hooks 31/31 ·
  cf:build exit 0, no prerender retries · wrangler deploy --dry-run Total Upload 40356.01 KiB / gzip 8877.77 KiB (61.6% of the ceiling,
  142.55 KiB over 1.0.148's 40213.46 KiB). Browser, local server (review page `435d574c-bfa9-4371-afca-2485e813744f`, 4 screenshots):
  Source Weekends (every series, Count 10), the What's next preset; the preview drew Home's box verbatim over ten live weekends, the
  nearest three (the F2/F1 Azerbaijan Grands Prix, 24-26 Sept, with its countdown; the 6 Hours of Fuji, 25-27 Sept); the local Home page
  drew the same three weekends in the same order at the same moment.
- **Review:** PASS WITH NOTES, nothing blocking (~250k tokens said, 237,688 measured). Four notes: five stale "thirteen" comments reworded
  to fourteen, taken in the second commit; the apostrophe regex tolerating a bare quote React never emits, left as is; the title label
  computed outside the per-series try exactly as Home's is, a faithful copy of an accepted risk; the dry run's growth explained.

## #1030 · 1.0.149 · records · merged Wed 23 Sep 09:10 (06:10Z)
Records P2.24 PR A's merge (#1029, squash-merged 06:01:25Z as 0b0f42a4) and opens the session-56 handoff with PR B first.
- **Files (9):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.149).
  - `IDEAS.md` · records: eight Inbox lines.
  - `RELEASES.md` · the release trio: the public note (1.0.149).
  - `SCHEDULE.md` · records: the session.
  - `docs/HANDOFF.md` · records: the LATEST close with the session-56 prompt (PR B first, its decision scan's three defaults stated).
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: P2.24's evidence carries the merge; the slot stays STARTED (PR B, PR C).
  - `package.json` · the release trio: the version bump (1.0.149).
- **Review:** none (records)

## #1029 · 1.0.148 · P2.24 A · merged Wed 23 Sep 09:01 (06:01Z)
**Posts and news into the Data region: the Lead story and The wire as templates, the image column.** The first of P2.24's three PRs
("Home's six become instances"): the Data region reads two more catalogue sources, posts and news, and draws Home's Lead story and The
wire boxes over them as View templates, so PR C can later place Data regions where `home.lead` and `home.wire` stand and serve the same HTML.
- **Readers see:** nothing; Home stays on its own pieces until PR C.
- **Editors get:** Posts and News join the Data region's sources; Lead story and The wire join the View list as templates; a Pinned post
  attribute; a new image column type (a thumbnail in a table cell, a picture in a card's Media box).
- **Files (24):**
  - `CHANGELOG.md` · the release trio: the engineering note (1.0.148).
  - `RELEASES.md` · the release trio: the public note (1.0.148).
  - `components/data/DataRegionViews.tsx` · `DataRegionLeadStory` and `DataRegionWire`, Home's markup copied verbatim from
    `HomeLead.tsx`; the image column's thumbnail and Media box.
  - `components/designer/PageDesigner.test.tsx` · the tests for the Source types, the Preset group, Pinned post, the greyed pills and
    their note.
  - `components/designer/PageDesignerProperties.tsx` · `SLOT_OF` gains the media slot (`cardMedia` → `media`), the browser run's find
    (the Media slot read "(none)" over a picture column).
  - `docs/plan/components-programme.md` · records: the generated plan page, re-rendered from the ledger.
  - `docs/plan/ledger.json` · records: P2.24's evidence carries the merge; the slot STARTED (PR B, PR C).
  - `lib/blog.test.ts` · the test for `readMinutes`, exported from this module.
  - `lib/blog.ts` · `readMinutes(body)` exported (one divisor, 220 words a minute), used by the lead card too.
  - `lib/date.test.ts` · the test for `ageLabel`, moved into this module.
  - `lib/date.ts` · `ageLabel` moved here from `lib/home-model.ts`.
  - `lib/design/component-render.test.tsx` · the tests for the Lead story and The wire templates drawn from fixtures.
  - `lib/design/component-render.tsx` · `RenderPage` hands one `now` to every region; reads posts and news in `READS`.
  - `lib/design/components.test.ts` · the tests for the two new View options, the Pinned post attribute, the greyed pills.
  - `lib/design/components.ts` · the templates are View options (a correction to the scan's default of a separate Template attribute);
    the Pinned post attribute; the image column type declared on `Shape.card.media`.
  - `lib/design/page-document.test.ts` · the tests for the parser's bindings over the two new sources.
  - `lib/design/presets.test.ts` · the tests for `post-rows`/`news-rows` and the Lead story/The wire presets.
  - `lib/design/presets.ts` · two shapes (`post-rows`, `news-rows`) and two presets (Lead story, The wire, over every series).
  - `lib/design/source-read.test.ts` · the tests for the posts/news readers' order, stamps, read time and series facts.
  - `lib/design/source-read.ts` · the posts reader orders as `fetchHomeBlogLead` does; the news reader sorts newest first as
    `buildWire` does; both gain Series, Series colour.
  - `lib/design/sources.test.ts` · the tests for the two new sources' columns.
  - `lib/design/sources.ts` · Posts and News join the Data region's sources.
  - `lib/home-model.ts` · imports `ageLabel` from its new home, `lib/date.ts`, instead of defining it locally.
  - `package.json` · the release trio: the version bump (1.0.148).
- **Verified:** plan critic (Sonnet, said ~250k tokens, 343,043 measured): SOUND WITH FIXES, three blocking folded. Tests first, seen
  red: 15 failures across 9 files, then green. Gates (second commit): tsc 0 · lint 0 errors (2 known warnings) · vitest 223 files, 2268
  tests · hooks 31/31 · cf:build exit 0, no prerender retries · wrangler deploy --dry-run Total Upload 40213.46 KiB / gzip 8839.70 KiB
  (61.4% of the ceiling, 100.18 KiB over 1.0.146's 40113.28 KiB). Browser (review page
  `a4edd962-5678-40c3-8b06-048322339d20`, 7 screenshots; the local database seeded with an author row and three published posts): a
  Posts region's preview drew Home's lead box verbatim ("LEAD STORY · 2H AGO · | FORMULA 1 · 2 MIN READ", the title, summary, button,
  More reading); a News region's preview drew Home's wire verbatim over 39 rows, the newest five.
- **Review:** PASS WITH NOTES, nothing blocking (~250k tokens said, 262,171 measured). Six informational notes, none taken in the first
  commit (the `||` over `??` fallback, inert; the wire's dropped `className`; the test mock's own `readMinutes` copy; `slotText`
  formatting a hand-mapped date slot; the pinned lead's More reading from the reader's rows). The second commit is the browser run's own
  find: the Media slot's label read "(none)" over a picture column, fixed with its test.
