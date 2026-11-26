<template>
  <section id="projets" class="section work theme-cream">
    <div class="page">
      <header class="section-head">
        <p class="node-label">
          <span class="node-label__node" aria-hidden="true" />
          <span class="node-label__wire" aria-hidden="true" />
          <span class="node-label__num">01</span>
          <span class="node-label__text">Projets</span>
        </p>
        <h2 class="section-title" data-split>Des projets en production, avec leurs captures et leur code</h2>
        <p class="section-lead" data-reveal>
          Chaque projet s'ouvre sur une étude de cas : ce qu'il fallait résoudre, comment c'est construit,
          et les écrans réels.
        </p>
      </header>

      <!-- projet principal -->
      <article class="lead-case">
        <div class="lead-case__media" data-clip>
          <button type="button" class="frame" :aria-label="`Ouvrir l'étude de cas ${featured.name}`" @click="open(featured.slug)">
            <span class="frame__bar" aria-hidden="true">
              <span class="frame__dots"><i /><i /><i /></span>
              <span class="frame__url mono">visalog.dz</span>
            </span>
            <img
              :src="small(featured.cover.src)"
              :srcset="`${tiny(featured.cover.src)} 480w, ${small(featured.cover.src)} 800w, ${featured.cover.src} 1600w`"
              sizes="(max-width: 1023px) calc(100vw - 40px), 640px"
              :width="featured.cover.w"
              :height="featured.cover.h"
              :alt="`Page d'accueil de ${featured.name}`"
              loading="lazy"
              decoding="async"
            />
          </button>
        </div>

        <div class="lead-case__body" data-reveal>
          <p class="case-meta mono">
            <span>{{ featured.kind }}</span>
            <span class="case-meta__status"><span class="dot dot--live" aria-hidden="true" />{{ featured.status }}</span>
          </p>
          <h3 class="lead-case__title">{{ featured.name }}</h3>
          <p class="lead-case__summary">{{ featured.summary }}</p>

          <ul class="steps-list">
            <li v-for="h in featured.highlights" :key="h">{{ h }}</li>
          </ul>

          <ul class="tags">
            <li v-for="t in featured.tags.slice(0, 6)" :key="t">{{ t }}</li>
          </ul>

          <div class="lead-case__actions">
            <button type="button" class="btn btn--primary" @click="open(featured.slug)">
              Lire l'étude de cas
              <ArrowRight :size="16" :stroke-width="1.5" aria-hidden="true" />
            </button>
            <a v-if="featured.demo" :href="featured.demo" target="_blank" rel="noopener" class="text-link">
              Voir le site en ligne
              <ArrowUpRight :size="16" :stroke-width="1.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>

      <!-- autres projets -->
      <div class="case-grid">
        <article v-for="p in others" :key="p.slug" class="case" data-reveal>
          <button type="button" class="case__media" :aria-label="`Ouvrir l'étude de cas ${p.name}`" @click="open(p.slug)">
            <img
              :src="small(p.cover.src)"
              :srcset="`${tiny(p.cover.src)} 480w, ${small(p.cover.src)} 800w`"
              sizes="(max-width: 720px) calc(100vw - 40px), 580px"
              width="800"
              :height="Math.round((800 * p.cover.h) / p.cover.w)"
              :alt="`Capture de ${p.name}`"
              loading="lazy"
              decoding="async"
            />
          </button>
          <div class="case__body">
            <p class="case-meta mono">
              <span>{{ p.kind }}</span>
              <span class="case-meta__status">
                <span class="dot" :class="{ 'dot--live': p.status === 'En ligne' }" aria-hidden="true" />{{ p.status }}
              </span>
            </p>
            <h3 class="case__title">
              <button type="button" class="case__title-btn" @click="open(p.slug)">{{ p.name }}</button>
            </h3>
            <p class="case__summary">{{ p.summary }}</p>
            <div class="case__links">
              <button type="button" class="text-link" @click="open(p.slug)">
                Étude de cas
                <ArrowRight :size="16" :stroke-width="1.5" aria-hidden="true" />
              </button>
              <a v-if="p.demo" :href="p.demo" target="_blank" rel="noopener" class="text-link text-link--quiet">
                En ligne <ArrowUpRight :size="14" :stroke-width="1.5" aria-hidden="true" />
              </a>
              <a v-if="p.github" :href="p.github" target="_blank" rel="noopener" class="text-link text-link--quiet">
                Code <ArrowUpRight :size="14" :stroke-width="1.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>

    <CaseStudyDialog :slug="openSlug" @close="openSlug = null" />
    <div ref="cursor" class="view-cursor" aria-hidden="true">Voir l'étude</div>
  </section>
</template>

<script setup lang="ts">
import { ArrowRight, ArrowUpRight } from 'lucide-vue-next'
import { caseStudies } from '~/data/case-studies'

const featured = caseStudies[0]
const others = caseStudies.slice(1)
const openSlug = ref<string | null>(null)
const cursor = ref<HTMLElement | null>(null)

// a laterite badge follows the pointer over project images (desktop only)
onMounted(async () => {
  const el = cursor.value
  const section = el?.closest('section')
  if (!el || !section) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
  let detach = () => {}
  onUnmounted(() => detach())
  const { gsap } = await import('gsap')
  gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0 })
  const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' })
  const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' })
  let shown = false
  const onMove = (e: PointerEvent) => {
    xTo(e.clientX)
    yTo(e.clientY)
    const over = !!(e.target as HTMLElement).closest('.frame, .case__media')
    if (over !== shown) {
      shown = over
      gsap.to(el, { scale: over ? 1 : 0, duration: 0.45, ease: over ? 'back.out(1.8)' : 'power3.out' })
    }
  }
  const onLeave = () => {
    shown = false
    gsap.to(el, { scale: 0, duration: 0.3 })
  }
  section.addEventListener('pointermove', onMove)
  section.addEventListener('pointerleave', onLeave)
  detach = () => {
    section.removeEventListener('pointermove', onMove)
    section.removeEventListener('pointerleave', onLeave)
  }
})

const small = (src: string) => src.replace(/\.webp$/, '-800.webp')
const tiny = (src: string) => src.replace(/\.webp$/, '-480.webp')

function open(slug: string) {
  openSlug.value = slug
}
</script>

<style scoped>
.view-cursor {
  position: fixed;
  left: 0;
  top: 0;
  z-index: 60;
  display: grid;
  place-items: center;
  width: 112px;
  height: 112px;
  border-radius: 50%;
  background: var(--laterite);
  color: #fbf0e2;
  font-size: 14px;
  font-weight: 500;
  pointer-events: none;
  transform: scale(0);
  will-change: transform;
}

.lead-case {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: 56px;
  align-items: center;
  margin-bottom: 80px;
}

.frame {
  display: block;
  width: 100%;
  padding: 0;
  border: 1px solid var(--line-strong);
  border-radius: var(--r-lg);
  overflow: hidden;
  background: var(--card);
  cursor: pointer;
  box-shadow: 0 40px 80px -40px rgba(27, 19, 16, 0.55);
  transition: border-color var(--t-fast) var(--ease), transform 300ms var(--ease);
}

.frame:hover {
  border-color: var(--ink-3);
}

.frame__bar {
  display: flex;
  align-items: center;
  gap: 16px;
  height: 36px;
  padding: 0 14px;
  border-bottom: 1px solid var(--line);
  background: var(--paper-2);
}

.frame__dots {
  display: flex;
  gap: 6px;
}

.frame__dots i {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--raised);
  border: 1px solid var(--line);
}

.frame__url {
  font-size: 12px;
  color: var(--ink-3);
}

.frame img {
  width: 100%;
  height: auto;
}

.case-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 16px;
  font-size: 12px;
  line-height: 16px;
  color: var(--ink-3);
  margin-bottom: 12px;
}

.case-meta__status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ink-3);
}

.dot--live {
  background: var(--ok);
}

.lead-case__title {
  font-size: 36px;
  letter-spacing: -0.025em;
  margin-bottom: 16px;
}

.lead-case__summary {
  font-size: 17px;
  line-height: 27px;
  color: var(--ink-2);
  margin-bottom: 24px;
}

/* puces en forme de nœud : la signature */
.steps-list {
  list-style: none;
  padding: 0;
  margin: 0 0 24px;
  display: grid;
  gap: 12px;
}

.steps-list li {
  position: relative;
  padding-left: 24px;
  font-size: 15px;
  line-height: 22px;
}

.steps-list li::before {
  content: '';
  position: absolute;
  left: 2px;
  top: 7px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  border: 1.5px solid var(--accent);
}

.steps-list li + li::after {
  content: '';
  position: absolute;
  left: 5.5px;
  top: -10px;
  height: 16px;
  width: 1px;
  background: var(--line-strong);
}

.lead-case__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
  margin-top: 32px;
}

.case-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 48px 40px;
}

.case__media {
  display: block;
  width: 100%;
  padding: 0;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: var(--r-lg);
  border: 1px solid var(--line-strong);
  background: var(--paper-2);
  cursor: pointer;
  margin-bottom: 20px;
}

.case__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  transition: transform 500ms var(--ease);
}

.case__media:hover img {
  transform: scale(1.02);
}

.case__title {
  font-size: 22px;
  letter-spacing: -0.015em;
  margin-bottom: 8px;
}

.case__title-btn {
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: inherit;
  letter-spacing: inherit;
  text-align: left;
  cursor: pointer;
}

.case__title-btn:hover {
  color: var(--accent-ink);
}

.case__summary {
  font-size: 15px;
  line-height: 24px;
  color: var(--ink-2);
  margin-bottom: 16px;
  max-width: 34rem;
}

.case__links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
}

button.text-link {
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
}

.text-link--quiet {
  font-weight: 400;
  color: var(--ink-2);
  font-size: 14px;
}

@media (max-width: 1023px) {
  .lead-case {
    grid-template-columns: 1fr;
    gap: 32px;
    margin-bottom: 64px;
  }
}

@media (max-width: 720px) {
  .case-grid {
    grid-template-columns: 1fr;
  }

  .lead-case__title {
    font-size: 30px;
  }
}
</style>
