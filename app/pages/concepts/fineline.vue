<script setup>
import FinelineHome from '~/components/concepts/FinelineHome.vue'

// Design concept preview: keep it out of search results.
useHead({ title: 'Fleurs et Cadeaux · concept fineline', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })
</script>

<template>
  <FinelineHome />
</template>
