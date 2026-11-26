<template>
  <canvas ref="canvas" class="particles" :class="{ 'is-on': ready }" aria-hidden="true" />
</template>

<script setup lang="ts">
/**
 * A field of nodes that link up when they drift close, like a network of services
 * talking to each other. The pointer acts as one more node and pulls links towards it.
 * Paused off screen and in background tabs, a single still frame with reduced motion.
 */
const canvas = ref<HTMLCanvasElement | null>(null)
const ready = ref(false)

interface P {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  hot: boolean
  phase: number
}

onMounted(() => {
  const el = canvas.value
  const host = el?.parentElement
  const ctx = el?.getContext('2d')
  if (!el || !host || !ctx) return

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
  const LINK = 150
  let w = 0
  let h = 0
  let pts: P[] = []
  let raf = 0
  let visible = true
  const mouse = { x: -9999, y: -9999, active: false }

  function seed() {
    const rect = host!.getBoundingClientRect()
    w = rect.width
    h = rect.height
    el!.width = Math.round(w * dpr)
    el!.height = Math.round(h * dpr)
    el!.style.width = `${w}px`
    el!.style.height = `${h}px`
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    const count = fine
      ? Math.round(Math.min(96, Math.max(28, (w * h) / 15000)))
      : Math.round(Math.min(40, Math.max(18, (w * h) / 26000)))
    pts = Array.from({ length: count }, () => {
      const a = Math.random() * Math.PI * 2
      const s = 0.12 + Math.random() * 0.28
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        r: 1 + Math.random() * 1.4,
        hot: Math.random() < 0.12,
        phase: Math.random() * Math.PI * 2,
      }
    })
  }

  function frame(t: number) {
    ctx!.clearRect(0, 0, w, h)

    for (const p of pts) {
      // the pointer gently gathers nearby nodes
      if (mouse.active) {
        const dx = mouse.x - p.x
        const dy = mouse.y - p.y
        const d2 = dx * dx + dy * dy
        if (d2 < 220 * 220) {
          p.vx += dx * 0.00002
          p.vy += dy * 0.00002
        }
      }
      const sp = Math.hypot(p.vx, p.vy)
      if (sp > 0.6) {
        p.vx *= 0.6 / sp
        p.vy *= 0.6 / sp
      }
      p.x += p.vx
      p.y += p.vy
      if (p.x < -20) p.x = w + 20
      if (p.x > w + 20) p.x = -20
      if (p.y < -20) p.y = h + 20
      if (p.y > h + 20) p.y = -20
    }

    // links
    ctx!.lineWidth = 1
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i]
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j]
        const dx = a.x - b.x
        const dy = a.y - b.y
        const d2 = dx * dx + dy * dy
        if (d2 > LINK * LINK) continue
        const k = 1 - Math.sqrt(d2) / LINK
        ctx!.strokeStyle = `rgba(122, 167, 255, ${k * 0.32})`
        ctx!.beginPath()
        ctx!.moveTo(a.x, a.y)
        ctx!.lineTo(b.x, b.y)
        ctx!.stroke()
      }
      if (mouse.active) {
        const dx = a.x - mouse.x
        const dy = a.y - mouse.y
        const d = Math.hypot(dx, dy)
        if (d < 200) {
          ctx!.strokeStyle = `rgba(94, 230, 255, ${(1 - d / 200) * 0.55})`
          ctx!.beginPath()
          ctx!.moveTo(a.x, a.y)
          ctx!.lineTo(mouse.x, mouse.y)
          ctx!.stroke()
        }
      }
    }

    // nodes, a few of them glowing softly in cyan
    for (const p of pts) {
      if (p.hot) {
        const pulse = 0.55 + 0.45 * Math.sin(t * 0.0018 + p.phase)
        ctx!.fillStyle = `rgba(94, 230, 255, ${0.12 * pulse})`
        ctx!.beginPath()
        ctx!.arc(p.x, p.y, p.r * 5, 0, Math.PI * 2)
        ctx!.fill()
        ctx!.fillStyle = `rgba(94, 230, 255, ${0.6 + 0.4 * pulse})`
      } else {
        ctx!.fillStyle = 'rgba(170, 196, 255, 0.75)'
      }
      ctx!.beginPath()
      ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx!.fill()
    }
  }

  // phones draw at 30 fps, which is plenty for slow drifting nodes
  const minGap = fine ? 0 : 1000 / 30 - 2
  let last = 0
  function loop(t: number) {
    if (t - last >= minGap) {
      last = t
      frame(t)
    }
    raf = requestAnimationFrame(loop)
  }

  function start() {
    if (!raf && visible && !document.hidden && !reduce) raf = requestAnimationFrame(loop)
  }

  function stop() {
    cancelAnimationFrame(raf)
    raf = 0
  }

  // start once the page has settled, so the field never competes with the first paint
  let begun = false
  const begin = () => {
    begun = true
    seed()
    if (reduce) frame(0)
    ready.value = true
    start()
  }
  'requestIdleCallback' in window ? requestIdleCallback(begin, { timeout: 2500 }) : setTimeout(begin, 1200)

  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    if (!begun) return
    visible ? start() : stop()
  })
  io.observe(host)

  const onVis = () => (!begun ? undefined : document.hidden ? stop() : start())
  document.addEventListener('visibilitychange', onVis)

  let resizeTimer: ReturnType<typeof setTimeout> | undefined
  const ro = new ResizeObserver(() => {
    clearTimeout(resizeTimer)
    resizeTimer = setTimeout(() => {
      if (!begun) return
      seed()
      if (reduce) frame(0)
    }, 150)
  })
  ro.observe(host)

  const onMove = (e: PointerEvent) => {
    const r = el.getBoundingClientRect()
    mouse.x = e.clientX - r.left
    mouse.y = e.clientY - r.top
    mouse.active = true
  }
  const onLeave = () => (mouse.active = false)
  if (fine) {
    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', onLeave)
  }

  onUnmounted(() => {
    stop()
    io.disconnect()
    ro.disconnect()
    document.removeEventListener('visibilitychange', onVis)
    host.removeEventListener('pointermove', onMove)
    host.removeEventListener('pointerleave', onLeave)
  })
})
</script>

<style scoped>
.particles {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0;
  transition: opacity 1.6s var(--ease);
  /* quieter behind the headline, full strength around the portrait */
  -webkit-mask-image: linear-gradient(90deg, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.45) 40%, #000 62%);
  mask-image: linear-gradient(90deg, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.45) 40%, #000 62%);
}

/* phones: a mask on an animated canvas repaints every frame, plain transparency is far cheaper */
@media (max-width: 1023px) {
  .particles {
    -webkit-mask-image: none;
    mask-image: none;
  }

  .particles.is-on {
    opacity: 0.55;
  }
}

.particles.is-on {
  opacity: 1;
}
</style>
