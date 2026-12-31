# Sécurité npm : 69 alertes Dependabot, dont quatre majeures
- Date : 2026-12-31
- Auteur : Nathan
- SHA de base : 446519fbd0c8b2cd911b69a62d7af823992a9585
- Risque : à risque (quatre montées de version majeure, dont le routeur, sur un site en production)
- Relu par : claude reviewer; codex
- Statut: landed

## Pourquoi

Les alertes Dependabot, activées le 31/12/2026, ont remonté 69 avis ouverts (numéro d'alerte entre parenthèses) :
- @humanfs/node : GHSA-p498-v437-472g (74) ;
- @remix-run/router : GHSA-2j2x-hqr9-3h42 (66) ;
- brace-expansion : GHSA-f886-m6hf-6m8v (37), GHSA-3jxr-9vmj-r5cp (54), GHSA-3jxr-9vmj-r5cp (55), GHSA-mh99-v99m-4gvg (61), GHSA-rgw5-rvv9-x895 (64), GHSA-6j4f-fj2g-mc7p (77), GHSA-qhr7-859c-m2p7 (79), GHSA-q2hr-2g5m-vwhr (81), GHSA-q2hr-2g5m-vwhr (82) ;
- browserslist : GHSA-73wf-gq98-2v4g (71) ;
- cross-spawn : GHSA-ghv9-86vm-4v8m (98), GHSA-m6qr-m48x-3xhh (103), GHSA-w3gc-668g-rf8f (104) ;
- glob : GHSA-3g3m-2fjr-6pw4 (97), GHSA-ph72-6qx5-m2gq (111) ;
- i18next : GHSA-6jcc-5g8w-32mx (96) ;
- i18next-http-backend : GHSA-q89c-q3h5-w34g (45), GHSA-xvq9-wjp8-hwqf (84), GHSA-9jhj-wvmw-cfx5 (92), GHSA-3cmx-xjww-583x (93) ;
- js-yaml : GHSA-h67p-54hq-rp68 (53), GHSA-52cp-r559-cp3m (56), GHSA-5p4m-2wfm-xmqj (67), GHSA-2883-xcg3-v3hh (76), GHSA-2xrw-5p2q-h55j (108) ;
- lodash : GHSA-r5fr-rjxr-66jc (43), GHSA-f23m-r3pf-42rh (94) ;
- minimatch : GHSA-g3hv-75wg-m249 (95), GHSA-c859-jr93-m5j4 (99) ;
- nanoid : GHSA-28wg-ghj8-5hjv (68), GHSA-2v37-7h3g-55p8 (69), GHSA-xwg4-73v4-xw9w (73) ;
- picomatch : GHSA-3v7f-55p6-f55p (35), GHSA-c2c7-rcm5-vvqj (41), GHSA-3v7f-55p6-f55p (42) ;
- postcss : GHSA-qx2v-qp2m-jg93 (47), GHSA-6g55-p6wh-862q (57), GHSA-r28c-9q8g-f849 (60), GHSA-fxqj-rqcc-2cmp (65) ;
- postcss-selector-parser : GHSA-w9m9-85wc-3x92 (70), GHSA-rj75-hqrm-r3gf (91), GHSA-67xj-gfww-g738 (107) ;
- react-router : GHSA-2j2x-hqr9-3h42 (49), GHSA-337j-9hxr-rhxg (58), GHSA-wrjc-x8rr-h8h6 (59), GHSA-7m2v-44vx-v55w (101), GHSA-x8j4-g9rr-8j87 (102) ;
- react-router-dom : GHSA-jjmj-jmhj-qwj2 (75) ;
- source-map-js : GHSA-68fv-2mgg-jv7q (83) ;
- vite : GHSA-p9ff-h696-f583 (38), GHSA-v2wj-q39q-566r (39), GHSA-4w7w-66w2-5vf9 (40), GHSA-fx2h-pf6j-xcff (51), GHSA-v6wh-96g9-6wx3 (52), GHSA-698v-4r3x-3vcv (85), GHSA-587h-7wmj-h5pm (86), GHSA-r825-w8mm-5pxw (87), GHSA-rq7h-c2jc-7f22 (88), GHSA-9jrq-w75r-8gcw (89), GHSA-p4f5-76q4-ffq7 (106) ;
- ws : GHSA-58qx-3vcg-4xpx (48), GHSA-96hv-2xvq-fx4p (50), GHSA-37g9-w4hg-h9qr (100), GHSA-rx28-c24h-x234 (109), GHSA-w7p6-25gg-jppr (110) ;
- yaml : GHSA-48c2-rrv3-qjmp (36) ;
- zod : GHSA-mrhx-c7xc-m3w5 (90).

Ce changement s'appuie sur `2026-12-30-mywai-front-passe-en-trunk`, qui répare `npm ci`.

## Ce qui change (et ce qui disparaît)

- `npm update` dans les plages de `package.json` : vite 8.4.6, postcss 8.5.35, et toutes les dépendances transitives citées au-dessus de leur version corrigée.
- Quatre majeures, qu'aucune version de leur ligne actuelle ne corrige :
  - `react-router-dom` `^6.30.3` → `^7.18.8` (GHSA-x8j4-g9rr-8j87, GHSA-7m2v-44vx-v55w, GHSA-wrjc-x8rr-h8h6 et GHSA-337j-9hxr-rhxg ne sont corrigés qu'en 7.18) ; l'usage (`BrowserRouter`, `Routes`, `Route`, `Link`, `useLocation`, `useParams`) existe tel quel en v7 ;
  - `i18next` `^25.2.1` → `^26.7.2` (GHSA-6jcc-5g8w-32mx) ; `react-i18next` 15.7.4 accepte `i18next >= 23.4.0` ;
  - `i18next-http-backend` `^3.0.2` → `^4.1.3` (GHSA-xvq9-wjp8-hwqf, GHSA-9jhj-wvmw-cfx5, GHSA-3cmx-xjww-583x) ;
  - `zod` `^3.23.8` → `^4.6.7` (GHSA-mrhx-c7xc-m3w5) ; aucun fichier de `src/` n'importe zod.
- `overrides` : `@tailwindcss/typography` épingle `postcss-selector-parser` 6.0.10 ; il reçoit `^6.1.6`, même majeure (GHSA-67xj-gfww-g738, GHSA-rj75-hqrm-r3gf).

## Décisions prises

- Majeures acceptées, sous condition : tests et build verts, et rendu inchangé. Vérification faite : le build de prod a été servi par `vite preview`, avec et sans ce changement, puis chargé dans Chromium headless. Le texte rendu est identique sur `/`, `/cgu`, `/mentions-legales`, `/entreprise`, `/blogues`, un article (`/blogue/cadeau-ideal-40-ans`), `/?lng=en` et une route inconnue (404). La navigation au clic (liste du blogue vers un article, lien CGU du pied de page, retour arrière) donne les mêmes pages, sans erreur JavaScript.
- Deploy : Vercel déploie `main` au land.

## Review
| Source | Constat | Sort | Preuve |
|--------|---------|------|--------|
| claude reviewer | Copies vulnérables, majeures contre `src/` (routes absolues, options i18next 26 et http-backend 4 non utilisées), zod et `@hookform/resolvers` inutilisés, sources, Node 22.16, liste d'alertes | sans défaut | `semver.satisfies` sur chaque entrée du lockfile ; `npm ls --all` sans erreur ; DOM avant et après identiques au `data-discover` de react-router 7 près ; navigation au clic non couverte par le premier smoke, ajoutée ensuite (playwright-core, avant et après : mêmes pages, 0 erreur) |
| codex | Régressions d'exécution, copies vulnérables, sources | sans défaut | 512 couples nom/version confrontés aux avis GitHub : 0 ; 514 archives du registre npm avec intégrité ; traductions FR/EN/ES et chargement des chemins inchangés |

## Porte
CI et CodeScene : lignes `Gate-CI` et `Gate-CodeScene` du commit atterri. Après le changement, aucune copie du lockfile n'est dans la plage vulnérable d'une des 69 alertes (contrôle `semver` copie par copie). `npm run lint`, `npm run build` et `npm run test:deployment` passent.

## Issues fermées
Aucune.
