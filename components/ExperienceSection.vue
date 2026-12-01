<template>
  <section id="parcours" class="section xp">
    <div class="page xp__grid">
      <header class="xp__head">
        <p class="eyebrow"><span class="eyebrow__dot" aria-hidden="true" /><span class="eyebrow__fn">04</span> parcours</p>
        <h2 class="section-title" data-split>De l'annotation LiDAR aux agents LLM.</h2>
        <p class="section-lead" data-reveal>
          J'ai commencé par préparer les données qui entraînent les modèles de conduite autonome. Aujourd'hui je
          conçois les systèmes qui mettent ces modèles au travail, du téléphone au CRM.
        </p>
        <ul class="xp__edu mono" data-reveal>
          <li v-for="e in education" :key="e.title"><span>{{ e.period }}</span>{{ e.title }} · {{ e.school }}</li>
        </ul>
      </header>

      <div class="xp__list">
        <span class="xp__spine" data-spine aria-hidden="true" />
        <ol class="xp__jobs">
        <li v-for="x in experiences" :key="x.company + x.period" class="job" :class="{ 'job--now': x.current }" data-reveal>
          <span class="job__node" aria-hidden="true" />
          <p class="job__meta mono">
            <span>{{ x.period }}</span>
            <span v-if="x.current" class="job__now"><span aria-hidden="true" />en poste</span>
          </p>
          <h3 class="job__title">{{ x.title }}</h3>
          <p class="job__company">{{ x.company }}</p>
          <ul class="job__tasks">
            <li v-for="t in x.tasks" :key="t">{{ t }}</li>
          </ul>
          <ul class="tags">
            <li v-for="t in x.tech" :key="t">{{ t }}</li>
          </ul>
        </li>
        </ol>
      </div>
    </div>

    <div class="page stack">
      <h3 class="stack__title mono" data-reveal>$ stack --installed</h3>
      <dl class="stack__grid">
        <div v-for="g in stack" :key="g.group" class="stack__group" data-reveal>
          <dt class="mono">{{ g.group }}</dt>
          <dd>
            <span v-for="it in g.items" :key="it" class="stack__item">{{ it }}</span>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup lang="ts">
import { education, experiences, stack } from '~/data/portfolio'
</script>

<style scoped>
.xp__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  gap: clamp(40px, 7vw, 120px);
  align-items: start;
}

.xp__head {
  position: sticky;
  top: calc(var(--nav-h) + 40px);
}

.xp__head .section-title {
  font-size: clamp(44px, 6vw, 92px);
  margin-bottom: 28px;
}

.xp__edu {
  margin-top: 36px;
  display: grid;
  gap: 8px;
  color: var(--ink-2);
}

.xp__edu span {
  display: inline-block;
  width: 108px;
  color: var(--ink-3);
}

.xp__list {
  position: relative;
  padding-left: 36px;
}

.xp__jobs {
  display: grid;
  gap: 16px;
}

.xp__list::before,
.xp__spine {
  content: '';
  position: absolute;
  left: 5px;
  top: 12px;
  bottom: 12px;
  width: 1px;
  background: var(--line-strong);
}

.xp__spine {
  background: linear-gradient(var(--signal), rgba(212, 255, 63, 0.2));
  transform-origin: top;
}

.job {
  position: relative;
  padding: 28px;
  border-radius: var(--r-xl);
  border: 1px solid var(--line);
  background: var(--paper-2);
}

.job--now {
  border-color: rgba(212, 255, 63, 0.4);
  background:
    radial-gradient(600px circle at 0% 0%, rgba(212, 255, 63, 0.08), transparent 60%),
    var(--paper-2);
}

.job__node {
  position: absolute;
  left: -36px;
  top: 34px;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--paper);
  border: 1px solid var(--line-strong);
}

.job--now .job__node {
  background: var(--signal);
  border-color: var(--signal);
  box-shadow: 0 0 0 5px var(--signal-soft), 0 0 16px var(--signal);
}

.job__meta {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  color: var(--ink-3);
  margin-bottom: 14px;
}

.job__now {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--signal);
}

.job__now span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--signal);
  animation: dot 2s ease-in-out infinite;
}

@keyframes dot {
  50% {
    opacity: 0.25;
  }
}

.job__title {
  font-size: clamp(24px, 2.2vw, 32px);
  letter-spacing: -0.035em;
  line-height: 1.1;
  margin-bottom: 6px;
}

.job__company {
  color: var(--ink-2);
  margin-bottom: 18px;
}

.job__tasks {
  display: grid;
  gap: 8px;
  margin-bottom: 20px;
}

.job__tasks li {
  position: relative;
  padding-left: 20px;
  color: var(--ink-2);
  font-size: 15.5px;
  line-height: 1.55;
}

.job__tasks li::before {
  content: '→';
  position: absolute;
  left: 0;
  color: var(--signal);
  font-family: var(--font-mono);
  font-size: 13px;
}

/* ---------- stack ---------- */
.stack {
  margin-top: clamp(96px, 12vw, 160px);
  padding-top: 40px;
  border-top: 1px solid var(--line);
}

.stack__title {
  color: var(--signal);
  font-weight: 400;
  letter-spacing: 0;
  margin-bottom: 32px;
}

.stack__grid {
  display: grid;
  gap: 0;
  margin: 0;
}

.stack__group {
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr);
  gap: 24px;
  padding: 18px 0;
  border-bottom: 1px solid var(--line);
}

.stack__group dt {
  color: var(--ink-3);
  padding-top: 6px;
}

.stack__group dd {
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 4px 28px;
}

.stack__item {
  font-size: clamp(20px, 2vw, 28px);
  font-weight: 500;
  letter-spacing: -0.03em;
  transition: color 200ms;
}

.stack__item:hover {
  color: var(--signal);
}

@media (max-width: 960px) {
  .xp__grid {
    grid-template-columns: 1fr;
  }

  .xp__head {
    position: static;
  }
}

@media (max-width: 640px) {
  .xp__list {
    padding-left: 24px;
  }

  .xp__list::before,
  .xp__spine {
    left: 3px;
  }

  .job {
    padding: 22px 20px;
  }

  .job__node {
    left: -26px;
  }

  .stack__group {
    grid-template-columns: 1fr;
    gap: 8px;
  }

  .stack__group dd {
    gap: 2px 18px;
  }
}
</style>
