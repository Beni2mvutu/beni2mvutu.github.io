const grid = document.getElementById("appGrid");
apps.forEach(app => {
  const ready = Boolean(app.downloadUrl && app.downloadUrl.trim());
  const card = document.createElement("article");
  card.className = "app-card";
  const head = document.createElement("div"); head.className = "app-head";
  const icon = document.createElement("img"); icon.className = "app-icon"; icon.src = app.icon || "logo.svg"; icon.alt = "";
  const titleWrap = document.createElement("div");
  const title = document.createElement("h3"); title.textContent = app.name;
  const tag = document.createElement("div"); tag.className = "app-tag"; tag.textContent = app.category || "Application";
  titleWrap.append(title, tag); head.append(icon, titleWrap);
  const desc = document.createElement("p"); desc.textContent = app.description;
  const meta = document.createElement("div"); meta.className = "app-meta";
  meta.textContent = `Version : ${app.version || "—"}  •  Taille : ${app.size || "—"}`;
  const link = document.createElement(ready ? "a" : "span"); link.className = "download" + (ready ? "" : " disabled");
  link.textContent = ready ? "Télécharger l'APK ↓" : "Lien de téléchargement à ajouter";
  if (ready) { link.href = app.downloadUrl; link.target = "_blank"; link.rel = "noopener"; }
  card.append(head, desc, meta, link); grid.append(card);
});
const socialContainer = document.getElementById("socialLinks");
if (socials.length) socials.forEach(item => {
  const a = document.createElement("a"); a.textContent = item.label; a.href = item.url; a.target = "_blank"; a.rel = "noopener"; socialContainer.append(a);
});
else { const note = document.createElement("span"); note.className = "hint"; note.textContent = "Les liens des réseaux sociaux seront ajoutés ici."; socialContainer.append(note); }
document.getElementById("year").textContent = new Date().getFullYear();
const toggle = document.getElementById("menuToggle"), nav = document.getElementById("nav");
toggle.addEventListener("click", () => { const open = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", String(open)); });
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
