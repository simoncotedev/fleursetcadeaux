import { computed, ref } from 'vue'
import { useStoryblokApi, useStoryblokBridge } from '@storyblok/vue'

const fallbackFoodMenuUrl = 'https://www.dropbox.com/scl/fi/79re4tr4ietf92ucw635v/FC-MENU.pdf?rlkey=ufu78k4dil7lr8i1eocpdcqsc&e=1&dl=0'
const fallbackDrinkMenuUrl = 'https://www.dropbox.com/scl/fi/dsl0553bgacol1v6u0r43/FC-VIN-SAKE.pdf?rlkey=bx7vivdzle505azpss32od9qo&e=1&dl=0'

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
      console.warn('Storyblok menu files could not be loaded. Rendering fallback menu links instead.', error)
      hasLoaded.value = true
    } finally {
      isLoading.value = false
    }
  }

  return {
    foodMenuUrl: computed(() => getAssetUrl(menuStory.value?.content?.food_menu) || fallbackFoodMenuUrl),
    drinkMenuUrl: computed(() => getAssetUrl(menuStory.value?.content?.drink_menu) || fallbackDrinkMenuUrl),
    loadStoryblokMenus,
  }
}
