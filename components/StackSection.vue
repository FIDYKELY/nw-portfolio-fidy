<template>
  <section id="competences" class="section stack theme-night">
    <div class="page stack__grid">
      <header class="section-head stack__head">
        <p class="node-label">
          <span class="node-label__node" aria-hidden="true" />
          <span class="node-label__wire" aria-hidden="true" />
          <span class="node-label__num">04</span>
          <span class="node-label__text">Compétences</span>
        </p>
        <h2 class="section-title" data-split>Les outils que j'utilise au quotidien</h2>
      </header>

      <dl class="stack__list">
        <div v-for="g in stack" :key="g.group" class="stack__row">
          <dt class="stack__group">{{ g.group }}</dt>
          <dd class="stack__items">
            <ul class="tags">
              <li v-for="item in g.items" :key="item">{{ item }}</li>
            </ul>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup lang="ts">
import { stack } from '~/data/portfolio'
</script>

<style scoped>
.stack__grid {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: 80px;
  align-items: start;
}

.stack__head {
  margin-bottom: 0;
}

.stack__list {
  margin: 0;
  border-top: 1px solid var(--line);
}

.stack__row {
  display: grid;
  grid-template-columns: 180px 1fr;
  gap: 24px;
  align-items: baseline;
  padding: 20px 0;
  border-bottom: 1px solid var(--line);
}

.stack__group {
  font-size: 15px;
  font-weight: 500;
}

.stack__items {
  margin: 0;
}

.stack__items .tags li {
  font-size: 13px;
  padding: 4px 10px;
}

@media (max-width: 960px) {
  .stack__grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}

@media (max-width: 560px) {
  .stack__row {
    grid-template-columns: 1fr;
    gap: 12px;
  }
}
</style>
