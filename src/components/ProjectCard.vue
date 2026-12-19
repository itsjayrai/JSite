<script setup>
// Case-study card with a pointer-following spotlight. Spotlight position is set
// through CSSOM (style.setProperty), which the strict CSP allows.
defineProps({ project: { type: Object, required: true } })
function spot(e) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}
</script>

<template>
  <article class="card" @pointermove="spot">
    <p class="mono">{{ project.org }} · {{ project.period }}</p>
    <h3>
      <RouterLink :to="`/work/${project.slug}`" class="card__link">{{ project.title }}</RouterLink>
    </h3>
    <p class="card__summary">{{ project.summary }}</p>
    <dl v-if="project.metrics?.length" class="card__metrics">
      <div v-for="m in project.metrics" :key="m.label">
        <dt class="visually-hidden">{{ m.label }}</dt>
        <dd><strong>{{ m.value }}</strong> <span>{{ m.label }}</span></dd>
      </div>
    </dl>
    <ul class="card__tags" aria-label="Stack">
      <li v-for="t in project.stack" :key="t">{{ t }}</li>
    </ul>
  </article>
</template>

<style scoped>
.card { position: relative; display: flex; flex-direction: column; padding: 1.5rem; border: 1px solid var(--border);
  border-radius: var(--radius); background: var(--surface); overflow: hidden; isolation: isolate;
  transition: transform 0.35s var(--ease), border-color 0.35s; }
.card::before { content: ''; position: absolute; inset: 0; z-index: -1; opacity: 0; transition: opacity 0.3s;
  background: radial-gradient(400px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--accent) 16%, transparent), transparent 60%); }
.card:hover, .card:focus-within { transform: translateY(-4px); border-color: color-mix(in srgb, var(--accent) 50%, var(--border)); }
.card:hover::before, .card:focus-within::before { opacity: 1; }
h3 { font-size: var(--step-1); margin: 0.4rem 0 0.6rem; }
.card__link { color: var(--text); text-decoration: none; }
/* Whole card is clickable via the heading link's stretched hit area. */
.card__link::after { content: ''; position: absolute; inset: 0; }
.card__link:focus-visible { outline: none; }
.card:has(.card__link:focus-visible) { outline: 3px solid var(--focus); outline-offset: 3px; }
.card__summary { color: var(--text-muted); }
.card__metrics { display: flex; flex-wrap: wrap; gap: 1.25rem; margin: 0 0 1rem; }
.card__metrics dd { margin: 0; }
.card__metrics strong { font-size: var(--step-1); color: var(--accent); font-family: var(--font-mono); }
.card__metrics span { color: var(--text-muted); font-size: var(--step--1); }
.card__tags { display: flex; flex-wrap: wrap; gap: 0.4rem; list-style: none; padding: 0; margin: auto 0 0; }
.card__tags li { font: var(--step--1) var(--font-mono); padding: 0.15rem 0.55rem; border: 1px solid var(--border); border-radius: 999px; color: var(--text-muted); }
</style>
