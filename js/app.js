(function () {
  const C = window.DANLU_CONTENT;
  const get = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), C);

  /* ---- 1. Volcar textos desde content.js ---- */
  document.querySelectorAll("[data-c]").forEach((el) => {
    const v = get(el.dataset.c);
    if (v != null) el.textContent = v;
  });
  document.querySelectorAll("[data-list]").forEach((ul) => {
    (get(ul.dataset.list) || []).forEach((txt) => {
      const li = document.createElement("li");
      li.textContent = txt;
      ul.appendChild(li);
    });
  });

  /* ---- 1b. Imágenes del selector: prueba dan-logo / lu-logo en varios formatos
         y, si todavía no existen, usa la foto de respaldo ---- */
  document.querySelectorAll("img[data-fallback]").forEach((img) => {
    const queue = img.dataset.fallback.split("|");
    const next = () => {
      const src = queue.shift();
      if (!src) return;
      if (!queue.length) img.classList.add("is-fallback"); // última opción = foto de portada
      img.src = src;
    };
    img.addEventListener("error", next);
    if (img.complete && img.naturalWidth === 0) next(); // falló antes de que corriera el script
  });

  /* ---- 2. Escalar cada portada al viewport ---- */
  const covers = [...document.querySelectorAll(".cover")];
  function fit() {
    const vw = window.innerWidth, vh = window.innerHeight;
    covers.forEach((c) => {
      const w = +c.dataset.w, h = +c.dataset.h;
      const mx = vw < 560 ? 1 : 0.92; // en celular la portada usa todo el ancho
      const s = Math.min((vw * mx) / w, (vh * 0.9) / h);
      c.style.setProperty("--s", s.toFixed(4));
    });
  }
  window.addEventListener("resize", fit);
  fit();

  /* ---- 3. Navegación entre vistas (hash) ---- */
  const views = {
    entry: document.getElementById("view-entry"),
    lucero: document.getElementById("view-lucero"),
    daniel: document.getElementById("view-daniel"),
    pareja: document.getElementById("view-pareja"),
  };
  function show(name) {
    if (!views[name]) name = "entry";
    Object.entries(views).forEach(([k, el]) => el.classList.toggle("is-active", k === name));
    document.body.dataset.view = name;
  }
  function go(name) {
    const hash = name === "entry" ? "#/" : "#/" + name;
    if (location.hash !== hash) location.hash = hash;
    else show(name);
  }
  window.addEventListener("hashchange", () => show(location.hash.replace(/^#\/?/, "") || "entry"));
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-go]");
    if (t) go(t.dataset.go);
  });
  show(location.hash.replace(/^#\/?/, "") || "entry");

  /* ---- 4. Teclado: ← → para elegir, Enter para entrar, Esc para volver ---- */
  const picks = [...document.querySelectorAll(".pick")];
  let sel = -1;
  function select(i) {
    sel = (i + picks.length) % picks.length;
    picks.forEach((p, k) => p.classList.toggle("is-selected", k === sel));
    picks[sel].focus({ preventScroll: true });
  }
  picks.forEach((p, i) => {
    p.addEventListener("mouseenter", () => select(i));
    p.addEventListener("mouseleave", clearSel); // el borde solo mientras está el mouse encima
  });
  function clearSel() {
    sel = -1;
    picks.forEach((p) => { p.classList.remove("is-selected"); p.blur(); });
  }
  document.addEventListener("keydown", (e) => {
    const v = document.body.dataset.view;
    if (v === "entry") {
      if (e.key === "ArrowLeft") select(sel < 0 ? 0 : sel - 1);
      if (e.key === "ArrowRight") select(sel < 0 ? 1 : sel + 1);
      if (e.key === "Enter" && e.target.classList.contains("heart")) go("pareja");
    } else {
      if (e.key === "Escape") go("entry");
      if (v !== "pareja" && (e.key === "ArrowLeft" || e.key === "ArrowRight")) go(v === "lucero" ? "daniel" : "lucero");
    }
  });
})();
