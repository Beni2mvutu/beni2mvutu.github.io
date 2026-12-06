(function () {
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };

  // Compteur de téléchargements (GitHub Releases)
  const ghInfo = url => {
    const m = /^https:\/\/github\.com\/([^/]+)\/([^/]+)\/releases\/download\/([^/]+)\/([^/?#]+)/.exec(url || "");
    return m && { owner: m[1], repo: m[2], tag: decodeURIComponent(m[3]), file: decodeURIComponent(m[4]) };
  };
  async function downloadCount(info) {
    const key = "dl:" + info.owner + "/" + info.repo + "/" + info.tag + "/" + info.file;
    try {
      const c = JSON.parse(localStorage.getItem(key) || "null");
      if (c && Date.now() - c.t < 600000) return c.n;
    } catch (e) {}
    const r = await fetch("https://api.github.com/repos/" + info.owner + "/" + info.repo + "/releases/tags/" + encodeURIComponent(info.tag));
    if (!r.ok) throw new Error("api");
    const asset = (await r.json()).assets.find(a => a.name === info.file);
    if (!asset) throw new Error("asset");
    try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), n: asset.download_count })); } catch (e) {}
    return asset.download_count;
  }

  // Visionneuse d’images (clic sur une capture d’écran)
  const viewer = el("dialog", "viewer"); const viewerImg = el("img"); viewer.append(viewerImg);
  viewer.addEventListener("click", () => viewer.close());
  document.body.append(viewer);

  // Applications (présentation type boutique d’applications)
  const list = document.getElementById("appList");
  apps.forEach(app => {
    const ready = Boolean(app.downloadUrl && app.downloadUrl.trim());
    const row = el("article", "app");

    const top = el("div", "app-top");
    const icon = el("img", "app-icon"); icon.src = app.icon || "logo.svg"; icon.alt = "Icône de " + app.name; icon.width = 96; icon.height = 96;
    const info = el("div", "app-info");
    info.append(el("h3", "", app.name), el("p", "app-dev", app.developer || "MVUTU PRODUCTION"), el("span", "chip", app.category || "Application"));
    const cta = el(ready ? "a" : "span", "btn " + (ready ? "btn-primary" : "btn-off"), ready ? "Télécharger l’APK" : "Bientôt disponible");
    if (ready) { cta.href = app.downloadUrl; cta.rel = "noopener"; cta.setAttribute("download", ""); }
    top.append(icon, info, cta);
    row.append(top);

    const meta = el("dl", "app-meta");
    [["Version", app.version], ["Taille", app.size]].forEach(([k, v]) => {
      if (!v) return;
      const d = el("div"); d.append(el("dt", "", k), el("dd", "", v)); meta.append(d);
    });
    const gh = ghInfo(app.downloadUrl);
    if (gh) {
      const d = el("div"), dd = el("dd", "", "…");
      d.append(el("dt", "", "Téléchargements"), dd); meta.prepend(d);
      downloadCount(gh).then(n => { dd.textContent = n.toLocaleString("fr-FR"); }).catch(() => d.remove()).finally(() => { if (!meta.children.length) meta.remove(); });
    }
    if (meta.children.length) row.append(meta);

    if (app.screenshots && app.screenshots.length) {
      const shots = el("div", "shots");
      shots.setAttribute("role", "list"); shots.setAttribute("aria-label", "Captures d’écran de " + app.name);
      app.screenshots.forEach((src, i) => {
        const img = el("img"); img.src = src; img.alt = "Capture d’écran " + (i + 1) + " de " + app.name; img.loading = "lazy"; img.tabIndex = 0; img.setAttribute("role", "listitem");
        const open = () => { viewerImg.src = src; viewerImg.alt = img.alt; viewer.showModal(); };
        img.addEventListener("click", open);
        img.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
        shots.append(img);
      });
      row.append(shots);
    }

    row.append(el("p", "app-desc", app.description));
    list.append(row);
  });

  // Icônes des réseaux (SVG intégrés, aucune image à ajouter)
  const svg = d => '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" focusable="false"><path d="' + d + '"/></svg>';
  const ICONS = {
    facebook: svg("M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"),
    youtube: svg("M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"),
    tiktok: svg("M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"),
    instagram: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg>',
    email: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></svg>',
    lien: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>'
  };
  const iconFor = (label, url) => {
    const t = (label + " " + url).toLowerCase();
    if (url.startsWith("mailto:")) return ICONS.email;
    if (t.includes("facebook") || t.includes("fb.com")) return ICONS.facebook;
    if (t.includes("youtube") || t.includes("youtu.be")) return ICONS.youtube;
    if (t.includes("tiktok")) return ICONS.tiktok;
    if (t.includes("instagram")) return ICONS.instagram;
    return ICONS.lien;
  };

  // Contact
  const box = document.getElementById("contactLinks");
  const links = [];
  if (contact.email) links.push({ label: "Envoyer un e-mail", url: "mailto:" + contact.email, primary: true });
  (contact.socials || []).forEach(s => links.push({ label: s.label, url: s.url }));
  if (links.length) {
    links.forEach(l => {
      const a = el("a", "btn " + (l.primary ? "btn-primary" : "btn-outline"));
      a.insertAdjacentHTML("beforeend", iconFor(l.label, l.url)); a.append(l.label);
      a.href = l.url; if (!l.url.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener"; }
      box.append(a);
    });
  } else {
    box.append(el("p", "muted", "Les coordonnées seront publiées prochainement."));
  }

  document.getElementById("year").textContent = new Date().getFullYear();

  // Menu mobile
  const toggle = document.getElementById("menuToggle"), nav = document.getElementById("nav");
  const setOpen = open => { nav.classList.toggle("open", open); toggle.setAttribute("aria-expanded", String(open)); };
  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setOpen(false); });
})();
