/* =========================================================
   SafehaStore — central state + localStorage persistence
   ========================================================= */
(function (global) {
  'use strict';

  var PREFIX = 'safahastore_';
  var FREE_SHIPPING_THRESHOLD = 999;
  var SHIPPING_FEE = 49;

  function load(key, fallback) {
    try {
      var raw = global.localStorage.getItem(PREFIX + key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) { return fallback; }
  }
  function save(key, value) {
    try { global.localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch (e) { /* private mode */ }
  }

  var state = {
    cart: load('cart', {}),
    wishlist: load('wishlist', []),
    user: load('user', null),
    lang: load('lang', 'ar'),
    location: load('location', 'القاهرة'),
    promo: load('promo', null),
    overrides: load('overrides', {}),
    customProducts: load('customProducts', []),
    deletedProducts: load('deletedProducts', []),
    search: '',
    filters: { category: 'all', min: 0, max: Infinity, rating: 0, sort: 'featured' },
    lastOrder: null
  };

  if (!state.cart || typeof state.cart !== 'object' || Array.isArray(state.cart)) state.cart = {};
  if (!Array.isArray(state.wishlist)) state.wishlist = [];
  if (!state.overrides || typeof state.overrides !== 'object' || Array.isArray(state.overrides)) state.overrides = {};
  if (!Array.isArray(state.customProducts)) state.customProducts = [];
  if (!Array.isArray(state.deletedProducts)) state.deletedProducts = [];
  if (state.lang !== 'en') state.lang = 'ar';
  global.SafehaI18n.setLang(state.lang);

  var listeners = [];
  function subscribe(fn) { listeners.push(fn); return function () { listeners = listeners.filter(function (f) { return f !== fn; }); }; }
  function notify() { listeners.forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } }); }
  function persist() {
    save('cart', state.cart);
    save('wishlist', state.wishlist);
    save('user', state.user);
    save('lang', state.lang);
    save('location', state.location);
    save('promo', state.promo);
    save('overrides', state.overrides);
    save('customProducts', state.customProducts);
    save('deletedProducts', state.deletedProducts);
    notify();
  }

  var SEED = global.SafehaData.products;

  /* ---------- editable catalog (owner dashboard) ---------- */
  function allProducts() {
    return SEED
      .filter(function (p) { return state.deletedProducts.indexOf(p.id) === -1; })
      .map(function (p) { return Object.assign({}, p, state.overrides[p.id] || {}); })
      .concat(state.customProducts.filter(function (p) { return state.deletedProducts.indexOf(p.id) === -1; })
        .map(function (p) { return Object.assign({}, p); }));
  }
  function byId(id) {
    var list = allProducts();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function byCategory(key) {
    return allProducts().filter(function (p) { return p.category === key; });
  }
  function saveProduct(data) {
    var id = data.id;
    if (id) {
      var isSeed = SEED.some(function (p) { return p.id === id; });
      if (isSeed) { state.overrides[id] = Object.assign({}, state.overrides[id] || {}, data); persist(); return id; }
      for (var i = 0; i < state.customProducts.length; i++) {
        if (state.customProducts[i].id === id) {
          state.customProducts[i] = Object.assign({}, state.customProducts[i], data);
          persist(); return id;
        }
      }
    }
    var newId = 'c' + Date.now().toString(36);
    state.customProducts.push(Object.assign({}, data, { id: newId }));
    persist();
    return newId;
  }
  function deleteProduct(id) {
    state.deletedProducts.push(id);
    if (state.overrides[id]) delete state.overrides[id];
    state.customProducts = state.customProducts.filter(function (p) { return p.id !== id; });
    delete state.cart[id];
    state.wishlist = state.wishlist.filter(function (x) { return x !== id; });
    persist();
  }
  function resetCatalog() {
    state.overrides = {};
    state.customProducts = [];
    state.deletedProducts = [];
    persist();
  }

  function cartItems() {
    return Object.keys(state.cart).map(function (id) {
      var product = byId(id);
      return product ? { product: product, qty: state.cart[id] } : null;
    }).filter(Boolean);
  }
  function cartCount() {
    return Object.keys(state.cart).reduce(function (n, id) { return n + (state.cart[id] || 0); }, 0);
  }
  function addToCart(id, qty) {
    var product = byId(id);
    if (!product || product.stock <= 0) return false;
    qty = Math.max(1, parseInt(qty, 10) || 1);
    var next = (state.cart[id] || 0) + qty;
    if (next > product.stock) next = product.stock;
    state.cart[id] = next;
    persist();
    return true;
  }
  function setQty(id, qty) {
    var product = byId(id);
    if (!product) return;
    qty = parseInt(qty, 10) || 0;
    if (qty <= 0) { delete state.cart[id]; }
    else { state.cart[id] = Math.min(qty, product.stock); }
    persist();
  }
  function removeFromCart(id) { delete state.cart[id]; persist(); }
  function clearCart() { state.cart = {}; persist(); }

  function subtotal() {
    return cartItems().reduce(function (sum, it) { return sum + it.product.price * it.qty; }, 0);
  }
  function shipping() { return subtotal() >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE; }
  function promoAmount() { return state.promo === 'SAFEHA10' ? Math.round(subtotal() * 0.1) : 0; }
  function total() { return Math.max(0, subtotal() - promoAmount()) + shipping(); }
  function amountToFreeShipping() { return Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal()); }
  function applyPromo(code) {
    if (String(code || '').trim().toUpperCase() === 'SAFEHA10') { state.promo = 'SAFEHA10'; persist(); return true; }
    state.promo = null; persist(); return false;
  }
  function clearPromo() { state.promo = null; persist(); }

  function inWishlist(id) { return state.wishlist.indexOf(id) !== -1; }
  function toggleWishlist(id) {
    var i = state.wishlist.indexOf(id);
    if (i === -1) { state.wishlist.push(id); persist(); return true; }
    state.wishlist.splice(i, 1); persist(); return false;
  }
  function removeWishlist(id) {
    state.wishlist = state.wishlist.filter(function (x) { return x !== id; });
    persist();
  }
  function wishlistItems() {
    return state.wishlist.map(function (id) { return byId(id); }).filter(Boolean);
  }

  function login(user) { state.user = user || { name: 'عميل سيفا ستور', email: 'demo@safahastore.com' }; persist(); }
  function logout() { state.user = null; persist(); }

  function setLang(l) {
    state.lang = l === 'en' ? 'en' : 'ar';
    global.SafehaI18n.setLang(state.lang);
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    persist();
  }
  function setLocation(loc) { state.location = loc; persist(); }
  function setSearch(q) { state.search = q || ''; }
  function setFilters(next) {
    state.filters = Object.assign({}, state.filters, next);
    notify();
  }
  function resetFilters() {
    state.filters = { category: 'all', min: 0, max: Infinity, rating: 0, sort: 'featured' };
    state.search = '';
    notify();
  }

  function formatPrice(value) {
    var n = Math.round(value || 0).toLocaleString('en-US');
    return state.lang === 'ar' ? n + ' ج.م' : n + ' EGP';
  }
  function discountPct(p) {
    if (!p || !p.oldPrice || p.oldPrice <= p.price) return 0;
    return Math.round((1 - p.price / p.oldPrice) * 100);
  }

  global.SafehaStore = {
    state: state,
    FREE_SHIPPING_THRESHOLD: FREE_SHIPPING_THRESHOLD,
    subscribe: subscribe,
    allProducts: allProducts,
    byId: byId,
    byCategory: byCategory,
    saveProduct: saveProduct,
    deleteProduct: deleteProduct,
    resetCatalog: resetCatalog,
    cartItems: cartItems,
    cartCount: cartCount,
    addToCart: addToCart,
    setQty: setQty,
    removeFromCart: removeFromCart,
    clearCart: clearCart,
    subtotal: subtotal,
    shipping: shipping,
    promoAmount: promoAmount,
    applyPromo: applyPromo,
    clearPromo: clearPromo,
    total: total,
    amountToFreeShipping: amountToFreeShipping,
    inWishlist: inWishlist,
    toggleWishlist: toggleWishlist,
    removeWishlist: removeWishlist,
    wishlistItems: wishlistItems,
    login: login,
    logout: logout,
    setLang: setLang,
    setLocation: setLocation,
    setSearch: setSearch,
    setFilters: setFilters,
    resetFilters: resetFilters,
    formatPrice: formatPrice,
    discountPct: discountPct
  };
})(window);
