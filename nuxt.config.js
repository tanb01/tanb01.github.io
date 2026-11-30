export default {
  // Pre-render at build time and serve the result as static files (GitHub Pages).
  target: 'static',
  telemetry: false,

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
      { name: 'format-detection', content: 'telephone=no' },
      { name: 'theme-color', content: '#07090d' },
      { name: 'color-scheme', content: 'dark' },
      { hid: 'og:type', property: 'og:type', content: 'website' },
      { hid: 'og:title', property: 'og:title', content: 'Benjamin Tan | Portfolio' }
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
      { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      { rel: 'manifest', href: '/site.webmanifest' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap'
      }
    ]
  },

  // Global CSS: reset, design tokens and the styles shared by several components.
  // Everything else lives in the component that uses it.
  css: ['~/assets/css/cv-base.scss'],

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [{ src: '~/plugins/reveal.js', mode: 'client' }],

  // Components are imported explicitly, so there is nothing to scan for.
  components: false,

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
    '@nuxtjs/i18n'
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
    vueI18n: {
      fallbackLocale: 'en'
    }
  },

  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {
    // Ship the CSS as its own cacheable file instead of injecting it from JavaScript.
    extractCSS: true,
    // There is a single page, so load it with the main bundle rather than as a second, dependent request.
    splitChunks: { pages: false }
  },

  // Unknown URLs fall back to the app shell, which renders the error page (GitHub Pages serves 404.html).
  generate: {
    fallback: '404.html'
  },

  loading: {
    color: '#6cb6ff',
    height: '3px'
  }
}
