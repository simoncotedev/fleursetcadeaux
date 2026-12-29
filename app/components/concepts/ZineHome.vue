<script setup>
// Concept "Zine": a stapled risograph zine. Two inks (fluo pink + blue) that
// overprint and slip out of register; desktop reads as two-page spreads.
import { ref } from 'vue'
import emblemUrl from '../../assets/concept1/image.png'
import roseUrl from '../../assets/concept1/rose.png'
import headerBgUrl from '../../assets/concept1/header-bg.webp'
import foodVideoUrl from '../../assets/concept1/food-bg.webm'
import infoCardUrl from '../../assets/concept1/info-card.webp'
import infoImageUrl from '../../assets/concept1/info-image.webp'
import sashimiUrl from '../../assets/concept1/sashimi.webp'
import sansSoleilLogoUrl from '../../assets/concept1/sanssoleil.webp'
import { HOURS, LINKS, useHomeCopy } from '../../composables/useHomeCopy'

useHead({
  link: [{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Archivo+Black&family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Reenie+Beanie&display=swap' }],
})

const { lang, menuUrl, t, navLinks } = useHomeCopy()
const self = (l) => (l === 'fr' ? '/concepts/zine' : '/en/concepts/zine')
const isOpen = ref(false)
</script>

<template>
  <div class="zine min-h-dvh overflow-x-hidden pb-16">
    <!-- Riso ink filters: luminance becomes ink coverage -->
    <svg width="0" height="0" class="absolute" aria-hidden="true">
      <filter id="ink-blue"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0.47  0 0 0 0 0.75  -0.45 -0.9 -0.15 0 1.25" /></filter>
      <filter id="ink-pink"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.28  0 0 0 0 0.69  -0.35 -0.7 -0.1 0 0.95" /></filter>
    </svg>

    <header class="sticky top-0 z-40 bg-blue text-paper">
      <div class="mx-auto flex max-w-[1240px] items-center justify-between px-4 py-2.5">
        <NuxtLink :to="self(lang)" class="flex items-center gap-2">
          <img :src="roseUrl" alt="" class="h-7" />
          <span class="mono text-[12px] font-bold uppercase tracking-[0.12em]">Fleurs &amp; Cadeaux</span>
        </NuxtLink>
        <div class="flex items-center gap-4">
          <a :href="LINKS.reservation" target="_blank" rel="noopener noreferrer" class="mono hidden bg-pink px-3 py-1 text-[12px] font-bold uppercase text-ink sm:inline-block">{{ t.reserve }}</a>
          <NuxtLink :to="self(lang === 'fr' ? 'en' : 'fr')" class="mono text-[12px] font-bold">{{ lang === 'fr' ? 'EN' : 'FR' }}</NuxtLink>
          <button class="mono text-[12px] font-bold uppercase" :aria-expanded="isOpen" @click="isOpen = !isOpen">{{ isOpen ? '✕' : 'Menu' }}</button>
        </div>
      </div>
      <nav v-if="isOpen" class="flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-paper/30 px-4 py-4">
        <a :href="LINKS.reservation" target="_blank" rel="noopener noreferrer" class="big-link sm:hidden">{{ t.reserve }}</a>
        <a v-for="l in navLinks" :key="l.label" :href="l.href" target="_blank" rel="noopener noreferrer" :download="l.download || undefined" class="big-link">{{ l.label }}</a>
      </nav>
    </header>

    <!-- SPREAD 1: cover -->
    <section class="spread">
      <div class="page flex flex-col items-center justify-between text-center">
        <div class="mono flex w-full justify-between text-[11px] uppercase tracking-[0.15em] text-blue">
          <span>{{ lang === 'fr' ? 'Numéro' : 'Issue' }} 1002</span><span>Montréal</span>
        </div>
        <img :src="emblemUrl" alt="Fleurs et Cadeaux, 1002 Saint-Urbain, Montréal, Québec" class="my-8 w-full max-w-[440px]" />
        <p class="hand text-[34px] leading-none text-pink">{{ t.left }} + {{ t.right }}</p>
        <span class="pnum">1</span>
      </div>
      <div class="page page--bleed relative">
        <div class="riso absolute inset-0">
          <img :src="headerBgUrl" alt="" class="riso-b" />
          <img :src="headerBgUrl" alt="" class="riso-p" />
        </div>
        <div class="absolute bottom-10 left-6 right-6 md:left-10 md:right-10"><h1 class="mis text-[clamp(52px,6.4vw,92px)]" data-text="FLEURS & CADEAUX">FLEURS &amp; CADEAUX</h1></div>
        <span class="pnum text-paper">2</span>
      </div>
    </section>

    <!-- SPREAD 2: about + video -->
    <section class="spread">
      <div class="page flex flex-col justify-center">
        <p class="hand -rotate-2 text-[40px] leading-none text-pink">{{ lang === 'fr' ? 'Bienvenue!' : 'Welcome!' }}</p>
        <p class="mono mt-6 text-[17px] leading-[1.7] md:text-[19px]">{{ t.about }}</p>
        <img :src="roseUrl" alt="" class="mt-8 w-16 rotate-12" />
        <span class="pnum">3</span>
      </div>
      <div class="page flex items-center justify-center">
        <div class="taped relative w-full rotate-[1.5deg]">
          <video :src="foodVideoUrl" class="block w-full" autoplay loop muted playsinline preload="auto" />
        </div>
        <span class="pnum">4</span>
      </div>
    </section>

    <!-- SPREAD 3: menu + hours -->
    <section class="spread">
      <div class="page relative">
        <h2 class="mis text-[clamp(56px,8vw,104px)]" :data-text="t.menuHeading.toUpperCase()">{{ t.menuHeading.toUpperCase() }}</h2>
        <div class="mt-8 flex flex-wrap gap-4">
          <a :href="menuUrl" target="_blank" rel="noopener noreferrer" download class="ink-btn">{{ t.menu }} ↓</a>
          <a :href="LINKS.reservation" target="_blank" rel="noopener noreferrer" class="ink-btn ink-btn--pink">{{ t.reserve }}</a>
        </div>
        <p class="mono mt-4 text-[12px] italic text-ink/60">{{ t.disclaimer }}</p>
        <div class="relative mt-10">
          <img :src="sashimiUrl" alt="" class="mx-auto w-[min(80%,320px)]" />
          <p class="hand absolute -top-2 right-2 rotate-6 text-[30px] text-blue">← {{ lang === 'fr' ? 'miam' : 'yum' }}</p>
        </div>
        <span class="pnum">5</span>
      </div>
      <div class="page">
        <img :src="infoImageUrl" alt="" class="taped mb-8 block w-full rotate-[-1deg]" />
        <h3 class="mono text-[13px] font-bold uppercase tracking-[0.15em] text-blue">{{ t.hours }}</h3>
        <ul class="mono mt-3 text-[15px]">
          <li v-for="d in t.days" :key="d" class="flex justify-between border-b border-dashed border-blue/40 py-1"><span>{{ d }}</span><span>{{ HOURS }}</span></li>
        </ul>
        <address class="mono mt-6 not-italic text-[15px] leading-[1.7]">
          <a :href="LINKS.maps" target="_blank" rel="noopener noreferrer" class="hi">1002 Rue Saint-Urbain, Montréal, H2Z 1K6</a><br />
          <a href="tel:+15148664411" class="hi">+1 514-866-4411</a> · <a href="mailto:info@fleursetcadeaux.com" class="hi">info@fleursetcadeaux.com</a>
        </address>
        <span class="pnum">6</span>
      </div>
    </section>

    <!-- SPREAD 4: Sans Soleil + newsletter coupon -->
    <section class="spread">
      <div class="page page--blue flex flex-col justify-center text-paper">
        <span class="mono text-[12px] uppercase tracking-[0.15em] text-pink">{{ t.eyebrow }}</span>
        <img :src="sansSoleilLogoUrl" alt="Sans Soleil" class="my-8 w-40 invert" />
        <p class="arch text-[36px] leading-[1.05] md:text-[44px]">{{ t.ssBody }}</p>
        <a :href="LINKS.sansSoleil" target="_blank" rel="noopener noreferrer" class="mono mt-5 w-fit border-b-2 border-pink pb-0.5 text-[14px] font-bold uppercase">{{ t.ssCta }} →</a>
        <span class="pnum text-paper">7</span>
      </div>
      <div class="page flex flex-col justify-center gap-8">
        <img :src="infoCardUrl" alt="" class="taped block w-[70%] rotate-2 self-end" />
        <div class="coupon">
          <span class="scissors" aria-hidden="true">✂</span>
          <span class="mono text-[12px] uppercase tracking-[0.15em] text-blue">{{ t.nlLabel }}</span>
          <p class="arch mt-2 text-[34px] leading-[1.05] text-pink">{{ t.nlHeading }}</p>
          <p class="mono mt-3 text-[14px] leading-[1.6]">{{ t.nlBody }}</p>
          <a :href="LINKS.newsletter" target="_blank" rel="noopener noreferrer" class="ink-btn mt-5">{{ t.nlButton }} →</a>
        </div>
        <span class="pnum">8</span>
      </div>
    </section>

    <!-- Back cover -->
    <footer class="mx-auto mt-10 flex max-w-[1240px] flex-col items-center gap-4 px-4 text-center text-paper">
      <img :src="roseUrl" alt="" class="w-12" />
      <div class="mono flex gap-6 text-[13px] font-bold uppercase">
        <a :href="LINKS.facebook" target="_blank" rel="noopener noreferrer" class="hover:text-pink">Facebook</a>
        <a :href="LINKS.instagram" target="_blank" rel="noopener noreferrer" class="hover:text-pink">Instagram</a>
      </div>
      <p class="mono text-[12px] text-paper/60">{{ t.credit }} <a :href="LINKS.designer" target="_blank" rel="noopener" class="underline">insolite ↗</a></p>
    </footer>
  </div>
</template>

<style scoped>
.zine {
  --paper: #f6f1e7;
  --ink: #1b1b1f;
  --pink: #ff48b0;
  --blue: #0078bf;
  background: #26262b;
  color: var(--ink);
}
.bg-blue { background: var(--blue); }
.bg-pink { background: var(--pink); }
.text-paper { color: var(--paper); }
.text-paper\/60 { color: rgb(246 241 231 / 0.6); }
.text-pink, .hover\:text-pink:hover { color: var(--pink); }
.text-blue { color: var(--blue); }
.text-ink { color: var(--ink); }
.text-ink\/60 { color: rgb(27 27 31 / 0.6); }
.border-paper\/30 { border-color: rgb(246 241 231 / 0.3); }
.border-blue\/40 { border-color: rgb(0 120 191 / 0.4); }
.border-pink { border-color: var(--pink); }

.mono { font-family: 'Space Mono', monospace; }
.arch { font-family: 'Archivo Black', sans-serif; }
.hand { font-family: 'Reenie Beanie', cursive; }
.big-link { font-family: 'Archivo Black', sans-serif; font-size: 24px; text-transform: uppercase; }
.big-link:hover { color: var(--pink); }

/* ---------- spreads ---------- */
.spread {
  position: relative;
  max-width: 1240px;
  margin: 40px auto 0;
  display: grid;
  background: var(--paper);
  box-shadow: 0 20px 40px rgb(0 0 0 / 0.45);
}
@media (min-width: 900px) {
  .spread { grid-template-columns: 1fr 1fr; margin-inline: 24px; }
  .spread::after {
    content: '';
    position: absolute;
    top: 0; bottom: 0; left: 50%;
    width: 60px;
    transform: translateX(-50%);
    background: linear-gradient(90deg, transparent, rgb(0 0 0 / 0.12) 48%, rgb(0 0 0 / 0.2) 50%, rgb(0 0 0 / 0.12) 52%, transparent);
    pointer-events: none;
  }
  .spread::before {
    content: '';
    position: absolute;
    left: 50%;
    top: 22%;
    height: 56%;
    width: 4px;
    transform: translateX(-50%);
    background: linear-gradient(#999 0 12%, transparent 12% 88%, #999 88%);
    z-index: 2;
  }
}
@media (min-width: 1290px) { .spread { margin-inline: auto; } }
.page {
  position: relative;
  min-height: 520px;
  padding: 40px 28px 56px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .07 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
@media (min-width: 900px) { .page { min-height: 720px; padding: 56px 56px 64px; } }
.page--bleed { padding: 0; min-height: 560px; overflow: hidden; }
.page--blue { background-color: var(--blue); }
.pnum { position: absolute; bottom: 18px; left: 50%; font-family: 'Space Mono', monospace; font-size: 11px; }

/* ---------- riso two-ink photo ---------- */
.riso { background: var(--paper); }
.riso img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; mix-blend-mode: multiply; }
.riso-b { filter: url(#ink-blue) contrast(1.1); }
.riso-p { filter: url(#ink-pink); transform: translate(6px, -4px) scale(1.01); opacity: 0.9; }

/* misregistered two-ink headline */
.mis {
  position: relative;
  font-family: 'Archivo Black', sans-serif;
  line-height: 0.9;
  color: var(--blue);
  mix-blend-mode: multiply;
}
.mis::before {
  content: attr(data-text);
  position: absolute;
  inset: 0;
  color: var(--pink);
  transform: translate(5px, -3px);
  mix-blend-mode: multiply;
}
.page--bleed .mis { color: var(--paper); mix-blend-mode: normal; }
.page--bleed .mis::before { color: var(--pink); transform: translate(6px, 4px); z-index: -1; mix-blend-mode: normal; }

/* ---------- bits ---------- */
.taped { position: relative; box-shadow: 0 6px 16px rgb(0 0 0 / 0.18); }
.taped::before {
  content: '';
  position: absolute;
  top: -12px;
  left: 50%;
  width: 120px;
  height: 26px;
  transform: translateX(-50%) rotate(-3deg);
  background: rgb(255 72 176 / 0.45);
  mix-blend-mode: multiply;
  z-index: 1;
}
.ink-btn {
  display: inline-block;
  font-family: 'Archivo Black', sans-serif;
  text-transform: uppercase;
  font-size: 18px;
  padding: 12px 24px;
  background: var(--blue);
  color: var(--paper);
  transition: transform 0.15s;
}
.ink-btn:hover { transform: rotate(-2deg) scale(1.04); }
.ink-btn--pink { background: var(--pink); color: var(--ink); }
.hi { background: linear-gradient(transparent 60%, rgb(255 72 176 / 0.45) 60%); }
.coupon { position: relative; border: 2px dashed var(--blue); padding: 28px 24px; }
.scissors { position: absolute; top: -15px; left: 24px; background: var(--paper); color: var(--blue); font-size: 22px; padding: 0 6px; }
</style>
