// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@storyblok/nuxt',
    '@nuxtjs/i18n',
    '@nuxt/image',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
  ],

  runtimeConfig: {
    // Server-only. Draft-content token used by /preview for the Storyblok
    // visual editor. Never exposed to the client.
    storyblokPreviewToken: '',
    public: {
      siteUrl: '',
    },
  },

  storyblok: {
    // Published-content token. Safe to ship; it can only read published content.
    accessToken: process.env.NUXT_STORYBLOK_PUBLIC_TOKEN,
    apiOptions: { region: 'eu' },
    componentsDir: '~/storyblok',
    bridge: true,
  },

  image: {
    // CMS images are transformed by Storyblok's own image service, which is
    // included in the plan. Keeps sharp/IPX out of the build and leaves
    // Vercel's image-optimisation quota untouched.
    // Usage: <NuxtImg provider="storyblok" src="..." />
    storyblok: {
      baseURL: 'https://a.storyblok.com',
    },
  },

  i18n: {
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    locales: [
      { code: 'en', name: 'English', language: 'en-US', file: 'en.json' },
      { code: 'de', name: 'Deutsch', language: 'de-DE', file: 'de.json' },
    ],
    lazy: true,
    // Deliberately off: auto-detection forces a per-request redirect, which
    // defeats CDN caching under ISR. Language is switched explicitly instead.
    detectBrowserLanguage: false,
  },

  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL,
  },

  routeRules: {
    // Content refreshes itself on a TTL, so publishing in Storyblok needs no
    // deploy webhook and burns no build. Requires `nuxt build` (NOT `generate`)
    // with the Vercel preset -- hybrid rendering is unavailable under generate.
    '/**': { isr: 300 },
    // Visual editor needs live draft content, so it must not be cached.
    '/preview/**': { isr: false, robots: false },
  },
})
