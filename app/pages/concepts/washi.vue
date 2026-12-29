<script setup>
import WashiHome from '~/components/concepts/WashiHome.vue'

// Design concept preview: keep it out of search results.
useHead({ title: 'Fleurs et Cadeaux · concept washi', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })
</script>

<template>
  <WashiHome />
</template>
