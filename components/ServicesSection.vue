<template>
  <section id="services" class="section services theme-night">
    <div class="page">
      <header class="section-head">
        <p class="node-label">
          <span class="node-label__node" aria-hidden="true" />
          <span class="node-label__wire" aria-hidden="true" />
          <span class="node-label__num">02</span>
          <span class="node-label__text">Services</span>
        </p>
        <h2 class="section-title" data-split>Ce que je peux faire pour vous</h2>
        <p class="section-lead" data-reveal>
          Trois types de missions, souvent combinées : le site ou l'application, puis l'automatisation
          qui supprime le travail manuel autour.
        </p>
      </header>

      <div class="offers">
        <article v-for="s in services" :key="s.num" class="offer" data-reveal>
          <p class="offer__num mono">{{ s.num }}</p>
          <h3 class="offer__title">{{ s.title }}</h3>
          <p class="offer__body">{{ s.body }}</p>
          <ul class="tags">
            <li v-for="d in s.deliverables" :key="d">{{ d }}</li>
          </ul>
          <p class="offer__proof">
            <span class="muted">Déjà fait :</span> {{ s.proof }}
          </p>
        </article>
      </div>

      <div class="method" data-reveal>
        <h3 class="method__title">Comment se passe une mission</h3>
        <ol class="method__steps">
          <li v-for="(step, i) in processSteps" :key="step.title" class="method__step">
            <span class="method__node" aria-hidden="true">{{ i + 1 }}</span>
            <h4 class="method__step-title">{{ step.title }}</h4>
            <p class="method__step-body">{{ step.body }}</p>
          </li>
        </ol>
      </div>

      <div class="cta-band" data-reveal>
        <div>
          <p class="cta-band__title">Un site à construire ou une tâche à automatiser ?</p>
          <p class="cta-band__sub">Décrivez-moi votre besoin, je vous réponds sous 24 h.</p>
        </div>
        <a href="#contact" class="btn btn--primary" data-magnetic>
          Démarrer un projet
          <ArrowRight :size="16" :stroke-width="1.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { services, processSteps } from '~/data/portfolio'
</script>

<style scoped>
.offers {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border: 1px solid var(--line);
  border-radius: var(--r-lg);
  background: var(--card);
}

.offer {
  display: flex;
  flex-direction: column;
  padding: 32px 28px;
}

.offer + .offer {
  border-left: 1px solid var(--line);
}

.offer__num {
  font-size: 12px;
  color: var(--accent-ink);
  margin-bottom: 24px;
}

.offer__title {
  font-size: 22px;
  letter-spacing: -0.015em;
  margin-bottom: 12px;
}

.offer__body {
  font-size: 15px;
  line-height: 24px;
  color: var(--ink-2);
  margin-bottom: 24px;
  flex: 1;
}

.offer__proof {
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid var(--line);
  font-size: 14px;
  line-height: 20px;
}

.method {
  margin-top: 80px;
}

.method__title {
  font-size: 22px;
  letter-spacing: -0.015em;
  margin-bottom: 32px;
}

.method__steps {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 32px;
  position: relative;
}

.method__step {
  position: relative;
}

/* le fil qui relie chaque nœud au suivant */
.method__step:not(:last-child)::after {
  content: '';
  position: absolute;
  top: 14px;
  left: 36px;
  width: calc(100% + 32px - 44px);
  height: 1px;
  background: var(--line-strong);
}

.method__node {
  position: relative;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  margin-bottom: 20px;
  border-radius: 50%;
  border: 1.5px solid var(--accent);
  background: var(--paper);
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--accent-ink);
}

.method__step-title {
  font-size: 17px;
  margin-bottom: 8px;
}

.method__step-body {
  font-size: 14px;
  line-height: 22px;
  color: var(--ink-2);
}

.cta-band {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
  margin-top: 80px;
  padding: 40px;
  border-radius: var(--r-xl);
  background: var(--laterite);
  color: #fbf0e2;
}

.cta-band__title {
  font-size: clamp(24px, 2.6vw, 32px);
  font-weight: 500;
  letter-spacing: -0.025em;
  margin-bottom: 6px;
}

.cta-band__sub {
  color: #fbe6d2;
  font-size: 16px;
}

.cta-band .btn--primary {
  background: #fbf0e2;
  color: var(--laterite);
}

.cta-band .btn--primary::before {
  background: var(--night);
}

.cta-band .btn--primary:hover {
  color: #fbf0e2;
}

.cta-band .btn:focus-visible {
  outline-color: #fbf0e2;
}

@media (max-width: 960px) {
  .offers {
    grid-template-columns: 1fr;
  }

  .offer + .offer {
    border-left: 0;
    border-top: 1px solid var(--line);
  }

  .method__steps {
    grid-template-columns: 1fr 1fr;
  }

  .method__step::after {
    display: none;
  }
}

@media (max-width: 560px) {
  .offer {
    padding: 24px 20px;
  }

  .method__steps {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .cta-band {
    padding: 24px 20px;
  }

  .cta-band .btn {
    width: 100%;
  }
}
</style>
