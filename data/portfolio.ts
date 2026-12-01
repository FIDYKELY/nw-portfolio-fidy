export const profile = {
  name: 'Fidiniaina Ratsimanohatra',
  shortName: 'Fidiniaina R.',
  role: 'Développeur senior IA et automatisation',
  city: 'Antananarivo, Madagascar',
  timezone: 'UTC+3',
  email: 'fidy.ratsimanohatra@gmail.com',
  /** Lien vers le CV en PDF (ex. '/cv-fidiniaina-ratsimanohatra.pdf'). Laisser vide tant qu'il n'existe pas. */
  cvUrl: '',
}

export const socialLinks = [
  { label: 'LinkedIn', handle: 'Ratsimanohatra Fidiniaina', href: 'https://www.linkedin.com/in/ratsimanohatra-fidiniaina-2913b8212/' },
  { label: 'GitHub', handle: 'FIDYKELY', href: 'https://github.com/FIDYKELY' },
]

/**
 * Scénarios joués en boucle par le hero : chaque étape allume un nœud du graphe
 * (0 déclencheur, 1 perception, 2 modèle, 3 outils, 4 sortie) et écrit une ligne de trace.
 */
export interface RunStep { node: 0 | 1 | 2 | 3 | 4; fn: string; detail: string; ms: number }
export interface Run { name: string; nodes: [string, string, string, string, string]; steps: RunStep[]; result: string }

export const runs: Run[] = [
  {
    name: 'appel-entrant',
    nodes: ['Appel', 'Transcription', 'LLM', 'CRM', 'Ticket'],
    steps: [
      { node: 0, fn: 'telephony.call', detail: 'appel entrant · 00:42', ms: 520 },
      { node: 1, fn: 'stt.stream', detail: '“fuite sous l’évier, urgent ce soir”', ms: 900 },
      { node: 2, fn: 'llm.classify', detail: 'plomberie · priorité P2 · confiance 0.94', ms: 820 },
      { node: 3, fn: 'crm.dispatch', detail: '3 artisans dispo à < 8 km', ms: 640 },
      { node: 4, fn: 'ticket.create', detail: 'ticket #4812 ouvert, artisan prévenu', ms: 560 },
    ],
    result: '1.9 s · 0 saisie manuelle',
  },
  {
    name: 'demande-visa',
    nodes: ['Formulaire', 'Analyse', 'LLM', 'Robot', 'Dossier'],
    steps: [
      { node: 0, fn: 'webhook.received', detail: 'demande Schengen · famille de 3', ms: 480 },
      { node: 1, fn: 'profile.parse', detail: 'passeports, revenus, hébergement', ms: 760 },
      { node: 2, fn: 'llm.generate', detail: 'lettre de motivation + checklist', ms: 980 },
      { node: 3, fn: 'puppeteer.fill', detail: '100+ champs France-Visas · 6 étapes', ms: 900 },
      { node: 4, fn: 'mail.send', detail: 'dossier complet envoyé au client', ms: 520 },
    ],
    result: 'dossier prêt · 0 ressaisie',
  },
  {
    name: 'prospection',
    nodes: ['Cible', 'Scraping', 'Scoring', 'Enrichir', 'HubSpot'],
    steps: [
      { node: 0, fn: 'job.start', detail: '“plombiers · Lyon · 10+ salariés”', ms: 460 },
      { node: 1, fn: 'scrape.multi', detail: '212 entreprises sur 4 sources', ms: 880 },
      { node: 2, fn: 'llm.score', detail: 'notées de A à D selon le profil cible', ms: 820 },
      { node: 3, fn: 'enrich.contacts', detail: 'emails et téléphones vérifiés', ms: 700 },
      { node: 4, fn: 'hubspot.sync', detail: '38 leads A poussés dans le CRM', ms: 540 },
    ],
    result: '38 leads qualifiés',
  },
  {
    name: 'analyse-eau',
    nodes: ['Photo', 'Vision', 'LLM', 'Météo', 'Conseil'],
    steps: [
      { node: 0, fn: 'upload.image', detail: 'bandelette de test · 1.2 Mo', ms: 460 },
      { node: 1, fn: 'vision.read', detail: 'pH 7.8 · chlore 0.4 mg/L', ms: 860 },
      { node: 2, fn: 'llm.reason', detail: 'pH trop haut, chlore trop bas', ms: 800 },
      { node: 3, fn: 'weather.get', detail: '31 °C et soleil demain', ms: 520 },
      { node: 4, fn: 'assistant.reply', detail: '“250 ml de pH−, puis chlore choc ce soir”', ms: 600 },
    ],
    result: 'réponse en 2.6 s',
  },
]

/** Faits vérifiables, tirés des projets et du parcours. */
export const facts: { count?: number; value?: string; suffix?: string; label: string }[] = [
  { count: 100, suffix: '+', label: 'champs officiels remplis par robot pour chaque demande Visalog' },
  { count: 3, label: 'plateformes IA et automatisation que j’ai construites et qui tournent en production' },
  { count: 7, suffix: ' ans', label: 'au contact de l’IA, de l’annotation LiDAR aux agents LLM' },
  { value: 'Bac+5', label: 'Master 2 MIAGE à l’E.S.M.I.A, promotion 2025' },
]

/** Ce que je construis : chaque carte porte une petite démo animée (`demo`). */
export const capabilities = [
  {
    num: '01',
    demo: 'agent',
    title: 'Agents et assistants IA',
    body: 'Des assistants qui comprennent une demande, choisissent le bon outil et agissent : chercher un dossier, créer un ticket, répondre au client. Avec des garde-fous et des logs pour savoir pourquoi ils ont fait quoi.',
    tags: ['Tool calling', 'OpenAI', 'Claude', 'Mistral', 'Garde-fous'],
  },
  {
    num: '02',
    demo: 'voice',
    title: 'Voix et transcription en direct',
    body: 'Les appels sont transcrits pendant qu’ils ont lieu. Le modèle résume, détecte l’urgence et souffle au téléconseiller la prochaine question à poser.',
    tags: ['Speech-to-text', 'Streaming', 'Analyse d’appels', 'Aide au télépro'],
  },
  {
    num: '03',
    demo: 'flow',
    title: 'Automatisations n8n',
    body: 'Les tâches refaites chaque jour à la main deviennent des workflows : webhooks, emails, documents générés, données poussées dans le CRM. Avec reprise sur erreur et alertes.',
    tags: ['n8n', 'Webhooks', 'API REST', 'Retry', 'Files d’attente'],
  },
  {
    num: '04',
    demo: 'robot',
    title: 'Robots web et données',
    body: 'Quand un site n’a pas d’API, un robot Puppeteer le remplit ou le lit à votre place. Les données sont nettoyées, notées par un modèle puis envoyées où il faut.',
    tags: ['Puppeteer', 'Scraping', 'Scoring LLM', 'HubSpot', 'Sheets'],
  },
]

/** De l'idée à la production : section défilant à l'horizontale. */
export const pipeline = [
  { key: 'cadrage', title: 'Cadrer', body: 'On part du geste répété ou de la décision à outiller, et de la façon de mesurer que c’est réussi.', out: 'cahier des cas · métriques' },
  { key: 'proto', title: 'Prototyper', body: 'Un premier agent ou workflow branché sur vos vraies données en quelques jours, pas en quelques mois.', out: 'démo sur données réelles' },
  { key: 'eval', title: 'Évaluer', body: 'Jeux de tests, comparaison de modèles et de prompts, coût par requête. On garde ce qui tient.', out: 'évals · coût · latence' },
  { key: 'prod', title: 'Mettre en production', body: 'API, files d’attente, reprise sur erreur, secrets. Branché au CRM, au téléphone ou à l’app mobile.', out: 'API · webhooks · jobs' },
  { key: 'obs', title: 'Observer', body: 'Logs de chaque appel au modèle, alertes, tableaux de bord. On voit ce que l’IA décide et on l’améliore.', out: 'traces · alertes · itérations' },
]

export const experiences = [
  {
    company: 'neWebcom',
    title: 'Développeur senior IA et automatisation',
    period: '2026 – aujourd’hui',
    current: true,
    tasks: [
      'Transcription des appels en direct et aide au téléconseiller pendant l’appel',
      'Analyse IA des appels sortants orchestrée dans n8n, résultats écrits dans le CRM',
      'Fournisseurs LLM centralisés dans le CRM pour l’assistant de l’application mobile',
      'API de l’application mobile des artisans et automatisation du dispatch',
    ],
    tech: ['Laravel', 'n8n', 'LLM', 'Speech-to-text', 'Vue', 'API mobile'],
  },
  {
    company: 'SMART DEV',
    title: 'Développeur web et automatisation',
    period: 'sept. 2025 – juin 2026',
    tasks: [
      'Agents et assistants orchestrés dans n8n avec OpenAI',
      'Plateforme de scraping Puppeteer : sessions, parsing, export structuré',
      'Plugins WordPress écrits de zéro : types de contenu, hooks, API',
    ],
    tech: ['n8n', 'OpenAI', 'Puppeteer', 'WordPress', 'PHP'],
  },
  {
    company: 'L’Atout Service',
    title: 'Développeur Magento',
    period: 'déc. 2024 – févr. 2025',
    tasks: ['Modules e-commerce sur mesure pour Magento 2', 'Optimisation des performances back et front'],
    tech: ['Magento 2', 'PHP', 'MySQL'],
  },
  {
    company: 'Profily',
    title: 'Développeur JavaScript Vue / Node',
    period: 'janv. 2024 – mars 2024',
    tasks: ['Interfaces Vue.js depuis les maquettes', 'API REST Node.js et Express'],
    tech: ['Vue.js', 'Node.js', 'Express'],
  },
  {
    company: 'Freelance',
    title: 'Annotateur de données pour l’IA',
    period: 'juin 2019 – sept. 2021',
    tasks: ['Annotation d’images 2D et de nuages de points LiDAR 3D pour la conduite autonome', 'Contrôle qualité des jeux d’entraînement'],
    tech: ['LiDAR 3D', 'Vision par ordinateur'],
  },
]

export const education = [
  { title: 'Master 2 MIAGE', school: 'E.S.M.I.A', period: '2024 – 2025' },
  { title: 'Licence Informatique, Risques et Décision', school: 'E.S.M.I.A', period: '2018 – 2021' },
]

export const stack = [
  { group: 'IA', items: ['OpenAI', 'Claude', 'Mistral', 'Tool calling', 'RAG', 'Speech-to-text', 'Vision'] },
  { group: 'Automatisation', items: ['n8n', 'Puppeteer', 'Webhooks', 'Files d’attente', 'Cron'] },
  { group: 'Backend', items: ['Laravel', 'PHP', 'Node.js', 'Express', 'Python', 'PostgreSQL', 'MySQL'] },
  { group: 'Frontend', items: ['Vue', 'Nuxt', 'TypeScript', 'Tailwind', 'Inertia'] },
  { group: 'Ops', items: ['Docker', 'Git', 'Vercel', 'Postman'] },
]

/** Mots qui défilent dans le bandeau entre deux sections. */
export const bandWords = ['agents IA', 'transcription en direct', 'n8n', 'tool calling', 'robots Puppeteer', 'pipelines LLM', 'scoring', 'webhooks', 'assistants vocaux', 'CRM']
