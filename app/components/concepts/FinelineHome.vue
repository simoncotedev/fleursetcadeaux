<script setup>
// Concept "Fine line": fine-line tattoo drawings at night. Desktop is a split
// screen: a fixed left panel with the essentials, photos scroll on the right.
import { ref } from 'vue'
import headerBgUrl from '../../assets/concept1/header-bg.webp'
import foodVideoUrl from '../../assets/concept1/food-bg.webm'
import infoCardUrl from '../../assets/concept1/info-card.webp'
import infoImageUrl from '../../assets/concept1/info-image.webp'
import sansSoleilLogoUrl from '../../assets/concept1/sanssoleil.webp'
import { HOURS, LINKS, useHomeCopy } from '../../composables/useHomeCopy'

useHead({
  link: [{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Italiana&family=Pinyon+Script&family=EB+Garamond:ital@0;1&display=swap' }],
})

const { lang, menuUrl, t, navLinks } = useHomeCopy()
const self = (l) => (l === 'fr' ? '/concepts/fineline' : '/en/concepts/fineline')
const isOpen = ref(false)
</script>

<template>
  <div class="fine min-h-dvh lg:grid lg:grid-cols-[minmax(400px,40%)_1fr]">
    <!-- Left panel (sticky on desktop) -->
    <aside class="panel relative flex flex-col px-6 py-6 lg:sticky lg:top-0 lg:h-dvh lg:px-12 lg:py-10">
      <div class="flex items-center justify-between">
        <button class="label" :aria-expanded="isOpen" @click="isOpen = !isOpen">{{ isOpen ? '✕' : 'Menu' }}</button>
        <NuxtLink :to="self(lang === 'fr' ? 'en' : 'fr')" class="label">{{ lang === 'fr' ? 'EN' : 'FR' }}</NuxtLink>
      </div>
      <nav v-if="isOpen" class="mt-6 flex flex-col gap-3 border-y border-bone/20 py-5">
        <a v-for="l in navLinks" :key="l.label" :href="l.href" target="_blank" rel="noopener noreferrer" :download="l.download || undefined" class="font-display text-[26px] hover:text-rose">{{ l.label }}</a>
      </nav>

      <div class="my-auto flex flex-col items-center py-10 text-center">
        <!-- Fine-line rose (original drawing) -->
        <svg class="w-[96px] lg:w-[110px]" viewBox="0 0 120 200" fill="none" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <g stroke="#c2384a">
            <path d="M60 48c-4-2-8 2-6 6 2 5 10 5 13 0 3-6-2-13-10-13-9 0-15 8-13 16 2 9 13 13 22 8" />
            <path d="M40 40c-6-10 4-20 14-18M80 40c6-10-4-20-14-18" />
            <path d="M38 52c-8 6-8 22 4 30 8 5 20 6 30 0 10-6 14-18 8-28" />
            <path d="M36 46c-14 4-18 22-8 34 8 10 24 14 34 10M84 46c14 4 18 22 8 34-8 10-24 14-34 10" />
          </g>
          <g stroke="#e9e1d3">
            <path d="M60 92c-2 30 4 60 0 100" />
            <path d="M60 130c-14-10-30-8-36 2 12 6 26 6 36-2zM60 130l-28 2" />
            <path d="M61 155c12-10 28-10 34 0-12 6-24 6-34 0zM61 155h30" />
            <path d="M59 112l-5-3M62 172l5-3M60 186l-4-2" />
          </g>
        </svg>
        <h1 class="font-display mt-8 text-[46px] leading-[1.05] tracking-[0.08em] lg:text-[58px]">FLEURS<br /><span class="script">&amp;</span> CADEAUX</h1>
        <p class="label mt-5 text-bone/60">{{ t.left }} <span class="text-rose">·</span> {{ t.right }}</p>
        <div class="mt-9 flex flex-wrap justify-center gap-3">
          <a :href="LINKS.reservation" target="_blank" rel="noopener noreferrer" class="btn btn--fill">{{ t.reserve }}</a>
          <a :href="menuUrl" target="_blank" rel="noopener noreferrer" download class="btn">{{ t.menu }}</a>
        </div>
        <p class="mt-3 font-body text-[13px] italic text-bone/50">{{ t.disclaimer }}</p>
      </div>

      <div class="grid grid-cols-2 gap-6 border-t border-bone/20 pt-5 font-body text-[14px] leading-[1.5] text-bone/80">
        <div>
          <p class="label mb-2 text-bone/50">{{ t.hours }}</p>
          <p>{{ t.days[0] }} – {{ t.days[6] }}<br />{{ HOURS }}</p>
        </div>
        <address class="not-italic">
          <a :href="LINKS.maps" target="_blank" rel="noopener noreferrer" class="ul">1002 Rue Saint-Urbain<br />Montréal, H2Z 1K6</a><br />
          <a href="tel:+15148664411" class="ul">+1 514-866-4411</a>
        </address>
      </div>
    </aside>

    <!-- Right: scrolling story -->
    <main class="lg:border-l lg:border-bone/15">
      <img :src="headerBgUrl" alt="" class="h-[70svh] w-full object-cover lg:h-dvh" />

      <section class="relative px-6 py-20 lg:px-20 lg:py-28">
        <svg class="sparkle absolute right-10 top-10" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1v22M1 12h22M5 5l14 14M19 5L5 19" /></svg>
        <p class="font-body text-[24px] leading-[1.5] lg:text-[30px]">{{ t.about }}</p>
      </section>

      <div class="grid gap-3 px-3 lg:grid-cols-5">
        <video :src="foodVideoUrl" class="h-full w-full object-cover lg:col-span-3" autoplay loop muted playsinline preload="auto" />
        <div class="grid gap-3 lg:col-span-2">
          <img :src="infoImageUrl" alt="" class="h-full w-full object-cover" />
          <img :src="infoCardUrl" alt="" class="h-full w-full object-cover" />
        </div>
      </div>

      <!-- Full week, for those who scroll -->
      <section class="px-6 py-20 lg:px-20 lg:py-24">
        <h2 class="script text-[52px] leading-none text-rose lg:text-[64px]">{{ t.hours }}</h2>
        <ul class="mt-8 max-w-[520px] font-body text-[18px]">
          <li v-for="d in t.days" :key="d" class="flex justify-between border-b border-bone/15 py-2.5"><span>{{ d }}</span><span>{{ HOURS }}</span></li>
        </ul>
        <p class="mt-6 font-body text-[17px]"><a href="mailto:info@fleursetcadeaux.com" class="ul">info@fleursetcadeaux.com</a></p>
      </section>

      <section class="flex flex-col items-start gap-8 border-y border-bone/15 px-6 py-16 lg:flex-row lg:items-center lg:px-20">
        <img :src="sansSoleilLogoUrl" alt="Sans Soleil" class="h-28 w-28 shrink-0 opacity-90 invert" />
        <div>
          <p class="label text-bone/50">{{ t.eyebrow }}</p>
          <p class="font-display mt-3 text-[34px] leading-[1.15]">{{ t.ssBody }}</p>
          <a :href="LINKS.sansSoleil" target="_blank" rel="noopener noreferrer" class="label ul mt-4 inline-block">{{ t.ssCta }} →</a>
        </div>
      </section>

      <section class="px-6 py-20 lg:px-20 lg:py-24">
        <p class="label text-bone/50">{{ t.nlLabel }}</p>
        <h2 class="script mt-3 text-[56px] leading-none lg:text-[72px]">{{ t.nlHeading }}</h2>
        <p class="mt-5 max-w-[460px] font-body text-[18px] text-bone/75">{{ t.nlBody }}</p>
        <a :href="LINKS.newsletter" target="_blank" rel="noopener noreferrer" class="btn mt-8">{{ t.nlButton }}</a>
      </section>

      <footer class="flex flex-col gap-3 border-t border-bone/15 px-6 py-8 lg:flex-row lg:justify-between lg:px-20">
        <div class="flex gap-6">
          <a :href="LINKS.facebook" target="_blank" rel="noopener noreferrer" class="label hover:text-rose">Facebook</a>
          <a :href="LINKS.instagram" target="_blank" rel="noopener noreferrer" class="label hover:text-rose">Instagram</a>
        </div>
        <p class="label text-bone/50">{{ t.credit }} <a :href="LINKS.designer" target="_blank" rel="noopener" class="ul">insolite ↗</a></p>
      </footer>
    </main>
  </div>
</template>

<style scoped>
.fine {
  --night: #100e0d;
  --bone: #e9e1d3;
  --rose: #c2384a;
  background: var(--night);
  color: var(--bone);
}
.panel { background: var(--night); }
.text-rose, .hover\:text-rose:hover { color: var(--rose); }
.text-bone\/50 { color: rgb(233 225 211 / 0.5); }
.text-bone\/60 { color: rgb(233 225 211 / 0.6); }
.text-bone\/75 { color: rgb(233 225 211 / 0.75); }
.text-bone\/80 { color: rgb(233 225 211 / 0.8); }
.border-bone\/15 { border-color: rgb(233 225 211 / 0.15); }
.border-bone\/20 { border-color: rgb(233 225 211 / 0.2); }

.font-display { font-family: 'Italiana', Georgia, serif; }
.font-body { font-family: 'EB Garamond', Georgia, serif; }
.script { font-family: 'Pinyon Script', cursive; font-weight: 400; letter-spacing: 0; }
.label { font-family: 'Inter', sans-serif; font-size: 11px; letter-spacing: 0.22em; text-transform: uppercase; }

.btn {
  display: inline-block;
  font-family: 'Inter', sans-serif;
  font-size: 11px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  padding: 13px 26px;
  border: 1px solid var(--bone);
  border-radius: 999px;
  transition: background 0.2s, color 0.2s;
}
.btn:hover { background: var(--bone); color: var(--night); }
.btn--fill { background: var(--rose); border-color: var(--rose); color: var(--bone); }
.btn--fill:hover { background: transparent; color: var(--bone); }
.ul { border-bottom: 1px solid rgb(194 56 74 / 0.7); }
.sparkle { width: 22px; height: 22px; stroke: var(--bone); stroke-width: 0.8; opacity: 0.6; }
</style>
