// https://nuxt.com/docs/api/configuration/nuxt-config
const SITE_URL = 'https://nw-portfolio-fidy.vercel.app'

export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: { enabled: false },

  runtimeConfig: {
    public: { siteUrl: SITE_URL },
  },

  css: [
    '@fontsource/jetbrains-mono/latin-400.css',
    '@fontsource/jetbrains-mono/latin-500.css',
    '~/assets/styles/portfolio.css',
  ],

  features: {
    inlineStyles: true,
  },

  // the page is static content: prerender it so Vercel serves plain HTML from the CDN
  routeRules: {
    '/': { prerender: true },
    '/img/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    '/fonts/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      link: [
        { rel: 'preload', href: '/fonts/bricolage-latin.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
        { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
        { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
        { rel: 'canonical', href: `${SITE_URL}/` },
      ],
      meta: [
        { name: 'theme-color', content: '#07090f' },
        { name: 'google-site-verification', content: 'mL53Meb8ZfFm43sHYA36eqaivvJJ84sH8KJbWMqHlhI' },
      ],
    },
  },
})
