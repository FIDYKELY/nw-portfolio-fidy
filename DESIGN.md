# DESIGN.md — « Live run »

Structure inspirée du DESIGN.md x.ai de la collection VoltAgent/awesome-design-md (canevas quasi noir,
légendes mono, boutons pilule, grands titres serrés). Palette, typographie et motifs sont propres à ce portfolio.

## Idée

Le site est une IA en train de travailler. Chaque section montre un système qui tourne : signaux qui
circulent, jetons qui s'écrivent, étapes qui passent au vert. Rien n'est décoratif sans raison : une
animation représente toujours un flux (entrée → modèle → outil → sortie).

## Couleurs

| Rôle | Token | Valeur |
| --- | --- | --- |
| Canevas | `--paper` | `#08090b` |
| Canevas surélevé | `--paper-2` | `#0e1013` |
| Carte | `--card` | `#121519` |
| Survol carte | `--raised` | `#1a1e24` |
| Texte | `--ink` | `#eef1f5` |
| Texte secondaire | `--ink-2` | `#b4b6b8` |
| Texte discret | `--ink-3` | `#8a8f96` |
| Filet | `--line` | `rgba(238, 241, 245,.1)` |
| Signal (en cours, succès, CTA) | `--signal` | `#d4ff3f` |
| Impulsion (sortie modèle, jetons) | `--pulse` | `#36e2ff` |
| Brume (données, liens secondaires) | `--mist` | `#8fb3ff` |

Le vert signal est réservé à ce qui est **vivant** : état en cours, bouton principal, nœud actif.
L'impulsion cyan marque ce qu'un modèle produit. Jamais de dégradé violet, jamais de texte en dégradé.

## Typographie

- Display : Bricolage Grotesque variable (auto-hébergée), 600, interlettrage −0.045em, interlignage 0.92.
- Texte : même famille, 400, 17/28.
- Légendes et traces : JetBrains Mono 400/500, 12–13 px, interlettrage 0.02em, minuscules (pas de capitales espacées).

## Formes

Rayons 6 / 10 / 16 / 24 px, pilule pour les boutons et les statuts. Filets de 1 px. Aucune ombre portée
sur le canevas : la profondeur vient de la lumière (halo signal derrière l'élément actif).

## Mouvement

- Courbe : `cubic-bezier(.22,1,.36,1)` (sortie expo). Entrées 0.9–1.2 s, micro-interactions 180 ms.
- Titres : lignes qui montent d'un masque. Paragraphes : fondu + 24 px.
- Seules `transform`, `opacity`, `clip-path` sont animées (60 fps).
- `prefers-reduced-motion` : tout est visible et statique, le shader rend une seule image.

## À faire / à éviter

- Faire : traces mono qui décrivent ce qui se passe, nœuds reliés par des filets, chiffres vérifiables.
- Éviter : emoji, badges « New ✨ », lueurs violettes, cartes identiques en grille sans hiérarchie.
