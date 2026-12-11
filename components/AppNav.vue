<template>
  <header class="nav" :class="{ 'is-hidden': hidden && !open, 'is-solid': solid || open }">
    <div class="page nav__bar">
      <a href="#top" class="nav__brand" aria-label="Retour en haut">
        <span class="nav__mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22">
            <circle cx="5" cy="12" r="2.6" />
            <circle cx="19" cy="5" r="2.6" />
            <circle cx="19" cy="19" r="2.6" />
            <path d="M7.4 11 16.6 6M7.4 13l9.2 5" />
          </svg>
        </span>
        <span class="nav__name">{{ profile.shortName }}</span>
      </a>

      <nav class="nav__links" aria-label="Navigation principale">
        <a v-for="l in links" :key="l.href" :href="l.href" class="nav__link mono" @pointerenter="scramble">
          <span class="nav__idx">{{ l.idx }}</span><span data-text>{{ l.label }}</span>
        </a>
      </nav>

      <a href="#contact" class="nav__cta mono" data-magnetic>
        <span class="nav__dot" aria-hidden="true" /> dispo pour un projet
      </a>

      <button
        type="button"
        class="nav__burger"
        :aria-expanded="open"
        aria-controls="nav-menu"
        :aria-label="open ? 'Fermer le menu' : 'Ouvrir le menu'"
        @click="open = !open"
      >
        <span /><span />
      </button>
    </div>

    <div id="nav-menu" class="menu" :class="{ 'is-open': open }" :inert="!open">
      <nav class="page menu__links" aria-label="Menu mobile">
        <a v-for="(l, i) in links" :key="l.href" :href="l.href" class="menu__link" :style="{ '--i': i }" @click="open = false">
          <span class="mono">{{ l.idx }}</span>{{ l.label }}
        </a>
      </nav>
      <p class="page menu__foot mono">{{ profile.email }}</p>
    </div>
  </header>
</template>

<script setup lang="ts">
import { profile } from '~/data/portfolio'

const links = [
  { href: '#capacites', label: 'capacités', idx: '01' },
  { href: '#projets', label: 'projets', idx: '02' },
  { href: '#methode', label: 'méthode', idx: '03' },
  { href: '#parcours', label: 'parcours', idx: '04' },
  { href: '#contact', label: 'contact', idx: '05' },
]

const open = ref(false)
const hidden = ref(false)
const solid = ref(false)

watch(open, (v) => {
  if (import.meta.client) document.documentElement.style.overflow = v ? 'hidden' : ''
})

// le libellé se « décode » au survol, comme une sortie de modèle
const GLYPHS = 'abcdefghijklmnopqrstuvwxyz01<>/_*#'
function scramble(e: PointerEvent) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const el = (e.currentTarget as HTMLElement).querySelector<HTMLElement>('[data-text]')
  if (!el || el.dataset.busy) return
  const final = el.textContent ?? ''
  el.dataset.busy = '1'
  let frame = 0
  const step = () => {
    el.textContent = final
      .split('')
      .map((c, i) => (i < frame / 2 ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
      .join('')
    frame++
    if (frame / 2 <= final.length) requestAnimationFrame(step)
    else {
      el.textContent = final
      delete el.dataset.busy
    }
  }
  step()
}

let lastY = 0
const onScroll = () => {
  const y = window.scrollY
  solid.value = y > 40
  hidden.value = y > 400 && y > lastY
  lastY = y
}
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.nav {
  position: fixed;
  inset: 0 0 auto;
  z-index: 50;
  transition: transform 600ms var(--ease);
  animation: drop 1000ms var(--ease) 300ms backwards;
}

@keyframes drop {
  from {
    opacity: 0;
    transform: translateY(-100%);
  }
}

.nav.is-hidden {
  transform: translateY(-110%);
}

.nav::before {
  content: '';
  position: absolute;
  inset: 0;
  background: color-mix(in srgb, var(--paper) 72%, transparent);
  backdrop-filter: blur(16px) saturate(150%);
  -webkit-backdrop-filter: blur(16px) saturate(150%);
  border-bottom: 1px solid var(--line);
  opacity: 0;
  transition: opacity 400ms var(--ease);
}

.nav.is-solid::before {
  opacity: 1;
}

.nav__bar {
  position: relative;
  height: var(--nav-h);
  display: flex;
  align-items: center;
  gap: 32px;
}

.nav__brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  letter-spacing: -0.02em;
  font-size: 17px;
}

.nav__mark {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  border: 1px solid var(--line-strong);
  transition: transform 600ms var(--ease), border-color 300ms;
}

.nav__mark svg {
  fill: var(--signal);
  stroke: var(--ink-2);
  stroke-width: 1.4;
}

.nav__brand:hover .nav__mark {
  transform: rotate(-90deg);
  border-color: var(--signal);
}

.nav__links {
  display: flex;
  gap: 4px;
  margin-left: auto;
}

.nav__link {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  padding: 8px 12px;
  border-radius: 999px;
  color: var(--ink-2);
  transition: color var(--t-fast), background-color var(--t-fast);
}

.nav__link:hover {
  color: var(--ink);
  background: rgba(238, 241, 245, 0.06);
}

.nav__idx {
  font-size: 10px;
  color: var(--signal);
}

.nav__cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 38px;
  padding: 0 16px;
  border-radius: 999px;
  border: 1px solid rgba(212, 255, 63, 0.35);
  background: var(--signal-soft);
  color: var(--signal);
  transition: background-color var(--t-fast), color var(--t-fast);
}

.nav__cta:hover {
  background: var(--signal);
  color: var(--on-accent);
}

.nav__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  animation: dot 2s ease-in-out infinite;
}

@keyframes dot {
  50% {
    opacity: 0.3;
  }
}

.nav__burger {
  display: none;
  margin-left: auto;
  width: 44px;
  height: 44px;
  border-radius: 999px;
  border: 1px solid var(--line-strong);
  background: transparent;
  cursor: pointer;
  position: relative;
}

.nav__burger span {
  position: absolute;
  left: 13px;
  right: 13px;
  height: 1.5px;
  background: var(--ink);
  transition: transform 500ms var(--ease);
}

.nav__burger span:first-child {
  transform: translateY(-4px);
}

.nav__burger span:last-child {
  transform: translateY(4px);
}

.nav__burger[aria-expanded='true'] span:first-child {
  transform: rotate(45deg);
}

.nav__burger[aria-expanded='true'] span:last-child {
  transform: rotate(-45deg);
}

.menu {
  position: fixed;
  inset: var(--nav-h) 0 0;
  background: var(--paper);
  clip-path: inset(0 0 100% 0);
  transition: clip-path 700ms var(--ease-io);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding-block: 32px;
}

.menu.is-open {
  clip-path: inset(0 0 0 0);
}

.menu__links {
  display: grid;
}

.menu__link {
  display: flex;
  align-items: baseline;
  gap: 14px;
  font-size: clamp(40px, 12vw, 64px);
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1.15;
  border-bottom: 1px solid var(--line);
  padding-block: 6px;
  transform: translateY(30px);
  opacity: 0;
  transition: transform 700ms var(--ease), opacity 700ms var(--ease);
  transition-delay: calc(var(--i) * 60ms + 150ms);
}

.menu__link .mono {
  font-size: 12px;
  color: var(--signal);
}

.menu.is-open .menu__link {
  transform: none;
  opacity: 1;
}

.menu__foot {
  color: var(--ink-3);
}

@media (min-width: 961px) {
  .menu {
    display: none;
  }
}

@media (max-width: 960px) {
  .nav__links,
  .nav__cta {
    display: none;
  }

  .nav__burger {
    display: block;
  }
}
</style>
