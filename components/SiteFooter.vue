<template>
  <footer class="foot">
    <div class="page">
      <p class="foot__big" aria-hidden="true">
        <span v-for="(c, i) in letters" :key="i" class="foot__ch" data-foot-ch>{{ c }}</span>
      </p>
      <div class="foot__bar mono">
        <span>© {{ year }} {{ profile.name }}</span>
        <span class="foot__status"><span aria-hidden="true" />tous les systèmes opérationnels</span>
        <a href="#top" class="text-link">retour en haut ↑</a>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { profile } from '~/data/portfolio'

const year = new Date().getFullYear()
const letters = 'fidiniaina'.split('')
</script>

<style scoped>
.foot {
  border-top: 1px solid var(--line);
  padding-top: 40px;
  overflow: hidden;
}

.foot__big {
  display: flex;
  justify-content: space-between;
  font-size: clamp(64px, 17.5vw, 300px);
  font-weight: 700;
  letter-spacing: -0.06em;
  line-height: 0.8;
  margin-bottom: 32px;
  user-select: none;
}

.foot__ch {
  display: inline-block;
  color: transparent;
  -webkit-text-stroke: 1px rgba(243, 242, 236, 0.3);
  transition: color 600ms var(--ease), -webkit-text-stroke-color 600ms var(--ease), transform 600ms var(--ease);
}

.foot__ch:hover {
  color: var(--signal);
  -webkit-text-stroke-color: var(--signal);
  transform: translateY(-0.06em);
}

.foot__bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px 24px;
  padding-block: 24px 32px;
  border-top: 1px solid var(--line);
  color: var(--ink-3);
  font-size: 12px;
}

.foot__status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.foot__status span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--signal);
  box-shadow: 0 0 8px var(--signal);
}
</style>
