import { ref, onMounted, onBeforeUnmount } from 'vue'

// Tracks which home-page section is in view, for the dock and its progress ring.
// Module-level so the dock (in App.vue) can read what the home page tracks.
export const active = ref('top')
export const progress = ref(0)

export function useActiveSection(ids) {
  let io
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    progress.value = max > 0 ? Math.min(1, window.scrollY / max) : 0
  }
  onMounted(() => {
    io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) active.value = e.target.id
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
  })
  onBeforeUnmount(() => {
    io?.disconnect()
    window.removeEventListener('scroll', onScroll)
  })
  return { active, progress }
}
