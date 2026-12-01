<template>
  <section id="capacites" class="section caps">
    <div class="page">
      <header class="caps__head">
        <p class="eyebrow"><span class="eyebrow__dot" aria-hidden="true" /><span class="eyebrow__fn">01</span> ce que je construis</p>
        <h2 class="section-title" data-split>De l'IA qui <em>agit</em>, pas qui fait la démo.</h2>
        <p class="section-lead" data-reveal>
          Quatre familles de systèmes, toutes déjà en production chez des clients. Chaque carte montre le
          mécanisme en train de tourner.
        </p>
      </header>

      <div ref="grid" class="caps__grid">
        <article
          v-for="(c, i) in capabilities"
          :key="c.num"
          class="cap"
          :class="[`cap--${i}`, { 'is-live': live }]"
          data-reveal
          @pointermove="spot"
        >
          <div class="cap__demo" aria-hidden="true">
            <!-- agent : raisonner, appeler un outil, observer -->
            <div v-if="c.demo === 'agent'" class="d-agent mono">
              <div class="d-agent__q">“Où en est le dossier de M. Rakoto ?”</div>
              <div class="d-agent__step" style="--k: 0"><b>think</b> chercher le dossier client</div>
              <div class="d-agent__step" style="--k: 1"><b>tool</b> crm.search(nom: "Rakoto")</div>
              <div class="d-agent__step" style="--k: 2"><b>obs</b> dossier #219 · en attente de pièce</div>
              <div class="d-agent__a" style="--k: 3">“Il manque le justificatif d'hébergement. Je l'ai relancé par email.”</div>
            </div>

            <!-- voix : onde + transcription -->
            <div v-else-if="c.demo === 'voice'" class="d-voice">
              <div class="d-voice__wave">
                <span v-for="b in 36" :key="b" :style="{ '--b': b, '--h': waveH(b) }" />
              </div>
              <p class="d-voice__text mono">
                <span v-for="(w, wi) in voiceWords" :key="wi" :style="{ '--w': wi }">{{ w }}</span>
              </p>
              <p class="d-voice__tag mono"><span>urgence détectée</span><span>→ proposer un créneau ce soir</span></p>
            </div>

            <!-- n8n : nœuds et paquets -->
            <svg v-else-if="c.demo === 'flow'" class="d-flow" viewBox="0 0 320 150">
              <path class="d-flow__wire" d="M58 75 C 90 75 90 35 122 35" />
              <path class="d-flow__wire" d="M58 75 C 90 75 90 115 122 115" />
              <path class="d-flow__wire" d="M178 35 C 210 35 210 75 242 75" />
              <path class="d-flow__wire" d="M178 115 C 210 115 210 75 242 75" />
              <path class="d-flow__pkt" style="--p: 0" pathLength="100" d="M58 75 C 90 75 90 35 122 35" />
              <path class="d-flow__pkt" style="--p: 1" pathLength="100" d="M58 75 C 90 75 90 115 122 115" />
              <path class="d-flow__pkt" style="--p: 2" pathLength="100" d="M178 35 C 210 35 210 75 242 75" />
              <path class="d-flow__pkt" style="--p: 3" pathLength="100" d="M178 115 C 210 115 210 75 242 75" />
              <g v-for="n in flowNodes" :key="n.l" class="d-flow__node" :transform="`translate(${n.x} ${n.y})`">
                <rect x="-28" y="-16" width="56" height="32" rx="8" />
                <text y="4" text-anchor="middle">{{ n.l }}</text>
              </g>
            </svg>

            <!-- robot : un formulaire qui se remplit tout seul -->
            <div v-else class="d-robot mono">
              <div class="d-robot__bar"><span /><span /><span /> france-visas.gouv.fr</div>
              <div v-for="(f, fi) in robotFields" :key="f" class="d-robot__field" :style="{ '--f': fi }">
                <span class="d-robot__label">{{ f }}</span>
                <span class="d-robot__input"><span /></span>
              </div>
              <div class="d-robot__count"><span class="d-robot__n" /> champs remplis</div>
            </div>
          </div>

          <div class="cap__body">
            <p class="cap__num mono">{{ c.num }}</p>
            <h3 class="cap__title">{{ c.title }}</h3>
            <p class="cap__text">{{ c.body }}</p>
            <ul class="tags">
              <li v-for="t in c.tags" :key="t">{{ t }}</li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { capabilities } from '~/data/portfolio'

const voiceWords = 'bonjour, j’ai une fuite sous l’évier et l’eau coule encore, il faudrait quelqu’un ce soir'.split(' ')
const robotFields = ['Nom', 'Naissance', 'Passeport', 'Motif du séjour']
const flowNodes = [
  { x: 30, y: 75, l: 'webhook' },
  { x: 150, y: 35, l: 'LLM' },
  { x: 150, y: 115, l: 'docs' },
  { x: 270, y: 75, l: 'CRM' },
]
const waveH = (b: number) => (0.25 + Math.abs(Math.sin(b * 0.7) * Math.cos(b * 0.23))).toFixed(2)

// les démos ne tournent que lorsque la grille est visible
const grid = ref<HTMLElement | null>(null)
const live = ref(false)
let io: IntersectionObserver | undefined
onMounted(() => {
  io = new IntersectionObserver(([e]) => (live.value = e.isIntersecting), { rootMargin: '100px' })
  if (grid.value) io.observe(grid.value)
})
onUnmounted(() => io?.disconnect())

// lumière qui suit le pointeur sur la carte
function spot(e: PointerEvent) {
  const el = e.currentTarget as HTMLElement
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - r.left}px`)
  el.style.setProperty('--my', `${e.clientY - r.top}px`)
}
</script>

<style scoped>
.caps__head {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
  align-items: end;
  gap: 32px 64px;
  margin-bottom: clamp(56px, 7vw, 96px);
}

.caps__head .eyebrow {
  grid-column: 1 / -1;
  margin-bottom: 0;
}

.caps__grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 16px;
}

.cap {
  --mx: 50%;
  --my: 0%;
  position: relative;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--line);
  border-radius: var(--r-xl);
  background: var(--paper-2);
  overflow: hidden;
  isolation: isolate;
  transition: border-color 400ms var(--ease);
}

.cap::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: radial-gradient(480px circle at var(--mx) var(--my), rgba(212, 255, 63, 0.09), transparent 60%);
  opacity: 0;
  transition: opacity 400ms var(--ease);
}

.cap:hover {
  border-color: rgba(212, 255, 63, 0.3);
}

.cap:hover::before {
  opacity: 1;
}

.cap--0 {
  grid-column: span 7;
}
.cap--1 {
  grid-column: span 5;
}
.cap--2 {
  grid-column: span 5;
}
.cap--3 {
  grid-column: span 7;
}

.cap__demo {
  position: relative;
  height: 250px;
  margin: 12px 12px 0;
  border-radius: calc(var(--r-xl) - 8px);
  background:
    radial-gradient(circle at 1px 1px, rgba(243, 242, 236, 0.07) 1px, transparent 0) 0 0 / 18px 18px,
    var(--paper);
  border: 1px solid var(--line);
  overflow: hidden;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  place-items: center;
  padding: 20px;
}

.cap__body {
  padding: 28px 28px 32px;
  display: grid;
  gap: 14px;
  align-content: start;
}

.cap__num {
  color: var(--signal);
  font-size: 12px;
}

.cap__title {
  font-size: clamp(26px, 2.6vw, 36px);
  letter-spacing: -0.04em;
}

.cap__text {
  color: var(--ink-2);
  font-size: 16px;
  line-height: 1.6;
  max-width: 52ch;
  margin-bottom: 6px;
}

/* toutes les démos sont en pause hors écran */
.cap__demo * {
  animation-play-state: paused !important;
}
.cap.is-live .cap__demo * {
  animation-play-state: running !important;
}

/* ---------- démo agent ---------- */
.d-agent {
  width: min(100%, 460px);
  display: grid;
  gap: 8px;
  font-size: 12.5px;
}

.d-agent__q {
  justify-self: end;
  padding: 8px 12px;
  border-radius: 12px 12px 2px 12px;
  background: var(--raised);
  color: var(--ink);
}

.d-agent__step,
.d-agent__a {
  opacity: 0;
  animation: agent 7s var(--ease) infinite;
  animation-delay: calc(var(--k) * 0.9s);
}

.d-agent__step {
  color: var(--ink-3);
  padding-left: 14px;
  border-left: 1px solid var(--line-strong);
}

.d-agent__step b {
  font-weight: 500;
  color: var(--mist);
  margin-right: 8px;
}

.d-agent__a {
  padding: 8px 12px;
  border-radius: 12px 12px 12px 2px;
  background: var(--signal-soft);
  color: var(--signal);
  border: 1px solid rgba(212, 255, 63, 0.25);
}

@keyframes agent {
  0% {
    opacity: 0;
    transform: translateY(8px);
  }
  8%,
  85% {
    opacity: 1;
    transform: none;
  }
  95%,
  100% {
    opacity: 0;
  }
}

/* ---------- démo voix ---------- */
.d-voice {
  width: 100%;
  display: grid;
  gap: 18px;
}

.d-voice__wave {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  height: 64px;
}

.d-voice__wave span {
  width: 4px;
  height: 100%;
  border-radius: 4px;
  background: var(--signal);
  transform: scaleY(var(--h));
  animation: wave 1.1s ease-in-out infinite alternate;
  animation-delay: calc(var(--b) * -73ms);
  opacity: 0.85;
}

@keyframes wave {
  to {
    transform: scaleY(0.12);
  }
}

.d-voice__text {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0 0.5em;
  font-size: 13px;
  color: var(--ink-2);
  line-height: 1.6;
  max-width: 420px;
  margin-inline: auto;
}

.d-voice__text span {
  opacity: 0.15;
  animation: word 6s linear infinite;
  animation-delay: calc(var(--w) * 0.22s);
}

@keyframes word {
  0% {
    opacity: 0.15;
    color: var(--ember);
  }
  4% {
    opacity: 1;
    color: var(--ember);
  }
  12%,
  88% {
    opacity: 1;
    color: var(--ink);
  }
  100% {
    opacity: 0.15;
  }
}

.d-voice__tag {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  font-size: 11.5px;
  animation: agent 6s var(--ease) 3.6s infinite;
  opacity: 0;
}

.d-voice__tag span:first-child {
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(255, 106, 61, 0.14);
  color: var(--ember);
}

.d-voice__tag span:last-child {
  color: var(--signal);
  padding: 4px 0;
}

/* ---------- démo n8n ---------- */
.d-flow {
  width: min(100%, 380px);
  overflow: visible;
}

.d-flow__wire {
  fill: none;
  stroke: var(--line-strong);
  stroke-width: 1.2;
}

.d-flow__pkt {
  fill: none;
  stroke: var(--signal);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-dasharray: 8 100;
  stroke-dashoffset: 8;
  animation: pkt 2.4s var(--ease-io) infinite;
  animation-delay: calc(var(--p) * 0.3s + (var(--p) / 2) * 0.6s);
  filter: drop-shadow(0 0 4px var(--signal));
}

@keyframes pkt {
  0% {
    stroke-dashoffset: 8;
    opacity: 1;
  }
  45% {
    stroke-dashoffset: -100;
    opacity: 1;
  }
  46%,
  100% {
    stroke-dashoffset: -100;
    opacity: 0;
  }
}

.d-flow__node rect {
  fill: var(--card);
  stroke: var(--line-strong);
}

.d-flow__node text {
  font-family: var(--font-mono);
  font-size: 11px;
  fill: var(--ink);
}

/* ---------- démo robot ---------- */
.d-robot {
  width: min(100%, 440px);
  display: grid;
  gap: 10px;
  font-size: 11.5px;
}

.d-robot__bar {
  display: flex;
  align-items: center;
  gap: 5px;
  color: var(--ink-3);
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}

.d-robot__bar span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--raised);
}

.d-robot__bar span:nth-child(3) {
  margin-right: 8px;
}

.d-robot__field {
  display: grid;
  grid-template-columns: 120px 1fr;
  align-items: center;
  gap: 12px;
  color: var(--ink-3);
}

.d-robot__input {
  height: 24px;
  border-radius: 6px;
  border: 1px solid var(--line-strong);
  padding: 6px 8px;
  overflow: hidden;
}

.d-robot__input span {
  display: block;
  height: 100%;
  border-radius: 2px;
  background: linear-gradient(90deg, var(--ink-2) 60%, var(--signal));
  transform-origin: left;
  transform: scaleX(0);
  animation: fill 5s var(--ease) infinite;
  animation-delay: calc(var(--f) * 0.7s);
}

.d-robot__field:nth-child(odd) .d-robot__input span {
  width: 70%;
}

@keyframes fill {
  0% {
    transform: scaleX(0);
  }
  12%,
  85% {
    transform: scaleX(1);
  }
  95%,
  100% {
    transform: scaleX(0);
  }
}

.d-robot__count {
  color: var(--signal);
  counter-reset: n var(--n);
}

@property --n {
  syntax: '<integer>';
  inherits: false;
  initial-value: 0;
}

.d-robot__n {
  animation: count 5s var(--ease) infinite;
}

.d-robot__n::before {
  counter-reset: n var(--n);
  content: counter(n);
}

@keyframes count {
  0% {
    --n: 0;
  }
  60%,
  85% {
    --n: 100;
  }
  100% {
    --n: 0;
  }
}

/* mouvement réduit : chaque démo montre son état final, sans boucle */
@media (prefers-reduced-motion: reduce) {
  .cap__demo * {
    animation: none !important;
  }

  .d-agent__step,
  .d-agent__a,
  .d-voice__tag,
  .d-voice__text span {
    opacity: 1;
  }

  .d-robot__input span {
    transform: none;
  }

  .d-robot__n {
    --n: 100;
  }

  .d-flow__pkt {
    opacity: 0;
  }
}

@media (max-width: 900px) {
  .caps__head {
    grid-template-columns: 1fr;
  }

  .cap--0,
  .cap--1,
  .cap--2,
  .cap--3 {
    grid-column: 1 / -1;
  }

  .cap__demo {
    height: auto;
    min-height: 240px;
    padding: 24px 16px;
  }

  .cap__body {
    padding: 22px 20px 26px;
  }
}

@media (max-width: 420px) {
  .d-robot__field {
    grid-template-columns: 88px 1fr;
  }
}
</style>
