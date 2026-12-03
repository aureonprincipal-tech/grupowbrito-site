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

  /* 4. Entrada suave dos blocos quando aparecem na tela ([data-in]: o bloco fica parado e os filhos entram em sequência) */
  var blocos = doc.querySelectorAll('.reveal, [data-in]');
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
        var v = i.target;
        if (!v.getAttribute('src') && !v.querySelector('source')) return; /* vídeo da capa antes de carregar */
        if (i.isIntersecting) { var t = v.play(); if (t && t.catch) t.catch(function () {}); }
        else v.pause();
      });
    }, { threshold: 0.25 });
    vids.forEach(function (v) { vo.observe(v); });
  }

  /* 7. Quem pediu menos movimento no aparelho vê a capa parada no lugar do vídeo */
  if (calm) doc.querySelectorAll('video[autoplay]').forEach(function (v) { v.removeAttribute('autoplay'); v.pause(); });

  function toca(v) { var t = v.play(); if (t && t.catch) t.catch(function () {}); }
  var conexao = navigator.connection || {};
  var poupa = !!conexao.saveData || /2g/.test(conexao.effectiveType || '');

  /* 8. Vídeo da capa: carrega depois da página e surge por cima da foto.
     Celular em pé recebe o vídeo vertical. Menos movimento ou economia de dados: fica a foto.
     Com data-cenas ("segundo|nome;segundo|nome"), o nome do projeto no canto troca junto com o vídeo. */
  var capa = doc.querySelector('.hero-video');
  if (capa && !calm && !poupa) {
    var carregaCapa = function () {
      var emPe = window.matchMedia('(max-aspect-ratio: 1/1)').matches;
      capa.addEventListener('playing', function () { capa.classList.add('on'); }, { once: true });
      capa.preload = 'auto';
      capa.src = capa.getAttribute(emPe ? 'data-capa-cel' : 'data-capa');
      toca(capa);
    };
    if (doc.readyState === 'complete') carregaCapa(); else window.addEventListener('load', carregaCapa);
    var cenaEl = doc.querySelector('[data-cena]');
    var cenas = (capa.getAttribute('data-cenas') || '').split(';').map(function (c) {
      var p = c.split('|'); return { t: parseFloat(p[0]), nome: p[1] };
    }).filter(function (c) { return c.nome; });
    if (cenaEl && cenas.length) {
      var cenaAgora = cenaEl.textContent, cenaT = 0;
      capa.addEventListener('timeupdate', function () {
        var nome = cenas[0].nome;
        cenas.forEach(function (c) { if (capa.currentTime >= c.t) nome = c.nome; });
        if (nome === cenaAgora) return;
        cenaAgora = nome;
        cenaEl.style.opacity = '0';
        clearTimeout(cenaT);
        cenaT = setTimeout(function () { cenaEl.textContent = nome; cenaEl.style.opacity = '1'; }, 250);
      });
    }
  }

  /* 9. Passeio pelo clube: a seção prende na tela e, com a rolagem, cada capítulo sobe por cima do anterior.
     O vídeo de cada capítulo toca do começo quando ele aparece e para no último quadro.
     Menos movimento ou tela com menos de 600 px de altura: os capítulos ficam parados, lado a lado. */
  var tour = doc.querySelector('[data-tour]');
  if (tour) {
    var tPics = [].slice.call(tour.querySelectorAll('.tour-pic'));
    var tWords = [].slice.call(tour.querySelectorAll('.tour-words'));
    var tNum = tour.querySelector('.tour-count b');
    var tN = tPics.length, tOn = -1, tVivo = false, tPed = false, tVis = [], tVids = null;
    var tPrepara = function (i) {
      var v = tVids && tVids[i];
      if (!v || v.getAttribute('src')) return;
      v.preload = 'auto';
      v.src = tPics[i].getAttribute('data-video');
    };
    var tMonta = function () {
      if (tVids || calm || poupa) return;
      tVids = tPics.map(function (f) {
        var v = doc.createElement('video');
        v.muted = true; v.playsInline = true; v.preload = 'none';
        v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
        v.poster = f.querySelector('img').src;
        f.appendChild(v);
        return v;
      });
      tPrepara(0); tPrepara(1);
    };
    var tToca = function (i, sim) {
      var v = tVids && tVids[i];
      if (!v) return;
      if (!sim) { v.pause(); return; }
      tPrepara(i); tPrepara(i + 1);
      try { v.currentTime = 0; } catch (e) {}
      toca(v);
    };
    var tDesenha = function () {
      tPed = false;
      if (!tVivo) return;
      var r = tour.getBoundingClientRect(), vh = window.innerHeight;
      if (r.top > vh * 1.25 || r.bottom < -vh) return;
      if (doc.readyState === 'complete') tMonta();
      var curso = r.height - vh;
      var p = curso > 0 ? Math.min(1, Math.max(0, -r.top / curso)) : 0;
      var seg = 1 / tN, k = 0, u = [];
      tPics.forEach(function (pic, i) {
        /* cada capítulo sobe em 45% da sua parte da rolagem e fica parado no resto, para dar tempo de ler */
        var x = i === 0 ? 1 : Math.min(1, Math.max(0, (p - (i - 0.25) * seg) / (0.45 * seg)));
        var e = 1 - Math.pow(1 - x, 3);
        pic.style.setProperty('--c', ((1 - e) * 100).toFixed(2) + '%');
        pic.style.setProperty('--z', (1.06 - 0.06 * e).toFixed(4));
        u.push(x);
        if (x >= 0.5) k = i;
      });
      var perto = r.top < vh * 0.6 && r.bottom > vh * 0.4;
      tPics.forEach(function (pic, i) {
        var vis = perto && u[i] > 0 && !(i + 1 < tN && u[i + 1] >= 1);
        if (vis !== !!tVis[i]) { tVis[i] = vis; tToca(i, vis); }
      });
      if (k !== tOn) {
        tOn = k;
        tWords.forEach(function (w, i) { w.classList.toggle('on', i === k); });
        if (tNum) tNum.textContent = (k < 9 ? '0' : '') + (k + 1);
      }
    };
    var tSincroniza = function () {
      var vivo = !calm && window.innerHeight >= 600;
      if (vivo !== tVivo) {
        tVivo = vivo;
        tour.classList.toggle('is-live', vivo);
        tour.style.setProperty('--hold', tN <= 3 ? '2' : '3');
        if (!vivo) {
          tPics.forEach(function (pic, i) {
            pic.style.removeProperty('--c'); pic.style.removeProperty('--z');
            if (tVis[i]) { tVis[i] = false; tToca(i, false); }
          });
          tWords.forEach(function (w) { w.classList.remove('on'); });
          tOn = -1;
        }
      }
      tDesenha();
    };
    tSincroniza();
    window.addEventListener('load', tDesenha);
    window.addEventListener('scroll', function () { if (!tPed) { tPed = true; requestAnimationFrame(tDesenha); } }, { passive: true });
    var tT = 0;
    window.addEventListener('resize', function () { clearTimeout(tT); tT = setTimeout(tSincroniza, 120); });
  }

  /* 10. Vídeo de 30 segundos numa janela por cima da página. Sem JavaScript o botão abre o arquivo do vídeo. */
  var dlg = doc.getElementById('filme');
  if (dlg && dlg.showModal) {
    var dv = dlg.querySelector('video');
    doc.querySelectorAll('[data-filme]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        if (!dv.poster) dv.poster = dv.getAttribute('data-poster');
        dlg.showModal();
        toca(dv);
      });
    });
    dlg.addEventListener('close', function () { dv.pause(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('[data-fecha]')) dlg.close(); });
  }

  /* 11. Pilha de projetos da home: cada cartão prende no topo (CSS) e o seguinte sobe por cima.
     Enquanto é coberto, o de baixo encolhe e escurece um pouco. O vídeo de cada cartão só toca
     quando o cartão aparece e ainda não foi coberto. Menos movimento ou economia de dados: ficam as capas paradas. */
  var pilha = doc.querySelector('[data-pilha]');
  if (pilha) {
    var cartas = [].slice.call(pilha.querySelectorAll('.pcard'));
    var pPed = false;
    var pDesenha = function () {
      pPed = false;
      var vh = window.innerHeight, preso = vh > 600;
      /* altura sem o encolhimento (offsetHeight), para a conta não brigar com o próprio efeito */
      var rs = cartas.map(function (c) { var t = c.getBoundingClientRect().top; return { top: t, bottom: t + c.offsetHeight, h: c.offsetHeight }; });
      cartas.forEach(function (c, i) {
        var r = rs[i], cob = 0;
        if (preso && i + 1 < cartas.length) cob = Math.min(1, Math.max(0, (r.bottom - rs[i + 1].top) / r.h));
        if (!calm) {
          c.style.setProperty('--s', (1 - 0.06 * cob).toFixed(4));
          c.style.setProperty('--d', (0.5 * cob).toFixed(3));
        }
        var v = c.querySelector('video');
        if (!v || calm || poupa) return;
        var ve = r.bottom > 0 && r.top < vh && cob < 0.96;
        if (ve && v.paused) toca(v);
        else if (!ve && !v.paused) v.pause();
      });
    };
    pDesenha();
    window.addEventListener('scroll', function () { if (!pPed) { pPed = true; requestAnimationFrame(pDesenha); } }, { passive: true });
    window.addEventListener('resize', pDesenha);
  }
})();
