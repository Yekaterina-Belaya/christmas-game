const baseURL = process.env.NUXT_APP_BASE_URL || '/'

export default defineNuxtConfig({
  modules: ['@nuxt/eslint', 'nuxt-maska'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // The quiz is a client-only single-page app, so every route can live on a
  // static host. Nitro's GitHub Pages preset adds a 404.html fallback and
  // .nojekyll to .output/public.
  ssr: false,
  nitro: {
    preset: 'github-pages',
  },

  app: {
    baseURL,
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Fig & Fir | A very merry Christmas quiz',
      meta: [
        {
          name: 'description',
          content:
            'A cosy Christmas trivia quiz from Fig & Fir. Eight festive questions, instant answers and a scorecard to share. No sign-up required.',
        },
        { name: 'theme-color', content: '#f8f2e6' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'Fig & Fir | A very merry Christmas quiz' },
        {
          property: 'og:description',
          content: 'Eight festive questions, instant answers and a scorecard to share.',
        },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
    },
  },

  css: ['~/assets/scss/main.scss'],
  typescript: {
    strict: true,
  },
})
