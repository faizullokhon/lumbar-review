# Test report, version 2

31 December 2026. Every line below was run. What was not run is listed at the end.

## Automatic checks

| Check | Result |
|---|---|
| Types and build | Pass |
| Unit tests | 65 of 65 (71 of 71 since the quick tour was added) |
| Privacy check on the build and on the repository | Pass |
| Dependency audit | No known vulnerabilities |
| Browser tests on GitHub: Chromium, Firefox, WebKit, Android-size and iPhone-size profiles | See the pull request for the latest run |

The browser tests cover 39 pages for script errors, sideways scroll and automated accessibility rules in light and dark, plus these journeys: a shift across midnight, early finish, day off, snooze and meeting mode, encrypted and plain backups, damaged files, warning signs, the exercise lock, a full session, dark mode, hiding the screen, and no contact with other sites until play is pressed.

## Quick tour, added 1 January 2027

On a desktop and a phone profile: all six steps point at something visible and the card never covers it, the card stays on screen, the main button has the keyboard focus, a reload in the middle does not bring the tour back, Esc and Skip close it, Settings replays it, clearing the samples does not repeat it, and automated accessibility rules pass on every step in light and dark. Looked at by eye with sample data in English and Russian at five screen sizes. On a phone held sideways the card covers part of the first two highlighted areas, because there is no room beside them.

Fixed at the same time: in the morning the shift card said "Day off" although a shift was planned for that evening, and the first two hour labels touched at some widths.

## Speed and accessibility (Lighthouse, local server with production headers)

| Page | Performance | Accessibility | Best practices | Main content shown |
|---|---|---|---|---|
| Phone, first page | 98 | 100 | 100 | 2.4 to 2.5 s |
| Phone, warning signs | 98 | 100 | 100 | 2.4 s |
| Desktop, first page | 100 | 100 | 100 | 0.6 s |

First load is about 230 KB. Search visibility scores 63 on purpose: the app asks search engines not to list it. Version 1 scored 82 and 88 (phone performance and accessibility), but it was measured without compression, so its speed figure is a little unfair.

Automated accessibility rules find only part of the possible problems.

## Second review

A separate reviewer read the finished code without knowing how it was built, then checked the fixes a second time. It found problems that the first tests had missed. They were fixed, and nearly all now have a test.

| Found | Fix |
|---|---|
| Running the set-up again could replace real entries with samples in one tap | The sample button disappears when the device holds real entries or choices |
| A damaged backup could delete existing entries or stop the app from opening | Every row is checked and a restore is all or nothing |
| One failed read at start-up looked like an empty device | The app refuses to open, keeps the warning signs readable and offers a reload |
| An empty date could make an entry unreadable later | Such an entry is refused, and any hidden entry is reported on screen |
| "Do it now" opened locked exercises | They stay closed until a clinician's approval is recorded |
| "Both legs" and "numb patch" in a check-in did not raise the warning | Both now do |
| One symptom appeared in two warning groups | Each symptom sits in one group |
| A reported warning sign was easy to miss, and editing or undoing an entry could hide it | A sign is recorded when it is ticked. It stays at the top of Today and pauses exercise until the person confirms that it was assessed |
| Two shifts close together were merged | Each has its own record, and a day adds them up |
| Reminders could fire during sleep hours | A shift left open stays silent in sleep hours |
| A check-in after a late finish could land on the next day | It belongs to the shift that just ended |
| Hiding the screen left an open window visible | The clock now covers everything |

The browser tests on GitHub found one more: a change could be lost if the page was reloaded or closed in the same instant, in about 1 of 20 tries under load. Saves now start and finish at once, and 400 further tries lost nothing.

One suggestion was not followed. Weight loss, a lump and night pain stay under "normal appointment", because the NHS back pain page, reopened during this review, lists them there.

The reviewer did not check the last round of fixes. Those are covered by the automatic tests only.

## Not tested

- A real phone, real Safari, a screen reader, or a person with low vision
- Video playback: YouTube refused to play in the test browser, on its own site as well. The player loads in the app
- Notifications on a locked phone. Reminders work only while the app is open
- Medical content and Russian wording by a clinician
