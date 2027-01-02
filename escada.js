/* colonia — escada Conhecer / Viver / Pertencer.
   Três cards grandes abrindo a /parte, acima do calendário, na linguagem do calendário.
   Substitui a tabela de preços: os valores moram aqui. Sai quando a rota muda. */
(function () {
  var DEGRAUS = [
    {
      num: "1 · Conhecer",
      nome: "Um dia na colonia",
      valor: "R$ 900",
      un: "/ família",
      texto: "Um sábado inteiro, sem dormir. Para sentir o lugar, a equipe e o grupo.",
      itens: ["Até 4 pessoas por família", "Almoço e materiais incluídos", "A partir de junho de 2027"]
    },
    {
      num: "2 · Viver",
      nome: "Um fim de semana",
      valor: "R$ 4.800",
      un: "/ família",
      texto: "Sábado 9h a domingo 16h, uma noite, com as famílias da temporada.",
      itens: ["Uma noite, até 4 pessoas", "Refeições e roupa de cama incluídas", "A partir de junho de 2027"]
    },
    {
      num: "3 · Pertencer",
      nome: "Uma temporada",
      valor: "R$ 17.000",
      un: "/ família",
      texto: "Quatro fins de semana no ano. A família que volta, não a turma que passa.",
      itens: ["Quatro fins de semana", "R$ 4.250 por fim de semana", "Junho a dezembro de 2027"]
    }
  ];

  var CSS = [
    "#col-escada{max-width:1080px;margin:0 auto;padding:clamp(28px,5vw,56px) clamp(20px,5vw,48px) clamp(24px,4vw,40px);",
    "border-top:1px solid var(--col-line)}",
    "#col-escada .esc-grade{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}",
    "#col-escada .esc-card{display:flex;flex-direction:column;gap:12px;padding:20px 20px 22px;",
    "border:1px solid var(--col-line-2);border-radius:16px;background:rgba(242,237,232,.03)}",
    ":root[data-colonia-tema=claro] #col-escada .esc-card{background:rgba(22,36,30,.025)}",
    "#col-escada .esc-num{margin:0;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--col-ochre)}",
    "#col-escada .esc-nome{margin:0;font-family:'Aime',Georgia,serif;font-weight:400;",
    "font-size:clamp(22px,2.2vw,28px);line-height:1.1;letter-spacing:-.01em;color:var(--col-cream)}",
    "#col-escada .esc-preco{margin:2px 0 0;font-family:'Aime',Georgia,serif;font-weight:500;",
    "font-size:clamp(30px,3.2vw,40px);line-height:1;letter-spacing:-.02em;color:var(--col-cream)}",
    "#col-escada .esc-preco small{font-family:'KMR Melange Grotesk',-apple-system,'Helvetica Neue',Arial,sans-serif;",
    "font-size:12px;letter-spacing:.02em;color:var(--col-ink-3);margin-left:8px}",
    "#col-escada .esc-texto{margin:2px 0 0;font-size:14px;line-height:1.5;color:var(--col-ink-2);max-width:30ch}",
    "#col-escada .esc-lista{list-style:none;margin:2px 0 0;padding:0;display:grid;gap:7px}",
    "#col-escada .esc-lista li{position:relative;padding-left:16px;font-size:12.5px;line-height:1.4;color:var(--col-ink-2)}",
    "#col-escada .esc-lista li:before{content:'';position:absolute;left:0;top:7px;width:9px;height:1px;background:var(--col-ochre)}",
    "#col-escada .esc-cta{margin-top:auto;padding-top:14px}",
    "#col-escada .esc-cta .col-cta{width:100%;justify-content:center}",
    "#col-escada .esc-nota{margin:18px 0 0;font-size:12.5px;line-height:1.55;color:var(--col-ink-3);max-width:78ch}",
    "@media(max-width:900px){#col-escada .esc-grade{grid-template-columns:minmax(0,1fr)}}"
  ].join("");

  function ehParte() { return /^\/parte\/?$/.test(location.pathname); }

  function estilo() {
    if (document.getElementById("col-escada-css")) return;
    var s = document.createElement("style");
    s.id = "col-escada-css";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function card(d) {
    return '<article class="esc-card">' +
      '<p class="esc-num">' + d.num + "</p>" +
      '<h3 class="esc-nome">' + d.nome + "</h3>" +
      '<p class="esc-preco">' + d.valor + "<small>" + d.un + "</small></p>" +
      '<p class="esc-texto">' + d.texto + "</p>" +
      '<ul class="esc-lista">' + d.itens.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ul>" +
      '<div class="esc-cta"><a class="col-cta" href="/parte"><span>Faça parte</span></a></div>' +
      "</article>";
  }

  function montar() {
    if (document.getElementById("col-escada")) return;
    var hero = document.querySelector(".col-hero--pagina") || document.querySelector(".col-hero");
    if (!hero || !hero.parentNode) return;
    estilo();
    var sec = document.createElement("section");
    sec.id = "col-escada";
    sec.innerHTML = '<div class="esc-grade">' + DEGRAUS.map(card).join("") + "</div>" +
      '<p class="esc-nota">As oito primeiras famílias formam a coorte fundadora: primeiro fim de semana a R$ 4.200 e ' +
      "R$ 1.800 de crédito para a temporada. Condições na conversa. Artefatos (caderno, pote, hoodie) ficam à parte.</p>";
    var cal = document.getElementById("col-cal");
    if (cal && cal.parentNode === hero.parentNode) hero.parentNode.insertBefore(sec, cal);
    else hero.insertAdjacentElement("afterend", sec);
  }

  /* a tabela de preços antiga sai: os cards já dizem os valores */
  function ajustarPrecos() {
    var grid = document.querySelector(".col-precos");
    if (!grid) return;
    grid.style.display = "none";
    var sec = grid.closest("section");
    if (!sec) return;
    var k = sec.querySelector(".col-kicker");
    var h = sec.querySelector(".col-h2");
    if (k && k.textContent.trim() === "Preços") k.textContent = "O prático";
    if (h && /O que custa/.test(h.textContent)) h.textContent = "O que está incluído, o que trazer e como cancelar.";
  }


  /* Seções retiradas por decisão do Dan (02/01): "A janela" e "Quem entra". */
  function esconderSecoes() {
    document.querySelectorAll(".col-sec").forEach(function (sec) {
      var k = sec.querySelector(".col-kicker");
      if (!k) return;
      var t = k.textContent.trim().toLowerCase();
      if (t === "a janela" || t === "quem entra") {
        if (sec.dataset.colOculta) return;
        sec.dataset.colOculta = "1";
        sec.style.display = "none";
      }
    });
  }


  /* Cancelamento vai depois de "Está incluído" e "Vale trazer". */
  function moverCancelamento() {
    var grid = document.querySelector(".col-precos");
    var sec = grid ? grid.closest("section") : null;
    if (!sec) return;
    var pol = sec.querySelector(".col-preco-politica");
    var cols = sec.querySelector(".col-cols--two");
    if (!pol || !cols) return;
    if (pol.previousElementSibling === cols) return;
    cols.insertAdjacentElement("afterend", pol);
  }

  function remover() {
    var el = document.getElementById("col-escada");
    if (el && el.parentNode) el.parentNode.removeChild(el);
    var grid = document.querySelector(".col-precos");
    if (grid) grid.style.display = "";
  }

  function sincronizar() {
    if (!ehParte()) { remover(); return; }
    montar();
    ajustarPrecos();
    esconderSecoes();
    moverCancelamento();
    var el = document.getElementById("col-escada");
    var cal = document.getElementById("col-cal");
    if (el && cal && el.parentNode === cal.parentNode && el.nextSibling !== cal) {
      cal.parentNode.insertBefore(el, cal);
    }
  }

  ["pushState", "replaceState"].forEach(function (k) {
    var orig = history[k];
    if (typeof orig !== "function" || orig.__colEscada) return;
    var wrapped = function () {
      var r = orig.apply(this, arguments);
      setTimeout(sincronizar, 60);
      return r;
    };
    wrapped.__colEscada = true;
    history[k] = wrapped;
  });
  window.addEventListener("popstate", function () { setTimeout(sincronizar, 60); });

  function iniciar() {
    if (!document.body) return;
    sincronizar();
    var tentativas = 0;
    var t = setInterval(function () {
      tentativas++;
      if (ehParte()) { montar(); ajustarPrecos(); esconderSecoes(); moverCancelamento(); }
      if (tentativas > 14) clearInterval(t);
    }, 250);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
