/*
  CONFIGURATION DU SITE — c’est le seul fichier à modifier : toutes tes applications sont listées ici.
  Pour ajouter une application : duplique un bloc { ... } dans « apps »,
  puis change name, description, version, size, icon et downloadUrl.
  downloadUrl = lien direct vers l’APK (GitHub Releases ou Google Drive).
*/
const apps = [
  {
    name: "Tutondele",
    description: "Lisez et écrivez en Mandombe : scannez un texte en alphabet latin et obtenez sa version en écriture Mandombe.",
    version: "1.0.0",
    size: "", // ex. "25 Mo" (laisse vide pour ne pas l’afficher)
    category: "Kimbanguiste · Android",
    icon: "logo_tutondele.png",
    screenshots: ["tutondele-1.jpg", "tutondele-2.jpg"], // captures d’écran (images à côté d’index.html)
    downloadUrl: "https://github.com/Beni2mvutu/MVUTU_PRODUCTION/releases/download/v1.0.0-MVUTU-PRODUCTION/TUTONDELE_ANDROID_V1.apk"
  }
  // Pour ajouter une autre application : copie le bloc ci-dessous, enlève les // et remplis-le.
  // ,{
  //   name: "Nom de l’application",
  //   description: "Description courte en une ou deux phrases.",
  //   version: "1.0.0",
  //   size: "25 Mo",
  //   category: "Kimbanguiste · Android",
  //   icon: "icone-de-l-application.png", // image placée à côté d’index.html
  //   screenshots: ["capture-1.jpg", "capture-2.jpg"], // facultatif
  //   downloadUrl: "LIEN_DIRECT_DE_L_APK"
  // }
];

// Coordonnées et réseaux : laisse vide ("") ce que tu ne veux pas afficher.
const contact = {
  email: "", // ex. "contact@exemple.com"
  socials: [
    { label: "TikTok", url: "https://www.tiktok.com/@mvutu_makaya_beni" },
    { label: "YouTube", url: "https://www.youtube.com/channel/UCN38GPymYa3vBcsrdI4CVlA" },
    { label: "Facebook", url: "https://www.facebook.com/beni.mvutu" },
    { label: "Instagram", url: "https://www.instagram.com/beni_mvutu" }
  ]
};
