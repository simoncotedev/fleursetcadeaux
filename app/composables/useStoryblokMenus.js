import { computed, onMounted } from 'vue'

const regionHosts = {
  eu: 'https://api.storyblok.com',
  us: 'https://api-us.storyblok.com',
  ca: 'https://api-ca.storyblok.com',
  ap: 'https://api-ap.storyblok.com',
  cn: 'https://app.storyblokchina.cn',
}

const getAssetUrl = (asset) => {
  if (!asset) return ''
  if (typeof asset === 'string') return asset
  return asset.filename || asset.url || ''
}

const fetchMenuUrl = async (config) => {
  if (!config.storyblokToken) return ''

  try {
    const host = regionHosts[config.storyblokRegion] || regionHosts.eu
    const { story } = await $fetch(`${host}/v2/cdn/stories/${config.storyblokMenuStory}`, {
      query: {
        token: config.storyblokToken,
        version: import.meta.dev ? 'draft' : 'published',
        cv: Date.now(),
      },
    })
    const content = story?.content
    return getAssetUrl(content?.menu) || getAssetUrl(content?.food_menu)
  } catch (error) {
    console.warn('Storyblok menu file could not be loaded.', error)
    return ''
  }
}

// The menu PDF link is baked into the HTML at build time, then refreshed in the
// browser so a new PDF published in Storyblok shows up even before a redeploy.
export function useStoryblokMenus() {
  const config = useRuntimeConfig().public
  const { data } = useAsyncData('storyblok-menu', () => fetchMenuUrl(config), { default: () => '' })
  const refreshed = useState('storyblok-menu-refreshed', () => false)

  onMounted(async () => {
    if (refreshed.value) return
    refreshed.value = true
    const fresh = await fetchMenuUrl(config)
    if (fresh) data.value = fresh
  })

  return { menuUrl: computed(() => data.value) }
}
