export interface CaseImage { src: string; w: number; h: number }

export interface CaseDetail {
  title: string
  description: string
  features?: string[]
  images?: CaseImage[]
}

export interface CaseStudy {
  slug: string
  name: string
  kind: string
  status: string
  summary: string
  highlights: string[]
  cover: CaseImage
  description: string
  tags: string[]
  github?: string
  demo?: string
  repos?: [string, string][]
  details: CaseDetail[]
}

export const caseStudies: CaseStudy[] = [
  {
    "slug": "visalog",
    "name": "Visalog",
    "kind": "Agent IA · robots web · n8n",
    "cover": {
      "src": "/img/landing-page-visalog.webp",
      "w": 1600,
      "h": 877
    },
    "status": "En ligne",
    "summary": "Une plateforme qui prépare les demandes de visa Schengen depuis l'Algérie : le client remplit un seul formulaire, des robots remplissent les sites officiels à sa place.",
    "highlights": [
      "100+ champs remplis automatiquement sur France-Visas, en 6 étapes",
      "Prise de rendez-vous Capago automatisée dans 4 centres de dépôt",
      "Lettres de motivation et checklists générées par OpenAI depuis le profil"
    ],
    "description": "Plateforme web complète qui automatise et simplifie les demandes de visa Schengen pour la France depuis l'Algérie. Système d'automatisation intelligent qui remplit les formulaires officiels (France-Visas, Capago), analyse les profils par IA, génère les documents requis et gère le processus de bout en bout.",
    "tags": [
      "WordPress",
      "Puppeteer",
      "n8n",
      "REST API",
      "MySQL",
      "PHP",
      "JavaScript"
          ],
    "demo": "https://visalog.dz/",
    "details": [
      {
        "title": "Formulaire de demande en plusieurs étapes",
        "description": "Interface utilisateur intuitive en 3 étapes qui collecte toutes les informations nécessaires : données personnelles, situation professionnelle, projet de voyage, hébergement et financement.",
        "features": [
          "Formulaire dynamique avec validation en temps réel",
          "Upload de documents (passeport, photos, justificatifs)",
          "Sauvegarde automatique du brouillon",
          "Calcul automatique de l'âge et adaptation du formulaire (mineurs/majeurs)",
          "Gestion des demandes groupées (famille)",
          "Sélection intelligente du type de visa (court/long séjour)",
          "Responsive design pour mobile et desktop"
        ],
        "images": [
          {
            "src": "/img/etape-1-visalog.webp",
            "w": 1600,
            "h": 846
          },
          {
            "src": "/img/etape-2-visalog.webp",
            "w": 1600,
            "h": 704
          },
          {
            "src": "/img/etape-3-visalog.webp",
            "w": 1600,
            "h": 863
          }
        ]
      },
      {
        "title": "Robot France-Visas avec Puppeteer",
        "description": "Système d'automatisation avancé qui remplit automatiquement le formulaire officiel France-Visas en 6 étapes, gère les menus déroulants dynamiques et les validations AJAX.",
        "features": [
          "Remplissage automatique de 100+ champs en 6 étapes",
          "Gestion des sélecteurs PrimeFaces dynamiques",
          "Attente intelligente des réponses AJAX",
          "Mapping automatique des données WordPress vers les formulaires",
          "Fallback intelligent pour les champs manquants",
          "Détection et gestion des erreurs avec retry automatique",
          "Support des demandes individuelles et groupées"
        ],
        "images": [
          {
            "src": "/img/bot-puppeteer-francevisa-visalog.webp",
            "w": 1600,
            "h": 958
          }
        ]
      },
      {
        "title": "Robot Capago avec Puppeteer",
        "description": "Bot intelligent qui gère la prise de rendez-vous sur le site Capago, remplit les formulaires de réservation et sélectionne les créneaux disponibles automatiquement.",
        "features": [
          "Navigation automatique dans le workflow Capago (4 étapes)",
          "Sélection intelligente du centre de dépôt (Alger, Oran, Annaba, Constantine)",
          "Remplissage des informations demandeur et voyage",
          "Détection des créneaux disponibles",
          "Gestion des cases à cocher et validations",
          "Capture d'écran automatique en cas d'erreur",
          "Support du nouveau design React/Tailwind de Capago"
        ],
        "images": [
          {
            "src": "/img/capago1.webp",
            "w": 1600,
            "h": 836
          }
        ]
      },
      {
        "title": "Orchestration dans n8n",
        "description": "Système d'orchestration complet qui coordonne toutes les étapes du processus : réception de la demande, analyse IA, génération de documents, automatisation et notifications.",
        "features": [
          "Webhooks pour déclencher les workflows automatiquement",
          "Intégration OpenAI pour l'analyse de profil et la génération de lettres de motivation",
          "Mapping intelligent des données entre WordPress et les sites officiels",
          "Gestion des statuts (brouillon, en cours, validé, traité)",
          "Notifications email automatiques à chaque étape",
          "Système de retry en cas d'échec",
          "Logs détaillés pour le debugging"
        ],
        "images": [
          {
            "src": "/img/envoie-des-informations.webp",
            "w": 1600,
            "h": 842
          },
          {
            "src": "/img/listing-de-document-par-mail.webp",
            "w": 1600,
            "h": 830
          }
        ]
      },
      {
        "title": "Documents générés par IA",
        "description": "Système intelligent qui analyse le profil du demandeur et génère automatiquement les documents requis : lettre de motivation, liste de pièces justificatives, synthèse du dossier.",
        "features": [
          "Analyse du profil par OpenAI (profession, situation, projet)",
          "Génération de lettre de motivation personnalisée",
          "Création de checklist de documents adaptée au type de visa",
          "Synthèse du dossier avec points forts et faiblesses",
          "Recommandations pour renforcer le dossier",
          "Export PDF automatique",
          "Templates adaptables selon les profils (tourisme, études, travail, famille)"
        ],
        "images": [
          {
            "src": "/img/verif-doc.webp",
            "w": 1600,
            "h": 837
          },
          {
            "src": "/img/visa-manager-reverif-doc.webp",
            "w": 1600,
            "h": 835
          }
        ]
      },
      {
        "title": "Back-office WordPress",
        "description": "Interface d'administration WordPress personnalisée pour gérer les demandes, suivre les statuts, valider les dossiers et superviser l'automatisation.",
        "features": [
          "Tableau de bord avec statistiques en temps réel",
          "Gestion des demandes avec filtres avancés",
          "Système de validation multi-niveaux",
          "Historique complet des actions",
          "Export des données en CSV/PDF",
          "API REST personnalisée pour l'intégration avec n8n et Puppeteer",
          "Gestion des utilisateurs et permissions",
          "Compteur de demandes journalières (limite 50/jour)"
        ],
        "images": [
          {
            "src": "/img/tableau-de-bord-visalog.webp",
            "w": 1600,
            "h": 864
          },
          {
            "src": "/img/demande-visalog.webp",
            "w": 1600,
            "h": 863
          }
        ]
      },
      {
        "title": "Paiement et facturation",
        "description": "Intégration complète du processus de paiement avec gestion des factures, suivi des règlements et intégration avec les frais consulaires officiels.",
        "features": [
          "Calcul automatique des frais (honoraires + frais consulaires)",
          "Intégration avec passerelle de paiement",
          "Génération automatique de factures PDF",
          "Suivi des statuts de paiement",
          "Rappels automatiques pour les paiements en attente",
          "Gestion des remboursements en cas de refus",
          "Rapports financiers mensuels"
        ]
      },
      {
        "title": "Sécurité et conformité RGPD",
        "description": "Architecture sécurisée conforme au RGPD et à la loi algérienne 25-11 du 24 juillet 2025 sur la protection des données personnelles.",
        "features": [
          "Chiffrement des données sensibles (AES-256)",
          "Stockage sécurisé sur serveurs européens",
          "Consentement explicite pour le traitement des données",
          "Droit à l'oubli (suppression complète des données)",
          "Audit trail complet des accès",
          "Politique de confidentialité transparente",
          "Enregistrement CNRC officiel",
          "Sauvegardes automatiques quotidiennes"
        ]
      }
    ]
  },
  {
    "slug": "sunny-pool",
    "name": "Sunny Pool",
    "kind": "Assistant IA · vision",
    "cover": {
      "src": "/img/accueuil-sunny.webp",
      "w": 1600,
      "h": 806
    },
    "status": "En ligne",
    "summary": "Un assistant pour propriétaires de piscine : on photographie une bandelette, l'IA lit le pH et le chlore, puis l'application conseille le bon traitement selon la météo.",
    "highlights": [
      "Analyse de bandelettes par photo : pH, chlore, TAC, stabilisant",
      "Assistant de chat qui connaît la piscine et la météo locale",
      "Inventaire des produits et fiches par piscine"
    ],
    "description": "Application web complète qui accompagne les propriétaires de piscine au quotidien : analyse d'eau par IA (photo de bandelette), conseils personnalisés, gestion des produits d'entretien, météo locale et messagerie instantanée avec un assistant virtuel expert.",
    "tags": [
      "WordPress",
      "n8n",
      "Elementor",
      "OpenAI API",
      "REST API",
      "MySQL"
    ],
    "github": "https://github.com/FIDYKELY/sunny-pool.git",
    "demo": "https://sunny.trouvezpourmoi.com/",
    "details": [
      {
        "title": "Gestion de la piscine",
        "description": "Espace personnel dédié à chaque piscine avec suivi des caractéristiques (volume, filtration, traitement), géolocalisation pour la météo, et inventaire des produits d'entretien avec photos.",
        "features": [
          "Tableau de bord avec toutes les piscines regroupées",
          "Fiches détaillées par piscine (volume, type, équipements)",
          "Gestion des produits avec photos et quantités",
          "Formulaires intuitifs pour ajouter ou modifier une piscine",
          "Visualisation responsive sur mobile et desktop"
        ],
        "images": [
          {
            "src": "/img/mes-piscines.webp",
            "w": 1600,
            "h": 813
          },
          {
            "src": "/img/produits.webp",
            "w": 1600,
            "h": 812
          },
          {
            "src": "/img/single.webp",
            "w": 1600,
            "h": 816
          }
        ]
      },
      {
        "title": "Analyse de l'eau par IA",
        "description": "Système innovant qui lit automatiquement les valeurs des bandelettes de test via photo, génère des alertes personnalisées et recommande les traitements adaptés à chaque situation.",
        "features": [
          "Analyse visuelle des bandelettes (pH, chlore, TAC, stabilisant)",
          "Alertes intelligentes selon la météo et la température",
          "Recommandations de traitement personnalisées",
          "Historique des analyses pour suivre l'évolution",
          "Scores de qualité d'eau avec indicateurs visuels"
        ],
        "images": [
          {
            "src": "/img/workflow.webp",
            "w": 1600,
            "h": 309
          },
          {
            "src": "/img/analyse-eau.webp",
            "w": 1600,
            "h": 812
          },
          {
            "src": "/img/resultat.webp",
            "w": 1600,
            "h": 811
          }
        ]
      },
      {
        "title": "Assistant virtuel Sunny",
        "description": "Messagerie instantanée avec Sunny, un assistant virtuel expert qui répond aux questions, guide l'entretien quotidien et s'adapte au contexte de chaque piscine.",
        "features": [
          "Chat en temps réel avec réponses instantanées",
          "Envoi de photos pour diagnostic visuel",
          "Conversations organisées par thèmes (discussions multiples)",
          "Suggestions rapides pour les questions fréquentes",
          "Intégration météo et données piscine dans les réponses"
        ],
        "images": [
          {
            "src": "/img/chat-sunny.webp",
            "w": 1600,
            "h": 813
          },
          {
            "src": "/img/discussions.webp",
            "w": 1600,
            "h": 813
          }
        ]
      },
      {
        "title": "Interface et navigation",
        "description": "Interface moderne et intuitive pensée pour une utilisation quotidienne simple, avec design responsive, animations fluides et feedback visuel immédiat.",
        "features": [
          "Design \"glassmorphism\" élégant et moderne",
          "Navigation par tiroirs (drawers) sans rechargement",
          "Mode sombre adapté à l'utilisation extérieure",
          "Compatible mobile, tablette et desktop",
          "Notifications toast et indicateurs de chargement"
        ]
      }
    ]
  },
  {
    "slug": "scraphunter",
    "name": "scrapHunter",
    "kind": "Pipeline de données · scoring LLM",
    "cover": {
      "src": "/img/scrape-landing.webp",
      "w": 1600,
      "h": 846
    },
    "status": "Open source",
    "summary": "Un outil qui trouve des entreprises, récupère leurs coordonnées, les note de A à D et les envoie dans HubSpot ou Google Sheets.",
    "highlights": [
      "Collecte depuis OpenStreetMap, PagesJaunes et Google Maps",
      "Score A/B/C/D expliqué pour chaque lead",
      "Envoi vers HubSpot, Google Sheets ou n8n avec dédoublonnage"
    ],
    "description": "Plateforme complète de prospection B2B qui automatise la recherche d'entreprises, l'enrichissement de données et la qualification des leads. Combine scraping multi-sources, IA de scoring, et intégrations CRM pour transformer la prospection commerciale.",
    "tags": [
      "Node.js",
      "Express",
      "Puppeteer",
      "PostgreSQL",
      "Web Scraping",
      "API Integration",
      "CRM",
      "Business Intelligence"
    ],
    "github": "https://github.com/FIDYKELY/scrapHunter.git",
    "details": [
      {
        "title": "Collecte automatique multi-sources",
        "description": "Système intelligent qui explore automatiquement plusieurs sources pour trouver des entreprises pertinentes, avec gestion des limites et fallbacks pour maximiser les résultats.",
        "features": [
          "OpenStreetMap : accès direct aux données via Overpass API avec gestion multi-serveurs",
          "PagesJaunes : scraping intelligent avec navigation automatique et extraction complète",
          "Apify Google Maps : import de données externes pré-collectées pour accélérer la prospection",
          "Gestion intelligente des départements : adaptation automatique pour zones denses (Paris, Lyon, Marseille)",
          "Rate limiting adaptatif : respect des limites de chaque source pour éviter les blocages"
        ],
        "images": [
          {
            "src": "/img/scrape-multi.webp",
            "w": 1193,
            "h": 1212
          },
          {
            "src": "/img/scrape-begin.webp",
            "w": 1600,
            "h": 846
          },
          {
            "src": "/img/resultat.webp",
            "w": 1600,
            "h": 811
          },
          {
            "src": "/img/discussions.webp",
            "w": 1600,
            "h": 813
          }
        ]
      },
      {
        "title": "Enrichissement des données",
        "description": "Pipeline complet qui transforme les informations brutes en fiches détaillées et exploitables commercialement, avec détection automatique des données manquantes.",
        "features": [
          "Google Maps dual-mode : API rapide pour la vitesse, Puppeteer stealth comme backup",
          "Sites web : extraction automatique des coordonnées, clics sur boutons 'afficher téléphone'",
          "Emails validés : filtrage intelligent des placeholders et adresses invalides",
          "Réseaux sociaux : détection LinkedIn, Facebook, Instagram via analyse DOM et APIs externes",
          "Normalisation robuste : formatage uniforme des téléphones, domaines et noms pour déduplication",
          "Enrichissement sélectif : focus sur les leads 'pauvres' pour optimiser les ressources"
        ]
      },
      {
        "title": "Scoring et qualification par IA",
        "description": "Algorithme de notation intelligent qui évalue chaque prospect sur 100 points pour identifier les meilleures opportunités commerciales automatiquement.",
        "features": [
          "Scoring pondéré : évaluation multicritères (type profil, email, téléphone, réseaux sociaux, Google)",
          "Priorisation automatique : classification A/B/C/D avec explications claires du score",
          "Indicateurs de qualité : HIGH/MEDIUM/LOW basés sur la complétude des informations",
          "Raisons explicites : chaque lead est accompagné de sa justification de score",
          "Adaptation sectorielle : scoring ajustable selon les spécificités du marché cible"
        ]
      },
      {
        "title": "Intégrations CRM et workflow",
        "description": "Connecteurs natifs avec les principaux outils commerciaux pour intégrer parfaitement les leads dans les processus existants.",
        "features": [
          "n8n : envoi un par un avec rate limiting pour respecter les limites des webhooks",
          "HubSpot : création automatique Companies/Contacts avec déduplication intelligente",
          "Google Sheets : génération automatique de feuilles de calcul partagées",
          "Webhooks personnalisables : format adaptable selon les besoins du client",
          "Synchronisation bi-directionnelle : mise à jour des statuts depuis les CRM",
          "Historique complet : tracking de chaque interaction avec les leads"
        ]
      },
      {
        "title": "Interface et suivi en temps réel",
        "description": "Dashboard moderne pour piloter les campagnes de prospection, monitorer les performances en temps réel et gérer les équipes.",
        "features": [
          "Interface web responsive : pilotage complet depuis navigateur desktop/mobile",
          "Monitoring temps réel : suivi des campagnes, statistiques, logs détaillés",
          "Gestion multi-utilisateurs : file d'attente PostgreSQL pour travail collaboratif",
          "Contrôle total : démarrage/arrêt/pause des campagnes à tout moment",
          "Exports flexibles : CSV, JSON, Google Sheets selon les besoins",
          "Alertes intelligentes : notifications en cas d'erreurs ou d'anomalies"
        ]
      },
      {
        "title": "Fiabilité et performance",
        "description": "Architecture robuste conçue pour les volumes élevés avec gestion d'erreurs gracieuse et optimisation continue.",
        "features": [
          "Gestion d'erreurs 'fail-soft' : jamais de perte de lead pour problème technique",
          "Rate limiting intelligent : adaptation automatique selon les réponses des sources",
          "Logs structurés : traçabilité complète avec contexte pour débogage rapide",
          "Configuration flexible : variables d'environnement pour adapter à chaque client",
          "Tests automatisés : validation continue des fonctionnalités critiques",
          "Monitoring proactif : détection des anomalies avant impact utilisateur"
        ]
      }
    ]
  },
  {
    "slug": "ecommerce",
    "name": "Boutique e-commerce complète",
    "kind": "Fullstack · Nuxt et Node",
    "cover": {
      "src": "/img/project1-frontend-2.webp",
      "w": 1600,
      "h": 702
    },
    "status": "Projet académique",
    "summary": "Une boutique complète en trois briques : le site client en Nuxt, un back-office d'administration et une API Node.js/Express avec paiement Stripe.",
    "highlights": [
      "Catalogue, panier, favoris et paiement Stripe",
      "Back-office : produits, commandes, rôles, promotions",
      "API REST modulaire avec authentification"
    ],
    "description": "Un système e-commerce complet comprenant un frontend client, un backoffice d'administration et une API REST. Le frontend client est développé avec Vue.js et Nuxt.js, offrant un catalogue de produits, panier d'achat, et intégration Stripe. Le backoffice permet la gestion des utilisateurs, produits, commandes et statistiques. Le backend Node.js/Express gère toute la logique métier avec une architecture modulaire et sécurisée.",
    "tags": [
      "Vue.js",
      "Nuxt.js",
      "Node.js",
      "Express",
      "Sequelize",
      "TailwindCSS",
      "Stripe"
    ],
    "repos": [
      [
        "Front client",
        "https://github.com/FIDYKELY/front-e-comm.git"
      ],
      [
        "Back-office",
        "https://github.com/FIDYKELY/tp-cybersecurit--front"
      ],
      [
        "API",
        "https://github.com/FIDYKELY/backoffice-backend.git"
      ]
    ],
    "details": [
      {
        "title": "Site client",
        "description": "Le frontend client est une application web moderne développée avec Vue.js et Nuxt.js, offrant une expérience utilisateur fluide et responsive.",
        "features": [
          "Catalogue de produits dynamique",
          "Panier d'achat interactif",
          "Gestion des favoris",
          "Intégration Stripe pour les paiements",
          "Interface responsive et moderne"
        ],
        "images": [
          {
            "src": "/img/project1-frontend.webp",
            "w": 1600,
            "h": 702
          },
          {
            "src": "/img/project1-frontend-2.webp",
            "w": 1600,
            "h": 702
          },
          {
            "src": "/img/project1-frontend-3.webp",
            "w": 1600,
            "h": 702
          },
          {
            "src": "/img/project1-frontend-4.webp",
            "w": 1600,
            "h": 702
          },
          {
            "src": "/img/project1-frontend-5.webp",
            "w": 1600,
            "h": 702
          },
          {
            "src": "/img/project1-frontend-6.webp",
            "w": 1600,
            "h": 702
          },
          {
            "src": "/img/project1-frontend-7.webp",
            "w": 1600,
            "h": 702
          },
          {
            "src": "/img/project1-frontend-8.webp",
            "w": 1600,
            "h": 702
          }
        ]
      },
      {
        "title": "Back-office d'administration",
        "description": "Un backoffice complet pour la gestion de la boutique en ligne, développé avec Vue.js et Tailwind CSS.",
        "features": [
          "Tableau de bord avec statistiques",
          "Gestion des utilisateurs et rôles",
          "Gestion des produits et catégories",
          "Suivi des commandes",
          "Gestion des promotions"
        ],
        "images": [
          {
            "src": "/img/project1-backoffice.webp",
            "w": 1600,
            "h": 702
          },
          {
            "src": "/img/project1-backoffice-2.webp",
            "w": 1600,
            "h": 702
          },
          {
            "src": "/img/project1-backoffice-3.webp",
            "w": 1600,
            "h": 702
          },
          {
            "src": "/img/project1-backoffice-4.webp",
            "w": 1600,
            "h": 702
          }
        ]
      },
      {
        "title": "API backend",
        "description": "Une API REST robuste développée avec Node.js et Express, utilisant Sequelize comme ORM pour la gestion de la base de données.",
        "features": [
          "Architecture modulaire et scalable",
          "Gestion des authentifications",
          "API RESTful complète",
          "Gestion des fichiers et images",
          "Système de cache et optimisation"
        ]
      }
    ]
  },
  {
    "slug": "mnacom",
    "name": "MNACOM",
    "kind": "WordPress · vitrine",
    "cover": {
      "src": "/img/mna.webp",
      "w": 1600,
      "h": 801
    },
    "status": "Livré",
    "summary": "Un site vitrine one-page sous WordPress et Elementor, pensé pour que le client modifie lui-même ses contenus.",
    "highlights": [
      "Design sur mesure intégré avec Elementor",
      "Back-office simplifié pour l'édition par le client",
      "Responsive mobile et tablette"
    ],
    "description": "Un site vitrine one-page simple réalisé avec Elementor sur WordPress, intégrant un design personnalisé et un contenu adapté aux besoins du client, avec des ajustements back-office pour faciliter la gestion future.",
    "tags": [
      "WordPress",
      "Elementor",
      "PHP",
      "CSS",
      "Responsive Design"
    ],
    "github": null,
    "details": [
      {
        "title": "Design et intégration",
        "description": "Création d'une page unique avec Elementor, en respectant la charte graphique du client et en assurant une expérience utilisateur fluide et responsive.",
        "features": [
          "Conception one-page simple et claire",
          "Personnalisation via Elementor sans codage complexe",
          "Mise en page responsive adaptée aux mobiles et tablettes",
          "Optimisation des contenus pour une bonne lisibilité"
        ],
        "images": [
          {
            "src": "/img/mna.webp",
            "w": 1600,
            "h": 801
          },
          {
            "src": "/img/mna1.webp",
            "w": 1600,
            "h": 801
          },
          {
            "src": "/img/mna2.webp",
            "w": 1600,
            "h": 801
          },
          {
            "src": "/img/mna3.webp",
            "w": 1600,
            "h": 801
          },
          {
            "src": "/img/mna4.webp",
            "w": 1600,
            "h": 801
          }
        ]
      },
      {
        "title": "Administration WordPress",
        "description": "Ajustements dans le back-office pour simplifier la gestion du site par le client, avec des modifications mineures des réglages et options.",
        "features": [
          "Configuration basique du back-office WordPress",
          "Modification des options pour faciliter la mise à jour du contenu",
          "Utilisation d'Elementor pour une édition facile par le client",
          "Sécurisation des accès et des contenus"
        ],
        "images": [
          {
            "src": "/img/admin-wp.webp",
            "w": 1600,
            "h": 802
          }
        ]
      },
      {
        "title": "Livraison et maintenance",
        "description": "Livraison d'un site fonctionnel et facile à maintenir, prêt à évoluer selon les besoins futurs du client.",
        "features": [
          "Mise en ligne rapide et fiable",
          "Suivi des mises à jour WordPress et plugins",
          "Support pour les évolutions futures du site",
          "Conseils pour la gestion autonome du contenu"
        ]
      }
    ]
  }
]
