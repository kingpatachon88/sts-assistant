# Voitures STS — Hiver 2027 · prototype Android 0.1.0

Application indépendante pour les chauffeurs de réserve. Projet non officiel.
Ce dossier contient le **code source**, pas un APK installable. La compilation
et le test sur un téléphone restent à réaliser : l'environnement de création
ne possède pas le SDK Android ni Gradle.

## Fonctionnement prévu

- Au lancement, la WebView Android ouvre https://ws.sts.qc.ca:8443/chauffeur/.
- Le bouton Actualiser recharge le portail. Les mises à jour du portail lui-même
  continuent de fonctionner sans modification.
- Le script local détecte les nouvelles lignes de la colonne Voiture.
- Les numéros reconnus ouvrent la fiche PDF locale dans le lecteur de l'application.
- Si aucune voiture n'est reconnue, deux fiches de test apparaissent (59 et 201).
- Le lecteur offre navigation par page, zoom et retour au portail.
- 238 fiches, 772 pages d'origine. Les documents sont inclus dans les assets.
  Les fiches saisonnières ne s'actualisent pas automatiquement sur Internet.
- Aucune publicité, aucun compte ajouté, aucun serveur intermédiaire.
- La seule permission demandée est l'accès Internet. Le certificat HTTPS reste
  vérifié normalement. Les liens PDF sont interceptés localement et ne correspondent
  à aucun serveur.

## Compilation et essais

Ouvrir ce projet dans Android Studio (JDK 17 compatible, Android SDK Platform 35,
Android Gradle Plugin 8.7.3 et Gradle 8.9). Les dépendances du kit de compilation
doivent être téléchargées depuis les dépôts officiels. Aucune bibliothèque
applicative tierce n'est nécessaire.

- Construire l'APK de test : Build > Build App Bundles or APKs > Build APK(s)
  ou, avec Gradle 8.9 installé : `gradle :app:assembleDebug`.
- Installer sur un appareil Android autorisé et vérifier que le vrai portail
  apparaît, que les deux fiches s'ouvrent et que Retour et Actualiser fonctionnent.
- Après la reprise des sélections, vérifier les véritables tableaux,
  l'actualisation, l'association voiture/fiche, et l'absence de sélection
  involontaire.
- Ne diffuser qu'après test et signature de version de production dans un
  environnement approprié. Conserver la clé de signature en lieu sûr pour
  permettre les mises à jour. Les appareils Android peuvent exiger une
  confirmation ou d'autres vérifications lors d'une installation privée.
- Les documents sont professionnels : vérifier l'autorisation de diffusion
  avant de remettre le fichier à d'autres personnes ou de le publier.

## Contrôles effectués à la création

`node tests/test-enhance.cjs` valide le script sur des tableaux simulés,
les deux liens de démonstration, le changement dynamique d'attributions,
les numéros de semaine et de fin de semaine, les numéros inconnus, ainsi que
les 238 fichiers. Les 772 pages ont été vérifiées par extraction du numéro
de voiture. Les XML sont syntaxiquement valides. La compilation Java/Android,
l'interception des liens et le lecteur PDF n'ont pas été exécutés sur Android.
