# Architecture and privacy

## Decision: local-first, public code, private data on the device

| | A. Local-first (chosen) | B. Account with a database | C. Public guide, private data elsewhere |
|---|---|---|---|
| Where records live | One browser on one device | A server you must secure | A separate private store |
| Who could read them | Anyone using the unlocked device | Also the host, and an attacker who breaks in | Depends on the store |
| Works offline | Yes | Partly | Guide only |
| Sync between phone and laptop | Manual, by encrypted backup | Automatic | None |
| Cost | Free | Free tier at first, upkeep forever | Free |
| Main risk | Losing the browser data without a backup | A leak or a wrong access rule | Two things to maintain |

One person uses this app, so a server would add risk and upkeep for one benefit: sync. Version 2 is A, with C as a side effect: the code and guide can be public because the record is a file the person imports. If sync becomes important, add B later with end-to-end encryption, reusing the sealed backup format.

## How it is built

- Vite, React and TypeScript, output as static files. Runtime dependencies: `react`, `idb`, `lucide-react`, and `three` (loaded only for the 3D view).
- **Storage:** IndexedDB, one table per kind of entry. `src/lib/db.ts` has versioned upgrades.
- **Addresses:** page names sit after `#`, so browsers never send them to the host.
- **Shift engine:** `src/lib/shift.ts` is pure code. A shift is identified by the date it starts, all arithmetic is in absolute time, and wall-clock times are resolved in the chosen time zone. A computer set to another country does not move the shift.
- **Reminders** count from the last time the person moved, so missed ones never pile up.
- **Offline:** the service worker is generated at build time and caches only the app's own files.

## Privacy and security

| Area | Measure |
|---|---|
| Records | IndexedDB only. No network code for user data exists |
| Third parties | None by default. YouTube is contacted after pressing play, through youtube-nocookie.com, without a referrer |
| Search engines | `X-Robots-Tag`, meta robots and robots.txt. These are requests, not access control |
| Browser policy | Content Security Policy starting from `default-src 'none'`, no framing, no camera, microphone or location |
| Imports | Checked field by field. Damaged rows are left out and counted. Archived text is rendered as elements, never as HTML |
| Exports | JSON, CSV with formula protection, and backups encrypted with AES-256-GCM (PBKDF2, 600,000 rounds) |
| Office use | Blur mode, a clock screen on Alt+H, neutral page title and neutral notifications |
| Builds | `scripts/privacy-check.mjs` stops the build if a record, scan or version 1 data file is present |

**What this does not protect against:** someone using the unlocked device, malware or browser extensions, and browser storage being cleared. Blur mode is not a lock.

## Known limits

- Reminders work only while the app is running. No website can promise an alarm after its tab is closed.
- Safari may clear storage of sites unused for weeks unless the app is on the Home Screen.
- Sitting time is an estimate from the sit/stand switch and logged breaks.
