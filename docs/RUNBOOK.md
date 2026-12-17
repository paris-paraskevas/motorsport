# The Paddock runbook

Every task that keeps paddock-tracker.com running, as steps a person can follow without an AI (`docs/plan/rules.md`, section 12: "every recurring task is written in a runbook a person can follow"). Started on 18 November 2026 on the operator's word. One task a heading, numbered steps.

Until the programme is done, the desk session follows these same steps, each on the operator's word.

## How to read it

- **When** says what sets a task off.
- **Last done** says who last followed the steps, when, and what proved it. "Never by hand" means the steps are read from the code and the records: the first person to follow them corrects the entry.
- A step that quotes a screen quotes words read on that screen. Where a screen has not been seen, the step says so.
- **From** names where each fact was read. Line numbers are left out because they move; the words quoted can be searched for.

The commands are written for Git Bash, the shell they were proven in, and are run from the repository's folder. `MSYS_NO_PATHCONV=1` in front of a command stops Git Bash from turning a page path such as `/series/wec/` into a Windows folder. The tools: `git`, `gh` (GitHub's command line, signed in) and Node, with `npm ci` run once in the folder.

The entries:

- Publish pages: a run on GitHub
- Publish pages from this computer
- The job's timetable for a race weekend
- Upload a new theme
- A season's end: the champion's line
- A new season (not ready by hand)
- A session that ended with no results
- After each Nordschleife race: the result from the official sheets
- Ship a change to a file under `content/`
- Not written yet
- Still needs Claude

## Page paths

A run writes the pages whose address starts with the path it is given, and the pages above them: `/series/wec/` also rewrites `/series/`, the series list.

The paths on the site on 18 November 2026: `/calendar/`, `/series/f1/`, `/series/wec/`, `/series/imsa/` and `/series/gt-world/`. Several are joined by commas: `/calendar/,/series/f1/`.

Not `/series/` alone, not `all` on GitHub, and not a run from this computer without `--only`: each would also create the plain pages of the eleven series whose designs are not built (41 pages on 18 November 2026).

*From: `scripts/wp-publish.mts` (its opening comment and the `--only` checks); `docs/HANDOFF.md`, "Landmines met on 21 Oct"; the dry run of 18 November 2026.*

## Publish pages: a run on GitHub

**When:** a session or a race has ended, or a merged change or a new theme has to reach the pages. The job is kept switched off between runs, so every run is started by hand, unless a race weekend has been given to the timetable (see "The job's timetable for a race weekend").

**What it does:** asks every source, keeps the answers on the `paddock-data` branch, and writes the pages under your path. A source that does not answer keeps its last data. A page the job did not write is left alone.

**Last done:** by the desk session on 8 December 2026: run 48047089687 for `/series/f2/,/series/f3/` after #1218 and #1217 merged, which corrected Formula 2's and 3's stored race tables and stored family B's rounds spelled again, "success" in 6 minutes, with the job on for 46 seconds; 52 pages updated, none failed; four sources STALE, Formula 1's results, standings and calendar feed and MotoGP's standings (step 9). Before that on 7 December 2026: run 47808796316 for `/calendar/,/series/f1/` after #1215, #1216 and #1214 merged, which stored Formula 2's Abu Dhabi times, "success" in 5 minutes 35 seconds, with the job on for 45 seconds; 6 pages updated, none failed; two sources STALE, Formula 1's calendar feed and MotoGP's standings (step 9). Before that the same day: runs 47774324806 and 47775581166 for `/calendar/,/series/f1/` after Abu Dhabi's weekend, which had no timed run, "success" in 7 minutes 11 seconds and 4 minutes 6 seconds, with the job on for 44 and 45 seconds; 15 pages updated, then none; three sources STALE, then two (Formula 1's calendar feed and MotoGP's standings both times, Formula E's standings in the first) (step 9). Before that on 2 December 2026: run 46963505486 for `/series/f1/` after #1211 and #1212 merged, "success" in 6 minutes 43 seconds, 16 pages updated, with the job on for 46 seconds; two sources STALE, Formula 1's calendar feed and MotoGP's standings (step 9). Before that on 30 November 2026: run 46402841673 for `/calendar/,/series/f1/` after Qatar's weekend, "success" in 5 minutes 2 seconds, 26 pages updated; four sources STALE, Formula 1's results and standings among them. Before that on 22 November 2026: run 45026478501, after the Las Vegas Grand Prix, 19 pages updated. Before that on 19 November 2026 (run 44538750283 for `/series/imsa/`, 4 minutes 24 seconds) and on 17 November 2026, twice (runs 44041832119 and 44079846847; the second took 9 minutes 38 seconds).

1. Look at the clock. The job's timetable has two marks an hour, at 13 and 43 minutes past. Keep well away from both: while the job is switched on, a mark starts a run of its own for `/calendar/` and `/series/f1/`. The job stays on for about a minute.
2. Switch the job on.

   ```bash
   gh workflow enable wp-publish.yml
   ```

3. Wait 35 seconds. A run started in the same second as the switch never gets a job and cannot be cancelled.
4. Start the run, with your path after `only=`.

   ```bash
   MSYS_NO_PATHCONV=1 gh workflow run wp-publish.yml --ref next -f mode=publish -f only=/series/wec/
   ```

5. Read the run's number (`databaseId`) and its state. Repeat until `status` reads `in_progress`.

   ```bash
   gh run list --workflow wp-publish.yml --limit 1 --json databaseId,status,conclusion
   ```

6. Switch the job off again, once the run is in progress and not before.

   ```bash
   gh workflow disable wp-publish.yml
   ```

7. Wait for the end. The job stops itself at 20 minutes.

   ```bash
   gh run watch <number>
   ```

8. Read the run's last publishing line.

   ```bash
   gh run view <number> --log | grep " P " | tail -1
   ```

   It ends like this: `paddock-tracker.com: 62 created, 1 updated, 0 unchanged, 0 conflicts, 0 moved, 0 failed, 1 retries after a 429`. A good run has 0 conflicts, 0 moved and 0 failed. A `429` that passed on a retry is counted there and is not a failure.
9. Read how the sources answered.

   ```bash
   gh run view <number> --log | grep " = feeds"
   ```

   It ends like this: `= feeds 41 OK, 1 STALE, 0 MISSING; 63 pages; exit 0`. A STALE source gave no usable answer and keeps its last data. To see which one:

   ```bash
   gh run view <number> --log | grep " N " | grep STALE
   ```

10. Open one of the pages on the site, signed in: the site is in Coming Soon.

**After several Formula 1 sessions without a run:** add `-f openf1_max=50` to step 4. A run asks OpenF1 about 12 sessions unless told otherwise.

**When it fails:** the job opens a note on GitHub titled "wp-publish is failing". The note names the causes and closes itself at the next good run. A `429` on the `P` lines is WordPress.com refusing GitHub's computers, as on 27 October and 12 November 2026: the run has still stored the data, so follow "Publish pages from this computer".

**On GitHub's own page:** https://github.com/paris-paraskevas/motorsport/actions/workflows/wp-publish.yml lists the runs and reads "This workflow was disabled manually." while the job is off. Read signed out, it shows no button for switching the job on or starting a run. The desk has not seen the signed-in page, so these steps use `gh`.

*From: `.github/workflows/wp-publish.yml` (the `cron` line, the three inputs, `ONLY`, `timeout-minutes`, "Commit the data only when it changed", "Open an issue when publishing fails"); `docs/HANDOFF.md`, "Landmines met on 21 Oct" and "Dispatching the publish workflow in the same second it is enabled"; the log of run 44079846847.*

## Publish pages from this computer

**When:** WordPress.com refuses GitHub's runs with a `429`, or the pages changed with no new data: after a merged change or a theme upload.

**What it does:** writes the pages from the data last stored on `paddock-data`. It asks no source, so the data is as fresh as the last run on GitHub, good or failed.

**Last done:** by the desk session on 16 December 2026, after #1223's merge: `/series/adac-ravenol-24h/` (2 updated, 3 unchanged), none failed, ended at 14:24 UTC with seven retries after a 429, its dry run first (feeds 38 OK, 4 STALE, 0 MISSING). Before that the same day, after the operator's upload of theme 0.1.30: `/series/nls/,/series/adac-ravenol-24h/,/calendar/` (18 created, 9 updated, 7 unchanged), none failed, about four minutes with six retries after a 429, its dry run first (feeds 38 OK, 4 STALE, 0 MISSING). Before that on 8 December 2026, after the operator's upload of theme 0.1.29: `/series/f1/` (5 updated), none failed, about five minutes with nine retries after a 429, its dry run first (feeds 38 OK, 4 STALE, 0 MISSING, as run 48047089687). Before that the same day, after run 48047089687: family B's `/series/indycar/` (106 created), `/series/formula-e/` (79 created) and `/series/nascar-cup/` (133 created), then `/calendar/` (12 updated), none failed, three to five minutes each, each dry run first (feeds 38 OK, 4 STALE, 0 MISSING, as that run). Before that on 7 December 2026, after run 47808796316 stored Formula 2's Abu Dhabi times: `/series/f2/` (4 created, 3 updated) and `/series/motogp/` (2 updated), none failed, about three minutes each, each dry run first (feeds 40 OK, 2 STALE, 0 MISSING, as that run). Earlier the same day, after Abu Dhabi's two runs on GitHub: `/series/f2/` (7 pages updated) and `/series/motogp/` (52 created, 29 updated), none failed, about two minutes each, each dry run first (feeds 40 OK, 2 STALE, 0 MISSING, as the last run on GitHub). On 2 December 2026, family A's 448 pages, then `/calendar/` (`docs/HANDOFF.md`, "family A on the site"). Before that on 24 November 2026: one run for `/series/f1/` after a merged change, 7 pages updated, none failed, 18 seconds. Before that on 19 November 2026, after theme 0.1.26: three runs, a path each (`/series/wec/`, `/series/imsa/`, `/series/gt-world/`), 6 pages created and 39 updated, none failed, each run under a minute. Before that on 18 November 2026 after theme 0.1.25 (`docs/HANDOFF.md`, "#1203 on the site"), and on 27 October and 12 November. The desk runs steps 2 to 5 from its own branch, which holds `next`'s code.

**It needs:** the file `.env.wp` in the repository's folder, with three values: `WP_SITE_URL`, `WP_USER` and `WP_APP_PASSWORD` (an application password made in WordPress for the publisher). Git ignores the file. Its contents are never printed or committed.

1. Bring this folder to `next` as it is on GitHub. The pull also brings the stored data.

   ```bash
   git switch next
   ```

   ```bash
   git pull
   ```

2. Build the content bundle. The pages read the files under `content/` through it.

   ```bash
   npx tsx scripts/bundle-content.mts
   ```

   Its last line reads like `bundled 323 files -> lib\content-bundle.generated.ts (1.85 MB)`.
3. Dry run first: the pages go to a folder, not to the site.

   ```bash
   MSYS_NO_PATHCONV=1 npx tsx scripts/wp-publish.mts --from-ref origin/paddock-data --dry-run --out out/wp-pages --only /series/wec/
   ```

   Its last two lines read like `P dry run: 53 pages written to out/wp-pages; WordPress not called` and `= feeds 42 OK, 0 STALE, 0 MISSING; 53 pages; exit 0`. Git ignores the folder `out/`. Compare that line with the last run on GitHub before publishing: this command does not read a stored file larger than 1 MiB, says nothing, and treats its series as having no data (a build session saw 41 feeds counted instead of 42 on 24 November 2026). GT World's results were 1,034,662 bytes on 22 November 2026.
4. Publish.

   ```bash
   MSYS_NO_PATHCONV=1 npx tsx --env-file=.env.wp scripts/wp-publish.mts --from-ref origin/paddock-data --only /series/wec/
   ```

   Its last `P` line reads like the one in "Publish pages: a run on GitHub", step 8: 0 conflicts, 0 moved, 0 failed.
5. Open one of the pages on the site, signed in.

*From: `scripts/wp-publish.mts` (its opening comment; the summary line in `publish`; `readStored`, which reads a stored file through `git show` with Node's default limit of 1 MiB); `docs/HANDOFF.md`, "#1203 on the site" and "publish from the operator's computer from that stored data"; `.gitignore` (`/out/`, `.env*`); the dry run of 18 November 2026.*

## The job's timetable for a race weekend

**When:** the operator gives a weekend's runs to the timetable. First on 24 November 2026, for the weekend of 27 to 29 November: "Timetable, Fri to Sun".

**What it does:** while the job is on, GitHub starts a run at 13 and 43 minutes past each hour, with no one starting it. A timed run asks every source and keeps the answers, as every run does, and writes `/calendar/` and `/series/f1/`. The job's file calls the timetable "best-effort": a run can start late, and a result can take hours to appear.

**Last done:** never. Every run so far was started by hand: 33 runs from 20 October to 22 November 2026, none by the timetable. It was set for Qatar's weekend (27 to 29 November 2026) by two timers in the desk's session, which were lost when the app restarted before Friday: the job stayed off, and the weekend had no run. Abu Dhabi's weekend (4 to 6 December 2026) went the same way with two timers kept on disk: a timer fires only while the app is open, the app was closed from Friday morning to Monday, and the job stayed off; two runs by hand on 7 December stored the weekend. Step 1 by hand avoids that; a timer kept on disk helps only while the app stays open.

1. Switch the job on, about an hour before the weekend's first session. In a stored calendar an entry marked `dateOnly` has no published time yet: its hour is a placeholder.

   ```bash
   gh workflow enable wp-publish.yml
   ```

2. Read that it is on. While the job is off the line reads `disabled_manually` (read on 24 November 2026); switched on, GitHub's word is `active` (not yet read on this line).

   ```bash
   gh workflow list --all | grep "to WordPress"
   ```

3. Read the first timed run. `[]` means GitHub has started none yet: look again after the next mark.

   ```bash
   gh run list --workflow wp-publish.yml --event schedule --limit 5 --json databaseId,status,conclusion,createdAt
   ```

   Then read that run with steps 7 to 9 of "Publish pages: a run on GitHub".
4. Through the weekend there is nothing to do by hand. To start a run yourself while the timetable is on, use step 4 of "Publish pages: a run on GitHub" alone: its steps 2, 3 and 6 are for a job that is off, and step 6 would switch the timetable off.
5. After the weekend's last session, read that its result is stored. The line names Formula 1's last stored round and its sessions: the weekend is in once it names that round with `Race`.

   ```bash
   git fetch -q origin paddock-data && git show origin/paddock-data:f1/results.json | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const r=JSON.parse(s).pop();console.log("round "+r.round+" | "+r.name+" | stored: "+[...r.sessions,...(r.others||[])].map(x=>x.label).join(", "))})'
   ```

   It reads like this: `round 21 | Las Vegas Grand Prix | stored: Race, Practice 2, Practice 3, Qualifying`.
6. Switch the job off.

   ```bash
   gh workflow disable wp-publish.yml
   ```

7. Read that it is off, with step 2's command. Then count the weekend's timed runs, with the weekend's first day in place of the date.

   ```bash
   gh run list --workflow wp-publish.yml --event schedule --limit 200 --json conclusion,createdAt --jq 'map(select(.createdAt >= "2026-11-27")) | group_by(.conclusion) | map("\(.[0].conclusion): \(length)") | join(", ")'
   ```

**A change merged while it is on reaches the pages by itself:** a timed run uses the code on `next` as it is at that moment. A family's pages merged during the weekend are not written by the timetable, but the series list, which it does write, links them from the next run on: publish that family's paths at once, or merge after the weekend.

**When it fails:** as for a run started by hand. The note "wp-publish is failing" opens on GitHub and closes itself at the next good run, and the next mark tries again.

*From: `.github/workflows/wp-publish.yml` ("The schedule is best-effort", "a scheduled run has no inputs", "this one runs only from the default", the `cron` line, `ONLY`); GitHub's list of the job's runs on 24 November 2026 (33, every one started by hand); the stored results of Formula 1 on the `paddock-data` branch, 22 November 2026.*

## Upload a new theme

**When:** a merged change brings a new theme number: the `Version:` line of `wp-theme/paddock/style.css` on `next` is higher than the site's.

**Last done:** by the operator on 16 December 2026, theme 0.1.30: the desk built the zip from `next` at 451c8804 (33 files, 1,053,989 bytes), and the site's stylesheet confirmed "Version: 0.1.30", Last-Modified 08:11:46 GMT (`docs/HANDOFF.md`, "family D on the site"). Before that on 8 December 2026, theme 0.1.29, steps 1 and 2 run as written by the desk session: a zip of 33 files, identical to the theme folder. The first upload left 0.1.28 on the site (WordPress's list of themes through its REST API, "paddock | 0.1.28 | active"; the stylesheet still dated 2 December), so nothing was published; the second, after the desk asked for step 5's "Replace installed with uploaded", took ("paddock | 0.1.29 | active"; the stylesheet's "Version: 0.1.29"). Before that on 2 December 2026, theme 0.1.28 (`docs/HANDOFF.md`, "family A on the site"); on 24 November 2026, theme 0.1.27, and on 19 November 2026, theme 0.1.26, steps 1 and 2 run as written by the desk session both times: a zip of 33 files, identical to the theme folder. The desk read the screens of steps 3, 4 and 6 on 18, 19 and 24 November 2026 in the site's WordPress 7.1.4. It has not seen the screen of step 5: the button's words are from WordPress's own code.

1. With this folder on `next`, up to date, read the two numbers. The repository's:

   ```bash
   grep -m1 "^Version:" wp-theme/paddock/style.css
   ```

   The site's:

   ```bash
   curl -s "https://paddock-tracker.com/wp-content/themes/paddock/style.css?nc=$RANDOM" | grep -m1 "^Version:"
   ```

2. Build the zip. Git does not keep it.

   ```bash
   rm -f wp-theme/paddock.zip && /c/Windows/System32/tar.exe -a -c -f wp-theme/paddock.zip -C wp-theme paddock
   ```

3. In WordPress open "Themes", https://paddock-tracker.com/wp-admin/themes.php, and press "Add Theme". On "Add Themes" press "Upload Theme".
4. Under "Theme zip file" choose `wp-theme/paddock.zip`, then press "Install Now".
5. WordPress shows a screen comparing the installed theme with the uploaded one. Press "Replace installed with uploaded". Without it the old theme stays, as at 0.1.10 and 0.1.17.
6. Run step 1's second command again. It shows the new number. So does WordPress: https://paddock-tracker.com/wp-admin/themes.php?theme=paddock opens Paddock's details, which read "Active Theme" and "Version:" with the number.
7. Publish the pages the change touches: "Publish pages from this computer" when no new data is needed, otherwise "Publish pages: a run on GitHub".
8. Work through the change's "Test after upload" list in `docs/pull-requests.md`, on a laptop and a phone, Day and Night.

*From: `docs/HANDOFF.md`, "A theme upload can leave the old version active" and "Build the theme zip"; `docs/pull-requests.md`, "Test after upload"; the two WordPress screens, read signed in on 18 November 2026.*

## A season's end: the champion's line

**When:** a series' last round has run and its champion is official.

**What the site reads:** the season's line in `content/series/<slug>/champions.json`, and the season's story in `content/series/<slug>/champion-notes.json`. The series list's card reads "2026 champion: …" from the line, and a series' Champions page lists it with its story (Formula 1's today).

**Last done:** never by hand. The 2026 lines on `next` were written in pull requests by Claude sessions, the facts read on each series' own site; the last six (Formula 1, Formula 2, MotoGP, NASCAR Cup, the NLS and WRC) in #1216, merged on 7 December 2026 and on the site the same day, by run 47808796316 and two publishes from the desk's computer. Step 1's command was run on 18 November 2026.

1. List the series whose calendar is over, and what each still lacks.

   ```bash
   node -e '
   const fs = require("fs");
   const today = new Date().toISOString().slice(0, 10);
   const read = (file) => (fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : null);
   for (const slug of fs.readdirSync("content/series")) {
     const dir = "content/series/" + slug + "/";
     const meta = read(dir + "meta.json");
     const rounds = read(dir + "rounds.json");
     if (meta === null || rounds === null) continue;
     const last = rounds.rounds.map((r) => r.endDate || r.startDate).sort().pop();
     if (last >= today) continue;
     const line = (read(dir + "champions.json") || []).some((c) => c.year === meta.season);
     const note = Boolean((read(dir + "champion-notes.json") || {})[meta.season]);
     console.log(slug, "| last round ended", last, "| line:", line ? "yes" : "NO", "| note:", note ? "yes" : "NO");
   }'
   ```

   "Ended" means the last round in `rounds.json` has passed. It does not say the title is official.
2. Read the champion on the series' own site: the driver or the crew, the team, and the teams' or makes' champion.
3. In `champions.json` add the season's line, shaped as the line above it in the same file. Formula 3's for 2026: `{"year":2026,"driver":"Ugo Ugochukwu","constructor":"Campos Racing","constructorChampion":"Campos Racing"}`. Formula 1's lines also carry the points, the wins and the runner-up.
4. In `champion-notes.json` add the season under its year: `clinched` (the race, the place, the date) and `note` (how it was won). Check every claim against the series' own report.
5. Follow "Ship a change to a file under `content/`".
6. Publish the series' path if it has pages on the site. Any series' path also rewrites the series list.
7. Formula 1 only, after its last race: the title race page, by the four steps at the top of `scripts/fetch-title-race.mts`. The operator approves its turning points before they publish.

*From: `scripts/wp-publish.mts` ("the season's champion as champions.json writes it"); `lib/series-content.ts` (`loadCuratedChampions`, `loadChampionNotes`); `scripts/fetch-title-race.mts`; the ledger, O30; the series list as rendered on 18 November 2026.*

## A new season (not ready by hand)

**When:** a series publishes its next season's calendar. One date is on record: Formula E's season 13 opens on 16 January 2027 in Mexico City (`docs/HANDOFF.md`). The other series' first dates of 2027 are not listed here.

**Last done:** never. The WordPress publisher was built during the 2026 season.

**Two things come first, both a developer's work.**

- The year also sits in the code. Two lines hold one year for every series at once: `HEALTH_SEASON` in `lib/standings-health.ts` and `RESULTS_HEALTH_SEASON` in `lib/results-health.ts`. The standings of MotoGP, WorldSBK and GT World and the results of Formula 2, Formula 3, MotoGP, WorldSBK and WRC are asked for that year, whatever each series' own file says. And eight fetcher files name 2026 themselves, as a season's address or as a default: `lib/standings/dtm.ts`, `lib/standings/gt-world.ts`, `lib/standings/nascar-cup.ts`, `lib/standings/wrc.ts`, `lib/results/indycar.ts` (with each event's date), `lib/results/nascar-cup.ts`, `lib/results/nls.ts` and `lib/results/wrc.ts`.
- The season chooser on the series pages, set aside on 17 November 2026 to be drawn before the 2027 seasons. What a change of `season` does to a series' 2026 pages has not been tried.

**What holds the year, as read on 18 November 2026.** The first walk will find what this list misses.

| Where | What it holds | Changed |
|---|---|---|
| `content/series/<slug>/meta.json` | `season`, the year, and `seasonPage`, the name of the season's Wikipedia page. Formula E's `season` is the year its season ends. | by hand |
| `content/series/<slug>/rounds.json` | `season`, each round's number, name, first and last day, and the rounds called off (`cancelledRounds`) | by hand |
| `content/series/<slug>/sessions.json` | `season`, and the session times written by hand, as IndyCar's and NASCAR's practice and qualifying are | by hand |
| `content/series/imsa/alkamel-rounds.json` | `season`, and each round's file addresses on imsa.results.alkamelcloud.com. Since #1205, IMSA's standings also find their points files from its newest round. | by hand |
| `content/series/wec/fiawec-races.json` | `season`, each round's race number on fiawec.com, and the three classes' numbers | by hand |
| `content/series/gt-world/event-rounds.json` | `season`, and each round's venue name | by hand |
| `content/series/wrc/stage-results.json` | `season` | by hand |
| `lib/standings-health.ts`, `lib/results-health.ts` and the eight fetcher files above | the year in the code | a code change |
| Follows from `season` by itself | the pages' addresses (`/series/<slug>/<season>/round-<n>/`), NASCAR's feed folder, Formula E's season number, DTM's results folder | nothing to do |

*From: every `.json` under `content/series/` with `season` at its top, listed on 18 November 2026; `scripts/wp-publish.mts` (`seasonOf`, `runStandingsHealth()`, `runResultsHealth()`, `nascarFamilyB`, `formulaEFamilyB`, `DTM_RESULTS`); `lib/wp/render.ts` (`seasonPath`, `weekendPath`); the ledger's changes of 17 November 2026; `IDEAS.md`, 14 and 18 November 2026; the fetchers under `lib/standings/` and `lib/results/`, searched for 2026 on 19 November 2026.*

## A session that ended with no results

**When:** a Formula 1 session has ended and the series' own site lists no results for it, as when no driver set a lap time. A session that never started is called off: that is the round's `calledOff`, written the same way.

**What the site reads:** the round's `noResults` in `content/series/f1/rounds.json`. Without that line, once a later session of the weekend has results, the session reads "not stored" in the weekend's row of boxes and "No results are stored for this session." on its own page. The site never says "no results" by itself, because results a run failed to fetch look the same to it. So "not stored" on a session that has ended is the sign to look: if the series' own site lists results for it, a later publish run fetches them; if it lists none, write the line.

**Last done:** by a Claude session on 23 November 2026, for the first practice of the Las Vegas Grand Prix (pull request #1206). Never by hand.

1. Read what happened on the FIA's site or the series' own, and keep the page's address.
2. In `content/series/f1/rounds.json`, on the round's entry, add the line. Las Vegas's reads:

   ```json
   "noResults": [{ "session": "Practice 1", "note": "It ran in the rain and no driver set a lap time", "source": "https://www.fia.com/news/f1-rain-limits-running-opening-practice-las-vegas-grand-prix" }]
   ```

   `session` is the session's name as the weekend's page writes it. Capitals do not matter, but a name the page does not have ("FP1") does nothing. `note` is the reason with no full stop: the page adds ": no results are available for this session." `source` starts with `https://`, or the line is ignored.
3. Follow "Ship a change to a file under `content/`".
4. Publish `/series/f1/`.

*From: `lib/wp/weekend.ts` (`sessionState`, `sessionPage`); `lib/wp/render.ts` (`calledOffOf`); `scripts/wp-publish.mts` (`calendarRounds`); the note of pull request #1206's session, 24 November 2026.*

## After each Nordschleife race: the result from the official sheets

**When:** an NLS race day has run and the organisers have put its result sheets online. Once a year, the same after the 24 Hours Nürburgring. Again whenever a sheet is printed again (step 10).

**What the site reads:** each race's entry, in the list under its year, in `content/series/nls/race-results.json`, and the 24 Hours' in `content/series/adac-ravenol-24h/race-results.json`: the first ten overall, each class's winner, the cars disqualified and why, each class's pole, and the addresses of the sheets. No source is fetched for these two series: what the files say is what readers see. A day called off, or a race stopped with no result, is a line on the round in `rounds.json` instead (step 6).

**Last done:** never by hand. The 2026 entries (the NLS's rounds 2, 3 and 5 to 10, and the 24 Hours) were written from the organisers' sheets by a Claude session in pull request #1220, merged into `next` on 9 December 2026 and on the site since 16 December 2026. The addresses in step 2 and the commands in steps 7 and 10 were checked on 16 December 2026. Step 10 was first followed on 16 December 2026, by the desk session: the 24 Hours' final result and result by class, printed again on 29 November at new addresses, moved in pull request #1223, merged into `next` and on the site the same day.

1. Start a branch of your own: "Ship a change to a file under `content/`", step 1.
2. Find the race's sheets. Both sites' `robots.txt` allow the folders named here.
   - **The NLS.** The organisers' "Result archives" page, https://www.nuerburgring-langstrecken-serie.de/language/en/result-archives/, links every sheet of the season. A sheet's address is a day and a letter: `https://www.nuerburgring-langstrecken-serie.de/wp-content/uploads/ergebnisse/2026-10-10r.pdf`. The site reads four letters: `r`, the result overall; `k`, the result by class; `t`, qualifying; and `tq`, Top Qualifying, on the days it is held (NLS5 in 2026). The folder's other letters are sheets the site does not read. The day in the address can be the day before the race: NLS8 and NLS9 ran on 12 and 13 September 2026, and their results are `2026-09-11r.pdf` and `2026-09-12r.pdf`. A sheet's first line names its race ("65. ADAC Reinoldus-Langstreckenrennen"): match it with the round's `name` in `content/series/nls/rounds.json`.
   - **The 24 Hours.** The organisers' results page, https://www.24h-rennen.de/en/results/, links every sheet of the year's race. The site reads three: the final result (`39_24h_Race_Result_Final_Amended.pdf` in 2026, printed again on 29 November after the first print, `39_24h_Race_Result_Final.pdf`), the final result by class (`40_24h_Race_Result_Class_Final_Amended.pdf`, likewise) and Top Qualifying 3, the shootout for pole (`09_24h_TopQ3_Result_Final.pdf`). In 2026 they sit in the folder `https://www.24h-rennen.de/wp-content/uploads/ergebnisse/2026-ADAC-RAVENOL-24h-Nuerburgring/`. The numbers and the folder can change from one year to the next: go by each sheet's title.
3. Read the day each sheet was printed, at its foot: "Gedruckt : 13.9.2026 - 8:04" on the NLS's sheets, which are in German, and "Printed: 29.11.2026 - 9:37" on the 24 Hours' amended final result. The result's day goes into `printed`, written `2026-09-13`.
4. Add the race's entry to the list under its year, in the order of the rounds, shaped as the entry before it in the same file. Its parts:
   - `round`: the round's number in `rounds.json` (the 24 Hours' is 1).
   - `sources`: `result` (the `r` sheet's address), `classes` (`k`), `qualifying` (`t`), `topQualifying` (`tq`, where it was held) and `printed` (step 3). `"provisional": true` only when the result is headed provisional and no final one was published (NLS5 in 2026). The 24 Hours' also has `sessions`, the address of its results page.
   - `started` and `classified`: the numbers at the top of the result, "Gestartet : 131" and "Gewertet : 99" on the NLS's, "Started: 159" and "Classified: 110" on the 24 Hours'.
   - `overall`: the first ten cars of the result, or every classified car when fewer than ten were. Each car has `pos`, `car` (its number, in quotes), `class`, `model`, `entrant` (the sheet's `B:` or `E:` line), `sponsor` (its `S:` line, where there is one) and `crew`, each driver as "Surname, First" in the sheet's order. The winner also has `laps` and `time` (`"4:05:52.852"`); every other car has its `gap` instead, without the plus: `"1.168"`, `"1:05.210"`, `"1 lap"`, `"3 laps"`.
   - `winners`: from the result by class, one for each class with a classified car: the car as above, `cars` (how many started in the class) and `pos` (its place overall).
   - `disqualified`, only when a car was: the car as above, `laps`, `across` (its place across the line, when it took the flag), and `why` with `source` (the organisers' page that says why), both or neither.
   - `poles`: each class's best lap in qualifying, the car as above and `time` (`"8:11.123"`). A class whose best lap came in Top Qualifying has `"from": "topQualifying"`.
   - A driver the result marks DSQ, DNC or DNS: `"marked": { "Hartog, Loek": "DNC" }` on the car, the name as `crew` holds it.
   - The 24 Hours also has `top`, the order of Top Qualifying 3: each car as above, with `pos` and `time`.
   - `headline`, only where the organisers' report says it: the words the race's strip adds after the winner, with the report's address as `source` ("Mercedes-AMG’s first since 2016" for the 24 Hours of 2026).
5. Write each name by the rule at the top of `lib/wp/nordschleife.ts`. In short: a driver has one spelling on every page, the fullest any sheet prints, and a misprint is read as the other sheets print the name; a name the sheet puts in quotes is the name the driver races under. A team is written without its company form ("GmbH", "GmbH & Co. KG"), a club's registered name whole ("MSC Sinzig e.V. im ADAC"), and in the team's own capitals ("BLACK FALCON" is "Black Falcon"). A class is written as the result by class names it. Before writing a driver, look for the spelling the site already prints:

   ```bash
   grep -rn "Küpper" content/series/nls/ content/series/adac-ravenol-24h/
   ```

6. A day called off, or a race stopped with no result, has no entry in `race-results.json`. Add a line to the round in `rounds.json` instead, shaped as NLS1's and NLS4's of 2026 in `content/series/nls/rounds.json`: `calledOff` for a session that never ran, `noResults` for one that ran and has no result. `session` is the session's name as the timetable writes it, with its brackets ("Race 4h (NLS4 ADAC 24h Qualifiers — Saturday evening)"). One line must name the race itself, a name that reads as a race outside its brackets; then the round's page shows every line under "Called off" or "No result", and without it none. `note` is the organisers' words; the page ends it with a full stop and a "Source" link. `source` is the organisers' page and starts with `https://`, or the line is ignored.
7. Check the files.

   ```bash
   npx vitest run lib/wp/nordschleife.test.ts
   ```

   It ended `Tests  45 passed (45)` on 16 December 2026. It reads both files and makes every check the pages make: the places run from 1, ten of them unless fewer cars were classified; no gap is smaller than the one ahead; each class has one winner, the first car of its class overall and never placed beyond the classified; the classes hold no more cars than started; a disqualified car appears once and is never placed; each class has one pole, its sheet in `sources`; every address starts with `https://`; every day is written `2026-09-13`. The first value it cannot read stops it, named by file, race and field: `content/series/nls/race-results.json, 2026 race 1 (round 2), overall 2: holds "gapp"`.
8. Read the entry against the sheets once more, car by car. Step 7 catches a value that cannot be right, not a number copied wrongly.
9. Go on with "Ship a change to a file under `content/`" from its step 3. Its dry run takes the path `/series/nls/` (the 24 Hours': `/series/adac-ravenol-24h/`), and a race whose round is not in `rounds.json` stops it there: "round 11 is not in rounds.json". After the merge, publish the same path by "Publish pages from this computer", then open the race's page:
   - the NLS: `https://paddock-tracker.com/series/nls/<year>/round-<n>/`. Its strip names the winner, as round 10's of 2026: "#17 Dunlop Motorsport (Nico Menzel, Sven Müller) won by 37.691 s". On https://paddock-tracker.com/series/nls/results/ the newest race is open and ends "The official result (PDF), every car →".
   - the 24 Hours: `https://paddock-tracker.com/series/adac-ravenol-24h/<year>/`. Its strip, in 2026: "#80 Mercedes-AMG Team RAVENOL won (Engel, Stolz, Schiller, Martin), Mercedes-AMG’s first since 2016".
10. A sheet printed again. The organisers print a sheet again at times, weeks or months later and with no notice: NLS9's and NLS10's results were printed again on 4 November 2026 at the same addresses, and the 24 Hours' final result on 29 November 2026 at a new one, `39_24h_Race_Result_Final_Amended.pdf`, online since 8 December. This lists every sheet in the two files that the organisers' site has changed since the day its entry was printed, and every address that no longer answers:

    ```bash
    node -e '
    const fs = require("fs");
    (async () => {
      for (const slug of ["nls", "adac-ravenol-24h"]) {
        const file = JSON.parse(fs.readFileSync("content/series/" + slug + "/race-results.json", "utf8"));
        for (const [year, races] of Object.entries(file)) for (const race of races) for (const key of ["result", "classes", "qualifying", "topQualifying"]) {
          const url = race.sources[key];
          if (!url) continue;
          const res = await fetch(url, { method: "HEAD" });
          const changed = new Date(res.headers.get("last-modified") || 0).toISOString().slice(0, 10);
          if (res.status !== 200 || changed > race.sources.printed) console.log(slug, year, "round", race.round, key, "| printed", race.sources.printed, "| on the server since", changed, "| answer", res.status);
        }
      }
    })();'
    ```

    For each line, open the sheet and read the day at its foot. The same day as `printed`: nothing changed. On 16 December 2026 it listed four sheets, all printed on their entries' day: NLS3's two were put online the next day, the 24 Hours' five days later. A later day: the sheet was printed again. Read it against the entry line by line, correct what changed, set `printed` to the new day, then steps 7 to 9.

    It cannot see a sheet printed again at a new address. The stewards can rule weeks after the 24 Hours (they disqualified #84 on 12 June 2026, almost four weeks after the race): before each publish of its pages, look on its results page for a newer sheet of the race, such as one with "Amended" in its name.
11. A new year. A race's round must be in `rounds.json` for its year, which is "A new season" (not ready by hand). Until the year's first race is written in, the run on GitHub keeps the results it stored, and its log reads `results nls STALE (no curated race)`.

*From: `lib/wp/nordschleife.ts` (its opening comment on names, `NordRace` and the shapes above it, `raceResultsOf`, `nordschleifeRounds`, `offSection`); `lib/wp/render.ts` (`calledOffOf`, `sessionKind`); `lib/wp/series.ts` (`raceOff`); `scripts/wp-publish.mts` ("Family D (O37)", `curatedRaces`); `lib/wp/health.ts` (`decideFeed`); the hand-over of family D's session, 9 December 2026 ("Curation after each race"); both organisers' sites, their `robots.txt` and the sheets named here, read on 16 December 2026; the dry run of 16 December 2026.*

## Ship a change to a file under `content/`

**When:** a fact no source carries has changed: a champion's line, a note, a round called off, a timetable written by hand.

**Last done:** never by hand. It is the path every merged change has taken, with a Claude session at the keyboard. Step 5's three checks were run as written on 19 November 2026, on `next`'s code: all three passed.

1. Start from `next` as it is on GitHub, on a branch of your own.

   ```bash
   git switch next
   ```

   ```bash
   git pull
   ```

   ```bash
   git switch -c content/<what-changes>
   ```

2. Check the fact against its primary source, then edit the file.
3. Build the content bundle. Without it the change shows nowhere.

   ```bash
   npx tsx scripts/bundle-content.mts
   ```

4. Look at the result: the dry run of "Publish pages from this computer", step 3, with the series' path. For a timetable edit in `sessions.json`, use a fetching dry run instead: `--from-ref` reads the old stored calendar and cannot verify the changed times. For Formula 2 (replace `f2` with the series' slug):

   ```bash
   MSYS_NO_PATHCONV=1 npx tsx scripts/wp-publish.mts --dry-run --out out/wp-pages --only /calendar/,/series/f2/
   ```

   Check that the log reads `calendar f2 OK` and that the rendered Calendar and weekend pages show the edited times. A STALE calendar does not verify the edit; resolve that before proceeding.
5. Run the checks. Lint ends with 0 errors and 2 known warnings.

   ```bash
   npx tsc --noEmit
   ```

   ```bash
   npm run lint
   ```

   ```bash
   npm test
   ```

6. Add what every pull request carries: the next free version in `package.json` and both version fields in `package-lock.json` (the top-level `version` and `packages[""].version`), an entry in `CHANGELOG.md`, words for readers in `RELEASES.md`, and the pull request's own entry in `docs/pull-requests.md`.
7. Commit, push the branch and open the pull request into `next`.

   ```bash
   git push -u origin HEAD
   ```

   ```bash
   gh pr create --base next
   ```

8. After its review, squash-merge it into `next`. Never into `main`.
9. Publish the series' path. For a timetable edit in `sessions.json`, first follow "Publish pages: a run on GitHub" with `only=/calendar/,/series/<slug>/` on the merged `next`: that fetching run updates `paddock-data` and publishes the changed timetable. Check its `calendar <slug> OK` line and the edited times on the site; a STALE calendar keeps the old times. Before any later publish from stored data, run `git fetch origin paddock-data` so `--from-ref origin/paddock-data` reads that run's calendar.

*From: `CLAUDE.md`, "Laws" and "Landmines"; `docs/pull-requests.md`, its opening lines.*

## Not written yet

Tasks with no entry, and what each waits for.

| Task | Where it stands |
|---|---|
| A weekend's story; a mark on a session called off, late or moved | Waits for the control room in WordPress (the ledger, O26). A round called off is a line in `rounds.json` today (`cancelledRounds`). |
| After each rally: the result from the official sheet | Waits for the rally pages (the ledger, O36), which are done only when this entry is written. |
| A source that stops answering | Nothing by hand: its pages keep the last data. Who is told, and after how many days, is not decided. When the source has changed its pages, the repair is a code change. |
| The note "wp-publish is failing" | The note's own text names the causes. An entry follows the first one worked through by hand. |
| A new application password for the publisher | Never by hand: a new one made in WordPress, then saved on GitHub as the secret `WP_APP_PASSWORD` and in `.env.wp`. |
| After a quiet winter: is the job still on? | GitHub turns a timed job off after 60 days without activity in the repository. It matters once the timetable is back on. |
| Getting posts back from the weekly copy | Never by hand: the copy is JSON under `backup/` on `paddock-data`, made on Sundays by `wp-backup.yml`. |

*From: `IDEAS.md`, the operator's list of 22 October 2026 and the desk's lines of 18 November 2026; the ledger, O19, O26 and O36; the two workflow files.*

## Still needs Claude

The operator, 22 October 2026: a runbook "with each task that still needs Claude listed and closed one by one".

1. **Every publish run and every theme zip** is made by the desk session, on the operator's word. Closed when the operator has followed the first three entries once, or when the timetable is back on.
2. **The timetable** is off, and it names `/calendar/` and `/series/f1/` only. Since 24 November 2026 it is switched on for one race weekend at a time, on the operator's word ("The job's timetable for a race weekend"). Closed by the plan's pass 3: the timetable back on for good, with each family's paths added.
3. **The facts no source carries** (a champion, a note, a round called off, a timetable, a team's colour, a Nordschleife race's result) are read, checked and written into files by Claude sessions. Closed by the control room in WordPress (the ledger, O26), or by "Ship a change to a file under `content/`" followed once by hand.
4. **The review before a merge** is read by a Sonnet reader. Not decided for the time after.
5. **A new season** needs the year changed in ten files of code and the season chooser built: see "A new season".
6. **A source that changes its pages or its key** is a code change, at any time: a developer's work, with or without an AI.

*From: `IDEAS.md`, 22 October 2026; `docs/HANDOFF.md`, "The desk builds nothing"; `.github/workflows/wp-publish.yml` (`ONLY`); `CLAUDE.md`, rule 6 and "Content is rule one"; `docs/HANDOFF.md`, "pass 3".*

## Keeping this file true

An entry is added or corrected in the same pull request as the change that makes it true: "A slot that adds a recurring task is done only when its by-hand path is written" (`docs/plan/rules.md`, section 12).
