# Storyblok schema

Component schema exported from the Storyblok space via the CLI. These files are
committed on purpose: the content model is reviewable source, and schema
changes show up in diffs.

```bash
npx storyblok pull-components --space <SPACE_ID> --path storyblok
npx storyblok push-components storyblok/components.<SPACE_ID>.json --space <SPACE_ID>
```

Block *components* (Vue) live in `app/storyblok/`, not here.
CLI credentials land in `.storyblok/` and are ignored.
