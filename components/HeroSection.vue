<template>
  <section id="top" class="hero">
    <div class="page hero__grid">
      <div class="hero__copy">
        <p class="hero__status">
          <span class="hero__status-dot" aria-hidden="true" />
          Disponible pour des missions freelance et un poste en CDI
        </p>

        <h1 class="hero__title">
          Je construis votre site, puis j'automatise le travail autour
        </h1>

        <p class="hero__lead">
          Je suis Fidiniaina Ratsimanohatra, développeur web à Antananarivo. Je crée des applications
          Vue, Nuxt et Node.js, des sites WordPress, et des workflows n8n et Puppeteer qui remplissent
          les formulaires, envoient les emails et alimentent votre CRM à votre place.
        </p>

        <div class="hero__actions">
          <a href="#projets" class="btn btn--primary">
            Voir les projets
            <ArrowDown :size="16" :stroke-width="1.5" aria-hidden="true" />
          </a>
          <a href="#contact" class="btn btn--secondary">Me contacter</a>
        </div>
      </div>

      <PipelineCard class="hero__visual" />
    </div>

    <div class="page">
      <dl class="facts">
        <div v-for="f in facts" :key="f.label" class="facts__item">
          <dt class="facts__value">{{ f.value }}</dt>
          <dd class="facts__label">{{ f.label }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ArrowDown } from 'lucide-vue-next'
import { facts } from '~/data/portfolio'
</script>

<style scoped>
.hero {
  padding-top: 80px;
  padding-bottom: 64px;
}

.hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
  gap: 64px;
  align-items: center;
}

.hero__status {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 28px;
  font-size: 14px;
  color: var(--ink-2);
}

.hero__status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ok);
  box-shadow: 0 0 0 3px rgba(63, 143, 99, 0.16);
}

.hero__title {
  font-size: clamp(40px, 5vw, 64px);
  line-height: 1.03;
  letter-spacing: -0.035em;
  font-weight: 500;
  text-wrap: balance;
  margin-bottom: 24px;
}

.hero__lead {
  max-width: 36rem;
  font-size: 18px;
  line-height: 29px;
  color: var(--ink-2);
  text-wrap: pretty;
  margin-bottom: 36px;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.facts {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin: 80px 0 0;
  border-top: 1px solid var(--line);
}

.facts__item {
  padding: 24px 24px 0 0;
}

.facts__item + .facts__item {
  padding-left: 24px;
  border-left: 1px solid var(--line);
}

.facts__value {
  font-size: 32px;
  line-height: 1;
  font-weight: 500;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  margin-bottom: 10px;
}

.facts__label {
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  color: var(--ink-3);
  max-width: 15rem;
}

@media (max-width: 1023px) {
  .hero {
    padding-top: 48px;
  }

  .hero__grid {
    grid-template-columns: 1fr;
    gap: 48px;
  }

  .facts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    margin-top: 56px;
  }

  .facts__item:nth-child(3) {
    padding-left: 0;
    border-left: 0;
  }

  .facts__item:nth-child(n + 3) {
    padding-top: 24px;
    margin-top: 24px;
    border-top: 1px solid var(--line);
  }
}

@media (max-width: 520px) {
  .hero__title {
    font-size: 38px;
    line-height: 1.06;
  }

  .hero__lead {
    font-size: 17px;
    line-height: 27px;
  }

  .hero__actions .btn {
    flex: 1 1 auto;
  }

  .facts__value {
    font-size: 28px;
  }
}
</style>
