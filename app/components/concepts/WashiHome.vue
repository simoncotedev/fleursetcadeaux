<script setup>
// Concept "Washi": a light, editorial layout on paper. Asymmetric grid,
// numbered sections, hairlines, vertical type and a single vermilion seal.
import flowersUrl from '../../assets/concept1/flowers.png'
import headerBgUrl from '../../assets/concept1/header-bg.webp'
import foodVideoUrl from '../../assets/concept1/food-bg.webm'
import infoCardUrl from '../../assets/concept1/info-card.webp'
import infoImageUrl from '../../assets/concept1/info-image.webp'
import sashimiUrl from '../../assets/concept1/sashimi.webp'
import sansSoleilLogoUrl from '../../assets/concept1/sanssoleil.webp'
import { HOURS, LINKS, useHomeCopy } from '../../composables/useHomeCopy'

useHead({
  link: [{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@400;500;700&display=swap' }],
})

const { lang, menuUrl, t, navLinks } = useHomeCopy()
const self = (l) => (l === 'fr' ? '/concepts/washi' : '/en/concepts/washi')
</script>

<template>
  <div class="washi min-h-dvh overflow-x-hidden">
    <header class="flex items-center justify-between border-b border-ink/15 px-5 py-4 md:px-10">
      <nav class="flex flex-wrap gap-x-6 gap-y-1">
        <a v-for="l in navLinks" :key="l.label" :href="l.href" target="_blank" rel="noopener noreferrer" :download="l.download || undefined" class="small hover:text-red">{{ l.label }}</a>
      </nav>
      <div class="flex items-center gap-5">
        <NuxtLink :to="self(lang === 'fr' ? 'en' : 'fr')" class="small">{{ lang === 'fr' ? 'EN' : 'FR' }}</NuxtLink>
        <a :href="LINKS.reservation" target="_blank" rel="noopener noreferrer" class="small border-b border-red pb-0.5 text-red">{{ t.reserve }}</a>
      </div>
    </header>

    <main>
      <!-- Hero: text column left, tall photo right, vertical taglines -->
      <section class="grid gap-8 px-5 pt-10 md:grid-cols-12 md:gap-6 md:px-10 md:pt-16">
        <div class="md:col-span-5 md:flex md:flex-col md:justify-between">
          <div>
            <img :src="flowersUrl" alt="Fleurs et Cadeaux" class="h-12" />
            <h1 class="title mt-8">Fleurs<br />&amp; Cadeaux</h1>
            <p class="mt-4 small text-ink/60">{{ t.left }} — {{ t.right }}</p>
          </div>
          <div class="mt-10 flex items-end gap-5">
            <span class="seal" aria-hidden="true">花</span>
            <p class="small max-w-[220px] text-ink/60">1002 Rue Saint-Urbain<br />Montréal</p>
          </div>
        </div>
        <div class="relative md:col-span-6 md:col-start-7">
          <img :src="headerBgUrl" alt="" class="aspect-[4/5] w-full object-cover md:aspect-[5/6]" />
          <span class="vertical absolute -left-8 top-0 hidden md:block">{{ t.left }} · {{ t.right }}</span>
        </div>
      </section>

      <!-- 01 About -->
      <section class="row mt-20 md:mt-28">
        <span class="num">01</span>
        <p class="lead md:col-span-7 md:col-start-4">{{ t.about }}</p>
      </section>

      <!-- Photo strip, staggered -->
      <section class="mt-16 grid grid-cols-2 gap-4 px-5 md:mt-24 md:grid-cols-12 md:gap-6 md:px-10">
        <video :src="foodVideoUrl" class="col-span-2 w-full object-cover md:col-span-5" autoplay loop muted playsinline preload="auto" />
        <img :src="infoImageUrl" alt="" class="w-full object-cover md:col-span-4 md:mt-24" />
        <img :src="infoCardUrl" alt="" class="w-full object-cover md:col-span-3 md:mt-48" />
      </section>

      <!-- 02 Menu -->
      <section class="row mt-24 md:mt-32">
        <span class="num">02</span>
        <div class="md:col-span-5 md:col-start-4">
          <h2 class="h2">{{ t.menuHeading }}</h2>
          <div class="mt-8 flex flex-wrap gap-3">
            <a :href="menuUrl" target="_blank" rel="noopener noreferrer" download class="btn">{{ t.menu }} ↓</a>
            <a :href="LINKS.reservation" target="_blank" rel="noopener noreferrer" class="btn btn--red">{{ t.reserve }}</a>
          </div>
          <p class="mt-4 small text-ink/50">{{ t.disclaimer }}</p>
        </div>
        <img :src="sashimiUrl" alt="" class="hidden w-full max-w-[280px] justify-self-end md:col-span-3 md:col-start-10 md:block" />
      </section>

      <!-- 03 Hours -->
      <section class="row mt-24 md:mt-32">
        <span class="num">03</span>
        <div class="md:col-span-5 md:col-start-4">
          <h2 class="h2">{{ t.hours }}</h2>
          <table class="mt-6 w-full"><tbody>
            <tr v-for="d in t.days" :key="d" class="border-t border-ink/15">
              <td class="py-2">{{ d }}</td><td class="py-2 text-right tabular-nums">{{ HOURS }}</td>
            </tr>
          </tbody></table>
        </div>
        <address class="not-italic md:col-span-3 md:col-start-10 md:pt-16">
          <a :href="LINKS.maps" target="_blank" rel="noopener noreferrer" class="ul">1002 Rue Saint-Urbain<br />Montréal, H2Z 1K6</a><br /><br />
          <a href="tel:+15148664411" class="ul">+1 514-866-4411</a><br />
          <a href="mailto:info@fleursetcadeaux.com" class="ul">info@fleursetcadeaux.com</a>
        </address>
      </section>

      <!-- 04 Sans Soleil (dark band) -->
      <section class="mt-24 bg-ink px-5 py-16 text-paper md:mt-32 md:px-10 md:py-20">
        <div class="grid items-center gap-8 md:grid-cols-12">
          <span class="num text-paper/50">04</span>
          <img :src="sansSoleilLogoUrl" alt="Sans Soleil" class="h-28 w-28 invert md:col-span-2 md:col-start-4 md:h-36 md:w-36" />
          <div class="md:col-span-6 md:col-start-6">
            <p class="small text-paper/60">{{ t.eyebrow }}</p>
            <p class="h2 mt-3">{{ t.ssBody }}</p>
            <a :href="LINKS.sansSoleil" target="_blank" rel="noopener noreferrer" class="mt-5 inline-block border-b border-paper/60 pb-0.5 small">{{ t.ssCta }} →</a>
          </div>
        </div>
      </section>

      <!-- 05 Newsletter -->
      <section class="row mt-24 md:mt-32">
        <span class="num">05</span>
        <div class="md:col-span-6 md:col-start-4">
          <p class="small text-ink/60">{{ t.nlLabel }}</p>
          <h2 class="h2 mt-3">{{ t.nlHeading }}</h2>
          <p class="mt-4 max-w-[460px] text-ink/70">{{ t.nlBody }}</p>
          <a :href="LINKS.newsletter" target="_blank" rel="noopener noreferrer" class="btn mt-7">{{ t.nlButton }} →</a>
        </div>
      </section>

      <footer class="mt-24 flex flex-col gap-4 border-t border-ink/15 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-10">
        <div class="flex gap-6">
          <a :href="LINKS.facebook" target="_blank" rel="noopener noreferrer" class="small hover:text-red">Facebook</a>
          <a :href="LINKS.instagram" target="_blank" rel="noopener noreferrer" class="small hover:text-red">Instagram</a>
        </div>
        <p class="small text-ink/50">{{ t.credit }} <a :href="LINKS.designer" target="_blank" rel="noopener" class="ul">insolite ↗</a></p>
      </footer>
    </main>
  </div>
</template>

<style scoped>
.washi {
  --ink: #1d1b19;
  --paper: #f4efe5;
  --red: #d0402b;
  color: var(--ink);
  font-family: 'Shippori Mincho', Georgia, serif;
  font-size: 17px;
  background-color: var(--paper);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.012 .25' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .45 0 0 0 0 .35 0 0 0 .09 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
.bg-ink { background-color: var(--ink); }
.text-paper { color: var(--paper); }
.text-paper\/50 { color: rgb(244 239 229 / 0.5); }
.text-paper\/60 { color: rgb(244 239 229 / 0.6); }
.border-paper\/60 { border-color: rgb(244 239 229 / 0.6); }
.text-red, .hover\:text-red:hover { color: var(--red); }
.border-red { border-color: var(--red); }
.text-ink\/50 { color: rgb(29 27 25 / 0.5); }
.text-ink\/60 { color: rgb(29 27 25 / 0.6); }
.text-ink\/70 { color: rgb(29 27 25 / 0.7); }
.border-ink\/15 { border-color: rgb(29 27 25 / 0.15); }

.small { font-family: 'Inter', sans-serif; font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; }
.title { font-size: clamp(56px, 8vw, 120px); line-height: 0.95; font-weight: 500; letter-spacing: -0.02em; }
.h2 { font-size: clamp(32px, 4vw, 52px); line-height: 1.1; font-weight: 500; letter-spacing: -0.01em; }
.lead { font-size: clamp(22px, 2.4vw, 32px); line-height: 1.45; }

.row {
  display: grid;
  gap: 1.5rem;
  padding: 0 1.25rem;
}
@media (min-width: 768px) {
  .row { grid-template-columns: repeat(12, minmax(0, 1fr)); padding: 0 2.5rem; }
}
.num {
  font-family: 'Inter', sans-serif;
  font-size: 12px;
  letter-spacing: 0.14em;
  border-top: 1px solid currentColor;
  padding-top: 8px;
  width: 64px;
  height: fit-content;
}
@media (min-width: 768px) { .num { grid-column: span 2; } }

.vertical {
  writing-mode: vertical-rl;
  font-family: 'Inter', sans-serif;
  font-size: 11px;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: rgb(29 27 25 / 0.6);
}
.seal {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  background: var(--red);
  color: var(--paper);
  font-size: 34px;
  font-weight: 700;
  border-radius: 6px;
  transform: rotate(-4deg);
}
.btn {
  display: inline-block;
  font-family: 'Inter', sans-serif;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 14px 26px;
  border: 1px solid var(--ink);
  transition: background 0.2s, color 0.2s;
}
.btn:hover { background: var(--ink); color: var(--paper); }
.btn--red { background: var(--red); border-color: var(--red); color: var(--paper); }
.ul { border-bottom: 1px solid rgb(208 64 43 / 0.7); }
</style>
