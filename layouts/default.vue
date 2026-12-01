<template>
  <div class="shell">
    <a href="#main" class="skip-link">Aller au contenu</a>
    <AppNav />
    <main id="main" tabindex="-1">
      <slot />
    </main>
    <SiteFooter />
    <div class="grain" aria-hidden="true" />
  </div>
</template>
