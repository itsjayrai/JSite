<script setup>
// Ctrl/Cmd+K command menu. Uses native <dialog> (focus trap + Escape for free)
// and the ARIA combobox/listbox pattern for keyboard and screen-reader users.
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { projects } from '../content/projects.js'
import { site } from '../content/site.js'
import { useTheme } from '../composables/useTheme.js'

const open = defineModel({ type: Boolean, default: false })
const router = useRouter()
const { toggle } = useTheme()
const dialog = ref(null)
const input = ref(null)
const query = ref('')
const index = ref(0)

const go = (hash) => router.push({ path: '/', hash })
const commands = [
  { id: 'work', label: 'Go to Work', hint: 'section', run: () => go('#work') },
  { id: 'experience', label: 'Go to Experience', hint: 'section', run: () => go('#experience') },
  { id: 'about', label: 'Go to About', hint: 'section', run: () => go('#about') },
  { id: 'contact', label: 'Go to Contact', hint: 'section', run: () => go('#contact') },
  ...projects.map((p) => ({ id: `p-${p.slug}`, label: p.title, hint: 'case study', run: () => router.push(`/work/${p.slug}`) })),
  ...(site.resumePdf ? [{ id: 'resume', label: 'Open resume (PDF)', hint: 'file', run: () => window.open(site.resumePdf, '_blank', 'noopener') }] : []),
  { id: 'theme', label: 'Toggle theme', hint: 'action', run: toggle },
]

const results = computed(() => {
  const q = query.value.trim().toLowerCase()
  return q ? commands.filter((c) => `${c.label} ${c.hint}`.toLowerCase().includes(q)) : commands
})
watch(results, () => (index.value = 0))

watch(open, async (v) => {
  if (!dialog.value) return
  if (v) { query.value = ''; dialog.value.showModal(); await nextTick(); input.value?.focus() }
  else if (dialog.value.open) dialog.value.close()
})

function run(cmd) { open.value = false; cmd?.run() }
function onKey(e) {
  const n = results.value.length
  if (e.key === 'ArrowDown') { e.preventDefault(); index.value = (index.value + 1) % n }
  else if (e.key === 'ArrowUp') { e.preventDefault(); index.value = (index.value - 1 + n) % n }
  else if (e.key === 'Enter') { e.preventDefault(); run(results.value[index.value]) }
}
function onGlobalKey(e) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open.value = !open.value }
}
onMounted(() => window.addEventListener('keydown', onGlobalKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onGlobalKey))
</script>

<template>
  <dialog ref="dialog" class="palette" aria-label="Command menu" @close="open = false" @click.self="open = false">
    <div class="palette__box">
      <input
        ref="input" v-model="query" type="text" role="combobox" aria-expanded="true"
        aria-controls="palette-list" aria-autocomplete="list" autocomplete="off" spellcheck="false"
        :aria-activedescendant="results[index] ? `cmd-${results[index].id}` : undefined"
        placeholder="Type a command or search…" aria-label="Search commands" @keydown="onKey"
      />
      <ul id="palette-list" role="listbox" aria-label="Commands">
        <li
          v-for="(c, i) in results" :id="`cmd-${c.id}`" :key="c.id" role="option"
          :aria-selected="i === index" :class="{ sel: i === index }" @click="run(c)" @mousemove="index = i"
        >
          <span>{{ c.label }}</span><span class="mono">{{ c.hint }}</span>
        </li>
        <li v-if="!results.length" class="empty" role="option" aria-disabled="true">No matches</li>
      </ul>
      <p class="mono foot" aria-hidden="true">↑↓ to move · Enter to open · Esc to close</p>
    </div>
  </dialog>
</template>

<style scoped>
.palette { padding: 0; border: 0; background: transparent; width: min(640px, calc(100vw - 2rem)); margin-top: 12vh; color: var(--text); }
.palette::backdrop { background: rgb(2 6 23 / 0.6); backdrop-filter: blur(4px); }
.palette[open] .palette__box { animation: pop 0.22s var(--ease); }
.palette__box { background: var(--bg-elev); border: 1px solid var(--border); border-radius: var(--radius); overflow: hidden; box-shadow: 0 30px 80px rgb(0 0 0 / 0.5); }
input { width: 100%; padding: 1.1rem 1.25rem; font: inherit; color: var(--text); background: transparent; border: 0; border-bottom: 1px solid var(--border); }
input:focus-visible { outline: none; box-shadow: inset 0 -2px 0 var(--accent); }
ul { list-style: none; margin: 0; padding: 0.4rem; max-height: 50vh; overflow-y: auto; }
li { display: flex; justify-content: space-between; gap: 1rem; padding: 0.7rem 0.9rem; border-radius: 10px; cursor: pointer; }
li.sel { background: var(--surface); outline: 1px solid var(--accent); }
.empty { color: var(--text-muted); cursor: default; }
.foot { margin: 0; padding: 0.6rem 1rem; border-top: 1px solid var(--border); }
@keyframes pop { from { opacity: 0; transform: translateY(8px) scale(0.98); } }
</style>
