/* ─────────────────────────────────────────────────────────────
   Mohamed Ashraf — portfolio v1
   No dependencies. Native scroll with a slower, eased wheel.
   ───────────────────────────────────────────────────────────── */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── work rows ───────────────────────────────────────────── */
  function rowHTML(w) {
    var tags = (w.tags || []).map(function (t) { return '<span class="tag">' + t + '</span>'; }).join('');
    return '' +
      '<div class="row__body">' +
        '<div class="row__head">' +
          '<h3 class="row__title">' + w.title + '</h3>' +
          '<p class="row__desc">' + (w.desc || '') + '</p>' +
          '<div class="row__meta"><span class="row__client">' + w.client + '</span>' + tags + '</div>' +
        '</div>' +
        '<div class="row__foot"><span>View project</span><span class="ico i-arrow-up-right"></span></div>' +
      '</div>' +
      '<div class="row__media">' +
        '<span class="row__go"><span class="ico i-arrow-up-right"></span></span>' +
        '<img src="' + w.image + '" alt="' + w.title + ' — ' + w.client + '" loading="lazy" decoding="async">' +
      '</div>';
  }

  var visEl = document.getElementById('rowsVisuals');
  var socEl = document.getElementById('rowsSocial');
  if (visEl && window.WORK) {
    var visuals = window.WORK.slice(0, 5);
    var social = window.WORK.slice(5);
    visuals.forEach(function (w) { var r = document.createElement('article'); r.className = 'row'; r.innerHTML = rowHTML(w); visEl.appendChild(r); });
    social.forEach(function (w) { var r = document.createElement('article'); r.className = 'row'; r.innerHTML = rowHTML(w); socEl.appendChild(r); });
  }

  var logoEl = document.getElementById('logos');
  if (logoEl && window.LOGOS) {
    window.LOGOS.forEach(function (l) {
      var a = document.createElement('article');
      a.className = 'logo-card';
      a.innerHTML =
        '<img src="' + l.image + '" alt="' + l.title + ' identity" loading="lazy" decoding="async">' +
        '<div class="logo-card__meta"><b>' + l.title + '</b><span>' + l.tags.join(' / ') + '</span></div>';
      logoEl.appendChild(a);
    });
  }

  /* ── client strip ────────────────────────────────────────── */
  var track = document.getElementById('proofTrack');
  if (track && window.CLIENTS) {
    var unit = window.CLIENTS.map(function (c) { return '<span class="proof__item">' + c + '</span>'; }).join('');
    track.innerHTML = unit + unit;
  }

  /* ── hero slider: continuous, never stops ────────────────── */
  var slides = (window.WORK || []).slice(0, 6);
  var st = document.getElementById('sliderTrack');
  var dotsEl = document.getElementById('sliderDots');
  var idx = 0;
  if (st && slides.length) {
    st.innerHTML = slides.map(function (s) {
      return '<figure class="slider__slide"><img src="' + s.image + '" alt="' + s.title + '">' +
             '<figcaption>' + s.client + ' — ' + s.title + '</figcaption></figure>';
    }).join('');
    if (dotsEl) dotsEl.innerHTML = slides.map(function () { return '<span class="slider__dot"></span>'; }).join('');
    var dots = dotsEl ? Array.prototype.slice.call(dotsEl.children) : [];
    var go = function (n) {
      idx = (n + slides.length) % slides.length;
      st.style.transform = 'translateX(' + (-idx * 100) + '%)';
      dots.forEach(function (d, i) { d.classList.toggle('is-on', i === idx); });
    };
    go(0);
    setInterval(function () { go(idx + 1); }, 3200);
    /* Arabic reading direction: "next" travels left */
    var nextBtn = document.getElementById('sliderNext');
    var prevBtn = document.getElementById('sliderPrev');
    if (nextBtn) nextBtn.addEventListener('click', function () { go(idx + 1); });
    if (prevBtn) prevBtn.addEventListener('click', function () { go(idx - 1); });
  }

  /* ── clock, Cairo ────────────────────────────────────────── */
  var clocks = ['clock', 'clock2', 'clock3'].map(function (id) { return document.getElementById(id); });
  var fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  function tick() { var t = fmt.format(new Date()); clocks.forEach(function (el) { if (el) el.textContent = t; }); }
  tick(); setInterval(tick, 1000);

  /* ── reveals ─────────────────────────────────────────────── */
  requestAnimationFrame(function () { requestAnimationFrame(function () { document.body.classList.add('is-loaded'); }); });
  var revealables = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
    revealables.forEach(function (el) { io.observe(el); });
  } else { revealables.forEach(function (el) { el.classList.add('is-in'); }); }

  /* ── section label ───────────────────────────────────────── */
  var labelEl = document.getElementById('sectionLabel');
  var sections = Array.prototype.slice.call(document.querySelectorAll('[data-label]'));
  if (labelEl && 'IntersectionObserver' in window) {
    var cur = labelEl.textContent;
    var lo = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var next = e.target.getAttribute('data-label');
        if (next && next !== cur) {
          cur = next; labelEl.style.opacity = '0';
          setTimeout(function () { labelEl.textContent = next; labelEl.style.opacity = '1'; }, 140);
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { lo.observe(s); });
  }

  /* ── method scrub ────────────────────────────────────────── */
  var lede = document.getElementById('capLede');
  var words = [];
  if (lede && !reduce) {
    lede.innerHTML = lede.textContent.trim().split(/\s+/).map(function (w) { return '<span>' + w + '</span>'; }).join(' ');
    words = Array.prototype.slice.call(lede.querySelectorAll('span'));
  }

  /* ── scroll pass ─────────────────────────────────────────── */
  var bar = document.getElementById('progressBar');
  var cap = document.querySelector('.cap');
  var ticking = false;
  function onScroll() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, y / h) : 0) + ')';
    document.body.classList.toggle('is-scrolled', y > 40);
    if (words.length && cap) {
      var r = cap.getBoundingClientRect(), total = r.height - window.innerHeight;
      var p = total > 0 ? (-r.top) / total : 0;
      p = Math.max(0, Math.min(1, p));
      var upto = Math.round(p * words.length * 1.15);
      words.forEach(function (w, i) { w.classList.toggle('on', i < upto); });
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ── slower, eased wheel scrolling ───────────────────────── */
  if (!reduce && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    var target = window.scrollY, current = window.scrollY, raf = null;
    function maxY() { return document.documentElement.scrollHeight - window.innerHeight; }
    function loop() {
      raf = requestAnimationFrame(function () {
        current += (target - current) * 0.085;
        if (Math.abs(target - current) < 0.5) { current = target; window.scrollTo(0, current); raf = null; return; }
        window.scrollTo(0, current); loop();
      });
    }
    window.addEventListener('wheel', function (e) {
      if (document.body.classList.contains('menu-open')) return;
      e.preventDefault();
      target = Math.max(0, Math.min(maxY(), target + e.deltaY * 0.62));
      if (!raf) loop();
    }, { passive: false });
    window.addEventListener('scroll', function () {
      if (Math.abs(window.scrollY - current) > 2) { target = current = window.scrollY; }
    }, { passive: true });
  }

  /* ── menu ────────────────────────────────────────────────── */
  var menu = document.getElementById('menu');
  var openBtn = document.getElementById('menuOpen');
  var closeBtn = document.getElementById('menuClose');
  function setMenu(open) {
    if (!menu) return;
    menu.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (openBtn) openBtn.addEventListener('click', function () { setMenu(true); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setMenu(false); });
  if (menu) menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* ── cursor ──────────────────────────────────────────────── */
  var cur = document.getElementById('cursor');
  if (cur && !reduce && window.matchMedia('(pointer:fine)').matches) {
    var cx = -100, cy = -100, tx = -100, ty = -100;
    window.addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY; cur.classList.add('is-on');
      var over = e.target.closest && e.target.closest('.row, .logo-card');
      cur.classList.toggle('is-view', !!over);
    });
    (function loop2() {
      cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18;
      cur.style.transform = 'translate3d(' + (cx - cur.offsetWidth / 2) + 'px,' + (cy - cur.offsetHeight / 2) + 'px,0)';
      requestAnimationFrame(loop2);
    })();
  }

  /* ── form ────────────────────────────────────────────────── */
  var form = document.getElementById('form');
  var done = document.getElementById('formDone');
  document.querySelectorAll('.pills').forEach(function (group) {
    group.addEventListener('click', function (e) {
      var pill = e.target.closest('.pill');
      if (!pill) return;
      group.querySelectorAll('.pill').forEach(function (p) { p.classList.remove('is-on'); });
      pill.classList.add('is-on');
    });
  });
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('[name=name]');
      var email = form.querySelector('[name=email]');
      var okMail = /.+@.+\..+/.test(email.value);
      if (!name.value.trim() || !okMail) {
        if (!name.value.trim()) name.style.borderColor = '#FFD400';
        if (!okMail) email.style.borderColor = '#FFD400';
        return;
      }
      form.hidden = true;
      if (done) done.hidden = false;
    });
  }
})();
