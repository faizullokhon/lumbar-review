# Recommendations

P0 critical, P1 high, P2 medium, P3 optional. Size: S under a day, M a few days, L a week or more. "Done" means in version 2.

| # | P | Problem | Recommendation | Why it helps | Size and risk | Status |
|---|---|---|---|---|---|---|
| 1 | P0 | A health app should not depend on public hosting settings | Keep the repository private if possible and keep records out of every build | Privacy by design, two layers | S | Records done, visibility is the owner's choice |
| 2 | P0 | A scan alone cannot explain symptoms | Lead people towards an examination: strength, reflexes, feeling, leg raise | It is what links a scan to symptoms | S | Prompts done |
| 3 | P0 | Warning signs were one page among twelve | One tap from everywhere, in the check-in and before every session | Faster help | S | Done |
| 4 | P0 | Clinical text has no clinician behind it | Have a physiotherapist or doctor review warnings, locks and exercise text | Catches errors software cannot | M | Open |
| 5 | P1 | Apps assume a day ends at midnight | Track by shift, change the day in the middle of sleep | Numbers match real life | M | Done |
| 6 | P1 | Work laptops run on another country's clock | Ask for the city of the shift and warn when they differ | Reminders at the right hour | S | Done |
| 7 | P1 | Missed reminders pile up and get ignored | Count from the last movement | Less nagging | S | Done |
| 8 | P1 | Back and leg pain mixed together | Score them apart and record how far leg pain reaches | Matters most to a clinician | S | Done |
| 9 | P1 | Data loss when a browser is cleared | Encrypted backup and storage protection request | Keeps months of entries | S | Done |
| 10 | P1 | Backups depend on memory | Remind when the last backup is older than 14 days | Fewer losses | S | Next |
| 11 | P1 | Reports sometimes contradict themselves, for example on the side | Show contradictions on their own and add them to the doctor's questions | Prevents mistakes later | S | Done |
| 12 | P1 | Doctors have two minutes | One printed summary, in Russian or English, sources labelled | Better visit | M | Done |
| 13 | P1 | Fear of "never bend" advice | Replace bans with tolerance and progression | Fear itself limits people | M | Done |
| 14 | P2 | A web app cannot wake a closed phone | Offer calendar files for breaks, or a small native app | Reliable alarms | M to L | Calendar for visits done, breaks next |
| 15 | P2 | No sync between laptop and phone | End-to-end encrypted sync of the sealed backup | One diary | L. Adds a server | Later |
| 16 | P2 | Steps typed by hand | Import Apple Health or Google Health Connect exports | Less typing | M | Later |
| 17 | P2 | Function is hard to see | Rate three personal activities every two weeks | Shows change before pain does | S | Done |
| 18 | P2 | A standard score helps compare | Add Roland-Morris, which is public domain | Known scale for clinicians | M. Russian wording needs checking | Next |
| 19 | P2 | Videos are mostly English and unwatched | Watch each one, add Russian videos | Trust and access | M | Next |
| 20 | P2 | Tajik was requested | Add after a medical translator is found | Poor translation is unsafe | L | Waiting |
| 21 | P2 | Evidence ages | Review twice a year, show the check date | NICE changed in July 2026 | S each | Dates done |
| 22 | P3 | 3D model is generic | Keep it generic and say so | Honest teaching | S | Done |
| 23 | P3 | Requests for a recovery score | Do not build one | No valid formula exists | None | Declined |
| 24 | P3 | Equipment shopping lists | Describe features, not brands | Chairs have weak evidence | S | Done |

## Where the brief was challenged

- **Eighteen pages** became five daily pages, three for your record and seven for reading. Pain tracking, calendar and medicines share one page.
- **Thirty minute breaks** are the default because that gap is tested most. The evidence is moderate at best, so 45 and 60 are one tap away.
- **Time passed is not recovery.** The app asks for an examination and assumes nothing about healing.
- **Medicine advice, risk scores and automatic progression** are left out on purpose.
