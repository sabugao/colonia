/* colonia — módulo de calendário da /parte.
   Todos os fins de semana de junho a dezembro de 2027, que é o que a temporada abre.
   Entra logo depois do topo da página, e sai quando a rota muda. */
(function () {
  var INICIO = 5;   /* junho (mês 0 = janeiro) */
  var FIM = 11;     /* dezembro */
  var ANO = 2027;
  var NOMES = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
  var SEM = ["seg", "ter", "qua", "qui", "sex", "sáb", "dom"];

  var CSS = [
    "#col-cal{--cal-ink:#f2ede8;--cal-ink-2:rgba(242,237,232,.72);--cal-ink-3:rgba(242,237,232,.46);--cal-line:rgba(242,237,232,.15);--cal-line-2:rgba(242,237,232,.16);--cal-ochre:#c9a64a;--cal-gold:#f0dca8;--cal-fill:rgba(242,237,232,.03);background:var(--col-green,#1b2823);margin:0 auto;max-width:1080px;padding:clamp(28px,5vw,64px) clamp(20px,5vw,48px);border-top:1px solid var(--cal-line)}",
    ":root[data-colonia-tema=claro] #col-cal{--cal-ink:#16241e;--cal-ink-2:rgba(22,36,30,.78);--cal-ink-3:rgba(22,36,30,.54);--cal-line:rgba(22,36,30,.14);--cal-line-2:rgba(22,36,30,.16);--cal-ochre:#8a6820;--cal-gold:#16241e;--cal-fill:rgba(22,36,30,.025)}",
    "#col-cal .col-cal-kicker{margin:0 0 10px;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--cal-ochre)}",
    "#col-cal h2{margin:0 0 10px;font-family:'Aime',Georgia,serif;font-weight:400;font-size:clamp(26px,3.4vw,40px);line-height:1.06;letter-spacing:-.015em;color:var(--cal-ink)}",
    "#col-cal .col-cal-lead{margin:0 0 26px;max-width:56ch;font-size:15px;line-height:1.6;color:var(--cal-ink-2)}",
    "#col-cal .col-cal-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}",
    "#col-cal .col-cal-mes{border:1px solid var(--cal-line-2);border-radius:16px;padding:14px 14px 12px;background:var(--cal-fill)}",
    "#col-cal .col-cal-mes-nome{display:block;margin:0 0 10px;font-family:'Aime',Georgia,serif;font-size:17px;color:var(--cal-ink)}",
    "#col-cal .col-cal-sem{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;margin-bottom:5px}",
    "#col-cal .col-cal-sem span{font-size:9px;letter-spacing:.06em;text-transform:uppercase;text-align:center;color:var(--cal-ink-3)}",
    "#col-cal .col-cal-dias{display:grid;grid-template-columns:repeat(7,1fr);gap:2px}",
    "#col-cal .col-cal-d{height:28px;display:flex;align-items:center;justify-content:center;border-radius:7px;font-size:12px;color:var(--cal-ink-3)}",
    "#col-cal .col-cal-d.vazio{opacity:0}",
    "#col-cal .col-cal-d.fim{background:rgba(201,166,74,.22);color:var(--cal-gold);font-weight:500}",
    "#col-cal .col-cal-nota{margin:18px 0 0;max-width:60ch;font-size:12.5px;line-height:1.55;color:var(--cal-ink-3)}",
    "@media (max-width:900px){#col-cal .col-cal-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}",
    "@media (max-width:620px){#col-cal .col-cal-grid{grid-template-columns:1fr}#col-cal .col-cal-d{height:30px}}"
  ].join("");

  function montar() {
    if (!document.getElementById("col-cal-css")) {
      var st = document.createElement("style");
      st.id = "col-cal-css";
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    var html = "";
    for (var m = INICIO; m <= FIM; m++) {
      var primeiro = new Date(ANO, m, 1).getDay();
      var offset = (primeiro + 6) % 7;
      var total = new Date(ANO, m + 1, 0).getDate();
      var cells = "";
      for (var i = 0; i < offset; i++) cells += '<div class="col-cal-d vazio"></div>';
      for (var d = 1; d <= total; d++) {
        var wd = new Date(ANO, m, d).getDay();
        var fim = (wd === 0 || wd === 6) ? " fim" : "";
        cells += '<div class="col-cal-d' + fim + '">' + d + "</div>";
      }
      html += '<div class="col-cal-mes"><span class="col-cal-mes-nome">' + NOMES[m] + " " + ANO + "</span>" +
        '<div class="col-cal-sem">' + SEM.map(function (s) { return "<span>" + s + "</span>"; }).join("") + "</div>" +
        '<div class="col-cal-dias">' + cells + "</div></div>";
    }
    var sec = document.createElement("section");
    sec.id = "col-cal";
    sec.innerHTML = '<p class="col-cal-kicker">Calendário</p>' +
      "<h2>As datas da temporada.</h2>" +
      '<p class="col-cal-lead">Todo fim de semana de junho a dezembro de 2027 é uma data possível. Cada data recebe oito famílias, e a família escolhe as suas quando entra.</p>' +
      '<div class="col-cal-grid">' + html + "</div>" +
      '<p class="col-cal-nota">Sábado, 9h, a domingo, 16h. As datas marcadas são os fins de semana da temporada; a escolha de cada família é feita na conversa de entrada.</p>';
    var hero = document.querySelector(".col-hero--pagina");
    var host = hero ? hero.parentNode : document.body;
    if (hero && hero.nextSibling) host.insertBefore(sec, hero.nextSibling);
    else host.appendChild(sec);
  }

  function reposicionar() {
    var el = document.getElementById("col-cal");
    if (!el) return;
    var hero = document.querySelector(".col-hero--pagina");
    if (!hero || !hero.parentNode) return;
    if (el.parentNode === hero.parentNode) return;
    if (hero.nextSibling) hero.parentNode.insertBefore(el, hero.nextSibling);
    else hero.parentNode.appendChild(el);
  }

  function remover() {
    var el = document.getElementById("col-cal");
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }

  function sincronizar() {
    var ehParte = /^\/parte\/?$/.test(location.pathname);
    if (ehParte) {
      if (!document.getElementById("col-cal")) montar();
      else reposicionar();
    } else {
      remover();
    }
  }

  ["pushState", "replaceState"].forEach(function (k) {
    var orig = history[k];
    if (typeof orig !== "function" || orig.__colCal) return;
    var wrapped = function () {
      var r = orig.apply(this, arguments);
      setTimeout(sincronizar, 60);
      return r;
    };
    wrapped.__colCal = true;
    history[k] = wrapped;
  });
  window.addEventListener("popstate", function () { setTimeout(sincronizar, 60); });

  function iniciar() {
    if (!document.body) return;
    sincronizar();
    /* a página é montada pelo app: tenta de novo por um instante curto */
    var tentativas = 0;
    var t = setInterval(function () {
      tentativas++;
      if (/^\/parte\/?$/.test(location.pathname)) {
        if (!document.getElementById("col-cal")) montar();
        else reposicionar();
      }
      if (tentativas > 12) clearInterval(t);
    }, 250);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
