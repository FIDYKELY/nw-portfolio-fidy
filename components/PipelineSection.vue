<template>
  <section id="methode" class="pipe" data-pipe>
    <div class="pipe__sticky">
      <div class="page pipe__head">
        <p class="eyebrow"><span class="eyebrow__dot" aria-hidden="true" /><span class="eyebrow__fn">03</span> méthode</p>
        <h2 class="section-title" data-split>Du premier prompt à la production.</h2>
        <div class="pipe__rail" aria-hidden="true">
          <span class="pipe__rail-fill" data-pipe-fill />
          <span v-for="(s, i) in pipeline" :key="s.key" class="pipe__stop" :style="{ left: `${(i / (pipeline.length - 1)) * 100}%` }" data-pipe-stop>
            <span class="pipe__stop-label mono">{{ s.key }}</span>
          </span>
        </div>
      </div>

      <ol class="pipe__track" data-pipe-track>
        <li v-for="(s, i) in pipeline" :key="s.key" class="step" data-pipe-step>
          <span class="step__num" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
          <div class="step__body">
            <h3 class="step__title">{{ s.title }}</h3>
            <p class="step__text">{{ s.body }}</p>
            <p class="step__out mono"><span>→</span> {{ s.out }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup lang="ts">
import { pipeline } from '~/data/portfolio'
</script>

<style scoped>
.pipe {
  position: relative;
  padding-block: clamp(96px, 12vw, 160px) 0;
  overflow: hidden;
}

.pipe__sticky {
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(40px, 6vh, 72px);
  padding-block: 24px 64px;
}

.pipe__head .section-title {
  max-width: 18ch;
  margin-bottom: 48px;
}

.pipe__rail {
  position: relative;
  height: 1px;
  background: var(--line-strong);
  margin-inline: 6px;
}

.pipe__rail-fill {
  position: absolute;
  inset: 0;
  background: var(--signal);
  box-shadow: 0 0 12px var(--signal);
  transform-origin: left;
  transform: scaleX(0);
}

.pipe__stop {
  position: absolute;
  top: 50%;
  width: 11px;
  height: 11px;
  margin: -5.5px 0 0 -5.5px;
  border-radius: 50%;
  background: var(--paper);
  border: 1px solid var(--line-strong);
  transition: background-color 400ms var(--ease), border-color 400ms var(--ease), box-shadow 400ms;
}

.pipe__stop.is-on {
  background: var(--signal);
  border-color: var(--signal);
  box-shadow: 0 0 0 5px var(--signal-soft);
}

.pipe__stop-label {
  position: absolute;
  top: 18px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 11px;
  color: var(--ink-3);
  white-space: nowrap;
  transition: color 400ms;
}

.pipe__stop.is-on .pipe__stop-label {
  color: var(--ink);
}

.pipe__stop:first-child .pipe__stop-label {
  left: 0;
  transform: none;
}

.pipe__stop:last-child .pipe__stop-label {
  left: auto;
  right: 0;
  transform: none;
}

.pipe__track {
  display: flex;
  gap: 16px;
  margin: 0;
  padding: 0 0 0 max(32px, calc((100vw - 1320px) / 2));
  list-style: none;
  width: max-content;
  will-change: transform;
}

.step {
  position: relative;
  width: clamp(300px, 34vw, 480px);
  min-height: 340px;
  padding: 32px;
  border: 1px solid var(--line);
  border-radius: var(--r-xl);
  background: var(--paper-2);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  transition: border-color 500ms var(--ease);
}

.step.is-on {
  border-color: rgba(212, 255, 63, 0.35);
}

.step__num {
  font-size: clamp(96px, 11vw, 168px);
  font-weight: 700;
  letter-spacing: -0.06em;
  line-height: 0.8;
  color: transparent;
  -webkit-text-stroke: 1px var(--line-strong);
  transition: -webkit-text-stroke-color 500ms var(--ease), color 500ms;
}

.step.is-on .step__num {
  -webkit-text-stroke-color: var(--signal);
}

.step__title {
  font-size: clamp(28px, 2.6vw, 38px);
  letter-spacing: -0.04em;
  margin-bottom: 12px;
}

.step__text {
  color: var(--ink-2);
  font-size: 16px;
  line-height: 1.6;
  margin-bottom: 20px;
}

.step__out {
  color: var(--signal);
  font-size: 12.5px;
}

.step__out span {
  margin-right: 4px;
}

/* sans défilement horizontal (mobile, mouvement réduit) : une pile verticale */
@media (max-width: 900px) {
  .pipe {
    padding-bottom: clamp(64px, 12vw, 120px);
  }

  .pipe__sticky {
    min-height: 0;
  }

  .pipe__rail {
    display: none;
  }

  .pipe__head .section-title {
    margin-bottom: 0;
  }

  .pipe__track {
    width: var(--page);
    margin-inline: auto;
    padding: 0;
    flex-direction: column;
  }

  .step {
    width: 100%;
    min-height: 0;
    gap: 24px;
    padding: 24px;
  }

  .step__num {
    font-size: 72px;
    -webkit-text-stroke-color: var(--signal);
  }
}

@media (prefers-reduced-motion: reduce) and (min-width: 901px) {
  .pipe__track {
    width: var(--page);
    margin-inline: auto;
    padding: 0;
    flex-wrap: wrap;
  }

  .step {
    width: calc((100% - 32px) / 3);
  }
}
</style>
