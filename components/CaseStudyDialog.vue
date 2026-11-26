<template>
  <dialog
    ref="dlg"
    class="cs"
    :aria-labelledby="study ? `cs-title-${study.slug}` : undefined"
    @close="onNativeClose"
    @click="onBackdrop"
  >
    <div v-if="study" class="cs__sheet">
      <header class="cs__head">
        <div class="cs__head-text">
          <p class="cs__kind mono">{{ study.kind }} · {{ study.status }}</p>
          <h2 :id="`cs-title-${study.slug}`" class="cs__title">{{ study.name }}</h2>
        </div>
        <button type="button" class="cs__close" aria-label="Fermer l'étude de cas" @click="close">
          <X :size="20" :stroke-width="1.5" aria-hidden="true" />
        </button>
      </header>

      <div class="cs__body">
        <section class="cs__intro">
          <p class="cs__summary">{{ study.description }}</p>
          <aside class="cs__aside">
            <div>
              <h3 class="cs__aside-title mono">Stack</h3>
              <ul class="tags">
                <li v-for="t in study.tags" :key="t">{{ t }}</li>
              </ul>
            </div>
            <div v-if="study.demo || study.github || study.repos" class="cs__aside-links">
              <h3 class="cs__aside-title mono">Liens</h3>
              <a v-if="study.demo" :href="study.demo" target="_blank" rel="noopener" class="text-link">
                Site en ligne <ArrowUpRight :size="14" :stroke-width="1.5" aria-hidden="true" />
              </a>
              <a v-if="study.github" :href="study.github" target="_blank" rel="noopener" class="text-link">
                Code source <ArrowUpRight :size="14" :stroke-width="1.5" aria-hidden="true" />
              </a>
              <a v-for="[label, href] in study.repos ?? []" :key="href" :href="href" target="_blank" rel="noopener" class="text-link">
                Code · {{ label }} <ArrowUpRight :size="14" :stroke-width="1.5" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </section>

        <section v-for="(d, di) in study.details" :key="d.title" class="cs__part">
          <div class="cs__part-text">
            <p class="cs__part-num mono">{{ String(di + 1).padStart(2, '0') }}</p>
            <h3 class="cs__part-title">{{ d.title }}</h3>
            <p class="cs__part-desc">{{ d.description }}</p>
            <ul v-if="d.features?.length" class="cs__features">
              <li v-for="f in d.features" :key="f">{{ f }}</li>
            </ul>
          </div>

          <div v-if="d.images?.length" class="cs__gallery">
            <a
              :href="d.images[shown(di)].src"
              target="_blank"
              rel="noopener"
              class="cs__shot"
              :aria-label="`Ouvrir la capture en grand : ${d.title}`"
            >
              <img
                :src="d.images[shown(di)].src.replace(/\.webp$/, '-800.webp')"
                :width="800"
                :height="Math.round((800 * d.images[shown(di)].h) / d.images[shown(di)].w)"
                :alt="`${study.name}, ${d.title} (capture ${shown(di) + 1} sur ${d.images.length})`"
                loading="lazy"
                decoding="async"
              />
            </a>
            <div v-if="d.images.length > 1" class="cs__thumbs" role="group" :aria-label="`Captures : ${d.title}`">
              <button
                v-for="(img, ii) in d.images"
                :key="img.src"
                type="button"
                class="cs__thumb"
                :aria-pressed="shown(di) === ii"
                :aria-label="`Capture ${ii + 1}`"
                @click="current[di] = ii"
              >
                <img :src="img.src.replace(/\.webp$/, '-800.webp')" alt="" width="96" height="60" loading="lazy" decoding="async" />
              </button>
            </div>
          </div>
        </section>

        <footer class="cs__foot">
          <p>Un projet du même genre en tête ?</p>
          <a href="#contact" class="btn btn--primary" @click="close">Parlons-en</a>
        </footer>
      </div>
    </div>
  </dialog>
</template>

<script setup lang="ts">
import { X, ArrowUpRight } from 'lucide-vue-next'
import { caseStudies } from '~/data/case-studies'

const props = defineProps<{ slug: string | null }>()
const emit = defineEmits<{ close: [] }>()

const dlg = ref<HTMLDialogElement | null>(null)
const study = computed(() => caseStudies.find((c) => c.slug === props.slug) ?? null)
const current = reactive<Record<number, number>>({})
const shown = (i: number) => current[i] ?? 0

watch(
  () => props.slug,
  async (slug) => {
    Object.keys(current).forEach((k) => delete current[Number(k)])
    await nextTick()
    const el = dlg.value
    if (!el) return
    if (slug && !el.open) {
      el.showModal()
      el.scrollTop = 0
      document.documentElement.style.overflow = 'hidden'
    } else if (!slug && el.open) {
      el.close()
    }
  },
)

function close() {
  dlg.value?.close()
}

function onNativeClose() {
  document.documentElement.style.overflow = ''
  emit('close')
}

function onBackdrop(e: MouseEvent) {
  // a click on the dialog element itself (outside the sheet) closes it
  if (e.target === dlg.value) close()
}
</script>

<style scoped>
.cs {
  width: min(1040px, calc(100% - 32px));
  max-width: none;
  max-height: calc(100dvh - 48px);
  margin: auto;
  padding: 0;
  border: 1px solid var(--line-strong);
  border-radius: var(--r-xl);
  background: var(--paper);
  color: var(--ink);
  overflow: auto;
  overscroll-behavior: contain;
  box-shadow: 0 32px 80px -24px rgba(31, 27, 22, 0.45);
}

.cs::backdrop {
  background: rgba(15, 11, 9, 0.7);
}

.cs[open] {
  animation: cs-in 300ms var(--ease);
}

@keyframes cs-in {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
}

.cs__head {
  position: sticky;
  top: 0;
  z-index: 2;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  padding: 24px 32px 20px;
  background: color-mix(in srgb, var(--paper) 92%, transparent);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--line);
}

.cs__kind {
  font-size: 12px;
  line-height: 16px;
  color: var(--ink-3);
  margin-bottom: 6px;
}

.cs__title {
  font-size: 28px;
  letter-spacing: -0.02em;
}

.cs__close {
  flex: none;
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border-radius: var(--r-md);
  border: 1px solid var(--line-strong);
  background: var(--card);
  color: var(--ink);
  cursor: pointer;
  transition: background-color var(--t-fast) var(--ease);
}

.cs__close:hover {
  background: var(--raised);
}

.cs__body {
  padding: 32px;
}

.cs__intro {
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr);
  gap: 40px;
  padding-bottom: 32px;
  border-bottom: 1px solid var(--line);
}

.cs__summary {
  font-size: 17px;
  line-height: 28px;
  color: var(--ink-2);
}

.cs__aside {
  display: grid;
  gap: 24px;
  align-content: start;
}

.cs__aside-title {
  font-size: 12px;
  line-height: 16px;
  font-weight: 400;
  color: var(--ink-3);
  margin-bottom: 10px;
}

.cs__aside-links {
  display: grid;
  gap: 8px;
  justify-items: start;
}

.cs__aside-links .cs__aside-title {
  margin-bottom: 2px;
}

.cs__part {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  gap: 40px;
  padding-block: 32px;
  border-bottom: 1px solid var(--line);
}

.cs__part-num {
  font-size: 12px;
  color: var(--accent-ink);
  margin-bottom: 8px;
}

.cs__part-title {
  font-size: 20px;
  letter-spacing: -0.01em;
  margin-bottom: 10px;
}

.cs__part-desc {
  font-size: 15px;
  line-height: 24px;
  color: var(--ink-2);
  margin-bottom: 16px;
}

.cs__features {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 8px;
}

.cs__features li {
  position: relative;
  padding-left: 18px;
  font-size: 14px;
  line-height: 21px;
}

.cs__features li::before {
  content: '';
  position: absolute;
  left: 2px;
  top: 8px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  border: 1.5px solid var(--accent);
}

.cs__gallery {
  align-self: start;
}

.cs__shot {
  display: block;
  border-radius: var(--r-md);
  overflow: hidden;
  border: 1px solid var(--line-strong);
  background: var(--paper-2);
}

.cs__shot img {
  width: 100%;
  height: auto;
}

.cs__thumbs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

.cs__thumb {
  width: 64px;
  height: 40px;
  padding: 0;
  border-radius: var(--r-sm);
  overflow: hidden;
  border: 1px solid var(--line-strong);
  background: var(--paper-2);
  cursor: pointer;
  opacity: 0.6;
  transition: opacity var(--t-fast) var(--ease), border-color var(--t-fast) var(--ease);
}

.cs__thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
}

.cs__thumb:hover {
  opacity: 1;
}

.cs__thumb[aria-pressed='true'] {
  opacity: 1;
  border-color: var(--accent);
  box-shadow: 0 0 0 1px var(--accent);
}

.cs__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  padding-top: 32px;
  font-size: 18px;
  font-weight: 500;
}

@media (max-width: 800px) {
  .cs {
    width: 100%;
    max-height: 100dvh;
    height: 100dvh;
    border-radius: 0;
    border: 0;
  }

  .cs__head {
    padding: 16px 20px;
  }

  .cs__title {
    font-size: 22px;
  }

  .cs__body {
    padding: 24px 20px;
  }

  .cs__intro,
  .cs__part {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}
</style>
