MVUTU PRODUCTION — SITE WEB

CONTENU
- index.html : page principale
- style.css : design et adaptation mobile
- apps.js : liste des applications et liens de téléchargement
- script.js : affichage automatique des cartes
- assets/ : logos et icônes

PUBLICATION GRATUITE SUR GITHUB PAGES
1. Connecte-toi à https://github.com
2. Crée un nouveau dépôt nommé exactement : mvutu-production
3. Choisis Public et crée le dépôt.
4. Dans le dépôt, clique Add file > Upload files.
5. Décompresse ce ZIP sur ton appareil puis téléverse le CONTENU du dossier (index.html, style.css, apps.js, script.js, README-FR.txt et le dossier assets). Ne téléverse pas uniquement le ZIP.
6. Clique Commit changes.
7. Ouvre Settings > Pages.
8. Dans Build and deployment, choisis Deploy from a branch.
9. Choisis branch main et folder /(root), puis Save.
10. Attends la publication. L'adresse sera :
    https://TON-PSEUDO.github.io/mvutu-production/

AJOUTER LES APK
Recommandation : utilise GitHub Releases pour chaque application :
- Ouvre le dépôt de l'application, puis Releases > Create a new release.
- Ajoute le fichier .apk à la release et publie-la.
- Copie le lien direct de l'asset APK.
- Ouvre apps.js et colle ce lien entre les guillemets de downloadUrl.
- Mets aussi à jour version et size.
- Téléverse apps.js modifié dans le dépôt du site.

AJOUTER D'AUTRES APPLICATIONS
Dans apps.js, ajoute un autre objet dans le tableau apps. Exemple :
{
  name: "Nom de l'application",
  description: "Description courte",
  version: "1.0.0",
  size: "25 Mo",
  category: "Application Android",
  icon: "assets/mon-icone.png",
  downloadUrl: "LIEN_DIRECT_DE_L_APK"
}

RÉSEAUX SOCIAUX
Dans apps.js, complète le tableau socials :
const socials = [
  { label: "Facebook", url: "https://facebook.com/TON-PROFIL" },
  { label: "TikTok", url: "https://tiktok.com/@TON-COMPTE" }
];

IMPORTANT
- Le dépôt du site doit être public pour GitHub Pages avec GitHub Free.
- Le site est public : ne mets aucun mot de passe, clé privée, fichier personnel ou donnée confidentielle dans ce dépôt.
- GitHub Pages héberge les fichiers du site statique, pas un serveur PHP/Python.
- Les APK volumineux sont à héberger séparément. Vérifie les limites et conditions actuelles de GitHub Releases et de tout service de stockage utilisé.
