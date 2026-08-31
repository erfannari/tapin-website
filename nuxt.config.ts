export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@nuxt/fonts', '@nuxtjs/i18n'],
  css: ['~/assets/styles/main.scss'],
  fonts: {
    families: [
      {
        name: 'Inter',
        provider: 'google',
        weights: ['400', '500', '600', '700', '800']
      }
    ]
  },
  i18n: {
    defaultLocale: 'fa',
    strategy: 'prefix_except_default',
    baseUrl: 'https://tapin.ir',
    detectBrowserLanguage: false,
    locales: [
      { code: 'fa', language: 'fa-IR', name: 'فارسی', dir: 'rtl', file: 'fa.json' },
      { code: 'en', language: 'en-US', name: 'English', dir: 'ltr', file: 'en.json' }
    ]
  },
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    layoutTransition: { name: 'page', mode: 'out-in' },
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'shortcut icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', href: '/favicon.ico' }
      ],
      meta: [
        { name: 'theme-color', content: '#07090D' }
      ]
    }
  },
  runtimeConfig: {
    public: {
      siteUrl: 'https://tapin.ir',
      panelUrl: 'https://my.tapin.ir/',
      docsUrl: 'https://docs.tapin.ir/'
    }
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/en']
    }
  }
})
