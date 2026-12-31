# Lumbar

A private back health companion for people who work nights. It plans movement breaks around a shift that crosses midnight, keeps a short symptom diary, explains lumbar MRI reports in plain words, and prepares a summary for a doctor. English and Russian.

**Your records never leave your device.** There is no account, no server database and no analytics. Version 2 ships only the app and invented sample data.

Not a medical device. It does not diagnose or prescribe. The content has not been reviewed by a clinician.

## Use it

Open the site, choose **Set it up**, or **Look around with sample data**. See [the user guide](docs/USER-GUIDE.md).

## Work on it

Node 22 or newer.

```sh
npm ci
npm run dev          # local development
npm run check        # types, unit tests, build, privacy check
npx playwright install && npm run test:e2e
```

There are no environment variables and no secrets.

| Folder | What is in it |
|---|---|
| `src/lib` | Shift engine, storage, backup, analytics. No interface code |
| `src/content` | All medical and learning text, bilingual, each claim tied to `references.json` |
| `src/components`, `src/pages` | Interface |
| `tests` | Unit tests, browser tests, regression tests for version 1 bugs |
| `docs` | [Architecture and privacy](docs/ARCHITECTURE.md), [changes and rollback](docs/CHANGES.md), [test report](docs/TEST-REPORT.md), [recommendations](docs/RECOMMENDATIONS.md), [research](docs/research) |

## Rules for contributors

1. Never commit a real medical record, backup, scan or personal detail. `npm run privacy` and CI refuse the common cases, and people have to catch the rest.
2. Every medical statement needs a source in `src/content/references.json` and an honest grade.
3. Changing `src/content/warnings.ts` needs the sources re-read and the tests updated.
4. New text goes in both languages. Russian needs a native reader.

Fonts: Golos Text and Literata (SIL Open Font License). Icons: Lucide (ISC). Drawings and the 3D model are original.
