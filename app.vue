<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
import { profile, socialLinks } from '~/data/portfolio'

const { siteUrl } = useRuntimeConfig().public

const title = 'Fidiniaina Ratsimanohatra · Développeur web et automatisation'
const description =
  'Développeur web à Antananarivo. Applications Vue/Nuxt et Node.js, sites WordPress et workflows n8n ou Puppeteer qui remplacent la saisie manuelle. Disponible en freelance et en CDI.'

useSeoMeta({
  title,
  description,
  author: profile.name,
  ogType: 'website',
  ogLocale: 'fr_FR',
  ogSiteName: profile.name,
  ogTitle: title,
  ogDescription: description,
  ogUrl: `${siteUrl}/`,
  ogImage: `${siteUrl}/og.png`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'Fidiniaina Ratsimanohatra, développeur web et automatisation',
  twitterCard: 'summary_large_image',
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: `${siteUrl}/og.png`,
  robots: 'index, follow',
})

useHead({
  script: [
    {
      // turns on scroll reveals only when JS runs, so content is never hidden without it
      innerHTML: "document.documentElement.classList.add('js')",
      tagPosition: 'head',
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: profile.name,
        jobTitle: 'Développeur web et automatisation',
        url: `${siteUrl}/`,
        image: `${siteUrl}/img/graduate-800.webp`,
        email: `mailto:${profile.email}`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Antananarivo',
          addressCountry: 'MG',
        },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'E.S.M.I.A' },
        knowsAbout: ['Vue.js', 'Nuxt', 'Node.js', 'WordPress', 'n8n', 'Puppeteer', 'Automatisation', 'API REST'],
        sameAs: socialLinks.map((s) => s.href),
      }),
    },
  ],
})
</script>
