MVUTU PRODUCTION — SITE WEB

FICHIERS (tous au même niveau, aucun dossier)
- index.html      : la page du site
- style.css       : le design
- script.js       : affichage automatique des applications
- apps.js         : tes applications, e-mail et réseaux sociaux (le fichier à modifier)
- logo.svg        : logo MVUTU PRODUCTION
- developpeur.jpg  : ta photo (section À propos)
- accueil-1.jpg, accueil-2.jpg : images de la page d’accueil
- tutondele-1, 2, 4, 5, 6 (.jpg) : captures d’écran de Tutondele
- logo_tutondele.png : icône de Tutondele
- makaya-1 à makaya-4 (.jpg) : captures d’écran de Makaya
- logo_makaya.png : icône de Makaya

PUBLIER SUR GITHUB PAGES
1. Ouvre ton dépôt du site sur github.com.
2. Add file > Upload files, puis glisse TOUS les fichiers ci-dessus (pas le ZIP).
3. Commit changes.
4. Settings > Pages > Deploy from a branch > main > /(root) > Save.
5. Adresse : https://TON-PSEUDO.github.io/NOM-DU-DEPOT/

AJOUTER UN E-MAIL ET DES RÉSEAUX
Dans apps.js, remplis contact.email et contact.socials.

AJOUTER UNE AUTRE APPLICATION
Le site accepte autant d’applications que tu veux. Dans apps.js, duplique un bloc { ... } (sépare les blocs par une virgule) : change name, description, version, size, icon (nom du fichier image placé à côté d’index.html) et downloadUrl.

IMPORTANT
Le site est public : ne mets aucun mot de passe ni fichier confidentiel dans le dépôt.

COMPTEUR DE TÉLÉCHARGEMENTS
Le site affiche automatiquement le nombre de téléchargements de chaque APK hébergé dans GitHub Releases (lien du type https://github.com/.../releases/download/.../fichier.apk). Le compteur est celui de GitHub : il augmente à chaque téléchargement du fichier et se met à jour toutes les 10 minutes environ. Avec un lien Google Drive, il n'est pas disponible.

CAPTURES D’ÉCRAN D’UNE APPLICATION
Dans apps.js, ajoute screenshots: ["capture-1.jpg", "capture-2.jpg"] dans le bloc de l’application, et place les images à côté d’index.html. Elles défilent sur le côté et s’agrandissent au clic.
