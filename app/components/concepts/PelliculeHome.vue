<script setup>
// Concept "Pellicule": film strips on a lightbox, marked up with a red grease
// pencil, and label-maker tape for buttons and hours. DIY and playful.
import { ref } from 'vue'
import emblemUrl from '../../assets/concept1/image.png'
import roseUrl from '../../assets/concept1/rose.png'
import headerBgUrl from '../../assets/concept1/header-bg.webp'
import foodVideoUrl from '../../assets/concept1/food-bg.webm'
import infoCardUrl from '../../assets/concept1/info-card.webp'
import infoImageUrl from '../../assets/concept1/info-image.webp'
import sansSoleilLogoUrl from '../../assets/concept1/sanssoleil.webp'
import { HOURS, LINKS, useHomeCopy } from '../../composables/useHomeCopy'

useHead({
  link: [{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Permanent+Marker&family=IBM+Plex+Mono:ital,wght@0,400;0,600;1,400&display=swap' }],
})

const { lang, menuUrl, t, navLinks } = useHomeCopy()
const self = (l) => (l === 'fr' ? '/concepts/pellicule' : '/en/concepts/pellicule')
const isOpen = ref(false)
const short = { fr: ['LUN', 'MAR', 'MER', 'JEU', 'VEN', 'SAM', 'DIM'], en: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'] }
const frames = [
  { kind: 'img', src: headerBgUrl, n: '07' },
  { kind: 'video', src: foodVideoUrl, n: '08', pick: true },
  { kind: 'img', src: infoImageUrl, n: '09' },
  { kind: 'img', src: infoCardUrl, n: '10' },
]
// A loose, hand-drawn loop (original path) used for the grease-pencil circles
const LOOP = 'M20 52C14 26 52 8 104 8c52 0 92 14 92 42 0 30-46 46-98 44C46 92 8 78 12 50 15 30 42 18 70 14'
</script>

<template>
  <div class="lightbox min-h-dvh overflow-x-hidden">
    <header class="sticky top-0 z-40 bg-film text-white/90">
      <div class="mx-auto flex max-w-[1240px] items-center justify-between px-4 py-2">
        <NuxtLink :to="self(lang)" class="flex items-center gap-2"><img :src="roseUrl" alt="" class="h-7" /><span class="edge hidden sm:inline">FLEURS ET CADEAUX · 1002</span></NuxtLink>
        <div class="flex items-center gap-4">
          <a :href="LINKS.reservation" target="_blank" rel="noopener noreferrer" class="dymo hidden sm:inline-block">{{ t.reserve }}</a>
          <NuxtLink :to="self(lang === 'fr' ? 'en' : 'fr')" class="edge">{{ lang === 'fr' ? 'EN' : 'FR' }}</NuxtLink>
          <button class="edge" :aria-expanded="isOpen" @click="isOpen = !isOpen">{{ isOpen ? '✕' : 'MENU' }}</button>
        </div>
      </div>
      <nav v-if="isOpen" class="flex flex-wrap justify-center gap-3 border-t border-white/15 px-4 py-4">
        <a :href="LINKS.reservation" target="_blank" rel="noopener noreferrer" class="dymo sm:hidden">{{ t.reserve }}</a>
        <a v-for="l in navLinks" :key="l.label" :href="l.href" target="_blank" rel="noopener noreferrer" :download="l.download || undefined" class="dymo">{{ l.label }}</a>
      </nav>
    </header>

    <main>
      <!-- Intro: logo label stuck on the lightbox, circled -->
      <section class="mx-auto grid max-w-[1240px] items-center gap-10 px-5 pt-12 md:grid-cols-2 md:px-10 md:pt-16">
        <div class="relative mx-auto w-full max-w-[460px]">
          <div class="label-sheet rotate-[-2deg]"><img :src="emblemUrl" alt="Fleurs et Cadeaux, 1002 Saint-Urbain, Montréal, Québec" class="w-full" /></div>
          <svg class="grease absolute -inset-x-6 -inset-y-8 h-[calc(100%+64px)] w-[calc(100%+48px)]" viewBox="0 0 210 100" preserveAspectRatio="none" aria-hidden="true"><path :d="LOOP" /></svg>
        </div>
        <div>
          <h1 class="marker text-[clamp(54px,7vw,96px)] leading-[0.95]">Fleurs<br />&amp; Cadeaux</h1>
          <p class="marker mt-3 text-[22px] text-red">{{ t.left }} / {{ t.right }}</p>
          <p class="mono mt-6 max-w-[520px] text-[16px] leading-[1.7]">{{ t.about }}</p>
        </div>
      </section>

      <!-- Film strip 1 -->
      <section class="relative mt-16 md:mt-24">
        <div class="strip -rotate-1">
          <div class="strip-track">
            <figure v-for="f in frames" :key="f.n" class="frame">
              <span class="edge frame-n">{{ f.n }} ▸ {{ f.n }}A</span>
              <img v-if="f.kind === 'img'" :src="f.src" alt="" />
              <video v-else :src="f.src" autoplay loop muted playsinline preload="auto" />
              <svg v-if="f.pick" class="grease absolute -inset-3 h-[calc(100%+24px)] w-[calc(100%+24px)]" viewBox="0 0 210 100" preserveAspectRatio="none" aria-hidden="true"><path :d="LOOP" /></svg>
              <span v-if="f.pick" class="marker absolute -bottom-14 left-1/2 -translate-x-1/2 rotate-[-4deg] whitespace-nowrap text-[26px] text-red">{{ lang === 'fr' ? 'celle-là! ✓' : 'this one! ✓' }}</span>
            </figure>
          </div>
        </div>
      </section>

      <!-- Menu + hours -->
      <section class="mx-auto mt-24 grid max-w-[1240px] gap-14 px-5 md:mt-32 md:grid-cols-2 md:px-10">
        <div>
          <h2 class="marker relative w-fit text-[clamp(46px,6vw,76px)] leading-none">
            {{ t.menuHeading }}
            <svg class="absolute -bottom-3 left-0 h-4 w-full" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true"><path d="M2 8C40 2 90 10 130 5s50 1 66 0" class="grease-line" /></svg>
          </h2>
          <div class="mt-10 flex flex-wrap items-center gap-4">
            <a :href="menuUrl" target="_blank" rel="noopener noreferrer" download class="dymo dymo--lg">{{ t.menu }} ↓</a>
            <a :href="LINKS.reservation" target="_blank" rel="noopener noreferrer" class="dymo dymo--lg dymo--red">{{ t.reserve }}</a>
          </div>
          <p class="mono mt-4 text-[13px] italic text-black/60">{{ t.disclaimer }}</p>
        </div>
        <div>
          <p class="marker text-[30px] leading-none">{{ t.hours }}</p>
          <div class="mt-6 flex flex-col items-start gap-2">
            <span v-for="(d, i) in short[lang]" :key="d" class="dymo" :style="{ transform: `rotate(${(i % 3) - 1}deg)` }">{{ d }} {{ HOURS }}</span>
          </div>
          <address class="mono mt-8 not-italic text-[15px] leading-[1.7]">
            <a :href="LINKS.maps" target="_blank" rel="noopener noreferrer" class="hi">1002 Rue Saint-Urbain, Montréal, H2Z 1K6</a><br />
            <a href="tel:+15148664411" class="hi">+1 514-866-4411</a> · <a href="mailto:info@fleursetcadeaux.com" class="hi">info@fleursetcadeaux.com</a>
          </address>
        </div>
      </section>

      <!-- Strip 2: Sans Soleil frame + newsletter written beside -->
      <section class="mt-24 md:mt-32">
        <div class="strip rotate-[0.8deg]">
          <div class="strip-track flex-wrap items-center md:flex-nowrap">
            <figure class="frame frame--dark">
              <span class="edge frame-n">23 ▸ 23A</span>
              <img :src="sansSoleilLogoUrl" alt="Sans Soleil" class="!object-contain p-6 invert" />
            </figure>
            <div class="min-w-[280px] max-w-[420px] px-4 py-6 text-white">
              <p class="edge text-amber">{{ t.eyebrow }}</p>
              <p class="marker mt-2 text-[32px] leading-[1.05]">{{ t.ssBody }}</p>
              <a :href="LINKS.sansSoleil" target="_blank" rel="noopener noreferrer" class="dymo mt-4 inline-block">{{ t.ssCta }} →</a>
            </div>
          </div>
        </div>
      </section>

      <section class="mx-auto mt-24 max-w-[760px] px-5 text-center md:mt-28">
        <p class="edge text-black/60">{{ t.nlLabel }}</p>
        <p class="marker mt-2 text-[clamp(40px,6vw,64px)] leading-none">{{ t.nlHeading }}</p>
        <p class="mono mx-auto mt-4 max-w-[480px] text-[15px] leading-[1.7]">{{ t.nlBody }}</p>
        <a :href="LINKS.newsletter" target="_blank" rel="noopener noreferrer" class="dymo dymo--lg dymo--red mt-7 inline-block">{{ t.nlButton }} →</a>
      </section>
    </main>

    <footer class="mt-24 bg-film px-5 py-8 text-center text-white/80">
      <div class="flex justify-center gap-4">
        <a :href="LINKS.facebook" target="_blank" rel="noopener noreferrer" class="dymo">Facebook</a>
        <a :href="LINKS.instagram" target="_blank" rel="noopener noreferrer" class="dymo">Instagram</a>
      </div>
      <p class="edge mt-5 text-white/50">{{ t.credit }} <a :href="LINKS.designer" target="_blank" rel="noopener" class="underline">insolite ↗</a></p>
    </footer>
  </div>
</template>

<style scoped>
.lightbox {
  --film: #17130f;
  --amber: #f29a2e;
  --red: #e0262b;
  color: #141414;
  background: radial-gradient(ellipse at 50% 30%, #ffffff, #eef0f0 55%, #dfe3e4);
}
.bg-film { background: var(--film); }
.text-red { color: var(--red); }
.text-amber { color: var(--amber); }
.marker { font-family: 'Permanent Marker', cursive; }
.mono { font-family: 'IBM Plex Mono', monospace; }
.edge { font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; }

/* label-maker tape */
.dymo {
  display: inline-block;
  font-family: 'IBM Plex Mono', monospace;
  font-weight: 600;
  font-size: 13px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: #f4f4f4;
  background: linear-gradient(#262626, #111 60%, #1d1d1d);
  padding: 5px 14px;
  border-radius: 2px;
  text-shadow: 0 -1px 0 rgb(0 0 0 / 0.8), 0 1px 0 rgb(255 255 255 / 0.25);
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.35);
  transition: transform 0.15s;
}
.dymo:hover { transform: rotate(-2deg) scale(1.05); }
.dymo--lg { font-size: 17px; padding: 9px 20px; }
.dymo--red { background: linear-gradient(#e63b40, #c41d22 60%, #d72a2f); }

.label-sheet { background: #fff; padding: 18px; box-shadow: 0 8px 24px rgb(0 0 0 / 0.15); }
.grease { pointer-events: none; overflow: visible; }
.grease path, .grease-line { fill: none; stroke: var(--red); stroke-width: 3.2; stroke-linecap: round; vector-effect: non-scaling-stroke; opacity: 0.9; }
.grease-line { stroke-width: 4; }
.hi { background: linear-gradient(transparent 62%, rgb(224 38 43 / 0.28) 62%); }

/* film strips */
.strip {
  margin-inline: -40px;
  background: var(--film);
  padding: 34px 40px;
  position: relative;
  box-shadow: 0 10px 30px rgb(0 0 0 / 0.25);
}
.strip::before, .strip::after {
  content: '';
  position: absolute;
  left: 0; right: 0;
  height: 14px;
  background: repeating-linear-gradient(90deg, transparent 0 14px, #f3f3f0 14px 26px, transparent 26px 34px);
  -webkit-mask: linear-gradient(#000, #000);
  border-radius: 3px;
  opacity: 0.85;
}
.strip::before { top: 10px; }
.strip::after { bottom: 10px; }
.strip-track { display: flex; gap: 18px; overflow-x: auto; padding: 32px 20px 56px; scrollbar-width: none; }
@media (min-width: 1100px) { .strip-track { justify-content: center; overflow: visible; } }
.frame {
  position: relative;
  flex: 0 0 auto;
  width: min(72vw, 300px);
  aspect-ratio: 3 / 2;
  margin: 0;
}
.frame img, .frame video { width: 100%; height: 100%; object-fit: cover; display: block; }
.frame--dark { background: #000; }
.frame-n { position: absolute; top: -26px; left: 0; color: var(--amber); }
</style>
