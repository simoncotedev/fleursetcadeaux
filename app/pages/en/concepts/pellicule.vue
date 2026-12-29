<script setup>
import PelliculeHome from '~/components/concepts/PelliculeHome.vue'

// Design concept preview: keep it out of search results.
useHead({ title: 'Fleurs et Cadeaux · concept pellicule', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })
</script>

<template>
  <PelliculeHome />
</template>
