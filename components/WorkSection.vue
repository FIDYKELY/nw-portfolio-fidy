<template>
  <section id="projets" class="section work">
    <div class="page">
      <header class="work__head">
        <p class="eyebrow"><span class="eyebrow__dot" aria-hidden="true" /><span class="eyebrow__fn">02</span> en production</p>
        <h2 class="section-title" data-split>Des systèmes qui tournent <em>pendant que vous dormez.</em></h2>
      </header>

      <ul class="facts">
        <li v-for="f in facts" :key="f.label" class="fact" data-reveal>
          <span class="fact__value">
            <span v-if="f.count != null" :data-count="f.count">{{ f.count }}</span><span v-else>{{ f.value }}</span>{{ f.suffix }}
          </span>
          <span class="fact__label">{{ f.label }}</span>
        </li>
      </ul>

      <!-- projet principal -->
      <article class="lead">
        <button type="button" class="lead__media" data-clip :aria-label="`Ouvrir l'étude de cas ${featured.name}`" @click="open(featured.slug)">
          <span class="lead__bar mono" aria-hidden="true">
            <span class="lead__dots"><i /><i /><i /></span>
            visalog.dz
            <span class="lead__live"><span />en ligne</span>
          </span>
          <img
            :src="small(featured.cover.src)"
            :srcset="`${tiny(featured.cover.src)} 480w, ${small(featured.cover.src)} 800w, ${featured.cover.src} 1600w`"
            sizes="(max-width: 1023px) calc(100vw - 32px), 760px"
            :width="featured.cover.w"
            :height="featured.cover.h"
            :alt="`Page d'accueil de ${featured.name}`"
            loading="lazy"
            decoding="async"
          />
          <span class="lead__open mono" aria-hidden="true">ouvrir l'étude de cas <ArrowUpRight :size="14" /></span>
        </button>

        <div class="lead__body">
          <p class="lead__kind mono" data-reveal>{{ featured.kind }}</p>
          <h3 class="lead__title" data-split>{{ featured.name }}</h3>
          <p class="lead__summary" data-reveal>{{ featured.summary }}</p>
          <ol class="lead__trace mono">
            <li v-for="(h, i) in featured.highlights" :key="h" data-reveal>
              <span class="lead__ok" aria-hidden="true">✓</span>
              <span class="lead__step">step {{ i + 1 }}</span>
              <span>{{ h }}</span>
            </li>
          </ol>
          <div class="lead__actions" data-reveal>
            <button type="button" class="btn btn--primary" data-magnetic @click="open(featured.slug)">
              Lire l'étude de cas <ArrowRight :size="16" :stroke-width="1.75" aria-hidden="true" />
            </button>
            <a v-if="featured.demo" :href="featured.demo" target="_blank" rel="noopener" class="text-link">
              Site en ligne <ArrowUpRight :size="14" :stroke-width="1.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>

      <!-- autres projets : liste à grande typo, aperçu qui suit le pointeur -->
      <ul class="list" @pointerleave="leave" @pointermove="follow">
        <li v-for="(c, i) in others" :key="c.slug" class="row" :class="{ 'is-dim': hover !== null && hover !== i }" data-reveal>
          <button type="button" class="row__btn" @click="open(c.slug)" @pointerenter="enter($event, i)" @focus="hover = i" @blur="hover = null">
            <span class="row__num mono">{{ String(i + 2).padStart(2, '0') }}</span>
            <span class="row__name">{{ c.name }}</span>
            <span class="row__kind mono">{{ c.kind }}</span>
            <span class="row__status mono">{{ c.status }}</span>
            <span class="row__arrow" aria-hidden="true"><ArrowUpRight :size="22" :stroke-width="1.5" /></span>
            <img class="row__thumb" :src="tiny(c.cover.src)" alt="" width="480" :height="Math.round((480 * c.cover.h) / c.cover.w)" loading="lazy" decoding="async" />
          </button>
        </li>
      </ul>
    </div>

    <div ref="preview" class="preview" :class="{ 'is-on': hover !== null && pointer }" aria-hidden="true">
      <div class="preview__inner">
        <img
          v-for="(c, i) in others"
          :key="c.slug"
          :src="small(c.cover.src)"
          alt=""
          :class="{ 'is-shown': hover === i }"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>

    <CaseStudyDialog :slug="openSlug" @close="openSlug = null" />
  </section>
</template>

<script setup lang="ts">
import { ArrowRight, ArrowUpRight } from 'lucide-vue-next'
import { caseStudies } from '~/data/case-studies'
import { facts } from '~/data/portfolio'

const featured = caseStudies[0]
const others = caseStudies.slice(1)

const small = (src: string) => src.replace(/\.webp$/, '-800.webp')
const tiny = (src: string) => src.replace(/\.webp$/, '-480.webp')

const openSlug = ref<string | null>(null)
const open = (slug: string) => (openSlug.value = slug)

const hover = ref<number | null>(null)
const preview = ref<HTMLElement | null>(null)

// l'aperçu rejoint le pointeur avec un léger retard et s'incline selon la vitesse
const pos = { x: 0, y: 0, tx: 0, ty: 0 }
const pointer = ref(false)
let raf = 0
function follow(e: PointerEvent) {
  pos.tx = e.clientX
  pos.ty = e.clientY
  if (!raf) raf = requestAnimationFrame(tick)
}
// à la première entrée, l'aperçu naît sous le pointeur au lieu de traverser l'écran
function enter(e: PointerEvent, i: number) {
  if (!pointer.value) {
    pos.x = pos.tx = e.clientX
    pos.y = pos.ty = e.clientY
  }
  pointer.value = true
  hover.value = i
  follow(e)
}
function leave() {
  pointer.value = false
  hover.value = null
}
function tick() {
  const el = preview.value
  if (!el) return
  const dx = pos.tx - pos.x
  pos.x += dx * 0.14
  pos.y += (pos.ty - pos.y) * 0.14
  const tilt = Math.max(-12, Math.min(12, dx * 0.06))
  el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) rotate(${tilt}deg)`
  raf = Math.abs(dx) > 0.3 || hover.value !== null ? requestAnimationFrame(tick) : 0
}
onUnmounted(() => cancelAnimationFrame(raf))
</script>

<style scoped>
.work__head {
  margin-bottom: clamp(48px, 6vw, 80px);
}

.work__head .section-title {
  max-width: 16ch;
}

/* ---------- chiffres ---------- */
.facts {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid var(--line);
  margin-bottom: clamp(80px, 10vw, 140px);
}

.fact {
  display: grid;
  gap: 10px;
  align-content: start;
  padding: 28px 24px 0 0;
}

.fact + .fact {
  padding-left: 24px;
  border-left: 1px solid var(--line);
}

.fact__value {
  font-size: clamp(44px, 5vw, 76px);
  font-weight: 600;
  letter-spacing: -0.05em;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.fact:first-child .fact__value {
  color: var(--signal);
}

.fact__label {
  color: var(--ink-3);
  font-size: 15px;
  line-height: 1.5;
  max-width: 28ch;
}

/* ---------- projet principal ---------- */
.lead {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: clamp(32px, 5vw, 72px);
  align-items: center;
  margin-bottom: clamp(80px, 10vw, 140px);
}

.lead__media {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: 1px solid var(--line-strong);
  border-radius: var(--r-xl);
  background: var(--paper-2);
  overflow: hidden;
  cursor: pointer;
  text-align: left;
  box-shadow: 0 60px 120px -60px rgba(212, 255, 63, 0.25);
}

.lead__bar {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 40px;
  padding: 0 16px;
  font-size: 12px;
  color: var(--ink-3);
  border-bottom: 1px solid var(--line);
}

.lead__dots {
  display: flex;
  gap: 6px;
}

.lead__dots i {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--raised);
}

.lead__live {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--signal);
}

.lead__live span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--signal);
  box-shadow: 0 0 10px var(--signal);
}

.lead__media img {
  width: 100%;
  height: auto;
  transition: transform 1200ms var(--ease);
}

.lead__media:hover img {
  transform: scale(1.04);
}

.lead__open {
  position: absolute;
  right: 16px;
  bottom: 16px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 999px;
  background: var(--signal);
  color: var(--on-accent);
  font-size: 12px;
  transform: translateY(12px);
  opacity: 0;
  transition: transform 500ms var(--ease), opacity 500ms var(--ease);
}

.lead__media:hover .lead__open,
.lead__media:focus-visible .lead__open {
  transform: none;
  opacity: 1;
}

.lead__kind {
  color: var(--signal);
  margin-bottom: 16px;
}

.lead__title {
  font-size: clamp(48px, 6vw, 92px);
  letter-spacing: -0.05em;
  margin-bottom: 20px;
}

.lead__summary {
  color: var(--ink-2);
  font-size: 18px;
  line-height: 1.6;
  margin-bottom: 28px;
}

.lead__trace {
  display: grid;
  gap: 2px;
  margin-bottom: 32px;
  font-size: 13px;
  line-height: 1.5;
}

.lead__trace li {
  display: grid;
  grid-template-columns: 18px 56px minmax(0, 1fr);
  gap: 8px;
  padding: 10px 0;
  border-top: 1px solid var(--line);
  color: var(--ink);
}

.lead__ok {
  color: var(--signal);
}

.lead__step {
  color: var(--ink-3);
}

.lead__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
}

/* ---------- liste ---------- */
.list {
  border-top: 1px solid var(--line);
}

.row {
  border-bottom: 1px solid var(--line);
  transition: opacity 500ms var(--ease);
}

.row.is-dim {
  opacity: 0.35;
}

.row__btn {
  position: relative;
  width: 100%;
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr) auto auto 48px;
  align-items: center;
  gap: 24px;
  padding: clamp(24px, 3vw, 40px) 0;
  border: 0;
  background: none;
  text-align: left;
  cursor: pointer;
}

.row__num {
  color: var(--ink-3);
}

.row__name {
  font-size: clamp(30px, 4.6vw, 68px);
  font-weight: 600;
  letter-spacing: -0.045em;
  line-height: 1;
  transition: transform 600ms var(--ease), color 300ms;
}

.row__btn:hover .row__name,
.row__btn:focus-visible .row__name {
  transform: translateX(16px);
  color: var(--signal);
}

.row__kind {
  color: var(--ink-2);
}

.row__status {
  color: var(--ink-3);
  min-width: 120px;
  text-align: right;
}

.row__arrow {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1px solid var(--line-strong);
  transition: transform 600ms var(--ease), background-color 300ms, color 300ms, border-color 300ms;
}

.row__btn:hover .row__arrow {
  background: var(--signal);
  border-color: var(--signal);
  color: var(--on-accent);
  transform: rotate(45deg);
}

.row__thumb {
  display: none;
}

/* ---------- aperçu flottant ---------- */
.preview {
  position: fixed;
  left: 0;
  top: 0;
  z-index: 40;
  width: 360px;
  aspect-ratio: 16 / 10;
  pointer-events: none;
  will-change: transform;
}

.preview__inner {
  position: absolute;
  inset: 0;
  border-radius: var(--r-lg);
  overflow: hidden;
  border: 1px solid var(--line-strong);
  background: var(--card);
  clip-path: inset(50% 50% 50% 50% round 16px);
  transition: clip-path 600ms var(--ease);
  box-shadow: 0 30px 80px -20px rgba(0, 0, 0, 0.8);
}

.preview.is-on .preview__inner {
  clip-path: inset(0 0 0 0 round 16px);
}

.preview img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
  opacity: 0;
  transform: scale(1.15);
  transition: opacity 400ms var(--ease), transform 900ms var(--ease);
}

.preview img.is-shown {
  opacity: 1;
  transform: none;
}

@media (hover: none), (max-width: 900px) {
  .preview {
    display: none;
  }
}

@media (max-width: 1023px) {
  .lead {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 900px) {
  .facts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .fact:nth-child(3) {
    padding-left: 0;
    border-left: 0;
  }

  .fact:nth-child(n + 3) {
    border-top: 1px solid var(--line);
    margin-top: 28px;
  }

  .row__btn {
    grid-template-columns: minmax(0, 1fr) 44px;
    gap: 12px 16px;
  }

  .row__num,
  .row__status {
    display: none;
  }

  .row__name {
    grid-column: 1;
  }

  .row__kind {
    grid-column: 1;
    grid-row: 2;
  }

  .row__arrow {
    grid-column: 2;
    grid-row: 1 / span 2;
    width: 44px;
    height: 44px;
  }

  .row__thumb {
    display: block;
    grid-column: 1 / -1;
    width: 100%;
    height: auto;
    border-radius: var(--r-md);
    border: 1px solid var(--line);
  }
}

@media (max-width: 480px) {
  .fact + .fact {
    padding-left: 16px;
  }

  .fact:nth-child(3) {
    padding-left: 0;
  }

  .fact__label {
    font-size: 13.5px;
  }

  .lead__trace li {
    grid-template-columns: 18px minmax(0, 1fr);
  }

  .lead__step {
    display: none;
  }
}
</style>
