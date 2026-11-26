<template>
  <footer class="footer">
    <div class="page footer__inner">
      <p class="footer__name">{{ profile.name }}</p>
      <p class="footer__meta">{{ profile.role }} · {{ profile.city }}</p>
      <nav class="footer__links" aria-label="Liens externes">
        <a :href="`mailto:${profile.email}`">Email</a>
        <a v-for="s in socialLinks" :key="s.href" :href="s.href" target="_blank" rel="noopener">{{ s.label }}</a>
        <a href="https://github.com/FIDYKELY/nw-portfolio-fidy" target="_blank" rel="noopener">Code du site</a>
      </nav>
      <p class="footer__copy mono">© {{ year }} · Nuxt, hébergé sur Vercel</p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { profile, socialLinks } from '~/data/portfolio'

const year = new Date().getFullYear()
</script>

<style scoped>
.footer {
  background: var(--night);
  color: var(--night-ink);
  padding-block: 48px;
}

.footer__inner {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 8px 32px;
  align-items: baseline;
}

.footer__name {
  font-size: 17px;
  font-weight: 500;
}

.footer__meta {
  grid-column: 1;
  font-size: 14px;
  color: var(--night-ink-2);
}

.footer__links {
  grid-column: 2;
  grid-row: 1 / span 2;
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
  align-self: center;
}

.footer__links a {
  font-size: 14px;
  color: var(--night-ink-2);
  text-decoration: none;
  transition: color var(--t-fast) var(--ease);
}

.footer__links a:hover {
  color: var(--night-ink);
}

.footer__links a:focus-visible {
  outline-color: var(--accent-night);
}

.footer__copy {
  grid-column: 1 / -1;
  margin-top: 32px;
  padding-top: 20px;
  border-top: 1px solid var(--night-line);
  font-size: 12px;
  color: var(--night-ink-3);
}

@media (max-width: 720px) {
  .footer__inner {
    grid-template-columns: 1fr;
  }

  .footer__links {
    grid-column: 1;
    grid-row: auto;
    margin-top: 16px;
  }
}
</style>
