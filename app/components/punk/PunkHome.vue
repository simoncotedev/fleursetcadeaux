<script setup>
// "Fancy punk" homepage concept: zine / gig-flyer styling around clean food photos.
// Same content and FR/EN copy as the current homepage (Concept1MobileA).
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import flowersUrl from '../../assets/concept1/flowers.png'
import headerBgUrl from '../../assets/concept1/header-bg.webp'
import foodVideoUrl from '../../assets/concept1/food-bg.webm'
import infoCardUrl from '../../assets/concept1/info-card.webp'
import infoImageUrl from '../../assets/concept1/info-image.webp'
import sashimiUrl from '../../assets/concept1/sashimi.webp'
import stickerUrl from '../../assets/concept1/sticker.png'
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
    admit: 'Admet 1+',
    left: 'Cuisine Japonaise',
    right: 'Bar à Saké + Vin',
    about: `Un restaurant dans une ancienne boutique de fleurs et de souvenirs, une équipe passionnée de cuisine japonaise, de sakés artisanaux, de vins d'émotion. Bienvenue chez nous!`,
    menuHeading: ['Notre', 'Menu'],
    menu: 'Menu',
    disclaimer: '*Nos menus peuvent varier sans préavis.',
    hours: "Nos heures d'ouverture",
    days: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
    nightly: 'Tous les soirs',
    eyebrow: 'Après Fleurs et Cadeaux',
    ssBody: 'Poursuivez la soirée chez Sans Soleil.',
    ssCta: 'Découvrir Bar Sans Soleil',
    nlLabel: 'Infolettre',
    nlHeading: 'Restez dans la boucle.',
    nlBody: 'Recevez nos actualités, événements et offres spéciales directement dans votre boîte courriel.',
    nlButton: "S'inscrire",
    tab: 'Infolettre ✂',
    links: { shop: 'Boutique', ss: 'Bar Sans Soleil' },
  },
  en: {
    reserve: 'Reservation',
    admit: 'Admit 1+',
    left: 'Japanese Cuisine',
    right: 'Saké + Wine Bar',
    about: `A restaurant in a former flower and souvenir shop, a team passionate about Japanese cuisine, artisanal sakés, and expressive wines. Welcome!`,
    menuHeading: ['Our', 'Menu'],
    menu: 'Menu',
    disclaimer: '*Our menus may change without notice.',
    hours: 'Opening hours',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    nightly: 'Every night',
    eyebrow: 'After Fleurs et Cadeaux',
    ssBody: 'Keep the night going at Sans Soleil.',
    ssCta: 'Visit Sans Soleil Bar',
    nlLabel: 'Newsletter',
    nlHeading: 'Stay in the loop.',
    nlBody: 'Get our news, events and special offers delivered straight to your inbox.',
    nlButton: 'Subscribe',
    tab: 'Newsletter ✂',
    links: { shop: 'Shop', ss: 'Sans Soleil Bar' },
  },
}
const t = computed(() => copy[lang.value])
const times = Array(7).fill('17:00 – 22:30')

const navLinks = computed(() => [
  { label: t.value.reserve, href: RESERVATION_URL, mobileOnly: true },
  { label: 'Menu', href: menuUrl.value, download: true },
  { label: t.value.links.shop, href: 'https://fleurs-et-cadeaux.square.site/' },
  { label: t.value.links.ss, href: SANS_SOLEIL_URL },
  { label: 'Cadence Café', href: 'https://www.cadencecafemtl.com/' },
])

// Deterministic pseudo-random so server and client render the same thing.
const rand = (seed) => {
  let s = seed
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

// Ransom-note letters: each character gets its own cut-out style and tilt.
const ransom = (text, seed = 7) => {
  const r = rand(seed)
  return [...text].map((ch) => ({
    ch,
    space: ch === ' ',
    cls: `rn-${Math.floor(r() * 6)}`,
    rot: `${((r() - 0.5) * 14).toFixed(1)}deg`,
    y: `${((r() - 0.5) * 6).toFixed(1)}px`,
  }))
}

// Torn-paper edge on top and bottom, as a clip-path polygon.
const torn = (seed, teeth = 36, depth = 3) => {
  const r = rand(seed)
  const top = []
  const bottom = []
  for (let i = 0; i <= teeth; i++) {
    const x = ((i / teeth) * 100).toFixed(2)
    top.push(`${x}% ${(r() * depth).toFixed(2)}%`)
    bottom.unshift(`${x}% ${(100 - r() * depth).toFixed(2)}%`)
  }
  return `polygon(${[...top, ...bottom].join(',')})`
}
const tornAbout = torn(3, 48, 6)
const tornFlyer = torn(11, 30, 2)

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
</script>

<template>
  <div class="punk relative min-h-dvh overflow-x-hidden bg-ink text-paper">
    <div class="grain pointer-events-none fixed inset-0 z-[60]" aria-hidden="true" />

    <!-- ============ NAV ============ -->
    <header class="fixed inset-x-0 top-0 z-50">
      <div class="relative z-10 mx-auto w-full max-w-[1100px] px-3 pt-3">
        <div class="hard-box bg-paper text-ink">
          <div class="flex items-center justify-between px-3 py-1.5">
            <NuxtLink :to="lang === 'fr' ? '/' : '/en'" class="logo-sticker" aria-label="Fleurs et Cadeaux">
              <img :src="flowersUrl" alt="Fleurs et Cadeaux" class="h-[42px] w-[42px] object-contain md:h-[50px] md:w-[50px]" />
            </NuxtLink>

            <div class="flex items-center gap-3 md:gap-6">
              <a :href="RESERVATION_URL" target="_blank" rel="noopener noreferrer" class="ticket">
                <span class="ticket-main">{{ t.reserve }}</span>
                <span class="ticket-stub">{{ t.admit }}</span>
              </a>

              <NuxtLink
                :to="otherLangPath"
                :hreflang="lang === 'fr' ? 'en-CA' : 'fr-CA'"
                class="font-typewriter text-[14px] font-bold underline decoration-pink decoration-2 underline-offset-4"
              >{{ lang === 'fr' ? 'EN' : 'FR' }}</NuxtLink>

              <button
                type="button"
                :aria-expanded="isOpen"
                aria-label="Menu"
                class="relative grid h-12 w-12 place-items-center border-2 border-ink bg-acid shadow-[3px_3px_0_#0d0d0d] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                @click="isOpen = !isOpen"
              >
                <span class="absolute h-[3px] w-7 bg-ink transition-transform" :class="isOpen ? 'rotate-45' : '-translate-y-2'" />
                <span class="absolute h-[3px] w-7 bg-ink transition-opacity" :class="isOpen ? 'opacity-0' : ''" />
                <span class="absolute h-[3px] w-7 bg-ink transition-transform" :class="isOpen ? '-rotate-45' : 'translate-y-2'" />
              </button>
            </div>
          </div>

          <nav class="overflow-hidden transition-[max-height] duration-300" :class="isOpen ? 'max-h-[480px]' : 'max-h-0'">
            <ul class="border-t-[3px] border-ink px-4 py-4">
              <li v-for="(link, i) in navLinks" :key="link.label" :class="link.mobileOnly ? 'md:hidden' : ''">
                <a
                  :href="link.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  :download="link.download || undefined"
                  class="nav-link block py-1.5 text-center font-anton text-[30px] uppercase leading-none md:text-[40px]"
                  :style="{ '--tilt': (i % 2 ? 1.5 : -1.5) + 'deg' }"
                  @click="isOpen = false"
                >{{ link.label }}</a>
              </li>
              <li class="mt-4 flex justify-center gap-4 border-t-2 border-dashed border-ink pt-4">
                <a href="https://www.facebook.com/fleurs.cadeaux/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" class="social-chip">
                  <svg viewBox="0 0 24 24" class="h-5 w-5" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                </a>
                <a href="https://www.instagram.com/fleurs_cadeaux/?hl=en" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="social-chip">
                  <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="2" y="2" width="20" height="20" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
      <div v-if="isOpen" class="fixed inset-0 z-0 bg-ink/60" @click="isOpen = false" />
    </header>

    <main>
      <!-- ============ HERO ============ -->
      <section class="hero relative isolate">
        <div class="absolute inset-0 overflow-hidden">
          <img :src="headerBgUrl" alt="" class="xerox h-full w-full object-cover" />
          <div class="absolute inset-0 bg-pink mix-blend-multiply" />
          <div class="halftone absolute inset-0" />
          <div class="absolute inset-0" style="background: linear-gradient(to bottom, transparent 45%, #0d0d0d)" />
        </div>

        <!-- Sharpie rose doodle -->
        <svg class="doodle-rose absolute right-[6%] top-[110px] w-[90px] md:left-[44%] md:right-auto md:top-[120px] md:w-[130px]" viewBox="0 0 100 140" fill="none" stroke="#e8ff3a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M50 52c-14 0-22-10-20-22 2-11 12-18 22-16 12 2 18 12 15 22-2 8-10 12-17 10-6-2-8-8-6-13 2-4 7-5 10-2" />
          <path d="M30 32c-6 8-4 20 6 26 8 5 22 4 30-6 5-6 6-14 3-20" />
          <path d="M50 58c2 20-2 40 0 78" />
          <path d="M50 92c-10-10-22-10-30-4 10 8 22 8 30 4z" />
          <path d="M51 104c10-8 22-8 28-2-8 6-20 6-28 2z" />
          <path d="M44 78l-6-4M56 118l6-3" />
        </svg>

        <div class="absolute inset-x-0 bottom-[-96px] z-20 px-4 md:bottom-[-110px] md:left-10 md:right-auto md:px-0 lg:left-24 xl:left-36">
          <div class="flex items-end justify-between gap-3 pb-2">
            <span class="label-tape -rotate-2">{{ t.left }}</span>
            <span class="label-tape label-tape--pink rotate-3">{{ t.right }}</span>
          </div>
          <h1 class="hero-title font-anton uppercase leading-[0.86] text-paper">
            <span class="block -rotate-2">Fleurs <span class="amp">&amp;</span></span>
            <span class="block rotate-1">
              <span v-for="(l, i) in ransom('Cadeaux', 21)" :key="i" class="jitter" :style="{ '--r': l.rot, '--y': l.y }">{{ l.ch }}</span>
            </span>
          </h1>
        </div>

        <!-- Desktop food video: kept clean, just taped on -->
        <div class="photo-pin absolute right-8 z-30 hidden rotate-[2.5deg] md:bottom-[-170px] md:block md:w-[40%] lg:bottom-[-210px] xl:w-[36%]">
          <span class="tape tape-tl" /><span class="tape tape-br" />
          <video ref="heroVideo" :src="foodVideoUrl" class="block w-full" autoplay loop muted playsinline preload="auto" @canplay="play(heroVideo)" />
          <span class="slap absolute -bottom-6 -left-10 -rotate-12">Saké!!</span>
        </div>
      </section>

      <!-- ============ ABOUT ============ -->
      <section class="relative px-4 pt-[130px] pb-16 md:px-10 md:pt-[150px] md:pb-24 lg:px-24 xl:px-36">
        <div class="about-paper relative max-w-[640px] -rotate-1 bg-paper px-6 py-9 text-ink md:px-10 md:py-12" :style="{ clipPath: tornAbout }">
          <p class="font-typewriter text-[17px] leading-[1.55] md:text-[19px] xl:text-[21px]">{{ t.about }}</p>
        </div>
        <span class="staple absolute left-[14%] top-[122px] md:top-[142px]" aria-hidden="true" />
      </section>

      <!-- ============ CAUTION TAPE ============ -->
      <div class="relative z-10 -my-2 overflow-hidden">
        <div class="caution -rotate-2">
          <div class="marquee flex w-max items-center gap-8 py-2.5">
            <template v-for="n in 16" :key="n">
              <span class="caution-text">{{ t.left }}</span><span class="caution-star">✶</span>
              <span class="caution-text">{{ t.right }}</span><span class="caution-star">✶</span>
            </template>
          </div>
        </div>
      </div>

      <!-- Mobile food video -->
      <section class="relative px-4 pt-14 md:hidden">
        <div class="photo-pin relative rotate-[-1.5deg]">
          <span class="tape tape-tl" /><span class="tape tape-tr" />
          <video ref="mobileVideo" :src="foodVideoUrl" class="block w-full" autoplay loop muted playsinline preload="auto" @canplay="play(mobileVideo)" />
        </div>
        <img :src="stickerUrl" alt="" class="sticker-cut absolute -bottom-8 right-2 w-[130px] rotate-[18deg]" />
      </section>

      <!-- ============ MENU + INFO ============ -->
      <div class="grid gap-10 px-4 pt-16 md:grid-cols-2 md:gap-14 md:px-10 md:pt-28 lg:px-24 xl:px-36">
        <!-- Left column -->
        <div class="flex flex-col gap-14">
          <!-- Menu -->
          <section class="relative">
            <h2 class="ransom text-[56px] leading-[1.05] md:text-[78px] xl:text-[96px]">
              <span class="block">
                <span v-for="(l, i) in ransom(t.menuHeading[0], 5)" :key="'a' + i" :class="[l.cls, { 'rn-space': l.space }]" :style="{ '--r': l.rot, '--y': l.y }">{{ l.ch }}</span>
              </span>
              <span class="block pl-8">
                <span v-for="(l, i) in ransom(t.menuHeading[1], 13)" :key="'b' + i" :class="[l.cls, { 'rn-space': l.space }]" :style="{ '--r': l.rot, '--y': l.y }">{{ l.ch }}</span>
              </span>
            </h2>

            <div class="mt-8 flex flex-wrap items-center gap-5">
              <a :href="menuUrl" target="_blank" rel="noopener noreferrer" download class="btn-hard">{{ t.menu }} ↓</a>
              <a :href="RESERVATION_URL" target="_blank" rel="noopener noreferrer" class="ticket ticket--lg">
                <span class="ticket-main">{{ t.reserve }}</span>
                <span class="ticket-stub">{{ t.admit }}</span>
              </a>
            </div>
            <p class="mt-4 font-typewriter text-[12px] text-paper/70">{{ t.disclaimer }}</p>

            <img :src="sashimiUrl" alt="" class="sashimi pointer-events-none absolute -right-4 top-[150px] hidden w-[180px] lg:block xl:w-[210px]" />
          </section>

          <!-- Sans Soleil -->
          <section class="ss-block relative border-[3px] border-paper p-5 md:p-7">
            <span class="absolute -top-4 left-4 bg-ink px-2 font-typewriter text-[12px] uppercase tracking-[0.15em] text-acid">{{ t.eyebrow }}</span>
            <div class="flex items-center gap-5">
              <img :src="sansSoleilLogoUrl" alt="Sans Soleil" class="spray h-28 w-28 shrink-0 object-contain md:h-36 md:w-36" />
              <div>
                <p class="font-serif-fancy text-[26px] italic leading-[1.05] md:text-[30px]">{{ t.ssBody }}</p>
                <a :href="SANS_SOLEIL_URL" target="_blank" rel="noopener noreferrer" class="mt-3 inline-block bg-pink px-2 py-1 font-anton text-[15px] uppercase tracking-[0.06em] text-ink hover:bg-acid">{{ t.ssCta }} →</a>
              </div>
            </div>
          </section>

          <!-- Newsletter: telephone-pole flyer with tear-off tabs -->
          <section class="flyer relative mx-auto w-full max-w-[460px] rotate-[1.5deg] md:mx-0">
            <span class="staple staple--flyer absolute left-1/2 top-1 z-10 -translate-x-1/2" aria-hidden="true" />
            <div class="bg-acid px-6 pb-6 pt-8 text-ink" :style="{ clipPath: tornFlyer }">
              <span class="font-typewriter text-[12px] uppercase tracking-[0.2em]">{{ t.nlLabel }}</span>
              <p class="mt-2 font-marker text-[36px] leading-[1.05] md:text-[42px]">{{ t.nlHeading }}</p>
              <p class="mt-3 font-typewriter text-[14px] leading-[1.5]">{{ t.nlBody }}</p>
              <a :href="FORM_URL" target="_blank" rel="noopener noreferrer" class="btn-hard btn-hard--ink mt-5">{{ t.nlButton }} →</a>
            </div>
            <div class="tabs flex" aria-hidden="true">
              <a v-for="n in 6" :key="n" :href="FORM_URL" target="_blank" rel="noopener noreferrer" tabindex="-1" class="tab" :class="{ 'tab--torn': n === 3 }">{{ t.tab }}</a>
            </div>
          </section>
        </div>

        <!-- Right column: info -->
        <section class="flex flex-col gap-8">
          <div class="photo-pin relative ml-8 rotate-[1.5deg]">
            <span class="tape tape-tr" /><span class="tape tape-bl" />
            <img :src="infoImageUrl" alt="" class="block w-full object-cover" />
          </div>

          <div class="flex gap-5 md:gap-6">
            <div class="photo-pin relative w-[44%] max-w-[300px] shrink-0 -rotate-2 self-start">
              <span class="tape tape-tl" />
              <img :src="infoCardUrl" alt="" class="block w-full object-cover" />
            </div>

            <!-- Gig-flyer hours -->
            <div class="gig flex-1 border-[3px] border-pink p-3 md:p-4">
              <h3 class="stamp mb-3 inline-block font-anton text-[15px] uppercase leading-tight md:text-[18px]">{{ t.hours }}</h3>
              <ul class="font-typewriter text-[12.5px] md:text-[14px] xl:text-[15px]">
                <li v-for="(d, i) in t.days" :key="i" class="flex justify-between border-b border-dashed border-paper/30 py-[3px]">
                  <span class="uppercase">{{ d }}</span><span>{{ times[i] }}</span>
                </li>
              </ul>
              <p class="mt-2 -rotate-3 font-marker text-[16px] text-acid md:text-[18px]">{{ t.nightly }}!</p>
            </div>
          </div>

          <address class="font-typewriter not-italic text-[14px] leading-[1.6] md:text-[16px]">
            <a :href="MAPS_URL" target="_blank" rel="noopener noreferrer" class="hl">1002 Rue Saint-Urbain<br />Montréal, H2Z 1K6</a><br />
            <a href="tel:+15148664411" class="hl mt-2 inline-block">+1 514-866-4411</a><br />
            <a href="mailto:info@fleursetcadeaux.com" class="hl">info@fleursetcadeaux.com</a>
          </address>
        </section>
      </div>

      <!-- ============ FOOTER ============ -->
      <footer class="relative mt-20 border-t-[3px] border-paper px-4 py-10 md:px-10">
        <div class="flex flex-col items-center gap-5">
          <div class="flex gap-4">
            <a href="https://www.facebook.com/fleurs.cadeaux/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" class="social-chip social-chip--lg">
              <svg viewBox="0 0 24 24" class="h-7 w-7" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
            </a>
            <a href="https://www.instagram.com/fleurs_cadeaux/?hl=en" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="social-chip social-chip--lg">
              <svg viewBox="0 0 24 24" class="h-7 w-7" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="2" y="2" width="20" height="20" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
            </a>
          </div>
          <p class="font-typewriter text-[12px] uppercase tracking-[0.2em] text-paper/60">Fleurs &amp; Cadeaux · Montréal</p>
        </div>
      </footer>
    </main>
  </div>
</template>

<style scoped>
/* ---------- palette & type ---------- */
.punk {
  --ink: #0d0d0d;
  --paper: #f4efe4;
  --pink: #ff2e88;
  --acid: #e8ff3a;
}
.bg-ink { background-color: var(--ink); }
.bg-paper { background-color: var(--paper); }
.bg-pink { background-color: var(--pink); }
.bg-acid { background-color: var(--acid); }
.text-ink { color: var(--ink); }
.text-paper { color: var(--paper); }
.text-paper\/70 { color: rgb(244 239 228 / 0.7); }
.text-paper\/60 { color: rgb(244 239 228 / 0.6); }
.text-acid { color: var(--acid); }
.border-ink { border-color: var(--ink); }
.border-paper { border-color: var(--paper); }
.border-paper\/30 { border-color: rgb(244 239 228 / 0.3); }
.border-pink { border-color: var(--pink); }
.decoration-pink { text-decoration-color: var(--pink); }
.bg-ink\/60 { background-color: rgb(13 13 13 / 0.6); }

.font-anton { font-family: 'Anton', Impact, sans-serif; }
.font-typewriter { font-family: 'Special Elite', 'Courier New', monospace; }
.font-marker { font-family: 'Permanent Marker', 'Comic Sans MS', cursive; }
.font-serif-fancy { font-family: 'DM Serif Display', Georgia, serif; }

/* ---------- texture ---------- */
.grain {
  opacity: 0.12;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  mix-blend-mode: overlay;
}
.xerox { filter: grayscale(1) contrast(1.7) brightness(0.95); }
.halftone {
  background-image: radial-gradient(rgb(13 13 13 / 0.55) 1.1px, transparent 1.7px);
  background-size: 6px 6px;
  mix-blend-mode: multiply;
}

/* ---------- nav ---------- */
.hard-box {
  border: 3px solid var(--ink);
  box-shadow: 6px 6px 0 var(--pink);
}
.logo-sticker {
  display: grid;
  place-items: center;
  background: var(--acid);
  border: 2px solid var(--ink);
  padding: 2px;
  transform: rotate(-6deg);
}
.nav-link { transform: rotate(var(--tilt)); }
.nav-link:hover { background: var(--ink); color: var(--acid); }

/* ---------- ticket stub button ---------- */
.ticket {
  display: flex;
  align-items: stretch;
  transform: rotate(-2deg);
  filter: drop-shadow(3px 3px 0 var(--ink));
  transition: transform 0.15s;
}
.ticket:hover { transform: rotate(0) scale(1.04); }
.ticket-main,
.ticket-stub {
  background: var(--pink);
  color: var(--ink);
  display: flex;
  align-items: center;
}
.ticket-main {
  font-family: 'Anton', Impact, sans-serif;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-size: 15px;
  padding: 8px 14px;
  border-right: 3px dashed var(--ink);
  /* notches */
  -webkit-mask: radial-gradient(circle 6px at 100% 0, #0000 98%, #000) top/100% 51% no-repeat,
    radial-gradient(circle 6px at 100% 100%, #0000 98%, #000) bottom/100% 51% no-repeat;
  mask: radial-gradient(circle 6px at 100% 0, #0000 98%, #000) top/100% 51% no-repeat,
    radial-gradient(circle 6px at 100% 100%, #0000 98%, #000) bottom/100% 51% no-repeat;
}
.ticket-stub {
  font-family: 'Special Elite', monospace;
  font-size: 10px;
  text-transform: uppercase;
  padding: 0 10px;
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  background: var(--acid);
}
.ticket--lg .ticket-main { font-size: 22px; padding: 12px 22px; }
.ticket--lg .ticket-stub { font-size: 11px; padding: 0 12px; }

/* ---------- hero ---------- */
.hero { height: calc(75svh - 40px); }
@media (min-width: 768px) { .hero { height: 82vh; } }
.hero-title { font-size: clamp(88px, 26vw, 120px); }
@media (min-width: 768px) { .hero-title { font-size: clamp(96px, 11vw, 168px); } }
.hero-title > span { text-shadow: 6px 6px 0 var(--pink); }
.amp {
  display: inline-block;
  font-family: 'DM Serif Display', Georgia, serif;
  font-style: italic;
  color: var(--ink);
  background: var(--acid);
  padding: 0 0.12em;
  margin-left: 0.04em;
  text-shadow: none;
  transform: rotate(8deg) translateY(-0.04em);
  box-shadow: 6px 6px 0 var(--ink);
}
.jitter {
  display: inline-block;
  transform: rotate(var(--r)) translateY(var(--y));
}
.label-tape {
  font-family: 'Special Elite', monospace;
  text-transform: uppercase;
  font-size: 14px;
  letter-spacing: 0.08em;
  background: var(--paper);
  color: var(--ink);
  padding: 3px 10px;
  box-shadow: 3px 3px 0 var(--ink);
}
.label-tape--pink { background: var(--acid); }
.doodle-rose { transform: rotate(14deg); filter: drop-shadow(3px 3px 0 var(--ink)); }

/* ---------- photos: clean, just pinned up ---------- */
.photo-pin {
  border: 3px solid var(--ink);
  outline: 6px solid var(--paper);
  box-shadow: 14px 14px 0 var(--pink);
}
.tape {
  position: absolute;
  z-index: 2;
  width: 110px;
  height: 30px;
  background: rgb(232 255 58 / 0.78);
  box-shadow: 0 1px 0 rgb(0 0 0 / 0.15);
  clip-path: polygon(3% 0, 97% 4%, 100% 50%, 96% 100%, 2% 96%, 0 45%);
}
.tape-tl { top: -16px; left: -34px; transform: rotate(-32deg); }
.tape-tr { top: -16px; right: -34px; transform: rotate(32deg); }
.tape-bl { bottom: -14px; left: -30px; transform: rotate(28deg); }
.tape-br { bottom: -14px; right: -30px; transform: rotate(-30deg); }
.slap {
  font-family: 'Permanent Marker', cursive;
  font-size: 34px;
  color: var(--ink);
  background: var(--acid);
  border: 3px solid var(--ink);
  padding: 2px 16px;
  box-shadow: 5px 5px 0 var(--ink);
}
.sticker-cut { filter: drop-shadow(0 0 0 #fff) drop-shadow(4px 4px 0 var(--pink)); }
.sashimi { filter: drop-shadow(10px 10px 0 var(--pink)); transform: rotate(12deg); }

/* ---------- about paper ---------- */
.about-paper { box-shadow: none; }
.about-paper::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: repeating-linear-gradient(transparent 0 31px, rgb(255 46 136 / 0.15) 31px 32px);
  pointer-events: none;
}
.staple {
  width: 34px;
  height: 7px;
  border: 2px solid #9a9a9a;
  border-bottom: none;
  background: linear-gradient(#d8d8d8, #8a8a8a);
  transform: rotate(-8deg);
  z-index: 5;
}
.staple--flyer { transform: translateX(-50%) rotate(4deg); }

/* ---------- caution tape ---------- */
.caution {
  margin: 0 -20px;
  background: repeating-linear-gradient(-45deg, var(--acid) 0 22px, var(--ink) 22px 44px);
  border-block: 4px solid var(--ink);
}
.caution > div { background: var(--acid); margin: 8px 0; }
.caution-text {
  font-family: 'Anton', Impact, sans-serif;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-size: 18px;
  color: var(--ink);
  white-space: nowrap;
}
.caution-star { color: var(--pink); font-size: 22px; -webkit-text-stroke: 1px var(--ink); }
.marquee { animation: marquee 50s linear infinite; }
@keyframes marquee { to { transform: translateX(-50%); } }

/* ---------- ransom-note letters ---------- */
.ransom > span > span {
  display: inline-block;
  margin: 0 0.02em;
  padding: 0 0.08em;
  line-height: 1;
  transform: rotate(var(--r)) translateY(var(--y));
}
.rn-space { width: 0.3em; background: none !important; box-shadow: none !important; }
.rn-0 { font-family: 'Anton', sans-serif; text-transform: uppercase; background: var(--paper); color: var(--ink); }
.rn-1 { font-family: 'DM Serif Display', serif; font-style: italic; background: var(--pink); color: var(--ink); }
.rn-2 { font-family: 'Special Elite', monospace; background: var(--ink); color: var(--paper); border: 2px solid var(--paper); }
.rn-3 { font-family: 'Inter', sans-serif; font-weight: 900; text-transform: uppercase; background: var(--acid); color: var(--ink); }
.rn-4 { font-family: 'Permanent Marker', cursive; color: var(--pink); }
.rn-5 { font-family: 'DM Serif Display', serif; text-transform: uppercase; background: var(--paper); color: var(--pink); box-shadow: 3px 3px 0 var(--pink); }

/* ---------- buttons ---------- */
.btn-hard {
  display: inline-block;
  font-family: 'Anton', Impact, sans-serif;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-size: 20px;
  padding: 10px 26px;
  background: var(--paper);
  color: var(--ink);
  border: 3px solid var(--ink);
  outline: 3px solid var(--paper);
  box-shadow: 8px 8px 0 var(--pink);
  transition: transform 0.1s, box-shadow 0.1s;
}
.btn-hard:hover { transform: translate(4px, 4px); box-shadow: 4px 4px 0 var(--pink); }
.btn-hard--ink { background: var(--ink); color: var(--acid); outline: none; box-shadow: 6px 6px 0 var(--pink); font-size: 18px; }

/* ---------- Sans Soleil ---------- */
.ss-block { box-shadow: 10px 10px 0 var(--acid); }
.spray {
  filter: brightness(0) invert(42%) sepia(95%) saturate(4500%) hue-rotate(310deg) drop-shadow(0 0 3px var(--pink)) drop-shadow(0 0 10px rgb(255 46 136 / 0.6));
  animation: spin 14s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* ---------- flyer ---------- */
.flyer { filter: drop-shadow(8px 8px 0 var(--pink)); }
.tabs { margin-top: -1px; }
.tab {
  flex: 1;
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  background: var(--acid);
  color: var(--ink);
  font-family: 'Special Elite', monospace;
  font-size: 11px;
  text-transform: uppercase;
  padding: 10px 0;
  text-align: center;
  border-left: 2px dashed var(--ink);
}
.tab:last-child { border-left: none; }
.tab--torn { visibility: hidden; }

/* ---------- info ---------- */
.gig { box-shadow: 8px 8px 0 var(--paper); }
.stamp {
  color: var(--pink);
  border: 3px double var(--pink);
  padding: 2px 8px;
  transform: rotate(-3deg);
}
.hl {
  background: linear-gradient(transparent 55%, var(--pink) 55%);
  color: var(--paper);
}
.hl:hover { background: var(--acid); color: var(--ink); }

/* ---------- socials ---------- */
.social-chip {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  background: var(--pink);
  color: var(--ink);
  border: 2px solid var(--ink);
  box-shadow: 3px 3px 0 var(--ink);
}
.social-chip--lg { width: 58px; height: 58px; border-color: var(--paper); box-shadow: 5px 5px 0 var(--acid); }
.social-chip:hover { background: var(--acid); }

@media (prefers-reduced-motion: reduce) {
  .marquee, .spray { animation: none; }
}
</style>
