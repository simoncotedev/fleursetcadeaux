<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import logoUrl from '../../assets/concept1/flowers.png'
import { useLanguage } from '../../composables/useLanguage'
import { useStoryblokMenus } from '../../composables/useStoryblokMenus'

const isOpen = ref(false)
const { lang, toggle } = useLanguage()
const { foodMenuUrl, drinkMenuUrl, loadStoryblokMenus } = useStoryblokMenus()

const staticLinks = {
  fr: [
    { label: 'Réservation', href: 'https://booking.libroreserve.com/237aca3151e2466/QC016223038468/seat', external: true, mobileOnly: true },
    { label: 'Boutique', href: 'https://fleurs-et-cadeaux.square.site/', external: true },
    { label: 'Bar Sans Soleil', href: 'https://www.sanssoleilmtl.com/', external: true },
    { label: 'Cadence Café', href: 'https://www.cadencecafemtl.com/', external: true },
  ],
  en: [
    { label: 'Reservation', href: 'https://booking.libroreserve.com/237aca3151e2466/QC016223038468/seat', external: true, mobileOnly: true },
    { label: 'Shop', href: 'https://fleurs-et-cadeaux.square.site/', external: true },
    { label: 'Sans Soleil Bar', href: 'https://www.sanssoleilmtl.com/', external: true },
    { label: 'Cadence Café', href: 'https://www.cadencecafemtl.com/', external: true },
  ],
}

const links = computed(() => ({
  fr: [
    staticLinks.fr[0],
    { label: 'Menu', href: foodMenuUrl.value, external: true, download: true },
    { label: 'Saké & Vin', href: drinkMenuUrl.value, external: true, download: true },
    ...staticLinks.fr.slice(1),
  ],
  en: [
    staticLinks.en[0],
    { label: 'Menu', href: foodMenuUrl.value, external: true, download: true },
    { label: 'Saké & Wine', href: drinkMenuUrl.value, external: true, download: true },
    ...staticLinks.en.slice(1),
  ],
}))

onMounted(loadStoryblokMenus)

watch(isOpen, (open) => {
  if (typeof document === 'undefined') return
  document.body.style.overflow = open ? 'hidden' : ''
})

onBeforeUnmount(() => {
  if (typeof document === 'undefined') return
  document.body.style.overflow = ''
})
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50 isolate">
    <div class="relative z-10 mx-auto w-full max-w-[1100px] px-3 pt-3">
      <div class="overflow-hidden rounded-md bg-[#fffdf7] shadow-sm">
        <div class="flex items-center justify-between px-4 py-1">
          <div class="h-[50px] w-[50px] md:h-[60px] md:w-[60px] shrink-0">
            <img :src="logoUrl" alt="Fleurs et Cadeaux" class="h-full w-full object-contain" />
          </div>

          <div class="flex items-center gap-1">
          <!-- Desktop reservation button -->
          <a
            href="https://booking.libroreserve.com/237aca3151e2466/QC016223038468/seat"
            target="_blank"
            rel="noopener noreferrer"
            class="hidden md:block rounded-md bg-[#ea0050] px-5 py-2 font-inter text-[13px] font-semibold uppercase tracking-[0.04em] text-[#fffdf7] hover:opacity-80 transition-opacity md:mr-6"
          >
            {{ lang === 'fr' ? 'Réservation' : 'Reservation' }}
          </a>

          <button
            type="button"
            :aria-expanded="isOpen"
            aria-label="Menu"
            class="relative grid h-14 w-14 place-items-center rounded-md hover:bg-black/5"
            @click="isOpen = !isOpen"
          >
            <span
              class="absolute h-[2px] w-8 rounded bg-brand-red transition-transform duration-200"
              :class="isOpen ? 'translate-y-0 rotate-45' : '-translate-y-3'"
            />
            <span
              class="absolute h-[2px] w-8 rounded bg-brand-red transition-opacity duration-200"
              :class="isOpen ? 'opacity-0' : 'opacity-100'"
            />
            <span
              class="absolute h-[2px] w-8 rounded bg-brand-red transition-transform duration-200"
              :class="isOpen ? 'translate-y-0 -rotate-45' : 'translate-y-3'"
            />
          </button>
          </div>
        </div>

        <nav
          class="bg-[#fffdf7] px-4 transition-[max-height,opacity] duration-200"
          :class="isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'"
          style="overflow: clip"
        >
          <div class="py-3">
            <a
              v-for="link in links[lang]"
              :key="link.label"
              :href="link.href"
              :target="link.external ? '_blank' : undefined"
              :rel="link.external ? 'noopener noreferrer' : undefined"
              :download="link.download || undefined"
              :class="link.mobileOnly ? 'md:hidden' : ''"
              class="block rounded-md px-3 py-3 text-center font-inter text-[16px] font-semibold uppercase tracking-[0.02em] text-[#ea0050] hover:bg-[#ea0050]/5"
              @click="isOpen = false"
            >
              {{ link.label }}
            </a>

            <div class="mt-3 flex items-center justify-between border-t border-black/10 pt-3 px-1">
              <div class="flex items-center gap-1">
                <a
                  href="https://www.facebook.com/fleurs.cadeaux/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  class="p-2 text-[#ea0050] hover:opacity-70 transition-opacity"
                  @click="isOpen = false"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 md:w-6 md:h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/fleurs_cadeaux/?hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  class="p-2 text-[#ea0050] hover:opacity-70 transition-opacity"
                  @click="isOpen = false"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 md:w-6 md:h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <circle cx="12" cy="12" r="4"/>
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                  </svg>
                </a>
              </div>
              <button
                @click="toggle"
                class="p-2 font-inter text-[13px] md:text-[15px] font-semibold tracking-[0.05em] text-[#ea0050] hover:opacity-70 transition-opacity"
              >
                {{ lang === 'fr' ? 'EN' : 'FR' }}
              </button>
            </div>
          </div>
        </nav>
      </div>
    </div>

    <div v-if="isOpen" class="fixed inset-0 z-0 bg-black/35" @click="isOpen = false" />
  </header>
</template>
