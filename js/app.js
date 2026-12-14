/* =========================================================
   SafehaStore — routing, interactions & boot
   ========================================================= */
(function (global) {
  'use strict';

  var S = global.SafehaStore;
  var P = global.SafehaPages;
  var C = global.SafehaComponents;
  var t = global.SafehaI18n.t;
  var D = global.SafehaData;
  var app = document.getElementById('app');
  var lastHash = null;
  var heroIndex = 0;
  var heroTimer = null;
  var catMarquee = null;

  /* ---------------- routing ---------------- */
  function parseRoute() {
    var raw = (global.location.hash || '#/home').replace(/^#\/?/, '');
    var qi = raw.indexOf('?');
    var path = qi >= 0 ? raw.slice(0, qi) : raw;
    var query = qi >= 0 ? raw.slice(qi + 1) : '';
    var seg = path.split('/');
    var params = {};
    if (query) {
      query.split('&').forEach(function (pair) {
        var kv = pair.split('=');
        try { params[decodeURIComponent(kv[0])] = decodeURIComponent((kv[1] || '').replace(/\+/g, ' ')); } catch (e) { /* ignore */ }
      });
    }
    return { name: seg[0] || 'home', id: seg[1], params: params, hash: '#/' + raw };
  }

  function renderRoute(force) {
    stopCatMarquee();
    var route = parseRoute();
    var changed = route.hash !== lastHash;
    if (!force && !changed) return;
    if (!changed && !force) return;

    if (route.name === 'products' && changed) {
      S.resetFilters();
      var qp = route.params;
      if (qp.q) S.setSearch(qp.q);
      var next = {};
      if (qp.category) next.category = qp.category;
      if (qp.sort) next.sort = qp.sort;
      if (qp.min) next.min = Number(qp.min) || 0;
      if (qp.max) next.max = Number(qp.max) || Infinity;
      if (qp.rating) next.rating = Number(qp.rating) || 0;
      if (Object.keys(next).length) S.setFilters(next);
    }

    var html;
    switch (route.name) {
      case 'home': html = P.home(); break;
      case 'products': html = P.products(); break;
      case 'product': html = P.product(route.id); break;
      case 'cart': html = P.cartPage ? P.cartPage() : P.cart(); break;
      case 'checkout': html = P.checkout(); break;
      case 'success':
        if (!S.state.lastOrder) { global.location.hash = '#/home'; return; }
        html = P.success(); break;
      case 'wishlist': html = P.wishlist(); break;
      case 'login': html = P.login('login'); break;
      case 'register': html = P.login('register'); break;
      case 'account': html = P.account(); break;
      case 'admin': html = P.admin(); break;
      case 'contact': html = P.contact(); break;
      case 'about': html = P.about(); break;
      default: html = P.notFound();
    }
    app.innerHTML = html;
    lastHash = route.hash;
    global.scrollTo({ top: 0, behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' });
    initPage(route);
  }

  function initPage(route) {
    if (route.name === 'home') startHero();
    else stopHero();
    startCatMarquee();
  }

  /* ---------- auto-scrolling category strip ---------- */
  function stopCatMarquee() {
    if (catMarquee) { global.cancelAnimationFrame(catMarquee); catMarquee = null; }
  }
  function startCatMarquee() {
    stopCatMarquee();
    var el = app.querySelector('.cat-nav__inner');
    if (!el) return;
    if (global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    /* On wide screens the links fit, so clone them once to keep the strip moving */
    if (el.scrollWidth - el.clientWidth <= 6) {
      Array.prototype.slice.call(el.children).forEach(function (node) {
        var copy = node.cloneNode(true);
        copy.setAttribute('aria-hidden', 'true');
        el.appendChild(copy);
      });
    }

    var rtl = global.getComputedStyle(el).direction === 'rtl';
    var paused = false;
    var resumeTimer = null;
    var holdUntil = 0;
    function pause(forLong) {
      paused = true;
      if (resumeTimer) global.clearTimeout(resumeTimer);
      resumeTimer = global.setTimeout(function () { paused = false; }, forLong ? 7000 : 1200);
    }
    ['mouseenter', 'pointerdown', 'touchstart', 'wheel'].forEach(function (evt) {
      el.addEventListener(evt, function () { pause(evt === 'pointerdown' || evt === 'touchstart'); }, { passive: true });
    });
    el.addEventListener('mouseleave', function () { pause(false); });

    var offset = 0;
    var dir = 1;
    var last = 0;
    function frame(now) {
      if (!last) last = now;
      var dt = Math.min(60, now - last);
      last = now;
      var max = el.scrollWidth - el.clientWidth;
      if (max > 6 && !paused) {
        if (now >= holdUntil) {
          offset += dir * Math.max(0.05, max / 14000) * dt;
          if (offset >= max) { offset = max; dir = -1; holdUntil = now + 800; }
          else if (offset <= 0) { offset = 0; dir = 1; holdUntil = now + 800; }
        }
        el.scrollLeft = rtl ? -offset : offset;
      }
      catMarquee = global.requestAnimationFrame(frame);
    }
    catMarquee = global.requestAnimationFrame(frame);
  }

  function stopHero() { if (heroTimer) { clearInterval(heroTimer); heroTimer = null; } }
  function startHero() {
    stopHero();
    heroTimer = setInterval(function () { showSlide(heroIndex + 1); }, 5200);
  }
  function showSlide(index) {
    var slides = app.querySelectorAll('.hero__slide');
    var dots = app.querySelectorAll('.hero__dot');
    if (!slides.length) return;
    heroIndex = (index + slides.length) % slides.length;
    slides.forEach(function (s, i) { s.classList.toggle('is-active', i === heroIndex); });
    dots.forEach(function (d, i) { d.classList.toggle('is-active', i === heroIndex); });
  }

  function navigate(href) {
    if (!href) return;
    if (href === global.location.hash) { renderRoute(true); return; }
    global.location.hash = href;
  }

  /* ---------------- targeted updates ---------------- */
  function refreshResults() {
    var box = document.getElementById('productResults');
    if (!box) return;
    box.innerHTML = P.resultsHtml();
  }
  function updateWishButtons(id) {
    var active = S.inWishlist(id);
    C_selector('[data-action="toggleWishlist"][data-id="' + id + '"]').forEach(function (btn) {
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-label', t(active ? 'removeFromWishlist' : 'addToWishlist'));
    });
  }
  function C_selector(sel) { return Array.prototype.slice.call(app.querySelectorAll(sel)); }

  function updateCounts() {
    var count = S.cartCount();
    C_selector('.pill--cart').forEach(function (el) {
      el.textContent = count;
      el.classList.toggle('is-hidden', !count);
    });
    C_selector('.pill--wish').forEach(function (el) {
      el.textContent = S.state.wishlist.length;
      el.classList.toggle('is-hidden', !S.state.wishlist.length);
    });
  }
  S.subscribe(updateCounts);

  /* ---------------- overlays ---------------- */
  function setScrim(show) {
    var scrim = document.getElementById('menuScrim');
    if (scrim) scrim.hidden = !show;
  }
  function closeOverlays() {
    var m = document.getElementById('mobileMenu');
    var l = document.getElementById('locationPanel');
    if (m) m.hidden = true;
    if (l) l.hidden = true;
    setScrim(false);
  }
  function togglePanel(id) {
    var el = document.getElementById(id);
    if (!el) return;
    var willShow = el.hidden;
    closeOverlays();
    el.hidden = !willShow;
    setScrim(willShow);
  }

  /* ---------------- click actions ---------------- */
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-action]');
    if (!el) return;
    var action = el.getAttribute('data-action');
    var id = el.getAttribute('data-id');

    if (action === 'navigate') {
      ev.preventDefault();
      closeOverlays();
      navigate(el.getAttribute('data-href'));
      return;
    }
    if (action === 'toggleMobileMenu') { togglePanel('mobileMenu'); return; }
    if (action === 'toggleLocation') { togglePanel('locationPanel'); return; }
    if (action === 'closeOverlays') { closeOverlays(); return; }
    if (action === 'setLocation') {
      S.setLocation(el.getAttribute('data-city'));
      closeOverlays();
      renderRoute(true);
      C.toast(t('locationChanged'));
      return;
    }
    if (action === 'toggleLang') {
      S.setLang(S.state.lang === 'ar' ? 'en' : 'ar');
      document.querySelectorAll('[data-i18n]').forEach(function (n) {
        var k = n.getAttribute('data-i18n');
        if (k === 'splashTagline' || k === 'splashIntro') n.textContent = t(k);
      });
      renderRoute(true);
      return;
    }
    if (action === 'goWishlist') { navigate('#/wishlist'); return; }
    if (action === 'goCart') { navigate('#/cart'); return; }
    if (action === 'goAccount') { navigate(S.state.user ? '#/account' : '#/login'); return; }
    if (action === 'logout') {
      S.logout();
      C.toast(t('logout'));
      navigate('#/home');
      return;
    }
    if (action === 'adminLogout') {
      try { global.sessionStorage.removeItem('safahastore_admin'); } catch (e) { /* ignore */ }
      C.toast(t('adminLogout'));
      navigate('#/home');
      return;
    }
    if (action === 'adminTab') {
      var tab = el.getAttribute('data-tab');
      C_selector('.admin-tab').forEach(function (b) { b.classList.toggle('is-active', b === el); });
      C_selector('.admin-panel').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== tab; });
      return;
    }
    if (action === 'adminSaveRow') {
      var row = el.closest('[data-admin-row]');
      var id = el.getAttribute('data-id');
      var patch = { id: id };
      row.querySelectorAll('[data-field]').forEach(function (input) {
        var f = input.getAttribute('data-field');
        if (f === 'pct') return;
        patch[f] = f === 'stock' ? Math.max(0, parseInt(input.value, 10) || 0) : Math.max(0, Number(input.value) || 0);
      });
      if (patch.oldPrice < patch.price) patch.oldPrice = patch.price;
      S.saveProduct(patch);
      C.toast(t('adminUpdated'));
      renderRoute(true);
      return;
    }
    if (action === 'adminDiscount') {
      var drow = el.closest('[data-admin-row]');
      var did = el.getAttribute('data-id');
      var pct = Number((drow.querySelector('[data-field="pct"]') || {}).value || 0);
      var prod = S.byId(did);
      if (!prod || pct <= 0 || pct >= 100) { C.toast(t('verifyFields'), 'error'); return; }
      var newPrice = Math.max(1, Math.round(prod.price * (1 - pct / 100)));
      S.saveProduct({ id: did, price: newPrice, oldPrice: prod.price });
      C.toast(t('adminUpdated'));
      renderRoute(true);
      return;
    }
    if (action === 'adminDelete') {
      var delId = el.getAttribute('data-id');
      if (!global.confirm(t('adminConfirmDelete'))) return;
      S.deleteProduct(delId);
      C.toast(t('adminDeleted'));
      renderRoute(true);
      return;
    }
    if (action === 'adminReset') {
      if (!global.confirm(t('adminReset') + '?')) return;
      S.resetCatalog();
      C.toast(t('adminResetDone'));
      renderRoute(true);
      return;
    }

    if (action === 'addToCart') {
      if (S.addToCart(id, 1)) { C.toast(t('addedToCart')); updateCounts(); pulseCart(); }
      return;
    }
    if (action === 'toggleWishlist') {
      var added = S.toggleWishlist(id);
      updateWishButtons(id);
      updateCounts();
      C.toast(t(added ? 'addedToWishlist' : 'removedFromWishlist'));
      if (parseRoute().name === 'wishlist') renderRoute(true);
      return;
    }
    if (action === 'removeWishlist') {
      S.removeWishlist(id);
      C.toast(t('removedFromWishlist'));
      renderRoute(true);
      return;
    }
    if (action === 'cartPlus') {
      var qp = Number((app.querySelector('[data-cart-qty="' + id + '"]') || {}).value || 1);
      S.setQty(id, qp + 1);
      renderRoute(true);
      return;
    }
    if (action === 'cartMinus') {
      var qm = Number((app.querySelector('[data-cart-qty="' + id + '"]') || {}).value || 1);
      S.setQty(id, qm - 1);
      renderRoute(true);
      return;
    }
    if (action === 'removeFromCart') {
      S.removeFromCart(id);
      C.toast(t('removedFromCart'));
      renderRoute(true);
      return;
    }
    if (action === 'clearCart') {
      S.clearCart();
      C.toast(t('removedFromCart'));
      renderRoute(true);
      return;
    }
    if (action === 'detailQtyMinus' || action === 'detailQtyPlus') {
      var input = document.getElementById('detailQty');
      if (!input) return;
      var v = Number(input.value || 1);
      var max = Number(input.max || 99);
      v = action === 'detailQtyPlus' ? Math.min(max, v + 1) : Math.max(1, v - 1);
      input.value = v;
      return;
    }
    if (action === 'addToCartDetail' || action === 'buyNowDetail') {
      var qi = document.getElementById('detailQty');
      var qty = qi ? Number(qi.value || 1) : 1;
      if (S.addToCart(id, qty)) {
        C.toast(t('addedToCart'));
        updateCounts();
        pulseCart();
        if (action === 'buyNowDetail') navigate('#/checkout');
      }
      return;
    }
    if (action === 'galleryThumb') {
      var main = document.getElementById('mainProductImage');
      var video = document.getElementById('mainProductVideo');
      var isVideo = el.getAttribute('data-index') === 'video';
      if (main) {
        if (isVideo) { main.hidden = true; }
        else { main.src = el.getAttribute('data-src'); main.dataset.fallbackApplied = ''; main.hidden = false; }
      }
      if (video) {
        if (isVideo) { video.hidden = false; try { video.play(); } catch (err) { /* user can press play */ } }
        else { video.pause(); video.hidden = true; }
      }
      C_selector('.thumb').forEach(function (b) { b.classList.toggle('is-active', b === el); });
      return;
    }
    if (action === 'heroPrev') { stopHero(); showSlide(heroIndex - 1); startHero(); return; }
    if (action === 'heroNext') { stopHero(); showSlide(heroIndex + 1); startHero(); return; }
    if (action === 'heroDot') { stopHero(); showSlide(Number(el.getAttribute('data-index')) || 0); startHero(); return; }
    if (action === 'filterCategory') {
      S.setFilters({ category: el.getAttribute('data-category') });
      C_selector('.filter-cat').forEach(function (b) { b.classList.toggle('is-active', b === el); });
      refreshResults();
      return;
    }
    if (action === 'resetFilters') {
      S.resetFilters();
      renderRoute(true);
      return;
    }
    if (action === 'toggleFilters') {
      var side = document.getElementById('filtersSidebar');
      if (side) side.classList.toggle('is-open');
      return;
    }
  });

  function pulseCart() {
    var cart = app.querySelector('[data-action="goCart"]');
    if (!cart) return;
    cart.classList.remove('pulse');
    void cart.offsetWidth;
    cart.classList.add('pulse');
  }

  /* ---------------- forms & input ---------------- */
  document.addEventListener('submit', function (ev) {
    var form = ev.target.closest('[data-form]');
    if (!form) return;
    ev.preventDefault();
    var kind = form.getAttribute('data-form');

    if (kind === 'adminLogin') {
      var pass = (new FormData(form)).get('password');
      if (String(pass) !== 'safeha2026') { C.toast(t('adminWrong'), 'error'); return; }
      try { global.sessionStorage.setItem('safahastore_admin', '1'); } catch (e) { /* ignore */ }
      C.toast(t('adminDashboard'));
      renderRoute(true);
      return;
    }
    if (kind === 'adminAdd') {
      var fd = new FormData(form);
      var price = Number(fd.get('price'));
      if (!String(fd.get('nameAr') || '').trim() || !String(fd.get('nameEn') || '').trim() || !(price > 0) || !String(fd.get('image') || '').trim()) {
        C.toast(t('verifyFields'), 'error'); return;
      }
      var image = String(fd.get('image')).trim();
      var badge = String(fd.get('badge') || '');
      S.saveProduct({
        nameAr: String(fd.get('nameAr')).trim(),
        nameEn: String(fd.get('nameEn')).trim(),
        category: String(fd.get('category') || 'electronics'),
        price: price,
        oldPrice: Math.max(price, Number(fd.get('oldPrice')) || 0),
        stock: Math.max(0, parseInt(fd.get('stock'), 10) || 0),
        badge: badge,
        image: image,
        gallery: [image],
        rating: 4.5,
        reviews: 0,
        sold: 0,
        descAr: String(fd.get('descAr') || '').trim(),
        descEn: String(fd.get('descEn') || '').trim()
      });
      C.toast(t('adminCreated'));
      renderRoute(true);
      var addTab = app.querySelector('[data-action="adminTab"][data-tab="add"]');
      if (addTab) addTab.click();
      return;
    }
    if (kind === 'search') {
      var q = (form.querySelector('input') || {}).value || '';
      S.setSearch(q.trim());
      navigate('#/products' + (q.trim() ? '?q=' + encodeURIComponent(q.trim()) : ''));
      return;
    }
    if (kind === 'newsletter') {
      var ne = form.querySelector('input');
      if (ne && ne.value) { C.toast(t('subscribed')); form.reset(); }
      return;
    }
    if (kind === 'promo') {
      var code = (form.querySelector('[name="code"]') || {}).value || '';
      var ok = S.applyPromo(code);
      C.toast(ok ? (S.state.lang === 'ar' ? 'تم تطبيق الخصم!' : 'Promo code applied!') : (S.state.lang === 'ar' ? 'كود غير صالح' : 'Invalid promo code'), ok ? 'success' : 'error');
      renderRoute(true);
      return;
    }
    if (kind === 'contact') {
      C.toast(t('messageSent')); form.reset(); return;
    }
    if (kind === 'review') {
      C.toast(t('reviewThanks')); form.reset(); return;
    }
    if (kind === 'auth') {
      var fd = new FormData(form);
      var pass = String(fd.get('password') || '');
      if (fd.get('confirm') && pass !== String(fd.get('confirm'))) {
        C.toast(S.state.lang === 'ar' ? 'كلمتا المرور غير متطابقتين' : 'Passwords do not match', 'error');
        return;
      }
      if (!String(fd.get('email') || '').includes('@')) {
        C.toast(t('invalidEmail'), 'error'); return;
      }
      S.login({
        name: fd.get('name') || (S.state.lang === 'ar' ? 'عميل سيفا ستور' : 'SafehaStore Customer'),
        email: fd.get('email'),
        firstName: fd.get('name') || ''
      });
      C.toast(S.state.lang === 'ar' ? 'تم تسجيل الدخول بنجاح' : 'Signed in successfully');
      navigate('#/home');
      return;
    }
    if (kind === 'checkout') {
      var f = new FormData(form);
      var required = ['firstName', 'lastName', 'email', 'phone', 'address', 'governorate', 'city'];
      var invalid = false;
      required.forEach(function (k) { if (!String(f.get(k) || '').trim()) invalid = true; });
      if (!String(f.get('email') || '').includes('@')) invalid = true;
      if (!S.cartCount()) { C.toast(t('orderEmpty'), 'error'); return; }
      if (invalid) { C.toast(t('verifyFields'), 'error'); return; }
      S.state.lastOrder = {
        number: Math.floor(100000 + Math.random() * 900000),
        total: S.total(),
        payment: String(f.get('payment') === 'cod' ? t('cashOnDelivery') : f.get('payment') === 'card' ? t('creditCard') : f.get('payment') === 'vodafone' ? t('vodafoneCash') : t('paypal'))
      };
      S.clearCart();
      S.clearPromo();
      navigate('#/success');
      return;
    }
  });

  document.addEventListener('input', function (ev) {
    var target = ev.target;
    if (target.id === 'siteSearch') {
      S.setSearch(target.value.trim());
      if (parseRoute().name === 'products') refreshResults();
      return;
    }
    if (target.id === 'adminSearch') {
      var term = target.value.trim().toLowerCase();
      C_selector('[data-admin-row]').forEach(function (row) {
        row.hidden = term ? row.textContent.toLowerCase().indexOf(term) === -1 : false;
      });
      var empty = document.getElementById('adminEmpty');
      if (empty) empty.hidden = !C_selector('[data-admin-row]').every(function (r) { return r.hidden; });
      return;
    }
    if (target.getAttribute && target.getAttribute('data-filter')) {
      var key = target.getAttribute('data-filter');
      var value = target.value;
      if (key === 'sort') S.setFilters({ sort: value });
      else if (key === 'min') S.setFilters({ min: Math.max(0, Number(value) || 0) });
      else if (key === 'max') S.setFilters({ max: value === '' ? Infinity : Math.max(0, Number(value) || 0) });
      refreshResults();
    }
  });

  document.addEventListener('change', function (ev) {
    var target = ev.target;
    if (target.name === 'rating') {
      S.setFilters({ rating: Number(target.value) || 0 });
      refreshResults();
      return;
    }
    if (target.name === 'payment') {
      var demo = document.getElementById('demoCard');
      var vf = document.getElementById('vfCashCard');
      if (demo) demo.hidden = target.value !== 'card';
      if (vf) vf.hidden = target.value !== 'vodafone';
      return;
    }
    if (target.getAttribute && target.getAttribute('data-cart-qty')) {
      S.setQty(target.getAttribute('data-cart-qty'), Number(target.value));
      renderRoute(true);
    }
  });

  /* close the mobile menu instantly on touch (before the click/navigation) */
  document.addEventListener('touchstart', function (ev) {
    var menu = document.getElementById('mobileMenu');
    if (!menu || menu.hidden) return;
    var target = ev.target;
    if (menu.contains(target)) {
      if (target.closest('a, button')) closeOverlays();
    } else if (!target.closest('[data-action="toggleMobileMenu"]')) {
      closeOverlays();
    }
  }, { passive: true });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') closeOverlays();
  });

  /* ---------------- boot ---------------- */
  function boot() {
    if (!global.location.hash || global.location.hash === '#') global.location.hash = '#/home';
    renderRoute();
    updateCounts();
    global.addEventListener('hashchange', function () { renderRoute(); });

    var splash = document.getElementById('splash');
    var hidden = false;
    var replay = /[?&]intro=1/.test(global.location.search) || /[?&]intro=1/.test(global.location.hash);
    var seen = false;
    try { seen = global.localStorage.getItem('safahastore_intro_seen') === '1'; } catch (e) { /* private mode */ }
    if (!seen || replay) {
      try { global.localStorage.setItem('safahastore_intro_seen', '1'); } catch (e) { /* private mode */ }
    }
    function hide() {
      if (hidden) return;
      hidden = true;
      splash.classList.add('is-hidden');
      app.setAttribute('aria-hidden', 'false');
      setTimeout(function () { if (splash.parentNode) splash.parentNode.removeChild(splash); }, 750);
    }
    if (seen && !replay) {
      splash.classList.add('is-instant');
      hide();
    } else {
      global.addEventListener('load', function () { setTimeout(hide, 1100); });
      setTimeout(hide, 2600);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);
