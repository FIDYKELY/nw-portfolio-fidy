<template>
  <section id="top" class="hero theme-night">
    <svg class="hero__topo" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" data-parallax="0.18">
      <path
        v-for="(p, i) in topoPaths"
        :key="i"
        :d="p.d"
        pathLength="1"
        class="hero__topo-line"
        :class="{ 'is-major': p.major }"
        :style="{ animationDelay: `${200 + i * 70}ms` }"
      />
    </svg>

    <div class="page hero__grid">
      <div class="hero__copy">
        <p class="hero__kicker intro intro--solid" style="--d: 0ms">
          <span class="hero__dot" aria-hidden="true" />
          Disponible pour des missions freelance et un poste en CDI
        </p>

        <h1 class="hero__title">
          <span class="split-line"><span class="hero__line" style="--d: 80ms">Je conçois le site,</span></span>
          <span class="split-line"><span class="hero__line" style="--d: 170ms">je code l'application,</span></span>
          <span class="split-line"><span class="hero__line" style="--d: 260ms">j'<span class="hero__accent">automatise</span> le reste</span></span>
        </h1>

        <p class="hero__lead intro intro--solid" style="--d: 300ms">
          Je suis <strong>Fidiniaina Ratsimanohatra</strong>, développeur web à Antananarivo. Un seul
          interlocuteur, de l'interface Vue ou WordPress jusqu'aux workflows n8n et aux robots
          Puppeteer qui font le travail répétitif à votre place.
        </p>

        <div class="hero__actions intro" style="--d: 520ms">
          <a href="#projets" class="btn btn--primary" data-magnetic>
            Voir les projets
            <ArrowDown :size="16" :stroke-width="1.5" aria-hidden="true" />
          </a>
          <a href="#contact" class="btn btn--secondary" data-magnetic>Me contacter</a>
        </div>
      </div>

      <HeroPortrait class="hero__visual" />
    </div>

    <div class="page">
      <dl class="facts">
        <div v-for="(f, i) in facts" :key="f.label" class="facts__item intro" :style="{ '--d': `${700 + i * 80}ms` }">
          <dt class="facts__value">
            <span v-if="f.count" :data-count="f.count">{{ f.count }}</span><span v-else>{{ f.value }}</span><span v-if="f.suffix" class="facts__suffix">{{ f.suffix }}</span>
          </dt>
          <dd class="facts__label">{{ f.label }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ArrowDown } from 'lucide-vue-next'
import { facts } from '~/data/portfolio'
import { topoPaths } from '~/data/topo'

// counters tick up once, the first time the facts are on screen
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const els = document.querySelectorAll<HTMLElement>('[data-count]')
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        io.unobserve(entry.target)
        const el = entry.target as HTMLElement
        const end = Number(el.dataset.count)
        const start = performance.now() + 500
        const tick = (now: number) => {
          const t = Math.min(1, Math.max(0, (now - start) / 1600))
          el.textContent = String(Math.round(end * (1 - Math.pow(2, -10 * t))))
          if (t < 1) requestAnimationFrame(tick)
          else el.textContent = String(end)
        }
        requestAnimationFrame(tick)
      }
    },
    { threshold: 0.6 },
  )
  els.forEach((el) => {
    el.textContent = '0'
    io.observe(el)
  })
  onUnmounted(() => io.disconnect())
})
</script>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  padding-top: calc(var(--nav-h) + 72px);
  padding-bottom: 72px;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

/* courbes de niveau : la latérite des Hautes Terres, tracée au chargement */
.hero__topo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.hero__topo-line {
  fill: none;
  stroke: var(--laterite);
  stroke-width: 1;
  stroke-opacity: 0.2;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  vector-effect: non-scaling-stroke;
  animation: topo-draw 2.4s var(--ease-io) forwards;
}

.hero__topo-line.is-major {
  stroke-opacity: 0.38;
  stroke-width: 1.25;
}

@keyframes topo-draw {
  to {
    stroke-dashoffset: 0;
  }
}

.hero__grid {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.18fr) minmax(0, 0.82fr);
  gap: 48px;
  align-items: center;
}

.hero__kicker {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 32px;
  padding: 8px 14px 8px 12px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  font-size: 14px;
  color: var(--ink-2);
  background: rgba(21, 16, 13, 0.5);
}

.hero__dot {
  position: relative;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ok-night);
}

/* a live availability signal: the one loop that means something */
.hero__dot::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 1px solid var(--ok-night);
  animation: dot-ping 2.8s var(--ease) infinite;
}

@keyframes dot-ping {
  0% {
    transform: scale(1);
    opacity: 0.8;
  }
  70%,
  100% {
    transform: scale(2.6);
    opacity: 0;
  }
}

.hero__title {
  font-size: clamp(44px, 4.3vw, 66px);
  line-height: 0.98;
  letter-spacing: -0.045em;
  font-weight: 500;
  margin-bottom: 32px;
}

.hero__line {
  display: block;
  transform: translateY(110%);
  animation: line-rise 1s var(--ease) forwards;
  animation-delay: var(--d);
}

@keyframes line-rise {
  to {
    transform: none;
  }
}

.hero__accent {
  color: var(--laterite-hi);
}

.hero__lead {
  max-width: 34rem;
  font-size: 18px;
  line-height: 30px;
  color: var(--ink-2);
  text-wrap: pretty;
  margin-bottom: 40px;
}

.hero__lead strong {
  font-weight: 500;
  color: var(--ink);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.intro {
  opacity: 0;
  transform: translateY(14px);
  animation: fade-rise 900ms var(--ease) forwards;
  animation-delay: var(--d, 0ms);
}

@keyframes fade-rise {
  to {
    opacity: 1;
    transform: none;
  }
}

/* above-the-fold text paints at once (it is the LCP), and only slides */
.intro--solid {
  opacity: 1;
  animation-name: rise;
}

@keyframes rise {
  to {
    transform: none;
  }
}

.facts {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin: 88px 0 0;
  border-top: 1px solid var(--line);
}

.facts__item {
  padding: 28px 24px 0 0;
}

.facts__item + .facts__item {
  padding-left: 24px;
  border-left: 1px solid var(--line);
}

.facts__value {
  font-size: 44px;
  line-height: 1;
  font-weight: 500;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
  margin-bottom: 12px;
  color: var(--ink);
}

.facts__suffix {
  color: var(--laterite-hi);
}

.facts__label {
  margin: 0;
  font-size: 14px;
  line-height: 21px;
  color: var(--ink-3);
  max-width: 16rem;
}

@media (max-width: 1023px) {
  .hero {
    padding-top: calc(var(--nav-h) + 48px);
    min-height: 0;
  }

  .hero__grid {
    grid-template-columns: 1fr;
    gap: 56px;
  }

  .facts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    margin-top: 64px;
  }

  .facts__item:nth-child(3) {
    padding-left: 0;
    border-left: 0;
  }

  .facts__item:nth-child(n + 3) {
    padding-top: 24px;
    margin-top: 24px;
    border-top: 1px solid var(--line);
  }
}

@media (max-width: 520px) {
  .hero__title {
    font-size: 40px;
    line-height: 1.02;
    letter-spacing: -0.04em;
  }

  .hero__kicker {
    font-size: 13px;
  }

  .hero__lead {
    font-size: 17px;
    line-height: 28px;
  }

  .hero__actions .btn {
    flex: 1 1 auto;
  }

  .facts__value {
    font-size: 34px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero__line,
  .intro {
    transform: none;
    opacity: 1;
    animation: none;
  }

  .hero__topo-line {
    stroke-dashoffset: 0;
    animation: none;
  }

  .hero__dot::after {
    display: none;
  }
}
</style>
