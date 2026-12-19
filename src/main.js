import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { routes } from './routes.js'
import { reveal } from './directives/reveal.js'
import './styles/tokens.css'
import './styles/base.css'

const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const createApp = ViteSSG(
  App,
  {
    routes,
    scrollBehavior(to, _from, saved) {
      if (saved) return saved
      if (to.hash) return { el: to.hash, top: 72, behavior: prefersReduced() ? 'auto' : 'smooth' }
      return { top: 0 }
    },
  },
  ({ app }) => {
    app.directive('reveal', reveal)
  },
)
