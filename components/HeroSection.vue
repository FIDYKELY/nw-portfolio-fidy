<template>
  <section id="top" class="hero">
    <HeroShader />
    <div class="hero__fade" aria-hidden="true" />

    <div class="page hero__grid">
      <div class="hero__text">
        <p class="eyebrow hero__eyebrow">
          <span class="eyebrow__dot" aria-hidden="true" />
          <span>{{ profile.role }}</span>
        </p>

        <h1 class="hero__title">
          <span class="sr-only">{{ profile.name }}, {{ profile.role }}. </span>
          <span aria-hidden="true">
            <span v-for="(line, li) in title" :key="li" class="hero__line">
              <span
                v-for="(w, wi) in line"
                :key="wi"
                class="tok"
                :class="{ 'tok--hi': w.hi }"
                :style="{ '--d': `${w.d}ms` }"
              >{{ w.text }}</span><span v-if="li === title.length - 1" class="hero__cursor" />
            </span>
          </span>
        </h1>

        <p class="hero__lead">
          Agents, pipelines LLM, transcription en direct et workflows n8n. Je les branche sur vos outils
          et je les fais tourner <strong>en production</strong>, pas seulement en démo.
        </p>

        <div class="hero__ctas">
          <a href="#projets" class="btn btn--primary" data-magnetic>
            Voir les systèmes en prod <ArrowRight :size="18" :stroke-width="1.75" aria-hidden="true" />
          </a>
          <a href="#contact" class="btn" data-magnetic>Démarrer un projet</a>
        </div>
      </div>

      <div class="hero__run">
        <AgentRun />
      </div>
    </div>

    <div class="page hero__foot mono" aria-hidden="true">
      <span>{{ profile.city }}</span>
      <span class="hero__scroll"><span class="hero__scroll-bar" /> défiler</span>
      <span>{{ clock }} {{ profile.timezone }}</span>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { profile } from '~/data/portfolio'

/**
 * Le titre s'écrit jeton par jeton, comme une réponse de modèle en streaming :
 * chaque mot naît flou et couleur braise, puis se pose en blanc. Pur CSS, visible sans JS.
 */
const raw: [string, boolean?][][] = [
  [['Je'], ['construis']],
  [['des'], ['IA'], ['qui']],
  [['travaillent.', true]],
]
let d = 250
const title = raw.map((line) =>
  line.map(([text, hi]) => {
    const w = { text, hi: !!hi, d }
    d += 110 + text.length * 22
    return w
  }),
)

const clock = ref('')
let tick = 0
onMounted(() => {
  const fmt = new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Indian/Antananarivo' })
  const set = () => (clock.value = fmt.format(new Date()))
  set()
  tick = window.setInterval(set, 15000)
})
onUnmounted(() => clearInterval(tick))
</script>

<style scoped>
.hero {
  position: relative;
  min-height: 100svh;
  display: grid;
  grid-template-rows: 1fr auto;
  padding-top: calc(var(--nav-h) + 40px);
  overflow: hidden;
  isolation: isolate;
}

.hero > :deep(.shader) {
  z-index: -2;
}

.hero__fade {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: linear-gradient(90deg, rgba(8, 9, 11, 0.75) 0%, rgba(8, 9, 11, 0.2) 55%, transparent 100%);
}

.hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  align-items: center;
  gap: clamp(32px, 5vw, 80px);
}

.hero__eyebrow {
  animation: rise 900ms var(--ease) 100ms both;
}

.hero__title {
  position: relative;
  font-size: clamp(56px, 9.2vw, 156px);
  line-height: 0.88;
  letter-spacing: -0.055em;
  font-weight: 650;
  margin-bottom: 32px;
}

.hero__line {
  display: block;
}

.tok {
  display: inline-block;
  margin-right: 0.22em;
  animation: tok 900ms var(--ease) var(--d) both;
}

.tok--hi {
  color: var(--signal);
  animation-name: tok-hi;
}

@keyframes tok {
  0% {
    opacity: 0;
    filter: blur(14px);
    transform: translateY(0.18em);
    color: var(--ember);
  }
  45% {
    opacity: 1;
    filter: blur(0);
    color: var(--ember);
  }
  100% {
    transform: none;
    color: var(--ink);
  }
}

@keyframes tok-hi {
  0% {
    opacity: 0;
    filter: blur(14px);
    transform: translateY(0.18em);
    color: var(--ember);
  }
  45% {
    opacity: 1;
    filter: blur(0);
    color: var(--ember);
  }
  100% {
    transform: none;
    color: var(--signal);
    text-shadow: 0 0 60px rgba(212, 255, 63, 0.35);
  }
}

.hero__cursor {
  display: inline-block;
  width: 0.09em;
  height: 0.78em;
  margin-left: -0.12em;
  vertical-align: -0.04em;
  background: var(--signal);
  animation: blink 1s steps(1) infinite, rise 400ms var(--ease) 1.9s both;
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
}

.hero__lead {
  font-size: clamp(17px, 1.45vw, 21px);
  line-height: 1.55;
  color: var(--ink-2);
  max-width: 46ch;
  margin-bottom: 40px;
  animation: rise 1000ms var(--ease) 1.7s both;
}

.hero__lead strong {
  color: var(--ink);
  font-weight: 500;
}

.hero__ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  animation: rise 1000ms var(--ease) 1.9s both;
}

.hero__run {
  animation: run-in 1400ms var(--ease) 700ms both;
}

@keyframes run-in {
  from {
    opacity: 0;
    transform: translateY(40px) scale(0.96);
    filter: blur(8px);
  }
}

.hero__foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-block: 32px 28px;
  font-size: 12px;
  color: var(--ink-3);
  animation: rise 1000ms var(--ease) 2.2s both;
}

.hero__scroll {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.hero__scroll-bar {
  position: relative;
  width: 48px;
  height: 1px;
  background: var(--line-strong);
  overflow: hidden;
}

.hero__scroll-bar::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--signal);
  transform: translateX(-100%);
  animation: scan 2.2s var(--ease-io) infinite;
}

@keyframes scan {
  60%,
  100% {
    transform: translateX(100%);
  }
}

@media (max-width: 1024px) {
  .hero__grid {
    grid-template-columns: 1fr;
    align-content: center;
    padding-bottom: 24px;
  }

  .hero__fade {
    background: linear-gradient(180deg, rgba(8, 9, 11, 0.55) 0%, rgba(8, 9, 11, 0.2) 60%, rgba(8, 9, 11, 0.7) 100%);
  }

  .hero__run {
    max-width: 620px;
  }
}

@media (max-width: 560px) {
  .hero {
    padding-top: calc(var(--nav-h) + 28px);
  }

  .hero__title {
    font-size: clamp(50px, 15.5vw, 72px);
  }

  .hero__ctas .btn {
    flex: 1 1 100%;
    justify-content: center;
  }

  .hero__foot span:first-child {
    display: none;
  }
}
</style>
