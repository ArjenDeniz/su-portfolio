# Storyblok schema

Component schema exported from the Storyblok space via the CLI. These files are
committed on purpose: the content model is reviewable source, and schema
changes show up in diffs.

Space: `Su-Portfolio` (id `294866556994741`, region `eu-central-1`).

```bash
npm run sb:pull     # space  -> storyblok/components/<SPACE_ID>/components.json
npm run sb:push     # local  -> space
npm run sb:types    # schema -> storyblok/types/**/*.d.ts
```

The space ID is baked into those scripts in `package.json`, so no flags needed.
Authentication comes from `~/.storyblok/credentials.json` (`storyblok login`),
not from `.env` -- the CLI does not read `.env`.

`storyblok/logs/` is CLI run output and is git-ignored.

Block *components* (Vue) live in `app/storyblok/`, not here.
