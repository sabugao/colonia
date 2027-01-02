/* colonia — faixa "Para ler" na home: caminho para /manifesto e /jornal.
   Entra logo antes do fecho "O próximo passo é escolher uma data." (.col-sec--cta).
   Usa os tokens do tema (--col-cream, --col-ink-2, --col-line, --col-ochre),
   então acompanha claro e escuro sem override.
   O app monta tarde, então a faixa se reposiciona enquanto o DOM chega. */
(function () {
  var ID = "col-leitura";
  var CSS = [
    "#" + ID + "{margin:0 auto;max-width:1080px;padding:clamp(34px,6vw,72px) clamp(20px,5vw,48px);border-top:1px solid var(--col-line)}",
    "#" + ID + " .col-lei-kicker{margin:0 0 10px;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--col-ochre)}",
    "#" + ID + " h2{margin:0 0 26px;font-family:'Aime',Georgia,serif;font-weight:400;font-size:clamp(26px,3.4vw,40px);line-height:1.06;letter-spacing:-.015em;color:var(--col-cream);max-width:20ch}",
    "#" + ID + " .col-lei-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}",
    "#" + ID + " .col-lei-card{display:flex;flex-direction:column;justify-content:space-between;gap:26px;padding:24px 24px 22px;border:1px solid var(--col-line-2);border-radius:16px;background:transparent;text-decoration:none;color:var(--col-cream);transition:border-color .2s ease,background .2s ease,transform .2s ease}",
    "#" + ID + " .col-lei-card:hover,#" + ID + " .col-lei-card:focus-visible{border-color:var(--col-ochre);background:var(--col-line);transform:translateY(-2px)}",
    "#" + ID + " .col-lei-card h3{margin:0 0 8px;font-family:'Aime',Georgia,serif;font-weight:400;font-size:23px;line-height:1.1}",
    "#" + ID + " .col-lei-card p{margin:0;font-size:14px;line-height:1.55;color:var(--col-ink-2);max-width:34ch}",
    "#" + ID + " .col-lei-mais{display:inline-flex;align-items:center;gap:8px;font-size:12.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--col-ochre)}",
    "#" + ID + " .col-lei-mais svg{transition:transform .2s ease}",
    "#" + ID + " .col-lei-card:hover .col-lei-mais svg{transform:translateX(3px)}",
    "@media (max-width:760px){#" + ID + " .col-lei-grid{grid-template-columns:1fr}#" + ID + " .col-lei-card{gap:18px;padding:20px}}",
    "@media (prefers-reduced-motion:reduce){#" + ID + " .col-lei-card,#" + ID + " .col-lei-mais svg{transition:none}}"
  ].join("");

  var SETA = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>';

  function montar() {
    if (document.getElementById(ID)) return document.getElementById(ID);
    if (!document.head) return null;
    var st = document.createElement("style");
    st.id = ID + "-css";
    st.textContent = CSS;
    document.head.appendChild(st);
    var sec = document.createElement("section");
    sec.id = ID;
    sec.setAttribute("aria-labelledby", ID + "-titulo");
    sec.innerHTML =
      '<p class="col-lei-kicker">Para ler</p>' +
      '<h2 id="' + ID + '-titulo">O que sustenta a ideia, escrito.</h2>' +
      '<div class="col-lei-grid">' +
        '<a class="col-lei-card" href="/manifesto"><div><h3>O manifesto</h3><p>Por que a colonia existe, em uma página.</p></div><span class="col-lei-mais">Ler' + SETA + '</span></a>' +
        '<a class="col-lei-card" href="/jornal"><div><h3>O jornal</h3><p>Textos sobre a vida na colonia. Sem pressa, e sem novidade.</p></div><span class="col-lei-mais">Ler' + SETA + '</span></a>' +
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
