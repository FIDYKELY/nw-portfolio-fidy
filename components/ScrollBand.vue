<template>
  <section class="band theme-laterite" aria-label="Ce que je fais">
    <div class="band__row" data-band="-1">
      <span v-for="n in 2" :key="`a${n}`" class="band__group" :aria-hidden="n > 1">
        <template v-for="w in rowA" :key="w">
          <span class="band__word">{{ w }}</span>
          <svg class="band__node" viewBox="0 0 48 20" aria-hidden="true">
            <circle cx="8" cy="10" r="6" fill="none" stroke="currentColor" stroke-width="2" />
            <path d="M14 10h20" stroke="currentColor" stroke-width="2" />
            <circle cx="40" cy="10" r="6" fill="currentColor" />
          </svg>
        </template>
      </span>
    </div>
    <div class="band__row band__row--quiet" data-band="1" aria-hidden="true">
      <span v-for="n in 2" :key="`b${n}`" class="band__group">
        <template v-for="w in rowB" :key="w">
          <span class="band__word">{{ w }}</span>
          <span class="band__sep">/</span>
        </template>
      </span>
    </div>
  </section>
</template>

<script setup lang="ts">
const rowA = ['Sites web', 'Applications', 'Boutiques', 'Automatisations', 'Robots', 'Intégrations API']
const rowB = ['Vue', 'Nuxt', 'Node.js', 'WordPress', 'WooCommerce', 'Magento', 'n8n', 'Puppeteer', 'OpenAI']
</script>

<style scoped>
.band {
  position: relative;
  overflow: hidden;
  padding-block: 56px;
  display: grid;
  gap: 12px;
}

.band__row {
  display: flex;
  width: max-content;
  will-change: transform;
}

.band__group {
  display: flex;
  align-items: center;
  flex: none;
}

.band__word {
  font-size: clamp(48px, 8vw, 120px);
  line-height: 1;
  font-weight: 500;
  letter-spacing: -0.04em;
  white-space: nowrap;
  padding-inline: 28px;
}

.band__node {
  flex: none;
  width: clamp(40px, 5vw, 72px);
  height: auto;
  color: var(--ochre);
  filter: saturate(1.1);
}

.band__row--quiet {
  margin-left: -20vw;
}

.band__row--quiet .band__word {
  font-family: var(--font-mono);
  font-size: clamp(16px, 1.8vw, 24px);
  letter-spacing: 0;
  font-weight: 400;
  color: var(--ink-2);
  padding-inline: 16px;
}

.band__sep {
  font-family: var(--font-mono);
  color: rgba(251, 240, 226, 0.5);
  font-size: clamp(16px, 1.8vw, 24px);
}

@media (max-width: 640px) {
  .band {
    padding-block: 40px;
  }

  .band__word {
    padding-inline: 16px;
  }
}
</style>
