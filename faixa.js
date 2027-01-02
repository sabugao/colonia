/* colonia — faixa de fatos da home.
   Entra logo abaixo da capa, responde em três segundos quem, quando e com quantas famílias.
   Sai quando a rota muda. Não toca em mais nada do site. */
(function () {
  var FATOS = [
    { v: "Extrema, MG", t: "1h30 de São Paulo" },
    { v: "8 famílias", t: "por data, no máximo" },
    { v: "3 a 8 anos", t: "crianças com os adultos junto" },
    { v: "Sáb 9h \u2192 Dom 16h", t: "dois dias, uma noite" }
  ];

  var CSS = [
    "#col-faixa{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));",
    "border-top:1px solid var(--col-line);border-bottom:1px solid var(--col-line);",
    "background:var(--col-green);color:var(--col-cream)}",
    "#col-faixa .col-faixa-c{padding:22px 26px 24px;border-left:1px solid var(--col-line)}",
    "#col-faixa .col-faixa-c:first-child{border-left:0;padding-left:56px}",
    "#col-faixa .col-faixa-v{margin:0;font-family:'Aime',Georgia,serif;font-weight:500;",
    "font-size:clamp(19px,1.75vw,26px);line-height:1.15;letter-spacing:-.01em}",
    "#col-faixa .col-faixa-t{margin:6px 0 0;font-size:12.5px;line-height:1.4;color:var(--col-ink-2)}",
    "@media(max-width:900px){#col-faixa{grid-template-columns:repeat(2,minmax(0,1fr))}",
    "#col-faixa .col-faixa-c{padding:18px 18px 20px}#col-faixa .col-faixa-c:first-child{padding-left:18px}",
    "#col-faixa .col-faixa-c:nth-child(odd){border-left:0}",
    "#col-faixa .col-faixa-c:nth-child(n+3){border-top:1px solid var(--col-line)}}"
  ].join("");

  function ehHome() {
    return location.pathname === "/" || location.pathname === "/index.html";
  }

  function estilo() {
    if (document.getElementById("col-faixa-css")) return;
    var s = document.createElement("style");
    s.id = "col-faixa-css";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function montar() {
    if (document.getElementById("col-faixa")) return;
    var hero = document.querySelector(".col-hero");
    if (!hero || hero.classList.contains("col-hero--pagina")) return;
    estilo();
    var el = document.createElement("div");
    el.id = "col-faixa";
    el.innerHTML = FATOS.map(function (f) {
      return '<div class="col-faixa-c"><p class="col-faixa-v">' + f.v + "</p>" +
        '<p class="col-faixa-t">' + f.t + "</p></div>";
    }).join("");
    hero.insertAdjacentElement("afterend", el);
    ajustarAltura();
    observarAltura();
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(ajustarAltura).catch(function () {}); }
  }


  function ajustarAltura() {
    var el = document.getElementById("col-faixa");
    var hero = document.querySelector(".col-hero");
    if (!el || !hero || hero.classList.contains("col-hero--pagina")) return;
    var h = el.offsetHeight;
    if (!h) return;
    hero.style.minHeight = "calc(100svh - " + h + "px)";
  }

  function observarAltura() {
    var el = document.getElementById("col-faixa");
    if (!el || typeof ResizeObserver === "undefined") return;
    try { new ResizeObserver(function () { ajustarAltura(); }).observe(el); } catch (e) {}
  }

  function reposicionar() {
    var el = document.getElementById("col-faixa");
    if (!el) return;
    var hero = document.querySelector(".col-hero");
    if (!hero || hero.classList.contains("col-hero--pagina") || !hero.parentNode) return;
    if (el.previousSibling === hero) return;
    if (hero.nextSibling) hero.parentNode.insertBefore(el, hero.nextSibling);
    else hero.parentNode.appendChild(el);
  }

  function remover() {
    var el = document.getElementById("col-faixa");
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }

  function sincronizar() {
    if (ehHome()) {
      if (!document.getElementById("col-faixa")) montar();
      else reposicionar();
    } else {
      remover();
    }
  }

  ["pushState", "replaceState"].forEach(function (k) {
    var orig = history[k];
    if (typeof orig !== "function" || orig.__colFaixa) return;
    var wrapped = function () {
      var r = orig.apply(this, arguments);
      setTimeout(sincronizar, 60);
      return r;
    };
    wrapped.__colFaixa = true;
    history[k] = wrapped;
  });
  window.addEventListener("popstate", function () { setTimeout(sincronizar, 60); });
  window.addEventListener("resize", function () { setTimeout(ajustarAltura, 120); });

  function iniciar() {
    if (!document.body) return;
    sincronizar();
    var tentativas = 0;
    var t = setInterval(function () {
      tentativas++;
      if (ehHome() && !document.getElementById("col-faixa")) montar();
      if (tentativas > 12) clearInterval(t);
    }, 250);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
