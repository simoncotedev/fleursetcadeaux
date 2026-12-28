<script setup>
// Concept "Vitrine": a gilded florist's shop window. Centered, symmetrical
// layout with arched windows, bottle-green glass and gold-leaf lettering.
import { ref } from 'vue'
import flowersUrl from '../../assets/concept1/flowers.png'
import headerBgUrl from '../../assets/concept1/header-bg.webp'
import foodVideoUrl from '../../assets/concept1/food-bg.webm'
import infoCardUrl from '../../assets/concept1/info-card.webp'
import infoImageUrl from '../../assets/concept1/info-image.webp'
import sansSoleilLogoUrl from '../../assets/concept1/sanssoleil.webp'
import { HOURS, LINKS, useHomeCopy } from '../../composables/useHomeCopy'

useHead({
  link: [{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Playfair+Display+SC:wght@400;700&display=swap' }],
})

const { lang, otherLangPath, menuUrl, t, navLinks } = useHomeCopy()
const isOpen = ref(false)
</script>

<template>
  <div class="vitrine min-h-dvh overflow-x-hidden">
    <!-- Nav: symmetrical, logo in the middle -->
    <header class="relative z-40 border-b border-gold/40">
      <div class="mx-auto grid max-w-[1200px] grid-cols-[1fr_auto_1fr] items-center px-5 py-4 md:px-10">
        <nav class="hidden gap-7 md:flex">
          <a v-for="l in navLinks.slice(0, 2)" :key="l.label" :href="l.href" target="_blank" rel="noopener noreferrer" :download="l.download || undefined" class="nav-a">{{ l.label }}</a>
        </nav>
        <button class="nav-a md:hidden justify-self-start" :aria-expanded="isOpen" @click="isOpen = !isOpen">{{ isOpen ? '✕' : 'Menu' }}</button>
        <NuxtLink :to="lang === 'fr' ? '/concepts/vitrine' : '/en/concepts/vitrine'" class="justify-self-center">
          <img :src="flowersUrl" alt="Fleurs et Cadeaux" class="h-11 md:h-14" />
        </NuxtLink>
        <div class="flex items-center justify-end gap-6">
          <a v-for="l in navLinks.slice(2)" :key="l.label" :href="l.href" target="_blank" rel="noopener noreferrer" class="nav-a hidden lg:inline">{{ l.label }}</a>
          <NuxtLink :to="lang === 'fr' ? '/en/concepts/vitrine' : '/concepts/vitrine'" class="nav-a">{{ lang === 'fr' ? 'EN' : 'FR' }}</NuxtLink>
        </div>
      </div>
      <nav v-if="isOpen" class="flex flex-col items-center gap-4 border-t border-gold/40 py-6 md:hidden">
        <a v-for="l in navLinks" :key="l.label" :href="l.href" target="_blank" rel="noopener noreferrer" class="nav-a text-[15px]">{{ l.label }}</a>
      </nav>
    </header>

    <main>
      <!-- Hero: gilded lettering above an arched window -->
      <section class="px-5 pt-12 text-center md:pt-16">
        <div class="mx-auto flex max-w-[900px] items-center justify-center gap-4 md:gap-6">
          <span class="rule hidden sm:block" /><span class="eyebrow">{{ t.left }}</span>
          <span class="text-gold">✦</span>
          <span class="eyebrow">{{ t.right }}</span><span class="rule hidden sm:block" />
        </div>
        <h1 class="gilt mt-5 leading-[0.95]">
          <span class="block">Fleurs <em class="amp">&amp;</em></span>
          <span class="block">Cadeaux</span>
        </h1>

        <div class="arch arch--hero mx-auto mt-10">
          <img :src="headerBgUrl" alt="" class="h-full w-full object-cover" />
        </div>

        <p class="about mx-auto mt-14 max-w-[640px]">{{ t.about }}</p>
        <div class="ornament mx-auto mt-10" aria-hidden="true">
          <span /><img :src="flowersUrl" alt="" class="h-8" /><span />
        </div>
      </section>

      <!-- Three shop windows -->
      <section class="mx-auto mt-16 grid max-w-[1200px] gap-8 px-5 md:mt-24 md:grid-cols-3 md:px-10">
        <div class="arch"><video :src="foodVideoUrl" class="h-full w-full object-cover" autoplay loop muted playsinline preload="auto" /></div>
        <div class="arch md:translate-y-10"><img :src="infoImageUrl" alt="" class="h-full w-full object-cover" /></div>
        <div class="arch"><img :src="infoCardUrl" alt="" class="h-full w-full object-cover" /></div>
      </section>

      <!-- Menu -->
      <section class="mt-24 px-5 text-center md:mt-36">
        <h2 class="gilt gilt--sm">{{ t.menuHeading }}</h2>
        <div class="mt-8 flex flex-wrap justify-center gap-4">
          <a :href="menuUrl" target="_blank" rel="noopener noreferrer" download class="btn-gold">{{ t.menu }}</a>
          <a :href="LINKS.reservation" target="_blank" rel="noopener noreferrer" class="btn-gold btn-gold--fill">{{ t.reserve }}</a>
        </div>
        <p class="mt-5 font-body text-[15px] italic text-cream/60">{{ t.disclaimer }}</p>
      </section>

      <!-- Hours plaque + address -->
      <section class="mx-auto mt-24 max-w-[560px] px-5 md:mt-32">
        <div class="plaque">
          <h3 class="eyebrow text-center">{{ t.hours }}</h3>
          <ul class="mt-6 font-body text-[19px]">
            <li v-for="d in t.days" :key="d" class="flex items-baseline gap-3 py-[3px]">
              <span>{{ d }}</span><span class="flex-1 border-b border-dotted border-gold/50" /><span>{{ HOURS }}</span>
            </li>
          </ul>
          <address class="mt-8 text-center font-body text-[18px] not-italic leading-[1.6]">
            <a :href="LINKS.maps" target="_blank" rel="noopener noreferrer" class="link">1002 Rue Saint-Urbain, Montréal, H2Z 1K6</a><br />
            <a href="tel:+15148664411" class="link">+1 514-866-4411</a> · <a href="mailto:info@fleursetcadeaux.com" class="link">info@fleursetcadeaux.com</a>
          </address>
        </div>
      </section>

      <!-- Sans Soleil + newsletter, side by side -->
      <section class="mx-5 mt-24 grid max-w-[1000px] gap-px md:mx-auto border border-gold/40 bg-gold/40 md:mt-32 md:grid-cols-2">
        <div class="bg-green px-8 py-12 text-center">
          <span class="eyebrow">{{ t.eyebrow }}</span>
          <img :src="sansSoleilLogoUrl" alt="Sans Soleil" class="ss mx-auto my-6 h-28 w-28" />
          <p class="font-body text-[26px] italic leading-tight">{{ t.ssBody }}</p>
          <a :href="LINKS.sansSoleil" target="_blank" rel="noopener noreferrer" class="link mt-4 inline-block font-body text-[17px]">{{ t.ssCta }} →</a>
        </div>
        <div class="bg-green px-8 py-12 text-center">
          <span class="eyebrow">{{ t.nlLabel }}</span>
          <p class="gilt gilt--xs mt-6">{{ t.nlHeading }}</p>
          <p class="mx-auto mt-4 max-w-[340px] font-body text-[18px] text-cream/75">{{ t.nlBody }}</p>
          <a :href="LINKS.newsletter" target="_blank" rel="noopener noreferrer" class="btn-gold mt-7">{{ t.nlButton }}</a>
        </div>
      </section>

      <footer class="mt-24 border-t border-gold/40 px-5 py-10 text-center">
        <div class="flex justify-center gap-8">
          <a :href="LINKS.facebook" target="_blank" rel="noopener noreferrer" class="nav-a">Facebook</a>
          <a :href="LINKS.instagram" target="_blank" rel="noopener noreferrer" class="nav-a">Instagram</a>
        </div>
        <p class="mt-6 font-body text-[14px] text-cream/50">{{ t.credit }} <a :href="LINKS.designer" target="_blank" rel="noopener" class="link">insolite ↗</a></p>
      </footer>
    </main>
  </div>
</template>

<style scoped>
.vitrine {
  --green: #10241d;
  --cream: #efe6d2;
  --gold: #c9a55a;
  background: radial-gradient(ellipse at 50% 0%, #1a3a2f, var(--green) 60%);
  color: var(--cream);
}
.bg-green { background: var(--green); }
.text-gold { color: var(--gold); }
.text-cream\/50 { color: rgb(239 230 210 / 0.5); }
.text-cream\/60 { color: rgb(239 230 210 / 0.6); }
.text-cream\/75 { color: rgb(239 230 210 / 0.75); }
.border-gold\/40 { border-color: rgb(201 165 90 / 0.4); }
.border-gold\/50 { border-color: rgb(201 165 90 / 0.5); }
.bg-gold\/40 { background: rgb(201 165 90 / 0.4); }
.font-body { font-family: 'Cormorant Garamond', Georgia, serif; }

.nav-a {
  font-family: 'Playfair Display SC', Georgia, serif;
  font-size: 13px;
  letter-spacing: 0.18em;
  color: var(--cream);
}
.nav-a:hover { color: var(--gold); }
.eyebrow {
  font-family: 'Playfair Display SC', Georgia, serif;
  font-size: 13px;
  letter-spacing: 0.24em;
  color: var(--gold);
}
.rule { width: 70px; height: 1px; background: var(--gold); opacity: 0.6; }

/* gold leaf lettering */
.gilt {
  font-family: 'Playfair Display SC', Georgia, serif;
  font-weight: 700;
  font-size: clamp(54px, 13vw, 150px);
  letter-spacing: 0.02em;
  background: linear-gradient(175deg, #f6e3a8 0%, #c9a55a 38%, #8a6a2c 55%, #e8cf8a 75%, #b08a3e 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 2px 0 rgb(0 0 0 / 0.35));
}
.gilt--sm { font-size: clamp(44px, 9vw, 84px); }
.gilt--xs { font-size: 34px; line-height: 1.1; }
.amp { font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 500; }

/* arched windows, photos left clean */
.arch {
  aspect-ratio: 3 / 4;
  border-radius: 999px 999px 0 0;
  overflow: hidden;
  border: 1px solid var(--gold);
  outline: 1px solid rgb(201 165 90 / 0.45);
  outline-offset: 8px;
}
.arch--hero { width: min(100%, 560px); aspect-ratio: 4 / 5; }

.about {
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-size: clamp(22px, 2.4vw, 28px);
  line-height: 1.45;
}
.ornament { display: flex; align-items: center; justify-content: center; gap: 16px; }
.ornament span { width: 90px; height: 1px; background: var(--gold); opacity: 0.6; }

.btn-gold {
  display: inline-block;
  font-family: 'Playfair Display SC', Georgia, serif;
  font-size: 14px;
  letter-spacing: 0.2em;
  padding: 14px 34px;
  border: 1px solid var(--gold);
  color: var(--gold);
  transition: background 0.2s, color 0.2s;
}
.btn-gold:hover, .btn-gold--fill { background: var(--gold); color: var(--green); }
.btn-gold--fill:hover { background: transparent; color: var(--gold); }

.plaque {
  border: 1px solid var(--gold);
  outline: 1px solid rgb(201 165 90 / 0.45);
  outline-offset: 6px;
  padding: 36px 32px;
}
.link { border-bottom: 1px solid rgb(201 165 90 / 0.6); }
.link:hover { color: var(--gold); }
.ss { filter: brightness(0) invert(72%) sepia(40%) saturate(500%) hue-rotate(5deg); }
</style>
