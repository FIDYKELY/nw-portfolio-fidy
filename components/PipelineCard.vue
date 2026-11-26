<template>
  <figure ref="root" class="run" :class="{ 'is-armed': armed, 'is-static': isStatic }" aria-labelledby="run-caption">
    <div class="run__bar">
      <span class="run__path mono">visalog<span class="run__path-sub"> <span class="run__sep">/</span> nouvelle-demande</span></span>
      <span class="run__state mono" aria-live="polite">
        <span class="run__state-dot" :class="{ 'is-done': done || !armed }" aria-hidden="true" />
        {{ !armed || done ? `Terminé · ${steps.length}/${steps.length}` : `En cours · ${current + 1}/${steps.length}` }}
      </span>
    </div>

    <ol class="run__steps">
      <li
        v-for="(step, i) in steps"
        :key="step.title"
        class="run__step"
        :class="{ 'is-done': !armed || i < current || done, 'is-active': armed && i === current && !done }"
      >
        <span class="run__rail" aria-hidden="true">
          <span class="run__node">
            <component :is="step.icon" :size="16" :stroke-width="1.5" />
          </span>
        </span>
        <span class="run__text">
          <span class="run__title">{{ step.title }}</span>
          <span class="run__detail mono">{{ step.detail }}</span>
        </span>
        <span class="run__check" aria-hidden="true">
          <Check :size="14" :stroke-width="2" />
        </span>
      </li>
    </ol>

    <figcaption id="run-caption" class="run__caption">
      <span>Le workflow réel de Visalog : WordPress, n8n, OpenAI et Puppeteer</span>
      <a href="#projets" class="run__link">Voir le projet</a>
    </figcaption>
  </figure>
</template>

<script setup lang="ts">
import { Check, FileText, Webhook, ScanText, MousePointerClick, CalendarSearch, Mail } from 'lucide-vue-next'

const steps = [
  { title: 'Formulaire WordPress', detail: 'demande soumise en 3 étapes', icon: FileText },
  { title: 'Webhook vers n8n', detail: 'workflow déclenché', icon: Webhook },
  { title: 'Analyse OpenAI', detail: 'profil lu, lettre de motivation rédigée', icon: ScanText },
  { title: 'Robot France-Visas', detail: '100+ champs remplis en 6 étapes', icon: MousePointerClick },
  { title: 'Robot Capago', detail: 'créneaux disponibles détectés', icon: CalendarSearch },
  { title: 'Email au demandeur', detail: 'dossier complet envoyé', icon: Mail },
]

const root = ref<HTMLElement | null>(null)
const armed = ref(false)
const current = ref(-1)
const done = ref(false)
const isStatic = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

function play() {
  armed.value = true
  done.value = false
  current.value = 0
  const tick = () => {
    if (current.value < steps.length - 1) {
      current.value++
      timer = setTimeout(tick, 520)
    } else {
      timer = setTimeout(() => (done.value = true), 520)
    }
  }
  timer = setTimeout(tick, 520)
}

onMounted(() => {
  // plays once, the first time the card is seen. Without JS or with reduced motion it simply shows the finished run.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !root.value) {
    isStatic.value = true
    return
  }
  const io = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        play()
        io.disconnect()
      }
    },
    { threshold: 0.5 },
  )
  io.observe(root.value)
  onUnmounted(() => {
    io.disconnect()
    if (timer) clearTimeout(timer)
  })
})
</script>

<style scoped>
.run {
  margin: 0;
  background: var(--night);
  color: var(--night-ink);
  border-radius: var(--r-xl);
  padding: 8px;
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.06) inset,
    0 24px 48px -24px rgba(31, 27, 22, 0.45);
}

.run__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px 16px;
  font-size: 12px;
  line-height: 16px;
}

.run__path {
  color: var(--night-ink-2);
}

.run__sep {
  color: var(--night-ink-3);
}

.run__state {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--night-ink-2);
  font-variant-numeric: tabular-nums;
}

.run__state-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent-night);
  transition: background-color var(--t-fast) var(--ease);
}

.run__state-dot.is-done {
  background: var(--ok-night);
}

.run__steps {
  list-style: none;
  margin: 0;
  padding: 16px 20px;
  background: var(--night-2);
  border: 1px solid var(--night-line);
  border-radius: 12px;
}

.run__step {
  display: grid;
  grid-template-columns: 32px 1fr 20px;
  gap: 16px;
  align-items: center;
  min-height: 56px;
  position: relative;
}

/* the wire between nodes */
.run__step + .run__step::before {
  content: '';
  position: absolute;
  left: 15.5px;
  top: -12px;
  height: 24px;
  width: 1px;
  background: var(--night-line);
}

.run__step.is-done + .run__step::before,
.run__step.is-done + .run__step.is-active::before {
  background: rgba(224, 122, 80, 0.55);
}

.run__rail {
  display: flex;
  justify-content: center;
  position: relative;
  z-index: 1;
}

.run__node {
  width: 32px;
  height: 32px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: var(--night);
  border: 1px solid var(--night-line);
  color: var(--night-ink-3);
  transition:
    color var(--t-fast) var(--ease),
    border-color var(--t-fast) var(--ease),
    background-color var(--t-fast) var(--ease);
}

.run__step.is-done .run__node {
  color: var(--night-ink);
  border-color: rgba(239, 233, 222, 0.18);
}

.run__step.is-active .run__node {
  color: #fff;
  background: var(--accent);
  border-color: var(--accent);
}

.run__text {
  display: grid;
  gap: 2px;
  min-width: 0;
}

.run__title {
  font-size: 15px;
  line-height: 20px;
  font-weight: 500;
  color: var(--night-ink-3);
  transition: color var(--t-fast) var(--ease);
}

.run__step.is-done .run__title,
.run__step.is-active .run__title {
  color: var(--night-ink);
}

.run__detail {
  font-size: 12px;
  line-height: 16px;
  color: var(--night-ink-3);
}

.run__step.is-done .run__detail {
  color: var(--night-ink-2);
}

.run__check {
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  color: var(--ok-night);
  opacity: 0;
  transform: scale(0.8);
  transition:
    opacity var(--t-fast) var(--ease),
    transform var(--t-fast) var(--ease);
}

.run__step.is-done .run__check {
  opacity: 1;
  transform: none;
}

/* with JS, the run waits in a pending state until it plays, so there is no flash from done to pending */
.js .run:not(.is-armed):not(.is-static) .run__step .run__node {
  color: var(--night-ink-3);
  border-color: var(--night-line);
}

.js .run:not(.is-armed):not(.is-static) .run__step .run__title {
  color: var(--night-ink-3);
}

.js .run:not(.is-armed):not(.is-static) .run__step .run__detail {
  color: var(--night-ink-3);
}

.js .run:not(.is-armed):not(.is-static) .run__step .run__check {
  opacity: 0;
}

.js .run:not(.is-armed):not(.is-static) .run__step + .run__step::before {
  background: var(--night-line);
}

.run__caption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 16px 12px;
  font-size: 13px;
  line-height: 20px;
  color: var(--night-ink-2);
}

.run__link {
  flex: none;
  color: var(--night-ink);
  text-decoration: underline;
  text-decoration-color: rgba(239, 233, 222, 0.3);
  text-underline-offset: 4px;
  transition: text-decoration-color var(--t-fast) var(--ease);
}

.run__link:hover {
  text-decoration-color: currentColor;
}

.run__link:focus-visible {
  outline-color: var(--accent-night);
}

.run__state {
  white-space: nowrap;
}

@media (max-width: 520px) {
  .run__path-sub {
    display: none;
  }

  .run__steps {
    padding: 12px 14px;
  }

  .run__step {
    gap: 12px;
  }

  .run__caption {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
}
</style>
