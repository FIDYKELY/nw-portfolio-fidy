<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
import { profile, socialLinks } from '~/data/portfolio'

const { siteUrl } = useRuntimeConfig().public

const title = 'Fidiniaina Ratsimanohatra · Développeur senior IA et automatisation'
const description =
  'Développeur senior IA et automatisation à Antananarivo. Agents et assistants LLM, transcription d’appels en direct, workflows n8n et robots web, branchés sur vos outils et en production.'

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
  ogImageAlt: 'Fidiniaina Ratsimanohatra, développeur senior IA et automatisation',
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
        jobTitle: 'Développeur senior IA et automatisation',
        url: `${siteUrl}/`,
        image: `${siteUrl}/img/graduate-800.webp`,
        email: `mailto:${profile.email}`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Antananarivo',
          addressCountry: 'MG',
        },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'E.S.M.I.A' },
        knowsAbout: ['Agents IA', 'LLM', 'Speech-to-text', 'n8n', 'Puppeteer', 'Automatisation', 'Laravel', 'Node.js', 'Vue.js', 'Nuxt'],
        sameAs: socialLinks.map((s) => s.href),
      }),
    },
  ],
})
</script>
