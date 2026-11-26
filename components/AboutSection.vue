<template>
  <section id="parcours" class="section about theme-cream">
    <div class="page">
      <header class="section-head">
        <p class="node-label">
          <span class="node-label__node" aria-hidden="true" />
          <span class="node-label__wire" aria-hidden="true" />
          <span class="node-label__num">03</span>
          <span class="node-label__text">Parcours</span>
        </p>
        <h2 class="section-title" data-split>Développeur web, passé par les données de l'IA</h2>
      </header>

      <div class="about__grid">
        <div class="about__side">
          <img
            class="about__photo"
            :src="photo"
            width="800"
            height="801"
            alt="Fidiniaina Ratsimanohatra lors de la remise de son Master MIAGE"
            loading="lazy"
            decoding="async"
          />
          <div class="about__bio">
            <p>
              J'ai commencé par deux ans d'annotation de données pour des véhicules autonomes, avant de
              passer au développement web en 2024. Depuis, je travaille sur les deux côtés d'un projet :
              le site ou l'application que voient les utilisateurs, et les workflows qui traitent leurs
              demandes derrière.
            </p>
            <p>
              Je vis à Antananarivo ({{ profile.timezone }}) et je travaille à distance, en français.
            </p>
          </div>

          <div class="edu">
            <h3 class="edu__title mono">Formation</h3>
            <ul class="edu__list">
              <li v-for="e in education" :key="e.title" class="edu__item">
                <span class="edu__name">{{ e.title }}</span>
                <span class="edu__meta mono">{{ e.school }} · {{ e.period }}</span>
              </li>
            </ul>
          </div>
        </div>

        <ol class="timeline">
          <li class="timeline__spine" data-spine aria-hidden="true" />
          <li v-for="(x, i) in experiences" :key="x.company" class="timeline__item" data-reveal>
            <span class="timeline__node" :class="{ 'is-first': i === 0 }" aria-hidden="true" />
            <p class="timeline__period mono">{{ x.period }}</p>
            <h3 class="timeline__role">{{ x.title }}</h3>
            <p class="timeline__company">{{ x.company }}</p>
            <ul class="timeline__tasks">
              <li v-for="t in x.tasks" :key="t">{{ t }}</li>
            </ul>
            <ul class="tags">
              <li v-for="t in x.tech" :key="t">{{ t }}</li>
            </ul>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { profile, experiences, education } from '~/data/portfolio'

// bound dynamically so Vite serves it straight from /public
const photo = '/img/graduate-800.webp'
</script>

<style scoped>
.about__grid {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: 80px;
  align-items: start;
}

.about__side {
  position: sticky;
  top: calc(var(--nav-h) + 32px);
  display: grid;
  gap: 28px;
}

.about__photo {
  width: 100%;
  max-width: 360px;
  aspect-ratio: 4 / 5;
  height: auto;
  object-fit: cover;
  object-position: 42% 30%;
  border-radius: var(--r-lg);
  border: 1px solid var(--line-strong);
  background: var(--paper-2);
}

.about__bio {
  display: grid;
  gap: 12px;
  font-size: 16px;
  line-height: 26px;
  color: var(--ink-2);
  max-width: 30rem;
}

.edu__title {
  font-size: 12px;
  font-weight: 400;
  color: var(--ink-3);
  margin-bottom: 12px;
}

.edu__list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--line);
}

.edu__item {
  display: grid;
  gap: 2px;
  padding: 12px 0;
  border-bottom: 1px solid var(--line);
}

.edu__name {
  font-size: 15px;
  font-weight: 500;
}

.edu__meta {
  font-size: 12px;
  color: var(--ink-3);
}

.timeline {
  list-style: none;
  margin: 0;
  padding: 0 0 0 32px;
  position: relative;
}

.timeline::before,
.timeline__spine {
  content: '';
  position: absolute;
  left: 4.5px;
  top: 8px;
  bottom: 8px;
  width: 1px;
  background: var(--line-strong);
}

.timeline__spine {
  width: 2px;
  left: 4px;
  background: var(--accent);
  transform-origin: top center;
}

.timeline__item {
  position: relative;
  padding-bottom: 48px;
}

.timeline__item:last-child {
  padding-bottom: 0;
}

.timeline__node {
  position: absolute;
  left: -32px;
  top: 4px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 1.5px solid var(--accent);
  background: var(--paper);
}

.timeline__node.is-first {
  background: var(--accent);
}

.timeline__period {
  font-size: 12px;
  line-height: 16px;
  color: var(--ink-3);
  margin-bottom: 8px;
  font-variant-numeric: tabular-nums;
}

.timeline__role {
  font-size: 22px;
  letter-spacing: -0.015em;
  margin-bottom: 2px;
}

.timeline__company {
  font-size: 15px;
  color: var(--ink-2);
  margin-bottom: 16px;
}

.timeline__tasks {
  margin: 0 0 16px;
  padding-left: 18px;
  display: grid;
  gap: 6px;
  font-size: 15px;
  line-height: 23px;
  color: var(--ink-2);
}

.timeline__tasks li::marker {
  color: var(--ink-3);
}

@media (max-width: 960px) {
  .about__grid {
    grid-template-columns: 1fr;
    gap: 56px;
  }

  .about__side {
    position: static;
  }

  .about__photo {
    max-width: 280px;
  }
}
</style>
