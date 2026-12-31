# MyWai-Front passe en trunk : `bin/ci` pour la porte locale
- Date : 2026-12-30
- Auteur : Nathan
- SHA de base : 446519f
- Risque : ordinaire (outillage CI, dépendances de build, deux corrections de lint)
- Relu par : claude reviewer
- Statut: landed

## Pourquoi

Vague 3 du passage de tous les projets hors Manda en trunk (`~/Workspace/SXN-Labs/trunk/docs/specs/2026-12-29-migration-trunk/decisions.md`). La porte locale `trunk gate ci` exécute `bin/ci` dans la VM `ci` du Mac `server`.

## Ce qui change (et ce qui disparaît)

- `bin/ci` : `npm ci`, `npm run lint`, `npm run build` (le build de production que lance Vercel), puis `npm run test:deployment` (les pages statiques et fichiers de configuration de `dist/` existent et référencent les assets). Le dépôt n'avait aucune CI : rien ne disparaît.
- `npm ci` cassait sur `main` : vite 8 (#12) contre les peers de `@vitejs/plugin-react-swc` 3.11 (vite ^4 à ^7) et de `lovable-tagger` 1.1.13 (vite < 8). Les plages passent à `^4.3.3` et `^1.3.10`, qui acceptent vite 8, et le lockfile suit.
- ESLint échouait sur `main` (4 erreurs) :
  - `src/components/Footer.tsx` : les deux `@ts-ignore` autour de `window.Sddan.cmp.displayUI()` deviennent un accès typé, au même comportement. Le composant est aussi découpé en colonnes (`Brand`, `QuickLinks`, `Information`, `Contact`) pour passer la porte CodeScene (9,26 sur `main`, « Large Method ») ; le HTML rendu est identique (rendu serveur de l'ancien et du nouveau composant, 2156 octets, `cmp`) ;
  - `tailwind.config.ts` : les `require()` des plugins deviennent des `import`. Le CSS produit est identique octet pour octet (build avant et après ce changement, mêmes dépendances).
- `bun.lockb` retiré et `bun.lock` / `bun.lockb` ignorés : le projet utilise npm. C'est le commit de la branche locale `chore/remove-bun-lock` (juin 2026), jamais poussée.
- `.node-version` : `22.16.0`, le Node de MyWai (Rails). Le dépôt n'en épinglait aucun.
- `CLAUDE.md` : paragraphe trunk partagé (`docs/agents-snippet.md` de trunk), ajouté à la fin sans rien retirer. `AGENTS.md`, nouveau, renvoie à `CLAUDE.md` et porte le même paragraphe.
- `.gitignore` : `/docs/progress/`.
- Hors dépôt : entrée `MyWai-Front` dans `trunk/repos.py` (`gate="linux"`, deploy par la plateforme), hook `pre-push` de trunk, remote `server` (`~/Backups/git/mywai-front.git`). Le dépôt n'a ni workflow ni issues GitHub.

## Décisions prises

- Deploy : Vercel déploie `main` en production à chaque push (intégration GitHub de Vercel, environnement `Production`), donc `trunk deploy` n'a rien à lancer après un land. Les previews de branche disparaissent avec les PR.
- Le build change (plugin React SWC 4, Footer) : avant le land, un deploy de preview Vercel de la branche est vérifié.
- Dépôt public : seul ce que Nathan atterrit passe par la porte de la VM, jamais une PR externe.

## Review
| Source | Constat | Sort | Preuve |
|--------|---------|------|--------|
| CodeScene | `src/components/Footer.tsx` à 9,26 (Large Method, 134 lignes), sous le seuil de 9,5 | corrigé | découpage en composants, score 10,00 ; HTML rendu identique avant et après |
| claude reviewer | Footer (garde retirée, displayUI absent), plugin React SWC 4 et `vite.config.ts`, engines sous Node 22.16, sources du lockfile, `bin/ci`, fidélité de la trace | sans défaut | `onClick` ne tourne que dans le navigateur, chaînage optionnel à chaque niveau ; `react()` sans options ; aucun `engines.node` du lock ne refuse 22.16.0 ; `npm ci --engine-strict` passe ; lint 0 erreur ; `test:deployment` passe |

## Porte
Les trailers du commit atterri (`Gate-CI`, `Gate-CodeScene`) donnent les lignes exactes.
- QA, captures : sans objet (aucun rendu).

## Issues fermées
Aucune.
