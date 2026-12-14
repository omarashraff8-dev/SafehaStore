/* =========================================================
   SafehaStore — Catalog data
   All imagery is sourced from Unsplash (free to use).
   A branded SVG fallback is generated automatically if an
   image ever fails to load, so no broken image is shown.
   ========================================================= */
(function (global) {
  'use strict';

  var U = 'https://images.unsplash.com/';
  function img(id, w) {
    return U + id + '?auto=format&fit=crop&w=' + (w || 700) + '&q=80';
  }

  var CATEGORIES = [
    { key: 'electronics', ar: 'الإلكترونيات', en: 'Electronics', icon: '💻', color: '#1266D5', image: img('photo-1496181133206-80ce9b88a853', 300) },
    { key: 'mobiles', ar: 'الموبايلات', en: 'Mobiles', icon: '📱', color: '#0E9F6E', image: img('photo-1592750475338-74b7b21085ab', 300) },
    { key: 'fashion', ar: 'الأزياء', en: 'Fashion', icon: '👗', color: '#E0497A', image: img('photo-1542291026-7eec264c27ff', 300) },
    { key: 'home', ar: 'المنزل والمطبخ', en: 'Home & Kitchen', icon: '🏠', color: '#F59E0B', image: img('photo-1556911220-bff31c812dba', 300) },
    { key: 'beauty', ar: 'الجمال', en: 'Beauty', icon: '💄', color: '#8B5CF6', image: img('photo-1596462502278-27bfdc403348', 300) },
    { key: 'sports', ar: 'الرياضة', en: 'Sports', icon: '⚽', color: '#14B8A6', image: img('photo-1517836357463-d25dfeac3438', 300) },
    { key: 'gaming', ar: 'الألعاب', en: 'Gaming', icon: '🎮', color: '#6366F1', image: img('photo-1606144042614-b2417e99c4e3', 300) },
    { key: 'grocery', ar: 'البقالة', en: 'Grocery', icon: '🛒', color: '#84CC16', image: img('photo-1542838132-92c53300491e', 300) },
    { key: 'accessories', ar: 'الإكسسوارات', en: 'Accessories', icon: '🕶️', color: '#F97316', image: img('photo-1523275335684-37898b6baf30', 300) }
  ];

  var IMG = {
    phone1: 'photo-1592750475338-74b7b21085ab',
    phone2: 'photo-1511707171634-5f897ff02aa9',
    phone3: 'photo-1605236453806-6ff36851218e',
    phone4: 'photo-1580910051074-3eb694886505',
    phone5: 'photo-1610945415295-d9bbf067e59c',
    phone6: 'photo-1598327105666-5b89351aff97',
    laptop1: 'photo-1496181133206-80ce9b88a853',
    laptop2: 'photo-1517336714731-489689fd1ca8',
    laptop3: 'photo-1541807084-5c52b6b3adef',
    tv1: 'photo-1593359677879-a4bb92f829d1',
    tv2: 'photo-1461151304267-38535e780c79',
    headphones1: 'photo-1505740420928-5e560c06d30e',
    headphones2: 'photo-1546435770-a3e426bf472b',
    camera1: 'photo-1516035069371-29a1b244cc32',
    camera2: 'photo-1502920917128-1aa500764cbd',
    tablet1: 'photo-1544244015-0df4b3ffc6b0',
    speaker1: 'photo-1608043152269-423dbba4e7e1',
    watch1: 'photo-1523275335684-37898b6baf30',
    watch2: 'photo-1546868871-7041f2a55e12',
    shoe1: 'photo-1542291026-7eec264c27ff',
    shoe2: 'photo-1600185365483-26d7a4cc7519',
    shoe3: 'photo-1549298916-b41d501d3772',
    bag1: 'photo-1553062407-98eeb64c6a62',
    bag2: 'photo-1547949003-9792a18a2601',
    shirt1: 'photo-1521572163474-6864f9cf17ab',
    jacket1: 'photo-1591047139829-d91aecb6caea',
    kitchen1: 'photo-1556911220-bff31c812dba',
    coffee1: 'photo-1517668808822-9ebb02f2a0e6',
    coffee2: 'photo-1495474472287-4d71bcdd2085',
    sofa1: 'photo-1555041469-a586c61ea9bc',
    chair1: 'photo-1503602642458-232111445657',
    beauty1: 'photo-1596462502278-27bfdc403348',
    beauty2: 'photo-1522335789203-aabd1fc54bc9',
    perfume1: 'photo-1541643600914-78b084683601',
    skincare1: 'photo-1571781926291-c477ebfd024b',
    serum1: 'photo-1596755389378-c31d21fd1273',
    gym1: 'photo-1517836357463-d25dfeac3438',
    gym2: 'photo-1534438327276-14e5300c3a48',
    bike1: 'photo-1485965120184-e220f721d03e',
    ball1: 'photo-1547347298-4074fc3086f0',
    ps1: 'photo-1606144042614-b2417e99c4e3',
    gaming1: 'photo-1531525645387-7f14be1bdbbd',
    controller1: 'photo-1592840496694-26d035b52b48',
    gaming2: 'photo-1542751371-adc38448a05e',
    grocery1: 'photo-1542838132-92c53300491e',
    grocery2: 'photo-1550583724-b2692b85b150',
    grocery3: 'photo-1604908176997-125f25cc6f3d',
    grocery4: 'photo-1518843875459-f738682238a6',
    sunglasses1: 'photo-1511499767150-a48a237f0083',
    earbuds1: 'photo-1572569511254-d8f925fe2cbb',
    earbuds2: 'photo-1583394838336-acd977736f90',
    charger1: 'photo-1615529162924-f8605388461d'
  };

  var descTemplates = {
    electronics: {
      ar: 'أداء قوي وتصميم أنيق يليق بمنزلك أو مكتبك. تتميز بجودة عالية وموثوقية تدوم طويلاً مع ضمان رسمي.',
      en: 'Powerful performance and an elegant design that fits your home or office. Built with lasting quality and an official warranty.'
    },
    mobiles: {
      ar: 'هاتف ذكي بتصميم عصري وكاميرا متطورة وشاشة واضحة، يمنحك تجربة استخدام سلسة طوال اليوم.',
      en: 'A smartphone with a modern design, advanced camera and crisp display for a smooth all-day experience.'
    },
    fashion: {
      ar: 'قطعة أنيقة وعملية تناسب إطلالتك اليومية، مصنوعة من خامات مريحة بجودة عالية وتفاصيل مميزة.',
      en: 'A stylish and practical piece for your everyday look, made from comfortable, high-quality materials.'
    },
    home: {
      ar: 'ارتقِ براحة منزلك مع هذا المنتج العملي الذي يجمع بين التصميم الجميل والأداء الموثوق في الاستخدام اليومي.',
      en: 'Upgrade your home comfort with this practical product combining beautiful design and reliable daily performance.'
    },
    beauty: {
      ar: 'مجموعة جمال مختارة بعناية لتمنحك إطلالة مشرقة وثقة تدوم، بتركيبة آمنة ومناسبة لجميع أنواع البشرة.',
      en: 'A carefully selected beauty essential for a radiant look and lasting confidence, with a safe formula for all skin types.'
    },
    sports: {
      ar: 'معدات رياضية متينة تساعدك على تحقيق أهدافك، مصممة للراحة والأمان أثناء التدريب في أي مكان.',
      en: 'Durable sports gear to help you reach your goals, designed for comfort and safety during any workout.'
    },
    gaming: {
      ar: 'تجربة لعب غامرة بأداء فائق وتفاصيل واقعية، مثالية لعشاق الألعاب الذين يبحثون عن الأفضل.',
      en: 'An immersive gaming experience with outstanding performance and realistic detail, perfect for serious gamers.'
    },
    grocery: {
      ar: 'منتج غذائي مختار بعناية ليمنحك قيمة وجودة عالية لمنزلك، مع توصيل سريع وطازج.',
      en: 'A carefully chosen grocery essential delivering quality and value for your home, with fast fresh delivery.'
    },
    accessories: {
      ar: 'إكسسوار أنيق يضيف لمسة مميزة إلى إطلالتك، مصنوع بعناية ليدوم ويمنحك راحة وأناقة في آن واحد.',
      en: 'An elegant accessory that adds a distinctive touch to your look, crafted to last with comfort and style.'
    }
  };

  var products = [];
  function p(id, ar, en, cat, price, oldPrice, rating, reviews, image, badge, stock) {
    var d = descTemplates[cat];
    products.push({
      id: id, nameAr: ar, nameEn: en, category: cat,
      price: price, oldPrice: oldPrice, rating: rating, reviews: reviews,
      sold: Math.round(reviews * (2.2 + (id.length % 3))),
      image: img(image, 700),
      gallery: [img(image, 900), img(image, 900) + '&s=2', img(image, 900) + '&s=3'],
      badge: badge || '', stock: stock == null ? 12 : stock,
      descAr: d.ar, descEn: d.en,
      featured: false
    });
  }

  /* ---------------- Mobiles ---------------- */
  p('m1', 'آيفون 15 برو ماكس 256 جيجا', 'iPhone 15 Pro Max 256GB', 'mobiles', 54999, 62999, 4.9, 328, IMG.phone1, 'الأكثر مبيعاً', 8);
  p('m2', 'سامسونج جالاكسي S24 ألترا', 'Samsung Galaxy S24 Ultra', 'mobiles', 48999, 56999, 4.8, 245, IMG.phone2, 'عرض خاص', 6);
  p('m3', 'شاومي 14 برو 512 جيجا', 'Xiaomi 14 Pro 512GB', 'mobiles', 27999, 32999, 4.7, 187, IMG.phone3, '', 15);
  p('m4', 'أوبو رينو 11 برو', 'OPPO Reno 11 Pro', 'mobiles', 18999, 22999, 4.6, 132, IMG.phone4, 'جديد', 20);
  p('m5', ' realme 12 برو 5G', 'realme 12 Pro 5G', 'mobiles', 13999, 16999, 4.5, 98, IMG.phone5, 'جديد', 22);
  p('m6', 'آيفون 13 128 جيجا مجدد', 'iPhone 13 128GB (Renewed)', 'mobiles', 21999, 26999, 4.4, 176, IMG.phone6, 'توفير كبير', 11);

  /* ---------------- Electronics ---------------- */
  p('e1', 'لابتوب ماك بوك إير M3 13 بوصة', 'MacBook Air M3 13-inch', 'electronics', 42999, 48999, 4.9, 214, IMG.laptop1, 'الأكثر مبيعاً', 7);
  p('e2', 'لابتوب لينوفو آيديا باد 5', 'Lenovo IdeaPad 5 Laptop', 'electronics', 18999, 22999, 4.6, 143, IMG.laptop2, 'عرض خاص', 14);
  p('e3', 'تلفزيون سامسونج 55 بوصة 4K', 'Samsung 55" 4K Smart TV', 'electronics', 16999, 21999, 4.7, 198, IMG.tv1, 'توفير كبير', 9);
  p('e4', 'سماعات سوني WH-1000XM5', 'Sony WH-1000XM5 Headphones', 'electronics', 11999, 14999, 4.8, 276, IMG.headphones1, 'الأكثر مبيعاً', 13);
  p('e5', 'كاميرا كانون EOS R50', 'Canon EOS R50 Camera', 'electronics', 24999, 28999, 4.7, 84, IMG.camera1, 'جديد', 5);
  p('e6', 'آيباد إير 11 بوصة', 'iPad Air 11-inch', 'electronics', 23999, 27999, 4.8, 167, IMG.tablet1, 'عرض خاص', 10);
  p('e7', 'سماعة بلوتوث جي بي ال', 'JBL Bluetooth Speaker', 'electronics', 3499, 4499, 4.5, 211, IMG.speaker1, 'عرض خاص', 30);
  p('e8', 'لابتوب إل جي جرام 16 بوصة', 'LG Gram 16-inch Laptop', 'electronics', 32999, 37999, 4.6, 76, IMG.laptop3, 'جديد', 8);

  /* ---------------- Fashion ---------------- */
  p('f1', 'حذاء نايكي اير ماكس', 'Nike Air Max Sneakers', 'fashion', 4299, 5999, 4.7, 312, IMG.shoe1, 'الأكثر مبيعاً', 25);
  p('f2', 'حذاء أديداس أول ستار', 'Adidas Ultraboost', 'fashion', 3899, 5299, 4.6, 189, IMG.shoe2, 'عرض خاص', 18);
  p('f3', 'حقيبة ظهر جاك وولفskin', 'Jack Wolfskin Backpack', 'fashion', 1899, 2499, 4.5, 93, IMG.bag1, '', 40);
  p('f4', 'حقيبة يد نسائية أنيقة', 'Elegant Women Handbag', 'fashion', 2299, 3199, 4.4, 121, IMG.bag2, 'جديد', 16);
  p('f5', 'تيشيرت قطن رجالي', 'Men Cotton T-Shirt', 'fashion', 599, 899, 4.3, 87, IMG.shirt1, 'توفير كبير', 60);
  p('f6', 'جاكيت شتوي أنيق', 'Stylish Winter Jacket', 'fashion', 2799, 3999, 4.6, 74, IMG.jacket1, 'جديد', 12);

  /* ---------------- Home & Kitchen ---------------- */
  p('h1', 'ماكينة قهوة ديلونجي', 'DeLonghi Coffee Machine', 'home', 8999, 11999, 4.7, 156, IMG.coffee1, 'الأكثر مبيعاً', 11);
  p('h2', 'مجموعة أدوات مطبخ ستانلس ستيل', 'Stainless Steel Kitchen Set', 'home', 1499, 2199, 4.5, 102, IMG.kitchen1, 'عرض خاص', 28);
  p('h3', 'كنبة مودرن ثلاثية', 'Modern 3-Seater Sofa', 'home', 12999, 16999, 4.4, 61, IMG.sofa1, 'توفير كبير', 5);
  p('h4', 'كرسي مكتبي مريح', 'Ergonomic Office Chair', 'home', 3299, 4499, 4.6, 138, IMG.chair1, 'عرض خاص', 17);
  p('h5', 'ماكينة قهوة نسكافيه', 'Nescafé Coffee Maker', 'home', 1999, 2699, 4.4, 88, IMG.coffee2, '', 24);

  /* ---------------- Beauty ---------------- */
  p('b1', 'عطر شانيل نمبر 5', 'Chanel No.5 Perfume', 'beauty', 4699, 6299, 4.9, 203, IMG.perfume1, 'الأكثر مبيعاً', 9);
  p('b2', 'مجموعة مكياج احترافية', 'Professional Makeup Kit', 'beauty', 1799, 2499, 4.6, 147, IMG.beauty1, 'عرض خاص', 22);
  p('b3', 'سيروم فيتامين سي', 'Vitamin C Serum', 'beauty', 699, 999, 4.5, 231, IMG.serum1, 'توفير كبير', 45);
  p('b4', 'كريم ترطيب الوجه', 'Face Moisturizer Cream', 'beauty', 549, 799, 4.4, 119, IMG.skincare1, '', 38);
  p('b5', 'بالette ظلال العيون', 'Eyeshadow Palette', 'beauty', 899, 1299, 4.5, 95, IMG.beauty2, 'جديد', 26);

  /* ---------------- Sports ---------------- */
  p('s1', 'مكعبات أوزان رياضية 20 كجم', 'Dumbbells Set 20kg', 'sports', 2199, 2999, 4.6, 112, IMG.gym1, 'الأكثر مبيعاً', 14);
  p('s2', 'دراجة هوائية جبلية', 'Mountain Bike', 'sports', 8999, 11999, 4.7, 78, IMG.bike1, 'عرض خاص', 6);
  p('s3', 'حصيرة يوجا مريحة', 'Comfortable Yoga Mat', 'sports', 449, 699, 4.4, 164, IMG.gym2, 'توفير كبير', 50);
  p('s4', 'كرة قدم رسمية', 'Official Football', 'sports', 799, 1099, 4.5, 87, IMG.ball1, '', 30);

  /* ---------------- Gaming ---------------- */
  p('g1', 'بلايستيشن 5 سليم', 'PlayStation 5 Slim', 'gaming', 18999, 22999, 4.9, 287, IMG.ps1, 'الأكثر مبيعاً', 7);
  p('g2', 'جهاز ألعاب محمول', 'Portable Gaming Console', 'gaming', 9999, 12999, 4.6, 143, IMG.gaming1, 'جديد', 12);
  p('g3', 'يد تحكم لاسلكية', 'Wireless Game Controller', 'gaming', 1899, 2499, 4.5, 198, IMG.controller1, 'عرض خاص', 26);
  p('g4', 'كرسي ألعاب مريح', 'Gaming Chair', 'gaming', 6499, 8499, 4.7, 91, IMG.gaming2, 'توفير كبير', 8);

  /* ---------------- Grocery ---------------- */
  p('gr1', 'مجموعة بقالة أسبوعية', 'Weekly Grocery Box', 'grocery', 999, 1399, 4.5, 134, IMG.grocery1, 'توفير كبير', 40);
  p('gr2', 'حليب كامل الدسم 12 عبوة', 'Full Cream Milk 12 Pack', 'grocery', 349, 459, 4.4, 92, IMG.grocery2, 'عرض خاص', 60);
  p('gr3', 'قهوة مختصة حبوب 500جم', 'Specialty Coffee Beans 500g', 'grocery', 649, 849, 4.6, 118, IMG.grocery3, '', 33);
  p('gr4', 'تمر مجدول فاخر 1 كجم', 'Premium Medjool Dates 1kg', 'grocery', 399, 549, 4.7, 76, IMG.grocery4, 'جديد', 28);

  /* ---------------- Accessories ---------------- */
  p('a1', 'ساعة ذكية سامسونج', 'Samsung Smart Watch', 'accessories', 5999, 7999, 4.7, 183, IMG.watch1, 'الأكثر مبيعاً', 13);
  p('a2', 'نظارة شمسية بولارايزد', 'Polarized Sunglasses', 'accessories', 899, 1399, 4.4, 126, IMG.sunglasses1, 'عرض خاص', 34);
  p('a3', 'سماعات لاسلكية ترو ويرلس', 'True Wireless Earbuds', 'accessories', 1299, 1899, 4.6, 219, IMG.earbuds1, 'الأكثر مبيعاً', 27);
  p('a4', 'شاحن سريع 65 واط', '65W Fast Charger', 'accessories', 599, 899, 4.5, 141, IMG.charger1, 'توفير كبير', 48);
  p('a5', 'ساعة رجالية كلاسيكية', 'Classic Men Watch', 'accessories', 2499, 3499, 4.5, 84, IMG.watch2, 'جديد', 19);
  p('a6', 'سماعات أذن بلوتوث', 'Bluetooth Earphones', 'accessories', 749, 1099, 4.3, 103, IMG.earbuds2, '', 31);

  /* mark featured & build a real 5-image gallery per product from category siblings */
  products.forEach(function (x) { x.featured = x.badge === 'الأكثر مبيعاً'; });
  products.forEach(function (x) {
    var siblings = products.filter(function (y) { return y.category === x.category && y.id !== x.id; });
    var others = products.filter(function (y) { return y.category !== x.category; });
    var extra = siblings.concat(others).slice(0, 4).map(function (y) { return y.image; });
    x.gallery = [x.image].concat(extra);
  });

  /* short demo clips for selected products (real, playable stock video) */
  var VIDEO_BASE = 'https://videos.pexels.com/video-files/';
  var VIDEOS = {
    m1: '3255275/3255275-hd_1920_1080_25fps.mp4',
    m2: '3141207/3141207-hd_1920_1080_25fps.mp4',
    e1: '3195394/3195394-hd_1920_1080_25fps.mp4',
    e4: '3255275/3255275-hd_1920_1080_25fps.mp4',
    g1: '3141207/3141207-hd_1920_1080_25fps.mp4',
    f1: '3195394/3195394-hd_1920_1080_25fps.mp4',
    h1: '3255275/3255275-hd_1920_1080_25fps.mp4',
    b1: '3141207/3141207-hd_1920_1080_25fps.mp4'
  };
  products.forEach(function (x) {
    if (VIDEOS[x.id]) x.video = { src: VIDEO_BASE + VIDEOS[x.id], poster: x.image };
  });

  function byId(id) {
    for (var i = 0; i < products.length; i++) if (products[i].id === id) return products[i];
    return null;
  }
  function byCategory(key) {
    return products.filter(function (x) { return x.category === key; });
  }

  var HERO = [
    {
      arTitle: 'عروض الخريف وصلت 🔥', enTitle: 'Autumn Deals Are Here 🔥',
      arSub: 'خصومات تصل إلى 60% على الإلكترونيات والموبايلات',
      enSub: 'Up to 60% off electronics & mobiles',
      image: img('photo-1496181133206-80ce9b88a853', 1600), cat: 'electronics', ctaAr: 'تسوّق الإلكترونيات', ctaEn: 'Shop Electronics'
    },
    {
      arTitle: 'موبايلاتك الجديدة بأسعار لا تُفوّت', enTitle: 'Your Next Phone at an Unbeatable Price',
      arSub: 'قسّمها على 12 شهراً بدون فوائد مع توصيل مجاني',
      enSub: 'Pay in 12 interest-free instalments with free delivery',
      image: img('photo-1592750475338-74b7b21085ab', 1600), cat: 'mobiles', ctaAr: 'تسوّق الموبايلات', ctaEn: 'Shop Mobiles'
    },
    {
      arTitle: 'أناقة تبدأ من هنا ✨', enTitle: 'Style Starts Here ✨',
      arSub: 'أزياء وإكسسوارات مختارة بعناية لك لكل مناسبة',
      enSub: 'Hand-picked fashion & accessories for every occasion',
      image: img('photo-1542291026-7eec264c27ff', 1600), cat: 'fashion', ctaAr: 'تسوّق الأزياء', ctaEn: 'Shop Fashion'
    },
    {
      arTitle: 'بيتك أحلى بسعر أقل', enTitle: 'A Better Home for Less',
      arSub: 'أدوات مطبخ ومفروشات بخصومات حقيقية',
      enSub: 'Kitchen essentials & furniture at real discounts',
      image: img('photo-1556911220-bff31c812dba', 1600), cat: 'home', ctaAr: 'تسوّق المنزل', ctaEn: 'Shop Home'
    }
  ];

  var REVIEWS = [
    { nameAr: 'أحمد محمود', nameEn: 'Ahmed Mahmoud', rating: 5, ar: 'منتج ممتاز وجودته عالية جداً، التوصيل كان سريعاً والتغليف محكم. أنصح به بشدة!', en: 'Excellent product and outstanding quality. Fast delivery and secure packaging. Highly recommended!', date: '2026-11-20' },
    { nameAr: 'سارة علي', nameEn: 'Sara Ali', rating: 5, ar: 'تجربة شراء رائعة من سيفا ستور، السعر منافس والخدمة ممتازة.', en: 'Great shopping experience at SafehaStore, competitive price and excellent service.', date: '2026-11-12' },
    { nameAr: 'محمد فتحي', nameEn: 'Mohamed Fathy', rating: 4, ar: 'المنتج جيد جداً-workers يفي بالغرض، لكن التوصيل تأخر يوماً واحداً.', en: 'Very good product, but delivery was one day late.', date: '2026-10-28' }
  ];

  global.SafehaData = {
    products: products,
    categories: CATEGORIES,
    hero: HERO,
    reviews: REVIEWS,
    byId: byId,
    byCategory: byCategory,
    img: img
  };
})(window);
