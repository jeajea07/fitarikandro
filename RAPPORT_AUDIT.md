# FITARIKANDRO – Rapport d'audit (version du 10/12/2026)

Périmètre : code réel (`index.html`, `style.css`, `script.js`, `_headers`). Le PDF du MVP et le « Plan d'amélioration du prototype » cités dans la mission n'ont **pas été reçus** : la conformité à ces deux documents n'a pas été vérifiée.

## 1. Problèmes constatés (preuves dans le code, pas d'hypothèses)

| # | Gravité | Fichier / fonction | Problème | Statut |
|---|---|---|---|---|
| 1 | CRITIQUE (en production) | script.js `F.register/login` | Authentification 100 % navigateur : le compte, le hash et le verrou anti-force-brute sont dans localStorage, donc modifiables par quiconque a l'appareil. PBKDF2 local ne sécurise pas un compte. | **Non corrigeable sans serveur.** Texte rendu honnête (« compte local de démonstration »). |
| 2 | ÉLEVÉ | `save()` | `localStorage.setItem` sans try/catch : stockage plein ou bloqué = perte silencieuse. | Corrigé (message d'erreur visible). Testé. |
| 3 | ÉLEVÉ | `V.profile` | `src="${p.photo}"` inséré sans validation : une valeur altérée (ex. `javascript:`) arrivait dans un attribut. | Corrigé : `safeImg()` n'accepte que `data:image/png|jpeg|webp;base64`. Testé. |
| 4 | ÉLEVÉ | `A.next` (calcul) | Égalités : tri stable sur l'ordre R,I,A,S,E,C → R et I favorisés. | Corrigé : `score()` garde toutes les dimensions à égalité à la 3e place et l'indique. Testé. |
| 5 | ÉLEVÉ | `OPT0` | Échelle 0/2/3/4 incohérente (1 absent). | Corrigé : échelle 0–3, max 12 par dimension, migration des anciennes réponses. Testé. |
| 6 | ÉLEVÉ | actions des objectifs | Aucune date de réalisation : graphique mensuel impossible. | Corrigé (`dt` à la complétion). Les actions terminées avant cette version n'ont pas de date et ne sont pas comptées. |
| 7 | ÉLEVÉ | `V.dash` | Six modules au même niveau, pas de parcours ; modules peu reliés. | Corrigé en grande partie : parcours en 3 étapes, résultat → assistant → objectif → CV (avec confirmation). |
| 8 | MOYEN | `chat()` | Historique non borné. | Corrigé (30 messages). Testé. |
| 9 | MOYEN | `boot()` | Données stockées non validées (structure altérée = plantage). | Corrigé. Testé (JSON corrompu, types invalides). |
| 10 | MOYEN | chat | Pas d'`aria-live`. | Corrigé. |
| 11 | MOYEN | `i18n()` | Traduction par parcours du DOM et dictionnaire de phrases : fragile. | **Non corrigé** (refonte par clés non faite). |
| 12 | MOYEN | `script.js` (≈55 Ko) | Fichier unique, état global. | **Non corrigé** (découpage non fait). |
| 13 | MOYEN | CV | Un seul modèle ; entrées en texte libre, pas de dates structurées. | Partiel : coordonnées et photo facultatives ajoutées. |
| 14 | MOYEN | accessibilité | Pas de lien d'évitement, pas de gestion du focus au changement de page, contrastes non mesurés, `confirm/prompt` natifs. | **Non corrigé / non vérifié.** |
| 15 | FAIBLE | assistant | Personnalisation limitée à la réponse « métiers ». | Non étendu. |

## 2. Tests réellement exécutés (Chromium automatisé, ouverture `file://`)

- `t2.py` : **27 / 27 réussis** : égalités (6 lettres, aucune favorisée), score max 12, top 3 sans égalité, fiches métiers, résultat → assistant, assistant → objectif (3 micro-actions, renommage, pas de doublon), graphique vide puis rempli, parcours 3 étapes, prochaine étape, stockage saturé simulé (message affiché, pas de plantage), historique plafonné, photo `javascript:` refusée, XSS dans titre/lieu/bio non exécuté, migration de l'ancienne échelle, données corrompues, téléphone invalide, texte long limité, CV avec coordonnées, génération PDF, anglais, `aria-live`.
- `t.py` : parcours complet sur 6 largeurs (320, 360, 390, 430, 768, 1280 px) : aucune erreur JS, aucun débordement horizontal, images chargées, aucun emoji, anglais sans français résiduel, mauvais mot de passe refusé, thème conservé après rechargement.

**Non exécuté :** déploiement réel sur Netlify (les en-têtes `_headers`/CSP n'ont jamais été testés dans un navigateur), vrais téléphones, Firefox/Safari, lecteur d'écran, navigation clavier complète, mesure des contrastes, verrouillage après 5 échecs, saisie réelle d'une photo par l'interface, rendu visuel du PDF (seule sa génération est vérifiée).

## 3. Notation sévère

| Catégorie | Note | Justification |
|---|---|---|
| 1. Problème et proposition de valeur | 6/10 | Besoin crédible, mais aucune donnée locale ni validation auprès d'utilisateurs. |
| 2. Cohérence du parcours | 7/10 | Parcours en 3 étapes et liens entre modules testés ; plusieurs états de « prochaine étape » restent simplifiés. |
| 3. Test RIASEC | 5/10 | Calcul et égalités corrects, mais 24 affirmations (4 par dimension), non validées scientifiquement et non adaptées au contexte local. |
| 4. Métiers et ressources | 3/10 | 6 fiches génériques seulement, aucune formation ni ressource locale vérifiée (volontairement, pour ne rien inventer). |
| 5. Fonctionnalités / MVP | 7/10 | Les six modules fonctionnent et restent dans le périmètre. |
| 6. UI/UX et accessibilité | 6/10 | Design cohérent, mobile testé ; accessibilité clavier/lecteur d'écran/contraste non auditée. |
| 7. Qualité technique | 5/10 | Fichier unique, traduction fragile, état global ; code testé mais pas structuré. |
| 8. Sécurité et confidentialité | 4/10 | Échappement, validation, en-têtes prévus ; mais authentification locale non sécurisée et données en clair dans le navigateur. |
| 9. Fiabilité des données | 6/10 | Erreurs de stockage gérées et testées ; aucune sauvegarde hors de l'appareil. |
| 10. Démo et déploiement | 7/10 | Fonctionne en double-clic ; Netlify non vérifié. |
| **Total** | **56/100** | Prototype fonctionnel mais fragile sur le contenu et la sécurité. |

## 4. Les cinq faiblesses les plus graves restantes
1. Authentification uniquement locale (non utilisable en production).
2. Contenu métiers/formations quasi inexistant et non localisé.
3. Test RIASEC non validé, 24 questions seulement.
4. Accessibilité non auditée (clavier, lecteur d'écran, contraste).
5. Architecture : un seul gros fichier et traduction par remplacement du DOM.

## 5. Cinq corrections prioritaires
1. Remplacer la traduction du DOM par des clés explicites.
2. Découper `script.js` (data, i18n, auth, views, actions) en fichiers classiques.
3. Auditer l'accessibilité (clavier, contrastes, focus, lien d'évitement).
4. Constituer avec des sources vérifiées des fiches métiers et formations malgaches.
5. Mettre en place une authentification serveur (ex. fonction Netlify + base) avant tout vrai utilisateur.

## 6. À ne surtout pas développer maintenant
Réseau social, mentorat, marketplace, recrutement, paiement, notifications, vraie IA distante, traduction malgache automatique.

## 7. Verdict
Présentable en démonstration **si** elle est annoncée comme telle : parcours cohérent et testé, mais authentification simulée, contenu métiers limité et accessibilité non vérifiée. Un jury exigeant attaquera ces trois points ; mieux vaut les nommer soi-même que les laisser découvrir.
