<script setup>
// Hero animation: satellites on tilted orbits send signal pulses to a "receiver"
// that eases toward the pointer (a nod to PNT work). Decorative only: aria-hidden.
// Pauses off-screen / in background tabs; draws one still frame for reduced motion.
import { ref, onMounted, onBeforeUnmount } from 'vue'

const canvas = ref(null)
let ctx, raf, ro, io, w = 0, h = 0, dpr = 1, visible = true, reduced = false
const pointer = { x: 0.7, y: 0.55 }        // target, in 0..1 of canvas
const receiver = { x: 0.7, y: 0.55 }       // eased position
let sats = [], pulses = [], stars = [], last = 0, nextPulse = 0

const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim()
const rand = (a, b) => a + Math.random() * (b - a)

function seed() {
  const orbits = 4
  sats = Array.from({ length: 9 }, (_, i) => ({
    orbit: i % orbits, angle: rand(0, Math.PI * 2), speed: rand(0.05, 0.12) * (i % 2 ? 1 : -1),
  }))
  stars = Array.from({ length: Math.round((w * h) / 9000) }, () => ({ x: Math.random(), y: Math.random(), r: rand(0.3, 1.2), a: rand(0.2, 0.7) }))
}

function orbitParams(o) {
  const cx = w * 0.62, cy = h * 0.5, base = Math.min(w, h)
  return { cx, cy, rx: base * (0.32 + o * 0.12), ry: base * (0.1 + o * 0.045), tilt: -0.35 + o * 0.12 }
}
function satPos(s) {
  const { cx, cy, rx, ry, tilt } = orbitParams(s.orbit)
  const x = Math.cos(s.angle) * rx, y = Math.sin(s.angle) * ry
  return { x: cx + x * Math.cos(tilt) - y * Math.sin(tilt), y: cy + x * Math.sin(tilt) + y * Math.cos(tilt) }
}

function resize() {
  const r = canvas.value.getBoundingClientRect()
  dpr = Math.min(window.devicePixelRatio || 1, 2)
  w = r.width; h = r.height
  canvas.value.width = Math.round(w * dpr); canvas.value.height = Math.round(h * dpr)
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  seed()
  if (reduced) draw(0)
}

function draw(dt) {
  const accent = css('--accent'), accent2 = css('--accent-2'), muted = css('--text-muted')
  ctx.clearRect(0, 0, w, h)

  for (const s of stars) { ctx.globalAlpha = s.a; ctx.fillStyle = muted; ctx.beginPath(); ctx.arc(s.x * w, s.y * h, s.r, 0, 7); ctx.fill() }

  ctx.globalAlpha = 0.35; ctx.strokeStyle = accent2; ctx.lineWidth = 1
  for (let o = 0; o < 4; o++) {
    const { cx, cy, rx, ry, tilt } = orbitParams(o)
    ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, tilt, 0, Math.PI * 2); ctx.stroke()
  }

  receiver.x += (pointer.x - receiver.x) * Math.min(1, dt * 9)
  receiver.y += (pointer.y - receiver.y) * Math.min(1, dt * 9)
  const rx = receiver.x * w, ry = receiver.y * h

  const positions = sats.map((s) => { s.angle += s.speed * dt; return satPos(s) })

  // Spawn a pulse from a random satellite to the receiver.
  last += dt
  if (!reduced && last > nextPulse) { last = 0; nextPulse = rand(0.15, 0.5); pulses.push({ from: Math.floor(Math.random() * sats.length), t: 0 }) }
  pulses = pulses.filter((p) => (p.t += dt * 0.9) < 1)
  for (const p of pulses) {
    const a = positions[p.from]
    ctx.globalAlpha = 0.15 * (1 - p.t); ctx.strokeStyle = accent
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(rx, ry); ctx.stroke()
    ctx.globalAlpha = 1 - p.t; ctx.fillStyle = accent
    ctx.beginPath(); ctx.arc(a.x + (rx - a.x) * p.t, a.y + (ry - a.y) * p.t, 2.2, 0, 7); ctx.fill()
  }

  for (const p of positions) {
    ctx.globalAlpha = 1; ctx.fillStyle = accent2
    ctx.beginPath(); ctx.arc(p.x, p.y, 3, 0, 7); ctx.fill()
  }

  // Receiver: crosshair with a breathing ring.
  const ring = 10 + (reduced ? 0 : Math.sin(performance.now() / 400) * 3)
  ctx.globalAlpha = 0.9; ctx.strokeStyle = accent; ctx.lineWidth = 1.5
  ctx.beginPath(); ctx.arc(rx, ry, ring, 0, 7); ctx.stroke()
  ctx.beginPath(); ctx.moveTo(rx - 18, ry); ctx.lineTo(rx - 6, ry); ctx.moveTo(rx + 6, ry); ctx.lineTo(rx + 18, ry)
  ctx.moveTo(rx, ry - 18); ctx.lineTo(rx, ry - 6); ctx.moveTo(rx, ry + 6); ctx.lineTo(rx, ry + 18); ctx.stroke()
  ctx.globalAlpha = 1
}

let prev = 0
function loop(t) {
  const dt = Math.min(0.05, (t - prev) / 1000 || 0); prev = t
  draw(dt)
  raf = requestAnimationFrame(loop)
}
const start = () => { if (!raf && visible && !reduced && !document.hidden) { prev = performance.now(); raf = requestAnimationFrame(loop) } }
const stop = () => { cancelAnimationFrame(raf); raf = null }
const onVisibility = () => (document.hidden ? stop() : start())
const onPointer = (e) => {
  const r = canvas.value.getBoundingClientRect()
  pointer.x = Math.max(0.05, Math.min(0.95, (e.clientX - r.left) / r.width))
  pointer.y = Math.max(0.1, Math.min(0.9, (e.clientY - r.top) / r.height))
}

onMounted(() => {
  ctx = canvas.value.getContext('2d')
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ro = new ResizeObserver(resize); ro.observe(canvas.value)
  io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop() })
  io.observe(canvas.value)
  document.addEventListener('visibilitychange', onVisibility)
  window.addEventListener('pointermove', onPointer, { passive: true })
  resize(); reduced ? draw(0) : start()
})
onBeforeUnmount(() => {
  stop(); ro?.disconnect(); io?.disconnect()
  document.removeEventListener('visibilitychange', onVisibility)
  window.removeEventListener('pointermove', onPointer)
})
</script>

<template>
  <canvas ref="canvas" class="orbit-canvas" aria-hidden="true"></canvas>
</template>

<style scoped>
.orbit-canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none;
  /* Fade the animation behind the text column so copy stays readable. */
  mask-image: linear-gradient(90deg, rgb(0 0 0 / 0.35) 0%, rgb(0 0 0 / 0.6) 35%, #000 65%); }
@media (max-width: 700px) { .orbit-canvas { mask-image: linear-gradient(180deg, #000 0%, rgb(0 0 0 / 0.3) 30%, rgb(0 0 0 / 0.3) 75%, #000 100%); } }
</style>
