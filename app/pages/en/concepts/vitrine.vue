<script setup>
import VitrineHome from '~/components/concepts/VitrineHome.vue'

// Design concept preview: keep it out of search results.
useHead({ title: 'Fleurs et Cadeaux · concept vitrine', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })
</script>

<template>
  <VitrineHome />
</template>
