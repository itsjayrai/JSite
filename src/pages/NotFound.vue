<script setup>
import { useHead } from '@unhead/vue'
useHead({ title: 'Lost signal · Jay Rai', meta: [{ name: 'robots', content: 'noindex' }] })
</script>

<template>
  <section class="container lost">
    <p class="mono">404 · No fix acquired</p>
    <h1>Lost signal</h1>
    <p>This page doesn't exist, or it moved when the site was rebuilt.</p>
    <RouterLink class="btn btn--primary" to="/">Back to home</RouterLink>
  </section>
</template>

<style scoped>
.lost { min-height: 80svh; display: grid; align-content: center; justify-items: start; }
h1 { font-size: var(--step-3); }
</style>
