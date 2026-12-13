# FITARIKANDRO – Rapport des lots 1 et 3 (+ passe langues/défi/À propos)

## Réalisé
**Lot 1 – structure principale**
- Landing publique (logo, message, sous-titre, 3 étapes, citation, un seul bouton « Commencer mon parcours ») qui mène **directement** au formulaire de connexion. L'inscription reste un lien secondaire. Bascule FR/EN et thème dans l'en-tête pour les visiteurs.
- En-tête connecté : thème, icône de conversation (ouvre FITARIKANDRO AI), avatar (photo ou initiale) avec menu : Mon profil, Paramètres, À propos, Déconnexion (Échap et clic extérieur le ferment, `aria-expanded`).
- Navigation inférieure fixe : **Accueil, Test, Objectifs** (3 entrées ; l'assistant n'y est plus). « Découvrir » sera ajouté avec le lot 4 : je n'ai pas mis un onglet vers une page inexistante.
- Dashboard : raccourcis FAQ / CV / Profil retirés (profil et CV restent accessibles par le menu avatar et la page Profil, la FAQ par l'assistant).

**Lot 3 – FITARIKANDRO AI**
- Page plein écran : navigation masquée, en-tête minimal (Retour + titre), zone de messages défilante, saisie fixe en bas avec bouton d'envoi SVG, suggestions, état de chargement, textes longs (300 caractères max, retour à la ligne), 30 messages conservés. Assistant toujours **simulé** et signalé comme tel.

**Passe précédente (déjà dans le ZIP)** : traduction centralisée au rendu (plus de parcours du DOM), sélecteur de photo personnalisé traduit (aperçu, remplacement, suppression, validation), défi de la semaine relié aux objectifs, section À propos (champs « à compléter », mentorat présenté comme perspective), dashboard simplifié, navigation fixe sans recouvrement.

## Fichiers modifiés
`index.html` (en-tête dynamique), `style.css`, `script.js`, README, ce rapport.

## Corrections découvertes pendant les tests
- La navigation s'affichait aussi pour les visiteurs non connectés (l'attribut `hidden` était écrasé par le CSS) : corrigé.
- Libellés de navigation décalés à côté des icônes après la passe précédente : corrigé.
- Re-rendu animé du chat à chaque message (scintillement) : animation désactivée sur la page IA.
- Messages d'erreur du test non traduits : corrigé.

## Tests exécutés (Chromium automatisé, `file://`)
- Lots 1+3 : **52/52** (landing, connexion directe, menu avatar, navigation, IA plein écran sur 320/390/430/1280 px, anglais, 5 pages × 6 largeurs × 2 thèmes sans débordement).
- Langues/photo/nav/dashboard/défi/À propos : **55/55**. Régression complète 6 largeurs : sans erreur. Sécurité/stockage/migration/scores : **27/27**.
- **Non exécuté** : vrais téléphones (zones de sécurité `env(safe-area-inset-*)`, clavier virtuel), Firefox/Safari, lecteur d'écran, déploiement Netlify réel.

## Reste à faire (non commencé)
- **Lot 2** Profil enrichi (formations/expériences structurées avec dates et lieux, liens LinkedIn/portfolio validés, langues, sélection des infos du CV). Le profil actuel stocke encore des lignes de texte.
- **Lot 4** Page Découvrir (activités fictives étiquetées, témoignages d'exemple, formulaire de témoignage « en attente de validation », domaines liés aux résultats, mentors « en préparation »).
- **Lot 5** Évaluation entrepreneuriale (10 dimensions, résultats, indicateur exploratoire, liens vers objectifs).
- **Lot 6** Vérifications finales de ces lots.
- Décision à prendre : la landing tutoie (« Ton avenir… ») alors que l'application vouvoie ; à harmoniser.

## Prochaine étape exacte
Lot 2 (modèle de données du profil + CV), puis lot 4 et lot 5. Ouvrir une nouvelle conversation avec ce ZIP et la demande « Lot 2 ».

## Limites inchangées
Authentification locale non sécurisée (démonstration), assistant simulé, données uniquement dans le navigateur.
