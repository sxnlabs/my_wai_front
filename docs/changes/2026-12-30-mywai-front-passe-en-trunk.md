# MyWai-Front passe en trunk : `bin/ci` pour la porte locale
- Date : 2026-12-30
- Auteur : Nathan
- SHA de base : 446519f
- Risque : ordinaire (outillage CI et documentation, aucun code du site)
- Relu par : claude reviewer
- Statut: landed

## Pourquoi

Vague 3 du passage de tous les projets hors Manda en trunk (`~/Workspace/SXN-Labs/trunk/docs/specs/2026-12-29-migration-trunk/decisions.md`). La porte locale `trunk gate ci` exécute `bin/ci` dans la VM `ci` du Mac `server`.

## Ce qui change (et ce qui disparaît)

- `bin/ci` : `npm ci`, `npm run lint`, puis `npm run build` (le build de production que lance Vercel). Le dépôt n'avait aucune CI : rien ne disparaît.
- `.node-version` : `22.16.0`, le Node de MyWai (Rails). Le dépôt n'en épinglait aucun.
- `CLAUDE.md` : paragraphe trunk partagé (`docs/agents-snippet.md` de trunk), ajouté à la fin sans rien retirer. `AGENTS.md`, nouveau, renvoie à `CLAUDE.md` et porte le même paragraphe.
- `.gitignore` : `/docs/progress/`.
- Hors dépôt : entrée `MyWai-Front` dans `trunk/repos.py` (`gate="linux"`, deploy par la plateforme), hook `pre-push` de trunk, remote `server` (`~/Backups/git/mywai-front.git`). Le dépôt n'a ni workflow ni issues GitHub.

## Décisions prises

- Deploy : Vercel déploie `main` en production à chaque push (intégration GitHub de Vercel, environnement `Production`), donc `trunk deploy` n'a rien à lancer après un land. Les previews de branche disparaissent avec les PR.
- Dépôt public : seul ce que Nathan atterrit passe par la porte de la VM, jamais une PR externe.

## Review
| Source | Constat | Sort | Preuve |
|--------|---------|------|--------|

## Porte
Les trailers du commit atterri (`Gate-CI`, `Gate-CodeScene`) donnent les lignes exactes.
- QA, captures : sans objet (aucun rendu).

## Issues fermées
Aucune.
