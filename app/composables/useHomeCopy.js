import { computed } from 'vue'
import { useLanguage } from './useLanguage'
import { useStoryblokMenus } from './useStoryblokMenus'

// Shared homepage content (FR/EN) for the design concepts, so every concept
// shows exactly the same copy and links as the live homepage.
export const LINKS = {
  reservation: 'https://booking.libroreserve.com/237aca3151e2466/QC016223038468/seat',
  newsletter: 'https://docs.google.com/forms/d/1B-aBUEJCcuVdN32LN58HS3LWjd6jTLwccVvVqsaQ450/viewform',
  sansSoleil: 'https://www.sanssoleilmtl.com/',
  shop: 'https://fleurs-et-cadeaux.square.site/',
  cadence: 'https://www.cadencecafemtl.com/',
  maps: 'https://maps.google.com/?q=1002+Rue+Saint-Urbain,+Montréal,+H2Z+1K6',
  facebook: 'https://www.facebook.com/fleurs.cadeaux/',
  instagram: 'https://www.instagram.com/fleurs_cadeaux/?hl=en',
  designer: 'https://insolitestudio.ca',
}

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
    credit: 'Conçu et développé par',
    shop: 'Boutique',
    ssLink: 'Bar Sans Soleil',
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
    credit: 'Designed and developed by',
    shop: 'Shop',
    ssLink: 'Sans Soleil Bar',
  },
}

export const HOURS = '17:00 – 22:30'

export function useHomeCopy() {
  const { lang, otherLangPath } = useLanguage()
  const { menuUrl } = useStoryblokMenus()
  const t = computed(() => copy[lang.value])
  const navLinks = computed(() => [
    { label: 'Menu', href: menuUrl.value, download: true },
    { label: t.value.shop, href: LINKS.shop },
    { label: t.value.ssLink, href: LINKS.sansSoleil },
    { label: 'Cadence Café', href: LINKS.cadence },
  ])
  return { lang, otherLangPath, menuUrl, t, navLinks }
}
