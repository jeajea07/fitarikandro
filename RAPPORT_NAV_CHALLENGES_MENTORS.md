# FITARIKANDRO – Rapport du lot « Navigation, Challenges, Mentors, LinkedIn »

## Réalisé
- **Navigation à 5 entrées** (barre fixe mobile / sidebar desktop) : Accueil, Découvrir, Challenges, Mentors, Profil. L'assistant est dans l'en-tête (icône), les paramètres dans le menu de l'avatar. Test RIASEC et Objectifs restent accessibles depuis Découvrir, le dashboard et la page Profil/avatar (pas d'onglet redondant). Page active identifiée (y compris pages liées : détail d'un challenge, CV, résultats…).
- **Découvrir** (nouvelle page) : accès au test RIASEC, 9 domaines (suggérés selon le profil RIASEC, explicable, jamais imposés) avec liens filtrés vers Challenges et Mentors, activités à venir (fictives, étiquetées).
- **Challenges** (vraie page + page de détail `#challenge/ID`) : 11 challenges de démonstration, 9 catégories modifiables (constante `CHAL_CATS`), 3 niveaux, durée, compétences, étapes, résultat attendu ; challenge recommandé (explication affichée, ignorable) ; onglets Disponibles / Mes challenges / Historique ; filtre par catégorie ; progression globale ; bilan final. **Source unique de vérité** : démarrer un challenge crée un objectif lié ; la progression est calculée sur les étapes réellement cochées ; validation possible seulement à 100 % ; ajout au profil (réalisation + compétences) **uniquement après confirmation** ; l'assistant explique les consignes.
- **Mentors** (démonstration, mention « Fonctionnalité en préparation ») : 6 profils fictifs étiquetés, 12 domaines + filtre, suggestion selon le RIASEC, fiches (parcours exemple, expertises, conseil, statut de vérification « non applicable »), 3 rencontres collectives fictives avec intérêt simulé, conseils publiés, demande d'accompagnement simulée avec statut « En attente (simulation) ». Aucune messagerie, aucune coordonnée ; note de protection des mineurs.
- **LinkedIn et liens** : section « Présence professionnelle et liens » placée juste sous les informations personnelles (LinkedIn, Portfolio, GitHub, site, autres), validation d'URL (http/https, domaine linkedin.com / github.com), normalisation, enregistrement, affichage sous forme de puces sécurisées (`noopener noreferrer`), modification/suppression, présence dans le CV, tous champs facultatifs, privés.
- **Dashboard** : le défi de la semaine est remplacé par le challenge en cours/recommandé (données réelles) ; lien « Mes objectifs ».
- **Architecture** : nouveau fichier `modules.js` (script classique, compatible `file://`), `script.js` allégé du premier rendu.

## Fichiers modifiés / ajoutés
`modules.js` (nouveau), `script.js`, `index.html`, `style.css`, README, ce rapport.

## Tests exécutés (Chromium automatisé, `file://`)
- Nouveaux modules `t5` : **64/64** (navigation 5 entrées et états actifs, zones tactiles ≥ 54 px à 320/360/390/430 px, découvrir, challenges de bout en bout y compris confirmation refusée, recommandation RIASEC, mentors, validations, XSS dans les formulaires, LinkedIn valide/invalide/persistance/CV/suppression, anglais sans chaîne française, 5 pages × 6 largeurs × 2 thèmes sans débordement ni contenu masqué).
- Régressions : `t4` 52/52, `t3` 41/41, `t2` 27/27, parcours complet 6 largeurs sans erreur.
- **Non exécuté** : vrais téléphones, Firefox/Safari, lecteur d'écran, déploiement Netlify.

## NON réalisé dans ce lot (à reprendre)
1. **Paramètres « centre de contrôle »** (catégories, centres d'intérêt, préférences d'orientation, notifications locales, confidentialité détaillée, aide, accès rapide) : les paramètres actuels sont ceux de la version précédente.
2. **Profil professionnel structuré** : formations/expériences avec établissement, lieux, dates de début/fin, « en cours », choix des informations du CV (le profil reste en lignes de texte).
3. **Dashboard enrichi** : activités à venir, mentors/conseils, domaines recommandés, résumé de parcours.
4. **Évaluation entrepreneuriale** et ses liens avec challenges/objectifs.
5. **Témoignages** : seulement sous forme de « parcours (exemple) » dans les fiches mentors ; pas de rubrique ni de formulaire de témoignage avec modération.
6. Nettoyage : l'ancien code du « défi de la semaine » reste dans `script.js` (inutilisé).
7. Décision : la landing tutoie, l'application vouvoie.

## Prochaine étape exacte
Lot « Paramètres + Profil structuré » (points 1 et 2), puis dashboard (3), puis évaluation entrepreneuriale (4).

## Limites inchangées
Authentification locale non sécurisée, assistant simulé, tout le contenu mentors/événements fictif, données uniquement dans le navigateur.
