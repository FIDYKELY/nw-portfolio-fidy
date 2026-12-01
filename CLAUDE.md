# Portfolio Fidiniaina — guide pour Claude

Nuxt 3 (page unique prérendue), GSAP + Lenis pour le mouvement, shader WebGL maison dans le hero.

- Lire `DESIGN.md` avant toute modification d'UI (palette, typo, règles de mouvement).
- Contenus : `data/portfolio.ts` (profil, capacités, parcours, scénarios du hero),
  `data/case-studies.ts` (études de cas de la boîte de dialogue).
- Animations au scroll : `composables/useMotion.ts` (attributs `data-split`, `data-reveal`, `data-clip`…).
- Vérifier : `npm run generate` doit passer sans erreur.
