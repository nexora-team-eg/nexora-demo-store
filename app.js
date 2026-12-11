/* ==========================================================
   لمسة فرح — متجر هدايا
   ========================================================== */
'use strict';

const WHATSAPP = '201124675297';
const EMAIL = 'nexorateam782@gmail.com';
const FREE_SHIP = 1500;
const CART_KEY = 'lf_cart_v1';
const ORDER_KEY = 'lf_orders_v1';
const ORDERS_API = 'https://script.google.com/macros/s/AKfycbzSoDIWCDSyjKq7Vi8mUlUHHRqj209i4rLjcfM2r_PimWPNYFaU4NQFmE-feL_2MVz2/exec';
const PENDING_KEY = 'lf_pending_v1';

const CATS = [
  { id: 'boxes',       name: 'بوكسات هدايا',  desc: 'جاهزة للإهداء',   img: '4-sabah-kheir-box.webp' },
  { id: 'flowers',     name: 'ورد وشوكولاتة', desc: 'توصيل نفس اليوم', img: '9-red-roses.webp' },
  { id: 'perfumes',    name: 'عطور وبخور',    desc: 'عود ومسك',        img: '11-oud-perfume.webp' },
  { id: 'accessories', name: 'إكسسوارات',     desc: 'فضة وساعات',      img: '14-name-necklace.webp' },
  { id: 'decor',       name: 'ديكور البيت',   desc: 'لمسة دافية',      img: '17-candle-vase.webp' }
];

const OCCASIONS = [
  { id: 'birthday', name: 'عيد ميلاد',       sub: 'بوكس وشمعات وبالونات', img: '7-birthday-box.webp' },
  { id: 'wedding',  name: 'زفاف وخطوبة',     sub: 'ورد وبوكسات فخمة',     img: '9-red-roses.webp' },
  { id: 'newborn',  name: 'مولود جديد',      sub: 'هدايا للبيبي',         img: '6-newborn-box.webp' },
  { id: 'romantic', name: 'ذكرى ورومانسية',  sub: 'ورد وشوكولاتة وعطر',   img: '10-chocolate-box.webp' }
];

const GOVS = [
  { id: 'cairo',  name: 'القاهرة',                                              fee: 50, time: '24–48 ساعة' },
  { id: 'giza',   name: 'الجيزة',                                               fee: 50, time: '24–48 ساعة' },
  { id: 'alex',   name: 'الإسكندرية',                                           fee: 75, time: '2–3 أيام' },
  { id: 'delta',  name: 'الدلتا (المنصورة، طنطا، الزقازيق)',                    fee: 85, time: '2–4 أيام' },
  { id: 'canal',  name: 'مدن القناة (الإسماعيلية، بورسعيد، السويس)',            fee: 85, time: '2–4 أيام' },
  { id: 'upper',  name: 'الصعيد (المنيا، أسيوط، سوهاج)',                        fee: 95, time: '3–5 أيام' }
];

const PRODUCTS = [
  {
    id: 'sabah-kheir-box', name: 'بوكس صباح الخير', cat: 'boxes', occ: ['romantic', 'birthday'],
    price: 850, img: '4-sabah-kheir-box.webp', badge: 'الأكثر مبيعاً', rating: 4.8, reviews: 74,
    short: 'فطار كامل مع قهوة ووردة، يوصلك لحد باب البيت.',
    desc: 'بوكس كرافت مبطّن ورق، فيه كرواسون طازة، جرة عسل طبيعي، باكيت قهوة مختصة ووردة بلون الباستيل. بنجهزه الصبح وبنوصله في نفس اليوم جوه القاهرة والجيزة.',
    contents: ['٢ كرواسون بالزبدة', 'جرة عسل طبيعي ١٢٠ جم', 'باكيت قهوة مختصة', 'وردة باستيل + كارت إهداء']
  },
  {
    id: 'thanks-box', name: 'بوكس شكراً من القلب', cat: 'boxes', occ: ['birthday'],
    price: 1150, img: '5-thanks-box.webp', rating: 4.7, reviews: 41,
    short: 'شمعة وورد مجفف وصابونة طبيعية، تقول شكراً من غير كلام.',
    desc: 'هدية للحد اللي وقف معاك: شمعة صويا بريحة الفانيلا، بوكيه ورد مجفف بيدوم، صابونة طبيعية بالجليسرين، وكارت بنكتب عليه رسالتك بخط اليد.',
    contents: ['شمعة صويا ١٨٠ جم', 'بوكيه ورد مجفف', 'صابونة طبيعية', 'كارت إهداء بخط اليد']
  },
  {
    id: 'newborn-box', name: 'بوكس مولود جديد', cat: 'boxes', occ: ['newborn'],
    price: 1350, img: '6-newborn-box.webp', rating: 4.9, reviews: 58,
    short: 'بطانية تريكو ودبدوب وشبشب صغير للبيبي.',
    desc: 'بوكس هدايا المولود الجديد: بطانية تريكو ناعمة، دبدوب قطن، طقم شبشب تريكو، وكارت مباركة. بنغلّفه بشريطة بلون محايد ينفع ولد أو بنت.',
    contents: ['بطانية تريكو ٩٠×٧٠', 'دبدوب قطن ٢٠ سم', 'شبشب تريكو مقاس ٠–٦ شهور', 'كارت مباركة']
  },
  {
    id: 'birthday-box', name: 'بوكس عيد ميلاد مخصص', cat: 'boxes', occ: ['birthday'],
    price: 990, img: '7-birthday-box.webp', badge: 'جديد', badgeType: 'new', rating: 4.6, reviews: 29,
    short: 'تورتة صغيرة وشمعات وبالونات، واسم صاحب العيد على الكارت.',
    desc: 'بنجهز البوكس على اسم صاحب العيد: تورتة صغيرة تكفي شخصين، شمعة، بالونات، وكونفيتي. قولنا الاسم وإحنا نكتبه على الكارت.',
    contents: ['تورتة صغيرة ٥٠٠ جم', 'شمعة رقمية', 'بالونات helium', 'كارت باسم صاحب العيد']
  },
  {
    id: 'mens-box', name: 'بوكس رجالي كلاسيك', cat: 'boxes', occ: ['birthday'],
    price: 2200, img: '8-mens-box.webp', badge: 'الأكثر طلباً', rating: 4.8, reviews: 36,
    short: 'ساعة ومحفظة جلد وقلم في بوكس واحد جاهز للإهداء.',
    desc: 'الهدية اللي بتنجح مع أي راجل: ساعة بحركة كوارتز، محفظة جلد طبيعي، وقلم معدني، كلهم في بوكس غامق مبطن. بنقدر نحفر الاسم على المحفظة مجاناً.',
    contents: ['ساعة كلاسيك بسوار ستانلس', 'محفظة جلد طبيعي', 'قلم معدني', 'بوكس مبطن + كارت']
  },
  {
    id: 'red-roses', name: 'باقة ٥٠ وردة جوري', cat: 'flowers', occ: ['wedding', 'romantic'],
    price: 1600, old: 1850, img: '9-red-roses.webp', badge: 'عرض', badgeType: 'sale', rating: 4.9, reviews: 132,
    short: 'ورد جوري هولندي ملفوف ورق كرافت مع كارت إهداء.',
    desc: 'باقة من ٥٠ وردة جوري حمرا، بتتلف ورق كرافت وفيونكة ساتان. الورد بيوصل طازة في نفس اليوم لو الأوردر قبل الساعة ٤ العصر جوه القاهرة والجيزة.',
    contents: ['٥٠ وردة جوري هولندي', 'تغليف كرافت + فيونكة ساتان', 'كارت إهداء', 'سبراي ماء للورد']
  },
  {
    id: 'chocolate-box', name: 'علبة شوكولاتة بلجيكي', cat: 'flowers', occ: ['romantic', 'wedding'],
    price: 480, img: '10-chocolate-box.webp', rating: 4.7, reviews: 96,
    short: '١٦ قطعة شوكولاتة بلجيكي بالبندق والكراميل.',
    desc: 'علبة ١٦ قطعة شوكولاتة بلجيكي، حشوات بندق وكراميل وفراولة، بتتحفظ في التلاجة. بتوصل في بوكس معزول عن الحرارة عشان توصل زي ما هي.',
    contents: ['١٦ قطعة مشكّلة', 'بوكس معزول حرارياً', 'كارت إهداء']
  },
  {
    id: 'oud-perfume', name: 'عطر عود ملكي ٥٠ مل', cat: 'perfumes', occ: ['wedding', 'birthday'],
    price: 1850, img: '11-oud-perfume.webp', badge: 'الأكثر مبيعاً', rating: 4.8, reviews: 67,
    short: 'عود كمبودي مع مسك أبيض، ثبات يعدّي اليوم كله.',
    desc: 'مزيج عود كمبودي ومسك أبيض وخشب الصندل، ثبات من ٨ لـ ١٠ ساعات وفوحان هادي. مناسب للاستخدام اليومي وللمناسبات.',
    contents: ['٥٠ مل أو دو بارفان', 'تركيز ٢٠٪', 'بوكس مخملي + كارت']
  },
  {
    id: 'mini-perfumes', name: 'طقم عطور مصغرة ٣ قطع', cat: 'perfumes', occ: ['birthday', 'romantic'],
    price: 720, img: '12-mini-perfumes.webp', rating: 4.5, reviews: 44,
    short: 'تلات عطور ١٠ مل: عود، فانيليا ومسك — مناسب للسفر.',
    desc: 'طقم تلات عطور صغيرة في علبة كريم: عود، فانيليا ومسك. الحجم ١٠ مل للواحد ومسموح في شنطة السفر.',
    contents: ['٣ زجاجات ١٠ مل', 'علبة كريم مبطة', 'كارت إهداء']
  },
  {
    id: 'oud-set', name: 'طقم عود وبخور', cat: 'perfumes', occ: ['wedding'],
    price: 1250, img: '13-oud-set.webp', rating: 4.6, reviews: 31,
    short: 'مبخرة نحاس وعلبة عود كمبودي، ريحة البيت تفضل أيام.',
    desc: 'طقم ضيافة: مبخرة نحاس بحجم متوسط وعلبة عود كمبودي ٥٠ جم. الريحة بتفضل في البيت والملابس لأيام، وبيتبعت في علبة جاهزة للإهداء.',
    contents: ['مبخرة نحاس', 'عود كمبودي ٥٠ جم', 'فحم سريع الاشتعال', 'علبة هدايا']
  },
  {
    id: 'name-necklace', name: 'سلسلة فضة بالاسم', cat: 'accessories', occ: ['romantic', 'birthday'],
    price: 650, img: '14-name-necklace.webp', badge: 'جديد', badgeType: 'new', rating: 4.7, reviews: 88,
    short: 'فضة ٩٢٥ بحرف أو اسم بالعربي، بنحفرها قبل الشحن.',
    desc: 'سلسلة فضة ٩٢٥ بحرف أو اسم بالعربي، بتتحفر بالليزر وبتوصلك في علبة مخملية. بنأكد معاك الاسم على واتساب قبل الحفر.',
    contents: ['سلسلة فضة ٩٢٥ + دلاية مدورة', 'حفر الاسم أو الحرف', 'علبة مخملية', 'ضمان سنة على الفضة']
  },
  {
    id: 'classic-watch', name: 'ساعة يد كلاسيك', cat: 'accessories', occ: ['birthday'],
    price: 1400, img: '15-classic-watch.webp', rating: 4.6, reviews: 52,
    short: 'ساعة كوارتز بسوار جلد طبيعي، هدية رجالية آمنة.',
    desc: 'ساعة بحركة كوارتز وسوار جلد طبيعي بلون بني، مقاومة للرشاش. بتيجي في بوكس مع كارت ضمان سنة على الماكينة.',
    contents: ['ساعة ٤٠ مم', 'سوار جلد طبيعي', 'بوكس هدايا', 'ضمان سنة']
  },
  {
    id: 'leather-wallet', name: 'محفظة جلد طبيعي', cat: 'accessories', occ: ['birthday'],
    price: 550, img: '16-leather-wallet.webp', rating: 4.5, reviews: 39,
    short: 'جلد بقري بـ ٨ جيوب كروت، ونقدر نطبع الاسم عليها.',
    desc: 'محفظة جلد بقري طبيعي بـ ٨ جيوب كروت وجيب للأوراق، بنطبع الاسم أو الحرف على الوش بالحرارة من غير أي مقابل.',
    contents: ['جلد بقري طبيعي', '٨ جيوب كروت', 'طباعة الاسم مجاناً', 'بوكس هدايا']
  },
  {
    id: 'candle-vase', name: 'فازة سيراميك مع شمعة', cat: 'decor', occ: ['newborn', 'romantic'],
    price: 780, img: '17-candle-vase.webp', rating: 4.7, reviews: 63,
    short: 'فازة بلون البيج مع ورد مجفف وشمعة معطرة.',
    desc: 'طقم لتزيين التربيزة: فازة سيراميك مصنوعة بإيد مصرية، ورد مجفف بيدوم سنة، وشمعة معطرة بريحة خشب الصندل.',
    contents: ['فازة سيراميك ٢٠ سم', 'بوكيه بامباس مجفف', 'شمعة معطرة ١٥٠ جم']
  },
  {
    id: 'wall-art', name: 'لوحة ديكور مينيمال', cat: 'decor', occ: ['wedding'],
    price: 1100, img: '18-wall-art.webp', rating: 4.6, reviews: 27,
    short: 'لوحة مطبوعة بجودة عالية في برواز خشب زان ٥٠×٧٠.',
    desc: 'لوحة بألوان ترابية في برواز خشب زان طبيعي، الطباعة على كانفس ٣٢٠ جم. بتتبعت مغلفة ومبطنة عشان توصل من غير خدش.',
    contents: ['كانفس ٥٠×٧٠ سم', 'برواز خشب زان', 'تغليف مبطن', 'مسمار تعليق']
  },
  {
    id: 'ceramic-mugs', name: 'طقم أكواب سيراميك ٣ قطع', cat: 'decor', occ: ['newborn'],
    price: 420, img: '19-ceramic-mugs.webp', rating: 4.4, reviews: 34,
    short: '٣ أكواب سيراميك مات بألوان ترابية للمطبخ.',
    desc: 'طقم ٣ أكواب سيراميك بلمسة مات وألوان ترابية، مناسب للميكروويف وغسالة الأطباق. بيتغلف بعلبة كرتون مقسمة عشان يوصل سليم.',
    contents: ['٣ أكواب ٣٠٠ مل', 'سيراميك مات', 'آمن في الميكروويف', 'علبة مقسمة']
  }
];

const REVIEWS = [
  { n: 'منى عبد الرحمن', a: 'مدينة نصر', r: 5, t: 'طلبت بوكس صباح الخير لعيد ميلاد ماما، وصل في نفس اليوم والتغليف أحلى من الصور. الكارت بخط اليد كان لمسة حلوة أوي.' },
  { n: 'أحمد شعبان', a: 'المهندسين', r: 5, t: 'السلسلة بالاسم كانت مظبوطة ووصلت قبل الميعاد بيوم. كلّموني على واتساب يتأكدوا من الاسم قبل الحفر.' },
  { n: 'نور هشام', a: 'الشيخ زايد', r: 4, t: 'الشحنة اتأخرت يوم عن الميعاد، بس الخدمة اتصلت واعتذرت وبعتوا بوكس شوكولاتة في تاني يوم. التعامل محترم.' }
];

/* ---------------- helpers ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const fmt = n => new Intl.NumberFormat('en-US').format(n);
const egp = n => fmt(n) + ' ج.م';
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const byId = id => PRODUCTS.find(p => p.id === id);
const catName = id => (CATS.find(c => c.id === id) || {}).name || '';
const occName = id => (OCCASIONS.find(o => o.id === id) || {}).name || '';
const govById = id => GOVS.find(g => g.id === id);

const I = {
  star: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
  plus: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  minus: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14"/></svg>',
  trash: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/></svg>',
  truck: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/></svg>',
  gift: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="9" width="18" height="12" rx="2"/><path d="M3 13h18M12 9v12"/><path d="M12 9S9.6 3.4 7.2 4.8 8.4 9 12 9zM12 9s2.4-5.6 4.8-4.2S15.6 9 12 9z"/></svg>',
  shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.2-2.9 7.4-7 9-4.1-1.6-7-4.8-7-9V6z"/><path d="m9 12 2 2 4-4"/></svg>',
  cash: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/></svg>',
  wa: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .1-1.7-.1a12 12 0 0 1-3.6-2.2 11 11 0 0 1-2.2-3.2c-.2-.6-.2-1.2 0-1.7.2-.4.7-.9 1-1 .2-.1.5-.1.7.4l.7 1.6c.1.2 0 .4-.1.6l-.4.5c-.1.1-.2.3-.1.5.3.7.9 1.4 1.5 1.9.5.4 1 .7 1.5.9.2.1.4 0 .5-.1l.5-.6c.1-.2.3-.2.5-.1l1.5.7c.3.2.4.3.4.5s0 .4-.1.6z"/></svg>',
  check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m4 12.5 5 5L20 6.5"/></svg>',
  arrow: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 6l-6 6 6 6"/></svg>',
  phone: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M6 3h3l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z"/></svg>'
};

function toast(msg) {
  const t = $('#toast');
  $('#toastMsg').textContent = msg;
  t.classList.add('on');
  clearTimeout(toast._h);
  toast._h = setTimeout(() => t.classList.remove('on'), 2600);
}

/* ---------------- cart state ---------------- */
let cart = [];
try { cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]'); } catch (e) { cart = []; }
if (!Array.isArray(cart)) cart = [];

const saveCart = () => localStorage.setItem(CART_KEY, JSON.stringify(cart));
const cartCount = () => cart.reduce((s, i) => s + i.qty, 0);
const cartSubtotal = () => cart.reduce((s, i) => {
  const p = byId(i.id);
  return p ? s + p.price * i.qty : s;
}, 0);

function paintBadge() {
  const b = $('#cartBadge');
  const n = cartCount();
  b.textContent = n;
  b.hidden = n === 0;
}

function addToCart(id, qty) {
  const p = byId(id);
  if (!p) return;
  const line = cart.find(i => i.id === id);
  if (line) line.qty += qty || 1;
  else cart.push({ id, qty: qty || 1 });
  saveCart(); paintBadge();
  toast('اتضاف للسلة: ' + p.name);
}

function setQty(id, qty) {
  const line = cart.find(i => i.id === id);
  if (!line) return;
  line.qty = Math.max(1, Math.min(20, qty));
  saveCart(); paintBadge();
  if (location.hash.startsWith('#/cart')) render();
}

function removeLine(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart(); paintBadge();
  render();
}

/* ---------------- shared markup ---------------- */
function ratingLine(p) {
  return '<span class="rating">' + I.star + fmt(p.rating) + ' <span class="muted">(' + fmt(p.reviews) + ')</span></span>';
}

function card(p) {
  const badge = p.badge
    ? '<span class="badge ' + (p.badgeType || '') + '">' + esc(p.badge) + '</span>'
    : '';
  return '<article class="card">' +
    '<a class="card-media" href="#/p/' + p.id + '" aria-label="' + esc(p.name) + '">' +
      '<img src="' + p.img + '" alt="' + esc(p.name) + '" width="800" height="1000" loading="lazy" decoding="async">' +
      badge +
      '<button class="quick-add" data-act="qadd" data-id="' + p.id + '" aria-label="أضف للسلة">' + I.plus + '</button>' +
    '</a>' +
    '<div class="card-body">' +
      '<span class="card-cat">' + esc(catName(p.cat)) + '</span>' +
      '<a class="card-title" href="#/p/' + p.id + '">' + esc(p.name) + '</a>' +
      '<p class="card-desc">' + esc(p.short) + '</p>' +
      '<div class="price-row"><span class="price">' + fmt(p.price) + ' <small>ج.م</small></span>' +
        (p.old ? '<span class="price-old">' + fmt(p.old) + '</span>' : '') +
        '<span style="margin-inline-start:auto">' + ratingLine(p) + '</span></div>' +
    '</div>' +
  '</article>';
}

const grid = list => '<div class="grid">' + list.map(card).join('') + '</div>';

function waLink(text) {
  return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text);
}

/* ---------------- views ---------------- */
function viewHome() {
  const featured = ['sabah-kheir-box', 'red-roses', 'oud-perfume', 'name-necklace', 'mens-box', 'chocolate-box', 'birthday-box', 'candle-vase']
    .map(byId).filter(Boolean);

  return '' +
  '<section class="hero"><div class="wrap"><div class="hero-grid">' +
    '<div>' +
      '<span class="hero-eyebrow">' + I.gift + ' بنجهز الهدية بالكامل، مش بنبيعها وخلاص</span>' +
      '<h1>هدية تفضل في الذاكرة،<br><em>مش بس في الصورة</em></h1>' +
      '<p class="lead">بوكسات هدايا وورد وشوكولاتة وعطور، بنختارها ونغلفها ونكتب كارت الإهداء بإيدينا، ونوصلها لباب البيت في القاهرة والجيزة.</p>' +
      '<div class="hero-cta">' +
        '<a class="btn btn-primary" href="#/shop">اتفرج على الهدايا</a>' +
        '<a class="btn btn-ghost" href="#/o/birthday">هدايا المناسبات</a>' +
      '</div>' +
      '<div class="trust-row">' +
        '<span>' + I.truck + ' توصيل ٢٤–٤٨ ساعة</span>' +
        '<span>' + I.gift + ' تغليف وكارت مجاناً</span>' +
        '<span>' + I.cash + ' الدفع عند الاستلام</span>' +
      '</div>' +
    '</div>' +
    '<div class="hero-media">' +
      '<img src="20-hero.webp" alt="بوكس هدايا مغلف بشريطة ساتان" width="1100" height="1375" fetchpriority="high">' +
      '<div class="hero-badge"><span class="dot"></span><span>بنجهز الأوردرات لحد ٤ العصر<small>وتوصلك في نفس اليوم</small></span></div>' +
    '</div>' +
  '</div></div></section>' +

  '<section class="section"><div class="wrap">' +
    '<div class="section-head"><div><h2>اختار من قسم</h2><p>كل قسم بنجهزه بتغليف مخصص</p></div>' +
      '<a class="link-more" href="#/shop">كل الهدايا ' + I.arrow + '</a></div>' +
    '<div class="cats">' + CATS.map(c =>
      '<a class="cat" href="#/c/' + c.id + '"><img src="' + c.img + '" alt="' + esc(c.name) + '" width="300" height="300" loading="lazy">' +
      '<span>' + esc(c.name) + '</span><small>' + esc(c.desc) + '</small></a>').join('') + '</div>' +
  '</div></section>' +

  '<section class="section" style="padding-top:6px"><div class="wrap">' +
    '<div class="section-head"><div><h2>الأكثر طلباً</h2><p>الهدايا اللي بتيجي عليها أكتر طلبات</p></div>' +
      '<a class="link-more" href="#/shop">شوف الكل ' + I.arrow + '</a></div>' +
    grid(featured) +
  '</div></section>' +

  '<section class="section"><div class="wrap">' +
    '<div class="section-head"><div><h2>هدية لكل مناسبة</h2><p>قولنا المناسبة وإحنا نرشحلك</p></div></div>' +
    '<div class="occ">' + OCCASIONS.map(o =>
      '<a class="occ-card" href="#/o/' + o.id + '"><img src="' + o.img + '" alt="' + esc(o.name) + '" width="600" height="700" loading="lazy">' +
      '<span>' + esc(o.name) + '<small>' + esc(o.sub) + '</small></span></a>').join('') + '</div>' +
  '</div></section>' +

  '<section class="section" style="padding-top:6px"><div class="wrap">' +
    '<div class="perks">' +
      '<div class="perk"><span class="perk-ic">' + I.truck + '</span><div><b>توصيل ٢٤–٤٨ ساعة</b><p>القاهرة والجيزة، وباقي المحافظات من ٢ لـ ٥ أيام</p></div></div>' +
      '<div class="perk"><span class="perk-ic">' + I.gift + '</span><div><b>تغليف هدايا مجاني</b><p>ورق كرافت وفيونكة وكارت مكتوب بخط اليد</p></div></div>' +
      '<div class="perk"><span class="perk-ic">' + I.shield + '</span><div><b>استبدال خلال ٣ أيام</b><p>للهدايا اللي ما اتفتحتش، من غير تعقيد</p></div></div>' +
      '<div class="perk"><span class="perk-ic">' + I.cash + '</span><div><b>الدفع عند الاستلام</b><p>أو تحويل إنستاباي قبل الشحن لو تحب</p></div></div>' +
    '</div>' +
  '</div></section>' +

  '<section class="section" style="padding-top:6px"><div class="wrap">' +
    '<div class="section-head"><div><h2>الناس قالت إيه</h2><p>تقييمات من أوردرات حقيقية</p></div></div>' +
    '<div class="reviews">' + REVIEWS.map(r =>
      '<div class="review"><span class="stars">' + I.star.repeat(r.r) + '</span>' +
      '<p>' + esc(r.t) + '</p>' +
      '<div class="reviewer"><span class="avatar">' + esc(r.n.charAt(0)) + '</span>' +
      '<span><b>' + esc(r.n) + '</b><small>' + esc(r.a) + ' · عميل مشترى</small></span></div></div>').join('') + '</div>' +
  '</div></section>' +

  '<section class="section" style="padding-top:0"><div class="wrap">' +
    '<div class="strip"><h3>مش لاقي اللي في دماغك؟</h3>' +
    '<p>ابعتلنا المناسبة والميزانية، وإحنا نجهزلك بوكس على مزاجك.</p>' +
    '<a class="btn btn-wa" href="' + waLink('السلام عليكم، عايز أجهز بوكس هدايا مخصص') + '" target="_blank" rel="noopener">' + I.wa + ' كلمنا على واتساب</a></div>' +
  '</div></section>' +

  '<a class="fab" href="' + waLink('السلام عليكم، عايز أسأل على هدية') + '" target="_blank" rel="noopener" aria-label="واتساب">' + I.wa + '</a>';
}

function viewShop(params) {
  const cat = params.get('cat') || '';
  const occ = params.get('occ') || '';
  const q = (params.get('q') || '').trim();
  const sort = params.get('sort') || 'featured';

  let list = PRODUCTS.slice();
  if (cat) list = list.filter(p => p.cat === cat);
  if (occ) list = list.filter(p => p.occ.indexOf(occ) > -1);
  if (q) {
    const s = q.toLowerCase();
    list = list.filter(p => (p.name + ' ' + p.short + ' ' + p.desc + ' ' + catName(p.cat)).toLowerCase().indexOf(s) > -1);
  }
  if (sort === 'low') list.sort((a, b) => a.price - b.price);
  else if (sort === 'high') list.sort((a, b) => b.price - a.price);
  else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);

  let title = 'كل الهدايا', sub = '١٦ هدية جاهزة للإهداء، والتغليف علينا';
  if (cat) { title = catName(cat); sub = 'هدايا قسم ' + catName(cat); }
  if (occ) { title = 'هدايا ' + occName(occ); sub = 'اختيارات مناسبة للمناسبة دي'; }
  if (q) { title = 'نتايج البحث عن: ' + q; sub = list.length + ' نتيجة'; }

  const chips = '<a class="chip ' + (!cat && !occ && !q ? 'on' : '') + '" href="#/shop">الكل</a>' +
    CATS.map(c => '<a class="chip ' + (cat === c.id ? 'on' : '') + '" href="#/c/' + c.id + '">' + esc(c.name) + '</a>').join('');

  const base = new URLSearchParams();
  if (cat) base.set('cat', cat);
  if (occ) base.set('occ', occ);
  if (q) base.set('q', q);
  const sortUrl = v => { const u = new URLSearchParams(base); if (v !== 'featured') u.set('sort', v); return '#/shop?' + u.toString(); };

  return '<div class="wrap"><div class="page-head"><h1>' + esc(title) + '</h1><p>' + esc(sub) + '</p></div>' +
    '<div class="filters">' + chips + '</div>' +
    '<div class="toolbar"><span>' + list.length + ' هدية</span>' +
      '<select class="select" id="sortSel" aria-label="ترتيب">' +
        '<option value="featured"' + (sort === 'featured' ? ' selected' : '') + '>الأنسب</option>' +
        '<option value="low"' + (sort === 'low' ? ' selected' : '') + '>الأرخص أولاً</option>' +
        '<option value="high"' + (sort === 'high' ? ' selected' : '') + '>الأغلى أولاً</option>' +
        '<option value="rating"' + (sort === 'rating' ? ' selected' : '') + '>الأعلى تقييماً</option>' +
      '</select></div>' +
    (list.length
      ? grid(list)
      : '<div class="empty"><h3>مفيش هدايا بالوصف ده</h3><p>جرّب كلمة تانية، أو اتفرج على كل الهدايا.</p><a class="btn btn-primary btn-sm" href="#/shop" style="margin-top:14px">كل الهدايا</a></div>') +
    '<div style="height:36px"></div></div>' +
    '<div data-sortmap hidden data-base="' + esc(base.toString()) + '"></div>';
}

function viewProduct(id) {
  const p = byId(id);
  if (!p) return viewNotFound();
  const related = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);
  const rel = related.length ? related : PRODUCTS.filter(x => x.id !== p.id).slice(0, 4);
  const waText = 'السلام عليكم، عايز أطلب: ' + p.name + ' (' + egp(p.price) + ')';

  return '<div class="wrap">' +
    '<div class="crumbs"><a href="#/">الرئيسية</a><span>/</span><a href="#/c/' + p.cat + '">' + esc(catName(p.cat)) + '</a><span>/</span><span>' + esc(p.name) + '</span></div>' +
    '<div class="pdp">' +
      '<div class="pdp-media"><img src="' + p.img + '" alt="' + esc(p.name) + '" width="800" height="1000" fetchpriority="high"></div>' +
      '<div class="pdp-info">' +
        '<span class="card-cat">' + esc(catName(p.cat)) + '</span>' +
        '<h1>' + esc(p.name) + '</h1>' +
        '<div style="margin-top:8px">' + ratingLine(p) + ' <span class="muted" style="font-size:12.5px">· متاح للتوصيل النهاردة</span></div>' +
        '<div class="pdp-price"><span class="price">' + fmt(p.price) + ' <small>ج.م</small></span>' +
          (p.old ? '<span class="price-old">' + fmt(p.old) + ' ج.م</span>' : '') + '</div>' +
        '<p class="pdp-desc">' + esc(p.desc) + '</p>' +
        '<ul class="pdp-list">' + p.contents.map(c => '<li>' + I.check + '<span>' + esc(c) + '</span></li>').join('') + '</ul>' +
        '<div class="pdp-actions">' +
          '<div class="qty"><button data-act="qty" data-id="' + p.id + '" data-d="-1" aria-label="تقليل">' + I.minus + '</button>' +
          '<span id="qtyVal">1</span>' +
          '<button data-act="qty" data-id="' + p.id + '" data-d="1" aria-label="زيادة">' + I.plus + '</button></div>' +
          '<button class="btn btn-primary" data-act="addp" data-id="' + p.id + '">أضف للسلة</button>' +
        '</div>' +
        '<div class="info-box">' +
          '<div class="info-row">' + I.truck + '<div><b>التوصيل</b>القاهرة والجيزة ٢٤–٤٨ ساعة · باقي المحافظات ٢–٥ أيام. مجاني فوق ١,٥٠٠ ج.م.</div></div>' +
          '<div class="info-row">' + I.gift + '<div><b>التغليف</b>تغليف هدايا وكارت إهداء بخط اليد مجاناً مع كل أوردر.</div></div>' +
          '<div class="info-row">' + I.shield + '<div><b>الاستبدال</b>استبدال خلال ٣ أيام لو الهدية ما اتفتحتش (ما عدا الورد والشوكولاتة).</div></div>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<section class="section"><div class="section-head"><div><h2>ممكن يعجبك كمان</h2></div></div>' + grid(rel) + '</section>' +
    '<div style="height:10px"></div>' +
  '</div>' +
  '<div class="sticky-buy"><div><div class="price" style="font-size:18px">' + fmt(p.price) + ' <small>ج.م</small></div>' +
    '<div class="muted" style="font-size:11.5px">تغليف مجاني + كارت إهداء</div></div>' +
    '<button class="btn btn-primary" data-act="addp" data-id="' + p.id + '">أضف للسلة</button></div>';
}

function viewNotFound() {
  return '<div class="wrap"><div class="empty"><h3>الصفحة مش موجودة</h3><p>يمكن اللينك قديم أو الهدية اتشالت.</p>' +
    '<a class="btn btn-primary btn-sm" href="#/shop" style="margin-top:14px">اتفرج على الهدايا</a></div></div>';
}
/* ---------------- cart view ---------------- */
function viewCart() {
  if (!cart.length) {
    return '<div class="wrap"><div class="page-head"><h1>سلة المشتريات</h1></div>' +
      '<div class="empty"><h3>السلة فاضية</h3><p>لسه ما اخترتش هدية. اتفرج على الهدايا وابدأ.</p>' +
      '<a class="btn btn-primary btn-sm" href="#/shop" style="margin-top:14px">اتفرج على الهدايا</a></div>' +
      '<div style="height:40px"></div></div>';
  }
  const sub = cartSubtotal();
  const fee = sub >= FREE_SHIP ? 0 : 50;
  const lines = cart.map(i => {
    const p = byId(i.id);
    if (!p) return '';
    return '<div class="line">' +
      '<img src="' + p.img + '" alt="' + esc(p.name) + '" width="176" height="220" loading="lazy">' +
      '<div><h4>' + esc(p.name) + '</h4><div class="line-meta">' + esc(catName(p.cat)) + ' · ' + fmt(p.price) + ' ج.م</div>' +
        '<div class="qty" style="margin-top:8px"><button data-act="qtyc" data-id="' + p.id + '" data-d="-1" aria-label="تقليل">' + I.minus + '</button>' +
        '<span>' + i.qty + '</span><button data-act="qtyc" data-id="' + p.id + '" data-d="1" aria-label="زيادة">' + I.plus + '</button></div></div>' +
      '<div class="line-right"><b>' + fmt(p.price * i.qty) + ' ج.م</b>' +
        '<button class="line-remove" data-act="rm" data-id="' + p.id + '">' + I.trash + ' شيل</button></div>' +
    '</div>';
  }).join('');

  return '<div class="wrap"><div class="page-head"><h1>سلة المشتريات</h1><p>' + cartCount() + ' قطعة في السلة</p></div>' +
    '<div class="cart-grid"><div style="display:grid;gap:12px">' + lines +
      '<a class="link-more" href="#/shop" style="margin-top:6px">' + I.arrow + ' كمل تسوق</a></div>' +
      '<aside class="summary"><h3>ملخص الطلب</h3>' +
        '<div class="sum-row"><span>الإجمالي الفرعي</span><span>' + fmt(sub) + ' ج.م</span></div>' +
        '<div class="sum-row"><span>الشحن</span><span>' + (fee === 0 ? 'مجاني' : fmt(fee) + ' ج.م') + '</span></div>' +
        '<div class="sum-row total"><span>الإجمالي</span><span>' + fmt(sub + fee) + ' ج.م</span></div>' +
        (fee > 0 ? '<div class="free-ship">زوّد ' + fmt(FREE_SHIP - sub) + ' ج.م وتوصيلك يبقى مجاني</div>' : '<div class="free-ship">توصيلك مجاني 🎉</div>') +
        '<a class="btn btn-primary btn-block" href="#/checkout" style="margin-top:16px">إتمام الطلب</a>' +
        '<p class="note">الدفع عند الاستلام متاح، أو تحويل إنستاباي قبل الشحن. بنكلمك على واتساب لتأكيد الأوردر قبل ما يطلع.</p>' +
      '</aside></div><div style="height:20px"></div></div>';
}

/* ---------------- checkout ---------------- */
function deliveryDates() {
  const f = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' });
  const out = [{ v: 'asap', t: 'أسرع وقت ممكن (٢٤–٤٨ ساعة)' }];
  for (let i = 1; i <= 5; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    out.push({ v: d.toISOString().slice(0, 10), t: f.format(d) });
  }
  return out;
}

function viewCheckout() {
  if (!cart.length) return viewCart();
  const sub = cartSubtotal();
  const govs = GOVS.map(g => '<option value="' + g.id + '">' + esc(g.name) + ' — ' + fmt(g.fee) + ' ج.م</option>').join('');
  const dates = deliveryDates().map(d => '<option value="' + d.v + '">' + esc(d.t) + '</option>').join('');
  const mini = cart.map(i => {
    const p = byId(i.id);
    if (!p) return '';
    return '<div class="mini-line"><img src="' + p.img + '" alt="" width="92" height="112" loading="lazy">' +
      '<span>' + esc(p.name) + '<br><small class="muted">× ' + i.qty + '</small></span>' +
      '<b>' + fmt(p.price * i.qty) + '</b></div>';
  }).join('');

  return '<div class="wrap"><div class="page-head"><h1>إتمام الطلب</h1><p>املأ البيانات وإحنا نكلمك لتأكيد التوصيل</p></div>' +
  '<form id="checkoutForm" novalidate><div class="checkout-grid">' +
    '<div style="display:grid;gap:14px">' +
      '<div class="form-card"><h3>بيانات المستلم</h3><p class="hint">البيانات دي بنستخدمها في التوصيل بس.</p>' +
        '<div class="two">' +
          '<div class="field"><label for="fName">الاسم بالكامل</label><input id="fName" name="name" autocomplete="name" placeholder="مثال: محمود شريف"><div class="err">اكتب الاسم بالكامل</div></div>' +
          '<div class="field"><label for="fPhone">رقم الموبايل</label><input id="fPhone" name="phone" type="tel" inputmode="numeric" autocomplete="tel" placeholder="01xxxxxxxxx"><div class="err">رقم غير صحيح، اكتب ١١ رقم يبدأ بـ 01</div></div>' +
        '</div>' +
        '<div class="two">' +
          '<div class="field"><label for="fGov">المحافظة</label><select id="fGov" name="gov">' + govs + '</select><div class="err">اختار المحافظة</div></div>' +
          '<div class="field"><label for="fArea">المنطقة</label><input id="fArea" name="area" placeholder="مثال: مدينة نصر، المعادي، الدقي"><div class="err">اكتب المنطقة</div></div>' +
        '</div>' +
        '<div class="field"><label for="fAddr">العنوان بالتفصيل</label><textarea id="fAddr" name="address" placeholder="اسم الشارع، رقم العمارة، الدور، الشقة، وأقرب علامة مميزة"></textarea><div class="err">اكتب عنوان واضح عشان المندوب يوصلك</div></div>' +
      '</div>' +
      '<div class="form-card"><h3>ميعاد التوصيل</h3><p class="hint">بنوصل من ١٠ الصبح لـ ٩ بالليل.</p>' +
        '<div class="two">' +
          '<div class="field"><label for="fDate">يوم التوصيل</label><select id="fDate" name="date">' + dates + '</select></div>' +
          '<div class="field"><label for="fSlot">الميعاد</label><select id="fSlot" name="slot"><option>الصبح (١٠ص – ٢م)</option><option>بعد الضهر (٢م – ٦م)</option><option>بالليل (٦م – ٩م)</option></select></div>' +
        '</div>' +
        '<div class="field"><label for="fNote">كارت الإهداء (اختياري)</label><textarea id="fNote" name="note" placeholder="اكتب الرسالة اللي تحب تتكتب بخط اليد على الكارت، واسم صاحب الهدية"></textarea></div>' +
      '</div>' +
      '<div class="form-card"><h3>طريقة الدفع</h3><p class="hint">مفيش أي رسوم إضافية على الدفع عند الاستلام.</p>' +
        '<div class="radio-group" id="payGroup">' +
          '<label class="radio on"><input type="radio" name="pay" value="cod" checked><span><b>الدفع عند الاستلام</b><small>تدفع للمندوب كاش أو فيزا عند التسليم</small></span></label>' +
          '<label class="radio"><input type="radio" name="pay" value="instapay"><span><b>تحويل إنستاباي</b><small>هنبعتلك رقم إنستاباي على واتساب وتأكيد التحويل قبل الشحن</small></span></label>' +
        '</div>' +
        '<label class="checkline"><input type="checkbox" id="fAgree"><span>أوافق على سياسة <a href="#/returns" style="color:var(--brand);font-weight:700">الاستبدال والاسترجاع</a>، وعلى إننا نكلمك على الرقم اللي فوق لتأكيد الأوردر.</span></label>' +
        '<div class="err" id="agreeErr" style="display:none;color:#B3261E;font-size:12px;margin-top:6px">لازم توافق على السياسة الأول</div>' +
      '</div>' +
    '</div>' +
    '<aside style="display:grid;gap:14px">' +
      '<div class="summary"><h3>طلبك</h3>' + mini +
        '<div class="sum-row" style="border-top:1px dashed var(--line);margin-top:8px;padding-top:12px"><span>الإجمالي الفرعي</span><span>' + fmt(sub) + ' ج.م</span></div>' +
        '<div class="sum-row"><span>الشحن</span><span id="shipVal">—</span></div>' +
        '<div class="sum-row total"><span>الإجمالي</span><span id="totalVal">—</span></div>' +
        '<button class="btn btn-primary btn-block" type="submit" style="margin-top:14px">تأكيد الطلب</button>' +
        '<p class="note">بالضغط على تأكيد الطلب، بنسجل أوردرك وبنكلمك على واتساب في خلال ساعات العمل.</p>' +
      '</div>' +
      '<div class="info-box" style="margin-top:0">' +
        '<div class="info-row">' + I.truck + '<div><b>ميعاد التوصيل</b>القاهرة والجيزة ٢٤–٤٨ ساعة، وباقي المحافظات من ٢ لـ ٥ أيام.</div></div>' +
        '<div class="info-row">' + I.gift + '<div><b>التغليف</b>كل الأوردرات بتتغلف هدية مجاناً، ولو مش عايز تغليف قولنا في الملاحظات.</div></div>' +
      '</div>' +
    '</aside>' +
  '</div></form><div style="height:30px"></div></div>';
}

function checkoutFee() {
  const g = govById($('#fGov') ? $('#fGov').value : 'cairo');
  const sub = cartSubtotal();
  if (sub >= FREE_SHIP) return 0;
  return g ? g.fee : 50;
}

function paintCheckoutTotals() {
  if (!$('#fGov')) return;
  const fee = checkoutFee();
  const g = govById($('#fGov').value);
  $('#shipVal').textContent = fee === 0 ? 'مجاني' : fmt(fee) + ' ج.م';
  $('#totalVal').textContent = fmt(cartSubtotal() + fee) + ' ج.م';
  const d = $('#fDate');
  if (d && g) {
    const asap = d.querySelector('option[value="asap"]');
    if (asap) asap.textContent = 'أسرع وقت ممكن (' + g.time + ')';
  }
}

function placeOrder(e) {
  e.preventDefault();
  const form = e.target;
  const F = form.elements;
  const name = F['name'].value.trim();
  const phone = F['phone'].value.replace(/[\s-]/g, '');
  const area = F['area'].value.trim();
  const address = F['address'].value.trim();
  const gov = govById(F['gov'].value) || GOVS[0];
  const pay = F['pay'].value;

  let ok = true;
  const mark = (el, bad) => {
    const f = el.closest('.field');
    if (f) f.classList.toggle('invalid', bad);
    if (bad) ok = false;
  };
  mark($('#fName'), name.length < 3);
  mark($('#fPhone'), !/^01[0125][0-9]{8}$/.test(phone));
  mark($('#fArea'), area.length < 3);
  mark($('#fAddr'), address.length < 10);
  const agreed = $('#fAgree').checked;
  $('#agreeErr').style.display = agreed ? 'none' : 'block';
  if (!agreed) ok = false;
  if (!ok) {
    const first = $('.field.invalid');
    if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  const sub = cartSubtotal();
  const fee = checkoutFee();
  const d = new Date();
  const stamp = String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
  const no = 'LF-' + stamp + '-' + String(Math.floor(1000 + Math.random() * 9000));
  const dateSel = $('#fDate');
  const order = {
    no: no,
    at: d.toISOString(),
    name: name, phone: phone, area: area, address: address,
    gov: gov.name, govTime: gov.time,
    date: dateSel.options[dateSel.selectedIndex].text,
    slot: F['slot'].value,
    note: F['note'].value.trim(),
    pay: pay === 'cod' ? 'الدفع عند الاستلام' : 'تحويل إنستاباي',
    items: cart.map(i => ({ id: i.id, name: byId(i.id).name, price: byId(i.id).price, qty: i.qty })),
    subtotal: sub, fee: fee, total: sub + fee
  };

  let orders = [];
  try { orders = JSON.parse(localStorage.getItem(ORDER_KEY) || '[]'); } catch (err) { orders = []; }
  if (!Array.isArray(orders)) orders = [];
  orders.unshift(order);
  localStorage.setItem(ORDER_KEY, JSON.stringify(orders.slice(0, 30)));

  submitOrder(order);

  cart = [];
  saveCart(); paintBadge();
  location.hash = '#/order/' + no;
}

function viewOrder(no) {
  let order = null;
  try {
    const orders = JSON.parse(localStorage.getItem(ORDER_KEY) || '[]');
    order = (orders || []).find(o => o.no === no);
  } catch (e) { order = null; }

  if (!order) {
    return '<div class="wrap"><div class="empty"><h3>الأوردر مش موجود</h3><p>لو كنت لسه طلبت، ابعتلنا رقم الأوردر على واتساب وإحنا نتابعه معاك.</p>' +
      '<a class="btn btn-wa btn-sm" style="margin-top:14px" target="_blank" rel="noopener" href="' + waLink('السلام عليكم، محتاج أتابع أوردر رقم ' + no) + '">' + I.wa + ' تواصل على واتساب</a></div></div>';
  }

  const waText = 'أوردر جديد من الموقع\nرقم الأوردر: ' + order.no + '\nالاسم: ' + order.name + '\nالموبايل: ' + order.phone + '\nالمحافظة: ' + order.gov + ' - ' + order.area + '\nالعنوان: ' + order.address + '\nالميعاد: ' + order.date + ' / ' + order.slot + '\nالدفع: ' + order.pay +
    '\nالطلبات:\n' + order.items.map(i => '- ' + i.name + ' × ' + i.qty + ' = ' + egp(i.price * i.qty)).join('\n') +
    '\nالإجمالي: ' + egp(order.total) + (order.note ? '\nكارت الإهداء: ' + order.note : '');

  return '<div class="wrap"><div class="success">' +
    '<div class="tick">' + '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m4 12.5 5 5L20 6.5"/></svg>' + '</div>' +
    '<h1>وصلنا أوردرك يا ' + esc(order.name.split(' ')[0]) + ' 🎁</h1>' +
    '<p>هنتواصل معاك على ' + esc(order.phone) + ' في خلال ساعات العمل لتأكيد التوصيل. رقم أوردرك محفوظ عندك.</p>' +
    '<div class="order-box">' +
      '<div class="order-no"><span class="muted" style="font-size:13px">رقم الأوردر</span><b>' + esc(order.no) + '</b></div>' +
      '<div class="order-meta">' +
        '<div><span>التوصيل</span><span>' + esc(order.gov) + ' — ' + esc(order.area) + '</span></div>' +
        '<div><span>الميعاد</span><span>' + esc(order.date) + ' · ' + esc(order.slot) + '</span></div>' +
        '<div><span>طريقة الدفع</span><span>' + esc(order.pay) + '</span></div>' +
        '<div><span>الإجمالي</span><span>' + fmt(order.total) + ' ج.م</span></div>' +
      '</div>' +
      '<div style="border-top:1px dashed var(--line);margin:14px 0;padding-top:10px">' +
        order.items.map(i => '<div class="sum-row"><span>' + esc(i.name) + ' × ' + i.qty + '</span><span>' + fmt(i.price * i.qty) + ' ج.م</span></div>').join('') +
      '</div>' +
      '<a class="btn btn-wa btn-block" href="' + waLink(waText) + '" target="_blank" rel="noopener">' + I.wa + ' ابعت تفاصيل الأوردر على واتساب</a>' +
      '<p class="note" style="text-align:center">لو حصل أي تغيير في العنوان أو الميعاد، كلمنا على واتساب وبنعدله قبل الشحن.</p>' +
    '</div>' +
    '<div style="margin-top:22px"><a class="btn btn-ghost" href="#/shop">كمل تسوق</a></div>' +
  '</div></div>';
}

/* ---------------- static pages ---------------- */
function viewDelivery() {
  return '<div class="wrap"><div class="page-head"><h1>التوصيل والأسعار</h1><p>بنوصل لكل محافظات مصر، وده الجدول بالأسعار والمدد</p></div>' +
  '<div class="prose">' +
    '<table class="table"><thead><tr><th>المحافظة</th><th>مدة التوصيل</th><th>سعر الشحن</th></tr></thead><tbody>' +
      GOVS.map(g => '<tr><td>' + esc(g.name) + '</td><td>' + esc(g.time) + '</td><td>' + fmt(g.fee) + ' ج.م</td></tr>').join('') +
    '</tbody></table>' +
    '<h2>الشحن مجاني</h2><p>أي أوردر إجماليه ١,٥٠٠ ج.م أو أكتر، الشحن عليه مجاني لكل المحافظات.</p>' +
    '<h2>مواعيد التجهيز</h2><p>الأوردرات اللي بتوصلنا قبل الساعة ٤ العصر بنجهزها في نفس اليوم. اللي بعد كده بتطلع تاني يوم الصبح.</p>' +
    '<h2>الورد والشوكولاتة</h2><p>الورد والشوكولاتة بنوصلها في نفس اليوم جوه القاهرة والجيزة، وبننسق معاك على واتساب قبل التوصيل عشان حد يكون موجود يستلم.</p>' +
    '<h2>قبل ما يطلع الأوردر</h2><p>بنكلم كل عميل على واتساب لتأكيد العنوان والميعاد. لو ما قدرناش نوصلك على الرقم، بنستنى ٢٤ ساعة قبل ما نلغي الأوردر.</p>' +
    '<h2>تتبع الأوردر</h2><p>بعد ما الأوردر يطلع، بيوصلك على واتساب اسم المندوب ورقمه ووقت الوصول التقريبي.</p>' +
  '</div></div>';
}

function viewReturns() {
  return '<div class="wrap"><div class="page-head"><h1>الاستبدال والاسترجاع</h1><p>بسيطة ومن غير تعقيد</p></div>' +
  '<div class="prose">' +
    '<h2>خلال ٣ أيام</h2><p>تقدر تطلب استبدال أو استرجاع خلال ٣ أيام من يوم الاستلام، بشرط إن الهدية ما اتفتحتش والتغليف سليم.</p>' +
    '<h2>المنتجات المستثناة</h2><ul>' +
      '<li>الورد الطبيعي والورد المجفف</li><li>الشوكولاتة والحلويات</li>' +
      '<li>المنتجات المحفور عليها اسم أو تاريخ (سلسلة، محفظة، لوحة)</li>' +
      '<li>العطور اللي اتفتحت أو اتستخدمت</li></ul>' +
    '<h2>إزاي تطلب استبدال</h2><p>ابعتلنا رقم الأوردر وصورة للمنتج على واتساب، وإحنا نرتب معاك استلام المندوب خلال ٤٨ ساعة. لو المشكلة من عندنا، الشحن علينا.</p>' +
    '<h2>الاسترجاع</h2><p>فلوسك بترجع على نفس طريقة الدفع خلال ٣ لـ ٧ أيام عمل من استلام المنتج. في حالة الدفع عند الاستلام، التحويل بيتم على فودافون كاش أو إنستاباي.</p>' +
    '<h2>هدية وصلت تالفة</h2><p>لو الهدية وصلت مكسورة أو مش مطابقة، صوّرها وابعتلنا في نفس اليوم وإحنا نستبدلها على حسابنا في أسرع وقت.</p>' +
    '<p><a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="' + waLink('السلام عليكم، عايز أطلب استبدال أو استرجاع') + '">' + I.wa + ' كلمنا على واتساب</a></p>' +
  '</div></div>';
}

function viewAbout() {
  return '<div class="wrap"><div class="page-head"><h1>مين إحنا</h1><p>لمسة فرح — هدايا بتتجهز بإيد، مش من الرف</p></div>' +
  '<div class="prose">' +
    '<p>لمسة فرح بدأت من استوديو صغير في القاهرة، بفكرة واحدة: الهدية مش منتج بتشتريه وخلاص، هي إحساس بيوصلك. عشان كده بنختار كل حاجة بنفسنا، بنغلفها، وبنكتب الكارت بخط اليد.</p>' +
    '<p>بنشتغل مع موردين محليين للورد والشوكولاتة، وبنستورد العطور ومستحضرات العناية من موردين معتمدين. كل بوكس بيتجهز قبل الشحن بساعات، عشان يوصلك طازة ومرتب.</p>' +
    '<h2>بنشتغل إزاي</h2><ul>' +
      '<li>بتختار الهدية من الموقع أو بتكلمنا على واتساب.</li>' +
      '<li>بنأكد معاك العنوان والميعاد والكارت.</li>' +
      '<li>بنجهز ونغلف ونصوّر الأوردر قبل ما يطلع.</li>' +
      '<li>بيوصلك في الميعاد، وبنطمن عليك بعد التسليم.</li></ul>' +
    '<h2>بنشتغل مع مين</h2><p>أفراد، شركات بتهدي عملاءها وموظفيها، وأفراح ومناسبات. لو عندك أوردر بالكمية كلمنا على واتساب وبنعملك عرض سعر.</p>' +
  '</div></div>';
}

function viewContact() {
  return '<div class="wrap"><div class="page-head"><h1>تواصل معنا</h1><p>بنرد على واتساب من ١٠ الصبح لـ ٩ بالليل</p></div>' +
  '<div class="prose">' +
    '<div class="info-box" style="margin-top:8px">' +
      '<div class="info-row">' + I.wa + '<div><b>واتساب</b><a href="https://wa.me/' + WHATSAPP + '" target="_blank" rel="noopener" style="color:var(--brand);font-weight:700">0112 467 5297</a></div></div>' +
      '<div class="info-row">' + I.phone + '<div><b>تليفون</b>0112 467 5297</div></div>' +
      '<div class="info-row">' + I.gift + '<div><b>إيميل</b><a href="mailto:' + EMAIL + '" style="color:var(--brand);font-weight:700">' + EMAIL + '</a></div></div>' +
      '<div class="info-row">' + I.truck + '<div><b>مواعيد العمل</b>كل يوم من ١٠ صباحاً لـ ٩ مساءً</div></div>' +
    '</div>' +
    '<h2>أوردرات الشركات والمناسبات</h2><p>لو محتاج كمية أو تغليف مخصص ببراند شركتك، ابعتلنا التفاصيل على واتساب وإحنا نجهزلك عرض سعر في نفس اليوم.</p>' +
    '<p style="margin-top:18px"><a class="btn btn-wa" target="_blank" rel="noopener" href="' + waLink('السلام عليكم، عايز أستفسر عن هدية') + '">' + I.wa + ' ابعتلنا على واتساب</a></p>' +
  '</div></div>';
}

/* ---------------- router ---------------- */
function setActiveNav(key) {
  $$('.nav a').forEach(a => a.classList.toggle('on', a.dataset.nav === key));
}

function render() {
  const raw = location.hash.replace(/^#/, '');
  const parts = raw.split('?');
  const seg = parts[0].split('/').filter(Boolean);
  const params = new URLSearchParams(parts[1] || '');
  const app = $('#app');
  let html = '';
  let title = 'لمسة فرح | بوكسات هدايا وورود وشوكولاتة — توصيل القاهرة والجيزة';

  if (seg.length === 0) { html = viewHome(); setActiveNav('home'); }
  else if (seg[0] === 'shop') { html = viewShop(params); setActiveNav('shop'); title = 'كل الهدايا | لمسة فرح'; }
  else if (seg[0] === 'c' && seg[1]) { html = viewShop(new URLSearchParams('cat=' + seg[1])); setActiveNav('shop'); title = catName(seg[1]) + ' | لمسة فرح'; }
  else if (seg[0] === 'o' && seg[1]) { html = viewShop(new URLSearchParams('occ=' + seg[1])); setActiveNav('occ'); title = 'هدايا ' + occName(seg[1]) + ' | لمسة فرح'; }
  else if (seg[0] === 'p' && seg[1]) { html = viewProduct(seg[1]); setActiveNav('shop'); const p = byId(seg[1]); title = (p ? p.name + ' | ' : '') + 'لمسة فرح'; }
  else if (seg[0] === 'cart') { html = viewCart(); title = 'السلة | لمسة فرح'; }
  else if (seg[0] === 'checkout') { html = viewCheckout(); title = 'إتمام الطلب | لمسة فرح'; }
  else if (seg[0] === 'order' && seg[1]) { html = viewOrder(seg[1]); title = 'تم استلام أوردرك | لمسة فرح'; }
  else if (seg[0] === 'delivery') { html = viewDelivery(); setActiveNav('delivery'); title = 'التوصيل والأسعار | لمسة فرح'; }
  else if (seg[0] === 'returns') { html = viewReturns(); title = 'الاستبدال والاسترجاع | لمسة فرح'; }
  else if (seg[0] === 'about') { html = viewAbout(); title = 'مين إحنا | لمسة فرح'; }
  else if (seg[0] === 'contact') { html = viewContact(); setActiveNav('contact'); title = 'تواصل معنا | لمسة فرح'; }
  else { html = viewNotFound(); }

  app.innerHTML = html;
  document.title = title;
  paintBadge();
  if (seg[0] === 'checkout') paintCheckoutTotals();
  if (seg[0] === 'p') {
    const v = $('#qtyVal');
    if (v) v.textContent = '1';
  }
}

/* ---------------- events ---------------- */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (el) {
    const act = el.dataset.act;
    const id = el.dataset.id;
    if (act === 'qadd') { addToCart(id, 1); }
    else if (act === 'addp') {
      const q = $('#qtyVal');
      addToCart(id, q ? parseInt(q.textContent, 10) || 1 : 1);
    }
    else if (act === 'qty') {
      const v = $('#qtyVal');
      if (v) v.textContent = String(Math.max(1, Math.min(20, (parseInt(v.textContent, 10) || 1) + parseInt(el.dataset.d, 10))));
    }
    else if (act === 'qtyc') {
      const line = cart.find(i => i.id === id);
      if (line) setQty(id, line.qty + parseInt(el.dataset.d, 10));
    }
    else if (act === 'rm') { removeLine(id); }
    return;
  }

  if (e.target.closest('#menuBtn')) { $('#mm').classList.add('open'); return; }
  if (e.target.closest('#mmClose') || e.target.id === 'mm') { $('#mm').classList.remove('open'); return; }
  if (e.target.closest('#mm a')) { $('#mm').classList.remove('open'); }
});

document.addEventListener('change', e => {
  if (e.target.id === 'sortSel') {
    const p = new URLSearchParams((location.hash.split('?')[1] || ''));
    if (e.target.value === 'featured') p.delete('sort'); else p.set('sort', e.target.value);
    const qs = p.toString();
    location.hash = '#/shop' + (qs ? '?' + qs : '');
  }
  if (e.target.id === 'fGov') paintCheckoutTotals();
  if (e.target.name === 'pay') {
    $$('#payGroup .radio').forEach(l => l.classList.toggle('on', l.contains(e.target)));
  }
});

document.addEventListener('submit', e => {
  if (e.target.id === 'searchForm') {
    e.preventDefault();
    const v = $('#q').value.trim();
    if (v) location.hash = '#/shop?q=' + encodeURIComponent(v);
    else location.hash = '#/shop';
  }
  if (e.target.id === 'checkoutForm') placeOrder(e);
});

window.addEventListener('hashchange', () => {
  render();
  window.scrollTo(0, 0);
});

window.addEventListener('scroll', () => {
  const h = $('#hdr');
  if (h) h.classList.toggle('scrolled', window.scrollY > 8);
}, { passive: true });

/* ---------------- init ---------------- */
(function init() {
  const y = $('#yr');
  if (y) y.textContent = new Date().getFullYear();
  paintBadge();
  render();
})();

/* ---------- order capture ---------- */
function submitOrder(order) {
  fetch(ORDERS_API, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action: 'order', order: order }),
    keepalive: true
  }).then(function (r) { return r.ok ? r.json() : Promise.reject(new Error('http')); })
    .then(function (j) { if (!j || !j.ok) queueOrder(order); })
    .catch(function () { queueOrder(order); });
}

function queueOrder(order) {
  try {
    var q = JSON.parse(localStorage.getItem(PENDING_KEY) || '[]');
    if (!Array.isArray(q)) q = [];
    if (q.some(function (o) { return o.no === order.no; })) return;
    q.push(order);
    localStorage.setItem(PENDING_KEY, JSON.stringify(q.slice(-40)));
  } catch (e) {}
}

function flushPending() {
  var q = [];
  try { q = JSON.parse(localStorage.getItem(PENDING_KEY) || '[]'); } catch (e) { return; }
  if (!Array.isArray(q) || !q.length) return;
  var left = [];
  q.forEach(function (o) {
    fetch(ORDERS_API, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'order', order: o })
    }).then(function (r) { return r.ok ? r.json() : Promise.reject(new Error('http')); })
      .then(function (j) { if (!j || !j.ok) left.push(o); })
      .catch(function () { left.push(o); });
  });
  setTimeout(function () {
    try { localStorage.setItem(PENDING_KEY, JSON.stringify(left)); } catch (e) {}
  }, 5000);
}

flushPending();
