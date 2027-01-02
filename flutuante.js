/* colonia — botão flutuante permanente.
   Disco creme com o Olo em outline (o mesmo desenho do brasão), fechado por padrão.
   Abre um menu com Instagram, grupo no WhatsApp e "Faça parte" (que abre o painel do formulário).
   Não aparece em /termos nem em /privacidade, que seguem sem CTA. */
(function () {
  var OCULTAR = /^\/(termos|privacidade)\/?$/;

  /* Microinteracoes. Cada uma pode ser desligada sozinha:
     - na URL: ?sem=respira  ou  ?sem=espiada  ou  ?sem=respira,espiada
     - no console: __flut.definir('respira', false)  (fica gravado no navegador)
     - pelo codigo: MICRO.respira = false / MICRO.espiada = false
     Repetir a espiada: __flut.espiar()  ou abrir a pagina com ?espiada=1 */
  var MICRO = { respira: true, espiada: true };
  (function lerMicro() {
    try {
      var p = new URLSearchParams(location.search);
      (p.get("sem") || "").split(",").forEach(function (k) {
        k = k.trim();
        if (k && k in MICRO) MICRO[k] = false;
      });
    } catch (e) {}
    try {
      var salvo = JSON.parse(localStorage.getItem("colonia-micro") || "{}");
      Object.keys(salvo).forEach(function (k) { if (k in MICRO) MICRO[k] = !!salvo[k]; });
    } catch (e) {}
  })();

  var CSS = [
    ".col-flut{position:fixed;right:20px;bottom:20px;z-index:2147482000;font-family:'KMR Melange Grotesk',-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif}",
    ".col-flut-btn{width:52px;height:52px;border-radius:999px;border:1px solid rgba(27,40,35,.18);background:#f2ede8;color:#1b2823;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;box-shadow:0 10px 26px rgba(0,0,0,.32);transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease}",
    ".col-flut-btn svg{display:block;width:29px;height:27px}",
    ".col-flut-btn:hover{transform:translateY(-1px) rotate(-3deg);box-shadow:0 14px 30px rgba(0,0,0,.36)}",
    ".col-flut-btn .olo-e,.col-flut-btn .olo-h,.col-flut-btn .olo-m{transform-box:view-box}",
    ".col-flut-btn .olo-e--esq{transform-origin:66px 78px}",
    ".col-flut-btn .olo-e--dir{transform-origin:94px 78px}",
    ".col-flut-btn .olo-h{transform-origin:80px 147px}",
    ".col-flut-btn .olo-olho{transform-box:fill-box;transform-origin:center}",
    "@keyframes colOloEsq{0%,100%{transform:rotate(0)}35%{transform:rotate(-9deg)}68%{transform:rotate(4deg)}}",
    "@keyframes colOloDir{0%,100%{transform:rotate(0)}35%{transform:rotate(9deg)}68%{transform:rotate(-4deg)}}",
    "@keyframes colOloCabeca{0%,100%{transform:rotate(0) translateY(0)}45%{transform:rotate(-2.5deg) translateY(-1.5px)}}",
    "@keyframes colOloPisca{0%,32%,58%,100%{transform:scaleY(1)}42%,48%{transform:scaleY(.08)}}",
    ".col-flut-btn:hover .olo-e--esq,.col-flut-btn.is-pulso .olo-e--esq{animation:colOloEsq .62s cubic-bezier(.34,1.56,.64,1)}",
    ".col-flut-btn:hover .olo-e--dir,.col-flut-btn.is-pulso .olo-e--dir{animation:colOloDir .62s cubic-bezier(.34,1.56,.64,1)}",
    ".col-flut-btn:hover .olo-h,.col-flut-btn.is-pulso .olo-h{animation:colOloCabeca .62s ease}",
    ".col-flut-btn:hover .olo-olho,.col-flut-btn.is-pulso .olo-olho{animation:colOloPisca .9s ease both}",
    ".col-flut-btn:focus-visible{outline:2px solid #8a6820;outline-offset:3px}",
    '.col-flut[data-aberto="1"] .col-flut-btn{border-color:#1b2823;box-shadow:0 14px 32px rgba(0,0,0,.4)}',
    ".col-flut-scrim{position:fixed;inset:0;background:rgba(12,18,15,.46);display:none;z-index:-1}",
    '.col-flut[data-aberto="1"] .col-flut-scrim{display:none}',
    ".col-flut-painel{position:absolute;right:0;bottom:64px;width:250px;background:#f2ede8;color:#1b2823;border:1px solid rgba(27,40,35,.16);border-radius:16px;box-shadow:0 20px 50px rgba(0,0,0,.34);padding:8px;display:none}",
    '.col-flut[data-aberto="1"] .col-flut-painel{display:block}',
    ".col-flut-item{display:flex;align-items:center;gap:11px;padding:10px 11px;border-radius:10px;text-decoration:none;color:#1b2823;font-size:14px;line-height:1.2}",
    ".col-flut-item:hover,.col-flut-item:focus-visible{background:rgba(27,40,35,.07)}",
    ".col-flut-item svg{flex:0 0 auto;opacity:.8}",
    ".col-flut-item b{font-weight:500;display:block}",
    ".col-flut-item small{display:block;font-size:11px;color:rgba(27,40,35,.62);margin-top:2px;letter-spacing:.01em}",
    ".col-flut-primario{margin-top:6px;display:flex;align-items:center;justify-content:center;gap:8px;background:#1b2823;color:#f2ede8;border-radius:10px;padding:13px 12px;font-size:14px;text-decoration:none;cursor:pointer;border:0;font:inherit}",
    ".col-flut-primario:hover{background:#24352d}",
    "@media (max-width:640px){",
    ' .col-flut[data-aberto="1"] .col-flut-scrim{display:block}',
    " .col-flut{right:14px;bottom:14px}",
    " .col-flut-btn{width:50px;height:50px}",
    " .col-flut-painel{position:fixed;left:12px;right:12px;bottom:76px;width:auto;padding-bottom:calc(8px + env(safe-area-inset-bottom))}",
    "}",
    "@keyframes colRespira{0%,100%{transform:translateY(0)}45%{transform:translateY(-1.2px)}}",
    '.col-flut[data-respira="1"] .col-flut-btn{animation:colRespira 4.6s ease-in-out 1.4s infinite}',
    '.col-flut[data-respira="1"] .col-flut-btn:hover,.col-flut[data-respira="1"] .col-flut-btn:focus-visible,.col-flut[data-aberto="1"] .col-flut-btn{animation:none}',
    "@keyframes colEspia{0%{transform:translate(0,0) rotate(0)}16%{transform:translate(7px,-3px) rotate(-15deg)}74%{transform:translate(7px,-3px) rotate(-15deg)}100%{transform:translate(0,0) rotate(0)}}",
    ".col-flut-btn.is-espiada svg{animation:colEspia 1.6s cubic-bezier(.34,1.4,.64,1) both}",
    ".col-flut-btn .olo-e{transition:transform .3s ease}",
    ".col-flut-btn .olo-olho--esq{transition:opacity .18s ease}",
    ".col-flut-btn.is-espiada .olo-olho--esq{opacity:0}",
    ".col-flut-btn.is-espiada .olo-e--esq{transform:rotate(-7deg)}",
    ".col-flut-btn.is-espiada .olo-e--dir{transform:rotate(13deg)}",
    "@media (prefers-reduced-motion:reduce){",
    ' .col-flut[data-respira="1"] .col-flut-btn,.col-flut-btn.is-espiada svg,.col-flut-btn.is-espiada .olo-e{animation:none}',
    "}",
    "@media (prefers-reduced-motion:reduce){.col-flut-btn{transition:none}.col-flut-btn:hover .olo-e,.col-flut-btn:hover .olo-h,.col-flut-btn:hover .olo-olho,.col-flut-btn.is-pulso .olo-e,.col-flut-btn.is-pulso .olo-h,.col-flut-btn.is-pulso .olo-olho{animation:none}}"
  ].join("");

  var OLO = '<svg class="col-olo" viewBox="14 8 132 146" fill="none" stroke="currentColor" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path class="olo-e olo-e--esq" d="M66 78 C58 54 44 29 34 20 C28 14 21 22 26 31 C37 48 55 65 63 82"/>' +
    '<path class="olo-e olo-e--dir" d="M94 78 C102 54 116 29 126 20 C132 14 139 22 134 31 C123 48 105 65 97 82"/>' +
    '<circle class="olo-h" cx="80" cy="105" r="42"/>' +
    '<circle class="olo-olho olo-olho--esq" cx="57" cy="104" r="11"/>' +
    '<circle class="olo-olho olo-olho--dir" cx="103" cy="104" r="11"/>' +
    '<path class="olo-l" d="M80 90 V 120 M80 120 H 87"/>' +
    '<path class="olo-bon" d="M58 71 C58 57 102 57 102 71"/>' +
    '<path class="olo-bon-aba" d="M57 71 H 103"/>' +
    '<path class="olo-bon-cabo" d="M80 57 V 49"/>' +
    '<circle class="olo-bon-no" cx="80" cy="46" r="3" fill="currentColor" stroke="none"/>' +
    '</svg>';

  var ICONE_IG = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none"/></svg>';
  var ICONE_ZAP = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.4-4.3A8.5 8.5 0 1 1 20.5 11.6Z"/><path d="M8.9 8.4c.3-.6.6-.6.9-.6h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.5l-.4.5c-.1.1-.2.3 0 .6.3.5.7.9 1.2 1.2.3.2.5.2.7 0l.5-.5c.2-.2.4-.2.6-.1l1.5.7c.3.1.4.3.4.5v.5c0 .4-.2.9-.6 1.2-.4.3-.9.5-1.5.4-1.4-.2-3-1.2-4.2-2.5s-1.9-2.7-2-4c0-.4.1-.8.3-1.1Z"/></svg>';

  var GRUPO = "https://chat.whatsapp.com/L6gXbRhzXC4HzPnpDpNq9S";
  var IG = "https://www.instagram.com/colonia.earth";

  function montar() {
    if (document.getElementById("col-flut")) return document.getElementById("col-flut");
    var st = document.createElement("style");
    st.id = "col-flut-css";
    st.textContent = CSS;
    document.head.appendChild(st);
    var w = document.createElement("div");
    w.className = "col-flut";
    w.id = "col-flut";
    w.dataset.aberto = "0";
    w.innerHTML =
      '<button class="col-flut-btn" type="button" aria-label="Abrir menu da colonia" aria-expanded="false" aria-controls="col-flut-painel">' + OLO + '</button>' +
      '<div class="col-flut-scrim" aria-hidden="true"></div>' +
      '<div class="col-flut-painel" id="col-flut-painel" role="dialog" aria-label="Menu da colonia">' +
        '<a class="col-flut-item" href="' + IG + '" target="_blank" rel="noreferrer">' + ICONE_IG +
          '<span><b>Instagram</b><small>@colonia.earth</small></span></a>' +
        '<a class="col-flut-item" href="' + GRUPO + '" target="_blank" rel="noreferrer">' + ICONE_ZAP +
          '<span><b>Grupo no WhatsApp</b><small>datas e vagas</small></span></a>' +
        '<button class="col-flut-primario" type="button" id="col-flut-faca"><span>Faça parte</span></button>' +
      '</div>';
    document.body.appendChild(w);
    var btn = w.querySelector(".col-flut-btn");
    function toggle(v) {
      var n = (v === undefined) ? (w.dataset.aberto !== "1") : v;
      w.dataset.aberto = n ? "1" : "0";
      btn.setAttribute("aria-expanded", n ? "true" : "false");
    }
    btn.addEventListener("pointerdown", function () {
      btn.classList.add("is-pulso");
      setTimeout(function () { btn.classList.remove("is-pulso"); }, 700);
    });
    btn.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); toggle(); });
    w.querySelector("#col-flut-faca").addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation(); toggle(false);
      if (window.__facaParte) window.__facaParte.abrir();
    });
    document.addEventListener("click", function (e) { if (!w.contains(e.target)) toggle(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") toggle(false); });
    window.__flut = { open: function () { toggle(true); }, close: function () { toggle(false); } };
    window.__flut.espiar = function () { return espiar(true); };
    window.__flut.micro = MICRO;
    window.__flut.definir = function (nome, ligado) {
      if (!(nome in MICRO)) return MICRO;
      MICRO[nome] = !!ligado;
      aplicarMicro(w);
      try {
        var s = JSON.parse(localStorage.getItem("colonia-micro") || "{}");
        s[nome] = !!ligado;
        localStorage.setItem("colonia-micro", JSON.stringify(s));
      } catch (e) {}
      return MICRO;
    };
    aplicarMicro(w);
    return w;
  }

  function aplicarMicro(w) {
    if (!w) return;
    w.dataset.respira = MICRO.respira ? "1" : "0";
    w.dataset.espiada = MICRO.espiada ? "1" : "0";
  }

  function espiar(forcar) {
    var w = document.getElementById("col-flut");
    if (!w || !MICRO.espiada || w.dataset.aberto === "1") return false;
    var b = w.querySelector(".col-flut-btn");
    if (!b || b.classList.contains("is-espiada")) return false;
    if (!forcar) {
      try { if (sessionStorage.getItem("colonia-espiada")) return false; } catch (e) {}
    }
    b.classList.add("is-espiada");
    try { sessionStorage.setItem("colonia-espiada", "1"); } catch (e) {}
    setTimeout(function () { b.classList.remove("is-espiada"); }, 1650);
    return true;
  }

  var fimArmado = false;
  function vigiarFim() {
    if (fimArmado) return;
    fimArmado = true;
    var t = null;
    window.addEventListener("scroll", function () {
      if (t) clearTimeout(t);
      t = setTimeout(function () {
        var doc = document.documentElement;
        var altura = Math.max(document.body.scrollHeight, doc.scrollHeight);
        if (altura <= window.innerHeight + 80) return;
        var y = window.pageYOffset || doc.scrollTop || 0;
        if (y < 300) return;
        if (y + window.innerHeight < altura - 16) return;
        espiar(false);
      }, 620);
    }, { passive: true });
  }

  function sincronizar() {
    var w = montar();
    if (!w) return;
    if (OCULTAR.test(location.pathname)) {
      if (window.__flut) window.__flut.close();
      w.style.display = "none";
    } else {
      w.style.display = "";
    }
  }

  function enganchar() {
    ["pushState", "replaceState"].forEach(function (k) {
      var orig = history[k];
      if (typeof orig !== "function" || orig.__colFlut) return;
      var wrapped = function () {
        var r = orig.apply(this, arguments);
        setTimeout(sincronizar, 0);
        return r;
      };
      wrapped.__colFlut = true;
      history[k] = wrapped;
    });
    window.addEventListener("popstate", function () { setTimeout(sincronizar, 0); });
  }

  function iniciar() {
    if (!document.body) return;
    enganchar();
    sincronizar();
    vigiarFim();
    try {
      if (new URLSearchParams(location.search).get("espiada") === "1") setTimeout(function () { espiar(true); }, 1200);
    } catch (e) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
