# Reference check for version 2

Date of check: 2026-12-31. Data: `src/content/references.json` (116 sources, 57 from version 1). Graded summary: `src/content/evidence.ts` (36 items).

## What was checked and how

- PubMed records were opened in a browser in batches, in the MEDLINE view. That view shows the full abstract and any erratum, retraction or update notice.
- NICE NG59, the WHO recommendation table, three NHS pages and rmdq.org were opened directly in a browser.
- Other pages were read through a tool that returns an extracted summary. The `note` field says so where it matters.
- `read` says how far each source was read. Most papers were read as abstracts. Full text was opened only where a number needed it.
- `status` is `verified` when the record exists and what we say about it matches what was read. `unconfirmed` means nobody could confirm the content.
- Six sources requested by other workers were read by them and not reopened. Their notes say so.

| Status | Count |
|---|---|
| verified | 106 |
| updated | 1 (NICE NG59) |
| superseded | 1 (AAN 2007 assessment, kept to show it is retired) |
| unconfirmed | 8 |

Unconfirmed: `ods-omega3` (the site refused access), `who-activity-2020` (browser check, not passed), the four Reddit accounts and the Medhouse account (not opened), `mwl-sciatica-leaflet` (exact title unknown).

No retraction was found for any study in the library. Errata listed in PubMed: SPORT imaging 2008 (author name only), SPORT 2014 and Peng 2022 (notice seen, content not opened).

## The four papers the research report could not confirm

All four exist and match what version 1 said about their results.

| Id | PMID | Result of the check |
|---|---|---|
| wfns-conservative-2024 | 38389961 | Three consensus statements confirmed. It gives no recovery times. |
| kilpikoski-2024 | 37605454 | 66 people, 24 months, no clear difference. 29 percent had surgery. |
| lin-2023 | 38137856 | 20 trials, 877 people, treatment of 2 to 6 weeks. 13 trials at high risk of bias, publication bias likely. |
| hoffmann-2025 | 39524003 | 29 studies, conflicting results for vitamins D and B. |

## Corrections to version 1

No trial result quoted in version 1 was found to be wrong. These points were outdated, unsupported or incomplete:

1. **NICE NG59** was labelled "2016/updated 2020". It was last updated on 29 July 2026. Recommendations 1.2.13 (psychological therapy) and 1.2.14 (combined programmes) were withdrawn. References to psychological therapy were removed from 1.1.3 and 1.2.7.
2. **WFNS 2024** was cited for how long sciatica lasts. The paper gives no recovery times. Use ATLAS 2018, Vroomen 1999 and Lequin 2013.
3. **JOSPT 2021** was cited as the source for seven single exercises. The abstract does not support that. Treat it as general background.
4. **Peul 2008:** 44 percent of the wait-first group had surgery within two years. By five years it was 46 percent (Lequin 2013).
5. **Lequin 2013:** the 23 percent figure is a minimum. About 8 percent never recovered.
6. **Hayden 2021** was described as not covering herniation. More exactly, 100 of the 249 trials included some people with leg pain, as long as back pain was the main complaint.
7. **WalkBack 2024:** version 1 did not mention that leg and foot complaints were more common with walking (100 events against 54).
8. **Brinjikji 2015:** the address was incomplete and still redirects. The full address is now used.
9. **NERVES 2021:** the follow-up of about 54 weeks is not in the abstract and was not confirmed.

## Corrections to the research report used for version 2

1. The AAN 2025 paper is a systematic review and contains no recommendations. The Academy lists it as the replacement for the 2007 assessment.
2. The NG59 "update scope" dates from 2019 and led to the 2020 medicines update. It does not announce a new revision.
3. Inversion tables have been studied: one randomised pilot with 24 people (2012) and one non-randomised study with 85 (2021), both from the same team.
4. The review of work breaks covers 8 randomised and 3 non-randomised trials, 10 of them rated high quality.
5. The sit-stand review did report a small average benefit, in people mostly without back pain.
6. Trauma, weight loss and night pain sit in different NHS tiers than the report gave. See the red flag notes.
7. Dark glasses after a night shift: the US safety institute (NIOSH) advises them only when someone else drives.
8. The NHS sciatica exercise page currently names no single exercise.

## Where sources disagree

- **Epidural steroid injections.** AAN 2025: probably helps radicular pain for up to 3 months. BMJ 2025: little to no difference from sham, and a strong recommendation against use in pain of 3 months or longer. NICE: consider for acute and severe sciatica. The populations differ in duration and in body region. The American Academy of Pain Medicine objects to the BMJ methods, mainly on facet, sacroiliac and radiofrequency studies.
- **Psychological programmes.** WHO 2023 says cognitive behavioural therapy, operant therapy and team-based care may be offered. It makes no recommendation on cognitive therapy alone or mindfulness. NICE withdrew its advice, partly because evidence behind it had been retracted. The decision does not name the papers. Cochrane 2025 finds a small effect on pain and none on function.
- **Acupuncture.** One good sham-controlled trial in chronic disc-related sciatica was positive (2024). NICE (2016) says do not offer it. WHO says it may be offered for chronic back pain.
- **Anti-inflammatory medicines in sciatica.** WFNS says they may help. Cochrane 2016 finds no clear pain relief over placebo and more side effects. NICE points to limited evidence of benefit and a risk of harm.
- **Best type of exercise.** A network analysis ranks Pilates, McKenzie and functional restoration first in chronic nonspecific pain. Cochrane finds motor control exercise no better than other exercise. The one McKenzie trial in confirmed sciatica found no advantage.
- **Strength training.** A 2021 review favours back and hip strength work. A 2025 review finds loaded and unloaded exercise comparable.
- **Recovery from leg pain.** Specialist societies quote 70 to 90 percent within weeks to 12 weeks. In UK family practice, 55 percent had clearly less disability at 12 months. The definitions differ.
- **Shrinkage of herniations.** 38 percent for protrusions in Zou 2024. The 60 to 90 percent figure in the WFNS paper covers all types.
- **Sitting.** One review found no link with back pain. An umbrella review found reviews on both sides. The NHS advises against long sitting with sciatica.

## How grades were set

The rule is at the top of `evidence.ts`. A grade describes how well an approach holds up for back pain with possible disc-related leg pain, so evidence from nonspecific back pain alone does not earn "strong". For treatments, "unsupported" refers to the treatment and means it was tested without benefit or guidelines advise against it. The grades are our judgement and are not GRADE ratings from the sources.

## RMDQ licence

Read at rmdq.org: the original and all translations are in the public domain and may be used without permission for any purpose. New translations need no permission, and the site asks for a rigorous translation process. A Russian version is listed on the download page. The site takes no responsibility for the quality of translations, and it does not say whether the Russian version was validated. Scoring: one point per statement that applies, 0 to 24. The site advises against yes and no buttons for each statement. The copy printed in Spine 2000 has an error in item 18.

## What stays uncertain

- None of the studies here looked specifically at young adults with small protrusions, or at back pain in people who sleep during the day.
- The six-hour caffeine figure comes from 12 healthy night sleepers.
- The mattress trial left out people whose pain spreads beyond the back.
- No trial of the McGill exercises as a set for leg pain was found. The study in this library measured muscle activity in 8 healthy men.
- NG59 recommendations after 1.3.5, including those on surgery, were not read in this pass.
- The full WHO guideline text was not read, only the recommendation table and the summary brochure.
