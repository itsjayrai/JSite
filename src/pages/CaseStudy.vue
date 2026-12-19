<script setup>
import { computed } from 'vue'
import { useHead } from '@unhead/vue'
import { findProject, projects } from '../content/projects.js'
import { site } from '../content/site.js'
import NotFound from './NotFound.vue'

const props = defineProps({ slug: String })
const project = computed(() => findProject(props.slug))
const next = computed(() => {
  const list = projects.filter((p) => !p.archived)
  const i = list.findIndex((p) => p.slug === props.slug)
  return list[(i + 1) % list.length]
})

useHead(() => project.value && {
  title: `${project.value.title} · ${site.name}`,
  meta: [
    { name: 'description', content: project.value.summary },
    { property: 'og:title', content: project.value.title },
    { property: 'og:description', content: project.value.summary },
  ],
  link: [{ rel: 'canonical', href: `${site.url}/work/${project.value.slug}` }],
})
</script>

<template>
  <NotFound v-if="!project" />
  <article v-else class="container study">
    <RouterLink class="mono back" :to="{ path: '/', hash: '#work' }">← All work</RouterLink>
    <header v-reveal>
      <p class="mono">{{ project.org }} · {{ project.period }}</p>
      <h1>{{ project.title }}</h1>
      <p class="lead">{{ project.summary }}</p>
    </header>
    <aside v-if="project.notice" class="notice" role="note" v-reveal>
      <span class="mono">Note</span>
      <p>{{ project.notice }}</p>
    </aside>
    <dl class="meta" v-reveal>
      <div><dt class="mono">Role</dt><dd>{{ project.role }}</dd></div>
      <div><dt class="mono">Stack</dt><dd>{{ project.stack.join(', ') }}</dd></div>
      <div v-for="m in project.metrics" :key="m.label"><dt class="mono">{{ m.label }}</dt><dd class="metric">{{ m.value }}</dd></div>
    </dl>
    <section v-for="s in project.sections" :key="s.heading" v-reveal>
      <h2>{{ s.heading }}</h2>
      <p v-for="b in s.body" :key="b">{{ b }}</p>
    </section>
    <section v-if="project.videos?.length" v-reveal>
      <h2>Most-watched videos</h2>
      <!-- Links only for now; a click-to-load youtube-nocookie embed is a later enhancement. -->
      <ol class="videos">
        <li v-for="v in project.videos" :key="v.id">
          <a :href="`https://www.youtube.com/watch?v=${v.id}`" target="_blank" rel="noopener noreferrer">{{ v.title }}</a>
          <span class="mono">{{ v.views.toLocaleString('en-US') }} views</span>
        </li>
      </ol>
      <p class="mono">View counts as of {{ project.videosAsOf }}</p>
    </section>
    <nav class="next" aria-label="Next case study" v-if="next && next.slug !== project.slug">
      <span class="mono">Next</span>
      <RouterLink :to="`/work/${next.slug}`">{{ next.title }} →</RouterLink>
    </nav>
  </article>
</template>

<style scoped>
.study { padding-block: 5rem 10rem; max-width: 820px; }
.back { display: inline-block; margin-bottom: 2rem; text-decoration: none; }
h1 { font-size: var(--step-3); }
.lead { font-size: var(--step-1); color: var(--text-muted); }
.notice { margin: 1.5rem 0 0; padding: 1rem 1.25rem; border-left: 3px solid var(--accent); background: var(--surface); border-radius: 0 var(--radius) var(--radius) 0; }
.notice p { margin: 0.25rem 0 0; }
.meta { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); padding: 1.25rem; margin: 2rem 0 3rem; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface); }
.meta dd { margin: 0.25rem 0 0; }
.metric { font: 700 var(--step-1) var(--font-mono); color: var(--accent); }
section { margin-bottom: 2.5rem; }
h2 { font-size: var(--step-1); }
.videos { padding-left: 1.2rem; }
.videos li { margin-bottom: 0.8rem; }
.videos .mono { display: block; }
.next { display: flex; flex-direction: column; gap: 0.3rem; margin-top: 4rem; padding-top: 2rem; border-top: 1px solid var(--border); }
.next a { font-size: var(--step-2); font-weight: 700; text-decoration: none; }
</style>
