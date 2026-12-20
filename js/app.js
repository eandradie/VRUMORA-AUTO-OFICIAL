/* VRUMORA AUTO — comportamento do site (sem dependências) */
(function () {
  "use strict";
  var CFG = window.VRUMORA_CONFIG, CATS = window.VRUMORA_CATEGORIAS, PRODS = window.VRUMORA_PRODUTOS;
  var page = document.body.getAttribute("data-page") || "";

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function catById(id) { return CATS.filter(function (c) { return c.id === id; })[0]; }
  function param(n) { return new URLSearchParams(location.search).get(n) || ""; }
  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }

  var ICONS = {
    wheel: '<circle cx="12" cy="12" r="9" fill="none" stroke="#fff" stroke-width="2"/><circle cx="12" cy="12" r="2.4" fill="#FF5A1F"/><path d="M12 3v6M12 15v6M3 12h6M15 12h6" stroke="#fff" stroke-width="2"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="2" fill="none" stroke="#fff" stroke-width="2"/><rect x="10" y="10" width="4" height="4" fill="#FF5A1F"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" stroke="#fff" stroke-width="2"/>',
    drop: '<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z" fill="none" stroke="#fff" stroke-width="2"/><path d="M9.5 15a2.6 2.6 0 0 0 2.5 2.5" stroke="#FF5A1F" stroke-width="2" fill="none"/>',
    seat: '<path d="M8 3h5l2 9h4a2 2 0 0 1 2 2v4H9a3 3 0 0 1-3-3V6a3 3 0 0 1 2-3z" fill="none" stroke="#fff" stroke-width="2"/><path d="M9 21v-2M19 21v-2" stroke="#FF5A1F" stroke-width="2"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.7.6 1 1.3 1 2.1h5c0-.8.3-1.5 1-2.1A6 6 0 0 0 12 3z" fill="none" stroke="#fff" stroke-width="2"/><path d="M12 7v3" stroke="#FF5A1F" stroke-width="2"/>',
    bolt: '<path d="M13 2 5 14h6l-1 8 8-12h-6l1-8z" fill="#FF5A1F" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/>'
  };
  function icon(name, size) { return '<svg viewBox="0 0 24 24" width="' + (size || 26) + '" height="' + (size || 26) + '" aria-hidden="true">' + (ICONS[name] || ICONS.wheel) + '</svg>'; }

  /* ---------- cabeçalho e rodapé ---------- */
  var NAV = [["index.html", "Início", "home"], ["catalogo.html", "Catálogo", "catalogo"], ["sobre.html", "Sobre", "sobre"], ["faq.html", "Perguntas frequentes", "faq"], ["afiliados.html", "Publicidade e afiliados", "afiliados"], ["contato.html", "Contato", "contato"]];
  function header() {
    var q = esc(param("q"));
    var links = NAV.map(function (n) { return '<li><a href="' + n[0] + '"' + (page === n[2] ? ' aria-current="page"' : "") + ">" + n[1] + "</a></li>"; }).join("");
    var cats = CATS.map(function (c) { return '<li><a href="catalogo.html?cat=' + c.id + '">' + esc(c.nome) + "</a></li>"; }).join("");
    return '<a class="skip" href="#main">Ir para o conteúdo</a>' +
      '<div class="topbar">Publicidade: este site usa links de afiliado. A compra é concluída no marketplace parceiro. <a href="afiliados.html">Saiba mais</a></div>' +
      '<header class="site-header"><div class="wrap"><div class="hrow">' +
      '<a class="logo" href="index.html" aria-label="VRUMORA AUTO, página inicial"><img src="img/logo.svg" alt="VRUMORA AUTO" width="180" height="40"></a>' +
      '<form class="search" role="search" action="catalogo.html" method="get"><label class="sr" for="q">Buscar produtos</label><input id="q" name="q" type="search" placeholder="Buscar acessórios..." value="' + q + '"><button type="submit">Buscar</button></form>' +
      '<button class="visitor-btn" id="visitor-open" type="button" aria-haspopup="dialog">Como devemos te chamar?</button>' +
      '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav">Menu</button></div></div>' +
      '<nav class="nav" id="nav" aria-label="Principal"><div class="wrap"><ul>' + links + "</ul><ul>" + cats + "</ul></div></nav></header>";
  }
  function footer() {
    var cats = CATS.map(function (c) { return '<li><a href="catalogo.html?cat=' + c.id + '">' + esc(c.nome) + "</a></li>"; }).join("");
    var contato = CFG.emailContato ? '<a href="mailto:' + esc(CFG.emailContato) + '">' + esc(CFG.emailContato) + "</a>" : "E-mail de contato em definição";
    return '<footer class="site-footer"><div class="wrap">' +
      '<div><img src="img/logo.svg" alt="VRUMORA AUTO" width="180" height="40" style="height:40px;width:auto"><p>' + esc(CFG.slogan) + " Seleção de acessórios automotivos, com informações claras e links para o marketplace parceiro.</p></div>" +
      "<div><h4>Categorias</h4><ul>" + cats + "</ul></div>" +
      '<div><h4>Institucional</h4><ul><li><a href="sobre.html">Sobre a VRUMORA AUTO</a></li><li><a href="faq.html">Perguntas frequentes</a></li><li><a href="afiliados.html">Publicidade e afiliados</a></li><li><a href="privacidade.html">Política de privacidade</a></li><li><a href="contato.html">Contato</a></li></ul><p>' + contato + "</p></div>" +
      '<p class="legal">Publicidade. Alguns links são de afiliado: se você comprar pelo link, a VRUMORA AUTO pode receber comissão, sem custo extra para você. Não vendemos produtos: a compra, o pagamento, a entrega, a garantia e as devoluções são do vendedor e da plataforma. Preços, estoque e condições mudam a qualquer momento: confirme no anúncio. VRUMORA AUTO não é afiliada nem representante oficial do Mercado Livre, que é marca de seus respectivos titulares. © 2026 VRUMORA AUTO.</p></div></footer>';
  }
  document.getElementById("site-header").innerHTML = header();
  document.getElementById("site-footer").innerHTML = footer();
  var mb = document.querySelector(".menu-btn"), nav = document.getElementById("nav");
  mb.addEventListener("click", function () { var o = nav.classList.toggle("open"); mb.setAttribute("aria-expanded", o); });

  /* ---------- boas-vindas opcional, sem cadastro ---------- */
  var VISITOR_KEY = "vrumoraVisitorPrefsV1";
  var visitor = { name: "", dismissed: false };
  try {
    var savedVisitor = JSON.parse(localStorage.getItem(VISITOR_KEY) || "null");
    if (savedVisitor && typeof savedVisitor === "object") {
      visitor.name = typeof savedVisitor.name === "string" ? savedVisitor.name.slice(0, 40) : "";
      visitor.dismissed = savedVisitor.dismissed === true;
    }
  } catch (e) { /* armazenamento indisponível: a loja continua normalmente */ }

  var welcome = document.createElement("section");
  welcome.className = "welcome-overlay";
  welcome.id = "welcome-dialog";
  welcome.setAttribute("role", "dialog");
  welcome.setAttribute("aria-modal", "true");
  welcome.setAttribute("aria-labelledby", "welcome-title");
  welcome.setAttribute("aria-describedby", "welcome-copy");
  welcome.hidden = true;
  welcome.innerHTML = '<div class="welcome-card"><img src="img/logo.svg" alt="VRUMORA AUTO" class="welcome-logo">' +
    '<p class="welcome-eyebrow">SEJA BEM-VINDO</p><h2 id="welcome-title">Como devemos te chamar?</h2>' +
    '<p id="welcome-copy">Queremos deixar sua experiência por aqui mais pessoal. Você pode informar seu nome ou apelido — é opcional.</p>' +
    '<form id="welcome-form"><label for="visitor-name">Seu nome ou apelido</label><input id="visitor-name" name="visitor-name" type="text" maxlength="40" autocomplete="nickname" placeholder="Como prefere ser chamado?">' +
    '<button class="btn block" type="submit">CONTINUAR</button></form>' +
    '<button class="welcome-skip" id="welcome-remove" type="button" hidden>Remover meu nome</button>' +
    '<button class="welcome-skip" id="welcome-skip" type="button">Prefiro continuar sem informar</button>' +
    '<p class="welcome-note">Não é necessário criar conta. Essa preferência fica salva somente neste navegador.</p></div>';
  document.body.appendChild(welcome);
  var visitorOpen = document.getElementById("visitor-open");
  var visitorInput = document.getElementById("visitor-name");
  var visitorForm = document.getElementById("welcome-form");
  var visitorSkip = document.getElementById("welcome-skip");
  var visitorRemove = document.getElementById("welcome-remove");
  function persistVisitor() {
    try { localStorage.setItem(VISITOR_KEY, JSON.stringify(visitor)); } catch (e) { /* navegação não depende do armazenamento */ }
    visitorOpen.textContent = visitor.name ? "Olá, " + visitor.name : "Como devemos te chamar?";
    visitorOpen.setAttribute("aria-label", visitor.name ? "Editar nome de visitante" : "Definir como deseja ser chamado");
  }
  function openWelcome(editing) {
    visitorInput.value = visitor.name || "";
    welcome.hidden = false;
    document.body.classList.add("welcome-open");
    window.setTimeout(function () { visitorInput.focus(); }, 0);
    welcome.setAttribute("data-editing", editing ? "true" : "false");
    visitorRemove.hidden = !(editing && visitor.name);
    visitorSkip.hidden = editing;
  }
  function closeWelcome() {
    welcome.hidden = true;
    document.body.classList.remove("welcome-open");
    visitorOpen.focus();
  }
  persistVisitor();
  visitorOpen.addEventListener("click", function () { openWelcome(true); });
  visitorForm.addEventListener("submit", function (event) {
    event.preventDefault();
    visitor.name = visitorInput.value.trim().slice(0, 40);
    visitor.dismissed = true;
    persistVisitor();
    closeWelcome();
  });
  visitorRemove.addEventListener("click", function () {
    visitor.name = "";
    visitor.dismissed = true;
    persistVisitor();
    closeWelcome();
  });
  visitorSkip.addEventListener("click", function () {
    visitor.name = "";
    visitor.dismissed = true;
    persistVisitor();
    closeWelcome();
  });
  welcome.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      visitor.dismissed = true;
      persistVisitor();
      closeWelcome();
    }
  });
  if (!visitor.dismissed) openWelcome(false);

  /* ---------- componentes ---------- */
  function card(p) {
    var c = catById(p.categoria);
    var preco = p.preco.observado ? "Visto: " + esc(p.preco.observado) : "Preço: confirme no anúncio";
    return '<article class="card"><div class="art">' + (p.imagem ? '<img class="product-thumb" src="' + esc(p.imagem) + '" alt="' + esc(p.nome) + '" loading="lazy">' : icon(c ? c.icone : "wheel", 64)) + (p.destaque ? '<span class="tag">Destaque</span>' : "") + '</div><div class="body">' +
      '<span class="cat-name">' + esc(c ? c.nome : "") + "</span><h3>" + esc(p.nome) + "</h3><p>" + esc(p.resumo) + '</p><span class="price">' + preco + '</span>' +
      '<div class="more"><a href="produto.html?id=' + encodeURIComponent(p.id) + '">Ver detalhes</a></div></div></article>';
  }
  function cta(p, block) {
    if (p.linkAfiliado) {
      return '<a class="btn' + (block ? " block" : "") + '" href="' + esc(p.linkAfiliado) + '" target="_blank" rel="sponsored nofollow noopener">VER OFERTA</a>';
    }
    return '<span class="btn' + (block ? " block" : "") + '" role="link" aria-disabled="true" title="O link de afiliado ainda não foi cadastrado">VER OFERTA · link de afiliado pendente</span>';
  }

  /* ---------- páginas ---------- */
  if (page === "home") {
    var cg = document.getElementById("cats");
    cg.innerHTML = CATS.map(function (c) {
      var n = PRODS.filter(function (p) { return p.categoria === c.id; }).length;
      return '<a class="cat" href="catalogo.html?cat=' + c.id + '"><div class="ic">' + icon(c.icone) + "</div><strong>" + esc(c.nome) + "</strong><span>" + esc(c.desc) + (n ? " · " + n + (n > 1 ? " itens" : " item") : "") + "</span></a>";
    }).join("");
    var f = PRODS.filter(function (p) { return p.destaque; })[0];
    if (f) {
      document.getElementById("feature").innerHTML = '<div class="art">' + icon("bolt", 120) + '</div><div><span class="cat-name" style="color:#FF5A1F;font-weight:800;letter-spacing:.6px;text-transform:uppercase;font-size:.78rem">Produto em destaque</span><h2 style="margin-top:6px">' + esc(f.nome) + "</h2><p>" + esc(f.descricao) + "</p><ul>" + f.beneficios.slice(0, 3).map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + '</ul><a class="btn" href="produto.html?id=' + f.id + '">Ver detalhes</a></div>';
    }
    var emAlta = PRODS.filter(function (p) { return /MAIS VENDIDO|mais vendidos|mais popular|Mais de 500/i.test(p.evidencia + p.verificadoNoAnuncio.join(" ")); }).slice(0, 4);
    document.getElementById("emalta").innerHTML = emAlta.map(card).join("");
    var ofertas = PRODS.filter(function (p) { return p.preco.observado; });
    document.getElementById("ofertas").innerHTML = ofertas.map(card).join("") || '<div class="empty">Sem ofertas verificadas no momento.</div>';
    document.getElementById("novidades").innerHTML = PRODS.slice(-4).reverse().map(card).join("");
  }

  if (page === "catalogo") {
    var state = { q: param("q"), cat: param("cat"), ord: "padrao" };
    var fl = document.getElementById("filters"), list = document.getElementById("list"), count = document.getElementById("count"), qi = document.getElementById("cq");
    qi.value = state.q;
    function render() {
      fl.innerHTML = '<button class="chip" aria-pressed="' + (!state.cat) + '" data-c="">Todos</button>' + CATS.map(function (c) { return '<button class="chip" aria-pressed="' + (state.cat === c.id) + '" data-c="' + c.id + '">' + esc(c.nome) + "</button>"; }).join("");
      var nq = norm(state.q);
      var r = PRODS.filter(function (p) {
        if (state.cat && p.categoria !== state.cat) return false;
        if (!nq) return true;
        return norm(p.nome + " " + p.resumo + " " + p.descricao + " " + p.termoBusca).indexOf(nq) > -1;
      });
      if (state.ord === "az") r.sort(function (a, b) { return a.nome.localeCompare(b.nome, "pt-BR"); });
      count.textContent = r.length + (r.length === 1 ? " produto" : " produtos");
      var cat = state.cat && catById(state.cat);
      var msg = cat && !r.length && !state.q ? "Esta categoria ainda não tem produtos. " + esc(cat.desc) : "Nenhum produto encontrado. Tente outro termo ou veja todas as categorias.";
      list.innerHTML = r.length ? r.map(card).join("") : '<div class="empty" style="grid-column:1/-1">' + msg + "</div>";
    }
    fl.addEventListener("click", function (e) { var b = e.target.closest("button[data-c]"); if (!b) return; state.cat = b.getAttribute("data-c"); render(); });
    document.getElementById("cform").addEventListener("submit", function (e) { e.preventDefault(); state.q = qi.value; render(); });
    document.getElementById("ord").addEventListener("change", function (e) { state.ord = e.target.value; render(); });
    render();
  }

  if (page === "produto") {
    var id = param("id"), p = PRODS.filter(function (x) { return x.id === id; })[0], root = document.getElementById("pdp");
    if (!p) { root.innerHTML = '<div class="empty" style="margin:30px 0">Produto não encontrado. <a href="catalogo.html">Ver catálogo</a></div>'; }
    else {
      var c = catById(p.categoria);
      document.title = p.nome + " | VRUMORA AUTO";
      var li = function (a) { return a.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join(""); };
      var rel = PRODS.filter(function (x) { return x.categoria === p.categoria && x.id !== p.id; }).concat(PRODS.filter(function (x) { return x.categoria !== p.categoria; })).slice(0, 4);
      root.innerHTML = '<div class="crumbs"><a href="index.html">Início</a> / <a href="catalogo.html?cat=' + p.categoria + '">' + esc(c.nome) + "</a></div>" +
        '<div class="pgrid"><div><div class="art">' + (p.imagem ? '<img class="product-hero" src="' + esc(p.imagem) + '" alt="' + esc(p.nome) + '">' : icon(c.icone, 120)) + '</div><p class="imgnote">Imagem ilustrativa fornecida no anúncio do produto. Confirme fotos e conteúdo da embalagem na oferta.</p></div><div>' +
        '<span class="cat-name" style="color:var(--muted);font-weight:700;text-transform:uppercase;font-size:.78rem">' + esc(c.nome) + "</span><h1>" + esc(p.nome) + "</h1><p>" + esc(p.descricao) + "</p>" +
        '<div class="box"><h3>Preço</h3><p style="margin:0">' + esc(p.preco.texto) + "</p></div>" + cta(p, true) +
        '<p class="disclose" style="margin-top:12px"><strong>Publicidade.</strong> Link de afiliado: se você comprar pelo botão acima, a VRUMORA AUTO pode receber comissão, sem custo extra para você. A compra é concluída no marketplace parceiro; preço, entrega, garantia e devolução são definidos pelo vendedor e pela plataforma.</p></div></div>' +
        '<div class="box"><h3>Benefícios</h3><ul>' + li(p.beneficios) + "</ul></div>" +
        '<div class="box"><h3>Compatibilidade</h3><p style="margin:0">' + esc(p.compatibilidade) + "</p></div>" +
        '<div class="box"><h3>O que já foi verificado</h3><ul>' + li(p.verificadoNoAnuncio) + '</ul><p class="imgnote">Consulta em ' + esc(CFG.dataConsulta) + ". Informações podem ter mudado.</p></div>" +
        '<div class="box"><h3>Confira antes de comprar</h3><ul>' + li(p.confira) + "</ul></div>" +
        '<div class="box"><h3>Por que está na seleção</h3><p style="margin:0">' + esc(p.evidencia) + "</p></div>" +
        '<div class="box"><h3>Cuidados</h3><p style="margin:0">' + esc(p.risco) + "</p></div>" +
        '<section class="section"><h2>Veja também</h2><div class="grid g4">' + rel.map(card).join("") + "</div></section>";
    }
  }

  if (page === "contato") {
    var e = document.getElementById("email-slot");
    if (e) e.innerHTML = CFG.emailContato ? '<a href="mailto:' + esc(CFG.emailContato) + '">' + esc(CFG.emailContato) + "</a>" : "<em>e-mail em definição (o responsável pela loja precisa cadastrá-lo)</em>";
    var g = document.getElementById("grupo-slot");
    if (g) g.innerHTML = CFG.grupoOfertas ? '<a href="' + esc(CFG.grupoOfertas) + '" rel="noopener" target="_blank">Entrar no grupo de ofertas</a>' : "<em>grupo de ofertas ainda não criado</em>";
  }
})();
