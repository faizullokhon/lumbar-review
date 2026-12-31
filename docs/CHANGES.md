# Version 2: what changed, how to release, how to go back

## Version 1 problems and their fixes

| Problem | Reproduced | Fix | Test |
|---|---|---|---|
| Content was built into the page | Yes | The app ships without any record. A record is a private file that the person imports | Privacy check in every build |
| MRI filter hid other levels | Yes, 1 of 5 shown | The level lives in the address, and the table always lists all five | `regressions.spec.ts` |
| Old relative dates ("one week ago") | Yes | Every history entry carries its own date. The old review is archived with its date on top | Manual |
| A planned check date could pass unnoticed | Yes | Old reviews raise a note on Today until a visit is recorded | Manual |
| No `vercel.json`, first deploy failed on the output folder | Yes, from the build log | Build, folder and headers are in `vercel.json` | Deployment |
| No automatic checks | Yes | Types, unit tests, build, privacy, five browser profiles | `ci.yml` |
| Dark mode ignored the device | Yes | Follows the device, with a manual choice | `regressions.spec.ts` |
| Incomplete address for one reference | New finding, it redirects | Corrected | Content test |
| Reference text overstated in places | New finding | See `research/references.md` | Content test |
| Low contrast and unnamed buttons | New finding | New design system | Accessibility tests |

## Release

1. Merge the pull request. Vercel builds `main` with `vercel.json`.
2. **Turn off GitHub Pages first** (Settings, Pages). Pages serves raw files from `main`, and version 2 needs a build, so the Pages address would show an empty page. Turning Pages off removes that address.
3. Open the production address, check that the welcome screen appears, and import your own file.

## Go back

- **Fast:** Vercel, Deployments, open the version 1 deployment, Instant Rollback. Prefer fixing forward: version 2 does not read version 1 content.
- **In code:** revert the merge commit. Records on devices are not affected.
- After a rollback Vercel stops publishing new pushes automatically until you promote a deployment again.
