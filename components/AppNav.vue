<template>
  <header class="nav theme-night" :class="{ 'nav--scrolled': scrolled }">
    <div class="page nav__inner">
      <a href="#top" class="nav__brand" @click="menuOpen = false">
        <span class="nav__mark" aria-hidden="true">
          <svg viewBox="0 0 20 20" width="20" height="20">
            <circle cx="4" cy="10" r="3" fill="none" stroke="currentColor" stroke-width="1.5" />
            <path d="M7 10h6" stroke="currentColor" stroke-width="1.5" />
            <circle cx="16" cy="10" r="3" fill="currentColor" />
          </svg>
        </span>
        <span>Fidiniaina R.</span>
      </a>

      <nav class="nav__links" aria-label="Navigation principale">
        <a
          v-for="item in items"
          :key="item.id"
          :href="`#${item.id}`"
          class="nav__link"
          :aria-current="active === item.id ? 'true' : undefined"
        >
          {{ item.label }}
        </a>
      </nav>

      <a href="#contact" class="btn btn--primary btn--sm nav__cta" data-magnetic>Me contacter</a>

      <button
        type="button"
        class="nav__toggle"
        :aria-expanded="menuOpen"
        aria-controls="mobile-menu"
        :aria-label="menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
        @click="menuOpen = !menuOpen"
      >
        <X v-if="menuOpen" :size="20" :stroke-width="1.5" aria-hidden="true" />
        <Menu v-else :size="20" :stroke-width="1.5" aria-hidden="true" />
      </button>
    </div>

    <Transition name="menu">
      <nav v-if="menuOpen" id="mobile-menu" class="nav__mobile" aria-label="Navigation mobile">
        <a
          v-for="item in items"
          :key="item.id"
          :href="`#${item.id}`"
          class="nav__mobile-link"
          @click="menuOpen = false"
        >
          {{ item.label }}
        </a>
        <a href="#contact" class="btn btn--primary nav__mobile-cta" @click="menuOpen = false">
          Me contacter
        </a>
      </nav>
    </Transition>
  </header>
</template>

<script setup lang="ts">
import { Menu, X } from 'lucide-vue-next'

const items = [
  { id: 'projets', label: 'Projets' },
  { id: 'services', label: 'Services' },
  { id: 'parcours', label: 'Parcours' },
  { id: 'competences', label: 'Compétences' },
]

const scrolled = ref(false)
const menuOpen = ref(false)
const active = ref('')

onMounted(() => {
  const onScroll = () => {
    scrolled.value = window.scrollY > 8
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()

  const sections = ['top', ...items.map((i) => i.id)]
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => !!el)

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) active.value = entry.target.id === 'top' ? '' : entry.target.id
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  sections.forEach((s) => observer.observe(s))

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') menuOpen.value = false
  }
  window.addEventListener('keydown', onKey)

  onUnmounted(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('keydown', onKey)
    observer.disconnect()
  })
})
</script>

<style scoped>
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: var(--nav-h);
  background: rgba(21, 16, 13, 0.92);
  backdrop-filter: saturate(1.2) blur(12px);
  -webkit-backdrop-filter: saturate(1.2) blur(12px);
  border-bottom: 1px solid transparent;
  transition: border-color var(--t-fast) var(--ease);
}

.nav--scrolled {
  border-bottom-color: var(--line);
}

.nav__inner {
  height: 100%;
  display: flex;
  align-items: center;
  gap: 32px;
}

.nav__brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -0.01em;
  text-decoration: none;
  color: var(--ink);
}

.nav__mark {
  display: inline-flex;
  color: var(--accent);
}

.nav__links {
  display: flex;
  gap: 4px;
  margin-left: auto;
}

.nav__link {
  position: relative;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 15px;
  color: var(--ink-2);
  text-decoration: none;
  transition: color var(--t-fast) var(--ease), background-color var(--t-fast) var(--ease);
}

.nav__link:hover {
  color: var(--ink);
  background: var(--paper-2);
}

.nav__link[aria-current='true'] {
  color: var(--ink);
}

.nav__link[aria-current='true']::after {
  content: '';
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 2px;
  height: 1.5px;
  background: var(--accent);
}

.nav__toggle {
  display: none;
  margin-left: auto;
  width: 44px;
  height: 44px;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--line-strong);
  border-radius: var(--r-md);
  background: var(--card);
  color: var(--ink);
  cursor: pointer;
}

.nav__mobile {
  position: absolute;
  top: var(--nav-h);
  left: 0;
  right: 0;
  display: grid;
  gap: 4px;
  padding: 16px 20px 24px;
  background: var(--paper);
  border-bottom: 1px solid var(--line);
}

.nav__mobile-link {
  padding: 12px 0;
  font-size: 20px;
  font-weight: 500;
  color: var(--ink);
  text-decoration: none;
  border-bottom: 1px solid var(--line);
}

.nav__mobile-cta {
  margin-top: 16px;
}

.menu-enter-active,
.menu-leave-active {
  transition:
    opacity 200ms var(--ease),
    transform 200ms var(--ease);
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (max-width: 860px) {
  .nav__links,
  .nav__cta {
    display: none;
  }

  .nav__toggle {
    display: inline-flex;
  }
}
</style>
