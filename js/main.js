(function () {
  var d = document, WA = '5511988938809';
  var reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- hero: a base de corte do HCN ----------
     A tela é a base de corte verde onde ele mostra os flashes. Os flashes, em adesivo recortado, são colados aos pares
     em posições espelhadas em volta do nome; a cada 2,6 s um par descola e outro é colado no lugar (o drop da semana).
     Só transform e opacity; para quando o hero sai da tela. */
  var hero = d.getElementById('inicio');
  var AD = [{"n": "a01", "t": "Escorpião azul", "r": 0.794}, {"n": "a02", "t": "Pé em chamas", "r": 0.644}, {"n": "a03", "t": "Pé sorridente", "r": 0.539}, {"n": "a04", "t": "Tigre", "r": 0.628}, {"n": "a05", "t": "Pedra em chamas", "r": 0.82}, {"n": "a06", "t": "Macaco com corrente", "r": 0.836}, {"n": "a07", "t": "Binóculo", "r": 0.967}, {"n": "a08", "t": "Rosa com olho", "r": 0.862}, {"n": "a09", "t": "Cristais", "r": 0.831}, {"n": "a10", "t": "Roda de andorinhas", "r": 0.918}, {"n": "a11", "t": "Escorpião dourado", "r": 0.745}, {"n": "a12", "t": "Hambúrguer com dentes", "r": 1.405}, {"n": "a13", "t": "Batata frita", "r": 0.864}, {"n": "a14", "t": "Cachorro-quente com olhos", "r": 1.419}, {"n": "a15", "t": "Adaga no totem", "r": 0.539}, {"n": "a16", "t": "Vaso de flores", "r": 0.686}, {"n": "a17", "t": "Andorinha", "r": 0.667}, {"n": "a18", "t": "Coração em chamas", "r": 0.644}, {"n": "a19", "t": "Águia e estrela", "r": 0.817}, {"n": "a20", "t": "Ave de duas cabeças", "r": 0.721}, {"n": "a21", "t": "Leão", "r": 0.956}, {"n": "a22", "t": "Língua de serpente", "r": 0.571}, {"n": "a23", "t": "Dragão verde", "r": 1.275}, {"n": "a24", "t": "Cobra na adaga", "r": 0.553}, {"n": "a25", "t": "Rosa e pinha", "r": 0.899}, {"n": "a26", "t": "Pássaro de asas fechadas", "r": 0.705}, {"n": "a27", "t": "Cabeça de cérebro", "r": 0.979}, {"n": "a28", "t": "Crânio com flor", "r": 0.672}, {"n": "a29", "t": "Aranha", "r": 0.836}, {"n": "a30", "t": "Aranha com rosto", "r": 1.193}, {"n": "a31", "t": "Cerejas de dado", "r": 0.763}, {"n": "a32", "t": "Caveira estourando", "r": 0.761}];
  var topoEl = d.querySelector('.topo');
  function navh() { if (topoEl) d.documentElement.style.setProperty('--navh', topoEl.offsetHeight + 'px'); }
  navh(); addEventListener('resize', navh);
  var palco = d.getElementById('bcPalco'), regua = d.getElementById('bcRegua');
  var mqRet = matchMedia('(max-width:1100px) and (orientation:portrait),(max-width:600px)');
  // só o lado esquerdo; o direito é o espelho (x -> 1 - x, giro invertido)
  var LAY = {
    col: [{ x: .085, y: .37, r: -8, k: 1 }, { x: .215, y: .245, r: 6, k: .8 }, { x: .085, y: .77, r: 7, k: .9 }, { x: .225, y: .7, r: -6, k: 1.04 }],
    ret: [{ x: .17, y: .235, r: -8, k: 1 }, { x: .41, y: .165, r: 6, k: .86 }, { x: .17, y: .81, r: 7, k: .96 }, { x: .41, y: .87, r: -6, k: .9 }]
  };
  var modo = null, slots = [], uso = {}, fila = [], vez = -1;
  function sorteia() {
    if (!fila.length) { fila = AD.map(function (a, i) { return i; }).sort(function () { return Math.random() - .5; }); }
    for (var t = 0; t < fila.length; t++) { var i = fila[t]; if (!uso[i]) { fila.splice(t, 1); uso[i] = 1; return i; } }
    return fila.shift();
  }
  function cola(sl, lado) {
    var i = sorteia(), a = AD[i], el = d.createElement('div'), esq = lado < 0;
    el.className = 'ad'; el.dataset.i = i;
    el.style.left = (esq ? sl.x : 1 - sl.x) * 100 + '%'; el.style.top = sl.y * 100 + '%';
    el.style.setProperty('--r', (esq ? sl.r : -sl.r) + 'deg');
    el.style.setProperty('--d', (esq ? -9 : 9) + 'deg');
    el.style.setProperty('--k', sl.k); el.style.setProperty('--f', Math.min(1, a.r));
    var pasta = modo === 'ret' ? 'ad-s' : 'ad';
    el.innerHTML = '<img src="img/' + pasta + '/' + a.n + '.webp" alt="" decoding="async" draggable="false">';
    palco.appendChild(el);
    var img = el.firstChild, ok = function () { requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('on'); }); }); };
    if (img.complete) ok(); else { img.onload = ok; img.onerror = ok; }
    return el;
  }
  function descola(el) {
    if (!el) return;
    delete uso[el.dataset.i]; el.classList.remove('on'); el.classList.add('sai');
    setTimeout(function () { el.remove(); }, 480);
  }
  function desenhaRegua() {
    var W = hero.offsetWidth, H = hero.offsetHeight, q = parseFloat(getComputedStyle(hero).getPropertyValue('--q')) || 32;
    var s = '', cx = W / 2, n = Math.floor(cx / q), m = 6, i, x, y, h;
    for (i = -n; i <= n; i++) {
      x = Math.round(cx + i * q) + .5; h = i % 5 === 0 ? 12 : 6;
      s += '<line x1="' + x + '" y1="' + (H - m - h) + '" x2="' + x + '" y2="' + (H - m) + '"/>';
      if (i % 5 === 0 && i !== 0 && Math.abs(i) < n - 1) s += '<text x="' + x + '" y="' + (H - m - 16) + '" text-anchor="middle">' + Math.abs(i) + '</text>';
    }
    var cy = H / 2, k = Math.floor(cy / q);
    for (i = -k; i <= k; i++) {
      y = Math.round(cy + i * q) + .5; h = i % 5 === 0 ? 12 : 6;
      if (y < 70 || y > H - 40) continue;
      s += '<line x1="' + m + '" y1="' + y + '" x2="' + (m + h) + '" y2="' + y + '"/><line x1="' + (W - m - h) + '" y1="' + y + '" x2="' + (W - m) + '" y2="' + y + '"/>';
    }
    // guias de 45° e 60° saindo dos cantos de baixo, espelhadas
    var L = Math.min(W, H) * .9;
    [45, 60].forEach(function (g) {
      var dx = Math.cos(g * Math.PI / 180) * L, dy = Math.sin(g * Math.PI / 180) * L;
      s += '<line class="diag" x1="0" y1="' + H + '" x2="' + dx + '" y2="' + (H - dy) + '"/><line class="diag" x1="' + W + '" y1="' + H + '" x2="' + (W - dx) + '" y2="' + (H - dy) + '"/>';
    });
    regua.setAttribute('viewBox', '0 0 ' + W + ' ' + H); regua.innerHTML = s;
  }
  function montar() {
    var m = mqRet.matches ? 'ret' : 'col';
    if (m === modo) return; modo = m;
    palco.innerHTML = ''; uso = {}; slots = [];
    LAY[m].forEach(function (sl, j) {
      slots.push({ sl: sl, e: null, dd: null });
      setTimeout(function () { var p = slots[j]; if (!p || p.sl !== sl) return; p.e = cola(sl, -1); p.dd = cola(sl, 1); }, reduz ? 0 : 180 + j * 190);
    });
  }
  montar(); desenhaRegua();
  var rz; addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { montar(); desenhaRegua(); }, 120); });
  function troca() {
    if (!slots.length) return;
    var j; do { j = Math.floor(Math.random() * slots.length); } while (j === vez && slots.length > 1); vez = j;
    var p = slots[j]; descola(p.e); descola(p.dd);
    setTimeout(function () { if (slots[j] !== p) return; p.e = cola(p.sl, -1); p.dd = cola(p.sl, 1); }, 380);
  }
  var vis = true;
  new IntersectionObserver(function (e) { vis = e[0].isIntersecting; hero.classList.toggle('parado', !vis); }).observe(hero);
  if (!reduz) setInterval(function () { if (vis && !d.hidden) troca(); }, 2600);
  requestAnimationFrame(function () { setTimeout(function () { hero.classList.add('pronto'); }, 30); });

  /* ---------- flashes disponíveis (adesivos com "Quero este") ---------- */
  var flG = d.getElementById('flGrade');
  if (flG) {
    flG.innerHTML = AD.map(function (a) {
      return '<figure class="fl rev"><div class="fl-img"><img src="img/fl/' + a.n + '.webp" alt="Flash ' + a.t + ', de Arthur Mayer" width="560" height="' + Math.round(560 / a.r) + '" decoding="async" draggable="false"></div>' +
        '<b>' + a.t + '</b><button class="bt bt-linha" type="button" data-quero="Flash: ' + a.t + '." data-estilo="Flash disponível">Quero este</button></figure>';
    }).join('');
    var flM = d.getElementById('flMais');
    if (flM) flM.addEventListener('click', function () { flG.classList.add('tudo'); flM.parentNode.remove(); });
  }

  /* ---------- topo e gaveta ---------- */
  var topo = d.getElementById('topo'), gav = d.getElementById('gaveta'), burger = d.getElementById('burger');
  function rolar() { topo.classList.toggle('solido', scrollY > 30); }
  addEventListener('scroll', rolar, { passive: true }); rolar();
  function gaveta(a) { gav.hidden = !a; burger.setAttribute('aria-expanded', a); burger.setAttribute('aria-label', a ? 'Fechar menu' : 'Abrir menu'); d.body.style.overflow = a ? 'hidden' : ''; }
  burger.addEventListener('click', function () { gaveta(gav.hidden); });
  gav.addEventListener('click', function (e) { if (e.target.closest('a')) gaveta(false); });

  /* ---------- entrada ao rolar ---------- */
  var io = new IntersectionObserver(function (es) {
    var meio = innerWidth / 2; es.forEach(function (e) { if (!e.isIntersecting) return; var r = e.boundingClientRect, dist = Math.abs(r.left + r.width / 2 - meio) / meio; e.target.style.transitionDelay = Math.round(Math.min(1, dist) * 240) + 'ms'; e.target.classList.add('vis'); io.unobserve(e.target); });
  }, { rootMargin: '0px 0px -6% 0px' });
  function observar() { d.querySelectorAll('.rev:not(.vis),.item:not(.vis)').forEach(function (el) { io.observe(el); }); }

  /* ---------- portfólio ---------- */
  var grade = d.getElementById('grade'), mais = d.getElementById('mais'), filtro = 'todos';
  var passoN = matchMedia('(max-width:640px)').matches ? 12 : 24, limite = passoN;
  OBRAS.forEach(function (p, i) {
    var f = d.createElement('figure'); f.className = 'item'; f.tabIndex = 0; f.dataset.i = i;
    f.setAttribute('role', 'button'); f.setAttribute('aria-label', 'Ampliar: ' + p.t);
    f.innerHTML = '<div class="fr"><img src="img/p/' + p.c + '.webp" alt="' + p.t + ', tatuagem de High Class Noias" width="720" height="900"></div>';
    grade.appendChild(f);
  });
  var itens = [].slice.call(grade.children);
  function visiveis() { return itens.filter(function (el) { return filtro === 'todos' || OBRAS[el.dataset.i].f === filtro; }); }
  function aplicar() {
    var v = visiveis();
    itens.forEach(function (el) { el.classList.add('sai'); });
    v.forEach(function (el, k) { if (k < limite) el.classList.remove('sai'); });
    mais.hidden = v.length <= limite;
    observar();
  }
  aplicar(); observar();
  mais.addEventListener('click', function () { limite += passoN; aplicar(); });

  /* lightbox */
  var lb = d.getElementById('lb'), lbImg = d.getElementById('lbImg'), lbCap = d.getElementById('lbCap'), at = 0, lista = [];
  function abrirLb(i) { lista = visiveis().map(function (el) { return +el.dataset.i; }); at = Math.max(0, lista.indexOf(i)); mostrar(); lb.hidden = false; d.body.style.overflow = 'hidden'; }
  function mostrar() { var p = OBRAS[lista[at]]; lbImg.src = 'img/g/' + p.c + '.webp'; lbImg.alt = p.t + ', tatuagem de High Class Noias'; lbCap.textContent = p.t; }
  function passo(n) { at = (at + n + lista.length) % lista.length; mostrar(); }
  function fechar() { lb.hidden = true; d.body.style.overflow = ''; }
  grade.addEventListener('click', function (e) { var f = e.target.closest('.item'); if (f) abrirLb(+f.dataset.i); });
  grade.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { var f = e.target.closest('.item'); if (f) { e.preventDefault(); abrirLb(+f.dataset.i); } } });
  d.getElementById('lbX').onclick = fechar;
  d.getElementById('lbP').onclick = function () { passo(-1); };
  d.getElementById('lbS').onclick = function () { passo(1); };
  lb.addEventListener('click', function (e) { if (e.target === lb) fechar(); });
  addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') fechar(); if (e.key === 'ArrowLeft') passo(-1); if (e.key === 'ArrowRight') passo(1);
  });
  var tx = null;
  lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) { if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 45) passo(dx < 0 ? 1 : -1); tx = null; });

  /* "Quero uma assim": preenche a ideia e leva ao formulário */
  var form = d.getElementById('form'), erro = d.getElementById('erro'), ideia = d.getElementById('ideia');
  d.getElementById('lbQuero').addEventListener('click', function () {
    var p = OBRAS[lista[at]];
    ideia.value = 'Quero uma tatuagem parecida com "' + p.t + '", que vi no seu portfólio. ';
    var mapa = {"fech": "Fechamentos", "ori": "Oriental", "cor": "Tradicional colorido", "pb": "Tradicional preto"};
    var r = form.querySelector('input[name=estilo][value="' + mapa[p.f] + '"]'); if (r) r.checked = true;
    fechar();
    form.scrollIntoView({ behavior: reduz ? 'auto' : 'smooth', block: 'start' });
    setTimeout(function () { form.nome.focus({ preventScroll: true }); }, 700);
  });

  d.querySelectorAll('[data-quero]').forEach(function (b) {
    b.addEventListener('click', function () {
      ideia.value = b.getAttribute('data-quero') + ' ';
      var v = b.getAttribute('data-estilo'); if (v) { var r = form.querySelector('input[name=estilo][value="' + v + '"]'); if (r) r.checked = true; }
      form.scrollIntoView({ behavior: reduz ? 'auto' : 'smooth', block: 'start' });
      setTimeout(function () { form.nome.focus({ preventScroll: true }); }, 700);
    });
  });

  /* ---------- pedido pelo WhatsApp ---------- */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = new FormData(form), nome = (f.get('nome') || '').trim();
    if (!nome) { erro.hidden = false; form.nome.focus(); return; }
    erro.hidden = true;
    var l = ['Olá, Arthur! Sou *' + nome + '* e quero um orçamento.', '',
      '*Estilo:* ' + f.get('estilo'),
      '*Cobertura:* ' + f.get('cob'),
      '*Local:* ' + ((f.get('local') || '').trim() || 'a definir'),
      '*Tamanho:* ' + f.get('tamanho'),
      '*Disponibilidade:* ' + f.get('quando')];
    var txt = (f.get('ideia') || '').trim();
    if (txt) l.push('', '*Ideia:* ' + txt);
    l.push('', '(pedido enviado pelo site)');
    window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(l.join('\n')), '_blank', 'noopener');
  });
})();
