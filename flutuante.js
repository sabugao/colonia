/* colonia — botão flutuante permanente.
   Disco creme com o Olo em outline (o mesmo desenho do brasão), fechado por padrão.
   Abre um menu com Instagram, grupo no WhatsApp e "Faça parte" (que abre o painel do formulário).
   Não aparece em /termos nem em /privacidade, que seguem sem CTA. */
(function () {
  var OCULTAR = /^\/(termos|privacidade)\/?$/;

  var CSS = [
    ".col-flut{position:fixed;right:20px;bottom:20px;z-index:2147482000;font-family:'KMR Melange Grotesk',-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif}",
    ".col-flut-btn{width:52px;height:52px;border-radius:999px;border:1px solid rgba(27,40,35,.18);background:#f2ede8;color:#1b2823;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;box-shadow:0 10px 26px rgba(0,0,0,.32);transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease}",
    ".col-flut-btn svg{display:block;width:29px;height:27px}",
    ".col-flut-btn:hover{transform:translateY(-1px);box-shadow:0 14px 30px rgba(0,0,0,.36)}",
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
    "@media (prefers-reduced-motion:reduce){.col-flut-btn{transition:none}}"
  ].join("");

  var OLO = '<svg viewBox="16 22 148 140" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M126 92 C130 66 136 44 146 32 C152 24 162 30 158 40 C150 58 136 76 112 88"/>' +
    '<path d="M74 92 C64 72 54 58 44 50 C34 42 22 50 28 60 C36 72 60 84 84 88"/>' +
    '<circle cx="100" cy="132" r="46"/>' +
    '<ellipse cx="100" cy="146" rx="30" ry="26"/>' +
    '<path d="M80 90 C80 74 96 68 106 73 C114 77 119 84 118 90"/>' +
    '<circle cx="100" cy="67" r="3.2" fill="currentColor" stroke="none"/>' +
    '<path d="M88 144 V152 M100 142 V154 M112 144 V152"/>' +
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
    btn.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); toggle(); });
    w.querySelector("#col-flut-faca").addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation(); toggle(false);
      if (window.__facaParte) window.__facaParte.abrir();
    });
    document.addEventListener("click", function (e) { if (!w.contains(e.target)) toggle(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") toggle(false); });
    window.__flut = { open: function () { toggle(true); }, close: function () { toggle(false); } };
    return w;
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
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
