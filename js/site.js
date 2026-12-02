/* Site do Grupo WBrito: comportamento das duas páginas. Sem biblioteca, sem banco de dados. */
(function () {
  var doc = document, root = doc.documentElement;
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js');

  /* 1. Botões de contato: WhatsApp quando houver número em js/config.js, e-mail enquanto não houver */
  var cfg = window.WBRITO || {};
  var fone = String(cfg.whatsapp || '').replace(/\D/g, '');
  var email = cfg.email || 'contato@grupowbrito.com.br';
  doc.querySelectorAll('a[data-msg]').forEach(function (a) {
    var msg = a.getAttribute('data-msg');
    if (fone) {
      a.href = 'https://wa.me/' + fone + '?text=' + encodeURIComponent(msg);
      a.target = '_blank';
      a.rel = 'noopener';
    } else {
      a.href = 'mailto:' + email + '?subject=' + encodeURIComponent(a.getAttribute('data-assunto') || 'Contato pelo site') + '&body=' + encodeURIComponent(msg);
    }
  });
  var flut = doc.querySelector('.wa-float');
  if (flut && fone) { flut.hidden = false; root.classList.add('com-wa'); }
  if (fone) {
    var n = fone.replace(/^55/, '');
    var bonito = '(' + n.slice(0, 2) + ') ' + n.slice(2, -4) + '-' + n.slice(-4);
    doc.querySelectorAll('[data-fone]').forEach(function (el) {
      el.hidden = false;
      var a = el.querySelector('a'); if (a) a.textContent = bonito;
    });
  }

  /* 2. Cabeçalho: ganha fundo depois que a página rola */
  var top = doc.querySelector('.top');
  function aoRolar() { if (top) top.classList.toggle('solid', window.scrollY > 40); }
  aoRolar();
  window.addEventListener('scroll', aoRolar, { passive: true });

  /* 3. Menu do celular */
  var btn = doc.getElementById('menu-btn'), nav = doc.getElementById('menu');
  function fecha() {
    if (!nav) return;
    nav.classList.remove('open'); root.classList.remove('menu-open');
    btn.setAttribute('aria-expanded', 'false'); btn.textContent = 'Menu';
  }
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var abre = !nav.classList.contains('open');
      if (!abre) return fecha();
      nav.classList.add('open'); root.classList.add('menu-open');
      btn.setAttribute('aria-expanded', 'true'); btn.textContent = 'Fechar';
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) fecha(); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') fecha(); });
  }

  /* 4. Entrada suave dos blocos quando aparecem na tela */
  var blocos = doc.querySelectorAll('.reveal');
  if (calm || !('IntersectionObserver' in window)) {
    blocos.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (itens) {
      itens.forEach(function (i) { if (i.isIntersecting) { i.target.classList.add('in'); io.unobserve(i.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    blocos.forEach(function (el) { io.observe(el); });
  }

  /* 5. Frase que acende palavra por palavra conforme a página rola */
  var frase = doc.querySelector('[data-words]');
  if (frase && !calm) {
    var palavras = frase.textContent.trim().split(/\s+/);
    frase.setAttribute('aria-label', palavras.join(' '));
    frase.innerHTML = palavras.map(function (p) { return '<span class="w" aria-hidden="true">' + p + '</span>'; }).join(' ');
    var spans = frase.querySelectorAll('.w'), pedido = false;
    function acende() {
      pedido = false;
      var r = frase.getBoundingClientRect(), vh = window.innerHeight;
      var p = Math.max(0, Math.min(1, (vh * 0.92 - r.top) / (vh * 0.55)));
      var ate = Math.round(p * spans.length);
      spans.forEach(function (s, i) { s.classList.toggle('on', i < ate); });
    }
    acende();
    window.addEventListener('scroll', function () { if (!pedido) { pedido = true; requestAnimationFrame(acende); } }, { passive: true });
    window.addEventListener('resize', acende);
  }

  /* 6. Vídeos da vitrine: tocam só quando aparecem na tela (economiza internet no celular) */
  var vids = doc.querySelectorAll('video[data-play]');
  if (!calm && 'IntersectionObserver' in window) {
    var vo = new IntersectionObserver(function (itens) {
      itens.forEach(function (i) {
        if (i.isIntersecting) { var t = i.target.play(); if (t && t.catch) t.catch(function () {}); }
        else i.target.pause();
      });
    }, { threshold: 0.25 });
    vids.forEach(function (v) { vo.observe(v); });
  }

  /* 7. Quem pediu menos movimento no aparelho vê a capa parada no lugar do vídeo */
  if (calm) doc.querySelectorAll('video[autoplay]').forEach(function (v) { v.removeAttribute('autoplay'); v.pause(); });
})();
