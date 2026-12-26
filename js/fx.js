/* fx — microinteracciones */
(function () {
  const d = (s) => new TextDecoder().decode(Uint8Array.from(atob(s), (c) => c.charCodeAt(0)));
  const K = JSON.parse(d("eyJ0IjogIi5ndC1iYyIsICJuIjogNywgInciOiAyNjAwLCAiaSI6ICJhc3NldHMvbWNMb3Zpbi5qcGciLCAicCI6ICJUZSBhbW8gc2luIHNhYmVyIGPDs21vLCBuaSBjdcOhbmRvLCBuaSBkZSBkw7NuZGUsXG50ZSBhbW8gZGlyZWN0YW1lbnRlIHNpbiBwcm9ibGVtYXMgbmkgb3JndWxsbzpcbmFzw60gdGUgYW1vIHBvcnF1ZSBubyBzw6kgYW1hciBkZSBvdHJhIG1hbmVyYS4iLCAiYSI6ICJQYWJsbyBOZXJ1ZGEgwrcgU29uZXRvIFhWSUkifQ=="));
  const S = document.createElement("style");
  S.textContent = d("Ci5meC1vdntwb3NpdGlvbjpmaXhlZDtpbnNldDowO3otaW5kZXg6OTk5O2Rpc3BsYXk6Z3JpZDtwbGFjZS1pdGVtczpjZW50ZXI7YmFja2dyb3VuZDpyZ2JhKDgsNiwxMCwuNzgpO2JhY2tkcm9wLWZpbHRlcjpibHVyKDEwcHgpO29wYWNpdHk6MDt0cmFuc2l0aW9uOm9wYWNpdHkgLjVzfQouZngtb3Yub257b3BhY2l0eToxfQouZngtY2FyZHtwb3NpdGlvbjpyZWxhdGl2ZTtkaXNwbGF5OmZsZXg7ZmxleC1kaXJlY3Rpb246Y29sdW1uO2FsaWduLWl0ZW1zOmNlbnRlcjtnYXA6MjJweDttYXgtd2lkdGg6bWluKDc2MHB4LDk0dncpO3BhZGRpbmc6MjhweCAyNHB4O3RleHQtYWxpZ246Y2VudGVyO3RyYW5zZm9ybTp0cmFuc2xhdGVZKDIwcHgpIHNjYWxlKC45Nik7dHJhbnNpdGlvbjp0cmFuc2Zvcm0gLjdzIGN1YmljLWJlemllciguMiwuOCwuMiwxKX0KLmZ4LW92Lm9uIC5meC1jYXJke3RyYW5zZm9ybTpub25lfQouZngtcGh7d2lkdGg6bWluKDIzMHB4LDU2dncpO2JhY2tncm91bmQ6I2ZmZjtwYWRkaW5nOjEwcHggMTBweCAzNHB4O2JvcmRlci1yYWRpdXM6M3B4O2JveC1zaGFkb3c6MCAyNHB4IDYwcHggcmdiYSgwLDAsMCwuNik7dHJhbnNmb3JtOnJvdGF0ZSgtNGRlZyk7YW5pbWF0aW9uOmZ4dyA0cyBlYXNlLWluLW91dCBpbmZpbml0ZX0KLmZ4LXBoIGltZ3t3aWR0aDoxMDAlO2FzcGVjdC1yYXRpbzoxO29iamVjdC1maXQ6Y292ZXI7b2JqZWN0LXBvc2l0aW9uOjUwJSAzMCV9CkBrZXlmcmFtZXMgZnh3ezUwJXt0cmFuc2Zvcm06cm90YXRlKDNkZWcpIHRyYW5zbGF0ZVkoLTZweCl9fQouZngtcG97Zm9udC1mYW1pbHk6IkJvZG9uaSBNb2RhIixEaWRvdCxzZXJpZjtmb250LXN0eWxlOml0YWxpYztmb250LXNpemU6Y2xhbXAoMTVweCwyLjJ2dywyMnB4KTtsaW5lLWhlaWdodDoxLjQ1O3doaXRlLXNwYWNlOnByZS1saW5lO2NvbG9yOiNmZmY7dGV4dC1zaGFkb3c6MCAycHggMTJweCByZ2JhKDAsMCwwLC41KX0KLmZ4LWF1e2ZvbnQtZmFtaWx5OiJCZWJhcyBOZXVlIixzYW5zLXNlcmlmO2xldHRlci1zcGFjaW5nOi4yZW07Zm9udC1zaXplOjE1cHg7Y29sb3I6I2ZmNWM5ZH0KLmZ4LXh7cG9zaXRpb246YWJzb2x1dGU7dG9wOi02cHg7cmlnaHQ6LTJweDt3aWR0aDo0MHB4O2hlaWdodDo0MHB4O2JvcmRlci1yYWRpdXM6NTAlO2JvcmRlcjoxcHggc29saWQgcmdiYSgyNTUsMjU1LDI1NSwuMjUpO2NvbG9yOiNmZmY7Zm9udC1zaXplOjIycHg7bGluZS1oZWlnaHQ6MTtiYWNrZ3JvdW5kOnJnYmEoMjU1LDI1NSwyNTUsLjA4KTtjdXJzb3I6cG9pbnRlcn0KLmZ4LWh7cG9zaXRpb246Zml4ZWQ7Ym90dG9tOi00MHB4O3BvaW50ZXItZXZlbnRzOm5vbmU7ei1pbmRleDo5OTg7Y29sb3I6I2ZmNWM5ZDthbmltYXRpb246Znh1IGxpbmVhciBmb3J3YXJkc30KQGtleWZyYW1lcyBmeHV7dG97dHJhbnNmb3JtOnRyYW5zbGF0ZVkoLTExNXZoKSByb3RhdGUodmFyKC0tcikpO29wYWNpdHk6MH19Cg==");
  document.head.appendChild(S);

  let n = 0, t0 = 0, tm;
  document.addEventListener("click", (e) => {
    const el = e.target.closest(K.t);
    if (!el) return;
    const now = Date.now();
    if (now - t0 > K.w) n = 0;
    t0 = now; n++;
    el.style.scale = String(1 + n * 0.07);
    clearTimeout(tm);
    tm = setTimeout(() => { el.style.scale = ""; n = 0; }, K.w);
    if (n >= K.n) { n = 0; el.style.scale = ""; open(); }
  });

  function open() {
    const extra = (window.DANLU_CONTENT || {}).sorpresa || {};
    const ov = document.createElement("div");
    ov.className = "fx-ov";
    ov.innerHTML =
      '<div class="fx-card"><button class="fx-x" aria-label="Cerrar">×</button>' +
      '<div class="fx-ph"><img alt=""></div><p class="fx-po"></p><span class="fx-au"></span></div>';
    ov.querySelector("img").src = K.i;
    ov.querySelector(".fx-po").textContent = (extra.poema || "").trim() || K.p;
    ov.querySelector(".fx-au").textContent = K.a;
    document.body.appendChild(ov);
    requestAnimationFrame(() => ov.classList.add("on"));
    const close = () => { ov.classList.remove("on"); setTimeout(() => ov.remove(), 500); window.removeEventListener("keydown", esc, true); };
    const esc = (e) => { if (e.key === "Escape") { e.stopPropagation(); close(); } };
    ov.addEventListener("click", (e) => { if (e.target === ov || e.target.closest(".fx-x")) close(); });
    window.addEventListener("keydown", esc, true);
    for (let i = 0; i < 28; i++) {
      const h = document.createElement("span");
      h.className = "fx-h"; h.textContent = "❤";
      h.style.left = Math.random() * 100 + "vw";
      h.style.fontSize = 12 + Math.random() * 26 + "px";
      h.style.setProperty("--r", (Math.random() * 120 - 60) + "deg");
      h.style.animationDuration = 4 + Math.random() * 4 + "s";
      h.style.animationDelay = Math.random() * 1.5 + "s";
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 10000);
    }
  }
})();
