/* colonia — porta da área da família (/familia e /familia/dentro)
   Não é cofre: é porta. O conteúdo do site é público por natureza (bundle JS),
   este gate só evita que a área apareça para quem abre o link.
   Senha compartilhada com as famílias, guardada em sessionStorage por aba. */
(function () {
  var KEY = "colonia-familia-ok";
  var HASH = 0x0a498284; /* fnv-1a de "coloniadafamilia" (normalizada) */

  function fnv(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h >>> 0;
  }
  function norm(s) {
    s = String(s == null ? "" : s);
    if (s.normalize) {
      try { s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); } catch (e) {}
    }
    return s.toLowerCase().replace(/\s+/g, ""); /* a familia pode digitar com espaco, acento ou maiuscula */
  }
  function isFamilia() {
    return /^\/familia(\/|$)/.test(location.pathname);
  }
  function unlocked() {
    try { return sessionStorage.getItem(KEY) === "1"; } catch (e) { return false; }
  }
  function needsGate() {
    return isFamilia() && !unlocked();
  }

  var CSS = [
    "html.col-gate-lock #root{visibility:hidden}",
    "html.col-gate-lock{overflow:hidden}",
    "#col-gate{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:22px;",
    "background:#16241e;color:#f2ede8;--g-card:#1b2823;--g-line:rgba(242,237,232,.16);--g-line-2:rgba(242,237,232,.3);",
    "--g-ink:#f2ede8;--g-ink2:rgba(242,237,232,.74);--g-ochre:#d8b76a;",
    "font-family:'KMR Melange Grotesk',-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;",
    "-webkit-font-smoothing:antialiased;overflow:auto}",
    ":root[data-colonia-tema=claro] #col-gate{background:#e8e2d6;color:#16241e;--g-card:#f5f0e7;",
    "--g-line:rgba(22,36,30,.16);--g-line-2:rgba(22,36,30,.32);--g-ink:#16241e;--g-ink2:rgba(22,36,30,.78);--g-ochre:#8a6820}",
    "#col-gate .col-gate-card{width:100%;max-width:392px;background:var(--g-card);border:1px solid var(--g-line);",
    "border-radius:18px;padding:26px 24px 22px;box-sizing:border-box;display:grid;gap:10px}",
    "#col-gate .col-gate-mark{width:86px;height:auto;display:block;opacity:.82;margin:0 0 8px}",
    ":root[data-colonia-tema=claro] #col-gate .col-gate-mark{filter:brightness(0) saturate(100%)}",
    "#col-gate .col-gate-kicker{margin:0;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--g-ochre)}",
    "#col-gate .col-gate-title{margin:0;font-family:'Aime',Georgia,serif;font-weight:400;font-size:clamp(24px,5vw,31px);",
    "line-height:1.08;letter-spacing:-.015em;color:var(--g-ink)}",
    "#col-gate .col-gate-body{margin:2px 0 8px;font-size:14px;line-height:1.55;color:var(--g-ink2);max-width:34ch}",
    "#col-gate .col-gate-label{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}",
    "#col-gate .col-gate-input{width:100%;box-sizing:border-box;background:transparent;border:1px solid var(--g-line-2);",
    "border-radius:11px;padding:13px 14px;font:inherit;font-size:15px;color:var(--g-ink);outline:none}",
    "#col-gate .col-gate-input::placeholder{color:var(--g-ink2);opacity:.72}",
    "#col-gate .col-gate-input:focus{border-color:var(--g-ochre)}",
    "#col-gate .col-gate-err{display:none;margin:0;font-size:13px;line-height:1.45;color:var(--g-ochre)}",
    "#col-gate .col-gate-err.is-on{display:block}",
    "#col-gate .col-gate-btn{margin-top:4px;width:100%;display:inline-flex;align-items:center;justify-content:center;",
    "min-height:46px;padding:12px 22px;border:1px solid var(--g-line-2);border-radius:999px;background:transparent;",
    "color:var(--g-ink);font:inherit;font-size:14px;letter-spacing:.02em;cursor:pointer;",
    "transition:border-color .2s ease,background .2s ease}",
    "#col-gate .col-gate-btn:hover,#col-gate .col-gate-btn:focus-visible{border-color:var(--g-ochre);background:rgba(216,183,106,.08)}",
    "#col-gate .col-gate-back{justify-self:center;margin-top:6px;font-size:12.5px;letter-spacing:.02em;color:var(--g-ink2);",
    "text-decoration:none;border-bottom:1px solid transparent}",
    "#col-gate .col-gate-back:hover,#col-gate .col-gate-back:focus-visible{color:var(--g-ink);border-bottom-color:var(--g-line-2)}",
    "@media (max-width:420px){#col-gate .col-gate-card{padding:22px 18px 18px}}"
  ].join("");

  function addCSS() {
    if (document.getElementById("col-gate-css")) return;
    var st = document.createElement("style");
    st.id = "col-gate-css";
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }
  function lock() {
    document.documentElement.classList.add("col-gate-lock");
    addCSS();
  }
  function unlock() {
    document.documentElement.classList.remove("col-gate-lock");
    var g = document.getElementById("col-gate");
    if (g && g.parentNode) g.parentNode.removeChild(g);
  }

  function build() {
    if (document.getElementById("col-gate") || !document.body) return;
    var d = document.createElement("div");
    d.id = "col-gate";
    d.setAttribute("role", "dialog");
    d.setAttribute("aria-modal", "true");
    d.setAttribute("aria-labelledby", "col-gate-t");
    d.innerHTML =
      '<form class="col-gate-card" novalidate>' +
      '<img class="col-gate-mark" src="/colonia-wordmark-creme.png" alt="colonia" width="86" height="20">' +
      '<p class="col-gate-kicker">Área da família</p>' +
      '<h2 class="col-gate-title" id="col-gate-t">Essa parte é só da família.</h2>' +
      '<p class="col-gate-body">A área abre com a primeira temporada. A senha está no grupo da colonia.</p>' +
      '<label class="col-gate-label" for="col-gate-pass">Senha</label>' +
      '<input class="col-gate-input" id="col-gate-pass" name="senha" type="password" inputmode="text" ' +
      'autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="a senha do grupo">' +
      '<p class="col-gate-err" id="col-gate-err" role="alert">Essa não é a senha. Tenta de novo.</p>' +
      '<button class="col-gate-btn" type="submit"><span>Entrar</span></button>' +
      '<a class="col-gate-back" href="/">Voltar ao site</a>' +
      "</form>";
    document.body.appendChild(d);

    var form = d.querySelector("form");
    var inp = d.querySelector("#col-gate-pass");
    var err = d.querySelector("#col-gate-err");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (fnv(norm(inp.value)) === HASH) {
        try { sessionStorage.setItem(KEY, "1"); } catch (e2) {}
        unlock();
        try { window.scrollTo(0, 0); } catch (e3) {}
      } else {
        err.className = "col-gate-err is-on";
        try { inp.select(); } catch (e4) {}
      }
    });
    inp.addEventListener("input", function () {
      if (err.className.indexOf("is-on") > -1) err.className = "col-gate-err";
    });
    setTimeout(function () { try { inp.focus(); } catch (e) {} }, 90);
  }

  function sync() {
    if (needsGate()) { lock(); build(); }
    else { unlock(); }
  }

  if (needsGate()) lock();

  function boot() {
    sync();
    /* rede de segurança: se a porta não conseguir aparecer, não deixa a página invisível */
    setTimeout(function () {
      if (needsGate() && !document.getElementById("col-gate")) unlock();
    }, 4000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  window.addEventListener("popstate", sync);
  var last = location.pathname;
  setInterval(function () {
    if (location.pathname !== last) { last = location.pathname; sync(); }
  }, 400);
})();
