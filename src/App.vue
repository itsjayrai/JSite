<script setup>
import { ref } from 'vue'
import OrbitDock from './components/OrbitDock.vue'
import CommandPalette from './components/CommandPalette.vue'
import { active, progress } from './composables/useActiveSection.js'
import { useHead } from '@unhead/vue'

useHead({ htmlAttrs: { lang: 'en' }, meta: [{ name: 'theme-color', content: '#070b16' }] })
const paletteOpen = ref(false)
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <main id="main" tabindex="-1">
    <RouterView />
  </main>
  <OrbitDock :active="active" :progress="progress" @open-palette="paletteOpen = true" />
  <CommandPalette v-model="paletteOpen" />
</template>
