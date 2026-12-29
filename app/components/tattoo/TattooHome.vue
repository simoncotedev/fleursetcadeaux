<script setup>
// "Tattoo flash" homepage concept: traditional flash-sheet styling built around
// the rose logo. Food photos stay clean, framed like pieces on a flash sheet.
// Same content and FR/EN copy as the current homepage (Concept1MobileA).
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import flowersUrl from '../../assets/concept1/flowers.png'
import emblemUrl from '../../assets/concept1/image.png'
import headerBgUrl from '../../assets/concept1/header-bg.webp'
import foodVideoUrl from '../../assets/concept1/food-bg.webm'
import infoCardUrl from '../../assets/concept1/info-card.webp'
import infoImageUrl from '../../assets/concept1/info-image.webp'
import sashimiUrl from '../../assets/concept1/sashimi.webp'
import sansSoleilLogoUrl from '../../assets/concept1/sanssoleil.webp'
import { useLanguage } from '../../composables/useLanguage'
import { useStoryblokMenus } from '../../composables/useStoryblokMenus'

const { lang, otherLangPath } = useLanguage()
const { menuUrl } = useStoryblokMenus()

const RESERVATION_URL = 'https://booking.libroreserve.com/237aca3151e2466/QC016223038468/seat'
const FORM_URL = 'https://docs.google.com/forms/d/1B-aBUEJCcuVdN32LN58HS3LWjd6jTLwccVvVqsaQ450/viewform'
const SANS_SOLEIL_URL = 'https://www.sanssoleilmtl.com/'
const MAPS_URL = 'https://maps.google.com/?q=1002+Rue+Saint-Urbain,+Montréal,+H2Z+1K6'

const copy = {
  fr: {
    reserve: 'Réservation',
    left: 'Cuisine Japonaise',
    right: 'Bar à Saké + Vin',
    about: `Un restaurant dans une ancienne boutique de fleurs et de souvenirs, une équipe passionnée de cuisine japonaise, de sakés artisanaux, de vins d'émotion. Bienvenue chez nous!`,
    menuHeading: 'Notre Menu',
    menu: 'Menu',
    disclaimer: '*Nos menus peuvent varier sans préavis.',
    hours: "Nos heures d'ouverture",
    days: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'],
    eyebrow: 'Après Fleurs et Cadeaux',
    ssBody: 'Poursuivez la soirée chez Sans Soleil.',
    ssCta: 'Découvrir Bar Sans Soleil',
    nlLabel: 'Infolettre',
    nlHeading: 'Restez dans la boucle.',
    nlBody: 'Recevez nos actualités, événements et offres spéciales directement dans votre boîte courriel.',
    nlButton: "S'inscrire",
    links: { shop: 'Boutique', ss: 'Bar Sans Soleil' },
  },
  en: {
    reserve: 'Reservation',
    left: 'Japanese Cuisine',
    right: 'Saké + Wine Bar',
    about: `A restaurant in a former flower and souvenir shop, a team passionate about Japanese cuisine, artisanal sakés, and expressive wines. Welcome!`,
    menuHeading: 'Our Menu',
    menu: 'Menu',
    disclaimer: '*Our menus may change without notice.',
    hours: 'Opening hours',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    eyebrow: 'After Fleurs et Cadeaux',
    ssBody: 'Keep the night going at Sans Soleil.',
    ssCta: 'Visit Sans Soleil Bar',
    nlLabel: 'Newsletter',
    nlHeading: 'Stay in the loop.',
    nlBody: 'Get our news, events and special offers delivered straight to your inbox.',
    nlButton: 'Subscribe',
    links: { shop: 'Shop', ss: 'Sans Soleil Bar' },
  },
}
const t = computed(() => copy[lang.value])
const TIME = '17:00 – 22:30'

const navLinks = computed(() => [
  { label: t.value.reserve, href: RESERVATION_URL, mobileOnly: true },
  { label: 'Menu', href: menuUrl.value, download: true },
  { label: t.value.links.shop, href: 'https://fleurs-et-cadeaux.square.site/' },
  { label: t.value.links.ss, href: SANS_SOLEIL_URL },
  { label: 'Cadence Café', href: 'https://www.cadencecafemtl.com/' },
])

// Nav menu
const isOpen = ref(false)
watch(isOpen, (open) => {
  if (typeof document === 'undefined') return
  document.body.style.overflow = open ? 'hidden' : ''
})
onBeforeUnmount(() => {
  if (typeof document !== 'undefined') document.body.style.overflow = ''
})

// Videos: some mobile browsers need an explicit muted play()
const heroVideo = ref(null)
const mobileVideo = ref(null)
const play = (v) => {
  if (!v) return
  v.muted = true
  v.defaultMuted = true
  v.play().catch(() => {})
}
onMounted(() => {
  play(heroVideo.value)
  play(mobileVideo.value)
})

// Shared SVG paths (original drawings)
const SPARKLE = 'M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z'
const STAR = 'M12 1l3.1 7.1 7.6.6-5.8 5 1.8 7.5L12 17.3 5.3 21.2l1.8-7.5-5.8-5 7.6-.6z'
</script>

<template>
  <div class="tattoo relative min-h-dvh overflow-x-hidden">
    <!-- ============ NAV ============ -->
    <header class="fixed inset-x-0 top-0 z-50">
      <div class="relative z-10 mx-auto w-full max-w-[1100px] px-3 pt-3">
        <div class="nav-box">
          <div class="flex items-center justify-between px-3 py-1.5">
            <NuxtLink :to="lang === 'fr' ? '/' : '/en'" aria-label="Fleurs et Cadeaux">
              <img :src="flowersUrl" alt="Fleurs et Cadeaux" class="h-[44px] w-auto object-contain md:h-[52px]" />
            </NuxtLink>

            <div class="flex items-center gap-3 md:gap-5">
              <a :href="RESERVATION_URL" target="_blank" rel="noopener noreferrer" class="btn-flash btn-flash--sm hidden md:inline-flex">{{ t.reserve }}</a>
              <NuxtLink
                :to="otherLangPath"
                :hreflang="lang === 'fr' ? 'en-CA' : 'fr-CA'"
                class="font-block text-[17px] tracking-[0.06em] text-ink hover:text-red"
              >{{ lang === 'fr' ? 'EN' : 'FR' }}</NuxtLink>
              <button
                type="button"
                :aria-expanded="isOpen"
                aria-label="Menu"
                class="relative grid h-12 w-12 place-items-center rounded-full border-[3px] border-ink bg-teal"
                @click="isOpen = !isOpen"
              >
                <span class="absolute h-[3px] w-6 bg-paper transition-transform" :class="isOpen ? 'rotate-45' : '-translate-y-[7px]'" />
                <span class="absolute h-[3px] w-6 bg-paper transition-opacity" :class="isOpen ? 'opacity-0' : ''" />
                <span class="absolute h-[3px] w-6 bg-paper transition-transform" :class="isOpen ? '-rotate-45' : 'translate-y-[7px]'" />
              </button>
            </div>
          </div>

          <nav class="overflow-hidden transition-[max-height] duration-300" :class="isOpen ? 'max-h-[480px]' : 'max-h-0'">
            <ul class="border-t-[3px] border-ink px-4 py-4">
              <li v-for="link in navLinks" :key="link.label" :class="link.mobileOnly ? 'md:hidden' : ''">
                <a
                  :href="link.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  :download="link.download || undefined"
                  class="nav-link block py-1.5 text-center font-block text-[28px] uppercase leading-none md:text-[36px]"
                  @click="isOpen = false"
                >{{ link.label }}</a>
              </li>
              <li class="mt-4 flex items-center justify-center gap-4 border-t-2 border-ink/30 pt-4">
                <a href="https://www.facebook.com/fleurs.cadeaux/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" class="social">
                  <svg viewBox="0 0 24 24" class="h-5 w-5" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                </a>
                <svg viewBox="0 0 24 24" class="h-4 w-4 text-red" aria-hidden="true"><path :d="STAR" fill="currentColor" /></svg>
                <a href="https://www.instagram.com/fleurs_cadeaux/?hl=en" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="social">
                  <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
      <div v-if="isOpen" class="fixed inset-0 z-0 bg-black/50" @click="isOpen = false" />
    </header>

    <main>
      <!-- ============ HERO (night) ============ -->
      <section class="hero relative isolate z-20">
        <div class="absolute inset-0 overflow-hidden">
          <img :src="headerBgUrl" alt="" class="h-full w-full object-cover" />
          <div class="absolute inset-0" style="background: radial-gradient(ellipse at 40% 40%, rgb(20 16 16 / 0.15), rgb(20 16 16 / 0.85) 75%), linear-gradient(to bottom, transparent 55%, #141010)" />
        </div>

        <div class="absolute inset-x-0 bottom-[-40px] z-20 px-4 md:bottom-[-30px] md:left-10 md:right-auto md:px-0 lg:left-24 xl:left-36">
          <div class="relative w-fit">
            <img :src="flowersUrl" alt="" class="mx-auto mb-1 w-[110px] drop-shadow-[3px_3px_0_#141010] md:w-[130px]" />
            <h1 class="hero-title font-block uppercase leading-[0.88]">
              <span class="block">Fleurs <span class="amp">&amp;</span></span>
              <span class="block">Cadeaux</span>
            </h1>
            <!-- Banner scroll -->
            <div class="banner mx-auto mt-3 w-[min(100%,560px)]">
              <svg class="banner-svg" viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 26 L56 26 L56 74 L2 74 L20 50 Z" class="tail" />
                <path d="M398 26 L344 26 L344 74 L398 74 L380 50 Z" class="tail" />
                <path d="M44 62 L56 74 L56 62 Z" class="fold" />
                <path d="M356 62 L344 74 L344 62 Z" class="fold" />
                <path d="M44 10 Q200 -2 356 10 L356 62 Q200 50 44 62 Z" class="band" />
              </svg>
              <p class="banner-text font-scroll">
                {{ t.left }} <span class="text-gold">✦</span> {{ t.right }}
              </p>
            </div>
          </div>
        </div>

        <!-- Desktop food video, framed like a flash piece -->
        <div class="frame absolute right-8 z-30 hidden md:bottom-[-150px] md:block md:w-[40%] lg:bottom-[-190px] xl:w-[36%]">
          <video ref="heroVideo" :src="foodVideoUrl" class="block w-full" autoplay loop muted playsinline preload="auto" @canplay="play(heroVideo)" />
          <svg v-for="c in ['tl', 'tr', 'bl', 'br']" :key="c" :class="['corner', 'corner-' + c]" viewBox="0 0 24 24" aria-hidden="true"><path :d="SPARKLE" /></svg>
        </div>
      </section>

      <!-- ============ FLASH SHEET (parchment) ============ -->
      <div class="sheet relative">
        <!-- About -->
        <section class="relative px-5 pt-24 pb-14 md:px-10 md:pt-24 md:pb-20 lg:px-24 xl:px-36">
          <div class="relative max-w-[600px]">
            <svg class="absolute -left-2 -top-8 h-7 w-7 text-red" viewBox="0 0 24 24" aria-hidden="true"><path :d="SPARKLE" fill="currentColor" /></svg>
            <p class="font-serif text-[19px] leading-[1.55] text-ink md:text-[21px] xl:text-[23px]">
              <span class="drop-cap">{{ t.about.charAt(0) }}</span>{{ t.about.slice(1) }}
            </p>
          </div>
        </section>

        <!-- Ribbon marquee -->
        <div class="ribbon relative z-10 overflow-hidden">
          <div class="marquee flex w-max items-center gap-7 py-3">
            <template v-for="n in 16" :key="n">
              <span class="ribbon-text">{{ t.left }}</span>
              <svg viewBox="0 0 24 24" class="h-5 w-5 shrink-0 text-gold" aria-hidden="true"><path :d="STAR" fill="currentColor" stroke="#141010" stroke-width="1.5" /></svg>
              <span class="ribbon-text">{{ t.right }}</span>
              <svg viewBox="0 0 24 24" class="h-5 w-5 shrink-0 text-gold" aria-hidden="true"><path :d="STAR" fill="currentColor" stroke="#141010" stroke-width="1.5" /></svg>
            </template>
          </div>
        </div>

        <!-- Mobile food video -->
        <section class="px-5 pt-12 md:hidden">
          <div class="frame relative">
            <video ref="mobileVideo" :src="foodVideoUrl" class="block w-full" autoplay loop muted playsinline preload="auto" @canplay="play(mobileVideo)" />
            <svg v-for="c in ['tl', 'tr', 'bl', 'br']" :key="c" :class="['corner', 'corner-' + c]" viewBox="0 0 24 24" aria-hidden="true"><path :d="SPARKLE" /></svg>
          </div>
        </section>

        <!-- Menu + info -->
        <div class="grid gap-14 px-5 pt-16 pb-6 md:grid-cols-2 md:gap-14 md:px-10 md:pt-28 lg:px-24 xl:px-36">
          <div class="flex flex-col gap-14">
            <!-- Menu -->
            <section class="relative">
              <h2 class="section-title font-block uppercase">{{ t.menuHeading }}</h2>
              <div class="mt-3 flex items-center gap-3" aria-hidden="true">
                <span class="h-[3px] w-16 bg-ink" />
                <svg viewBox="0 0 24 24" class="h-4 w-4 text-red"><path :d="STAR" fill="currentColor" /></svg>
                <span class="h-[3px] w-16 bg-ink" />
              </div>
              <div class="mt-8 flex flex-wrap items-center gap-5">
                <a :href="menuUrl" target="_blank" rel="noopener noreferrer" download class="btn-flash btn-flash--paper">{{ t.menu }}</a>
                <a :href="RESERVATION_URL" target="_blank" rel="noopener noreferrer" class="btn-flash">{{ t.reserve }}</a>
              </div>
              <p class="mt-4 font-serif text-[13px] italic text-ink/70">{{ t.disclaimer }}</p>

              <img :src="sashimiUrl" alt="" class="sashimi pointer-events-none absolute -right-2 top-[130px] hidden w-[170px] lg:block xl:w-[200px]" />
            </section>

            <!-- Sans Soleil: framed piece with sun rays -->
            <section class="piece relative bg-ink p-6 text-paper md:p-8">
              <span class="tag font-scroll">{{ t.eyebrow }}</span>
              <div class="flex items-center gap-6">
                <div class="relative shrink-0">
                  <img :src="sansSoleilLogoUrl" alt="Sans Soleil" class="ss-logo h-28 w-28 object-contain md:h-32 md:w-32" />
                </div>
                <div>
                  <p class="font-script text-[34px] leading-[1.05] text-paper md:text-[40px]">{{ t.ssBody }}</p>
                  <a :href="SANS_SOLEIL_URL" target="_blank" rel="noopener noreferrer" class="mt-3 inline-block border-b-2 border-gold pb-0.5 font-block text-[16px] uppercase tracking-[0.06em] text-gold hover:text-paper">{{ t.ssCta }} →</a>
                </div>
              </div>
            </section>

            <!-- Newsletter: banner with a dagger -->
            <section class="relative pt-4">
              <span class="block pl-10 font-scroll text-[14px] uppercase tracking-[0.2em] text-teal md:pl-12">{{ t.nlLabel }}</span>
              <div class="relative mt-2">
                <svg class="dagger absolute -left-3 top-1/2 h-[170px] w-[42px] -translate-y-1/2 md:-left-6" viewBox="0 0 40 170" aria-hidden="true">
                  <path d="M20 4 L28 22 L28 104 L20 120 L12 104 L12 22 Z" fill="#e9e2d0" stroke="#141010" stroke-width="3" stroke-linejoin="round" />
                  <path d="M20 10 L20 112" stroke="#141010" stroke-width="2" />
                  <rect x="3" y="104" width="34" height="9" rx="4" fill="#d9a521" stroke="#141010" stroke-width="3" />
                  <rect x="14" y="113" width="12" height="38" fill="#b3122e" stroke="#141010" stroke-width="3" />
                  <path d="M14 122h12M14 132h12M14 142h12" stroke="#141010" stroke-width="2" />
                  <circle cx="20" cy="158" r="8" fill="#d9a521" stroke="#141010" stroke-width="3" />
                </svg>
                <p class="nl-heading font-script pl-10 md:pl-12">{{ t.nlHeading }}</p>
              </div>
              <p class="mt-3 max-w-[460px] pl-10 font-serif md:pl-12 text-[16px] leading-[1.55] text-ink/80">{{ t.nlBody }}</p>
              <a :href="FORM_URL" target="_blank" rel="noopener noreferrer" class="btn-flash btn-flash--teal ml-10 mt-6 md:ml-12">{{ t.nlButton }} →</a>
            </section>
          </div>

          <!-- Info -->
          <section class="flex flex-col gap-10">
            <div class="frame relative md:ml-6">
              <img :src="infoImageUrl" alt="" class="block w-full object-cover" />
              <svg v-for="c in ['tl', 'br']" :key="c" :class="['corner', 'corner-' + c]" viewBox="0 0 24 24" aria-hidden="true"><path :d="SPARKLE" /></svg>
            </div>

            <div class="flex flex-col gap-8 sm:flex-row sm:items-start">
              <div class="frame frame--thin relative w-[70%] max-w-[280px] shrink-0 self-center sm:w-[42%] sm:self-start">
                <img :src="infoCardUrl" alt="" class="block w-full object-cover" />
              </div>

              <!-- Hours as a shop price board -->
              <div class="board flex-1">
                <h3 class="text-center font-gothic text-[26px] leading-tight text-red md:text-[30px]">{{ t.hours }}</h3>
                <ul class="mt-3 font-serif text-[14px] text-ink md:text-[15px]">
                  <li v-for="(d, i) in t.days" :key="i" class="flex items-baseline gap-2 py-[2px]">
                    <span>{{ d }}</span>
                    <span class="leader" aria-hidden="true" />
                    <span class="tabular-nums">{{ TIME }}</span>
                  </li>
                </ul>
              </div>
            </div>

            <address class="font-serif not-italic text-[16px] leading-[1.6] text-ink md:text-[17px]">
              <a :href="MAPS_URL" target="_blank" rel="noopener noreferrer" class="ul">1002 Rue Saint-Urbain<br />Montréal, H2Z 1K6</a><br />
              <a href="tel:+15148664411" class="ul mt-2 inline-block">+1 514-866-4411</a><br />
              <a href="mailto:info@fleursetcadeaux.com" class="ul">info@fleursetcadeaux.com</a>
            </address>
          </section>
        </div>

        <!-- Emblem + socials -->
        <footer class="flex flex-col items-center gap-6 px-5 pt-16 pb-14">
          <div class="flex items-center gap-4" aria-hidden="true">
            <span class="h-[3px] w-20 bg-ink md:w-40" />
            <svg viewBox="0 0 24 24" class="h-5 w-5 text-red"><path :d="STAR" fill="currentColor" /></svg>
            <span class="h-[3px] w-20 bg-ink md:w-40" />
          </div>
          <img :src="emblemUrl" alt="Fleurs et Cadeaux, 1002 Saint-Urbain, Montréal, Québec" class="w-[260px] mix-blend-multiply md:w-[320px]" />
          <div class="flex gap-4">
            <a href="https://www.facebook.com/fleurs.cadeaux/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" class="social social--lg">
              <svg viewBox="0 0 24 24" class="h-6 w-6" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
            </a>
            <a href="https://www.instagram.com/fleurs_cadeaux/?hl=en" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="social social--lg">
              <svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
            </a>
          </div>
        </footer>
      </div>
    </main>
  </div>
</template>

<style scoped>
/* ---------- palette & type ---------- */
.tattoo {
  --ink: #141010;
  --paper: #f3e7cb;
  --red: #b3122e;
  --teal: #1f8a87;
  --gold: #d9a521;
  background: var(--ink);
}
.bg-ink { background-color: var(--ink); }
.bg-teal { background-color: var(--teal); }
.bg-paper { background-color: var(--paper); }
.text-ink { color: var(--ink); }
.text-ink\/70 { color: rgb(20 16 16 / 0.7); }
.text-ink\/80 { color: rgb(20 16 16 / 0.8); }
.text-paper { color: var(--paper); }
.text-red { color: var(--red); }
.text-teal { color: var(--teal); }
.text-gold { color: var(--gold); }
.border-ink { border-color: var(--ink); }
.border-ink\/30 { border-color: rgb(20 16 16 / 0.3); }
.border-gold { border-color: var(--gold); }
.hover\:text-red:hover { color: var(--red); }
.hover\:text-paper:hover { color: var(--paper); }

.font-block { font-family: 'Anton', Impact, sans-serif; }
.font-scroll { font-family: 'Rye', Georgia, serif; }
.font-script { font-family: 'Yesteryear', 'Brush Script MT', cursive; }
.font-gothic { font-family: 'Pirata One', 'Old English Text MT', serif; }
.font-serif { font-family: 'Libre Caslon Text', Georgia, serif; }

/* ---------- parchment flash sheet ---------- */
.sheet {
  background-color: var(--paper);
  background-image:
    radial-gradient(ellipse at 15% 10%, rgb(160 110 40 / 0.18), transparent 45%),
    radial-gradient(ellipse at 90% 60%, rgb(160 110 40 / 0.16), transparent 50%),
    radial-gradient(ellipse at 30% 95%, rgb(160 110 40 / 0.14), transparent 45%),
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .35 0 0 0 0 .25 0 0 0 0 .1 0 0 0 .18 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  border-top: 4px solid var(--ink);
}

/* ---------- nav ---------- */
.nav-box {
  background: var(--paper);
  border: 3px solid var(--ink);
  border-radius: 14px;
  box-shadow: 0 5px 0 var(--ink);
  overflow: hidden;
}
.nav-link { color: var(--ink); }
.nav-link:hover { color: var(--red); }

/* ---------- buttons: bold outline, solid black shadow ---------- */
.btn-flash {
  display: inline-flex;
  align-items: center;
  font-family: 'Anton', Impact, sans-serif;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-size: 20px;
  padding: 10px 28px;
  color: var(--paper);
  background: var(--red);
  border: 3px solid var(--ink);
  border-radius: 999px;
  box-shadow: 0 5px 0 var(--ink);
  transition: transform 0.1s, box-shadow 0.1s;
}
.btn-flash:hover { transform: translateY(3px); box-shadow: 0 2px 0 var(--ink); }
.btn-flash--sm { font-size: 14px; padding: 6px 18px; box-shadow: 0 3px 0 var(--ink); }
.btn-flash--paper { background: var(--paper); color: var(--ink); }
.btn-flash--teal { background: var(--teal); }

/* ---------- hero ---------- */
.hero { height: calc(75svh - 20px); }
@media (min-width: 768px) { .hero { height: 82vh; } }
.hero-title {
  font-size: clamp(76px, 22vw, 112px);
  color: var(--paper);
  -webkit-text-stroke: 4px var(--ink);
  paint-order: stroke fill;
  text-shadow: 5px 5px 0 var(--red), 8px 8px 0 var(--ink);
  text-align: center;
}
@media (min-width: 768px) {
  .hero-title { font-size: clamp(92px, 10.5vw, 160px); }
}
.amp {
  font-family: 'Yesteryear', cursive;
  text-transform: none;
  color: var(--red);
  -webkit-text-stroke: 3px var(--ink);
  text-shadow: 4px 4px 0 var(--ink);
  font-size: 0.85em;
}

/* ---------- banner scroll ---------- */
.banner { position: relative; height: 64px; }
@media (min-width: 768px) {
  .banner { height: 74px; }
  .banner-text { font-size: 16px; }
}
.banner-svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.banner-svg path { stroke: var(--ink); stroke-width: 3; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
.banner-svg .band { fill: var(--paper); }
.banner-svg .tail { fill: #d8c79e; }
.banner-svg .fold { fill: var(--ink); }
.banner-text {
  position: absolute;
  left: 12%;
  right: 12%;
  top: 0;
  bottom: 16%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5em;
  color: var(--red);
  font-size: clamp(8px, 2.25vw, 12px);
  letter-spacing: 0;
  text-transform: uppercase;
  white-space: nowrap;
}

/* ---------- framed photos (kept clean) ---------- */
.frame {
  background: var(--paper);
  padding: 10px;
  border: 4px solid var(--ink);
  border-radius: 6px;
  box-shadow: 0 0 0 4px var(--paper), 0 0 0 7px var(--ink), 8px 10px 0 7px var(--ink);
}
.frame--thin { box-shadow: 6px 6px 0 var(--ink); padding: 6px; }
.corner {
  position: absolute;
  width: 34px;
  height: 34px;
  fill: var(--gold);
  stroke: var(--ink);
  stroke-width: 1.5;
  z-index: 2;
}
.corner-tl { top: -22px; left: -22px; }
.corner-tr { top: -22px; right: -22px; }
.corner-bl { bottom: -22px; left: -22px; }
.corner-br { bottom: -22px; right: -22px; }
.sashimi { filter: drop-shadow(6px 8px 0 rgb(20 16 16 / 0.85)); }

/* ---------- about ---------- */
.drop-cap {
  float: left;
  font-family: 'Libre Caslon Text', Georgia, serif;
  font-weight: 700;
  font-size: 3.6em;
  line-height: 0.8;
  padding: 0.06em 0.12em 0 0;
  color: var(--red);
}

/* ---------- ribbon marquee ---------- */
.ribbon {
  background: var(--red);
  border-block: 4px solid var(--ink);
  box-shadow: inset 0 4px 0 #d23a52, inset 0 -4px 0 #7d0a1f;
}
.ribbon-text {
  font-family: 'Rye', serif;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-size: 17px;
  color: var(--paper);
  white-space: nowrap;
}
.marquee { animation: marquee 55s linear infinite; }
@keyframes marquee { to { transform: translateX(-50%); } }

/* ---------- section titles ---------- */
.section-title {
  font-size: clamp(54px, 15vw, 96px);
  line-height: 0.95;
  color: var(--teal);
  -webkit-text-stroke: 3px var(--ink);
  paint-order: stroke fill;
  text-shadow: 5px 5px 0 var(--ink);
}

/* ---------- Sans Soleil ---------- */
.piece {
  border: 4px solid var(--ink);
  border-radius: 6px;
  box-shadow: 0 0 0 4px var(--paper), 0 0 0 7px var(--ink), 8px 10px 0 7px var(--red);
}
.tag {
  position: absolute;
  top: -16px;
  left: 18px;
  background: var(--gold);
  color: var(--ink);
  border: 3px solid var(--ink);
  padding: 2px 12px;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
.ss-logo {
  filter: brightness(0) invert(78%) sepia(55%) saturate(700%) hue-rotate(5deg);
  animation: spin 16s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* ---------- newsletter ---------- */
.nl-heading {
  font-size: clamp(46px, 12vw, 64px);
  line-height: 1;
  color: var(--red);
  text-shadow: 3px 3px 0 var(--ink);
}
.dagger { transform: translateY(-50%) rotate(-18deg); filter: drop-shadow(3px 3px 0 rgb(20 16 16 / 0.35)); }

/* ---------- hours board ---------- */
.board {
  border: 3px solid var(--ink);
  border-radius: 6px;
  padding: 16px 18px;
  background: rgb(255 250 235 / 0.6);
  box-shadow: 6px 6px 0 var(--teal), 6px 6px 0 3px var(--ink);
}
.leader { flex: 1; border-bottom: 2px dotted rgb(20 16 16 / 0.5); transform: translateY(-4px); }
.ul { text-decoration: underline; text-decoration-color: var(--red); text-decoration-thickness: 2px; text-underline-offset: 4px; }
.ul:hover { color: var(--red); }

/* ---------- socials ---------- */
.social {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 999px;
  background: var(--ink);
  color: var(--paper);
}
.social:hover { background: var(--red); }
.social--lg { width: 54px; height: 54px; border: 3px solid var(--ink); box-shadow: 0 4px 0 var(--red); }

@media (prefers-reduced-motion: reduce) {
  .marquee, .ss-logo { animation: none; }
}
</style>
