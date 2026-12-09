// Reveal-on-scroll, and a labelled placeholder for any image that fails to load.
(function () {
  document.querySelectorAll('.shot .frame img, .thumbs .frame img').forEach(function (img) {
    var mark = function () {
      var box = img.closest('.frame');
      box.classList.add('missing');
      if (!box.querySelector('.ph')) {
        var ph = document.createElement('span');
        ph.className = 'ph';
        ph.textContent = img.alt || 'Image coming soon';
        box.appendChild(ph);
      }
    };
    if (img.complete && img.naturalWidth === 0 && img.loading !== 'lazy') mark();
    img.addEventListener('error', mark);
  });

  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // keep brand hover previews inside the viewport
  document.querySelectorAll('.brand').forEach(function (b) {
    var pop = b.querySelector('.pop'); if (!pop) return;
    function fit() {
      var op = pop.offsetParent; if (!op) return;
      var left = op.getBoundingClientRect().left + pop.offsetLeft - pop.offsetWidth / 2;
      var right = left + pop.offsetWidth, w = document.documentElement.clientWidth, m = 16, dx = 0;
      if (right > w - m) dx = (w - m) - right;
      if (left + dx < m) dx = m - left;
      pop.style.setProperty('--dx', dx + 'px');
    }
    b.addEventListener('mouseenter', fit); b.addEventListener('focus', fit);
  });

  // CultureAI audit demo: count the score down, tap to toggle on touch screens
  document.querySelectorAll('.audit').forEach(function (a) {
    var num = a.querySelector('.a-num'), t = null;
    function run() {
      clearInterval(t); var v = 100, end = 58; num.textContent = v;
      t = setInterval(function () { v -= 2; if (v <= end) { v = end; clearInterval(t); } num.textContent = v; }, 28);
    }
    function reset() { clearInterval(t); num.textContent = '--'; }
    a.addEventListener('mouseenter', run);
    a.addEventListener('mouseleave', function () { if (!a.classList.contains('on')) reset(); });
    a.addEventListener('focus', run);
    a.addEventListener('click', function () { a.classList.toggle('on'); if (a.classList.contains('on')) run(); else reset(); });
  });

  // CultureAI title: on hover, scramble the name into other languages
  document.querySelectorAll('.loc').forEach(function (el) {
    var w = el.querySelector('.loc-w'), tag = el.querySelector('.loc-tag');
    var list = el.dataset.words.split(';').map(function (x) { return x.split('|'); });
    var i = 0, loop = null, anim = null;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function show(n) {
      var target = list[n][0], f = 0, frames = reduce ? 1 : 9;
      tag.textContent = list[n][1];
      w.classList.toggle('rtl', list[n][1] === 'AR');
      clearInterval(anim);
      anim = setInterval(function () {
        f++;
        if (f >= frames) { w.textContent = target; clearInterval(anim); return; }
        var keep = Math.floor(target.length * f / frames), out = '';
        for (var c = 0; c < target.length; c++) {
          out += c < keep || target[c] === ' ' ? target[c] : target[Math.floor(Math.random() * target.length)];
        }
        w.textContent = out;
      }, 32);
    }
    function start() { if (loop) return; i = 0; loop = setInterval(function () { i = (i + 1) % list.length; show(i); }, 900); i = 1; show(1); }
    function stop() { clearInterval(loop); loop = null; i = 0; show(0); }
    // listen on the whole title row: the word changes width, so the cursor must not fall off it
    var zone = el.closest('h1') || el;
    zone.addEventListener('mouseenter', function () { el.classList.add('hv'); start(); });
    zone.addEventListener('mouseleave', function () { el.classList.remove('hv'); if (!el.classList.contains('on')) stop(); });
    el.addEventListener('focus', start); el.addEventListener('blur', function () { if (!el.classList.contains('on')) stop(); });
    zone.addEventListener('click', function () { el.classList.toggle('on'); if (el.classList.contains('on')) start(); else stop(); });
  });

  // BeTask title: hover "signs in" - letters turn to password dots, then reveal with a live clock
  document.querySelectorAll('.login').forEach(function (el) {
    var w = el.querySelector('.lg-w'), st = el.querySelector('.lg-st'), ck = el.querySelector('.lg-clock');
    var text = w.dataset.text, timers = [], tick = null;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
    function clock() { var d = new Date(); ck.textContent = d.toTimeString().slice(0, 8); }
    function clear() { timers.forEach(clearTimeout); timers = []; clearInterval(tick); }
    function start() {
      clear(); el.classList.remove('ok'); el.classList.add('hv');
      st.textContent = 'Signing in'; ck.textContent = '';
      var step = reduce ? 0 : 55;
      w.classList.add('masked');
      for (var n = 1; n <= text.length; n++) (function (n) {
        later(function () { w.textContent = '\u2022'.repeat(n) + text.slice(n); }, n * step);
      })(n);
      later(function () {
        w.classList.remove('masked'); w.textContent = text;
        el.classList.add('ok'); st.textContent = 'Signed in'; clock(); tick = setInterval(clock, 1000);
      }, reduce ? 0 : text.length * step + 450);
    }
    function stop() { clear(); el.classList.remove('hv', 'ok'); w.classList.remove('masked'); w.textContent = text; }
    var zone = el.closest('h1') || el;
    zone.addEventListener('mouseenter', start);
    zone.addEventListener('mouseleave', function () { if (!el.classList.contains('on')) stop(); });
    el.addEventListener('focus', start); el.addEventListener('blur', function () { if (!el.classList.contains('on')) stop(); });
    zone.addEventListener('click', function () { el.classList.toggle('on'); if (el.classList.contains('on')) start(); else stop(); });
  });

  // generic title hover zone: toggles .hv on .hz elements when the whole title row is hovered or tapped
  document.querySelectorAll('.hz').forEach(function (el) {
    var zone = el.closest('h1') || el;
    zone.addEventListener('mouseenter', function () { el.classList.add('hv'); });
    zone.addEventListener('mouseleave', function () { if (!el.classList.contains('on')) el.classList.remove('hv'); });
    el.addEventListener('focus', function () { el.classList.add('hv'); });
    el.addEventListener('blur', function () { if (!el.classList.contains('on')) el.classList.remove('hv'); });
    zone.addEventListener('click', function () { el.classList.toggle('on'); el.classList.toggle('hv', el.classList.contains('on')); });
  });
  // Signify title: hover "translates" signs into a live caption, then speaks it
  document.querySelectorAll('.sgn').forEach(function (el) {
    var out = el.querySelector('.sg-txt'), timers = [], i = 0;
    var lines = ['Hello, how are you?', 'Nice to meet you.', 'Let’s go, shall we?'];
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
    function clear() { timers.forEach(clearTimeout); timers = []; }
    function say() {
      var t = lines[i++ % lines.length], step = reduce ? 0 : 45;
      el.classList.remove('spk'); out.textContent = '';
      for (var n = 1; n <= t.length; n++) (function (n) { later(function () { out.textContent = t.slice(0, n); }, n * step); })(n);
      later(function () { el.classList.add('spk'); }, t.length * step + 150);
      later(say, t.length * step + 1700);
    }
    function start() { if (el.classList.contains('hv')) return; clear(); i = 0; el.classList.add('hv'); later(say, 250); }
    function stop() { clear(); el.classList.remove('hv', 'spk'); out.textContent = ''; }
    var zone = el.closest('h1') || el;
    zone.addEventListener('mouseenter', start);
    zone.addEventListener('mouseleave', function () { if (!el.classList.contains('on')) stop(); });
    el.addEventListener('focus', start); el.addEventListener('blur', function () { if (!el.classList.contains('on')) stop(); });
    zone.addEventListener('click', function () { el.classList.toggle('on'); if (el.classList.contains('on')) start(); else stop(); });
  });
  // Vibirs title: hover cycles moods; the word tints to each mood and the letters ride a wave
  document.querySelectorAll('.vb').forEach(function (el) {
    var lb = el.querySelector('.vb-mood'), tick = null, i = 0;
    var moods = [['Calm', '#7fa8ff'], ['Happy', '#ffd36b'], ['Motivated', '#ff8a5c'], ['Energetic', '#5b82e6'], ['Romantic', '#ff7aa8']];
    function set() { var m = moods[i++ % moods.length]; lb.textContent = m[0]; el.style.setProperty('--mood', m[1]); }
    function start() { if (tick) return; i = 0; set(); el.classList.add('hv'); tick = setInterval(set, 1400); }
    function stop() { clearInterval(tick); tick = null; el.classList.remove('hv'); el.style.removeProperty('--mood'); }
    var zone = el.closest('h1') || el;
    zone.addEventListener('mouseenter', start);
    zone.addEventListener('mouseleave', function () { if (!el.classList.contains('on')) stop(); });
    el.addEventListener('focus', start); el.addEventListener('blur', function () { if (!el.classList.contains('on')) stop(); });
    zone.addEventListener('click', function () { el.classList.toggle('on'); if (el.classList.contains('on')) start(); else stop(); });
  });
  // IEAT title: hover files a permit; the status steps to Approved and the underline fills
  document.querySelectorAll('.ip').forEach(function (el) {
    var lb = el.querySelector('.ip-lb'), dots = el.querySelectorAll('.ip-st i'), timers = [];
    var steps = ['Submitted', 'In review', 'Approved ✓'];
    var gap = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 750;
    function clear() { timers.forEach(clearTimeout); timers = []; }
    function step(n) {
      lb.textContent = steps[n];
      dots.forEach(function (d, k) { d.classList.toggle('f', k <= n); });
      el.style.setProperty('--p', (n + 1) / steps.length);
      el.classList.toggle('ok', n === steps.length - 1);
    }
    function start() { if (el.classList.contains('hv')) return; clear(); el.classList.add('hv'); steps.forEach(function (_, n) { timers.push(setTimeout(function () { step(n); }, 150 + n * gap)); }); }
    function stop() { clear(); el.classList.remove('hv', 'ok'); el.style.setProperty('--p', 0); dots.forEach(function (d) { d.classList.remove('f'); }); lb.textContent = steps[0]; }
    var zone = el.closest('h1') || el;
    zone.addEventListener('mouseenter', start);
    zone.addEventListener('mouseleave', function () { if (!el.classList.contains('on')) stop(); });
    el.addEventListener('focus', start); el.addEventListener('blur', function () { if (!el.classList.contains('on')) stop(); });
    zone.addEventListener('click', function () { el.classList.toggle('on'); if (el.classList.contains('on')) start(); else stop(); });
  });

  /* Centralize title: a plane taxis along the underline and takes off. */
  document.querySelectorAll('.gp').forEach(function (el) {
    var zone = el.closest('h1') || el;
    function start() { if (el.classList.contains('hv')) return; el.classList.add('hv'); }
    function stop() { el.classList.remove('hv'); }
    zone.addEventListener('mouseenter', start);
    zone.addEventListener('mouseleave', function () { if (!el.classList.contains('on')) stop(); });
    el.addEventListener('focus', start); el.addEventListener('blur', function () { if (!el.classList.contains('on')) stop(); });
    zone.addEventListener('click', function () { el.classList.toggle('on'); if (el.classList.contains('on')) start(); else stop(); });
  });

  /* Cursor bubble: a "View" label that sits on the pointer over projects. Fine pointers only. */
  (function () {
    if (!window.matchMedia || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    var root = document.documentElement;
    var bub = document.createElement('div');
    bub.className = 'cur-bub'; bub.setAttribute('aria-hidden', 'true');
    bub.innerHTML = '<span></span>';
    document.body.appendChild(bub);
    var lb = bub.firstChild;
    var VIEW = '.fcard, .item, .ie-kw a, .pn a';
    document.addEventListener('mousemove', function (e) {
      bub.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)';
    }, { passive: true });
    document.addEventListener('mouseover', function (e) {
      var v = e.target.closest && e.target.closest(VIEW);
      if (v) lb.textContent = v.closest('.pn') ? (v.classList.contains('pn-p') ? 'Prev' : 'Next') : (v.matches('.fcard, .item') ? 'View' : 'Open');
      root.classList.toggle('cur-view', !!v);
    });
    document.addEventListener('mouseleave', function () { root.classList.remove('cur-view'); });
  })();

  /* Scale fixed-width UI mockups to their container. */
  (function () {
    var fits = document.querySelectorAll('[data-fit]');
    if (!fits.length) return;
    function run() { fits.forEach(function (f) { var w = +f.getAttribute('data-fit'); var inner = f.firstElementChild; if (inner) inner.style.zoom = Math.min(1, f.clientWidth / w); }); }
    run(); window.addEventListener('resize', run);
    if (window.ResizeObserver) { var ro = new ResizeObserver(run); fits.forEach(function (f) { ro.observe(f); }); }
  })();
})();

// Photo mockups: lay the live screenshot over the photo's screen in perspective, so visitors can scroll it.
(function () {
  var figs = document.querySelectorAll('.pm[data-quad]');
  if (!figs.length) return;
  // homography from the rectangle (0,0)-(w,h) to quad p[0..3] (TL, TR, BR, BL), as a CSS matrix3d
  function matrix(w, h, p) {
    var src = [[0, 0], [w, 0], [w, h], [0, h]], A = [], i, j, k;
    for (i = 0; i < 4; i++) {
      var x = src[i][0], y = src[i][1], u = p[i][0], v = p[i][1];
      A.push([x, y, 1, 0, 0, 0, -u * x, -u * y, u]);
      A.push([0, 0, 0, x, y, 1, -v * x, -v * y, v]);
    }
    for (i = 0; i < 8; i++) { // Gaussian elimination with partial pivoting
      var m = i;
      for (j = i + 1; j < 8; j++) if (Math.abs(A[j][i]) > Math.abs(A[m][i])) m = j;
      var t = A[i]; A[i] = A[m]; A[m] = t;
      for (j = 0; j < 8; j++) if (j !== i) {
        var f = A[j][i] / A[i][i];
        for (k = i; k < 9; k++) A[j][k] -= f * A[i][k];
      }
    }
    var H = []; for (i = 0; i < 8; i++) H.push(A[i][8] / A[i][i]);
    return 'matrix3d(' + [H[0], H[3], 0, H[6], H[1], H[4], 0, H[7], 0, 0, 1, 0, H[2], H[5], 0, 1].join(',') + ')';
  }
  figs.forEach(function (fig) {
    var box = fig.querySelector('.pm-box'), scr = fig.querySelector('.pm-scr'), bg = fig.querySelector('.pm-bg');
    var fg = Array.prototype.slice.call(fig.querySelectorAll('.pm-fg'));
    var q = fig.getAttribute('data-quad').trim().split(/\s+/).map(Number);
    var sw = +fig.getAttribute('data-sw'), sh = +fig.getAttribute('data-sh');
    var glass = document.createElement('div'); glass.className = 'pm-glass'; scr.parentNode.insertBefore(glass, scr.nextSibling);
    [scr, glass].forEach(function (el) { el.style.width = sw + 'px'; el.style.height = sh + 'px'; });
    function fit() {
      // quad is in fractions of the photo, which may be cropped by the box on small screens
      var W = bg.offsetWidth, H = bg.offsetHeight, X = bg.offsetLeft, Y = bg.offsetTop; if (!W || !H) return;
      var p = [[X + q[0] * W, Y + q[1] * H], [X + q[2] * W, Y + q[3] * H], [X + q[4] * W, Y + q[5] * H], [X + q[6] * W, Y + q[7] * H]];
      fg.forEach(function (el) { el.style.left = (X + el.dataset.x * W) + 'px'; el.style.top = (Y + el.dataset.y * H) + 'px'; el.style.width = (el.dataset.w * W) + 'px'; });
      scr.style.transform = glass.style.transform = matrix(sw, sh, p);
      fig.classList.add('on');
    }
    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(box); else window.addEventListener('resize', fit);
    fit();
  });
})();

/* drag to scroll sideways (e.g. the IEAT sitemap) */
(function () {
  document.querySelectorAll('[data-drag]').forEach(function (el) {
    var x0 = 0, s0 = 0, down = false;
    el.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; down = true; x0 = e.clientX; s0 = el.scrollLeft; el.classList.add('drag'); el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', function (e) { if (down) el.scrollLeft = s0 - (e.clientX - x0); });
    ['pointerup', 'pointercancel'].forEach(function (t) { el.addEventListener(t, function () { down = false; el.classList.remove('drag'); }); });
  });
})();

/* IEAT IA board: highlight the pages for one role */
(function () {
  document.querySelectorAll('.ia-board').forEach(function (b) {
    var chips = b.querySelectorAll('.ia-chip');
    function set(role) {
      chips.forEach(function (c) { c.classList.toggle('on', c.dataset.role === role); });
      if (!role) b.removeAttribute('data-on'); else { b.setAttribute('data-on', role); b.style.setProperty('--rc', 'var(--r' + role + ')'); }
      b.querySelectorAll('.ia-i').forEach(function (i) { i.classList.toggle('hit', !!role && (' ' + (i.dataset.r || '') + ' ').indexOf(' ' + role + ' ') > -1); });
      b.querySelectorAll('.ia-menu').forEach(function (m) { m.classList.toggle('dim', !!role && !m.querySelector('.ia-i.hit')); });
    }
    chips.forEach(function (c) { c.addEventListener('click', function () { set(c.classList.contains('on') && c.dataset.role ? '' : c.dataset.role); }); });
  });
})();

/* IEAT journey: as-is / to-be toggle and step-through for presenting */
(function () {
  document.querySelectorAll('.jy').forEach(function (j) {
    var cols = [].slice.call(j.querySelectorAll('.jy-col'));
    var pts = [].slice.call(j.querySelectorAll('.jy-pt'));
    var count = j.querySelector('.jy-count');
    var cur = -1;
    function go(i) {
      cur = i;
      if (i < 0) { j.removeAttribute('data-step'); count.textContent = 'Step through'; }
      else { j.setAttribute('data-step', i); count.textContent = 'Step ' + (i + 1) + ' of ' + cols.length; }
      cols.forEach(function (c, k) { c.classList.toggle('on', k === i); });
      pts.forEach(function (p, k) { p.classList.toggle('on', Math.floor(k / 2) === i); });
    }
    j.querySelectorAll('[data-mode]').forEach(function (b) {
      if (b === j) return;
      b.addEventListener('click', function () {
        j.dataset.mode = b.dataset.mode;
        j.querySelectorAll('.jy-seg button').forEach(function (x) { x.classList.toggle('on', x === b); });
      });
    });
    function step(d) { var n = cur + d; if (n >= cols.length) n = -1; else if (n < -1) n = cols.length - 1; go(n); }
    j.querySelectorAll('[data-step]').forEach(function (b) { if (b.tagName === 'BUTTON') b.addEventListener('click', function () { step(+b.dataset.step); }); });
    cols.forEach(function (c, k) { c.addEventListener('click', function () { go(cur === k ? -1 : k); }); });
    pts.forEach(function (p, k) { p.addEventListener('click', function () { var s = Math.floor(k / 2); go(cur === s ? -1 : s); }); });
    j.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { step(1); e.preventDefault(); }
      else if (e.key === 'ArrowLeft') { step(-1); e.preventDefault(); }
      else if (e.key === 'Escape') go(-1);
    });
  });
})();


/* Live prototype embed: load on demand, jump to screens, desktop/mobile */
(function () {
  document.querySelectorAll('.pt').forEach(function (pt) {
    var view = pt.querySelector('.pt-view'), poster = pt.querySelector('.pt-poster'), url = pt.querySelector('.pt-url b'), open = pt.querySelector('.pt-open');
    var src = pt.getAttribute('data-src'), hash = 'home', w = 1440, frame = null;
    var small = window.matchMedia('(max-width: 860px)');
    if (small.matches) { w = 390; pt.classList.add('is-m'); pt.querySelectorAll('.pt-dev button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.w === '390' ? 'true' : 'false'); }); }
    function fit() {
      if (!frame) return;
      var vw = view.clientWidth, vh = view.clientHeight, k = Math.min(1, vw / w);
      frame.style.width = w + 'px'; frame.style.height = (vh / k) + 'px'; frame.style.transform = 'scale(' + k + ')';
    }
    function load() {
      if (frame) return;
      frame = document.createElement('iframe');
      frame.title = 'IEAT portal prototype'; frame.loading = 'eager';
      frame.src = src + '#' + hash;
      var l = document.createElement('div'); l.className = 'pt-load'; l.textContent = 'Loading prototype…'; view.appendChild(l);
      frame.addEventListener('load', function () { l.remove(); });
      view.appendChild(frame); if (poster) poster.remove(); fit();
    }
    function go(h) {
      hash = h; url.textContent = '#' + h; open.href = src + '#' + h;
      if (!frame) { load(); return; }
      try { frame.contentWindow.location.hash = h; frame.contentWindow.scrollTo(0, 0); } catch (e) { frame.src = src + '#' + h; }
    }
    poster && poster.addEventListener('click', load);
    pt.querySelectorAll('.pt-tabs button').forEach(function (b) {
      b.addEventListener('click', function () {
        pt.querySelectorAll('.pt-tabs button').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
        go(b.dataset.h);
      });
    });
    pt.querySelectorAll('.pt-dev button').forEach(function (b) {
      b.addEventListener('click', function () {
        pt.querySelectorAll('.pt-dev button').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
        w = +b.dataset.w; pt.classList.toggle('is-m', w < 600);
        setTimeout(fit, 0); setTimeout(fit, 500);
      });
    });
    window.addEventListener('resize', fit);
  });
})();

/* Closing mockup: tilt up on scroll, pins, pointer tilt */
(function () {
  var sec = document.querySelector('.ie-end'), el = document.querySelector('.ie-end-img');
  if (!el) return;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still) { el.style.setProperty('--p', 1); sec.classList.add('is-in'); return; }
  var ticking = false;
  function upd() {
    ticking = false;
    var r = el.getBoundingClientRect(), vh = window.innerHeight;
    var p = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.8)));
    el.style.setProperty('--p', p.toFixed(3));
    sec.classList.toggle('is-in', p > 0.92);
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
  window.addEventListener('resize', upd); upd();
  if (window.matchMedia('(hover: hover)').matches) {
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.setProperty('--ry', (x * 6).toFixed(2) + 'deg'); el.style.setProperty('--rx', (-y * 4).toFixed(2) + 'deg');
    });
    el.addEventListener('pointerleave', function () { el.style.setProperty('--ry', '0deg'); el.style.setProperty('--rx', '0deg'); });
  }
})();

/* Section 10: count-up numbers, scroll-driven flow line, cursor glow cards */
(function () {
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cnts = document.querySelectorAll('.pt-facts .cnt');
  if (cnts.length && 'IntersectionObserver' in window && !still) {
    cnts.forEach(function (c) { c.textContent = '0'; });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; io.unobserve(e.target);
        var el = e.target, n = +el.dataset.n, t0 = performance.now();
        (function step(t) { var k = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); })(t0);
      });
    }, { threshold: 0.6 });
    cnts.forEach(function (c) { io.observe(c); });
  }
  var flow = document.querySelector('.pt-flow');
  if (flow) {
    var lis = flow.querySelectorAll('li');
    var upd = function () {
      var r = flow.getBoundingClientRect(), vh = window.innerHeight;
      var f = still ? 1 : Math.max(0, Math.min(1, (vh * 0.9 - r.top) / (vh * 0.45)));
      flow.style.setProperty('--f', f.toFixed(3));
      lis.forEach(function (li, i) { li.classList.toggle('on', f >= i / lis.length + 0.01 || f === 1); });
    };
    window.addEventListener('scroll', function () { requestAnimationFrame(upd); }, { passive: true }); upd();
  }
  document.querySelectorAll('.pt-notes > div').forEach(function (c) {
    c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
  });
})();

/* Design system: copy colour, mirrored type samples, spacing picker; direction switcher */
(function () {
  document.querySelectorAll('.dz-c[data-hex]').forEach(function (b) {
    b.addEventListener('click', function () {
      var hex = b.dataset.hex, code = b.querySelector('code'), was = code.textContent;
      function done() { code.textContent = 'Copied'; b.classList.add('copied'); setTimeout(function () { code.textContent = was; b.classList.remove('copied'); }, 1100); }
      if (navigator.clipboard) navigator.clipboard.writeText(hex).then(done, done); else done();
    });
  });
  var tx = document.querySelectorAll('.dz-tx');
  tx.forEach(function (t) {
    t.addEventListener('input', function () { var v = t.textContent; tx.forEach(function (o) { if (o !== t) o.textContent = v; }); });
    t.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); t.blur(); } });
  });
  var demo = document.querySelector('.dz-demo');
  document.querySelectorAll('.dz-sp button').forEach(function (b, _, all) {
    b.addEventListener('click', function () {
      all.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      var v = +b.dataset.v, n = v / 4;
      demo.style.setProperty('--g', v);
      demo.querySelector('.dz-read').innerHTML = '<b>padding-' + n + '</b> = ' + n + ' × 4 = <b>' + v + 'px</b>';
    });
  });
  document.querySelectorAll('.dir-sw').forEach(function (sw) {
    var tabs = sw.querySelectorAll('.dir-tabs button'), imgs = sw.querySelectorAll('.dir-stage img'), caps = sw.querySelectorAll('figcaption p');
    sw.classList.add('is-1st');
    function show(i) {
      tabs.forEach(function (t, k) { t.setAttribute('aria-selected', k === i ? 'true' : 'false'); t.tabIndex = k === i ? 0 : -1; });
      imgs.forEach(function (m, k) { m.classList.toggle('on', k === i); });
      caps.forEach(function (c, k) { c.hidden = k !== i; });
      sw.classList.toggle('is-1st', i === 0);
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(i); });
      t.addEventListener('mouseenter', function () { if (window.matchMedia('(hover: hover)').matches) show(i); });
      t.addEventListener('keydown', function (e) {
        var d = (e.key === 'ArrowDown' || e.key === 'ArrowRight') ? 1 : (e.key === 'ArrowUp' || e.key === 'ArrowLeft') ? -1 : 0;
        if (d) { e.preventDefault(); var j = (i + d + tabs.length) % tabs.length; show(j); tabs[j].focus(); }
      });
    });
    imgs.forEach(function (m) { m.loading = 'eager'; });
  });
})();

/* Centralize: role switcher + step-through flows */
(function () {
  document.querySelectorAll('.rs').forEach(function (rs) {
    var tabs = rs.querySelectorAll('.rs-tabs button'), panels = rs.querySelectorAll('.rs-p');
    function flowOf(p) { return p.querySelector('.rs-flow:not([hidden])'); }
    function setStep(p, k) {
      var fl = flowOf(p), lis = fl.querySelectorAll('li');
      k = Math.max(0, Math.min(lis.length - 1, k)); p.dataset.k = k;
      lis.forEach(function (li, j) { li.classList.toggle('done', j <= k); li.classList.toggle('cur', j === k); });
      p.querySelector('.rs-prev').disabled = k === 0;
      var nx = p.querySelector('.rs-next'); nx.disabled = false;
      nx.textContent = k === lis.length - 1 ? 'Start again ↺' : 'Next step →';
    }
    panels.forEach(function (p) {
      p.querySelectorAll('.rs-flow').forEach(function (fl) {
        fl.querySelectorAll('li').forEach(function (li, j) { li.addEventListener('click', function () { setStep(p, j); }); });
      });
      p.querySelector('.rs-next').addEventListener('click', function () {
        var n = flowOf(p).querySelectorAll('li').length, k = +p.dataset.k;
        setStep(p, k >= n - 1 ? 0 : k + 1);
      });
      p.querySelector('.rs-prev').addEventListener('click', function () { setStep(p, +p.dataset.k - 1); });
      p.querySelectorAll('.rs-ft button').forEach(function (b) {
        b.addEventListener('click', function () {
          p.querySelectorAll('.rs-ft button').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
          p.querySelectorAll('.rs-flow').forEach(function (fl) { fl.hidden = fl.dataset.f !== b.dataset.f; });
          setStep(p, 0);
        });
      });
      setStep(p, 0);
    });
    function show(i) {
      tabs.forEach(function (t, k) { t.setAttribute('aria-selected', k === i ? 'true' : 'false'); t.tabIndex = k === i ? 0 : -1; });
      panels.forEach(function (p, k) { p.hidden = k !== i; });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(i); });
      t.addEventListener('keydown', function (e) {
        var d = (e.key === 'ArrowDown' || e.key === 'ArrowRight') ? 1 : (e.key === 'ArrowUp' || e.key === 'ArrowLeft') ? -1 : 0;
        if (d) { e.preventDefault(); var j = (i + d + tabs.length) % tabs.length; show(j); tabs[j].focus(); }
      });
    });
  });
})();

/* Centralize design system: status picker, ramp copy */
(function () {
  var card = document.querySelector('.cz-card');
  document.querySelectorAll('.cz-chip').forEach(function (c, _, all) {
    c.addEventListener('click', function () {
      all.forEach(function (o) { o.setAttribute('aria-pressed', o === c ? 'true' : 'false'); });
      card.style.setProperty('--bg', c.dataset.bg); card.style.setProperty('--fg2', c.dataset.fg); card.style.setProperty('--ln', c.dataset.line);
      card.querySelector('.cz-badge').textContent = c.dataset.t; card.querySelector('.cz-mean').textContent = c.dataset.m;
    });
  });
  document.querySelectorAll('.cz-sw').forEach(function (b) {
    b.addEventListener('click', function () {
      var code = b.querySelector('code'), hex = b.dataset.hex;
      function done() { code.textContent = 'Copied'; b.classList.add('copied'); setTimeout(function () { code.textContent = hex; b.classList.remove('copied'); }, 1000); }
      if (navigator.clipboard) navigator.clipboard.writeText(hex).then(done, done); else done();
    });
  });
  document.querySelectorAll('.cz-sar, .cz-mono').forEach(function (t) { t.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); t.blur(); } }); });
})();

/* Centralize: decision switcher */
(function () {
  document.querySelectorAll('.pf-sw').forEach(function (sw) {
    var tabs = sw.querySelectorAll('.pf-tabs button'), ps = sw.querySelectorAll('.pf-p'), cur = 0, n = ps.length;
    var cnt = sw.querySelector('.pf-count'), prev = sw.querySelector('.pf-prev'), next = sw.querySelector('.pf-next');
    function show(i, scroll) {
      cur = (i + n) % n;
      tabs.forEach(function (t, k) { t.setAttribute('aria-selected', k === cur ? 'true' : 'false'); t.tabIndex = k === cur ? 0 : -1; });
      ps.forEach(function (p, k) { p.hidden = k !== cur; });
      cnt.textContent = (cur + 1) + ' / ' + n; prev.disabled = cur === 0;
      next.textContent = cur === n - 1 ? 'Back to D1 ↺' : 'Next decision →';
      tabs[cur].scrollIntoView({ block: 'nearest', inline: 'nearest' });
      if (scroll) { var r = sw.getBoundingClientRect(); if (r.top < 0) window.scrollBy({ top: r.top - 90, behavior: 'smooth' }); }
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(i); });
      t.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { e.preventDefault(); show(cur + d); tabs[cur].focus(); }
      });
    });
    prev.addEventListener('click', function () { show(cur - 1, true); });
    next.addEventListener('click', function () { show(cur + 1, true); });
    show(0);
  });
})();

/* Centralize: find-the-broken-gates game */
(function () {
  var gw = document.querySelector('.gw'); if (!gw) return;
  var grid = gw.querySelector('.gw-grid'), cnt = gw.querySelector('.gw-cnt'), foundEl = gw.querySelector('.gw-found'), timeEl = gw.querySelector('.gw-time');
  var devices = ['Digital sign', 'Passport reader', 'Fingerprint', 'Printer', 'Door 1', 'Door 2'];
  var faults = {
    3: { dev: 2, t: 'Fault', c: '#FF4C51', cb: '#FFDBDC', cf: '#BF393D', msg: 'Fingerprint scanner not responding · 16:58' },
    8: { dev: 1, t: 'Fault', c: '#FF4C51', cb: '#FFDBDC', cf: '#BF393D', msg: 'Passport reader error · 16:41' },
    13: { dev: 5, t: 'Needs checking', c: '#DC6B2F', cb: '#F8E1D5', cf: '#A55023', msg: 'Door 2 held open · 16:37' },
    17: { dev: 3, t: 'Needs checking', c: '#DC6B2F', cb: '#F8E1D5', cf: '#A55023', msg: 'Printer paper low · 16:22' },
    22: { dev: 0, t: 'Fault', c: '#FF4C51', cb: '#FFDBDC', cf: '#BF393D', msg: 'Digital sign offline · 15:50' }
  };
  var N = 24, mode = 'before', found = {}, t0 = 0, timer = 0, results = {};
  function build() {
    grid.innerHTML = '';
    for (var i = 0; i < N; i++) {
      var f = faults[i], id = 'AAE' + String(i + 1).padStart(2, '0');
      var b = document.createElement('button'); b.type = 'button'; b.className = 'gw-g' + (f ? ' bad' : ''); b.dataset.i = i;
      if (f) { b.style.setProperty('--c', f.c); b.style.setProperty('--cb', f.cb); b.style.setProperty('--cf', f.cf); }
      var rows = devices.map(function (d, k) { var bad = f && f.dev === k; return '<li>' + d + '<i class="' + (bad ? '' : 'g') + '">' + (bad ? '✕' : '✓') + '</i></li>'; }).join('');
      b.innerHTML = '<h5>' + id + '<small>' + (i < 12 ? 'Zone 1' : 'Zone 2') + '</small></h5><ul>' + rows + '</ul><span class="gw-b">' + (f ? f.t : 'Ready') + '</span><span class="gw-iss">' + (f ? f.msg : '') + '</span>';
      b.setAttribute('aria-label', id + (f ? ', ' + f.t : ', Ready'));
      grid.appendChild(b);
    }
  }
  function fmt(ms) { return (ms / 1000).toFixed(1) + 's'; }
  function tick() { timeEl.textContent = fmt(performance.now() - t0); timer = requestAnimationFrame(tick); }
  function reset() {
    cancelAnimationFrame(timer); timer = 0; t0 = 0; found = {}; timeEl.textContent = '0.0s'; foundEl.textContent = '0 / 5 found';
    grid.querySelectorAll('.gw-g').forEach(function (g) { g.classList.remove('found'); });
  }
  grid.addEventListener('click', function (e) {
    var g = e.target.closest('.gw-g'); if (!g) return;
    if (!t0) { t0 = performance.now(); tick(); }
    var i = +g.dataset.i;
    if (faults[i]) {
      if (found[i]) return; found[i] = 1; g.classList.add('found');
      var n = Object.keys(found).length; foundEl.textContent = n + ' / 5 found';
      if (n === 5) {
        cancelAnimationFrame(timer); var ms = performance.now() - t0; timeEl.textContent = fmt(ms);
        results[mode] = ms; var el = gw.querySelector('[data-r="' + mode + '"]'); el.textContent = fmt(ms);
        if (results.before && results.after) {
          var w = results.after < results.before ? 'after' : 'before';
          gw.querySelectorAll('.gw-res b').forEach(function (x) { x.classList.toggle('win', x.dataset.r === w); });
        }
      }
    } else { g.classList.remove('miss'); void g.offsetWidth; g.classList.add('miss'); }
  });
  cnt.innerHTML = '<button type="button" data-f="all" aria-pressed="true">All<b>24</b></button><button type="button" data-f="ok" aria-pressed="false">Normal<b>19</b></button><button type="button" class="abn" data-f="abn" aria-pressed="false">Abnormal<b>5</b></button>';
  cnt.querySelectorAll('button').forEach(function (b) {
    b.addEventListener('click', function () {
      cnt.querySelectorAll('button').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      gw.dataset.filter = b.dataset.f;
    });
  });
  gw.querySelectorAll('.gw-seg button').forEach(function (b) {
    b.addEventListener('click', function () {
      gw.querySelectorAll('.gw-seg button').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      mode = b.dataset.m; gw.dataset.mode = mode; cnt.hidden = mode !== 'after'; gw.dataset.filter = 'all';
      cnt.querySelectorAll('button').forEach(function (o) { o.setAttribute('aria-pressed', o.dataset.f === 'all' ? 'true' : 'false'); });
      reset();
    });
  });
  gw.querySelector('.gw-reset').addEventListener('click', reset);
  build();
})();

/* Centralize · expert review explorer */
(function () {
  var root = document.querySelector('.er'), R = window.CZ_REVIEW;
  if (!root || !R) return;
  var map = root.querySelector('.er-map'), pl = root.querySelector('.er-pl'), key = root.querySelector('.er-key');
  var tabs = root.querySelector('.er-tabs'), list = root.querySelector('.er-list'), more = root.querySelector('.er-more');
  var titleEl = root.querySelector('.er-title'), crumb = root.querySelector('.er-crumb'), clear = root.querySelector('.er-clear');
  var st = { mode: 'b', mod: 1, scr: 0, h: null, pat: null, all: false };
  var esc = function (t) { return String(t).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); };
  var rows = [];
  R.M.forEach(function (m, mi) { m.s.forEach(function (s, si) { s.f.forEach(function (f) { rows.push({ mi: mi, si: si, t: f[0], h: f[1], f: f[2], x: f[3], p: f[4] || '' }); }); }); });
  key.innerHTML = R.H.map(function (h, i) { return '<li><b>H' + (i + 1) + '</b>' + esc(h) + '</li>'; }).join('');
  /* patterns */
  var pc = {}; rows.forEach(function (r) { if (r.p) pc[r.p] = (pc[r.p] || 0) + 1; });
  var pk = Object.keys(R.P).sort(function (a, b) { return (pc[b] || 0) - (pc[a] || 0); }).slice(0, 5);
  var pmax = Math.max.apply(null, pk.map(function (k) { return pc[k] || 0; }));
  pl.innerHTML = pk.map(function (k) { return '<button type="button" class="er-p' + (k === 'ro' ? ' kp' : '') + '" data-p="' + k + '" aria-pressed="false"><span>' + esc(R.P[k]) + '</span><b>' + (pc[k] || 0) + '</b><i style="--w:' + Math.round((pc[k] || 0) / pmax * 100) + '%"></i></button>'; }).join('');
  function count(mi, h) { var n = 0; rows.forEach(function (r) { if (r.mi === mi && r.t === st.mode && (h == null || r.h === h)) n++; }); return n; }
  function drawMap() {
    var max = 1, i, h, html = '<span></span>';
    for (i = 0; i < R.M.length; i++) for (h = 1; h <= 10; h++) max = Math.max(max, count(i, h));
    for (h = 1; h <= 10; h++) html += '<button type="button" class="h' + (st.h === h && st.mod == null ? ' on' : '') + '" data-h="' + h + '" title="' + esc(R.H[h - 1]) + '">H' + h + '</button>';
    html += '<span class="t">Σ</span>';
    R.M.forEach(function (m, mi) {
      var dim = st.pat && !rows.some(function (r) { return r.mi === mi && r.p === st.pat; });
      html += '<button type="button" class="rn' + (st.mod === mi && !st.pat ? ' on' : '') + (dim ? ' dim' : '') + '" data-m="' + mi + '">' + esc(m.m) + '</button>';
      for (h = 1; h <= 10; h++) {
        var n = count(mi, h), on = st.mod === mi && st.h === h, hi = (st.h === h && st.mod == null) || (st.pat && rows.some(function (r) { return r.mi === mi && r.h === h && r.p === st.pat; }));
        html += n ? '<button type="button" class="c' + (on ? ' on' : '') + (hi ? ' hi' : '') + (dim ? ' dim' : '') + '" data-m="' + mi + '" data-h="' + h + '" style="--v:' + (0.16 + 0.84 * Math.sqrt(n / max)).toFixed(2) + '" aria-label="' + esc(m.m) + ', H' + h + ': ' + n + '">' + n + '</button>' : '<span class="c z"></span>';
      }
      html += '<span class="t">' + count(mi, null) + '</span>';
    });
    map.innerHTML = html;
  }
  function fRow(r, label) {
    var m = R.M[r.mi];
    return '<div class="er-f ' + r.t + '"><div class="tg"><b>' + (r.t === 'b' ? 'Broken' : 'Met') + '</b><br>H' + r.h + ' · ' + esc(R.H[r.h - 1]) + '</div><div>' + (label ? '<span class="sc">' + esc(m.m + ' · ' + m.s[r.si].n) + '</span>' : '') + esc(r.f) + '</div><div class="fx">' + esc(r.x) + '</div></div>';
  }
  function drawDet() {
    var sel, label = true, t, c;
    tabs.innerHTML = ''; tabs.hidden = true;
    if (st.pat) {
      sel = rows.filter(function (r) { return r.p === st.pat; });
      var scr = {}; sel.forEach(function (r) { scr[r.mi + '.' + r.si] = 1; });
      t = R.P[st.pat]; c = 'Pattern · ' + sel.length + ' findings on ' + Object.keys(scr).length + ' screens';
    } else if (st.mod != null && st.h == null) {
      var m = R.M[st.mod];
      t = m.m; c = 'Module · ' + m.s.length + (m.s.length > 1 ? ' screens' : ' screen') + ' · ' + count(st.mod, null) + (st.mode === 'b' ? ' broken' : ' met');
      if (m.s.length > 1) {
        tabs.hidden = false;
        tabs.innerHTML = m.s.map(function (s, si) { return '<button type="button" role="tab" data-s="' + si + '" aria-selected="' + (si === st.scr) + '">' + esc(s.n) + '<span>' + s.f.length + '</span></button>'; }).join('');
      }
      sel = rows.filter(function (r) { return r.mi === st.mod && r.si === st.scr; }); label = false;
    } else if (st.mod != null) {
      t = R.M[st.mod].m + ' · H' + st.h; c = R.H[st.h - 1];
      sel = rows.filter(function (r) { return r.mi === st.mod && r.h === st.h; }).sort(function (a, b) { return (a.t === st.mode ? 0 : 1) - (b.t === st.mode ? 0 : 1); });
    } else {
      t = 'H' + st.h + ' · ' + R.H[st.h - 1];
      sel = rows.filter(function (r) { return r.h === st.h && r.t === st.mode; });
      c = 'Heuristic · ' + sel.length + (st.mode === 'b' ? ' times broken' : ' times met') + ' across modules';
    }
    titleEl.textContent = t; crumb.textContent = c;
    clear.hidden = !(st.pat || st.h != null);
    var cap = 8, show = st.all ? sel : sel.slice(0, cap);
    list.innerHTML = show.map(function (r) { return fRow(r, label); }).join('');
    more.hidden = sel.length <= cap || st.all;
    more.textContent = 'Show all ' + sel.length + ' findings';
  }
  function draw() {
    root.dataset.mode = st.mode;
    root.querySelectorAll('.er-seg button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.mode === st.mode); });
    pl.querySelectorAll('.er-p').forEach(function (b) { var on = b.dataset.p === st.pat; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    drawMap(); if (list) drawDet();
  }
  root.querySelector('.er-seg').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; st.mode = b.dataset.mode; st.all = false; draw(); });
  map.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    st.pat = null; st.all = false;
    if (b.classList.contains('rn')) { st.mod = +b.dataset.m; st.h = null; st.scr = 0; }
    else if (b.classList.contains('c')) { st.mod = +b.dataset.m; st.h = +b.dataset.h; }
    else if (b.classList.contains('h')) { st.mod = null; st.h = +b.dataset.h; }
    draw();
  });
  pl.addEventListener('click', function (e) { var b = e.target.closest('.er-p'); if (!b) return; st.all = false; if (st.pat === b.dataset.p) { st.pat = null; if (st.mod == null && st.h == null) st.mod = 1; } else { st.pat = b.dataset.p; } draw(); });
  if (list) tabs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; st.scr = +b.dataset.s; st.all = false; draw(); });
  if (clear) clear.addEventListener('click', function () { st.pat = null; st.h = null; if (st.mod == null) st.mod = 1; st.scr = 0; st.all = false; draw(); });
  if (more) more.addEventListener('click', function () { st.all = true; drawDet(); });
  draw();
})();

/* Centralize · 02 root problems */
(function () {
  var rp = document.querySelector('.rp'); if (!rp) return;
  var tabs = rp.querySelectorAll('.rp-tabs button'), ps = rp.querySelectorAll('.rp-p');
  function count(p) {
    p.querySelectorAll('.cnt').forEach(function (c) {
      var n = +c.dataset.n, t0 = null;
      function f(t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / 700); c.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); }
      requestAnimationFrame(f);
    });
  }
  function show(i) {
    tabs.forEach(function (t, j) { t.setAttribute('aria-selected', j === i); });
    ps.forEach(function (p, j) { p.hidden = j !== i; });
    count(ps[i]);
  }
  tabs.forEach(function (t, i) { t.addEventListener('click', function () { show(i); }); });
  rp.querySelector('.rp-tabs').addEventListener('keydown', function (e) {
    var i = [].indexOf.call(tabs, document.activeElement); if (i < 0) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); i = (i + 1) % tabs.length; tabs[i].focus(); show(i); }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); i = (i + tabs.length - 1) % tabs.length; tabs[i].focus(); show(i); }
  });
})();

/* Centralize · 03 roles on one line */
(function () {
  var ro = document.querySelector('.ro'); if (!ro) return;
  var R = [
    { x: 14, goal: 'See every airport. Pass problems on fast.', do: 'Read-only views, alerts and hand-off. No gate controls.',
      st: ['See one dashboard across all airports, to know the state of the whole system.', 'Receive national alerts, to respond to major incidents straight away.', 'Search a person across airports, to check a traveller’s history.'],
      f: [{ n: '', s: ['Log in', 'All airports overview', 'National alerts', 'Cross-airport search'], e: [['', 'Executive summary']] }] },
    { x: 50, goal: 'Open the incident, act, confirm.', do: 'Controls sit next to the state they change. Risky actions ask for a reason and are logged.',
      st: ['Pick a gate with an incident, to see what happened and deal with it.', 'See the passenger’s passport and biometric results, to decide whether to allow or refuse.', 'Review past logs, to check the team’s decisions (unit heads).'],
      f: [{ n: 'Operation staff', s: ['Log in, pick site', 'Gate status for my side', 'Open the gate with an incident', 'Passport and biometrics'], e: [['ok', 'Pass: open the door'], ['bad', 'Fail: close, log incident']] }] },
    { x: 86, goal: 'Keep visa and behaviour rules current.', do: 'One master-data template with validation, duplicate-code errors and a guard on deleting data in use.',
      st: ['Set visa rules per country, for arrivals.', 'Set behaviour rules (visa run, in-out, overstay) per country.', 'Log every change with a version.'],
      f: [{ n: '', s: ['Log in', 'Nationality list', 'Visa rules per country', 'Behaviour rules'], e: [['ok', 'Save with a version']] }] }
  ];
  var tabs = ro.querySelectorAll('.ro-roles button'), card = ro.querySelector('.ro-card'), line = ro.querySelector('.ro-line');
  var goal = ro.querySelector('.ro-goal'), fl = ro.querySelector('.ro-flow'), ft = ro.querySelector('.ro-ft'), play = ro.querySelector('.ro-play');
  var cur = 0, fi = 0, step = -1, timer = null, tour = true, tourT = 0;
  var esc = function (t) { return String(t).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); };
  function setStep(k) {
    step = k;
    fl.querySelectorAll('li').forEach(function (li, j) { li.classList.toggle('done', j <= k); li.classList.toggle('cur', j === k); });
  }
  function drawFlow() {
    var f = R[cur].f[fi];
    fl.innerHTML = f.s.map(function (x, j) { return '<li><span>' + (j + 1) + '</span><p>' + esc(x) + '</p></li>'; }).join('') +
      '<li><span>' + (f.s.length + 1) + '</span><div class="ro-end-s">' + f.e.map(function (e) { return '<em class="' + e[0] + '">' + esc(e[1]) + '</em>'; }).join('') + '</div></li>';
    fl.querySelectorAll('li').forEach(function (li, j) { li.addEventListener('click', function () { stop(); setStep(j); }); });
    setStep(-1);
  }
  function stop() { clearInterval(timer); timer = null; play.textContent = '▶ Play the flow'; }
  function run() {
    stop(); setStep(-1); var n = fl.querySelectorAll('li').length, k = -1;
    play.textContent = '■ Stop';
    timer = setInterval(function () { k++; setStep(k); if (k >= n - 1) { stop(); if (tour) tourT = setTimeout(function () { if (tour) show((cur + 1) % R.length); }, 1600); } }, 650);
  }
  play.addEventListener('click', function () { timer ? stop() : run(); });
  function show(i, auto) {
    cur = i; fi = 0; stop();
    tabs.forEach(function (t, j) { t.setAttribute('aria-selected', j === i); });
    line.style.setProperty('--x', R[i].x + '%');
    goal.textContent = R[i].goal;
    ft.innerHTML = R[i].f.length > 1 ? R[i].f.map(function (f, j) { return '<button type="button" data-f="' + j + '" aria-pressed="' + (j === 0) + '">' + esc(f.n) + '</button>'; }).join('') : '';
    card.classList.remove('sw'); void card.offsetWidth; card.classList.add('sw');
    drawFlow();
    if (auto !== false) run();
  }
  ft.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; fi = +b.dataset.f; ft.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); drawFlow(); run(); });
  tabs.forEach(function (t, i) { t.addEventListener('click', function () { tour = false; clearTimeout(tourT); show(i); }); });
  show(0, false);
  if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { run(); io.disconnect(); } }, { threshold: .5 }); io.observe(card); }
  var pax = ro.querySelector('.ro-pax'); if (!pax) return;
  var pl = pax.querySelectorAll('.ro-pax-f li'), pt = null;
  pax.querySelector('.ro-pax-b').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var r = b.dataset.r, k = -1, failAt = 3;
    clearInterval(pt); pax.removeAttribute('data-r'); pl.forEach(function (li) { li.classList.remove('on', 'x'); });
    pt = setInterval(function () {
      k++;
      if (k < 4) { pl[k].classList.add(r === 'bad' && k === failAt - 1 ? 'x' : 'on'); if (r === 'bad' && k === failAt - 1) { pl[4].classList.add('x'); pax.setAttribute('data-r', r); clearInterval(pt); } }
      else { pl[4].classList.add('on'); pax.setAttribute('data-r', r); clearInterval(pt); }
    }, 420);
  });
})();

/* Centralize · 04 sitemap before / after */
(function () {
  var sm = document.querySelector('.sm'); if (!sm || !sm.querySelector('.sm-seg')) return;
  var os = sm.querySelectorAll('.sm-o'), ls = sm.querySelectorAll('.sm-ol'), lab = sm.querySelector('.sm-st');
  sm.querySelector('.sm-seg').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; sm.dataset.v = b.dataset.v;
    sm.querySelectorAll('.sm-seg button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
  });
  function pick(i) {
    os.forEach(function (o, j) { o.classList.toggle('on', j === i); });
    ls.forEach(function (l, j) { l.hidden = j !== i; });
    lab.textContent = os[i].querySelector('.sm-on').textContent + ' · ' + os[i].querySelector('b').textContent + ' pages';
  }
  os.forEach(function (o, i) { o.addEventListener('click', function () { pick(i); }); });
  pick(1);
  if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { sm.classList.add('in'); io.disconnect(); } }, { threshold: .3 }); io.observe(sm); } else sm.classList.add('in');
})();

/* Centralize · 05 decision cards */
(function () {
  var cs = document.querySelectorAll('.dc'); if (!cs.length) return;
  cs.forEach(function (c) {
    function tog() { c.classList.toggle('open'); }
    c.addEventListener('click', function (e) { if (e.target.closest('.dc-go')) return; tog(); });
    c.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target === c) { e.preventDefault(); tog(); } });
  });
  document.querySelectorAll('.dc-go').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = document.querySelector('.pf-tabs button[data-i="' + b.dataset.i + '"]'); if (t) t.click();
      var a = document.getElementById('proof'); if (a) a.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();

/* Centralize · 07 guarded action + table states */
(function () {
  var cg = document.querySelector('.cg');
  if (cg) {
    var dlg = cg.querySelector('.cg-dlg'), ta = cg.querySelector('textarea'), ok = cg.querySelector('.cg-ok'), gate = cg.querySelector('.cg-gate'), log = cg.querySelector('.cg-log'), door = 'Entry';
    cg.querySelector('.cg-open').addEventListener('click', function () { dlg.hidden = false; ta.focus(); });
    cg.querySelector('.cg-cancel').addEventListener('click', function () { dlg.hidden = true; });
    cg.querySelector('.cg-door').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; door = b.dataset.d; cg.querySelectorAll('.cg-door button').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); });
    ta.addEventListener('input', function () { ok.disabled = ta.value.trim().length < 5; });
    ok.addEventListener('click', function () {
      var d = new Date(), t = [d.getHours(), d.getMinutes(), d.getSeconds()].map(function (n) { return ('0' + n).slice(-2); }).join(':');
      var row = document.createElement('div'); row.innerHTML = '<b>' + t + '</b> · AAE08 · ' + door + ' door opened · “' + ta.value.trim().replace(/[<>&]/g, '') + '”';
      log.prepend(row); while (log.children.length > 3) log.lastChild.remove();
      dlg.hidden = true; ta.value = ''; ok.disabled = true;
      gate.classList.add('ok'); gate.querySelector('.cg-st').textContent = 'เปิดแล้ว · Opened';
      setTimeout(function () { gate.classList.remove('ok'); gate.querySelector('.cg-st').textContent = 'ไม่ผ่าน · Fault'; }, 2600);
    });
  }
  var ts = document.querySelector('.ts');
  if (ts) ts.querySelector('.ts-seg').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; ts.querySelector('.ts-t').dataset.s = b.dataset.s;
    ts.querySelectorAll('.ts-seg button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
  });
})();

/* Centralize · 08 goals */
(function () {
  var g = document.querySelector('.gls'); if (!g) return;
  g.querySelector('.gl-seg').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; g.dataset.v = b.dataset.v;
    g.querySelectorAll('.gl-seg button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
  });
})();

/* IEAT hero: hexagon grid from the IEAT logo, lit by the cursor and by estate "lights" */
(function () {
  var cv = document.querySelector('.hx-bg:not(.gt-bg)');
  if (!cv) return;
  var hero = cv.parentElement, wrap = hero.querySelector('.wrap');
  var ctx = cv.getContext('2d');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W, H, dpr, R, cells = [], mx = -9999, my = -9999, raf = 0, vis = true;
  var COLS = [[155, 107, 255], [0, 150, 94], [220, 107, 47]];
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = wrap.offsetTop + wrap.offsetHeight + 24;
    cv.style.height = H + 'px'; cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    R = W < 700 ? 22 : 34;
    var w = Math.sqrt(3) * R, h = 1.5 * R; cells = [];
    for (var r = -1; r * h < H + R; r++) for (var c = -1; c * w < W + w; c++) {
      cells.push({ x: c * w + (r & 1 ? w / 2 : 0), y: r * h, g: 0, t: Math.random() * 1e4, k: Math.random() < .5 ? 0 : (Math.random() < .5 ? 1 : 2) });
    }
  }
  function hex(x, y, r) {
    ctx.beginPath();
    for (var i = 0; i < 6; i++) { var a = Math.PI / 180 * (60 * i - 30); ctx[i ? 'lineTo' : 'moveTo'](x + r * Math.cos(a), y + r * Math.sin(a)); }
    ctx.closePath();
  }
  function draw(now) {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < cells.length; i++) {
      var c = cells[i];
      var fade = Math.min(1, Math.max(0, (c.x / W - .25) / .55)) * Math.min(1, (H - c.y) / (H * .35) + .2);
      if (fade <= 0) continue;
      var d = Math.hypot(c.x - mx, c.y - my), near = Math.max(0, 1 - d / (R * 5));
      var pulse = reduce ? 0 : Math.max(0, Math.sin((now + c.t) / 2600)) ** 24;
      c.g += (Math.max(near, pulse * .8) - c.g) * .12;
      hex(c.x, c.y, R - 2);
      var col = COLS[near > pulse ? 0 : c.k];
      if (c.g > .02) { ctx.fillStyle = 'rgba(' + col + ',' + (c.g * .28 * fade) + ')'; ctx.fill(); }
      ctx.strokeStyle = 'rgba(' + (c.g > .05 ? col : [255, 255, 255]) + ',' + ((.06 + c.g * .5) * fade) + ')';
      ctx.lineWidth = 1; ctx.stroke();
    }
    if (!reduce && vis) raf = requestAnimationFrame(draw);
  }
  hero.addEventListener('pointermove', function (e) { var b = cv.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; });
  hero.addEventListener('pointerleave', function () { mx = my = -9999; });
  new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis && !reduce) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); } }).observe(cv);
  window.addEventListener('resize', function () { size(); if (reduce) draw(0); });
  size(); draw(0);
})();

/* Centralize hero: a control-room wall of gates, a scan beam and a few alerts */
(function () {
  var cv = document.querySelector('.gt-bg');
  if (!cv) return;
  var hero = cv.parentElement, wrap = hero.querySelector('.wrap');
  var ctx = cv.getContext('2d');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W, H, dpr, S, cells = [], mx = -9999, my = -9999, raf = 0, vis = true;
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = wrap.offsetTop + wrap.offsetHeight + 24;
    cv.style.height = H + 'px'; cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    S = W < 700 ? 22 : 30; cells = [];
    for (var y = 6; y < H; y += S) for (var x = 6; x < W; x += S) {
      var r = Math.random();
      cells.push({ x: x, y: y, g: 0, s: r < .012 ? 2 : (r < .03 ? 1 : 0), t: Math.random() * 6283 });
    }
  }
  function rr(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  var COL = [[46, 145, 255], [245, 166, 35], [255, 77, 79]];
  function draw(now) {
    ctx.clearRect(0, 0, W, H);
    var beam = reduce ? -1 : ((now / 5200) % 1.3) * W;
    for (var i = 0; i < cells.length; i++) {
      var c = cells[i];
      var fade = Math.min(1, Math.max(0, (c.x / W - (W < 700 ? .4 : .3)) / .45)) * Math.min(1, (H - c.y) / (H * .3) + .2);
      if (fade <= 0) continue;
      var d = Math.hypot(c.x - mx, c.y - my), near = Math.max(0, 1 - d / (S * 5));
      var b = beam < 0 ? 0 : Math.max(0, 1 - Math.abs(c.x - beam) / (S * 2.5));
      c.g += (Math.max(near, b * .7) - c.g) * .15;
      var w = S - 8;
      rr(c.x, c.y, w, w, 4);
      if (c.s) {
        var p = reduce ? .6 : .45 + .55 * Math.abs(Math.sin(now / (c.s === 2 ? 520 : 900) + c.t));
        ctx.fillStyle = 'rgba(' + COL[c.s] + ',' + (p * .32 * fade) + ')'; ctx.fill();
        ctx.strokeStyle = 'rgba(' + COL[c.s] + ',' + (p * .6 * fade) + ')';
      } else {
        if (c.g > .02) { ctx.fillStyle = 'rgba(' + COL[0] + ',' + (c.g * .3 * fade) + ')'; ctx.fill(); }
        ctx.strokeStyle = 'rgba(' + (c.g > .05 ? COL[0] : [180, 200, 230]) + ',' + ((.07 + c.g * .5) * fade) + ')';
      }
      ctx.lineWidth = 1; ctx.stroke();
    }
    if (beam >= 0 && beam < W) {
      var gr = ctx.createLinearGradient(beam - 80, 0, beam + 2, 0);
      gr.addColorStop(0, 'rgba(46,145,255,0)'); gr.addColorStop(1, 'rgba(46,145,255,' + (.16 * Math.min(1, Math.max(0, (beam / W - .22) / .5))) + ')');
      ctx.fillStyle = gr; ctx.fillRect(beam - 80, 0, 82, H);
    }
    if (!reduce && vis) raf = requestAnimationFrame(draw);
  }
  hero.addEventListener('pointermove', function (e) { var b = cv.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; });
  hero.addEventListener('pointerleave', function () { mx = my = -9999; });
  new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis && !reduce) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); } }).observe(cv);
  window.addEventListener('resize', function () { size(); if (reduce) draw(0); });
  size(); draw(0);
})();

/* 01 review explorer: pins on old screens, linked to findings */
(function () {
  var rv = document.querySelector('.rv');
  if (!rv) return;
  var tabs = rv.querySelectorAll('.rv-tabs button'), shots = rv.querySelectorAll('.rv-shot'), items = rv.querySelectorAll('.rv-f'), pins = rv.querySelectorAll('.rv-pin');
  function screen(k) {
    tabs.forEach(function (t) { t.setAttribute('aria-pressed', t.dataset.s === k); });
    shots.forEach(function (s) { s.hidden = s.dataset.s !== k; });
    items.forEach(function (i) { i.classList.toggle('dim', i.dataset.s !== k); });
  }
  function pick(n) {
    var it = rv.querySelector('.rv-f[data-n="' + n + '"]');
    screen(it.dataset.s);
    items.forEach(function (i) { i.classList.toggle('on', i === it); });
    pins.forEach(function (p) { p.classList.toggle('on', p.dataset.n === String(n)); });
  }
  tabs.forEach(function (t) { t.addEventListener('click', function () { var f = rv.querySelector('.rv-f[data-s="' + t.dataset.s + '"]'); pick(f.dataset.n); }); });
  pins.forEach(function (p) { p.addEventListener('click', function () { pick(p.dataset.n); }); });
  items.forEach(function (i) {
    i.addEventListener('click', function () { pick(i.dataset.n); });
    i.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(i.dataset.n); } });
  });
  pick(1);
})();

/* 02 flip cards: tap to flip, and a slow auto tour while in view */
(function () {
  var g = document.querySelector('.rq-g');
  if (!g) return;
  var cards = [].slice.call(g.querySelectorAll('.rq')), i = -1, t = 0, stopped = false;
  function step() { if (i >= 0) cards[i].classList.remove('on'); i = (i + 1) % cards.length; cards[i].classList.add('on'); }
  function stop() { stopped = true; clearInterval(t); cards.forEach(function (c) { c.classList.remove('on'); }); }
  cards.forEach(function (c) {
    c.addEventListener('click', function () { if (!stopped) stop(); c.classList.toggle('on'); });
    c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.click(); } });
  });
  g.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && !stopped) stop(); });
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  new IntersectionObserver(function (es) {
    if (stopped) return;
    clearInterval(t);
    if (es[0].isIntersecting) { step(); t = setInterval(step, 2200); }
  }, { threshold: .4 }).observe(g);
})();

/* 03 roles: light the three flows when they scroll into view */
(function () {
  var r = document.querySelector('.rxs'); if (!r) return;
  if (!('IntersectionObserver' in window)) { r.classList.add('go'); return; }
  var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { r.classList.add('go'); io.disconnect(); } }, { threshold: .35 });
  io.observe(r);
})();

/* 05 decisions: tap toggles before on touch */
(function () {
  document.querySelectorAll('.dd').forEach(function (c) {
    c.addEventListener('click', function () { c.classList.toggle('b'); });
    c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.classList.toggle('b'); } });
  });
})();

/* Centralize finale: split mockups reveal + pointer parallax */
(function () {
  var s = document.querySelector('.fin-s'); if (!s) return;
  if (!('IntersectionObserver' in window)) { s.classList.add('in'); }
  else { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { s.classList.add('in'); io.disconnect(); } }, { threshold: .25 }); io.observe(s); }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  s.querySelectorAll('.fin-p').forEach(function (p) {
    p.addEventListener('pointermove', function (e) {
      var r = p.getBoundingClientRect();
      p.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3));
      p.style.setProperty('--my', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3));
    });
    p.addEventListener('pointerleave', function () { p.style.setProperty('--mx', 0); p.style.setProperty('--my', 0); });
  });
})();

/* Vibirs hero: waveform ribbons that shift colour with the mood and swell near the cursor */
(function () {
  var cv = document.querySelector('.vbw-bg'); if (!cv) return;
  var hero = cv.parentElement, ctx = cv.getContext('2d');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W, H, dpr, mx = -1, my = -1, amp = 0, raf = 0, vis = true;
  // moods: calm, happy, energetic, sad
  var MOODS = [[[107,155,224],[94,214,201]], [[255,196,87],[255,138,101]], [[255,92,160],[176,108,255]], [[120,110,255],[107,155,224]]];
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = Math.min(hero.offsetHeight, Math.max(560, window.innerHeight));
    cv.style.height = H + 'px'; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function mix(a, b, t) { return [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * t); }); }
  function draw(now) {
    var t = now / 1000;
    ctx.clearRect(0, 0, W, H);
    var ph = (t / 7) % MOODS.length, m0 = MOODS[Math.floor(ph)], m1 = MOODS[(Math.floor(ph) + 1) % MOODS.length];
    var k = ph % 1; k = k < .7 ? 0 : (k - .7) / .3; k = k * k * (3 - 2 * k);
    var cA = mix(m0[0], m1[0], k), cB = mix(m0[1], m1[1], k);
    var target = mx < 0 ? 0 : 1; amp += (target - amp) * .05;
    var mob = W < 700, cy = mob ? 96 : Math.min(250, H * .3), N = mob ? 5 : 7, step = mob ? 6 : 5, x0 = mob ? .35 : .5;
    ctx.globalCompositeOperation = 'lighter';
    for (var n = 0; n < N; n++) {
      var f = n / (N - 1), col = mix(cA, cB, f);
      var A = (mob ? 22 : 56) * (0.45 + 0.55 * Math.sin(f * Math.PI));
      ctx.beginPath();
      for (var x = 0; x <= W; x += step) {
        var u = x / W;
        var env = Math.pow(Math.sin(Math.min(1, Math.max(0, (u - x0) / (1 - x0))) * Math.PI), 1.4);
        var near = mx < 0 ? 0 : Math.exp(-Math.pow((x - mx) / 180, 2)) * amp;
        var y = cy + (n - (N - 1) / 2) * 7
          + Math.sin(u * 9 + t * 1.3 + n * .55) * A * env * (1 + near * .9)
          + Math.sin(u * 23 - t * 2.1 + n) * A * .25 * env
          + Math.sin(u * 47 + t * 4 + n * 2) * near * env * 12;
        x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      var al = 0.16 + 0.22 * Math.sin(f * Math.PI), gr = ctx.createLinearGradient(W * (x0 - .12), 0, W * (x0 + .12), 0); gr.addColorStop(0, 'rgba(' + col + ',0)'); gr.addColorStop(1, 'rgba(' + col + ',' + al + ')'); ctx.strokeStyle = gr;
      ctx.lineWidth = n === Math.floor(N / 2) ? 2 : 1.2;
      ctx.shadowColor = 'rgba(' + col + ',.8)'; ctx.shadowBlur = 12;
      ctx.stroke();
    }
    // equaliser dots along the base line
    ctx.shadowBlur = 0;
    var bars = mob ? 28 : 56, bw = W / bars;
    for (var i = 0; i < bars; i++) {
      var bx = i * bw + bw / 2, u2 = bx / W;
      var e2 = Math.max(0, Math.sin(Math.min(1, Math.max(0, (u2 - x0) / (1 - x0))) * Math.PI));
      var nr = mx < 0 ? 0 : Math.exp(-Math.pow((bx - mx) / 140, 2)) * amp;
      if (e2 <= 0) continue; var hgt = (3 + (Math.sin(t * 3 + i * .9) * .5 + .5) * 12 * e2) * (1 + nr * 1.6);
      var c2 = mix(cA, cB, u2);
      ctx.fillStyle = 'rgba(' + c2 + ',' + (0.10 + 0.25 * e2 + nr * .3) + ')';
      ctx.fillRect(bx - 1.5, cy + (mob ? 46 : 96) - hgt, 3, hgt);
    }
    ctx.globalCompositeOperation = 'source-over';
    if (!reduce && vis) raf = requestAnimationFrame(draw);
  }
  size(); window.addEventListener('resize', function () { size(); if (reduce) draw(0); });
  hero.addEventListener('pointermove', function (e) { var r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
  hero.addEventListener('pointerleave', function () { mx = -1; });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; cancelAnimationFrame(raf); if (vis && !reduce) raf = requestAnimationFrame(draw); }).observe(hero);
  draw(0);
})();

/* Project hero backgrounds: one canvas, four project-specific effects */
(function () {
  var cv = document.querySelector('.fx-bg'); if (!cv) return;
  var fx = cv.dataset.fx, hero = cv.parentElement, ctx = cv.getContext('2d');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var acc = getComputedStyle(document.body).getPropertyValue('--accent').trim() || '#888';
  var A = (function (h) { h = h.replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); var n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; })(acc);
  var W, H, dpr, mx = -1e4, my = -1e4, raf = 0, vis = true, items = [], mob, x0, last = 0;
  function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }
  function side(x) { return Math.max(0, Math.min(1, (x / W - x0) / .22)); }
  function near(x, y, r) { var d = Math.hypot(x - mx, y - my); return d > r ? 0 : 1 - d / r; }
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2); mob = window.innerWidth < 700; x0 = mob ? .25 : .42;
    W = hero.clientWidth; H = Math.min(hero.offsetHeight, Math.max(560, window.innerHeight));
    cv.style.height = H + 'px'; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    items = []; var S, x, y;
    if (fx === 'scan') { S = mob ? 22 : 26; for (y = 10; y < H; y += S) for (x = 10; x < W; x += S) items.push({ x: x, y: y, f: Math.random() < .035, t: -1e9 }); }
    if (fx === 'tasks') { S = mob ? 30 : 40; for (y = 14; y < H; y += S) for (x = 12; x < W; x += S) items.push({ x: x, y: y, d: Math.random() < .08 ? 1 : 0, p: Math.random() < .12 ? 1 : 0, t: Math.random() * 9000 }); }
    if (fx === 'net') { var n = mob ? 34 : 70; for (var i = 0; i < n; i++) items.push({ x: W * (x0 + Math.random() * (1 - x0 + .05)), y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, r: Math.random() < .12 ? 3.2 : 1.8 }); }
    if (fx === 'ripple') { S = mob ? 20 : 24; for (y = 10; y < H; y += S) for (x = 10; x < W; x += S) items.push({ x: x, y: y }); }
  }
  var waves = [];
  function draw(now) {
    ctx.clearRect(0, 0, W, H);
    var i, c, s, k;
    if (fx === 'scan') {
      // AI auditor: a scan line sweeps the layout, flagged cells light up and keep a marker
      var sx = W * x0 + ((now / 4200) % 1.15) * W * (1 - x0 + .1);
      for (i = 0; i < items.length; i++) {
        c = items[i]; s = side(c.x); if (!s) continue;
        var hit = Math.abs(c.x - sx) < 14; if (hit && c.f) c.t = now;
        var age = (now - c.t) / 2600, ln = near(c.x, c.y, 160);
        if (c.f && age < 1) {
          var a = (1 - age) * s; ctx.strokeStyle = rgba(A, .9 * a); ctx.lineWidth = 1.2;
          ctx.strokeRect(c.x - 8, c.y - 8, 16, 16); ctx.fillStyle = rgba(A, .25 * a); ctx.fillRect(c.x - 8, c.y - 8, 16, 16);
        } else if (c.f && ln) { ctx.strokeStyle = rgba(A, .7 * ln * s); ctx.strokeRect(c.x - 7, c.y - 7, 14, 14); }
        ctx.fillStyle = rgba(A, (hit ? .55 : .1 + ln * .4) * s);
        ctx.fillRect(c.x - 1, c.y - 1, 2, 2);
      }
      var g = ctx.createLinearGradient(sx - 80, 0, sx, 0); g.addColorStop(0, rgba(A, 0)); g.addColorStop(1, rgba(A, .16 * side(sx)));
      ctx.fillStyle = g; ctx.fillRect(sx - 80, 0, 80, H); ctx.fillStyle = rgba(A, .6 * side(sx)); ctx.fillRect(sx, 0, 1, H);
    }
    if (fx === 'tasks') {
      // Employee portal: a board of tasks that tick themselves done; the cursor clears the ones it passes
      for (i = 0; i < items.length; i++) {
        c = items[i]; s = side(c.x); if (!s) continue;
        if (!reduce && !c.d && Math.random() < .0006) { c.d = 1; c.t = now; }
        if (!c.d && near(c.x, c.y, 50)) { c.d = 1; c.t = now; }
        if (c.d && now - c.t > 6000 && Math.random() < .004) c.d = 0;
        k = c.d ? Math.min(1, (now - c.t) / 350) : 0; var z = mob ? 6 : 7;
        ctx.lineWidth = 1.2; ctx.strokeStyle = rgba(A, (.09 + .25 * k) * s);
        ctx.beginPath(); ctx.roundRect ? ctx.roundRect(c.x - z, c.y - z, z * 2, z * 2, 3) : ctx.rect(c.x - z, c.y - z, z * 2, z * 2); ctx.stroke();
        if (c.d) {
          ctx.fillStyle = rgba(A, .16 * k * s); ctx.fill();
          ctx.strokeStyle = rgba(A, .55 * k * s); ctx.lineWidth = 1.6; ctx.beginPath();
          ctx.moveTo(c.x - z * .5, c.y); ctx.lineTo(c.x - z * .1, c.y + z * .45 * Math.min(1, k * 2)); if (k > .5) ctx.lineTo(c.x - z * .1 + z * .7 * (k - .5) * 2, c.y + z * .45 - z * .9 * (k - .5) * 2); ctx.stroke();
        } else if (c.p) { ctx.fillStyle = rgba(A, .3 * s); ctx.beginPath(); ctx.arc(c.x + z + 3, c.y - z, 2, 0, 7); ctx.fill(); }
      }
    }
    if (fx === 'net') {
      // Creators and lawyers: nodes drift and link; the cursor pulls in connections
      for (i = 0; i < items.length; i++) {
        c = items[i]; if (!reduce) { c.x += c.vx; c.y += c.vy; }
        if (c.x < W * x0 || c.x > W) c.vx *= -1; if (c.y < 0 || c.y > H) c.vy *= -1;
      }
      var R = mob ? 90 : 130;
      for (i = 0; i < items.length; i++) for (var j = i + 1; j < items.length; j++) {
        var p = items[i], q = items[j], d = Math.hypot(p.x - q.x, p.y - q.y); if (d > R) continue;
        ctx.strokeStyle = rgba(A, (1 - d / R) * .28 * Math.min(side(p.x), side(q.x))); ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
      }
      for (i = 0; i < items.length; i++) {
        c = items[i]; s = side(c.x); var ln2 = near(c.x, c.y, 200);
        if (ln2) { ctx.strokeStyle = rgba(A, .5 * ln2 * s); ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(mx, my); ctx.stroke(); }
        ctx.fillStyle = rgba(A, (c.r > 3 ? .75 : .45) * s); ctx.beginPath(); ctx.arc(c.x, c.y, c.r + ln2 * 1.5, 0, 7); ctx.fill();
        if (c.r > 3) { ctx.strokeStyle = rgba(A, .25 * s); ctx.beginPath(); ctx.arc(c.x, c.y, 8 + Math.sin(now / 600 + i) * 2, 0, 7); ctx.stroke(); }
      }
    }
    if (fx === 'ripple') {
      // Sign to speech: a dot field (like tracked hand points) pushed by speech ripples; the cursor starts new ones
      if (!reduce && now - last > 1800) { last = now; waves.push({ x: W * (x0 + .2 + Math.random() * (1 - x0 - .25)), y: H * (.15 + Math.random() * .5), t: now }); }
      waves = waves.filter(function (w) { return now - w.t < 4000; });
      for (i = 0; i < items.length; i++) {
        c = items[i]; s = side(c.x); if (!s) continue;
        var ox = 0, oy = 0, glow = 0;
        for (var w = 0; w < waves.length; w++) {
          var wv = waves[w], r = (now - wv.t) * .16, dx = c.x - wv.x, dy = c.y - wv.y, dd = Math.hypot(dx, dy) || 1, band = Math.exp(-Math.pow((dd - r) / 22, 2)) * (1 - (now - wv.t) / 4000);
          ox += dx / dd * band * 6; oy += dy / dd * band * 6; glow += band;
        }
        var ln3 = near(c.x, c.y, 120);
        ctx.fillStyle = rgba(A, Math.min(.85, .12 + glow * .7 + ln3 * .5) * s);
        ctx.beginPath(); ctx.arc(c.x + ox, c.y + oy, 1.3 + glow * 1.6 + ln3 * 1.2, 0, 7); ctx.fill();
      }
    }
    if (!reduce && vis) raf = requestAnimationFrame(draw);
  }
  var lastSpawn = 0;
  hero.addEventListener('pointermove', function (e) {
    var r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top;
    if (fx === 'ripple' && performance.now() - lastSpawn > 500 && side(mx)) { lastSpawn = performance.now(); waves.push({ x: mx, y: my, t: lastSpawn }); }
  });
  hero.addEventListener('pointerleave', function () { mx = my = -1e4; });
  size(); window.addEventListener('resize', function () { size(); if (reduce) draw(performance.now()); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; cancelAnimationFrame(raf); if (vis && !reduce) raf = requestAnimationFrame(draw); }).observe(hero);
  draw(performance.now());
})();

/* BeTask: research wireframe tabs + dashboard hotspots */
(function () {
  var pain = document.querySelector('.bt-pain'), wf = document.querySelector('.bt-wf');
  if (pain && wf) {
    var caps = { overload: 'Too many widgets competing', nav: 'Long, zig-zag trips through the menu', buried: 'The key task hidden in the noise', dated: 'An old look that felt untrustworthy' };
    var tabs = [].slice.call(pain.querySelectorAll('button')), cap = wf.querySelector('.wf-cap'), auto = null, idx = 0;
    function pick(b) { tabs.forEach(function (t) { t.setAttribute('aria-selected', t === b ? 'true' : 'false'); }); wf.dataset.p = b.dataset.p; cap.textContent = caps[b.dataset.p]; idx = tabs.indexOf(b); }
    function stop() { if (auto) { clearInterval(auto); auto = null; } }
    tabs.forEach(function (b) { b.addEventListener('click', function () { stop(); pick(b); }); b.addEventListener('mouseenter', function () { stop(); pick(b); }); b.addEventListener('focus', function () { pick(b); }); });
    pick(tabs[0]);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && auto === null && !pain.dataset.touched) { auto = setInterval(function () { pick(tabs[(idx + 1) % tabs.length]); }, 2600); } else if (!e.isIntersecting) stop(); }); }, { threshold: .4 }).observe(wf);
      pain.addEventListener('pointerdown', function () { pain.dataset.touched = 1; });
      pain.addEventListener('mouseenter', function () { pain.dataset.touched = 1; });
    }
  }
  var bd = document.querySelector('.bd'), key = document.querySelector('.bd-key');
  if (bd && key) {
    var pins = [].slice.call(bd.querySelectorAll('.bd-pin')), items = [].slice.call(key.querySelectorAll('li'));
    function show(n) { bd.dataset.h = n; pins.forEach(function (p) { p.classList.toggle('on', p.dataset.n === n); }); items.forEach(function (li) { li.classList.toggle('on', li.dataset.n === n); }); }
    bd.__show = show;
    pins.forEach(function (p) { p.addEventListener('click', function () { show(p.dataset.n); }); p.addEventListener('mouseenter', function () { show(p.dataset.n); }); });
    items.forEach(function (li) { li.addEventListener('click', function () { show(li.dataset.n); }); li.addEventListener('mouseenter', function () { show(li.dataset.n); }); });
    show('1');
    var t = bd.querySelector('.bd-time');
    if (t) { var tick = function () { var d = new Date(); t.textContent = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }; tick(); setInterval(tick, 15000); }
  }
})();

/* BeTask: log filter + add-admin form */
(function () {
  var chips = document.querySelector('.bd-chips');
  if (chips) chips.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    [].forEach.call(chips.children, function (c) { c.classList.toggle('on', c === b); });
    [].forEach.call(document.querySelectorAll('.bd-log tbody tr'), function (r) { r.classList.toggle('hide', b.dataset.f !== 'all' && r.dataset.s !== b.dataset.f); });
    var bd = document.querySelector('.bd'); if (bd && bd.__show) bd.__show('1');
  });
  var f = document.querySelector('.af'); if (!f) return;
  var taken = ['johndoe@example.com'], btn = f.querySelector('.af-b'), ok = f.querySelector('.af-ok');
  var msgs = { fn: '*Only alphabets are allowed, no special characters.', ln: '*Only alphabets are allowed, no special characters.', em: '*Must follow email format and cannot be a duplicate.' };
  function check(n, show) {
    var i = f.elements[n], v = i.value.trim(), s = f.querySelector('small[data-for="' + n + '"]'), lab = i.parentNode, err = '';
    if (n === 'em') { if (v && !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v)) err = 'That isn’t an email format yet.'; else if (taken.indexOf(v.toLowerCase()) > -1) err = 'This email is already an admin.'; }
    else if (v && !/^[A-Za-z]+$/.test(v)) err = 'Letters only. Remove numbers, spaces or symbols.';
    var good = v && !err;
    s.textContent = err || (good ? '✓ Looks good' : msgs[n]);
    s.className = err ? 'bad' : (good ? 'good' : '');
    if (show !== false) { lab.classList.remove('bad'); if (err) { void lab.offsetWidth; lab.classList.add('bad'); } }
    return good;
  }
  function all() { return ['fn', 'ln', 'em'].map(function (n) { return check(n, false); }).every(Boolean); }
  ['fn', 'ln', 'em'].forEach(function (n) { f.elements[n].addEventListener('input', function () { ok.textContent = ''; var e = check(n); btn.disabled = !all(); check(n); }); });
  f.addEventListener('submit', function (e) {
    e.preventDefault(); if (!all()) return;
    var em = f.elements.em.value.trim().toLowerCase(); taken.push(em);
    ok.textContent = '✓ ' + f.elements.fn.value.trim() + ' ' + f.elements.ln.value.trim() + ' was added as an admin.';
    f.reset(); ['fn', 'ln', 'em'].forEach(function (n) { check(n, false); }); btn.disabled = true;
  });
})();

/* BeTask finale matrix: stagger + row/column highlight */
(function () {
  var m = document.querySelector('.fx-m'); if (!m) return;
  [].forEach.call(m.querySelectorAll('tbody tr'), function (tr, r) { [].forEach.call(tr.querySelectorAll('td[data-c]'), function (td, c) { td.style.setProperty('--d', r + c); }); });
  function clear() { m.classList.remove('dim'); [].forEach.call(m.querySelectorAll('.hl'), function (e) { e.classList.remove('hl'); }); }
  [].forEach.call(m.querySelectorAll('tbody tr'), function (tr) { tr.addEventListener('mouseenter', function () { clear(); m.classList.add('dim'); tr.classList.add('hl'); }); });
  [].forEach.call(m.querySelectorAll('.fx-c'), function (th) { th.addEventListener('mouseenter', function () { clear(); m.classList.add('dim'); th.classList.add('hl'); [].forEach.call(m.querySelectorAll('td[data-c="' + th.dataset.c + '"]'), function (td) { td.classList.add('hl'); }); }); });
  m.addEventListener('mouseleave', clear);
})();

/* Vibris: wireframe -> hi-fi compare */
(function () {
  var ph = document.querySelector('.vbx-ph'); if (!ph) return;
  var r = ph.querySelector('.vbx-r'), hf = ph.querySelector('.vbx-hf'), wf = ph.querySelector('.vbx-wf img');
  var tabs = [].slice.call(document.querySelectorAll('.vbx-tabs button')), notes = [].slice.call(document.querySelectorAll('.vbx-notes'));
  function set(v) { ph.style.setProperty('--vp', v + '%'); }
  r.addEventListener('input', function () { ph.closest('.vbx-g').classList.add('touched'); set(r.value); });
  tabs.forEach(function (b) { b.addEventListener('click', function () {
    tabs.forEach(function (t) { t.setAttribute('aria-selected', t === b ? 'true' : 'false'); });
    hf.src = '../images/vibirs/hf-' + b.dataset.k + '.png'; wf.src = '../images/vibirs/wf-' + b.dataset.k + '.png';
    notes.forEach(function (n) { n.hidden = n.dataset.k !== b.dataset.k; });
    r.value = 50; set(50);
  }); });
})();

/* Vibris: double diamond, flip cards, grand finale */
(function () {
  var dia = document.querySelector('.vbd-dia');
  if (dia) {
    var bs = [].slice.call(dia.querySelectorAll('button')), ps = [].slice.call(document.querySelectorAll('.vbd-panels article'));
    var pick = function (i) { dia.dataset.s = i; bs.forEach(function (b) { b.classList.toggle('on', b.dataset.s === String(i)); }); ps.forEach(function (a) { a.hidden = a.dataset.s !== String(i); }); };
    bs.forEach(function (b) { b.addEventListener('click', function () { pick(b.dataset.s); }); });
    pick('0');
  }
  [].forEach.call(document.querySelectorAll('.vbp-c'), function (c) { c.addEventListener('click', function () { c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); }); });
  var g = document.querySelector('.vbg'); if (!g) return;
  var moods = ['#4877ae', '#3b5a8f', '#5b82e6', '#bfe9f0', '#2a3f73'], k = 0;
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) g.classList.add('on'); }); }, { threshold: .25 }).observe(g); else g.classList.add('on');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(function () { k = (k + 1) % moods.length; g.style.setProperty('--mc', moods[k]); }, 2200);
  var cards = g.querySelectorAll('.vbg-card');
  g.addEventListener('pointermove', function (e) {
    var r = g.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    g.style.setProperty('--gx', (x * 100).toFixed(1) + '%'); g.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
    [].forEach.call(cards, function (c) { c.style.setProperty('--rx', ((x - .5) * 16).toFixed(2)); c.style.setProperty('--ry', ((.5 - y) * 10).toFixed(2)); });
  });
  g.addEventListener('pointerleave', function () { [].forEach.call(cards, function (c) { c.style.setProperty('--rx', 0); c.style.setProperty('--ry', 0); }); });
})();

/* Vibris finale: WebGL water ripples around the phone */
(function () {
  var sec = document.querySelector('.vbw'); if (!sec) return;
  var img = sec.querySelector('.vbw-img'), cv = sec.querySelector('.vbw-gl'), box = sec.querySelector('.vbw-box');
  var moods = [].slice.call(sec.querySelectorAll('.vbw-moods li')), mi = 0;
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { es.forEach(function (e) { sec._vis = e.isIntersecting; if (e.isIntersecting) { sec.classList.add('on'); start(); } }); }, { threshold: .05 }).observe(sec);
  var mt = null;
  function cycle() { moods.forEach(function (l, i) { l.classList.toggle('on', i === mi); }); mi = (mi + 1) % moods.length; }
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var started = false;
  function start() {
    if (started) return; started = true;
    cycle(); if (!reduce) mt = setInterval(cycle, 1800);
    if (reduce) return;
    if (img.complete && img.naturalWidth) gl(); else img.addEventListener('load', gl, { once: true });
  }
  function gl() {
    var g = cv.getContext('webgl', { premultipliedAlpha: false, antialias: false }); if (!g) return;
    var vs = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0.,1.);}';
    var fs = 'precision mediump float;varying vec2 v;uniform sampler2D t;uniform float T;uniform vec4 D[8];uniform float A;' +
      'float sdb(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}' +
      'void main(){vec2 u=v;vec2 a=vec2(A,1.);' +
      'vec2 c=vec2(.491,.516);float sd=sdb((u-c)*a,vec2(.117*A,.318),.05);float m=smoothstep(0.,.05,sd);' +
      'vec2 d=vec2(sin(u.y*22.+T*1.1)+sin((u.x+u.y)*13.-T*.8),cos(u.x*19.-T*.9)+sin((u.x-u.y)*15.+T*.7))*.0035;' +
      'float h=0.;for(int i=0;i<8;i++){vec4 k=D[i];float age=T-k.z;if(k.w>0.&&age>0.&&age<4.){vec2 dv=(u-k.xy)*a;float r=length(dv);float w=sin(r*70.-age*9.)*exp(-r*7.)*exp(-age*1.1)*k.w;d+=normalize(dv+1e-5)*w*.012;h+=w;}}' +
      'vec4 col=texture2D(t,u+d*m);col.rgb+=vec3(.55,.7,.9)*h*.10*m;gl_FragColor=col;}';
    function sh(type, src) { var s = g.createShader(type); g.shaderSource(s, src); g.compileShader(s); return s; }
    var pr = g.createProgram(); g.attachShader(pr, sh(g.VERTEX_SHADER, vs)); g.attachShader(pr, sh(g.FRAGMENT_SHADER, fs)); g.linkProgram(pr);
    if (!g.getProgramParameter(pr, g.LINK_STATUS)) return;
    g.useProgram(pr);
    var b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), g.STATIC_DRAW);
    var lp = g.getAttribLocation(pr, 'p'); g.enableVertexAttribArray(lp); g.vertexAttribPointer(lp, 2, g.FLOAT, false, 0, 0);
    var tx = g.createTexture(); g.bindTexture(g.TEXTURE_2D, tx);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
    try { g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, img); } catch (e) { return; }
    var uT = g.getUniformLocation(pr, 'T'), uD = g.getUniformLocation(pr, 'D'), uA = g.getUniformLocation(pr, 'A');
    var drops = new Float32Array(32), di = 0, t0 = performance.now();
    function now() { return (performance.now() - t0) / 1000; }
    function drop(x, y, s) { drops[di * 4] = x; drops[di * 4 + 1] = y; drops[di * 4 + 2] = now(); drops[di * 4 + 3] = s; di = (di + 1) % 8; }
    function size() { var r = box.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 1.5); cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr); g.viewport(0, 0, cv.width, cv.height); }
    size(); addEventListener('resize', size);
    var last = 0;
    sec.addEventListener('pointermove', function (e) { var t = now(); if (t - last < .09) return; last = t; var r = box.getBoundingClientRect(); drop((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, .8); });
    sec.addEventListener('pointerdown', function (e) { var r = box.getBoundingClientRect(); drop((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, 1.6); });
    setInterval(function () { if (sec._vis) drop(.15 + Math.random() * .7, .1 + Math.random() * .8, .6); }, 1400);
    sec.classList.add('gl');
    (function f() { if (sec._vis !== false) { g.uniform1f(uT, now()); g.uniform4fv(uD, drops); g.uniform1f(uA, 4 / 3); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); } requestAnimationFrame(f); })();
  }
})();

/* Lexia: lawyer filter chips, design-thinking tabs, compare slider, examiner sync, transfer wizard, palette copy */
(function () {
  if (!document.querySelector('.lx-page')) return;
  function on(el, ev, fn) { el && el.addEventListener(ev, fn); }
  // lawyer filter chips (every list screen)
  document.querySelectorAll('.lx-list').forEach(function (s) {
    var cards = s.querySelectorAll('.lx-lc'), cnt = s.querySelector('.lx-cnt');
    s.querySelectorAll('.lx-chip').forEach(function (c) {
      on(c, 'click', function () {
        s.querySelectorAll('.lx-chip').forEach(function (x) { x.classList.toggle('on', x === c); });
        var f = c.dataset.f, n = 0;
        cards.forEach(function (k) { var hit = f === 'all' || k.dataset.t.split(' ').indexOf(f) > -1; k.classList.toggle('dim', !hit); if (hit) n++; });
        if (cnt) cnt.textContent = f === 'all' ? 'พบ 15,481 คน' : 'แสดง ' + n + ' จาก 6 คนในหน้านี้';
      });
    });
  });
  // design thinking tabs + role flows
  var dt = document.querySelector('.lx-dt');
  if (dt) {
    dt.querySelectorAll('.lx-dt-t button').forEach(function (b) {
      on(b, 'click', function () {
        dt.querySelectorAll('.lx-dt-t button').forEach(function (x) { x.classList.toggle('on', x === b); });
        dt.querySelectorAll('.lx-dt-p').forEach(function (p) { var o = p.dataset.p === b.dataset.p; p.hidden = !o; p.classList.toggle('on', o); });
      });
    });
    dt.querySelectorAll('.lx-rsw button').forEach(function (b) {
      on(b, 'click', function () {
        dt.querySelectorAll('.lx-rsw button').forEach(function (x) { x.classList.toggle('on', x === b); });
        dt.querySelectorAll('.lx-flow').forEach(function (f) { f.hidden = f.dataset.r !== b.dataset.r; });
      });
    });
    dt.querySelectorAll('.lx-flow li').forEach(function (li, i, all) { li.style.setProperty('--i', Array.prototype.indexOf.call(li.parentNode.children, li)); });
  }
  // compare slider
  var cw = document.querySelector('.lx-cmp-w');
  if (cw) {
    var cmp = cw.querySelector('.lx-cmp'), r = cw.querySelector('.lx-cmp-r');
    on(r, 'input', function () { cmp.style.setProperty('--p', r.value + '%'); });
    cw.querySelectorAll('.lx-cmp-t button').forEach(function (b) {
      on(b, 'click', function () {
        cw.querySelectorAll('.lx-cmp-t button').forEach(function (x) { x.classList.toggle('on', x === b); });
        cw.querySelectorAll('[data-k]').forEach(function (el) { if (el.tagName !== 'BUTTON') el.hidden = el.dataset.k !== b.dataset.k; });
        window.dispatchEvent(new Event('resize'));
      });
    });
  }
  // examiner <-> creator
  var ex = document.querySelector('.lx-ex');
  if (ex) {
    var last = ex.querySelector('.lx-tl-last'), why = ex.querySelector('.lx-tl-why'), badge = ex.querySelector('.lx-mc .lx-badge');
    var reason = 'ข้อมูลผู้สร้างสรรค์ไม่ครบ';
    ex.querySelectorAll('.lx-rs button').forEach(function (b) {
      on(b, 'click', function () { ex.querySelectorAll('.lx-rs button').forEach(function (x) { x.classList.toggle('on', x === b); }); reason = b.textContent; });
    });
    ex.querySelectorAll('[data-act]').forEach(function (b) {
      on(b, 'click', function () {
        var a = b.dataset.act;
        ex.dataset.s = a === 'reset' ? 'wait' : a;
        if (a === 'ok') { badge.textContent = 'จดแจ้งเรียบร้อย'; last.textContent = 'อนุมัติแล้ว'; why.textContent = 'โอนหรือแชร์ผลงานได้แล้ว'; }
        else if (a === 'rej') { badge.textContent = 'ไม่อนุมัติ'; last.textContent = 'ไม่อนุมัติ'; why.textContent = 'เหตุผล: ' + reason; }
        else { badge.textContent = 'กำลังตรวจสอบ'; last.textContent = 'รอผลการตรวจ'; why.textContent = 'โดยปกติ 3–5 วันทำการ'; }
        ex.classList.remove('flash'); void ex.offsetWidth; if (a !== 'reset') ex.classList.add('flash');
      });
    });
  }
  // transfer wizard
  var wz = document.querySelector('.lx-wz');
  if (wz) {
    var st = { from: 'บุคคลธรรมดา', fromName: 'นายภาคิน ใจดี', to: 'นิติบุคคล', toName: 'บริษัท ฝนพรำ จำกัด', scope: 'ทั้งหมด', types: ['ภาพวาด'], work: 'ภาพประกอบชุด “ฤดูฝน” จำนวน 12 ภาพ', pay: '45,000' };
    var i = 0, prev = {};
    var S = [
      { h: 'ผู้โอนเป็นบุคคลประเภทใด', o: ['from', [['บุคคลธรรมดา', 'เจ้าของผลงานเป็นบุคคล'], ['นิติบุคคล', 'บริษัท ห้างหุ้นส่วน หรือองค์กร']]], f: [['fromName', function () { return st.from === 'นิติบุคคล' ? 'ชื่อนิติบุคคลของผู้โอน' : 'ชื่อ-นามสกุลของผู้โอน'; }]] },
      { h: 'ผู้รับโอนเป็นบุคคลประเภทใด', o: ['to', [['บุคคลธรรมดา', 'รับโอนในนามบุคคล'], ['นิติบุคคล', 'รับโอนในนามบริษัทหรือองค์กร']]], f: [['toName', function () { return st.to === 'นิติบุคคล' ? 'ชื่อนิติบุคคลของผู้รับโอน' : 'ชื่อ-นามสกุลของผู้รับโอน'; }]] },
      { h: 'ผู้โอนจะโอนลิขสิทธิ์ให้ผู้รับโอนอย่างไร', o: ['scope', [['ทั้งหมด', 'โอนสิทธิ์ทุกอย่างในผลงาน'], ['บางส่วน', 'เช่น เฉพาะการพิมพ์ลงสินค้า']]] },
      { h: 'ประเภทของลิขสิทธิ์', m: ['types', [['ภาพวาด', 'Painting / Illustration'], ['ภาพถ่าย', 'Photograph'], ['ภาพประกอบในสื่อสิ่งพิมพ์', 'Printed illustration'], ['อื่น ๆ', 'ระบุเพิ่มเติม']]] },
      { h: 'รายละเอียดของงานที่จะโอน', f: [['work', function () { return 'อธิบายผลงานให้ระบุได้ชัดเจน'; }]] },
      { h: 'ค่าตอบแทนที่ผู้รับโอนจะชำระ', f: [['pay', function () { return 'จำนวนเงิน (บาท)'; }]] }
    ];
    var q = wz.querySelector('.lx-wz-b'), n = wz.querySelector('.lx-wz-n'), bar = wz.querySelector('.lx-wz-bar i'), doc = wz.querySelector('.lx-wz-dc');
    var back = wz.querySelector('[data-w=back]'), next = wz.querySelector('[data-w=next]');
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function v(k, upto) { if (i < upto - 1) return '<span class="bl">____</span>'; var val = Array.isArray(st[k]) ? st[k].join(', ') : st[k]; var cls = prev[k] !== val ? ' class="nw"' : ''; return '<b' + cls + '>' + esc(val || '—') + '</b>'; }
    function drawDoc() {
      var d = i >= 6 ? 6 : i;
      doc.innerHTML =
        '<p>สัญญานี้ทำขึ้นระหว่าง ' + v('fromName', 1) + ' (' + v('from', 1) + ') ซึ่งต่อไปเรียกว่า “ผู้โอน” กับ ' + v('toName', 2) + ' (' + v('to', 2) + ') ซึ่งต่อไปเรียกว่า “ผู้รับโอน”</p>' +
        '<p>ข้อ 1. ผู้โอนเป็นเจ้าของลิขสิทธิ์ในงานประเภท ' + v('types', 4) + ' ได้แก่ ' + v('work', 5) + '</p>' +
        '<p>ข้อ 2. ผู้โอนตกลงโอนลิขสิทธิ์ในงานดังกล่าว' + v('scope', 3) + 'ให้แก่ผู้รับโอน</p>' +
        '<p>ข้อ 3. ผู้รับโอนตกลงชำระค่าตอบแทนเป็นเงิน ' + v('pay', 6) + ' บาท ให้แก่ผู้โอน</p>';
      ['from', 'fromName', 'to', 'toName', 'scope', 'types', 'work', 'pay'].forEach(function (k) { prev[k] = Array.isArray(st[k]) ? st[k].join(', ') : st[k]; });
    }
    function draw() {
      bar.style.setProperty('--w', Math.round((Math.min(i, 6) + 1) / 7 * 100) + '%');
      back.disabled = i === 0;
      if (i >= S.length) {
        n.textContent = 'เสร็จแล้ว';
        q.innerHTML = '<div class="lx-wz-done"><i><svg class="lx-i" aria-hidden="true"><use href="#i-check"/></svg></i><h4>ร่างสัญญาพร้อมแล้ว</h4><p class="lx-fl" style="margin:0">ขั้นต่อไป: ส่งให้ทนายตรวจ หรือชำระเงินและลงนามออนไลน์</p></div>';
        next.textContent = 'เริ่มใหม่'; drawDoc(); return;
      }
      var s = S[i]; n.textContent = 'ขั้นตอนที่ ' + (i + 1) + ' จาก ' + S.length; next.textContent = i === S.length - 1 ? 'สร้างสัญญา' : 'ถัดไป';
      var h = '<h4>' + s.h + '</h4>';
      if (s.o) h += '<div class="lx-wz-o">' + s.o[1].map(function (o) { return '<button type="button" data-k="' + s.o[0] + '" data-v="' + o[0] + '" class="' + (st[s.o[0]] === o[0] ? 'on' : '') + '"><i></i><span><b>' + o[0] + '</b><small>' + o[1] + '</small></span></button>'; }).join('') + '</div>';
      if (s.m) h += '<div class="lx-wz-o multi">' + s.m[1].map(function (o) { return '<button type="button" data-m="' + s.m[0] + '" data-v="' + o[0] + '" class="' + (st[s.m[0]].indexOf(o[0]) > -1 ? 'on' : '') + '"><i></i><span><b>' + o[0] + '</b><small>' + o[1] + '</small></span></button>'; }).join('') + '</div>';
      if (s.f) h += '<div class="lx-wz-in" style="margin-top:' + (s.o ? 14 : 0) + 'px">' + s.f.map(function (f) { return '<label>' + f[1]() + '<input data-f="' + f[0] + '" value="' + esc(st[f[0]]) + '"></label>'; }).join('') + '</div>';
      q.innerHTML = h; q.style.animation = 'none'; void q.offsetWidth; q.style.animation = '';
      drawDoc();
    }
    on(q, 'click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.k) { st[b.dataset.k] = b.dataset.v; draw(); }
      if (b.dataset.m) { var a = st[b.dataset.m], p = a.indexOf(b.dataset.v); if (p > -1) { if (a.length > 1) a.splice(p, 1); } else a.push(b.dataset.v); b.classList.toggle('on', a.indexOf(b.dataset.v) > -1); drawDoc(); }
    });
    on(q, 'input', function (e) { if (e.target.dataset.f) { st[e.target.dataset.f] = e.target.value; drawDoc(); } });
    on(back, 'click', function () { if (i > 0) { i--; draw(); } });
    on(next, 'click', function () { if (i >= S.length) i = 0; else i++; draw(); });
    draw();
  }
  // palette copy
  document.querySelectorAll('.lx-sw').forEach(function (s) {
    on(s, 'click', function () { try { navigator.clipboard.writeText(s.dataset.hex); } catch (e) {} s.classList.add('cp'); setTimeout(function () { s.classList.remove('cp'); }, 1200); });
  });
})();

/* Vibris finale: play / pause — progress runs, ripples pulse on the beat, soft generated pad (no real track) */
(function () {
  var sec = document.querySelector('.vbw'), btn = sec && sec.querySelector('.vbw-play'); if (!btn) return;
  var box = sec.querySelector('.vbw-box'), bar = sec.querySelector('.vbw-bar');
  var t = .493, playing = false, raf = 0, last = 0, beatAt = 0, beatN = 0, BEAT = 60 / 95;
  var ac = null, master = null, nodes = [];
  var ly = sec.querySelector('.vbw-ly ol'), lyLi = ly ? ly.children : [], lyN = lyLi.length, lyI = 1, lyT = 0, LY = BEAT * 3, userPaused = false;
  function lyric() { if (!ly) return; ly.style.setProperty('--i', lyI); for (var k = 0; k < lyN; k++) lyLi[k].className = k === lyI ? 'on' : (Math.abs(k - lyI) === 1 ? 'nb' : ''); }
  lyric();
  function audioOn() {
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    if (!ac) {
      ac = new AC(); master = ac.createGain(); master.gain.value = 0;
      var lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; lp.Q.value = .4;
      lp.connect(master); master.connect(ac.destination);
      [110, 164.81, 220.5, 261.63, 329.2].forEach(function (f, i) {
        var o = ac.createOscillator(), g = ac.createGain(); o.type = i % 2 ? 'sine' : 'triangle'; o.frequency.value = f; o.detune.value = (i - 2) * 4;
        g.gain.value = [.5, .3, .22, .16, .1][i]; o.connect(g); g.connect(lp); o.start(); nodes.push(o);
      });
      var lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = 1 / BEAT; lg.gain.value = 320; lfo.connect(lg); lg.connect(lp.frequency); lfo.start();
    }
    if (ac.state === 'suspended') ac.resume();
    master.gain.cancelScheduledValues(ac.currentTime); master.gain.setTargetAtTime(.07, ac.currentTime, .6);
  }
  function audioOff() { if (ac) { master.gain.cancelScheduledValues(ac.currentTime); master.gain.setTargetAtTime(0, ac.currentTime, .25); } }
  function ripple(x, y, s) { var r = box.getBoundingClientRect(); sec.dispatchEvent(new PointerEvent('pointerdown', { clientX: r.left + x * r.width, clientY: r.top + y * r.height, bubbles: true })); }
  var ring = [[.36, .3], [.64, .34], [.66, .7], [.34, .74], [.5, .14], [.5, .9]];
  function tick(now) {
    if (!playing) return;
    var dt = last ? (now - last) / 1000 : 0; last = now;
    t += dt / 48; if (t >= 1) t = 0;
    bar.style.setProperty('--t', (t * 100).toFixed(2) + '%');
    beatAt += dt;
    if (beatAt >= BEAT) { beatAt -= BEAT; var p = ring[beatN++ % ring.length]; ripple(p[0], p[1]); }
    var lv = Math.pow(1 - beatAt / BEAT, 3); sec.style.setProperty('--lv', lv.toFixed(3));
    lyT += dt; if (lyT >= LY) { lyT = 0; lyI = (lyI + 1) % lyN; lyric(); }
    raf = requestAnimationFrame(tick);
  }
  function set(on) {
    playing = on; btn.setAttribute('aria-pressed', on); btn.setAttribute('aria-label', on ? 'Pause' : 'Play'); sec.classList.toggle('playing', on);
    if (on) { if (gest) audioOn(); last = 0; beatAt = BEAT; raf = requestAnimationFrame(tick); } else { audioOff(); cancelAnimationFrame(raf); sec.style.setProperty('--lv', 0); }
  }
  var gest = false;
  function g1() { if (gest) return; gest = true; if (playing) audioOn(); }
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) { document.addEventListener(ev, g1, { once: true, passive: true }); });
  btn.addEventListener('click', function (e) { e.stopPropagation(); gest = true; userPaused = playing; set(!playing); });
  btn.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && e.intersectionRatio >= .45) { if (!playing && !userPaused && !matchMedia('(prefers-reduced-motion: reduce)').matches) set(true); } else if (e.intersectionRatio < .2 && playing) set(false); }); }, { threshold: [0, .2, .45] }).observe(sec);
  document.addEventListener('visibilitychange', function () { if (document.hidden && playing) set(false); });
})();
