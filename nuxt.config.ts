// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/ui',
    '@nuxt/content',
    '@vueuse/nuxt',
    'nuxt-og-image',
    'motion-v/nuxt',
    '@pinia/colada-nuxt',
    '@pinia/nuxt'
  ],

  imports: {
    dirs: ['stores']
  },

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    openaiKey: process.env.OPENAI_API_KEY,
    public: {
      apiBizhare: 'http://sandbox.bizharedev.id:17001'
    }
  },

  compatibilityDate: '2024-11-01',

  nitro: {
    prerender: {
      routes: [
        '/'
      ],
      crawlLinks: true
    }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  icon: {
    mode: 'svg',
    provider: 'server',
    fallbackToApi: false,
    collections: ['lucide', 'simple-icons'],
    serverBundle: {
      collections: ['lucide', 'simple-icons']
    },
    clientBundle: {
      icons: [
        'lucide:arrow-right',
        'lucide:check-circle',
        'lucide:chevron-left',
        'lucide:file-text',
        'lucide:folder',
        'lucide:home',
        'lucide:mail',
        'lucide:mail-plus',
        'lucide:moon',
        'lucide:plus',
        'lucide:search',
        'lucide:sun',
        'lucide:user',
        'simple-icons:github',
        'simple-icons:linkedin',
        'simple-icons:nextdotjs',
        'simple-icons:nuxtdotjs',
        'simple-icons:vuedotjs'
      ]
    }
  },
  pinia: {
    storesDirs: []
  }
})
