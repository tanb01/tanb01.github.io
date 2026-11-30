import colors from 'vuetify/es5/util/colors'

export default {
  // Global page headers: https://go.nuxtjs.dev/config-head
  head: {
    titleTemplate: '%s | Portfolio',
    title: 'Benjamin Tan',
    htmlAttrs: {
      lang: 'en'
    },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      {
        hid: 'description',
        name: 'description',
        content: 'Benjamin Tan, Consultant CIO Advisory at Capgemini Invent: cybersecurity, post-quantum cryptography and cloud transformation.'
      },
      { name: 'format-detection', content: 'telephone=no' }
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap'
      }
    ]
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: [],

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: true,

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
    // https://go.nuxtjs.dev/vuetify
    '@nuxtjs/vuetify',
    '@nuxtjs/i18n',
  ],

  ssr: false,

  i18n: {
    locales: [{
      code: 'en',
      file: 'en.js'
    },
    {
      code: 'es',
      file: 'es.js'
    },
    {
      code: 'fr',
      file: 'fr.js'
    }],
    lazy: true,
    langDir: '@/lang',
    skipNuxtState: true,
    defaultLocale: 'en',
    vue18n: {
      fallbackLocale: 'en',
    }
  },

  // Vuetify module configuration: https://go.nuxtjs.dev/config-vuetify
  vuetify: {
    customVariables: ['@/assets/variables.scss'],
    treeShake: true,
    theme: {
      dark: true,
      themes: {
        dark: {
          primary: colors.shades.black,
          accent: '#6cb6ff',
          accent2: '#6cb6ff',
          accentDarken: '#6cb6ff',
          secondary: colors.indigo.darken4,
          info: colors.teal.lighten1,
          warning: colors.amber.base,
          error: colors.deepOrange.accent4,
          success: colors.green.accent3,
          darken: colors.grey.lighten3,
          complement: colors.shades.white,
          footer: '#0b5cad'
        },
        light: {
          primary: colors.shades.white,
          accent: '#0b5cad',
          accent2: '#0b5cad',
          accentDarken: '#0b5cad',
          secondary: colors.indigo.darken4,
          info: colors.teal.lighten1,
          warning: colors.amber.base,
          error: colors.deepOrange.accent4,
          success: colors.green.accent3,
          darken: colors.grey.darken4,
          complement: colors.shades.black,
          footer: '#0b5cad'
        }
      }
    }
  },

  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {},
  loading: {
    color: '#6cb6ff',
    height: '5px'
  }
}
