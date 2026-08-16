import { computed, ref } from 'vue'
import { useStoryblokApi, useStoryblokBridge } from '@storyblok/vue'

const menuStory = ref(null)
const hasLoaded = ref(false)
const isLoading = ref(false)

const storyblokToken = import.meta.env.VITE_STORYBLOK_ACCESS_TOKEN
const storyblokMenuStory = import.meta.env.VITE_STORYBLOK_MENU_STORY || 'menus'
const storyblokVersion = import.meta.env.PROD ? 'published' : 'draft'

const getAssetUrl = (asset) => {
  if (!asset) return ''
  if (typeof asset === 'string') return asset
  return asset.filename || asset.url || ''
}

export function useStoryblokMenus() {
  const storyblokApi = useStoryblokApi()

  const loadStoryblokMenus = async () => {
    if (!storyblokToken || hasLoaded.value || isLoading.value) return

    isLoading.value = true

    try {
      const { data } = await storyblokApi.get(`cdn/stories/${storyblokMenuStory}`, {
        version: storyblokVersion,
      })

      menuStory.value = data.story
      hasLoaded.value = true

      if (!import.meta.env.PROD) {
        useStoryblokBridge(data.story.id, (updatedStory) => {
          menuStory.value = updatedStory
        })
      }
    } catch (error) {
      console.warn('Storyblok menu file could not be loaded.', error)
      hasLoaded.value = true
    } finally {
      isLoading.value = false
    }
  }

  return {
    menuUrl: computed(() => {
      const content = menuStory.value?.content

      return getAssetUrl(content?.menu) || getAssetUrl(content?.food_menu)
    }),
    loadStoryblokMenus,
  }
}
