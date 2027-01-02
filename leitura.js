/* colonia — faixa "Para ler" na home: caminho para /manifesto e /jornal.
   Entra logo antes do fecho "O próximo passo é escolher uma data." (.col-sec--cta).
   Mesma estrutura de "Como começa": .col-sec + kicker + h2 + grade de fios (.col-step).
   Usa os tokens do tema, então acompanha claro e escuro. */
(function () {
  var ID = "col-leitura";
  var CSS = [
    "#" + ID + " .col-lei-steps{grid-template-columns:repeat(2,minmax(0,1fr))}",
    "#" + ID + " a.col-step{text-decoration:none;color:inherit}",
    "#" + ID + " a.col-step:last-child{border-right:0}",
    "#" + ID + " a.col-step:hover h3{color:var(--col-ochre)}",
    "#" + ID + " .col-lei-mais{margin-top:10px;display:inline-flex;align-items:center;gap:8px;",
    "font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--col-ochre)}",
    "#" + ID + " .col-lei-mais svg{transition:transform .2s ease}",
    "#" + ID + " a.col-step:hover .col-lei-mais svg{transform:translateX(3px)}",
    "@media (max-width:760px){#" + ID + " .col-lei-steps{grid-template-columns:minmax(0,1fr)}",
    "#" + ID + " a.col-step{border-right:0;padding-left:0}}",
    "@media (prefers-reduced-motion:reduce){#" + ID + " .col-lei-mais svg{transition:none}}"
  ].join("");

  var SETA = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>';

  function montar() {
    if (document.getElementById(ID)) return document.getElementById(ID);
    if (!document.head) return null;
    if (!document.getElementById(ID + "-css")) {
      var st = document.createElement("style");
      st.id = ID + "-css";
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    var sec = document.createElement("section");
    sec.id = ID;
    sec.className = "col-sec";
    sec.setAttribute("aria-labelledby", ID + "-titulo");
    sec.innerHTML =
      '<p class="col-kicker">Para ler</p>' +
      '<h2 class="col-h2" id="' + ID + '-titulo">O que sustenta a ideia, escrito.</h2>' +
      '<div class="col-steps col-lei-steps">' +
        '<a class="col-step" href="/manifesto"><h3 class="col-h3">O manifesto</h3>' +
          '<p class="col-body">Por que a colonia existe, em uma página.</p>' +
          '<span class="col-lei-mais">Ler' + SETA + '</span></a>' +
        '<a class="col-step" href="/jornal"><h3 class="col-h3">O jornal</h3>' +
          '<p class="col-body">Textos sobre a vida na colonia. Sem pressa, e sem novidade.</p>' +
          '<span class="col-lei-mais">Ler' + SETA + '</span></a>' +
      '</div>';
    return sec;
  }

  function posicionar() {
    var sec = montar();
    if (!sec) return false;
    var cta = document.querySelector(".col-sec--cta");
    if (!cta || !cta.parentNode) return false;
    if (sec.nextElementSibling === cta && sec.parentNode === cta.parentNode) return true;
    cta.parentNode.insertBefore(sec, cta);
    return true;
  }

  function iniciar() {
    if (!document.body) return;
    var tentativas = 0;
    var t = setInterval(function () {
      tentativas++;
      if (posicionar() || tentativas > 80) clearInterval(t);
    }, 350);
    posicionar();
    window.addEventListener("popstate", function () { setTimeout(posicionar, 60); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
