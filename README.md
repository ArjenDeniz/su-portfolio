# Portfolio

Personal portfolio site — projects, writing, and CV.

Built with [Nuxt 4](https://nuxt.com), content managed in
[Storyblok](https://www.storyblok.com), deployed on
[Vercel](https://vercel.com).

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Nuxt 4 |
| Content | Storyblok (headless) |
| Rendering | ISR — static-served, self-refreshing on a TTL |
| i18n | `@nuxtjs/i18n` — English + German |
| Images | `@nuxt/image` |
| Hosting | Vercel, deploys on push to `main` |

## Local setup

```bash
npm install
cp .env.example .env   # then fill in the Storyblok tokens
npm run dev
```

The site runs at `http://localhost:3000`.

## Environment variables

| Variable | Scope | Purpose |
| --- | --- | --- |
| `NUXT_STORYBLOK_PUBLIC_TOKEN` | public | Reads published content |
| `NUXT_STORYBLOK_PREVIEW_TOKEN` | server only | Draft content for `/preview` |
| `NUXT_PUBLIC_SITE_URL` | public | Canonical origin for SEO |

No tokens are committed. Set real values in `.env` locally and in the Vercel
project settings for deployments.

## How content works

Content lives in Storyblok, not in this repo. Publishing there updates the live
site on its own — pages regenerate on a TTL, so no rebuild or webhook is needed.

A page body is a list of **blocks**, each rendered by a Vue component in
`storyblok/`:

| Block | Renders |
| --- | --- |
| `markdown` | Prose, via MDC — supports code blocks and maths |
| `figure` | Optimised image with a caption |
| `video` | Looping muted video (Storyblok asset or external URL) |
| `viz` | A hand-built d3 visualisation from `app/components/viz/` |
| `compare` | Before/after slider |

Visualisations are code, not content: adding one means adding a Vue component
to this repo, then selecting it by name in Storyblok.

## Commands

```bash
npm run dev       # dev server
npm run build     # production build (required for ISR; do not use generate)
npm run preview   # preview the production build locally
```

> `nuxt generate` is intentionally unused — hybrid rendering and ISR are
> unavailable under static generation.

## Licence

This repository is dual-licensed, because the code and the content have
different needs.

| | Licence | Covers |
| --- | --- | --- |
| Code | [MIT](LICENSE) | Nuxt config, Vue components, visualisations, build tooling |
| Content | [CC BY-NC 4.0](LICENSE-CONTENT) | Written posts, project descriptions, CV text, images, video, datasets |

In short: reuse the code freely, including commercially. Reuse the writing and
images with credit, for non-commercial purposes.
