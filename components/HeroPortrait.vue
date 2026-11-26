<template>
  <div ref="root" class="hp">
    <svg class="hp__wires" :viewBox="`0 0 ${W} ${H}`" aria-hidden="true">
      <path
        v-for="(s, i) in skills"
        :id="`hp-wire-${i}`"
        :key="`w${i}`"
        :d="wire(s)"
        pathLength="1"
        class="hp__wire"
        :style="{ animationDelay: `${760 + i * 90}ms` }"
      />
      <circle
        v-for="(s, i) in skills"
        :key="`t${i}`"
        :cx="s.tx"
        :cy="s.ty"
        r="4"
        class="hp__port"
        :style="{ animationDelay: `${1200 + i * 90}ms` }"
      />
      <!-- signals travelling from each skill into the portrait -->
      <g class="hp__signals">
        <circle v-for="(s, i) in skills" :key="`s${i}`" r="3" class="hp__signal">
          <animateMotion
            :dur="`${4.2 + (i % 3) * 0.6}s`"
            :begin="`${2 + i * 0.7}s`"
            repeatCount="indefinite"
            keyPoints="0;1;1"
            keyTimes="0;0.4;1"
            calcMode="linear"
          >
            <mpath :href="`#hp-wire-${i}`" />
          </animateMotion>
        </circle>
      </g>
    </svg>

    <figure class="hp__frame" data-depth="-6">
      <img
        class="hp__img"
        :src="photo"
        :srcset="`${photoSmall} 440w, ${photo} 720w`"
        sizes="(max-width: 640px) 70vw, 360px"
        width="720"
        height="900"
        alt="Portrait de Fidiniaina Ratsimanohatra"
        fetchpriority="high"
        decoding="async"
      />
      <figcaption class="hp__caption mono">Antananarivo · UTC+3</figcaption>
    </figure>

    <ul class="hp__chips">
      <li
        v-for="(s, i) in skills"
        :key="s.label"
        class="hp__chip"
        :style="{ '--x': `${(s.x / W) * 100}%`, '--y': `${(s.y / H) * 100}%`, animationDelay: `${980 + i * 90}ms` }"
        :data-depth="s.depth"
      >
        <component :is="s.icon" :size="16" :stroke-width="1.5" aria-hidden="true" />
        {{ s.label }}
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { Layout, Code2, Server, Workflow, MousePointerClick, ScanText } from 'lucide-vue-next'

// geometry of the scene, in viewBox units
const W = 600
const H = 640

// x/y: chip centre, tx/ty: where its wire plugs into the portrait
const skills = [
  { label: 'Vue · Nuxt', icon: Code2, x: 84, y: 120, tx: 168, ty: 214, depth: 14 },
  { label: 'WordPress', icon: Layout, x: 64, y: 336, tx: 152, ty: 340, depth: 10 },
  { label: 'Node.js · API', icon: Server, x: 100, y: 548, tx: 176, ty: 486, depth: 16 },
  { label: 'n8n', icon: Workflow, x: 528, y: 108, tx: 432, ty: 214, depth: 12 },
  { label: 'Puppeteer', icon: MousePointerClick, x: 540, y: 330, tx: 448, ty: 340, depth: 18 },
  { label: 'OpenAI', icon: ScanText, x: 516, y: 560, tx: 424, ty: 486, depth: 10 },
]

function wire(s: (typeof skills)[number]) {
  const dir = s.tx > s.x ? 1 : -1
  return `M${s.x} ${s.y} C${s.x + dir * 60} ${s.y} ${s.tx - dir * 60} ${s.ty} ${s.tx} ${s.ty}`
}

const photo = '/img/portrait-duo.webp'
const photoSmall = '/img/portrait-duo-440.webp'

const root = ref<HTMLElement | null>(null)

onMounted(async () => {
  // gentle depth on pointer move, desktop with a real pointer only
  if (!root.value) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

  let detach = () => {}
  onUnmounted(() => detach())
  const { gsap } = await import('gsap')
  const layers = [...root.value.querySelectorAll<HTMLElement>('[data-depth]')].map((el) => {
    const depth = Number(el.dataset.depth)
    return {
      depth,
      x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3.out' }),
      y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3.out' }),
    }
  })

  const hero = root.value.closest('section') ?? root.value
  const onMove = (e: PointerEvent) => {
    const nx = e.clientX / window.innerWidth - 0.5
    const ny = e.clientY / window.innerHeight - 0.5
    for (const l of layers) {
      l.x(nx * l.depth)
      l.y(ny * l.depth)
    }
  }
  const onLeave = () => layers.forEach((l) => (l.x(0), l.y(0)))
  hero.addEventListener('pointermove', onMove)
  hero.addEventListener('pointerleave', onLeave)
  detach = () => {
    hero.removeEventListener('pointermove', onMove)
    hero.removeEventListener('pointerleave', onLeave)
  }
})
</script>

<style scoped>
.hp {
  position: relative;
  width: 100%;
  max-width: 600px;
  aspect-ratio: 600 / 640;
  margin-inline: auto;
}

.hp__wires {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.hp__wire {
  fill: none;
  stroke: var(--line-strong);
  stroke-width: 1;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  vector-effect: non-scaling-stroke;
  animation: wire-draw 900ms var(--ease-io) forwards;
}

@keyframes wire-draw {
  to {
    stroke-dashoffset: 0;
  }
}

.hp__port {
  fill: var(--laterite);
  stroke: var(--paper);
  stroke-width: 2;
  opacity: 0;
  animation: pop 500ms var(--ease) forwards;
  transform-box: fill-box;
  transform-origin: center;
}

.hp__signal {
  fill: var(--ochre);
  opacity: 0;
  animation: show 1ms 2s forwards;
}

@keyframes show {
  to {
    opacity: 1;
  }
}

/* le portrait : une arche, comme une porte ouverte */
.hp__frame {
  position: absolute;
  left: 25%;
  top: 14%;
  width: 50%;
  height: 72%;
  margin: 0;
  border-radius: 999px 999px 24px 24px;
  overflow: hidden;
  background: var(--laterite-deep);
  clip-path: inset(100% 0 0 0 round 999px 999px 24px 24px);
  animation: frame-reveal 1.2s var(--ease) 150ms forwards;
  box-shadow: 0 40px 80px -30px rgba(0, 0, 0, 0.6);
}

@keyframes frame-reveal {
  to {
    clip-path: inset(0 0 0 0 round 999px 999px 24px 24px);
  }
}

.hp__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 38% 30%;
  transform: scale(1.18);
  animation: img-settle 1.8s var(--ease) 150ms forwards;
}

@keyframes img-settle {
  to {
    transform: scale(1);
  }
}

.hp__frame::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(21, 16, 13, 0.7), transparent 38%);
}

.hp__caption {
  position: absolute;
  left: 50%;
  bottom: 20px;
  z-index: 1;
  transform: translateX(-50%);
  white-space: nowrap;
  font-size: 12px;
  color: var(--night-ink);
}

.hp__chips {
  list-style: none;
  margin: 0;
  padding: 0;
}

.hp__chip {
  position: absolute;
  left: var(--x);
  top: var(--y);
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px 0 12px;
  border-radius: 999px;
  border: 1px solid var(--line-strong);
  background: var(--paper-2);
  color: var(--ink);
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  translate: -50% -50%;
  opacity: 0;
  scale: 0.85;
  animation: chip-in 700ms var(--ease) forwards;
  transition: border-color var(--t-fast) var(--ease), background-color var(--t-fast) var(--ease);
}

.hp__chip svg {
  color: var(--laterite-hi);
}

.hp__chip:hover {
  border-color: var(--laterite-hi);
  background: var(--raised);
}

@keyframes chip-in {
  to {
    opacity: 1;
    scale: 1;
  }
}

@keyframes pop {
  from {
    opacity: 0;
    transform: scale(0);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* small screens: the portrait leads, the skills line up underneath */
@media (max-width: 640px) {
  .hp {
    aspect-ratio: auto;
    max-width: none;
    display: grid;
    gap: 24px;
    justify-items: center;
  }

  .hp__wires {
    display: none;
  }

  .hp__frame {
    position: relative;
    left: auto;
    top: auto;
    width: min(72vw, 300px);
    height: auto;
    aspect-ratio: 4 / 5;
  }

  .hp__chips {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px;
  }

  .hp__chip {
    position: static;
    translate: none;
    height: 36px;
    font-size: 13px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hp__wire {
    stroke-dashoffset: 0;
    animation: none;
  }

  .hp__port,
  .hp__chip {
    opacity: 1;
    scale: 1;
    animation: none;
  }

  .hp__frame {
    clip-path: none;
    animation: none;
  }

  .hp__img {
    transform: none;
    animation: none;
  }

  .hp__signals {
    display: none;
  }
}
</style>
