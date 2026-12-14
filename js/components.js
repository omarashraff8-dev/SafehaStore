/* =========================================================
   SafehaStore — reusable UI components
   ========================================================= */
(function (global) {
  'use strict';

  var t = global.SafehaI18n.t;
  var S = global.SafehaStore;
  var D = global.SafehaData;

  var icons = {
    logo: '<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M18 17h28l-5 30H23l-5-30z" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M25 24a7 7 0 0 1 14 0" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L21 8H6"/><circle cx="10" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 5.6a5.2 5.2 0 0 0-7.4 0L12 7l-1.4-1.4a5.2 5.2 0 0 0-7.4 7.4L12 21l8.8-8a5.2 5.2 0 0 0 0-7.4z"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2.5 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4 6.2 20.4l1.1-6.5L2.6 9.3l6.5-.9L12 2.5z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5l-8-3z"/><path d="m9 12 2 2 4-4"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.5 9A7 7 0 0 1 18 7l2 5M18.5 15A7 7 0 0 1 6 17l-2-5"/></svg>',
    headset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><path d="M4 13h3v6H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 1-2zM20 13h-3v6h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-1-2z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4 10-10"/></svg>',
    filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };

  /* ---------- image fallback ---------- */
  function fallbackImage(seed, label) {
    var colors = ['#1266D5', '#0E9F6E', '#E0497A', '#8B5CF6', '#F59E0B', '#14B8A6', '#6366F1', '#F97316'];
    var n = 0;
    for (var i = 0; i < String(seed).length; i++) n += String(seed).charCodeAt(i);
    var c = colors[n % colors.length];
    var txt = (label || 'SafehaStore').slice(0, 2);
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c + '"/><stop offset="1" stop-color="' + c + '" stop-opacity=".55"/></linearGradient></defs>' +
      '<rect width="600" height="600" fill="url(#g)"/><circle cx="300" cy="300" r="170" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="3"/>' +
      '<text x="300" y="335" text-anchor="middle" font-family="Arial,sans-serif" font-size="150" font-weight="700" fill="#fff" fill-opacity=".9">' + txt + '</text></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  function onImageError(el) {
    if (el.dataset.fallbackApplied) return;
    el.dataset.fallbackApplied = '1';
    el.src = fallbackImage(el.dataset.seed || el.alt || 's', el.dataset.label || 'S');
  }

  /* ---------- stars ---------- */
  function stars(rating, small) {
    var pct = Math.max(0, Math.min(100, (rating / 5) * 100));
    return '<span class="stars' + (small ? ' stars--small' : '') + '" aria-label="' + rating + ' / 5">' +
      '<span class="stars__base">' + icons.star.repeat(5) + '</span>' +
      '<span class="stars__fill" style="width:' + pct + '%">' + icons.star.repeat(5) + '</span></span>';
  }

  /* ---------- brand ---------- */
  function brand() {
    return '<a class="brand" href="#/home" data-action="navigate" data-href="#/home" aria-label="SafehaStore">' +
      '<span class="brand__mark">' + icons.logo + '</span>' +
      '<span class="brand__text">Safeha<span>Store</span></span></a>';
  }

  /* ---------- header ---------- */
  var CITIES = ['القاهرة', 'الجيزة', 'الإسكندرية', 'المنصورة', 'طنطا', 'أسيوط', 'الإسماعيلية', 'السويس', 'بورسعيد'];

  function header(active) {
    var lang = S.state.lang;
    var user = S.state.user;
    var count = S.cartCount();
    var wcount = S.state.wishlist.length;

    var catLinks = D.categories.map(function (c) {
      var activeCls = (active === 'category' && S.state.filters.category === c.key) ? ' is-active' : '';
      return '<a class="cat-nav__link' + activeCls + '" href="#/products?category=' + c.key + '" data-action="navigate" data-href="#/products?category=' + c.key + '">' +
        '<span class="cat-nav__icon">' + c.icon + '</span>' + (lang === 'ar' ? c.ar : c.en) + '</a>';
    }).join('');

    return '' +
      '<div class="announce"><div class="container"><span class="announce__dot"></span>' + t('topBarText') + '</div></div>' +
      '<header class="site-header">' +
        '<div class="container header-main">' +
          '<button class="icon-btn mobile-menu-btn" data-action="toggleMobileMenu" aria-label="' + t('menu') + '">' + icons.menu + '</button>' +
          brand() +
          '<button class="location-btn" data-action="toggleLocation" aria-label="' + t('location') + '">' +
            '<span class="location-btn__icon">' + icons.pin + '</span>' +
            '<span class="location-btn__text"><small>' + t('deliverTo') + '</small><strong>' + esc(S.state.location) + '</strong></span>' +
            '<span class="location-btn__chev">' + icons.chevron + '</span>' +
          '</button>' +
          '<form class="search-box" data-form="search" role="search">' +
            '<span class="search-box__icon">' + icons.search + '</span>' +
            '<input id="siteSearch" type="search" autocomplete="off" placeholder="' + t('searchPlaceholder') + '" aria-label="' + t('search') + '" />' +
            '<button type="submit" class="search-box__btn">' + t('search') + '</button>' +
          '</form>' +
          '<div class="header-actions">' +
            '<button class="lang-btn" data-action="toggleLang" title="' + t('language') + '">' + (lang === 'ar' ? 'EN' : 'ع') + '</button>' +
            '<button class="icon-btn header-action" data-action="goWishlist" aria-label="' + t('wishlist') + '">' + icons.heart +
              '<span class="pill pill--wish' + (wcount ? '' : ' is-hidden') + '">' + wcount + '</span><span class="header-action__label">' + t('wishlist') + '</span></button>' +
            '<button class="icon-btn header-action" data-action="goCart" aria-label="' + t('cart') + '">' + icons.cart +
              '<span class="pill pill--cart' + (count ? '' : ' is-hidden') + '">' + count + '</span><span class="header-action__label">' + t('cart') + '</span></button>' +
            '<button class="icon-btn header-action" data-action="goAccount" aria-label="' + t('account') + '">' + icons.user +
              '<span class="header-action__label">' + (user ? (lang === 'ar' ? 'حسابي' : 'Account') : t('signIn')) + '</span></button>' +
          '</div>' +
        '</div>' +
        '<nav class="cat-nav" aria-label="' + t('categoriesNav') + '"><div class="container cat-nav__inner">' +
          '<a class="cat-nav__link cat-nav__link--all' + (active === 'all' ? ' is-active' : '') + '" href="#/products" data-action="navigate" data-href="#/products">' + icons.menu + t('allProducts') + '</a>' +
          catLinks +
          '<a class="cat-nav__link cat-nav__link--deals" href="#/products?sort=priceLowHigh" data-action="navigate" data-href="#/products?sort=priceLowHigh">🔥 ' + t('deals') + '</a>' +
        '</div></nav>' +
        '<div class="location-panel" id="locationPanel" hidden>' +
          '<div class="location-panel__head"><strong>' + t('deliverTo') + '</strong><button class="icon-btn" data-action="toggleLocation">' + icons.close + '</button></div>' +
          '<p>' + t('deliveryAcrossEgypt') + '</p>' +
          '<div class="location-panel__grid">' + CITIES.map(function (c) {
            return '<button class="city-chip' + (S.state.location === c ? ' is-active' : '') + '" data-action="setLocation" data-city="' + esc(c) + '">' + icons.pin + esc(c) + '</button>';
          }).join('') + '</div>' +
        '</div>' +
        '<div class="mobile-menu" id="mobileMenu" hidden>' +
          '<div class="mobile-menu__head">' + brand() + '<button class="icon-btn" data-action="toggleMobileMenu">' + icons.close + '</button></div>' +
          '<nav>' +
            '<a href="#/home" data-action="navigate" data-href="#/home">' + icons.homeSmall + t('home') + '</a>' +
            '<a href="#/products" data-action="navigate" data-href="#/products">' + icons.menu + t('allProducts') + '</a>' +
            '<a href="#/products?sort=priceLowHigh" data-action="navigate" data-href="#/products?sort=priceLowHigh">🔥 ' + t('deals') + '</a>' +
            '<a href="#/wishlist" data-action="navigate" data-href="#/wishlist">' + icons.heart + t('wishlist') + '</a>' +
            '<a href="#/cart" data-action="navigate" data-href="#/cart">' + icons.cart + t('cart') + '</a>' +
            '<a href="#/login" data-action="navigate" data-href="#/login">' + icons.user + t('account') + '</a>' +
            '<a href="#/admin" data-action="navigate" data-href="#/admin">⚙️ ' + t('adminDashboard') + '</a>' +
            '<a href="#/contact" data-action="navigate" data-href="#/contact">' + icons.headset + t('contactUs') + '</a>' +
            '<a href="#/about" data-action="navigate" data-href="#/about">' + icons.shield + t('aboutUs') + '</a>' +
          '</nav>' +
          '<div class="mobile-menu__cats"><strong>' + t('categoriesNav') + '</strong><div>' + D.categories.map(function (c) {
            return '<a href="#/products?category=' + c.key + '" data-action="navigate" data-href="#/products?category=' + c.key + '">' + c.icon + ' ' + (lang === 'ar' ? c.ar : c.en) + '</a>';
          }).join('') + '</div></div>' +
        '</div>' +
        '<div class="menu-scrim" id="menuScrim" hidden data-action="closeOverlays"></div>' +
      '</header>';
  }
  icons.homeSmall = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-6h6v6"/></svg>';

  /* ---------- breadcrumb ---------- */
  function breadcrumb(items) {
    return '<nav class="breadcrumb container" aria-label="breadcrumb">' +
      '<a href="#/home" data-action="navigate" data-href="#/home">' + t('home') + '</a>' +
      items.map(function (it) {
        return '<span class="breadcrumb__sep">/</span>' + (it.href ? '<a href="' + it.href + '" data-action="navigate" data-href="' + it.href + '">' + esc(it.label) + '</a>' : '<span>' + esc(it.label) + '</span>');
      }).join('') + '</nav>';
  }

  /* ---------- product card ---------- */
  function productCard(product) {
    var disc = S.discountPct(product);
    var lang = S.state.lang;
    var name = lang === 'ar' ? product.nameAr : product.nameEn;
    var cat = D.categories.filter(function (c) { return c.key === product.category; })[0];
    var wished = S.inWishlist(product.id);
    var badgeLabel = product.badge;
    if (lang === 'en') {
      badgeLabel = { 'الأكثر مبيعاً': 'BEST SELLER', 'عرض خاص': 'SPECIAL OFFER', 'جديد': 'NEW', 'توفير كبير': 'BIG SAVE' }[product.badge] || product.badge;
    }

    return '<article class="product-card" data-product-id="' + product.id + '">' +
      '<div class="product-card__media">' +
        '<a href="#/product/' + product.id + '" data-action="navigate" data-href="#/product/' + product.id + '">' +
          '<img src="' + product.image + '" alt="' + esc(name) + '" loading="eager" data-seed="' + product.id + '" data-label="' + esc(name) + '" onerror="SafehaComponents.onImageError(this)" />' +
        '</a>' +
        '<div class="product-card__badges">' +
          (badgeLabel ? '<span class="badge badge--primary">' + esc(badgeLabel) + '</span>' : '') +
          (disc > 0 ? '<span class="badge badge--discount">-' + disc + '% ' + esc(t('off')) + '</span>' : '') +
          (product.video ? '<span class="badge badge--video">▶ ' + esc(t('video')) + '</span>' : '') +
        '</div>' +
        '<button class="wish-btn' + (wished ? ' is-active' : '') + '" data-action="toggleWishlist" data-id="' + product.id + '" aria-label="' + t(wished ? 'removeFromWishlist' : 'addToWishlist') + '">' + icons.heart + '</button>' +
        '<button class="quick-add" data-action="addToCart" data-id="' + product.id + '">' + icons.cart + '<span>' + esc(t('addToCart')) + '</span></button>' +
      '</div>' +
      '<div class="product-card__body">' +
        '<div class="product-card__cat">' + esc(lang === 'ar' ? cat.ar : cat.en) + '</div>' +
        '<a class="product-card__title" href="#/product/' + product.id + '" data-action="navigate" data-href="#/product/' + product.id + '">' + esc(name) + '</a>' +
        '<div class="product-card__rating">' + stars(product.rating, true) + '<span>' + product.rating.toFixed(1) + '</span><em>(' + product.reviews + ')</em></div>' +
        '<div class="product-card__price">' +
          '<strong>' + esc(S.formatPrice(product.price)) + '</strong>' +
          (product.oldPrice > product.price ? '<del>' + esc(S.formatPrice(product.oldPrice)) + '</del>' : '') +
        '</div>' +
        '<div class="product-card__foot">' +
          '<span class="sold">' + esc(t('sold')) + ' ' + product.sold + '</span>' +
          '<button class="add-btn' + (product.stock <= 0 ? ' is-disabled' : '') + '" data-action="addToCart" data-id="' + product.id + '"' + (product.stock <= 0 ? ' disabled' : '') + '>' + icons.plus + '<span>' + esc(product.stock > 0 ? t('addToCart') : t('outOfStock')) + '</span></button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function productGrid(list) {
    if (!list.length) {
      return '<div class="empty-state"><div class="empty-state__icon">🔍</div><h3>' + esc(t('noResults')) + '</h3><p>' + esc(t('noResultsMsg')) + '</p><button class="btn btn--primary" data-action="resetFilters">' + esc(t('clearAll')) + '</button></div>';
    }
    return '<div class="product-grid">' + list.map(productCard).join('') + '</div>';
  }

  /* ---------- section heading ---------- */
  function sectionHeading(title, sub, href, linkLabel) {
    return '<div class="section-head">' +
      '<div><h2>' + esc(title) + '</h2>' + (sub ? '<p>' + esc(sub) + '</p>' : '') + '</div>' +
      (href ? '<a class="section-head__link" href="' + href + '" data-action="navigate" data-href="' + href + '">' + esc(linkLabel || t('viewAll')) + ' ' + icons.arrow + '</a>' : '') +
      '</div>';
  }

  /* ---------- toast ---------- */
  function toast(message, type) {
    var root = document.getElementById('toast-root');
    if (!root) return;
    var el = document.createElement('div');
    el.className = 'toast toast--' + (type || 'success');
    el.innerHTML = '<span class="toast__icon">' + (type === 'error' ? icons.close : icons.check) + '</span><span>' + esc(message) + '</span>';
    root.appendChild(el);
    while (root.children.length > 3) root.removeChild(root.firstElementChild);
    requestAnimationFrame(function () { el.classList.add('is-in'); });
    setTimeout(function () {
      el.classList.remove('is-in');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 300);
    }, 2600);
  }

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }

  /* ---------- footer ---------- */
  function footer() {
    return '<footer class="footer">' +
      '<div class="container">' +
        '<div class="newsletter">' +
          '<div class="newsletter__text"><span class="newsletter__icon">✉</span><div><h3>' + esc(t('stayUpdated')) + '</h3><p>' + esc(t('newsletterText')) + '</p></div></div>' +
          '<form class="newsletter__form" data-form="newsletter"><input type="email" required placeholder="' + esc(t('enterEmail')) + '" aria-label="' + esc(t('email')) + '" /><button class="btn btn--primary" type="submit">' + esc(t('subscribe')) + '</button></form>' +
        '</div>' +
        '<div class="footer__grid">' +
          '<div class="footer__brand">' + brand() + '<p>' + esc(t('footerAbout')) + '</p>' +
            '<div class="footer__pay"><span>VISA</span><span>Mastercard</span><span>PayPal</span><span>COD</span><span style="color:#FF6B6B">Vodafone Cash</span></div>' +
          '</div>' +
          '<div class="footer__col"><h4>' + esc(t('quickLinks')) + '</h4>' +
            '<a href="#/home" data-action="navigate" data-href="#/home">' + esc(t('home')) + '</a>' +
            '<a href="#/products" data-action="navigate" data-href="#/products">' + esc(t('allProducts')) + '</a>' +
            '<a href="#/products?sort=priceLowHigh" data-action="navigate" data-href="#/products?sort=priceLowHigh">' + esc(t('deals')) + '</a>' +
            '<a href="#/wishlist" data-action="navigate" data-href="#/wishlist">' + esc(t('wishlist')) + '</a>' +
            '<a href="#/about" data-action="navigate" data-href="#/about">' + esc(t('aboutUs')) + '</a>' +
            '<a href="#/admin" data-action="navigate" data-href="#/admin">' + esc(t('adminDashboard')) + '</a>' +
          '</div>' +
          '<div class="footer__col"><h4>' + esc(t('customerService')) + '</h4>' +
            '<a href="#/contact" data-action="navigate" data-href="#/contact">' + esc(t('contactUs')) + '</a>' +
            '<a href="#/login" data-action="navigate" data-href="#/login">' + esc(t('account')) + '</a>' +
            '<a href="#/cart" data-action="navigate" data-href="#/cart">' + esc(t('cart')) + '</a>' +
            '<a href="#/checkout" data-action="navigate" data-href="#/checkout">' + esc(t('checkout')) + '</a>' +
            '<a href="#/products?sort=topRated" data-action="navigate" data-href="#/products?sort=topRated">' + esc(t('topRated')) + '</a>' +
          '</div>' +
          '<div class="footer__col"><h4>' + esc(t('followUs')) + '</h4>' +
            '<div class="socials"><a href="#/contact" data-action="navigate" data-href="#/contact">f</a><a href="#/contact" data-action="navigate" data-href="#/contact">𝕏</a><a href="#/contact" data-action="navigate" data-href="#/contact">◎</a><a href="#/contact" data-action="navigate" data-href="#/contact">▶</a></div>' +
            '<div class="footer__contact"><span>' + icons.headset + ' 19000</span><span>' + icons.pin + ' ' + esc(S.state.location) + ', Egypt</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="footer__bottom"><span>© ' + new Date().getFullYear() + ' ' + esc(t('allRightReserved')) + '</span><span>' + esc(t('secureCheckout')) + ' 🔒</span></div>' +
      '</div>' +
    '</footer>';
  }

  global.SafehaComponents = {
    icons: icons,
    esc: esc,
    header: header,
    footer: footer,
    brand: brand,
    breadcrumb: breadcrumb,
    productCard: productCard,
    productGrid: productGrid,
    sectionHeading: sectionHeading,
    stars: stars,
    toast: toast,
    onImageError: onImageError,
    fallbackImage: fallbackImage
  };
})(window);
