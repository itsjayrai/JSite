<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useHead } from '@unhead/vue'
import OrbitCanvas from '../components/OrbitCanvas.vue'
import ProjectCard from '../components/ProjectCard.vue'
import { useActiveSection } from '../composables/useActiveSection.js'
import { useReducedMotion } from '../composables/useReducedMotion.js'
import { site } from '../content/site.js'
import { projects } from '../content/projects.js'
import { experience, skills } from '../content/experience.js'

useHead({
  title: `${site.name} · Software & Systems Engineer`,
  meta: [
    { name: 'description', content: site.pitch },
    { property: 'og:title', content: `${site.name} · Software & Systems Engineer` },
    { property: 'og:description', content: site.pitch },
    { property: 'og:url', content: site.url },
  ],
  link: [{ rel: 'canonical', href: `${site.url}/` }],
})

useActiveSection(['top', 'work', 'experience', 'about', 'contact'])

// Rotating phrase in the hero (all taken from resume bullets). The full
// sentence is always available to screen readers; only the visual swaps.
const phrases = ['data analysis platforms', 'parallel data pipelines', 'secure network infrastructure']
const phrase = ref(0)
const reduced = useReducedMotion()
let timer
onMounted(() => { timer = setInterval(() => { if (!reduced.value) phrase.value = (phrase.value + 1) % phrases.length }, 2800) })
onBeforeUnmount(() => clearInterval(timer))

// Work filters; chosen area is kept in the URL hash-free query for sharing (later).
const areas = ['All', ...new Set(projects.flatMap((p) => p.areas))]
const area = ref('All')
const shown = computed(() =>
  projects.filter((p) => !p.archived && (area.value === 'All' || p.areas.includes(area.value))),
)
const archived = projects.filter((p) => p.archived)
const fmt = (ym) => (ym ? new Date(`${ym}-01T00:00:00`).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Present')
const linkLabels = { linkedin: 'LinkedIn', github: 'GitHub', youtube: 'YouTube: CodeWithJay', codewithjSite: 'CodeWithJ site' }
const links = computed(() => Object.entries(site.links).filter(([, v]) => v).map(([k, v]) => [linkLabels[k] ?? k, v]))
</script>

<template>
  <section id="top" class="hero" aria-labelledby="hero-title">
    <OrbitCanvas />
    <div class="container hero__inner">
      <p class="mono" v-reveal>{{ site.role }} · {{ site.clearance }}</p>
      <h1 id="hero-title" v-reveal="80">
        <span class="hero__name">{{ site.name }}</span>
        <br /><span class="hero__line">
          I build
          <span class="visually-hidden">{{ phrases.join(', ') }}.</span>
          <span class="hero__phrase" aria-hidden="true">
            <Transition name="swap" mode="out-in"><span :key="phrase">{{ phrases[phrase] }}</span></Transition>
          </span>
        </span>
      </h1>
      <p class="hero__pitch" v-reveal="160">{{ site.pitch }}</p>
      <div class="hero__cta" v-reveal="240">
        <RouterLink class="btn btn--primary" :to="{ path: '/', hash: '#work' }">See the work</RouterLink>
        <a v-if="site.resumePdf" class="btn" :href="site.resumePdf" target="_blank" rel="noopener">Resume (PDF)</a>
      </div>
    </div>
  </section>

  <section id="work" class="section container" aria-labelledby="work-title">
    <header class="section__head" v-reveal>
      <p class="mono">01 / Work</p>
      <h2 id="work-title">Selected work</h2>
    </header>
    <div class="filters" role="group" aria-label="Filter by area" v-reveal>
      <button v-for="a in areas" :key="a" type="button" class="chip" :aria-pressed="area === a" @click="area = a">{{ a }}</button>
    </div>
    <p class="visually-hidden" aria-live="polite">{{ shown.length }} projects shown</p>
    <TransitionGroup tag="ul" name="grid" class="grid">
      <li v-for="(p, i) in shown" :key="p.slug" v-reveal="i * 60"><ProjectCard :project="p" /></li>
    </TransitionGroup>
    <p v-if="archived.length" class="archive mono">
      Early projects:
      <template v-for="(p, i) in archived" :key="p.slug">
        <RouterLink :to="`/work/${p.slug}`">{{ p.title }}</RouterLink><span v-if="i < archived.length - 1">, </span>
      </template>
    </p>
  </section>

  <section id="experience" class="section container" aria-labelledby="exp-title">
    <header class="section__head" v-reveal>
      <p class="mono">02 / Experience</p>
      <h2 id="exp-title">Where I've worked</h2>
    </header>
    <ol class="timeline">
      <li v-for="(e, i) in experience" :key="e.org" v-reveal="i * 80">
        <p class="mono">{{ e.type === 'certification' ? `Earned ${fmt(e.start)}` : `${fmt(e.start)} – ${fmt(e.end)}` }}</p>
        <h3>{{ e.title }} <span class="org">· {{ e.org }}</span></h3>
        <ul v-if="e.highlights.length"><li v-for="h in e.highlights" :key="h">{{ h }}</li></ul>
      </li>
    </ol>
    <div class="skills" v-reveal>
      <div v-for="(list, group) in skills" :key="group">
        <h3 class="mono">{{ group }}</h3>
        <ul><li v-for="s in list" :key="s">{{ s }}</li></ul>
      </div>
    </div>
  </section>

  <section id="about" class="section container" aria-labelledby="about-title">
    <header class="section__head" v-reveal>
      <p class="mono">03 / About</p>
      <h2 id="about-title">About</h2>
    </header>
    <div class="about" v-reveal>
      <!-- From the original jyrai.com homepage; TODO(Jay): refresh in your own words. -->
      <p>What started as a childhood curiosity about building Minecraft mods grew into a passion for programming and a lifelong interest in technology, physics, and aerospace.</p>
      <p>I studied Computer Science at UC Santa Cruz, and I run CodeWithJ, where I teach algorithmic trading and programmatic market analysis.</p>
    </div>
  </section>

  <section id="contact" class="section container contact" aria-labelledby="contact-title">
    <header class="section__head" v-reveal>
      <p class="mono">04 / Contact</p>
      <h2 id="contact-title">Let's talk</h2>
    </header>
    <!-- TODO(Jay): confirm this line -->
    <p v-reveal>Based in {{ site.location }}. Open to software and systems engineering conversations.</p>
    <div class="hero__cta" v-reveal>
      <a v-if="site.email" class="btn btn--primary" :href="`mailto:${site.email}`">Email me</a>
      <a v-for="[k, v] in links" :key="k" class="btn" :href="v" target="_blank" rel="noopener noreferrer">{{ k }}</a>
      <a v-if="site.resumePdf" class="btn" :href="site.resumePdf" target="_blank" rel="noopener">Resume (PDF)</a>
    </div>
  </section>
  <footer class="container footer mono">© {{ new Date().getFullYear() }} {{ site.name }}</footer>
</template>

<style scoped>
.hero { position: relative; min-height: 100svh; display: grid; align-items: center; overflow: hidden;
  background: radial-gradient(1200px 600px at 70% 50%, color-mix(in srgb, var(--accent-2) 12%, transparent), transparent 70%); }
.hero__inner { position: relative; padding-block: 6rem; }
h1 { font-size: var(--step-3); margin: 0.6rem 0 1rem; }
.hero__name { display: inline-block; background: linear-gradient(100deg, var(--text) 30%, var(--accent) 70%, var(--accent-2));
  -webkit-background-clip: text; background-clip: text; color: transparent; }
.hero__line { display: block; font-size: var(--step-2); font-weight: 500; color: var(--text-muted); }
.hero__phrase { color: var(--text); display: inline-block; }
.hero__pitch { font-size: var(--step-1); color: var(--text-muted); max-width: 52ch; }
.hero__cta { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 1.5rem; }
.hero__hint { position: absolute; bottom: 6.5rem; right: var(--gutter); margin: 0; opacity: 0.7; }
@media (hover: none) { .hero__hint { display: none; } }

.swap-enter-active, .swap-leave-active { transition: opacity 0.35s var(--ease), transform 0.35s var(--ease); }
.swap-enter-from { opacity: 0; transform: translateY(0.4em); }
.swap-leave-to { opacity: 0; transform: translateY(-0.4em); }

.section { padding-block: clamp(4rem, 10vw, 8rem); }
.section__head h2 { font-size: var(--step-2); }
.filters { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.5rem; }
.chip { padding: 0.45rem 1rem; border-radius: 999px; border: 1px solid var(--border); background: transparent; cursor: pointer; color: var(--text-muted); min-height: 40px; }
.chip[aria-pressed='true'] { background: var(--accent); color: var(--accent-ink); border-color: transparent; }
.grid { list-style: none; padding: 0; margin: 0; display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr)); }
.grid > li { display: grid; }
.grid-move, .grid-enter-active, .grid-leave-active { transition: all 0.4s var(--ease); }
.grid-enter-from, .grid-leave-to { opacity: 0; transform: scale(0.96); }
.grid-leave-active { position: absolute; }
.archive { margin-top: 1.5rem; }

.timeline { list-style: none; padding: 0 0 0 1.5rem; margin: 0 0 3rem; border-left: 1px solid var(--border); }
.timeline > li { position: relative; padding-bottom: 2rem; }
.timeline > li::before { content: ''; position: absolute; left: calc(-1.5rem - 5px); top: 0.45rem; width: 9px; height: 9px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 20%, transparent); }
.timeline h3 { font-size: var(--step-1); }
.org { color: var(--text-muted); font-weight: 400; }
.timeline ul { color: var(--text-muted); padding-left: 1.1rem; }
.skills { display: grid; gap: 1.5rem; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); }
.skills ul { list-style: none; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 0.4rem; }
.skills li { padding: 0.2rem 0.6rem; border: 1px solid var(--border); border-radius: 8px; font-size: var(--step--1); }
.contact { padding-bottom: 10rem; }
.footer { padding-bottom: 7rem; }
</style>
