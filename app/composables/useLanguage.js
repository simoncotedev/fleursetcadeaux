import { computed } from 'vue'

// The language comes from the URL: "/" is French, "/en" is English.
export function useLanguage() {
  const route = useRoute()
  const lang = computed(() => (route.path === '/en' || route.path.startsWith('/en/') ? 'en' : 'fr'))
  const otherLangPath = computed(() => (lang.value === 'fr' ? '/en' : '/'))
  return { lang, otherLangPath }
}
