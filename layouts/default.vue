<template>
  <div class="shell">
    <a href="#main" class="skip-link">Aller au contenu</a>

    <!-- lens used by the liquid glass on Chromium: noise-driven displacement of the backdrop -->
    <svg class="sr-only" aria-hidden="true" focusable="false">
      <filter id="liquid-glass" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.008 0.014" numOctaves="2" seed="11" result="noise" />
        <feGaussianBlur in="noise" stdDeviation="3" result="soft" />
        <feDisplacementMap in="SourceGraphic" in2="soft" scale="64" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>

    <AppNav />
    <main id="main">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>

<script setup lang="ts">
useLiquidGlass()
</script>
