<script setup>
import ZineHome from '~/components/concepts/ZineHome.vue'

// Design concept preview: keep it out of search results.
useHead({ title: 'Fleurs et Cadeaux · concept zine', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })
</script>

<template>
  <ZineHome />
</template>
