/* colonia — "Faça parte": um CTA só no site inteiro.
   Todo .col-cta abre este painel. Dentro dele mora o link do grupo do WhatsApp.
   O envio vai para o Formspree da lista (xnpvrnlq), com WhatsApp direto e e-mail como alternativas.
   Para fechar a janela: janelaAberta = false e o painel volta a dizer "Inscrição em breve". */
(function () {
  var CFG = {
    janelaAberta: true,
    endpoint: "https://formspree.io/f/xnpvrnlq"
  };
  var WHATS = "https://chat.whatsapp.com/L6gXbRhzXC4HzPnpDpNq9S";
  var ZAP = "https://wa.me/5511998441306?text=" + encodeURIComponent("Olá! Vi o site da colonia e queria saber das datas e das vagas da temporada.");
  var EMAIL = "ola@colonia.earth";

  var CSS = [
    "html.col-fp-lock{overflow:hidden}",
    "#col-fp{position:fixed;inset:0;z-index:2147482500;display:flex;align-items:center;justify-content:center;padding:20px;",
    "background:rgba(12,18,15,.66);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);",
    "font-family:'KMR Melange Grotesk',-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;",
    "-webkit-font-smoothing:antialiased;overflow:auto;animation:col-fp-in .18s ease both}",
    "@keyframes col-fp-in{0%{opacity:0}to{opacity:1}}",
    "#col-fp .col-fp-card{position:relative;width:100%;max-width:430px;background:#f2ede8;color:#1b2823;",
    "border:1px solid rgba(27,40,35,.14);border-radius:18px;padding:26px 24px 22px;box-sizing:border-box;",
    "display:grid;gap:9px;box-shadow:0 26px 70px rgba(0,0,0,.4);max-height:calc(100vh - 32px);overflow:auto;",
    "-webkit-overflow-scrolling:touch}",
    "#col-fp .col-fp-x{position:absolute;top:10px;right:10px;width:34px;height:34px;display:flex;align-items:center;",
    "justify-content:center;border:0;background:transparent;color:rgba(27,40,35,.55);cursor:pointer;border-radius:999px;font:inherit}",
    "#col-fp .col-fp-x:hover,#col-fp .col-fp-x:focus-visible{background:rgba(27,40,35,.07);color:#1b2823}",
    "#col-fp .col-fp-mark{width:82px;height:auto;display:block;margin:0 0 6px;filter:brightness(0) saturate(100%) opacity(.72)}",
    "#col-fp .col-fp-kicker{margin:0;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:#8a6820}",
    "#col-fp .col-fp-title{margin:0;font-family:'Aime',Georgia,serif;font-weight:400;font-size:clamp(24px,5vw,30px);",
    "line-height:1.08;letter-spacing:-.015em;max-width:24ch}",
    "#col-fp .col-fp-body{margin:2px 0 4px;font-size:14px;line-height:1.55;color:rgba(27,40,35,.78);max-width:36ch}",
    "#col-fp .col-fp-label{display:block;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:rgba(27,40,35,.58);margin:0 0 6px}",
    "#col-fp .col-fp-input{width:100%;box-sizing:border-box;background:transparent;border:1px solid rgba(27,40,35,.24);",
    "border-radius:11px;padding:11px 13px;font:inherit;font-size:15px;color:#1b2823;outline:none}",
    "#col-fp .col-fp-input::placeholder{color:rgba(27,40,35,.42)}",
    "#col-fp .col-fp-input:focus{border-color:#8a6820}",
    "#col-fp .col-fp-btn{margin-top:6px;width:100%;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;",
    "min-height:48px;padding:13px 22px;border:1px solid #1b2823;border-radius:999px;background:#1b2823;color:#f2ede8;",
    "font:inherit;font-size:14.5px;letter-spacing:.02em;text-decoration:none;cursor:pointer;transition:background .2s ease}",
    "#col-fp .col-fp-btn:hover,#col-fp .col-fp-btn:focus-visible{background:#24352d}",
    "#col-fp .col-fp-btn--linha{background:transparent;color:#1b2823;border-color:rgba(27,40,35,.3)}",
    "#col-fp .col-fp-btn--linha:hover,#col-fp .col-fp-btn--linha:focus-visible{background:rgba(27,40,35,.06);border-color:#1b2823}",
    "#col-fp .col-fp-nota{margin:2px 0 0;font-size:12px;line-height:1.5;color:rgba(27,40,35,.6)}",
    "#col-fp .col-fp-nota a{color:rgba(27,40,35,.78);text-decoration:none;border-bottom:1px solid rgba(27,40,35,.24)}",
    "#col-fp .col-fp-nota a:hover{border-bottom-color:#1b2823}",
    "#col-fp .col-fp-link{justify-self:center;margin:6px 0 0;font-size:12.5px;letter-spacing:.01em;color:rgba(27,40,35,.7);",
    "text-decoration:none;border-bottom:1px solid rgba(27,40,35,.22);padding-bottom:2px}",
    "#col-fp .col-fp-link:hover,#col-fp .col-fp-link:focus-visible{color:#1b2823;border-bottom-color:#1b2823}",
    "#col-fp .col-fp-alt{margin:2px 0 0;font-size:12.5px;line-height:1.7;color:rgba(27,40,35,.55);text-align:center}",
    "#col-fp .col-fp-alt a{color:rgba(27,40,35,.78);text-decoration:none;border-bottom:1px solid rgba(27,40,35,.24)}",
    "#col-fp .col-fp-alt a:hover,#col-fp .col-fp-alt a:focus-visible{color:#1b2823;border-bottom-color:#1b2823}",
    "#col-fp .col-fp-sep{display:flex;align-items:center;gap:12px;margin:10px 0 2px;font-size:11px;",
    "letter-spacing:.12em;text-transform:uppercase;color:rgba(27,40,35,.42)}",
    "#col-fp .col-fp-sep:before,#col-fp .col-fp-sep:after{content:'';flex:1;height:1px;background:rgba(27,40,35,.14)}",
    "#col-fp .col-fp-err{display:none;margin:0;font-size:13px;line-height:1.45;color:#8a2b20}",
    "#col-fp .col-fp-err.is-on{display:block}",
    "@media (max-width:420px){#col-fp .col-fp-card{padding:22px 18px 18px}}"
  ].join("");

  function addCSS() {
    if (document.getElementById("col-fp-css")) return;
    var st = document.createElement("style");
    st.id = "col-fp-css";
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  function marca() {
    return '<img class="col-fp-mark" src="/colonia-wordmark-creme.png" alt="colonia" width="82" height="19">';
  }

  function corpo() {
    if (CFG.janelaAberta) {
      return (
        marca() +
        '<p class="col-fp-kicker">Faça parte</p>' +
        '<h2 class="col-fp-title" id="col-fp-t">Conte quem vem.</h2>' +
        '<p class="col-fp-body">A inscrição é por família. A gente responde com as datas e as vagas da temporada.</p>' +
        '<label class="col-fp-label" for="col-fp-nome">Nome</label>' +
        '<input class="col-fp-input" id="col-fp-nome" name="nome" type="text" autocomplete="name" placeholder="seu nome">' +
        '<label class="col-fp-label" for="col-fp-zap">WhatsApp</label>' +
        '<input class="col-fp-input" id="col-fp-zap" name="whatsapp" type="tel" autocomplete="tel" inputmode="tel" placeholder="(11) 90000-0000">' +
        '<label class="col-fp-label" for="col-fp-email">E-mail</label>' +
        '<input class="col-fp-input" id="col-fp-email" name="email" type="email" autocomplete="email" inputmode="email" placeholder="voce@email.com">' +
        '<label class="col-fp-label" for="col-fp-criancas">Quantas crianças, e que idades?</label>' +
        '<input class="col-fp-input" id="col-fp-criancas" name="criancas" type="text" placeholder="duas, 4 e 7 anos">' +
        '<p class="col-fp-err" id="col-fp-err" role="alert">Não deu para enviar agora. Tenta de novo, ou entra no grupo.</p>' +
        '<button class="col-fp-btn" type="submit"><span>Enviar</span></button>' +
        '<p class="col-fp-nota">Usamos seus dados para falar das datas e das vagas. <a href="/privacidade">Privacidade</a>.</p>' +
        '<p class="col-fp-sep">ou fala direto</p>' +
        '<p class="col-fp-alt"><a href="' + ZAP + '" target="_blank" rel="noreferrer">Falar no WhatsApp</a> · <a href="mailto:' + EMAIL + '?subject=' + encodeURIComponent('colonia — faça parte') + '">Falar no e-mail</a> · <a href="' + WHATS + '" target="_blank" rel="noreferrer">Entrar no grupo</a></p>'
      );
    }
    return (
      marca() +
      '<p class="col-fp-kicker">Faça parte</p>' +
      '<h2 class="col-fp-title" id="col-fp-t">A inscrição abre com a temporada 2027.</h2>' +
      '<p class="col-fp-body">O lugar está em construção. A inscrição abre com a temporada e fecha quando enche, e não existe lista de espera. Até lá, as datas e as vagas chegam pelo grupo, no WhatsApp.</p>' +
      '<a class="col-fp-btn" href="' + WHATS + '" target="_blank" rel="noreferrer">Entrar no grupo da colonia</a>' +
      '<a class="col-fp-btn col-fp-btn--linha" href="/parte">Ver as datas e os preços</a>' +
      '<p class="col-fp-alt">ou <a href="mailto:' + EMAIL + '">' + EMAIL + '</a> · <a href="' + ZAP + '" target="_blank" rel="noreferrer">WhatsApp</a></p>'
    );
  }

  function montar() {
    addCSS();
    var velho = document.getElementById("col-fp");
    if (velho && velho.parentNode) velho.parentNode.removeChild(velho);
    var d = document.createElement("div");
    d.id = "col-fp";
    d.setAttribute("role", "dialog");
    d.setAttribute("aria-modal", "true");
    d.setAttribute("aria-labelledby", "col-fp-t");
    var tag = CFG.janelaAberta ? "form" : "div";
    d.innerHTML =
      "<" + tag + ' class="col-fp-card" novalidate>' +
      '<button class="col-fp-x" type="button" aria-label="Fechar"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      corpo() +
      "</" + tag + ">";
    document.body.appendChild(d);
    document.documentElement.classList.add("col-fp-lock");
    d.querySelector(".col-fp-x").addEventListener("click", fechar);
    d.addEventListener("click", function (e) { if (e.target === d) fechar(); });
    var card = d.querySelector(".col-fp-card");
    if (CFG.janelaAberta && card && card.tagName === "FORM") {
      card.addEventListener("submit", enviar);
      var primeiro = card.querySelector("#col-fp-nome");
      if (primeiro) try { primeiro.focus({ preventScroll: true }); } catch (e2) {}
    } else {
      var b = d.querySelector(".col-fp-btn");
      if (b) try { b.focus({ preventScroll: true }); } catch (e3) {}
    }
    return d;
  }

  function canal() {
    try {
      var q = new URLSearchParams(location.search);
      return [q.get("utm_source"), q.get("utm_medium"), q.get("utm_campaign")].filter(Boolean).join(" / ");
    } catch (e) { return ""; }
  }

  function enviar(e) {
    e.preventDefault();
    var card = e.currentTarget;
    var nome = card.querySelector("#col-fp-nome");
    var email = card.querySelector("#col-fp-email");
    var zap = card.querySelector("#col-fp-zap");
    var err = card.querySelector("#col-fp-err");
    var btn = card.querySelector('button[type="submit"]');
    err.className = "col-fp-err";
    if (!nome.value.trim() || !/.+@.+\..+/.test(email.value)) {
      err.textContent = "Preenche o nome e um e-mail que a gente consiga responder.";
      err.className = "col-fp-err is-on";
      return;
    }
    var criancas = card.querySelector("#col-fp-criancas");
    if (!criancas.value.trim()) {
      err.textContent = "Conta quantas crianças vêm e as idades: é com isso que a gente monta a turma.";
      err.className = "col-fp-err is-on";
      return;
    }
    if (zap.value.replace(/\D/g, "").length < 10) {
      err.textContent = "Precisamos do WhatsApp com DDD: é por lá que a conversa acontece.";
      err.className = "col-fp-err is-on";
      return;
    }
    if (!CFG.endpoint) {
      err.textContent = "O envio ainda não está ligado. Entra no grupo da colonia que a gente fala por lá.";
      err.className = "col-fp-err is-on";
      return;
    }
    btn.disabled = true;
    btn.querySelector("span").textContent = "Enviando…";
    fetch(CFG.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        nome: nome.value.trim(),
        email: email.value.trim(),
        whatsapp: zap.value.trim(),
        criancas: criancas.value.trim(),
        pagina: location.pathname,
        canal: canal() || "direto",
        _subject: "colonia — faça parte"
      })
    })
      .then(function (r) {
        if (!r.ok) throw new Error("http");
        var d = document.getElementById("col-fp");
        if (d) {
          var c = d.querySelector(".col-fp-card");
          c.innerHTML =
            '<button class="col-fp-x" type="button" aria-label="Fechar"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
            marca() +
            '<p class="col-fp-kicker">Faça parte</p>' +
            '<h2 class="col-fp-title" id="col-fp-t">Recebido.</h2>' +
            '<p class="col-fp-body">A gente responde no e-mail que você deixou. Se quiser adiantar, o grupo está aberto.</p>' +
            '<a class="col-fp-btn" href="' + WHATS + '" target="_blank" rel="noreferrer">Entrar no grupo da colonia</a>';
          c.querySelector(".col-fp-x").addEventListener("click", fechar);
        }
      })
      .catch(function () {
        btn.disabled = false;
        btn.querySelector("span").textContent = "Enviar";
        err.className = "col-fp-err is-on";
      });
  }

  function fechar() {
    var d = document.getElementById("col-fp");
    if (d && d.parentNode) d.parentNode.removeChild(d);
    document.documentElement.classList.remove("col-fp-lock");
  }

  function abrir() {
    if (document.getElementById("col-fp")) return;
    if (!document.body) return;
    montar();
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") fechar();
  });

  /* Todo .col-cta abre o painel. O "Voltar ao jornal" é navegação, não CTA de entrada. */
  document.addEventListener(
    "click",
    function (e) {
      var el = e.target;
      while (el && el !== document.body) {
        if (el.classList && el.classList.contains("col-cta")) break;
        el = el.parentNode;
      }
      if (!el || el === document.body) return;
      if (el.classList.contains("col-cta--ghost")) return;
      if (el.closest && el.closest("#col-fp")) return;
      e.preventDefault();
      e.stopPropagation();
      abrir();
    },
    true
  );

  window.__facaParte = { abrir: abrir, fechar: fechar, cfg: CFG };
})();
