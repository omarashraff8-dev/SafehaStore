/* =========================================================
   SafehaStore — page renderers
   ========================================================= */
(function (global) {
  'use strict';

  var C = global.SafehaComponents;
  var S = global.SafehaStore;
  var D = global.SafehaData;
  var t = global.SafehaI18n.t;
  var e = C.esc;
  var I = C.icons;

  function shell(content, active) {
    return C.header(active) + '<main id="main">' + content + '</main>' + C.footer();
  }

  /* =========================================================
     HOME
     ========================================================= */
  function home() {
    var slideHtml = D.hero.map(function (h, i) {
      return '<div class="hero__slide' + (i === 0 ? ' is-active' : '') + '" data-slide="' + i + '">' +
        '<div class="hero__slide-bg" style="background-image:linear-gradient(' + (S.state.lang === 'ar' ? '270deg' : '90deg') + ', rgba(8,35,86,.94) 0%, rgba(18,102,213,.80) 45%, rgba(18,102,213,.15) 100%), url(' + h.image + ')"></div>' +
        '<div class="container hero__inner">' +
          '<div class="hero__copy">' +
            '<span class="hero__tag">✨ ' + e(t('heroTag')) + ' · ' + e(t('limitedTime')) + '</span>' +
            '<h1>' + e(S.state.lang === 'ar' ? h.arTitle : h.enTitle) + '</h1>' +
            '<p>' + e(S.state.lang === 'ar' ? h.arSub : h.enSub) + '</p>' +
            '<a class="btn btn--white btn--lg" href="#/products?category=' + h.cat + '" data-action="navigate" data-href="#/products?category=' + h.cat + '">' + e(t('shopNow')) + ' ' + I.arrow + '</a>' +
            '<div class="hero__trust"><span>🚚 ' + e(t('fastDeliveryBadge')) + '</span><span>↩ ' + e(t('returnBadge')) + '</span></div>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');

    var dots = D.hero.map(function (_, i) {
      return '<button class="hero__dot' + (i === 0 ? ' is-active' : '') + '" data-action="heroDot" data-index="' + i + '" aria-label="slide ' + (i + 1) + '"></button>';
    }).join('');

    var benefits = [
      { icon: I.truck, title: t('fastDelivery'), sub: t('deliveryAcrossEgypt') },
      { icon: I.shield, title: t('securePayment'), sub: t('paymentNote') },
      { icon: I.refresh, title: t('freeReturns'), sub: t('returnBadge') },
      { icon: I.headset, title: t('support'), sub: t('supportText') }
    ].map(function (b) {
      return '<div class="benefit"><span class="benefit__icon">' + b.icon + '</span><div><strong>' + e(b.title) + '</strong><p>' + e(b.sub) + '</p></div></div>';
    }).join('');

    var catCards = D.categories.map(function (c) {
      return '<a class="cat-card" href="#/products?category=' + c.key + '" data-action="navigate" data-href="#/products?category=' + c.key + '">' +
        '<div class="cat-card__img"><img src="' + c.image + '" alt="' + e(S.state.lang === 'ar' ? c.ar : c.en) + '" loading="eager" data-seed="' + c.key + '" data-label="' + e(c.en) + '" onerror="SafehaComponents.onImageError(this)" /></div>' +
        '<span class="cat-card__icon" style="background:' + c.color + '">' + c.icon + '</span>' +
        '<strong>' + e(S.state.lang === 'ar' ? c.ar : c.en) + '</strong>' +
        '<span class="cat-card__arrow">' + I.arrow + '</span>' +
      '</a>';
    }).join('');

    var best = S.allProducts().filter(function (p) { return p.badge === 'الأكثر مبيعاً'; }).slice(0, 8);
    var recommended = S.allProducts().filter(function (p) { return ['mobiles', 'electronics', 'accessories'].indexOf(p.category) !== -1; }).slice(0, 8);
    var offers = S.allProducts().slice().sort(function (a, b) { return S.discountPct(b) - S.discountPct(a); }).slice(0, 8);
    var fresh = S.allProducts().filter(function (p) { return p.badge === 'جديد'; }).slice(0, 8);
    var trending = S.allProducts().slice().sort(function (a, b) { return b.sold - a.sold; }).slice(0, 8);
    var deals = S.allProducts().filter(function (p) { return p.price < 5000 && S.discountPct(p) > 20; }).slice(0, 8);

    var promoBanners = [
      { title: S.state.lang === 'ar' ? 'خصم 60% على الإلكترونيات' : '60% OFF Electronics', sub: S.state.lang === 'ar' ? 'عروض حصرية لفترة محدودة' : 'Exclusive limited-time offers', cat: 'electronics', img: D.img('photo-1505740420928-5e560c06d30e', 900), cls: 'promo--one' },
      { title: S.state.lang === 'ar' ? 'جمالك يبدأ من هنا' : 'Your Beauty Starts Here', sub: S.state.lang === 'ar' ? 'عطور ومكياج بأفضل الأسعار' : 'Fragrance & makeup at best prices', cat: 'beauty', img: D.img('photo-1596462502278-27bfdc403348', 900), cls: 'promo--two' }
    ].map(function (b) {
      return '<a class="promo ' + b.cls + '" href="#/products?category=' + b.cat + '" data-action="navigate" data-href="#/products?category=' + b.cat + '">' +
        '<div class="promo__bg" style="background-image:url(' + b.img + ')"></div><div class="promo__content"><span>' + e(t('specialOffer')) + '</span><h3>' + e(b.title) + '</h3><p>' + e(b.sub) + '</p><strong>' + e(t('shopNow')) + ' ' + I.arrow + '</strong></div></a>';
    }).join('');

    var html = '' +
      '<section class="hero" id="hero">' +
        '<div class="hero__slides">' + slideHtml + '</div>' +
        '<button class="hero__arrow hero__arrow--prev" data-action="heroPrev" aria-label="previous">' + I.arrow + '</button>' +
        '<button class="hero__arrow hero__arrow--next" data-action="heroNext" aria-label="next">' + I.arrow + '</button>' +
        '<div class="hero__dots">' + dots + '</div>' +
      '</section>' +
      '<section class="container benefits">' + benefits + '</section>' +
      '<section class="section container"><div class="section-head"><div><span class="eyebrow">' + e(t('categoriesNav')) + '</span><h2>' + e(t('browseCategories')) + '</h2></div><a class="section-head__link" href="#/products" data-action="navigate" data-href="#/products">' + e(t('viewAll')) + ' ' + I.arrow + '</a></div><div class="cat-grid">' + catCards + '</div></section>' +
      '<section class="section section--tint"><div class="container">' + C.sectionHeading(t('bestSellers'), t('bestSellersSub'), '#/products?sort=popularity', t('viewAll')) + C.productGrid(best) + '</div></section>' +
      '<section class="section container"><div class="promo-grid">' + promoBanners + '</div></section>' +
      '<section class="section container">' + C.sectionHeading(t('recommended'), t('recommendedSub'), '#/products', t('viewAll')) + C.productGrid(recommended) + '</section>' +
      '<section class="section section--tint"><div class="container">' + C.sectionHeading(t('specialOffers'), t('specialOffersSub'), '#/products?sort=priceLowHigh', t('viewAll')) + C.productGrid(offers) + '</div></section>' +
      '<section class="section container">' + C.sectionHeading(t('newArrivals'), t('newArrivalsSub'), '#/products?sort=newest', t('viewAll')) + C.productGrid(fresh) + '</section>' +
      '<section class="section section--tint"><div class="container">' + C.sectionHeading(t('trending'), t('trendingSub'), '#/products?sort=popularity', t('viewAll')) + C.productGrid(trending) + '</div></section>' +
      '<section class="section container"><div class="deals-strip">' +
        '<div class="deals-strip__head"><div><span class="eyebrow">🔥 ' + e(t('hotDeal')) + '</span><h2>' + e(t('topDeals')) + '</h2><p>' + e(t('topDealsSub')) + '</p></div><a class="btn btn--primary" href="#/products?sort=priceLowHigh" data-action="navigate" data-href="#/products?sort=priceLowHigh">' + e(t('viewAll')) + ' ' + I.arrow + '</a></div>' +
        C.productGrid(deals) +
      '</div></section>' +
      '<section class="stats-band"><div class="container"><div><strong>50K+</strong><span>' + e(t('happyCustomers')) + '</span></div><div><strong>' + S.allProducts().length + '</strong><span>' + e(t('productsCount')) + '</span></div><div><strong>9</strong><span>' + e(t('categoriesCount')) + '</span></div><div><strong>4.8★</strong><span>' + e(t('overallRating')) + '</span></div></div></section>';

    return shell(html, 'home');
  }

  /* =========================================================
     PRODUCTS / LISTING + FILTERS
     ========================================================= */
  function filteredProducts() {
    var q = (S.state.search || '').trim().toLowerCase();
    var f = S.state.filters;
    var list = S.allProducts().filter(function (p) {
      if (q) {
        var hay = (p.nameAr + ' ' + p.nameEn + ' ' + p.category).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      if (f.category !== 'all' && p.category !== f.category) return false;
      if (p.price < f.min || p.price > f.max) return false;
      if (f.rating && p.rating < f.rating) return false;
      return true;
    });
    switch (f.sort) {
      case 'priceLowHigh': list.sort(function (a, b) { return a.price - b.price; }); break;
      case 'priceHighLow': list.sort(function (a, b) { return b.price - a.price; }); break;
      case 'popularity': list.sort(function (a, b) { return b.sold - a.sold; }); break;
      case 'topRated': list.sort(function (a, b) { return b.rating - a.rating || b.reviews - a.reviews; }); break;
      case 'newest': list.sort(function (a, b) { return (b.badge === 'جديد') - (a.badge === 'جديد') || b.id.localeCompare(a.id); }); break;
      default: list.sort(function (a, b) { return (b.badge === 'الأكثر مبيعاً') - (a.badge === 'الأكثر مبيعاً') || b.reviews - a.reviews; });
    }
    return list;
  }

  function resultsHtml() {
    var list = filteredProducts();
    var q = S.state.search;
    return '<div class="results-bar"><span>' + e(t('showing')) + ' <strong id="resultCount">' + list.length + '</strong> ' + e(t('results')) +
      (q ? ' ' + e(t('searchResults')) + ' "<b>' + e(q) + '</b>"' : '') + '</span>' +
      '<div class="results-bar__right"><label for="sortSelect">' + e(t('sortBy')) + ':</label>' +
      '<select id="sortSelect" data-filter="sort">' +
        [['featured', t('featured')], ['priceLowHigh', t('priceLowHigh')], ['priceHighLow', t('priceHighLow')], ['popularity', t('popularity')], ['topRated', t('topRated')], ['newest', t('newest')]].map(function (o) {
          return '<option value="' + o[0] + '"' + (S.state.filters.sort === o[0] ? ' selected' : '') + '>' + e(o[1]) + '</option>';
        }).join('') +
      '</select></div></div>' + C.productGrid(list);
  }

  function filterSidebar() {
    var f = S.state.filters;
    var catItems = [{ key: 'all', ar: t('all'), en: t('all') }].concat(D.categories).map(function (c) {
      var count = c.key === 'all' ? S.allProducts().length : S.byCategory(c.key).length;
      return '<button class="filter-cat' + (f.category === c.key ? ' is-active' : '') + '" data-action="filterCategory" data-category="' + c.key + '">' +
        '<span>' + (c.icon || '◈') + ' ' + e(S.state.lang === 'ar' ? c.ar : c.en) + '</span><em>' + count + '</em></button>';
    }).join('');
    var ratings = [0, 4, 3].map(function (r) {
      return '<label class="filter-radio"><input type="radio" name="rating" value="' + r + '" data-filter="rating"' + (f.rating === r ? ' checked' : '') + '/><span>' + (r ? C.stars(r, true) + ' ' + e(t('andUp')) : e(t('all'))) + '</span></label>';
    }).join('');
    return '<aside class="filters-sidebar" id="filtersSidebar">' +
      '<div class="filters-sidebar__head"><h3>' + I.filter + ' ' + e(t('filters')) + '</h3><button class="filter-close" data-action="toggleFilters">' + I.close + '</button></div>' +
      '<div class="filter-group"><h4>' + e(t('category')) + '</h4><div class="filter-cats">' + catItems + '</div></div>' +
      '<div class="filter-group"><h4>' + e(t('priceRange')) + '</h4><div class="price-inputs">' +
        '<input type="number" min="0" placeholder="' + e(t('minPrice')) + '" value="' + (f.min || '') + '" data-filter="min" />' +
        '<span>—</span>' +
        '<input type="number" min="0" placeholder="' + e(t('maxPrice')) + '" value="' + (isFinite(f.max) ? f.max : '') + '" data-filter="max" />' +
      '</div><div class="range-hint">' + e(S.formatPrice(0)) + ' — ' + e(S.formatPrice(60000)) + '</div></div>' +
      '<div class="filter-group"><h4>' + e(t('ratingFilter')) + '</h4><div class="filter-ratings">' + ratings + '</div></div>' +
      '<button class="btn btn--outline btn--block" data-action="resetFilters">' + e(t('clearAll')) + '</button>' +
    '</aside>';
  }

  function productsPage() {
    var html = shell(
      C.breadcrumb([{ label: t('allProducts') }]) +
      '<div class="container"><div class="page-head"><div><span class="eyebrow">SafehaStore</span><h1>' + e(S.state.search ? t('searchResults') + ' "' + e(S.state.search) + '"' : t('allProducts')) + '</h1><p>' + e(S.allProducts().length) + ' ' + e(t('productsCount')) + ' · ' + e(t('deliveryAcrossEgypt')) + '</p></div></div>' +
      '<div class="listing-layout">' + filterSidebar() +
        '<div class="listing-results"><button class="filter-toggle" data-action="toggleFilters">' + I.filter + ' ' + e(t('showFilters')) + '</button><div id="productResults">' + resultsHtml() + '</div></div>' +
      '</div></div>', 'products');
    return html;
  }

  /* =========================================================
     PRODUCT DETAIL
     ========================================================= */
  function productPage(id) {
    var p = S.byId(id);
    if (!p) return notFound();
    var lang = S.state.lang;
    var name = lang === 'ar' ? p.nameAr : p.nameEn;
    var cat = D.categories.filter(function (c) { return c.key === p.category; })[0];
    var disc = S.discountPct(p);
    var related = S.byCategory(p.category).filter(function (x) { return x.id !== p.id; }).slice(0, 4);
    if (related.length < 4) related = related.concat(S.allProducts().filter(function (x) { return x.category !== p.category; }).slice(0, 4 - related.length));

    var gallery = '<div class="gallery">' +
      '<div class="gallery__main" id="galleryMain"><img id="mainProductImage" src="' + p.gallery[0] + '" alt="' + e(name) + '" data-seed="' + p.id + '" data-label="' + e(name) + '" onerror="SafehaComponents.onImageError(this)" />' +
      (p.video ? '<video id="mainProductVideo" class="gallery__video" controls playsinline preload="metadata" poster="' + p.video.poster + '" hidden><source src="' + p.video.src + '" type="video/mp4" /></video>' : '') +
      (disc ? '<span class="gallery__badge">-' + disc + '% ' + e(t('off')) + '</span>' : '') + '</div>' +
      '<div class="gallery__thumbs">' + p.gallery.map(function (src, i) {
        return '<button class="thumb' + (i === 0 ? ' is-active' : '') + '" data-action="galleryThumb" data-index="' + i + '" data-src="' + src + '"><img src="' + src + '" alt="thumb ' + (i + 1) + '" data-seed="' + p.id + i + '" data-label="' + e(name) + '" onerror="SafehaComponents.onImageError(this)" /></button>';
      }).join('') + (p.video ? '<button class="thumb thumb--video" data-action="galleryThumb" data-index="video" aria-label="' + e(t('productVideo')) + '"><span class="thumb__play">▶</span><small>' + e(t('video')) + '</small></button>' : '') + '</div>' +
      (p.video ? '<div class="gallery__video-note">🎬 ' + e(t('videoDemo')) + '</div>' : '') + '</div>';

    var info = '<div class="detail-info">' +
      '<div class="detail-info__crumbs"><a href="#/products?category=' + p.category + '" data-action="navigate" data-href="#/products?category=' + p.category + '">' + e(lang === 'ar' ? cat.ar : cat.en) + '</a><span>·</span><span>' + e(p.id.toUpperCase()) + '</span></div>' +
      '<h1>' + e(name) + '</h1>' +
      '<div class="detail-info__rating">' + C.stars(p.rating) + '<strong>' + p.rating.toFixed(1) + '</strong><a href="#reviews">' + p.reviews + ' ' + e(t('reviews')) + '</a><span>·</span><span>' + p.sold + ' ' + e(t('sold')) + '</span></div>' +
      '<div class="detail-price"><strong>' + e(S.formatPrice(p.price)) + '</strong>' + (p.oldPrice > p.price ? '<del>' + e(S.formatPrice(p.oldPrice)) + '</del><span class="detail-price__off">' + e(t('save')) + ' ' + e(S.formatPrice(p.oldPrice - p.price)) + '</span>' : '') + '</div>' +
      '<p class="detail-desc">' + e(lang === 'ar' ? p.descAr : p.descEn) + '</p>' +
      '<div class="stock' + (p.stock <= 5 ? ' stock--low' : '') + '"><span class="stock__dot"></span>' + (p.stock > 0 ? e(t('inStock')) + (p.stock <= 5 ? ' · ' + e(t('lowStock')) : '') : e(t('outOfStock'))) + '</div>' +
      '<div class="qty-row"><span class="qty-row__label">' + e(t('quantity')) + '</span><div class="qty-control"><button data-action="detailQtyMinus">' + I.minus + '</button><input id="detailQty" type="number" min="1" max="' + p.stock + '" value="1" /><button data-action="detailQtyPlus">' + I.plus + '</button></div></div>' +
      '<div class="detail-actions"><button class="btn btn--primary btn--lg" data-action="addToCartDetail" data-id="' + p.id + '">' + I.cart + ' ' + e(t('addToCart')) + '</button>' +
      '<button class="btn btn--dark btn--lg" data-action="buyNowDetail" data-id="' + p.id + '">' + I.arrow + ' ' + e(t('buyNow')) + '</button>' +
      '<button class="btn btn--icon-outline" data-action="toggleWishlist" data-id="' + p.id + '" aria-label="' + e(t('addToWishlist')) + '">' + I.heart + '</button></div>' +
      '<div class="detail-delivery"><div><span>' + I.truck + '</span><div><strong>' + e(t('deliveryInfoTitle')) + '</strong><p>' + e(t('deliveryInfoText')) + '</p></div></div>' +
      '<div><span>' + I.shield + '</span><div><strong>' + e(t('securePayment')) + '</strong><p>' + e(t('paymentNote')) + '</p></div></div></div>' +
      '<div class="detail-meta"><span>' + e(t('sku')) + ': SF-' + e(p.id.toUpperCase()) + '</span><span>' + e(t('brand')) + ': SafehaStore</span><span>' + e(t('warranty')) + ': 1 ' + e(t('year')) + '</span></div>' +
      '<div class="mobile-buy-bar"><div class="mobile-buy-bar__price"><small>' + e(t('price')) + '</small><strong>' + e(S.formatPrice(p.price)) + '</strong></div>' +
        '<button class="btn btn--primary" data-action="addToCartDetail" data-id="' + p.id + '">' + I.cart + ' ' + e(t('addToCart')) + '</button>' +
        '<button class="btn btn--dark" data-action="buyNowDetail" data-id="' + p.id + '">' + e(t('buyNow')) + '</button></div>' +
    '</div>';

    var dist = [5, 4, 3, 2, 1].map(function (star) {
      var pct = star === 5 ? 72 : star === 4 ? 19 : star === 3 ? 6 : star === 2 ? 2 : 1;
      return '<div class="dist-row"><span>' + star + '★</span><div class="dist-bar"><i style="width:' + pct + '%"></i></div><em>' + pct + '%</em></div>';
    }).join('');

    var reviews = D.reviews.map(function (r) {
      return '<div class="review"><div class="review__head"><span class="avatar">' + e((lang === 'ar' ? r.nameAr : r.nameEn).charAt(0)) + '</span><div><strong>' + e(lang === 'ar' ? r.nameAr : r.nameEn) + '</strong><div>' + C.stars(r.rating, true) + '<small>' + e(r.date) + '</small></div></div><span class="review__verified">' + I.check + ' ' + e(t('verified')) + '</span></div><p>' + e(lang === 'ar' ? r.ar : r.en) + '</p></div>';
    }).join('');

    var html = shell(
      C.breadcrumb([{ label: t('allProducts'), href: '#/products' }, { label: lang === 'ar' ? cat.ar : cat.en, href: '#/products?category=' + p.category }, { label: name }]) +
      '<div class="container"><div class="detail-layout">' + gallery + info + '</div>' +
      '<section class="detail-tabs" id="reviews"><div class="detail-tabs__head"><h2>' + e(t('productDetails')) + '</h2></div>' +
      '<div class="detail-columns"><div class="detail-card"><h3>' + e(t('description')) + '</h3><p>' + e(lang === 'ar' ? p.descAr : p.descEn) + '</p><ul class="feature-list"><li>' + e(t('qualityProducts')) + '</li><li>' + e(t('fastDelivery')) + '</li><li>' + e(t('freeReturns')) + '</li></ul></div>' +
      '<div class="detail-card"><h3>' + e(t('specifications')) + '</h3><table class="spec-table"><tr><td>' + e(t('sku')) + '</td><td>SF-' + e(p.id.toUpperCase()) + '</td></tr><tr><td>' + e(t('category')) + '</td><td>' + e(lang === 'ar' ? cat.ar : cat.en) + '</td></tr><tr><td>' + e(t('brand')) + '</td><td>SafehaStore</td></tr><tr><td>' + e(t('warranty')) + '</td><td>1 ' + e(t('year')) + '</td></tr><tr><td>' + e(t('rating')) + '</td><td>' + p.rating.toFixed(1) + ' / 5</td></tr></table></div></div>' +
      '<div class="reviews-section"><div class="reviews-summary"><div class="reviews-score"><strong>' + p.rating.toFixed(1) + '</strong>' + C.stars(p.rating) + '<span>' + p.reviews + ' ' + e(t('reviews')) + '</span></div><div class="reviews-dist">' + dist + '</div></div>' +
      '<div class="reviews-list">' + reviews + '</div>' +
      '<form class="review-form" data-form="review"><h3>' + e(t('writeReview')) + '</h3><div class="review-form__row"><label>' + e(t('yourRating')) + '<select name="rating"><option value="5">5 ★</option><option value="4">4 ★</option><option value="3">3 ★</option><option value="2">2 ★</option><option value="1">1 ★</option></select></label></div><textarea name="text" required placeholder="' + e(t('reviewPlaceholder')) + '"></textarea><button class="btn btn--primary" type="submit">' + e(t('submitReview')) + '</button></form>' +
      '</div></section>' +
      '<section class="section">' + C.sectionHeading(t('relatedProducts'), '', '#/products?category=' + p.category, t('viewAll')) + C.productGrid(related) + '</section>' +
      '</div>', 'products');
    return html;
  }

  /* =========================================================
     CART
     ========================================================= */
  function cartPage() {
    var items = S.cartItems();
    if (!items.length) {
      return shell(C.breadcrumb([{ label: t('cart') }]) +
        '<div class="container"><div class="empty-state empty-state--page"><div class="empty-state__icon">🛒</div><h1>' + e(t('cartEmpty')) + '</h1><p>' + e(t('cartEmptyMsg')) + '</p><a class="btn btn--primary btn--lg" href="#/products" data-action="navigate" data-href="#/products">' + e(t('continueShopping')) + ' ' + I.arrow + '</a></div></div>', 'cart');
    }
    var rows = items.map(function (it) {
      var p = it.product;
      var name = S.state.lang === 'ar' ? p.nameAr : p.nameEn;
      return '<div class="cart-row" data-product-id="' + p.id + '">' +
        '<a class="cart-row__img" href="#/product/' + p.id + '" data-action="navigate" data-href="#/product/' + p.id + '"><img src="' + p.image + '" alt="' + e(name) + '" data-seed="' + p.id + '" data-label="' + e(name) + '" onerror="SafehaComponents.onImageError(this)" /></a>' +
        '<div class="cart-row__info"><a href="#/product/' + p.id + '" data-action="navigate" data-href="#/product/' + p.id + '">' + e(name) + '</a><span>' + e(S.state.lang === 'ar' ? D.categories.filter(function (c) { return c.key === p.category; })[0].ar : D.categories.filter(function (c) { return c.key === p.category; })[0].en) + '</span><span class="cart-row__stock">' + e(t('inStock')) + '</span></div>' +
        '<strong class="cart-row__price">' + e(S.formatPrice(p.price)) + '</strong>' +
        '<div class="qty-control"><button data-action="cartMinus" data-id="' + p.id + '" aria-label="' + e(t('decrease')) + '">' + I.minus + '</button><input type="number" min="1" max="' + p.stock + '" value="' + it.qty + '" data-cart-qty="' + p.id + '" /><button data-action="cartPlus" data-id="' + p.id + '" aria-label="' + e(t('increase')) + '">' + I.plus + '</button></div>' +
        '<strong class="cart-row__total">' + e(S.formatPrice(p.price * it.qty)) + '</strong>' +
        '<button class="remove-btn" data-action="removeFromCart" data-id="' + p.id + '" aria-label="' + e(t('remove')) + '">' + I.trash + '</button>' +
      '</div>';
    }).join('');

    return shell(C.breadcrumb([{ label: t('cart') }]) +
      '<div class="container"><div class="page-head"><div><span class="eyebrow">SafehaStore</span><h1>' + e(t('cart')) + '</h1><p>' + S.cartCount() + ' ' + e(t('items')) + '</p></div><button class="text-btn" data-action="clearCart">' + e(t('clearCart')) + '</button></div>' +
      '<div class="cart-layout"><div class="cart-list"><div class="cart-list__head"><span>' + e(t('productDetails')) + '</span><span>' + e(t('price')) + '</span><span>' + e(t('quantity')) + '</span><span>' + e(t('total')) + '</span><span></span></div>' + rows + '</div>' +
      '<aside class="summary">' + summaryCard(true) + '</aside></div></div>', 'cart');
  }

  function summaryCard(withPromo) {
    var sub = S.subtotal();
    var disc = S.promoAmount ? S.promoAmount() : 0;
    var ship = S.shipping();
    var free = S.amountToFreeShipping();
    return '<div class="summary__card"><h3>' + e(t('orderSummary')) + '</h3>' +
      '<div class="summary__line"><span>' + e(t('subtotal')) + ' (' + S.cartCount() + ' ' + e(t('items')) + ')</span><strong>' + e(S.formatPrice(sub)) + '</strong></div>' +
      (disc ? '<div class="summary__line summary__line--green"><span>' + e(t('discount')) + ' (SAFEHA10)</span><strong>- ' + e(S.formatPrice(disc)) + '</strong></div>' : '') +
      '<div class="summary__line"><span>' + e(t('shipping')) + '</span><strong>' + (ship === 0 ? '<em class="free-text">' + e(t('free')) + '</em>' : e(S.formatPrice(ship))) + '</strong></div>' +
      (withPromo ? '<form class="promo-form" data-form="promo"><input name="code" placeholder="' + e(t('promoCode')) + '" value="' + (S.state.promo || '') + '" /><button type="submit">' + e(t('apply')) + '</button></form>' +
        '<p class="promo-hint">💡 ' + e(S.state.lang === 'ar' ? 'استخدم الكود SAFEHA10 لخصم 10%' : 'Use code SAFEHA10 for 10% off') + '</p>' : '') +
      (free > 0 ? '<div class="free-ship"><div class="free-ship__bar"><i style="width:' + Math.min(100, (sub / S.FREE_SHIPPING_THRESHOLD) * 100) + '%"></i></div><span>' + e(t('freeShippingProgress', { x: S.formatPrice(free) })) + '</span></div>' : '<div class="free-ship free-ship--done">🎉 ' + e(t('youUnlockedFreeShipping')) + '</div>') +
      '<div class="summary__total"><span>' + e(t('total')) + '</span><strong>' + e(S.formatPrice(S.total())) + '</strong></div>' +
      '<a class="btn btn--primary btn--lg btn--block" href="#/checkout" data-action="navigate" data-href="#/checkout">' + e(t('proceedCheckout')) + ' ' + I.arrow + '</a>' +
      '<div class="summary__secure">' + I.shield + ' ' + e(t('secureCheckout')) + '</div>' +
    '</div>';
  }

  /* =========================================================
     CHECKOUT
     ========================================================= */
  function checkoutPage() {
    if (S.state.lastOrder && global.location.hash.indexOf('#/success') !== -1) return successPage();
    var items = S.cartItems();
    if (!items.length) {
      return shell(C.breadcrumb([{ label: t('checkout') }]) +
        '<div class="container"><div class="empty-state empty-state--page"><div class="empty-state__icon">🧾</div><h1>' + e(t('cartEmpty')) + '</h1><p>' + e(t('cartEmptyMsg')) + '</p><a class="btn btn--primary btn--lg" href="#/products" data-action="navigate" data-href="#/products">' + e(t('continueShopping')) + '</a></div></div>', 'checkout');
    }
    var u = S.state.user || {};
    var governorates = S.state.lang === 'ar'
      ? ['القاهرة', 'الجيزة', 'الإسكندرية', 'المنصورة', 'طنطا', 'أسيوط', 'الإسماعيلية', 'السويس', 'بورسعيد', 'أسوان']
      : ['Cairo', 'Giza', 'Alexandria', 'Mansoura', 'Tanta', 'Assiut', 'Ismailia', 'Suez', 'Port Said', 'Aswan'];
    var cities = S.state.lang === 'ar' ? ['القاهرة', 'الجيزة', 'الإسكندرية', 'المنصورة', 'طنطا'] : ['Cairo', 'Giza', 'Alexandria', 'Mansoura', 'Tanta'];

    var form = '<form class="checkout-form" data-form="checkout" novalidate>' +
      '<section class="checkout-card"><div class="checkout-card__head"><span>1</span><h2>' + e(t('customerInfo')) + '</h2></div>' +
      '<div class="form-grid">' +
        field(t('firstName'), 'firstName', 'text', (u.firstName || ''), true) +
        field(t('lastName'), 'lastName', 'text', (u.lastName || ''), true) +
        field(t('email'), 'email', 'email', (u.email || ''), true) +
        field(t('phone'), 'phone', 'tel', '', true, '01xxxxxxxxx') +
      '</div></section>' +
      '<section class="checkout-card"><div class="checkout-card__head"><span>2</span><h2>' + e(t('shippingAddress')) + '</h2></div>' +
      '<div class="form-grid">' +
        '<label class="field field--full">' + e(t('address')) + '<input name="address" type="text" required placeholder="' + e(S.state.lang === 'ar' ? 'شارع، رقم المنزل، الحي' : 'Street, building no., district') + '" /></label>' +
        '<label class="field">' + e(t('governorate')) + '<select name="governorate" required>' + governorates.map(function (v) { return '<option value="' + e(v) + '">' + e(v) + '</option>'; }).join('') + '</select></label>' +
        '<label class="field">' + e(t('city')) + '<select name="city" required>' + cities.map(function (v) { return '<option value="' + e(v) + '">' + e(v) + '</option>'; }).join('') + '</select></label>' +
        field(t('postalCode'), 'postalCode', 'text', '', false) +
        '<label class="field">' + e(t('notes')) + '<input name="notes" type="text" /></label>' +
      '</div></section>' +
      '<section class="checkout-card"><div class="checkout-card__head"><span>3</span><h2>' + e(t('paymentMethod')) + '</h2></div>' +
      '<div class="payment-options">' +
        '<label class="payment-option"><input type="radio" name="payment" value="cod" checked /><span class="radio-ui"></span><span class="payment-option__icon">💵</span><span><strong>' + e(t('cashOnDelivery')) + '</strong><small>' + e(t('paymentNote')) + '</small></span></label>' +
        '<label class="payment-option"><input type="radio" name="payment" value="card" /><span class="radio-ui"></span><span class="payment-option__icon">💳</span><span><strong>' + e(t('creditCard')) + '</strong><small>' + e(t('demoCard')) + '</small></span></label>' +
        '<label class="payment-option"><input type="radio" name="payment" value="paypal" /><span class="radio-ui"></span><span class="payment-option__icon">🅿</span><span><strong>' + e(t('paypal')) + '</strong><small>' + e(t('demoPayment')) + '</small></span></label>' +
        '<label class="payment-option"><input type="radio" name="payment" value="vodafone" /><span class="radio-ui"></span><span class="payment-option__icon payment-option__icon--vf">V</span><span><strong>' + e(t('vodafoneCash')) + '</strong><small>' + e(t('vodafoneNote')) + '</small></span></label>' +
      '</div>' +
      '<div class="demo-card" id="demoCard" hidden><div class="form-grid">' + field(t('cardNumber'), 'cardNumber', 'text', '4242 4242 4242 4242', false) + field(t('expiry'), 'expiry', 'text', '12/28', false) + field(t('cvv'), 'cvv', 'text', '123', false) + '</div><p>🔒 ' + e(t('demoPayment')) + '</p></div>' +
      '<div class="demo-card" id="vfCashCard" hidden><div class="form-grid">' + field(t('vodafoneNumber'), 'vfNumber', 'tel', '01012345678', false) + '</div><p>📲 ' + e(t('vodafoneNote')) + '</p></div>' +
      '</section>' +
      '<button class="btn btn--primary btn--lg btn--block checkout-submit" type="submit">' + e(t('placeOrder')) + ' · ' + e(S.formatPrice(S.total())) + '</button>' +
    '</form>';

    var orderItems = items.map(function (it) {
      var name = S.state.lang === 'ar' ? it.product.nameAr : it.product.nameEn;
      return '<div class="mini-item"><img src="' + it.product.image + '" alt="' + e(name) + '" data-seed="' + it.product.id + '" data-label="' + e(name) + '" onerror="SafehaComponents.onImageError(this)" /><div><strong>' + e(name) + '</strong><span>× ' + it.qty + '</span></div><b>' + e(S.formatPrice(it.product.price * it.qty)) + '</b></div>';
    }).join('');

    return shell(C.breadcrumb([{ label: t('cart'), href: '#/cart' }, { label: t('checkout') }]) +
      '<div class="container"><div class="page-head"><div><span class="eyebrow">🔒 ' + e(t('secureCheckout')) + '</span><h1>' + e(t('checkout')) + '</h1></div></div>' +
      '<div class="checkout-layout"><div>' + form + '</div><aside class="summary"><div class="summary__card"><h3>' + e(t('orderSummary')) + '</h3><div class="mini-items">' + orderItems + '</div>' + summaryCard(false) + '</div></aside></div></div>', 'checkout');
  }

  function field(label, name, type, value, required, placeholder) {
    return '<label class="field' + (name === 'address' ? ' field--full' : '') + '">' + e(label) + '<input name="' + name + '" type="' + type + '" value="' + e(value || '') + '"' + (required ? ' required' : '') + (placeholder ? ' placeholder="' + e(placeholder) + '"' : '') + ' /></label>';
  }

  function successPage() {
    var o = S.state.lastOrder;
    return shell('<div class="container"><div class="success"><div class="success__icon">' + I.check + '</div><h1>' + e(t('thankYou')) + '!</h1><h2>' + e(t('orderPlacedTitle')) + '</h2><p>' + e(t('orderPlacedMsg')) + '</p>' +
      '<div class="success__card"><div><span>' + e(t('orderNumber')) + '</span><strong>#' + e(o.number) + '</strong></div><div><span>' + e(t('total')) + '</span><strong>' + e(S.formatPrice(o.total)) + '</strong></div><div><span>' + e(t('paymentMethodLabel')) + '</span><strong>' + e(o.payment) + '</strong></div><div><span>' + e(t('estimatedArrival')) + '</span><strong>' + e(t('days')) + ' 2–5</strong></div></div>' +
      '<div class="success__actions"><a class="btn btn--primary btn--lg" href="#/home" data-action="navigate" data-href="#/home">' + e(t('backHome')) + '</a><a class="btn btn--outline btn--lg" href="#/products" data-action="navigate" data-href="#/products">' + e(t('continueShopping')) + '</a></div></div></div>', 'home');
  }

  /* =========================================================
     WISHLIST
     ========================================================= */
  function wishlistPage() {
    var items = S.wishlistItems();
    var body = items.length
      ? '<p class="page-sub">' + items.length + ' ' + e(t('items')) + '</p><div class="wish-grid">' + items.map(function (p) {
          return '<div class="wish-item">' + C.productCard(p) + '<button class="wish-remove" data-action="removeWishlist" data-id="' + p.id + '">' + I.trash + ' ' + e(t('remove')) + '</button></div>';
        }).join('') + '</div>'
      : '<div class="empty-state empty-state--page"><div class="empty-state__icon">💙</div><h1>' + e(t('wishlistEmpty')) + '</h1><p>' + e(t('wishlistEmptyMsg')) + '</p><a class="btn btn--primary btn--lg" href="#/products" data-action="navigate" data-href="#/products">' + e(t('continueShopping')) + ' ' + I.arrow + '</a></div>';
    return shell(C.breadcrumb([{ label: t('wishlist') }]) + '<div class="container"><div class="page-head"><div><span class="eyebrow">SafehaStore</span><h1>' + e(t('wishlist')) + '</h1></div></div>' + body + '</div>', 'wishlist');
  }

  /* =========================================================
     LOGIN / REGISTER
     ========================================================= */
  function loginPage(mode) {
    var reg = mode === 'register';
    var form = '<form class="auth-form" data-form="auth" data-mode="' + (reg ? 'register' : 'login') + '">' +
      (reg ? '<label class="field">' + e(t('fullName')) + '<input name="name" type="text" required /></label>' : '') +
      '<label class="field">' + e(t('email')) + '<input name="email" type="email" required placeholder="name@example.com" /></label>' +
      '<label class="field">' + e(t('password')) + '<input name="password" type="password" required minlength="4" placeholder="••••••••" /></label>' +
      (reg ? '<label class="field">' + e(t('confirmPassword')) + '<input name="confirm" type="password" required minlength="4" /></label>' : '') +
      '<label class="checkline"><input type="checkbox" name="remember" checked /> ' + e(t('rememberMe')) + '</label>' +
      '<button class="btn btn--primary btn--lg btn--block" type="submit">' + e(reg ? t('register') : t('signIn')) + '</button>' +
      '<p class="auth-hint">ℹ️ ' + e(t('demoHint')) + '</p>' +
    '</form>';
    return shell('<div class="auth-wrap"><div class="auth-visual"><div class="auth-visual__glow"></div>' + C.brand() + '<h2>' + e(t('welcome')) + ' SafehaStore</h2><p>' + e(t('footerAbout')) + '</p><div class="auth-visual__features"><span>✓ ' + e(t('fastDelivery')) + '</span><span>✓ ' + e(t('securePayment')) + '</span><span>✓ ' + e(t('freeReturns')) + '</span></div></div>' +
      '<div class="auth-panel"><div class="auth-tabs"><a href="#/login" data-action="navigate" data-href="#/login" class="' + (!reg ? 'is-active' : '') + '">' + e(t('signIn')) + '</a><a href="#/register" data-action="navigate" data-href="#/register" class="' + (reg ? 'is-active' : '') + '">' + e(t('signUp')) + '</a></div>' +
      '<h1>' + e(reg ? t('registerTitle') : t('loginTitle')) + '</h1><p class="auth-sub">' + e(reg ? t('registerSubtitle') : t('loginSubtitle')) + '</p>' + form +
      '<p class="auth-switch">' + e(reg ? t('alreadyAccount') : t('noAccount')) + ' <a href="#/' + (reg ? 'login' : 'register') + '" data-action="navigate" data-href="#/' + (reg ? 'login' : 'register') + '">' + e(reg ? t('signIn') : t('register')) + '</a></p></div></div>', reg ? 'login' : 'login');
  }

  /* =========================================================
     OWNER DASHBOARD
     ========================================================= */
  function adminUnlocked() {
    try { return global.sessionStorage.getItem('safahastore_admin') === '1'; } catch (e) { return false; }
  }
  function adminLoginHtml() {
    return shell('<div class="admin-login"><form class="auth-form admin-login__card" data-form="adminLogin">' +
      '<span class="admin-login__icon">🔐</span><h1>' + e(t('adminLogin')) + '</h1><p>' + e(t('adminSubtitle')) + '</p>' +
      '<label class="field">' + e(t('adminPassword')) + '<input name="password" type="password" required autocomplete="current-password" /></label>' +
      '<button class="btn btn--primary btn--lg btn--block" type="submit">' + e(t('signIn')) + '</button>' +
      '<p class="auth-hint">ℹ️ ' + e(t('adminHint')) + '</p>' +
      '<a class="text-btn" href="#/home" data-action="navigate" data-href="#/home" style="text-align:center">' + e(t('backHome')) + '</a>' +
      '</form></div>', 'admin');
  }
  function adminPage() {
    if (!adminUnlocked()) return adminLoginHtml();
    var list = S.allProducts();
    var discounted = list.filter(function (p) { return S.discountPct(p) > 0; }).length;
    var lowStock = list.filter(function (p) { return p.stock <= 5; }).length;
    var cats = D.categories.map(function (c) {
      return '<option value="' + c.key + '">' + e(S.state.lang === 'ar' ? c.ar : c.en) + '</option>';
    }).join('');
    var badges = [['', t('adminBadgeNone')], ['الأكثر مبيعاً', t('bestSellers')], ['عرض خاص', t('specialOffer')], ['جديد', t('new')], ['توفير كبير', t('hotDeal')]].map(function (b) {
      return '<option value="' + e(b[0]) + '"' + (b[0] === '' ? ' selected' : '') + '>' + e(b[1]) + '</option>';
    }).join('');

    var rows = list.map(function (p) {
      var name = S.state.lang === 'ar' ? p.nameAr : p.nameEn;
      var cat = D.categories.filter(function (c) { return c.key === p.category; })[0];
      return '<tr data-admin-row="' + p.id + '">' +
        '<td><div class="admin-product"><img src="' + p.image + '" alt="' + e(name) + '" data-seed="' + p.id + '" data-label="' + e(name) + '" onerror="SafehaComponents.onImageError(this)" /><div><strong>' + e(name) + '</strong><small>' + e(p.id) + (p.video ? ' · ▶ ' + e(t('video')) : '') + '</small></div></div></td>' +
        '<td>' + e(S.state.lang === 'ar' ? (cat ? cat.ar : '') : (cat ? cat.en : '')) + '</td>' +
        '<td><input class="admin-input" data-field="price" type="number" min="0" value="' + p.price + '" /></td>' +
        '<td><input class="admin-input" data-field="oldPrice" type="number" min="0" value="' + (p.oldPrice || p.price) + '" /></td>' +
        '<td><input class="admin-input admin-input--sm" data-field="stock" type="number" min="0" value="' + p.stock + '" /></td>' +
        '<td><span class="admin-discount">' + (S.discountPct(p) ? '-' + S.discountPct(p) + '%' : '—') + '</span></td>' +
        '<td><div class="admin-tools"><input class="admin-input admin-input--sm" data-field="pct" type="number" min="1" max="90" placeholder="%" /><button class="admin-mini" data-action="adminDiscount" data-id="' + p.id + '">' + e(t('adminApplyDiscount')) + '</button></div></td>' +
        '<td><div class="admin-tools"><button class="admin-mini admin-mini--save" data-action="adminSaveRow" data-id="' + p.id + '">' + e(t('adminSave')) + '</button><button class="admin-mini admin-mini--delete" data-action="adminDelete" data-id="' + p.id + '">' + e(t('adminDelete')) + '</button></div></td>' +
      '</tr>';
    }).join('');

    var addForm = '<form class="admin-form" data-form="adminAdd">' +
      '<div class="form-grid">' +
        '<label class="field">' + e(t('adminNameAr')) + '<input name="nameAr" type="text" required /></label>' +
        '<label class="field">' + e(t('adminNameEn')) + '<input name="nameEn" type="text" required /></label>' +
        '<label class="field">' + e(t('adminCategory')) + '<select name="category" required>' + cats + '</select></label>' +
        '<label class="field">' + e(t('adminBadge')) + '<select name="badge">' + badges + '</select></label>' +
        '<label class="field">' + e(t('adminPrice')) + '<input name="price" type="number" min="1" required /></label>' +
        '<label class="field">' + e(t('adminOldPrice')) + '<input name="oldPrice" type="number" min="0" /></label>' +
        '<label class="field">' + e(t('adminStock')) + '<input name="stock" type="number" min="0" value="10" /></label>' +
        '<label class="field">' + e(t('adminImageUrl')) + '<input name="image" type="url" required placeholder="https://images.unsplash.com/..." /></label>' +
        '<label class="field field--full">' + e(t('adminDescAr')) + '<input name="descAr" type="text" /></label>' +
        '<label class="field field--full">' + e(t('adminDescEn')) + '<input name="descEn" type="text" /></label>' +
      '</div><button class="btn btn--primary btn--lg" type="submit">' + I.plus + ' ' + e(t('adminCreate')) + '</button></form>';

    return shell(C.breadcrumb([{ label: t('adminDashboard') }]) +
      '<div class="container"><div class="page-head"><div><span class="eyebrow">SafehaStore · Owner</span><h1>' + e(t('adminTitle')) + '</h1><p>' + e(t('adminSubtitle')) + '</p></div>' +
      '<button class="btn btn--outline" data-action="adminLogout">' + e(t('adminLogout')) + '</button></div>' +
      '<div class="admin-stats">' +
        '<div class="admin-stat"><strong>' + list.length + '</strong><span>' + e(t('adminTotalProducts')) + '</span></div>' +
        '<div class="admin-stat"><strong>' + discounted + '</strong><span>' + e(t('adminDiscounted')) + '</span></div>' +
        '<div class="admin-stat"><strong>' + lowStock + '</strong><span>' + e(t('adminLowStock')) + '</span></div>' +
        '<div class="admin-stat"><strong>' + S.state.customProducts.length + '</strong><span>' + e(t('adminCustomProducts')) + '</span></div>' +
      '</div>' +
      '<div class="admin-tabs"><button class="admin-tab is-active" data-action="adminTab" data-tab="list">' + e(t('adminAllProducts')) + '</button><button class="admin-tab" data-action="adminTab" data-tab="add">' + e(t('adminAddProduct')) + '</button></div>' +
      '<div class="admin-panel" data-panel="list">' +
        '<div class="admin-bar"><input id="adminSearch" type="search" placeholder="' + e(t('adminSearchProducts')) + '" /><button class="text-btn" data-action="adminReset">' + e(t('adminReset')) + '</button></div>' +
        '<p class="admin-note">ℹ️ ' + e(t('adminEditInline')) + ' · ' + e(t('adminDemoNote')) + '</p>' +
        '<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>' + e(t('adminProduct')) + '</th><th>' + e(t('adminCategory')) + '</th><th>' + e(t('adminPrice')) + '</th><th>' + e(t('adminOldPrice')) + '</th><th>' + e(t('adminStock')) + '</th><th>' + e(t('adminDiscount')) + '</th><th>' + e(t('adminDiscountHint')) + '</th><th>' + e(t('adminActions')) + '</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
        '<p class="admin-empty" id="adminEmpty" hidden>' + e(t('adminNoProducts')) + '</p>' +
      '</div>' +
      '<div class="admin-panel" data-panel="add" hidden><div class="admin-add-card"><h2>' + e(t('adminAddNew')) + '</h2>' + addForm + '</div></div>' +
      '</div>', 'admin');
  }

  /* =========================================================
     ACCOUNT
     ========================================================= */
  function accountPage() {
    var u = S.state.user;
    if (!u) return loginPage('login');
    return shell(C.breadcrumb([{ label: t('account') }]) +
      '<div class="container"><div class="page-head"><div><span class="eyebrow">SafehaStore</span><h1>' + e(t('welcome')) + '، ' + e(u.name || '') + '</h1><p>' + e(u.email || '') + '</p></div><button class="btn btn--outline" data-action="logout">' + e(t('logout')) + '</button></div>' +
      '<div class="account-grid">' +
        '<a class="account-tile" href="#/wishlist" data-action="navigate" data-href="#/wishlist"><span>💙</span><strong>' + e(t('wishlist')) + '</strong><small>' + S.state.wishlist.length + ' ' + e(t('items')) + '</small></a>' +
        '<a class="account-tile" href="#/cart" data-action="navigate" data-href="#/cart"><span>🛒</span><strong>' + e(t('cart')) + '</strong><small>' + S.cartCount() + ' ' + e(t('items')) + '</small></a>' +
        '<a class="account-tile" href="#/products" data-action="navigate" data-href="#/products"><span>📦</span><strong>' + e(t('allProducts')) + '</strong><small>' + S.allProducts().length + ' ' + e(t('productsCount')) + '</small></a>' +
        '<a class="account-tile" href="#/contact" data-action="navigate" data-href="#/contact"><span>🎧</span><strong>' + e(t('contactUs')) + '</strong><small>' + e(t('support')) + '</small></a>' +
        '<a class="account-tile" href="#/admin" data-action="navigate" data-href="#/admin"><span>⚙️</span><strong>' + e(t('adminDashboard')) + '</strong><small>' + e(t('adminSubtitle')) + '</small></a>' +
      '</div></div>', 'login');
  }

  /* =========================================================
     CONTACT
     ========================================================= */
  function contactPage() {
    return shell(C.breadcrumb([{ label: t('contactUs') }]) +
      '<div class="container"><div class="page-head page-head--center"><span class="eyebrow">SafehaStore</span><h1>' + e(t('contactTitle')) + '</h1><p>' + e(t('contactSubtitle')) + '</p></div>' +
      '<div class="contact-layout"><div class="contact-cards">' +
      contactCard('📧', t('ourEmail'), 'support@safahastore.com') +
      contactCard('📞', t('ourPhone'), '19000') +
      contactCard('📍', t('ourAddress'), S.state.lang === 'ar' ? 'شارع التحرير، القاهرة، مصر' : 'Tahrir Street, Cairo, Egypt') +
      contactCard('🕐', t('workingHours'), S.state.lang === 'ar' ? 'كل يوم · 9ص – 11م' : 'Daily · 9AM – 11PM') +
      '</div>' +
      '<form class="contact-form" data-form="contact"><h2>' + e(t('sendMessage')) + '</h2><div class="form-grid">' +
      '<label class="field">' + e(t('fullName')) + '<input name="name" type="text" required /></label>' +
      '<label class="field">' + e(t('email')) + '<input name="email" type="email" required /></label></div>' +
      '<label class="field">' + e(t('subject')) + '<input name="subject" type="text" required /></label>' +
      '<label class="field">' + e(t('message')) + '<textarea name="message" rows="5" required></textarea></label>' +
      '<button class="btn btn--primary btn--lg" type="submit">' + e(t('sendMessage')) + ' ' + I.arrow + '</button></form></div>' +
      '<div class="map-card"><div class="map-card__pin">📍</div><strong>SafehaStore HQ</strong><span>' + e(t('deliveryAcrossEgypt')) + '</span></div></div>', 'contact');
  }
  function contactCard(icon, title, text) {
    return '<div class="contact-card"><span>' + icon + '</span><strong>' + e(title) + '</strong><p>' + e(text) + '</p></div>';
  }

  /* =========================================================
     ABOUT
     ========================================================= */
  function aboutPage() {
    var values = [
      { icon: I.truck, t: t('fastDelivery'), d: t('fastDeliveryText') },
      { icon: I.shield, t: t('securePayment'), d: t('securePaymentText') },
      { icon: I.check, t: t('qualityProducts'), d: t('qualityProductsText') },
      { icon: I.headset, t: t('support'), d: t('supportText') }
    ].map(function (v) {
      return '<div class="value-card"><span>' + v.icon + '</span><h3>' + e(v.t) + '</h3><p>' + e(v.d) + '</p></div>';
    }).join('');
    return shell(
      '<section class="about-hero"><div class="container"><span class="eyebrow">SafehaStore · Egypt</span><h1>' + e(t('aboutTitle')) + '</h1><p>' + e(t('aboutSubtitle')) + '</p><div class="about-hero__actions"><a class="btn btn--white btn--lg" href="#/products" data-action="navigate" data-href="#/products">' + e(t('shopNow')) + '</a><a class="btn btn--ghost btn--lg" href="#/contact" data-action="navigate" data-href="#/contact">' + e(t('contactUs')) + '</a></div></div></section>' +
      '<section class="section container"><div class="about-story"><div><span class="eyebrow">' + e(t('ourStoryTitle')) + '</span><h2>' + e(t('aboutTitle')) + '</h2><p>' + e(t('ourStory')) + '</p></div><div class="about-story__visual"><div class="about-story__circle">S</div><span class="about-story__badge">✦</span></div></div></section>' +
      '<section class="section section--tint"><div class="container">' + C.sectionHeading(t('whyUs'), '') + '<div class="values-grid">' + values + '</div></div></section>' +
      '<section class="section container"><div class="about-vision"><div><h3>' + e(t('ourVision')) + '</h3><p>' + e(t('ourStory')) + '</p></div><div><h3>' + e(t('ourMission')) + '</h3><p>' + e(t('qualityProductsText')) + ' ' + e(t('supportText')) + '</p></div></div></section>' +
      '<section class="stats-band"><div class="container"><div><strong>50K+</strong><span>' + e(t('happyCustomers')) + '</span></div><div><strong>' + S.allProducts().length + '</strong><span>' + e(t('productsCount')) + '</span></div><div><strong>9</strong><span>' + e(t('categoriesCount')) + '</span></div><div><strong>4.8★</strong><span>' + e(t('overallRating')) + '</span></div></div></section>', 'about');
  }

  function notFound() {
    return shell('<div class="container"><div class="empty-state empty-state--page"><div class="empty-state__icon">🧭</div><h1>404</h1><p>' + e(t('noResultsMsg')) + '</p><a class="btn btn--primary btn--lg" href="#/home" data-action="navigate" data-href="#/home">' + e(t('backHome')) + '</a></div></div>', 'home');
  }

  global.SafehaPages = {
    home: home,
    products: productsPage,
    product: productPage,
    cart: cartPage,
    checkout: checkoutPage,
    success: successPage,
    wishlist: wishlistPage,
    account: accountPage,
    admin: adminPage,
    adminUnlocked: adminUnlocked,
    login: loginPage,
    contact: contactPage,
    about: aboutPage,
    notFound: notFound,
    filteredProducts: filteredProducts,
    resultsHtml: resultsHtml,
    summaryCard: summaryCard
  };
})(window);
