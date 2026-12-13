FITARIKANDRO – Démonstration MVP (Hackathon)
=============================================

OUVRIR L'APPLICATION
1. Extraire le fichier FITARIKANDRO_FINAL.zip (clic droit > Extraire tout).
2. Ouvrir le dossier FITARIKANDRO.
3. Double-cliquer sur index.html : l'application s'ouvre dans le navigateur.
Aucune installation (Node.js, npm, serveur) n'est nécessaire. Aucune connexion Internet requise.
Testé automatiquement avec Chromium (6 largeurs d'écran). Non testé sur Firefox/Safari ni sur de vrais téléphones.

NOUVEAUTÉS V3 (sur la base du template d'origine, même design)
- Page d'accueil : une seule phrase « Ton avenir, c'est toi qui l'écris. » et le bouton Commencer.
- Test de personnalité : 7 situations avec leurs réponses, reprises telles quelles de scenarios_riasec.json
  (fichier scenarios.js). Une réponse par situation, +3 points au profil choisi, 21 points maximum par profil.
- Formations (onglet de navigation) : 8 formations courtes, filtre par domaine, chapitres à cocher, exercice pratique.
  Commencer une formation crée un objectif lié ; une fois validée, elle peut être ajoutée au CV.
- Mentors : onglets Mentors / Témoignages / Rencontres. Les 6 témoignages sont des exemples FICTIFS, étiquetés comme tels.
Une page = un fichier HTML : index.html (accueil), connexion.html, inscription.html, mot-de-passe-oublie.html, accueil.html (tableau de bord),
  decouvrir.html, test.html, resultats.html, formations.html, formation.html?id=…, challenges.html, challenge.html?id=…, mentors.html,
  profil.html, cv.html, objectifs.html, assistant.html, faq.html, parametres.html, a-propos.html. Tous chargent les mêmes scripts.
Code ajouté : scenarios.js (données du test) et extras.js (formations, témoignages, onglets), chargés dans index.html.

CONTENU
index.html / style.css / script.js   Application (HTML5, CSS3, JavaScript Vanilla)
_headers                             En-têtes de sécurité pour Netlify
assets/logos/                        logo-light.png et logo-dark.png (logos officiels, affichés selon le thème)
(Icônes : Lucide, licence ISC, intégrées en SVG dans script.js : aucun fichier ni réseau requis.)

PARCOURS DE DÉMO CONSEILLÉ
Créer un compte (données fictives) > Test « Une journée dans ta peau » (7 situations) > Résultats > Profil > CV (Imprimer / PDF)
> Assistant > Objectifs > Tableau de bord. Le bouton ◐ en haut change le thème clair/sombre.

NAVIGATION : Accueil · Découvrir · Challenges · Mentors · Profil (assistant = icône de l'en-tête ; paramètres = menu avatar).
Fichiers : index.html, style.css, script.js (cœur), modules.js (Découvrir, Challenges, Mentors, liens pro). Données de démonstration (challenges, mentors, rencontres, domaines) en tête de modules.js, au format « français|anglais » ; mentors et événements sont FICTIFS.
Voir RAPPORT_LOT_NAV_CHALLENGES_MENTORS.md (réalisé, tests, reste à faire).

NOUVEAUTÉS (lot navigation/challenges/mentors) : navigation Accueil · Découvrir · Challenges · Mentors · Profil ; pages Challenges (11 défis liés aux objectifs) et Mentors
(démonstration, profils fictifs) ; section « Présence professionnelle et liens » (LinkedIn, etc.) dans le profil. Code des nouveaux modules : modules.js (chargé après script.js).
Voir RAPPORT_NAV_CHALLENGES_MENTORS.md (tests exécutés / non exécutés, reste à faire).

NOUVEAUTÉS (lots 1 et 3) : landing publique -> connexion directe ; avatar + menu (profil, paramètres, à propos, déconnexion) ; navigation Accueil/Test/Objectifs ;
assistant FITARIKANDRO AI en plein écran (simulé). Voir RAPPORT_LOTS_1_3.md : réalisé, tests exécutés/non exécutés, reste à faire (lots 2, 4, 5).
Pour renseigner À propos (équipe, contact) : modifier la constante ABOUT au début de script.js.

PARCOURS : SE DÉCOUVRIR > S'INFORMER > SE DÉVELOPPER
Test RIASEC (échelle 0-3, égalités affichées) > fiches métiers > assistant > « Ajouter à mes objectifs » (3 micro-actions modifiables)
> progression mensuelle (actions datées) > proposition d'ajout au CV, avec confirmation.
Voir RAPPORT_AUDIT.md : problèmes, tests exécutés ET non exécutés, note sévère et limites connues.

FONCTIONNALITÉS CLÉS
- Objectifs : catégorie (compétence, formation, expérience, projet...), lieu, dates de début et d'échéance.
  À la complétion, l'objectif peut être ajouté automatiquement au CV (ex. « Formation en design, Antananarivo, janv. 2026 – juin 2026 »).
- Paramètres : langue FR/EN (fonctionne sur toute l'application), thème clair/sombre, profil, mot de passe,
  sécurité et confidentialité, centre de contrôle (export JSON, effacement), déconnexion.

SÉCURITÉ : CE QUI EST FAIT ET CE QUI NE PEUT PAS L'ÊTRE EN FRONT-END SEUL (l'authentification locale n'est PAS une authentification de production)
Fait : mot de passe dérivé par PBKDF2-SHA256 (150 000 itérations, sel aléatoire), jamais stocké en clair ; messages d'erreur génériques ;
blocage de 30 s après 5 échecs ; session limitée à l'onglet ; échappement de tout contenu saisi (anti-XSS) ; validation des champs et des images ;
aucune donnée envoyée ; en-têtes de sécurité Netlify (fichier _headers : CSP, anti-clickjacking, nosniff).
Limites : sans serveur, l'authentification reste une DÉMONSTRATION. Le blocage et le hachage côté navigateur peuvent être contournés par
quelqu'un qui a accès à l'appareil. En production : hachage et sessions côté serveur (cookies HttpOnly), HTTPS, limitation de débit,
vérification d'e-mail, protection CSRF, chiffrement des données.

DONNÉES ET LIMITES (À DIRE AU JURY)
- Toutes les données restent dans le navigateur (localStorage). Rien n'est envoyé sur un serveur.
- Connexion, inscription et "mot de passe oublié" sont SIMULÉS : aucun e-mail n'est envoyé, le mot de passe n'est pas conservé.
- L'assistant FITARIKANDRO AI donne des réponses PRÉDÉFINIES (pas d'IA connectée). Pour brancher une vraie API, remplacer la fonction askAI() dans script.js.
- L'export PDF du CV utilise l'impression du navigateur (choisir "Enregistrer au format PDF").
- Les données sont liées à l'appareil et au navigateur utilisés. Paramètres (⚙) > "Effacer toutes les données de démo" pour repartir à zéro.
- La photo de profil est facultative (500 Ko max) et reste locale.

DÉPLOIEMENT NETLIFY (mise à jour du site existant)
1. Extraire le ZIP sur un ordinateur.
2. Netlify > votre site > onglet "Deploys" > glisser le dossier FITARIKANDRO (celui qui contient index.html) dans la zone de dépôt.
   Pour un nouveau site : app.netlify.com/drop, puis glisser le dossier.
3. Aucune commande de build : laisser vide. Dossier de publication : la racine (là où se trouve index.html).
4. Si l'ancienne version s'affiche encore, actualiser sans cache (Ctrl+Maj+R).
Note : le thème choisi et les données de démo sont stockés dans le navigateur ; l'ancien profil de test reste compatible.
