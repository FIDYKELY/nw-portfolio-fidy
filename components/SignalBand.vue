<template>
  <div class="band" aria-hidden="true">
    <div class="band__row" data-band="-1">
      <span v-for="n in 3" :key="n" class="band__set">
        <span v-for="w in bandWords" :key="w" class="band__word">{{ w }}<span class="band__node" /></span>
      </span>
    </div>
    <div class="band__row band__row--ghost" data-band="1">
      <span v-for="n in 3" :key="n" class="band__set">
        <span v-for="w in [...bandWords].reverse()" :key="w" class="band__word">{{ w }}<span class="band__node" /></span>
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { bandWords } from '~/data/portfolio'
</script>

<style scoped>
.band {
  position: relative;
  padding-block: 28px;
  border-block: 1px solid var(--line);
  overflow: hidden;
  background: var(--paper);
}

.band__row {
  display: flex;
  width: max-content;
  will-change: transform;
}

.band__set {
  display: flex;
}

.band__word {
  display: inline-flex;
  align-items: center;
  gap: 0.5em;
  padding-right: 0.5em;
  font-size: clamp(36px, 6vw, 84px);
  font-weight: 600;
  letter-spacing: -0.045em;
  line-height: 1.1;
  white-space: nowrap;
}

.band__row--ghost .band__word {
  color: transparent;
  -webkit-text-stroke: 1px var(--line-strong);
}

.band__node {
  width: 0.22em;
  height: 0.22em;
  border-radius: 50%;
  background: var(--signal);
  box-shadow: 0 0 24px var(--signal);
}

.band__row--ghost .band__node {
  background: var(--ember);
  box-shadow: none;
}
</style>
