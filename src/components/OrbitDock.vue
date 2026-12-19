<script setup>
// Floating dock that replaces a classic navbar: shows the current section,
// overall scroll progress, the command palette trigger, and the theme toggle.
import { computed, ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useTheme } from '../composables/useTheme.js'

const props = defineProps({ active: String, progress: Number })
const emit = defineEmits(['open-palette'])
const route = useRoute()
const { toggle } = useTheme()

const items = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]
const onHome = computed(() => route.name === 'home')
const shortcut = ref('Ctrl K')
onMounted(() => { if (/Mac|iPhone|iPad/.test(navigator.platform)) shortcut.value = '⌘K' })
const dash = computed(() => `${(props.progress ?? 0) * 100} 100`)
</script>

<template>
  <nav class="dock" aria-label="Primary">
    <RouterLink class="dock__home" :to="{ path: '/', hash: '#top' }" aria-label="Jay Rai, back to top">
      <svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true">
        <circle cx="18" cy="18" r="15.9" pathLength="100" class="ring-bg" />
        <circle cx="18" cy="18" r="15.9" pathLength="100" class="ring" :stroke-dasharray="dash" />
        <text x="18" y="22.5" text-anchor="middle">JR</text>
      </svg>
    </RouterLink>
    <ul>
      <li v-for="i in items" :key="i.id">
        <RouterLink
          :to="{ path: '/', hash: `#${i.id}` }"
          :aria-current="onHome && active === i.id ? 'location' : undefined"
          :class="{ on: onHome && active === i.id }"
        >{{ i.label }}</RouterLink>
      </li>
    </ul>
    <button class="dock__btn" type="button" aria-haspopup="dialog" @click="emit('open-palette')">
      <span class="visually-hidden">Open command menu</span>
      <kbd aria-hidden="true">{{ shortcut }}</kbd>
    </button>
    <button class="dock__btn" type="button" @click="toggle">
      <span class="visually-hidden">Toggle light or dark theme</span>
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9Z" /></svg>
    </button>
  </nav>
</template>

<style scoped>
.dock {
  position: fixed; left: 0; right: 0; margin-inline: auto; width: max-content; bottom: max(1rem, env(safe-area-inset-bottom));
  z-index: 50; display: flex; align-items: center; gap: 0.25rem; padding: 0.35rem;
  background: color-mix(in srgb, var(--bg-elev) 75%, transparent); border: 1px solid var(--border);
  border-radius: 999px; backdrop-filter: blur(14px) saturate(140%); box-shadow: 0 10px 40px rgb(0 0 0 / 0.35);
  max-width: calc(100vw - 1.5rem);
}
ul { display: flex; gap: 0.1rem; list-style: none; margin: 0; padding: 0; overflow-x: auto; scrollbar-width: none; }
a, .dock__btn { display: inline-flex; align-items: center; min-height: 40px; padding: 0 0.8rem; border-radius: 999px;
  color: var(--text-muted); text-decoration: none; font-size: var(--step--1); font-weight: 600; background: none; border: 0; cursor: pointer;
  transition: color 0.2s, background 0.2s; white-space: nowrap; }
a:hover, .dock__btn:hover, a.on { color: var(--text); background: var(--surface); }
a.on { color: var(--accent); }
.dock__home { padding: 0 0.2rem; }
.ring-bg { fill: none; stroke: var(--border); stroke-width: 2.5; }
.ring { fill: none; stroke: var(--accent); stroke-width: 2.5; stroke-linecap: round; transform: rotate(-90deg); transform-origin: center; transition: stroke-dasharray 0.15s linear; }
text { font: 700 11px var(--font-mono); fill: var(--text); }
@media (max-width: 560px) { .dock__btn:first-of-type, .dock__home { display: none; } a, .dock__btn { padding: 0 0.45rem; font-size: 0.8rem; } .dock { gap: 0; } }
</style>
