<script setup>
// Concept "Affiches": a wheatpasted poster wall. Every section is a poster
// pasted at an angle on a concrete wall, overlapping like a real street wall.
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
  link: [{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Courier+Prime:wght@400;700&display=swap' }],
})

const { lang, menuUrl, t, navLinks } = useHomeCopy()
const self = (l) => (l === 'fr' ? '/concepts/affiches' : '/en/concepts/affiches')
const isOpen = ref(false)

// Deterministic torn edges for each poster (same on server and client)
const rand = (seed) => {
  let s = seed
  return () => ((s = (s * 9301 + 49297) % 233280) / 233280)
}
const torn = (seed, depth = 1.6) => {
  const r = rand(seed)
  const pts = []
  for (let i = 0; i <= 24; i++) pts.push(`${((i / 24) * 100).toFixed(1)}% ${(r() * depth).toFixed(2)}%`)
  for (let i = 0; i <= 12; i++) pts.push(`${(100 - r() * depth * 0.6).toFixed(2)}% ${((i / 12) * 100).toFixed(1)}%`)
  for (let i = 24; i >= 0; i--) pts.push(`${((i / 24) * 100).toFixed(1)}% ${(100 - r() * depth).toFixed(2)}%`)
  return `polygon(${pts.join(',')})`
}
const clip = (seed) => ({ clipPath: torn(seed) })
</script>

<template>
  <div class="wall min-h-dvh overflow-x-hidden">
    <!-- Nav: a strip of masking tape -->
    <header class="sticky top-0 z-40 px-3 pt-3">
      <div class="tape-bar mx-auto flex max-w-[1180px] items-center justify-between px-4 py-2">
        <NuxtLink :to="self(lang)"><img :src="roseUrl" alt="Fleurs et Cadeaux" class="h-8" /></NuxtLink>
        <div class="flex items-center gap-5">
          <a :href="LINKS.reservation" target="_blank" rel="noopener noreferrer" class="slab hidden text-[15px] uppercase text-red sm:inline">{{ t.reserve }}</a>
          <NuxtLink :to="self(lang === 'fr' ? 'en' : 'fr')" class="cour text-[14px] font-bold">{{ lang === 'fr' ? 'EN' : 'FR' }}</NuxtLink>
          <button class="cour text-[14px] font-bold uppercase" :aria-expanded="isOpen" @click="isOpen = !isOpen">{{ isOpen ? '✕' : 'Menu' }}</button>
        </div>
      </div>
      <nav v-if="isOpen" class="tape-bar mx-auto mt-1 flex max-w-[1180px] flex-wrap justify-center gap-x-6 gap-y-2 px-4 py-3">
        <a :href="LINKS.reservation" target="_blank" rel="noopener noreferrer" class="slab text-[18px] uppercase sm:hidden">{{ t.reserve }}</a>
        <a v-for="l in navLinks" :key="l.label" :href="l.href" target="_blank" rel="noopener noreferrer" :download="l.download || undefined" class="slab text-[18px] uppercase hover:text-red">{{ l.label }}</a>
      </nav>
    </header>

    <main class="board mx-auto max-w-[1240px] px-4 pb-24 pt-8 md:px-6">
      <!-- Logo poster -->
      <article class="poster p-newsprint md:col-span-5 md:row-span-2" :style="{ ...clip(1), '--r': '-2deg' }">
        <img :src="emblemUrl" alt="Fleurs et Cadeaux, 1002 Saint-Urbain, Montréal, Québec" class="mx-auto w-full max-w-[480px]" />
        <p class="cour mt-4 text-center text-[13px] uppercase tracking-[0.2em]">{{ t.left }} · {{ t.right }}</p>
      </article>

      <!-- Woodtype title -->
      <article class="poster p-yellow md:col-span-7" :style="{ ...clip(2), '--r': '1.5deg' }">
        <h1 class="slab text-[clamp(52px,8.5vw,118px)] uppercase leading-[0.88]">
          <span class="block">Fleurs</span>
          <span class="block text-red">&amp; Cadeaux</span>
        </h1>
      </article>

      <!-- Photo poster -->
      <article class="poster p-photo md:col-span-4 md:-mt-6" :style="{ ...clip(3), '--r': '-1deg' }">
        <img :src="headerBgUrl" alt="" class="block aspect-[4/5] w-full object-cover" />
      </article>

      <!-- About -->
      <article class="poster p-pink md:col-span-3 md:mt-10" :style="{ ...clip(4), '--r': '3deg' }">
        <p class="cour text-[16px] leading-[1.6]">{{ t.about }}</p>
      </article>

      <!-- Video -->
      <article class="poster p-photo md:col-span-4 md:mt-4" :style="{ ...clip(5), '--r': '-1.5deg' }">
        <video :src="foodVideoUrl" class="block w-full" autoplay loop muted playsinline preload="auto" />
      </article>

      <!-- Menu poster -->
      <article class="poster p-red md:col-span-5 md:mt-6" :style="{ ...clip(6), '--r': '1deg' }">
        <h2 class="slab text-[clamp(48px,6vw,80px)] uppercase leading-[0.9] text-paper">{{ t.menuHeading }}</h2>
        <div class="mt-6 flex flex-wrap gap-3">
          <a :href="menuUrl" target="_blank" rel="noopener noreferrer" download class="paste-btn">{{ t.menu }} ↓</a>
          <a :href="LINKS.reservation" target="_blank" rel="noopener noreferrer" class="paste-btn paste-btn--ink">{{ t.reserve }}</a>
        </div>
        <p class="cour mt-4 text-[13px] italic text-paper/80">{{ t.disclaimer }}</p>
      </article>

      <!-- Hours, as a gig listing -->
      <article class="poster p-newsprint md:col-span-4 md:-mt-4" :style="{ ...clip(7), '--r': '-2.5deg' }">
        <p class="slab text-center text-[26px] uppercase leading-tight">{{ t.hours }}</p>
        <ul class="cour mt-4 text-[15px]">
          <li v-for="d in t.days" :key="d" class="flex justify-between border-b border-black/20 py-1"><span class="font-bold uppercase">{{ d }}</span><span>{{ HOURS }}</span></li>
        </ul>
        <address class="cour mt-5 text-center not-italic text-[14px] leading-[1.6]">
          <a :href="LINKS.maps" target="_blank" rel="noopener noreferrer" class="underline">1002 Rue Saint-Urbain, Montréal, H2Z 1K6</a><br />
          <a href="tel:+15148664411" class="underline">+1 514-866-4411</a><br />
          <a href="mailto:info@fleursetcadeaux.com" class="underline">info@fleursetcadeaux.com</a>
        </address>
      </article>

      <!-- Photos -->
      <article class="poster p-photo md:col-span-3 md:mt-8" :style="{ ...clip(8), '--r': '2deg' }">
        <img :src="infoCardUrl" alt="" class="block w-full object-cover" />
      </article>

      <!-- Sans Soleil -->
      <article class="poster p-black md:col-span-5" :style="{ ...clip(9), '--r': '-1deg' }">
        <div class="flex items-center gap-5">
          <img :src="sansSoleilLogoUrl" alt="Sans Soleil" class="w-28 shrink-0 invert" />
          <div>
            <p class="cour text-[12px] uppercase tracking-[0.15em] text-yellow">{{ t.eyebrow }}</p>
            <p class="slab mt-2 text-[28px] leading-[1.05] text-paper">{{ t.ssBody }}</p>
            <a :href="LINKS.sansSoleil" target="_blank" rel="noopener noreferrer" class="cour mt-3 inline-block font-bold uppercase text-yellow underline">{{ t.ssCta }} →</a>
          </div>
        </div>
      </article>

      <!-- Newsletter with tear-off tabs -->
      <article class="poster p-yellow p-tabs md:col-span-3" :style="{ '--r': '-1deg' }">
        <p class="cour text-[12px] uppercase tracking-[0.2em]">{{ t.nlLabel }}</p>
        <p class="slab mt-2 text-[32px] uppercase leading-[0.95]">{{ t.nlHeading }}</p>
        <p class="cour mt-3 text-[15px] leading-[1.5]">{{ t.nlBody }}</p>
        <a :href="LINKS.newsletter" target="_blank" rel="noopener noreferrer" class="paste-btn paste-btn--ink mt-5">{{ t.nlButton }} →</a>
        <div class="tabs mt-6 flex" aria-hidden="true">
          <span v-for="n in 7" :key="n" class="tab" :class="{ 'tab--gone': n === 2 || n === 5 }">{{ t.nlLabel }}</span>
        </div>
      </article>
      <article class="poster p-photo md:col-span-4 md:col-start-5 md:-mt-28" :style="{ ...clip(10), '--r': '1.5deg' }">
        <img :src="infoImageUrl" alt="" class="block w-full object-cover" />
      </article>

    </main>

    <footer class="flex flex-col items-center gap-3 pb-12 text-center">
      <img :src="roseUrl" alt="" class="w-10" />
      <div class="cour flex gap-6 text-[14px] font-bold uppercase text-paper">
        <a :href="LINKS.facebook" target="_blank" rel="noopener noreferrer" class="hover:text-yellow">Facebook</a>
        <a :href="LINKS.instagram" target="_blank" rel="noopener noreferrer" class="hover:text-yellow">Instagram</a>
      </div>
      <p class="cour text-[12px] text-paper/60">{{ t.credit }} <a :href="LINKS.designer" target="_blank" rel="noopener" class="underline">insolite ↗</a></p>
    </footer>
  </div>
</template>

<style scoped>
.wall {
  --paper: #f3efe6;
  --red: #e2231a;
  --yellow: #f7e23b;
  --pink: #ff9cc8;
  background-color: #6e6b66;
  background-image:
    radial-gradient(ellipse at 20% 30%, rgb(255 255 255 / 0.08), transparent 40%),
    radial-gradient(ellipse at 80% 70%, rgb(0 0 0 / 0.18), transparent 45%),
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.55' numOctaves='4'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
.text-red, .hover\:text-red:hover { color: var(--red); }
.text-yellow, .hover\:text-yellow:hover { color: var(--yellow); }
.text-paper { color: var(--paper); }
.text-paper\/60 { color: rgb(243 239 230 / 0.6); }
.text-paper\/80 { color: rgb(243 239 230 / 0.8); }
.slab { font-family: 'Alfa Slab One', Georgia, serif; }
.cour { font-family: 'Courier Prime', monospace; }

.tape-bar {
  background: rgb(232 222 196 / 0.95);
  box-shadow: 0 2px 6px rgb(0 0 0 / 0.3);
  clip-path: polygon(0 8%, 1% 0, 99% 6%, 100% 0, 99.5% 50%, 100% 100%, 1% 94%, 0 100%, 0.5% 50%);
}

/* ---------- board layout ---------- */
.board { display: grid; gap: 22px; }
@media (min-width: 768px) {
  .board { grid-template-columns: repeat(12, minmax(0, 1fr)); grid-auto-flow: dense; gap: 18px; align-items: start; }
}

/* ---------- posters ---------- */
.poster {
  position: relative;
  padding: 28px 24px;
  transform: rotate(var(--r, 0deg));
  transition: transform 0.25s;
}
.poster:hover { transform: rotate(0deg) scale(1.01); z-index: 5; }
/* paste wrinkles and grain over every poster */
.poster::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(100deg, transparent 30%, rgb(255 255 255 / 0.12) 34%, transparent 38%),
    linear-gradient(80deg, transparent 62%, rgb(0 0 0 / 0.07) 65%, transparent 69%),
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  mix-blend-mode: multiply;
}
.p-newsprint { background: var(--paper); color: #1a1a1a; }
.p-yellow { background: var(--yellow); color: #1a1a1a; }
.p-pink { background: var(--pink); color: #1a1a1a; }
.p-red { background: var(--red); }
.p-black { background: #151515; }
.p-photo { padding: 0; background: #ddd; }

.paste-btn {
  display: inline-block;
  font-family: 'Alfa Slab One', serif;
  text-transform: uppercase;
  font-size: 17px;
  padding: 10px 22px;
  background: var(--paper);
  color: #1a1a1a;
  transform: rotate(-1deg);
  transition: transform 0.15s;
}
.paste-btn:hover { transform: rotate(1deg) scale(1.05); }
.paste-btn--ink { background: #1a1a1a; color: var(--yellow); }

.p-tabs { padding-bottom: 0; }
.tab {
  flex: 1;
  writing-mode: vertical-rl;
  font-family: 'Courier Prime', monospace;
  font-size: 11px;
  text-transform: uppercase;
  padding: 10px 0;
  text-align: center;
  border-left: 1px dashed rgb(0 0 0 / 0.5);
}
.tab:first-child { border-left: none; }
.tab--gone { visibility: hidden; }

@media (prefers-reduced-motion: reduce) { .poster { transition: none; } }
</style>
