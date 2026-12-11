<template>
  <div class="run" :class="{ 'is-ended': ended }" role="img" :aria-label="`Démonstration : un agent traite le scénario ${run.name}`">
    <header class="run__head mono">
      <span class="run__live"><span class="run__pulse" aria-hidden="true" />live</span>
      <span class="run__name">run/{{ run.name }}</span>
      <span class="run__idx">{{ String(index + 1).padStart(2, '0') }}/{{ String(runs.length).padStart(2, '0') }}</span>
    </header>

    <svg class="run__graph" viewBox="0 0 520 130" aria-hidden="true">
      <path
        v-for="(d, i) in edges"
        :key="`e${i}`"
        :d="d"
        class="run__edge"
        :class="{ 'is-done': active > i + 1 || ended }"
      />
      <path
        v-for="(d, i) in edges"
        :key="`f${i}-${index}-${active}`"
        :d="d"
        pathLength="100"
        class="run__flow"
        :class="{ 'is-on': active === i + 1 && !ended }"
      />
      <g
        v-for="(pt, i) in points"
        :key="`n${i}`"
        class="run__node"
        :class="{ 'is-active': active === i && !ended, 'is-done': active > i || ended }"
        :transform="`translate(${pt[0]} ${pt[1]})`"
      >
        <circle r="16" class="run__ring" />
        <circle r="6" class="run__core" />
        <text y="34" text-anchor="middle" class="run__label">{{ run.nodes[i] }}</text>
      </g>
    </svg>

    <ol class="run__log mono">
      <li v-for="(l, i) in lines" :key="`${index}-${i}`" class="run__line" :class="{ 'is-done': l.done }">
        <span class="run__time">{{ l.t }}</span>
        <span class="run__state" aria-hidden="true" />
        <span class="run__fn">{{ l.fn }}</span>
        <span class="run__detail">{{ l.detail.slice(0, l.typed) }}<span v-if="!l.done" class="run__caret" /></span>
      </li>
      <li v-if="ended" class="run__result">
        <span class="run__check" aria-hidden="true">✓</span> terminé · {{ run.result }}
      </li>
    </ol>
  </div>
</template>

<script setup lang="ts">
import { runs } from '~/data/portfolio'

/** Le panneau du hero : un agent joue un scénario réel, nœud par nœud, avec sa trace. */
const index = ref(0)
const run = computed(() => runs[index.value])
const active = ref(-1)
const ended = ref(false)
const lines = ref<{ t: string; fn: string; detail: string; typed: number; done: boolean }[]>([])

const points: [number, number][] = [
  [40, 56], [150, 34], [260, 56], [370, 78], [480, 56],
]
const edges = points.slice(0, -1).map(([x1, y1], i) => {
  const [x2, y2] = points[i + 1]
  const mx = (x1 + x2) / 2
  return `M${x1 + 16} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2 - 16} ${y2}`
})

let timers: number[] = []
const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms))
let typer = 0

function play() {
  const r = run.value
  active.value = -1
  ended.value = false
  lines.value = []
  let at = 400
  let elapsed = 0
  r.steps.forEach((s) => {
    later(() => {
      active.value = s.node
      elapsed += s.ms
      lines.value.push({ t: `${(elapsed / 1000).toFixed(2)}s`, fn: s.fn, detail: s.detail, typed: 0, done: false })
    }, at)
    at += s.ms + 380
  })
  later(() => {
    ended.value = true
    lines.value.forEach((l) => ((l.done = true), (l.typed = l.detail.length)))
  }, at)
  later(() => {
    index.value = (index.value + 1) % runs.length
    play()
  }, at + 3200)
}

// écrit les détails caractère par caractère, comme un modèle qui génère
function type() {
  typer = requestAnimationFrame(type)
  const cur = lines.value.at(-1)
  lines.value.forEach((l) => {
    if (l !== cur && !l.done) ((l.typed = l.detail.length), (l.done = true))
  })
  if (cur && cur.typed < cur.detail.length) cur.typed = Math.min(cur.detail.length, cur.typed + 1.4)
  else if (cur && !ended.value) cur.done = cur.typed >= cur.detail.length
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // état final, sans mouvement
    active.value = 5
    ended.value = true
    let elapsed = 0
    lines.value = run.value.steps.map((s) => ((elapsed += s.ms), { t: `${(elapsed / 1000).toFixed(2)}s`, fn: s.fn, detail: s.detail, typed: s.detail.length, done: true }))
    return
  }
  later(play, 900)
  typer = requestAnimationFrame(type)
})

onUnmounted(() => {
  timers.forEach(clearTimeout)
  timers = []
  cancelAnimationFrame(typer)
})
</script>

<style scoped>
.run {
  position: relative;
  border: 1px solid var(--line-strong);
  border-radius: var(--r-xl);
  background: color-mix(in srgb, var(--paper) 62%, transparent);
  backdrop-filter: blur(18px) saturate(140%);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
  padding: 18px 20px 20px;
  box-shadow: 0 40px 120px -40px rgba(0, 0, 0, 0.9), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  overflow: hidden;
}

/* lueur du bord qui suit l'état du run */
.run::before {
  content: '';
  position: absolute;
  inset: -1px;
  border-radius: inherit;
  padding: 1px;
  background: conic-gradient(from var(--spin, 0deg), transparent 0 70%, var(--signal) 85%, transparent 100%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  animation: spin 4s linear infinite;
  opacity: 0.7;
  pointer-events: none;
}

.run.is-ended::before {
  opacity: 0.25;
}

@property --spin {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}

@keyframes spin {
  to {
    --spin: 360deg;
  }
}

.run__head {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 12px;
  color: var(--ink-3);
  padding-bottom: 12px;
  border-bottom: 1px solid var(--line);
}

.run__live {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--signal);
}

.run__pulse {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--signal);
  animation: pulse 1.6s var(--ease) infinite;
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(212, 255, 63, 0.6);
  }
  100% {
    box-shadow: 0 0 0 9px rgba(212, 255, 63, 0);
  }
}

.run__name {
  color: var(--ink);
}

.run__idx {
  margin-left: auto;
}

.run__graph {
  width: 100%;
  height: auto;
  margin: 10px 0 6px;
  overflow: visible;
}

.run__edge {
  fill: none;
  stroke: var(--line-strong);
  stroke-width: 1.2;
  stroke-dasharray: 3 5;
  transition: stroke 500ms var(--ease);
}

.run__edge.is-done {
  stroke: rgba(212, 255, 63, 0.45);
  stroke-dasharray: none;
}

.run__flow {
  fill: none;
  stroke: var(--signal);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-dasharray: 14 100;
  stroke-dashoffset: 14;
  opacity: 0;
  filter: drop-shadow(0 0 6px var(--signal));
}

.run__flow.is-on {
  opacity: 1;
  animation: flow 520ms var(--ease-io) forwards;
}

@keyframes flow {
  to {
    stroke-dashoffset: -100;
  }
}

.run__ring {
  fill: var(--paper-2);
  stroke: var(--line-strong);
  stroke-width: 1;
  transition: stroke 300ms var(--ease), fill 300ms var(--ease);
}

.run__core {
  fill: var(--ink-3);
  transition: fill 300ms var(--ease), transform 500ms var(--ease);
  transform-box: fill-box;
  transform-origin: center;
}

.run__node.is-done .run__core {
  fill: var(--ink);
}

.run__node.is-done .run__ring {
  stroke: rgba(212, 255, 63, 0.4);
}

.run__node.is-active .run__core {
  fill: var(--signal);
  transform: scale(1.35);
}

.run__node.is-active .run__ring {
  stroke: var(--signal);
  fill: rgba(212, 255, 63, 0.1);
  animation: ring 1s var(--ease) infinite;
  transform-box: fill-box;
  transform-origin: center;
}

@keyframes ring {
  50% {
    transform: scale(1.12);
  }
}

.run__label {
  font-family: var(--font-mono);
  font-size: 11px;
  fill: var(--ink-3);
  transition: fill 300ms;
}

.run__node.is-active .run__label,
.run__node.is-done .run__label {
  fill: var(--ink);
}

.run__log {
  margin: 0;
  padding: 12px 0 0;
  list-style: none;
  min-height: 186px;
  border-top: 1px solid var(--line);
  font-size: 12.5px;
  line-height: 1.5;
}

.run__line {
  display: grid;
  grid-template-columns: 46px 12px 136px minmax(0, 1fr);
  align-items: baseline;
  gap: 8px;
  padding: 3px 0;
  animation: in 400ms var(--ease) both;
}

@keyframes in {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
}

.run__time {
  color: var(--ink-3);
}

.run__state {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  border: 1.5px solid var(--signal);
  border-right-color: transparent;
  animation: turn 700ms linear infinite;
  align-self: center;
}

.run__line.is-done .run__state {
  border-color: var(--signal);
  background: var(--signal);
  animation: none;
  transform: scale(0.7);
}

@keyframes turn {
  to {
    transform: rotate(360deg);
  }
}

.run__fn {
  color: var(--mist);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.run__detail {
  color: var(--ink-2);
}

.run__line:not(.is-done) .run__detail {
  color: var(--pulse);
}

.run__caret {
  display: inline-block;
  width: 7px;
  height: 1.05em;
  margin-left: 2px;
  vertical-align: -0.15em;
  background: var(--pulse);
  animation: blink 0.9s steps(1) infinite;
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}

.run__result {
  margin-top: 10px;
  padding: 8px 12px;
  border-radius: 999px;
  background: var(--signal-soft);
  color: var(--signal);
  display: inline-flex;
  gap: 8px;
  animation: in 500ms var(--ease) both;
}

@media (max-width: 560px) {
  .run {
    padding: 14px 14px 16px;
  }

  .run__line {
    grid-template-columns: 12px minmax(0, 1fr);
    gap: 4px 8px;
  }

  .run__time {
    display: none;
  }

  .run__detail {
    grid-column: 2;
  }

  .run__log {
    min-height: 260px;
    font-size: 12px;
  }

  .run__label {
    font-size: 17px;
  }
}
</style>
