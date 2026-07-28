import { createApp } from 'vue'
import { StoryblokVue, apiPlugin } from '@storyblok/vue'
import './style.css'
import App from './App.vue'

const app = createApp(App)
const storyblokRegion = import.meta.env.VITE_STORYBLOK_REGION

app.use(StoryblokVue, {
  accessToken: import.meta.env.VITE_STORYBLOK_ACCESS_TOKEN || '',
  use: [apiPlugin],
  ...(storyblokRegion ? { apiOptions: { region: storyblokRegion } } : {}),
})

app.mount('#app')
