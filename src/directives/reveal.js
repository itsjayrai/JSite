// v-reveal: fades/slides an element in the first time it enters the viewport.
// Content is visible without JS (class only added on the client), and CSS skips motion
// for users who prefer reduced motion.
let observer
const getObserver = () =>
  (observer ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-revealed')
          observer.unobserve(e.target)
        }
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
  ))

export const reveal = {
  getSSRProps: () => ({}),
  mounted(el, { value }) {
    if (!('IntersectionObserver' in window)) return
    el.classList.add('reveal')
    if (value) el.style.setProperty('--reveal-delay', `${Number(value) || 0}ms`)
    getObserver().observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}
