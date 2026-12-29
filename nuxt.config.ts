import tailwindcss from '@tailwindcss/vite'

const siteUrl = 'https://www.fleursetcadeaux.com'

// Existing Render env vars keep working (VITE_*); NUXT_PUBLIC_* also works.
const env = process.env

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  ssr: true,
  devtools: { enabled: false },

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  runtimeConfig: {
    public: {
      siteUrl,
      storyblokToken: env.NUXT_PUBLIC_STORYBLOK_TOKEN || env.VITE_STORYBLOK_ACCESS_TOKEN || '',
      storyblokMenuStory: env.NUXT_PUBLIC_STORYBLOK_MENU_STORY || env.VITE_STORYBLOK_MENU_STORY || 'menus',
      storyblokRegion: env.NUXT_PUBLIC_STORYBLOK_REGION || env.VITE_STORYBLOK_REGION || '',
    },
  },

  nitro: {
    prerender: {
      routes: ['/', '/en', '/concepts/vitrine', '/concepts/washi', '/concepts/fineline', '/en/concepts/vitrine', '/en/concepts/washi', '/en/concepts/fineline', '/concepts/zine', '/concepts/affiches', '/concepts/pellicule', '/en/concepts/zine', '/en/concepts/affiches', '/en/concepts/pellicule'],
      crawlLinks: true,
    },
  },

  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1.0',
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Anton&family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&family=Pirata+One&family=Rye&family=Yesteryear&family=Inter:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&display=swap',
        },
      ],
    },
  },
})
