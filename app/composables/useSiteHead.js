const meta = {
  fr: {
    title: 'Fleurs et Cadeaux | Restaurant japonais et bar à saké Montréal',
    description:
      "Fleurs et Cadeaux est un restaurant japonais, izakaya, bar à saké et bar à vin nature à Montréal, près du Quartier chinois, du Vieux-Montréal, de la Place d'Armes et du Palais des congrès. Cuisine japonaise de saison, omakase, petites assiettes et soirées en amoureux.",
    ogTitle: 'Fleurs et Cadeaux | Restaurant japonais Montréal',
    ogDescription:
      "Cuisine japonaise de saison, saké, vin nature et petites assiettes près du Quartier chinois, du Vieux-Montréal, de la Place d'Armes et du Palais des congrès.",
    twitterDescription: 'Restaurant japonais, izakaya, bar à saké et vin nature à Montréal.',
    locale: 'fr_CA',
  },
  en: {
    title: 'Fleurs et Cadeaux | Japanese Restaurant & Sake Bar Montreal',
    description:
      "Fleurs et Cadeaux is a Japanese restaurant, izakaya, sake bar and natural wine destination in Montreal near Chinatown, Old Montreal, Place d'Armes and Palais des congres. Seasonal Japanese cuisine, omakase, small plates and romantic date-night dining.",
    ogTitle: 'Fleurs et Cadeaux | Japanese Restaurant Montreal',
    ogDescription:
      "Seasonal Japanese cuisine, sake, natural wine and small plates near Chinatown, Old Montreal, Place d'Armes and Palais des congres Montreal.",
    twitterDescription: 'Japanese restaurant, izakaya, sake bar and natural wine dining in Montreal.',
    locale: 'en_CA',
  },
}

const keywords =
  "Fleurs et Cadeaux, Japanese restaurant Montreal, Best Japanese restaurant Montreal, Japanese restaurant Chinatown Montreal, Japanese restaurant Old Montreal, Japanese dining Montreal, Japanese cuisine Montreal, Japanese food Montreal, Izakaya Montreal, Sake bar Montreal, Best sake bar Montreal, Natural wine bar Montreal, Natural wine restaurant Montreal, Wine bar Montreal, Fine dining Montreal, Date night restaurant Montreal, Romantic restaurant Montreal, Omakase Montreal, Seasonal Japanese cuisine, Japanese small plates Montreal, Restaurants near Place d'Armes, Restaurants near Old Montreal, Restaurants near Palais des congrès Montréal, Restaurant japonais Montréal, Meilleur restaurant japonais Montréal, Restaurant japonais Chinatown Montréal, Restaurant japonais Vieux-Montréal, Restaurant japonais centre-ville Montréal, Cuisine japonaise Montréal, Cuisine japonaise de saison, Izakaya Montréal, Bar à saké Montréal, Meilleur bar à saké Montréal, Bar à vin Montréal, Bar à vin nature Montréal, Restaurant de vin nature Montréal, Restaurant gastronomique Montréal, Restaurant gastronomique japonais Montréal, Restaurant romantique Montréal, Restaurant pour une soirée en amoureux Montréal, Omakase Montréal, Petites assiettes japonaises Montréal, Cadence Café, Cafe Montreal, Coffee shop Montreal, Best cafe Montreal, Best coffee Montreal, Specialty coffee Montreal, Third wave coffee Montreal, Espresso bar Montreal, Japanese cafe Montreal, Chinatown cafe Montreal, Matcha Montreal, Matcha latte Montreal, Specialty matcha Montreal, Breakfast Montreal, Best breakfast Montreal, Brunch Montreal, Best brunch Montreal, Lunch Montreal, Japanese breakfast Montreal, Japanese lunch Montreal, Pastries Montreal, Fresh pastries Montreal, Coffee and pastries Montreal, Coffee near Old Montreal, Coffee near Place d'Armes, Coffee near Palais des congrès Montréal, Café Montréal, Meilleur café Montréal, Meilleur café de Montréal, Café de spécialité Montréal, Café troisième vague Montréal, Café japonais Montréal, Café Chinatown Montréal, Café centre-ville Montréal, Matcha Montréal, Matcha de spécialité Montréal, Déjeuner Montréal, Meilleur déjeuner Montréal, Brunch Montréal, Meilleur brunch Montréal, Lunch Montréal, Déjeuner japonais Montréal, Lunch japonais Montréal, Pâtisseries Montréal, Viennoiseries Montréal, Café et pâtisseries Montréal, Café près du Vieux-Montréal, Café près de Place d'Armes, Café près du Palais des congrès, Café design Montréal, Café minimaliste Montréal"

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Restaurant',
      name: 'Fleurs et Cadeaux',
      servesCuisine: ['Japanese', 'Seasonal Japanese cuisine', 'Izakaya'],
      description:
        "Japanese restaurant, izakaya, sake bar and natural wine restaurant in Montreal near Chinatown, Old Montreal, Place d'Armes and Palais des congres.",
      keywords:
        'Japanese restaurant Montreal, best Japanese restaurant Montreal, Japanese restaurant Chinatown Montreal, Japanese restaurant Old Montreal, sake bar Montreal, natural wine bar Montreal, omakase Montreal, restaurant japonais Montréal, izakaya Montréal, bar à saké Montréal, bar à vin nature Montréal, restaurant romantique Montréal',
      areaServed: ['Montreal', 'Chinatown Montreal', 'Old Montreal', "Place d'Armes", 'Palais des congrès Montréal'],
      url: 'https://www.fleursetcadeaux.com/',
    },
    {
      '@type': 'CafeOrCoffeeShop',
      name: 'Cadence Café',
      servesCuisine: ['Coffee', 'Specialty coffee', 'Matcha', 'Japanese cafe', 'Pastries', 'Breakfast', 'Brunch', 'Lunch'],
      description:
        "Specialty coffee, matcha, Japanese breakfast and lunch, pastries and cafe service in Montreal near Chinatown, Old Montreal, Place d'Armes and Palais des congres.",
      keywords:
        'Cafe Montreal, coffee shop Montreal, best cafe Montreal, specialty coffee Montreal, third wave coffee Montreal, Japanese cafe Montreal, Chinatown cafe Montreal, matcha Montreal, brunch Montreal, Japanese breakfast Montreal, pastries Montreal, café Montréal, café de spécialité Montréal, café japonais Montréal, café près du Vieux-Montréal',
      areaServed: ['Montreal', 'Chinatown Montreal', 'Old Montreal', "Place d'Armes", 'Palais des congrès Montréal'],
      url: 'https://www.cadencecafemtl.com/',
    },
  ],
}

export function useSiteHead() {
  const { lang } = useLanguage()
  const { siteUrl } = useRuntimeConfig().public
  const m = meta[lang.value]
  const frUrl = `${siteUrl}/`
  const enUrl = `${siteUrl}/en`

  useHead({
    htmlAttrs: { lang: lang.value === 'fr' ? 'fr-CA' : 'en-CA' },
    title: m.title,
    link: [
      { rel: 'canonical', href: lang.value === 'fr' ? frUrl : enUrl },
      { rel: 'alternate', hreflang: 'fr-CA', href: frUrl },
      { rel: 'alternate', hreflang: 'en-CA', href: enUrl },
      { rel: 'alternate', hreflang: 'x-default', href: frUrl },
    ],
    script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(jsonLd) }],
  })

  useSeoMeta({
    description: m.description,
    keywords,
    ogTitle: m.ogTitle,
    ogDescription: m.ogDescription,
    ogType: 'restaurant',
    ogImage: '/favicon.png',
    ogUrl: lang.value === 'fr' ? frUrl : enUrl,
    ogLocale: m.locale,
    twitterCard: 'summary',
    twitterTitle: m.ogTitle,
    twitterDescription: m.twitterDescription,
  })
}
