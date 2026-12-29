<script setup>
import PosterWallHome from '~/components/concepts/PosterWallHome.vue'

// Design concept preview: keep it out of search results.
useHead({ title: 'Fleurs et Cadeaux · concept affiches', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })
</script>

<template>
  <PosterWallHome />
</template>
