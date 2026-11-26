export const profile = {
  name: 'Fidiniaina Ratsimanohatra',
  shortName: 'Fidiniaina R.',
  role: 'Développeur web et automatisation',
  city: 'Antananarivo, Madagascar',
  timezone: 'UTC+3',
  email: 'fidy.ratsimanohatra@gmail.com',
  /** Lien vers le CV en PDF (ex. '/cv-fidiniaina-ratsimanohatra.pdf'). Laisser vide tant qu'il n'existe pas. */
  cvUrl: '',
}

export const socialLinks = [
  { label: 'LinkedIn', handle: 'fidy-niaina', href: 'https://www.linkedin.com/in/fidy-niaina-107273319/' },
  { label: 'GitHub', handle: 'FIDYKELY', href: 'https://github.com/FIDYKELY' },
]

/** Faits vérifiables, tirés des projets et du parcours. */
export const facts: { count?: number; value?: string; suffix?: string; label: string }[] = [
  { count: 100, suffix: '+', label: 'champs remplis par robot sur France-Visas, pour chaque demande Visalog' },
  { count: 2, label: "plateformes que j'ai construites et qui tournent en production" },
  { count: 4, label: 'expériences : 3 postes en entreprise et 2 ans en freelance' },
  { value: 'Bac+5', label: "Master 2 MIAGE à l'E.S.M.I.A, promotion 2025" },
]

export const services = [
  {
    num: '01',
    title: 'Application web sur mesure',
    body: 'Un espace client, un back-office ou un outil interne. Interface Vue ou Nuxt rapide, API Node.js et Express propre, mise en ligne et documentée.',
    deliverables: ['Interface Vue / Nuxt', 'API REST Node.js', 'Paiement Stripe', 'Déploiement'],
    proof: 'Boutique e-commerce, Sunny Pool',
  },
  {
    num: '02',
    title: 'Site WordPress et e-commerce',
    body: 'Un site vitrine ou une boutique que vous modifiez vous-même. Quand l\'existant ne suffit pas, j\'écris l\'extension : types de contenu, hooks, écrans d\'administration.',
    deliverables: ['WordPress / Elementor', 'WooCommerce', 'Magento 2', 'Plugins sur mesure'],
    proof: 'MNACOM, back-office Visalog',
  },
  {
    num: '03',
    title: 'Automatisation et intégrations',
    body: 'Les tâches que quelqu\'un refait chaque jour à la main deviennent un workflow : formulaires remplis par robot, emails envoyés, données poussées dans le CRM.',
    deliverables: ['Workflows n8n', 'Robots Puppeteer', 'OpenAI', 'Webhooks et API'],
    proof: 'Visalog, scrapHunter',
  },
]

export const processSteps = [
  { title: 'Cadrage', body: 'On liste ce qui doit changer, les contraintes et la façon de mesurer que c\'est réussi.' },
  { title: 'Architecture', body: 'Choix de la stack, maquettes et schéma des flux à automatiser, validés avec vous.' },
  { title: 'Développement', body: 'Des itérations courtes avec une version en ligne à tester à chaque étape.' },
  { title: 'Mise en ligne', body: 'Déploiement, documentation, prise en main et suivi après livraison.' },
]

export const experiences = [
  {
    company: 'SMART DEV',
    title: 'Développeur web et automatisation',
    period: 'sept. 2025 – juin 2026',
    tasks: [
      'Plugins WordPress écrits de zéro : types de contenu, hooks, écrans d\'administration, API',
      'Refontes WordPress / Elementor avec migration, sécurisation et gain de performance',
      'Agents et assistants d\'automatisation orchestrés dans n8n, avec OpenAI',
      'Plateforme de scraping Puppeteer : sessions, parsing et export structuré',
    ],
    tech: ['WordPress', 'PHP', 'n8n', 'Puppeteer', 'OpenAI', 'Git'],
  },
  {
    company: 'L\'Atout Service',
    title: 'Développeur Magento',
    period: 'déc. 2024 – févr. 2025',
    tasks: [
      'Fonctionnalités e-commerce et modules sur mesure pour Magento 2',
      'Correction de bugs et optimisation des performances, back et front',
    ],
    tech: ['Magento 2', 'PHP', 'MySQL', 'JavaScript'],
  },
  {
    company: 'Profily',
    title: 'Développeur JavaScript Vue / Node',
    period: 'janv. 2024 – mars 2024',
    tasks: [
      'Interfaces Vue.js responsives intégrées depuis les maquettes',
      'API REST avec Node.js et Express',
    ],
    tech: ['Vue.js', 'Node.js', 'Express'],
  },
  {
    company: 'Freelance',
    title: 'Annotateur de données pour l\'IA',
    period: 'juin 2019 – sept. 2021',
    tasks: [
      'Annotation d\'images 2D et de nuages de points LiDAR 3D pour la conduite autonome',
      'Contrôle qualité des jeux de données d\'entraînement',
    ],
    tech: ['LiDAR 3D', 'Vision par ordinateur'],
  },
]

export const education = [
  { title: 'Master 2 MIAGE', school: 'E.S.M.I.A', period: '2024 – 2025' },
  { title: 'Master 1 MIAGE', school: 'E.S.M.I.A', period: '2022 – 2023' },
  { title: 'Licence Informatique, Risques et Décision', school: 'E.S.M.I.A', period: '2018 – 2021' },
]

export const stack = [
  { group: 'Frontend', items: ['Vue.js', 'Nuxt', 'JavaScript', 'TypeScript', 'HTML / CSS', 'Tailwind', 'Vuetify'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'PHP', 'Symfony', 'Python', 'MySQL', 'PostgreSQL'] },
  { group: 'CMS et e-commerce', items: ['WordPress', 'Elementor', 'WooCommerce', 'Magento 2'] },
  { group: 'Automatisation', items: ['n8n', 'Puppeteer', 'OpenAI API', 'Webhooks', 'API REST'] },
  { group: 'Outils', items: ['Git / GitHub', 'Docker', 'Postman', 'VS Code'] },
]
