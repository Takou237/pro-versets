# TODO — PRO VERSETS+ (Application mobile Expo / APK)

Référence fonctionnelle complète : `https://bnk-five.vercel.app/#` (v2.44.2, auditée A–Z le 2026-12-09).

## Socle UI déjà en place (v1 — remodelage des captures)
- [x] Modale d'ouverture (« Verset d'ouverture » — Josué 1:8 + lecture vocale)
- [x] Barre supérieure & Navigation inférieure (5 onglets)
- [x] Onglet Focus (`FocusScreen.tsx`)
- [x] Onglet Avancer (`AvancerScreen.tsx`)
- [x] Onglet Parcours (`ParcoursScreen.tsx`)
- [x] Onglet Défi (`DefiScreen.tsx`)
- [x] Onglet Progression (`ProgressionScreen.tsx`)
- [x] Espace Bible (`BibleScreen.tsx`)
- [x] Modale Profil & Modale Notifications (`GlobalModals.tsx`)
- [x] Page Paramètres (`SettingsScreen.tsx`)
- [x] Écran Ma Collection & Assistant Nouvel engagement (`SecondaryScreens.tsx`)
- [x] Écran M'entraîner (`PracticeScreen.tsx`) & Studio Défi (`StudioScreen.tsx`)
- [x] Configuration `eas.json` pour build APK Android

---

## Travail restant à faire (parité complète avec la version web A–Z)

### 1. Données & Corpus biblique
- [ ] **Corpus complet 700 passages (LS1910)** : remplacer l'échantillon actuel (`src/data/verses.ts`) par les 700 passages (`v05-700`, 21 catégories, thèmes, mots-clés, niveaux `N1`–`N4`, `motsData`, `refOptions`).
- [ ] **Bible complète Louis Segond 1910** : intégrer les 66 livres et 1 189 chapitres dans `src/data/bible.ts` + reprise exacte au dernier verset lu.

### 2. Moteur de maîtrise, Parcours & Progression
- [ ] **Sceaux de mémoire (Protocole 02)** : implémenter la logique *Retrouvé* → *Retenu* → *Ancré* (3 rappels autonomes sur 3 jours distincts, dont 1er et dernier à ≥ 10 jours d'écart) et les statuts complets (`nouveau`, `decouvert`, `en_cours`, `en_progression`, `a_renforcer`, `a_confirmer`, `maitrise`).
- [ ] **Parcours des 12 tribus (`src/data/tribes.ts` & `ParcoursScreen.tsx`)** :
  - [ ] Corriger les seuils cumulés officiels (`12, 26, 42, 59, 78, 100, 126, 157, 194, 238, 290, 342`).
  - [ ] Ajouter le barème d'étoiles (`+3 / +2 / +1 / 0 / -1 / -2`), la matrice `N1`–`N4`, les bonus de déblocage (`+5 / +6 / +7`) et la pénalité de rétrogradation (`-3`).
  - [ ] Ajouter les sous-écrans : *Toute la route*, *Comprendre mon parcours*, *Mon Évolution*, *Mon activité*, *Détail tribu*.
- [ ] **Progression (`ProgressionScreen.tsx`)** :
  - [ ] Remplacer la plage de dates codée en dur (`Du 10 novembre 2026... · Africa/Lagos`) par un vrai calcul dynamique selon le filtre (*Jour*, *Semaine*, *Mois*, *Période* personnalisée) et le fuseau local.
  - [ ] Ajouter la courbe interactive datée, l'écran **Analyser** (Volume vs Efficacité, Fiabilité, Comparaison) et le détail des **21 albums** dans *Ma Collection*.

### 3. Modes de jeu, Défi & Voix
- [ ] **Flux Défi complet** : Studio (*Studio actuel*, *Grande Salle*, *Bibliothèque*) → Concentration → Quiz (*Mots du verset*, *Retrouver la référence* Livre/Chapitre/Verset, *Dictée vocale*, *Chrono global*) → Résultat → Classement → Rapport détaillé.
- [ ] **Mode Entre amis (local)** : saisie de 2 à 4 challengers sur l'appareil et gestion des tours/manches.
- [ ] **Réglages du jeu complets** : type de jeu, difficulté (`Facile`, `Moyen`, `Maîtrise`, `Pro`), format (`Classique`, `Contre-la-montre`), longueur solo (`5/8/10`), manches 2 joueurs, ambiance & coach.
- [ ] **Reconnaissance vocale mobile** : intégrer la dictée vocale `fr-FR` (avec repli texte/mots et détection *« non, je corrige »*) pour remplacer la simulation web.
- [ ] **Défi Bonus Kids** : créer l'espace enfants (Espace parent protégé par code à 6 chiffres, profils enfants, 7 niveaux progressifs, format qualification / demi-finale / finale).

### 4. Avancer, Bible Hub, Social & Paramètres
- [ ] **Avancer (`AvancerScreen.tsx`)** : ajouter *Ma feuille de route*, *État des lieux*, *Explorer* (filtres multi-critères), et l'écran *Apprendre* (en évitant le bug d'affichage `null` présent sur le web).
- [ ] **Hub Bible (`BibleScreen.tsx`)** : ajouter les plans de lecture/mémorisation, rappels/agenda, passages *À méditer* / *Favoris* / *À relire*.
- [ ] **Compte en ligne & Défis à distance** : connexion/inscription (pseudo + mot de passe), création et accès aux défis à distance / invitations.
- [ ] **Paramètres (`SettingsScreen.tsx`)** : test réel permission micro, choix voix/vitesse `expo-speech`, export/import JSON réel des données locales.

### 5. Fidélité visuelle & Front-end (rendu identique au site web)
- [ ] **En-tête (`TopBar.tsx`) & Salutation (`FocusScreen.tsx`)** : ajouter la variante `Niv. X` + `Y j` sur les onglets *Avancer*, *Défi* et *Progression*, et afficher la salutation dynamique (*Bonjour / Bonsoir / Bonne nuit <Nom>*) sur *Focus*.
- [ ] **Barre de navigation (`BottomTabBar.tsx`)** : remplacer les icônes `Ionicons` par les 5 illustrations officielles (`menu-focus.webp`, `menu-avancer.webp`, `menu-parcours.webp`, `menu-defi.webp`, `menu-progression.webp`).
- [ ] **Bannières illustrées** : intégrer les illustrations de fond à droite sur les cartes-bannières *Avancer*, *Défi*, *Défi Bonus Kids* (`studio.webp`) et *Bible* (*Commencer ma lecture*).
- [ ] **Parcours (`ParcoursScreen.tsx`)** : intégrer les 12 emblèmes vectoriels dorés (`emblem_*.svg` pour la carte héros et la grille 4×3 *Mes récompenses*) et le dock flottant **`► Continuer`** avec les pilules *Comprendre mon parcours* / *Mon Évolution*.
- [ ] **Studio, Quiz & Rapport** :
  - [ ] Aligner `StudioScreen.tsx` sur la scène 3D du site (rideaux/projecteurs, médaillon avec couronne, podium + livre doré, 3 thèmes : *Studio actuel*, *Grande Salle*, *Bibliothèque*).
  - [ ] Créer l'écran **Quiz** immersif (livre doré, slots `Ma réponse · 0/3 mots` ou `Livre / Chapitre / Verset`, tuiles animées avec `+5/+3/+2 pts`, bandeau *Bravo / Parfait / Magistral*).
  - [ ] Créer l'écran **Rapport / Résultat** (note moyenne en grand, carte ampoule *Ma prochaine action*, liste des scores par question).
- [ ] **Ambiance, Modales & Typographie (`tokens.ts`, `UI.tsx`)** : ajouter les particules dorées d'arrière-plan (désactivables si animations réduites), uniformiser les *bottom sheets* avec bordure supérieure `#70bcff` + bouton `✕` circulaire, et charger une police Serif dédiée via `expo-font` pour les titres et références.

### 6. Qualité, Accessibilité & Build APK
- [ ] Corriger les points d'accessibilité identifiés lors de la QA (labels de boutons manquants, gestion du focus à la fermeture des modales, attributs de champs).
- [ ] Installer/vérifier les dépendances locales (`npm install` / `npx expo-doctor`), puis valider `npx tsc --noEmit` et `npx expo lint`.
- [ ] Générer et tester le build APK final via EAS (`npx eas-cli@latest build -p android --profile preview`).
