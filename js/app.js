/* ================================================================
   দোকানের তথ্য — এখানে নিজের নম্বর, চার্জ আর দাম বসান
   ================================================================ */
const CONFIG = {
  shopName: 'খেজুর বাড়ি',
  // দেশের কোডসহ, + বা স্পেস ছাড়া। যেমন: 8801712345678
  whatsapp: '8801XXXXXXXXX',
  phoneDisplay: '০১XXX-XXXXXX',
  delivery: { dhaka: 70, outside: 130 },
};

/* দাম: half = ৫০০ গ্রাম, kg = ১ কেজি। ৩ ও ৫ কেজির দাম নিজে থেকে হিসাব হয় (kg × ৩, kg × ৫)।
   আলাদা দাম দিতে চাইলে kg3 / kg5 বসিয়ে দিন, যেমন: weightOptions({ half: 750, kg: 1450, kg3: 4200 }) */
const weightOptions = ({ half, kg, kg3, kg5 }) => [
  { label: '৫০০ গ্রাম', price: half },
  { label: '১ কেজি', price: kg },
  { label: '৩ কেজি', price: kg3 ?? kg * 3 },
  { label: '৫ কেজি', price: kg5 ?? kg * 5 },
];
const boxOptions = (box) => [
  { label: '১ বক্স', price: box },
  { label: '৩ বক্স', price: box * 3 },
  { label: '৫ বক্স', price: box * 5 },
];

/* sweet/soft = ১–১০ (ম্যাপ আর খোঁজার জন্য)। tags: daily, iftar, gift, sugar */
const PRODUCTS = [
  {
    id: 'ajwa-premium',
    name: 'আজওয়া প্রিমিয়াম',
    mapLabel: 'আজওয়া',
    origin: 'মদিনা, সৌদি আরব',
    about: 'মদিনার সবচেয়ে পরিচিত খেজুর। রং প্রায় কালো, খোসা হালকা কোঁচকানো, ভেতরটা নরম আর আঁশ কম। মিষ্টি কম, হালকা ফলের মতো স্বাদ, তাই একসাথে কয়েকটা খাওয়া যায়। হাদিসে আজওয়ার কথা আছে বলে অনেকে সকালে খালি পেটে ৭টা করে খান। এটা বড় দানার বাছাই করা আজওয়া।',
    taste: 'হালকা মিষ্টি', texture: 'নরম', goodFor: 'সকালে খালি পেটে, রোজ খাওয়া, উপহার',
    img: 'ajwa-premium-dates-1',
    gallery: ['ajwa-premium-dates-2', 'ajwa-premium-dates-3', 'ajwa-premium-dates-4', 'ajwa-premium-dates-5'],
    options: weightOptions({ half: 750, kg: 1450 }),
    sweet: 4.4, soft: 6.6, tags: ['daily', 'gift', 'sugar'],
  },
  {
    id: 'ajwa-medium',
    name: 'আজওয়া আল মদিনা (মিডিয়াম)',
    mapLabel: 'আজওয়া মিডিয়াম',
    origin: 'মদিনা, সৌদি আরব',
    about: 'স্বাদ আর গুণে প্রিমিয়াম আজওয়ার মতোই, শুধু দানা মাঝারি সাইজের। তাই দাম কেজিতে ২০০ টাকা কম। পরিবারের সবাই মিলে রোজ খাওয়ার জন্য বা ৩–৫ কেজি একসাথে নিতে চাইলে এটাই সাশ্রয়ী।',
    taste: 'হালকা মিষ্টি', texture: 'নরম', goodFor: 'রোজ খাওয়া, পরিবারের জন্য বেশি পরিমাণে',
    img: 'ajwa-al-madinah-medium-dates-1',
    gallery: ['ajwa-al-madinah-medium-dates-2', 'ajwa-al-madinah-medium-dates-3', 'ajwa-al-madinah-medium-dates-4', 'ajwa-al-madinah-medium-dates-5'],
    options: weightOptions({ half: 650, kg: 1250 }),
    sweet: 3.9, soft: 5.4, tags: ['daily', 'iftar', 'sugar'], labelLeft: true,
  },
  {
    id: 'mabroom',
    name: 'মাবরুম',
    mapLabel: 'মাবরুম',
    origin: 'মদিনা, সৌদি আরব',
    about: 'লম্বাটে, সরু দানা, রং লালচে বাদামি, খোসা পাতলা। ভেতরটা একটু শক্ত, তাই চিবিয়ে খেতে হয়, আর সেটাই এর মজা। মিষ্টি হালকা, হাতে চটচটে লাগে না। যাঁরা খুব মিষ্টি খেজুর পছন্দ করেন না, তাঁদের সবচেয়ে প্রিয়।',
    taste: 'হালকা মিষ্টি', texture: 'চিবিয়ে খেতে হয়', goodFor: 'কম মিষ্টি যাঁদের পছন্দ, ইফতার, রোজ খাওয়া',
    img: 'mabroom-premium-dates-1',
    gallery: ['mabroom-premium-dates-2', 'mabroom-premium-dates-3', 'mabroom-premium-dates-4', 'mabroom-premium-dates-5'],
    options: weightOptions({ half: 780, kg: 1500 }),
    sweet: 3.2, soft: 2.8, tags: ['daily', 'iftar', 'sugar'],
  },
  {
    id: 'safawi',
    name: 'সাফাবি / কালমি',
    mapLabel: 'সাফাবি',
    origin: 'মদিনা, সৌদি আরব',
    about: 'মদিনার আরেকটা জনপ্রিয় খেজুর, দেখতে লম্বা আর গাঢ় বাদামি। মিষ্টি আর নরম দুটোই মাঝামাঝি, তাই ছোট-বড় প্রায় সবার ভালো লাগে। দামেও সাশ্রয়ী, এজন্য ইফতার মাহফিল বা বড় পরিবারের জন্য ৩–৫ কেজি একসাথে নেওয়া হয় বেশি।',
    taste: 'মাঝারি মিষ্টি', texture: 'নরম আর চিবানোর মাঝামাঝি', goodFor: 'ইফতারে অনেকের জন্য, সবার পছন্দ',
    img: 'safawi-kalmi-premium-dates-1',
    gallery: ['safawi-kalmi-premium-dates-3', 'safawi-kalmi-premium-dates-4'],
    options: weightOptions({ half: 600, kg: 1150 }),
    sweet: 5.8, soft: 4.9, tags: ['iftar', 'daily'],
  },
  {
    id: 'medjool',
    name: 'মেডজুল (লার্জ)',
    mapLabel: 'মেডজুল',
    origin: 'মিশর',
    about: 'সবচেয়ে বড় দানার খেজুরগুলোর একটা, একেকটা প্রায় বুড়ো আঙুলের সমান। ভেতরটা রসালো আর খুব নরম, স্বাদ অনেকটা ক্যারামেলের মতো। একটা-দুটো খেলেই পেট ভরে যায়। দেখতে সুন্দর বলে উপহার দেওয়ার জন্য সবচেয়ে বেশি নেওয়া হয়।',
    taste: 'বেশ মিষ্টি, ক্যারামেলের মতো', texture: 'খুব নরম, রসালো', goodFor: 'উপহার, অতিথি আপ্যায়ন',
    img: 'egyptian-medjool-large-dates-1',
    gallery: ['egyptian-medjool-large-dates-2'],
    options: weightOptions({ half: 900, kg: 1750 }),
    sweet: 8.1, soft: 8.3, tags: ['gift'],
  },
  {
    id: 'sukkari-rotab',
    name: 'সুক্কারি রুতাব',
    mapLabel: 'সুক্কারি রুতাব',
    origin: 'কাসিম, সৌদি আরব',
    about: '“সুক্কারি” মানে চিনির মতো। রুতাব হলো আধা-পাকা নরম অবস্থা, তাই খেজুরটা সোনালি রঙের, খুব রসালো আর মুখে দিলেই গলে যায়। মিষ্টি অনেক বেশি, মধুর মতো। বাচ্চারা খুব পছন্দ করে। নরম বলে ফ্রিজে রাখা ভালো।',
    taste: 'খুব মিষ্টি, মধুর মতো', texture: 'মুখে গলে যায়', goodFor: 'মিষ্টি যাঁদের পছন্দ, বাচ্চাদের জন্য',
    img: 'sukkari-rotab-dates-premium-1',
    gallery: ['sukkari-rotab-dates-premium-2', 'sukkari-rotab-dates-premium-3'],
    options: weightOptions({ half: 600, kg: 1150 }),
    sweet: 9.3, soft: 9.3, tags: ['daily'],
  },
  {
    id: 'sukkari-mufattal',
    name: 'সুক্কারি মুফাত্তাল',
    mapLabel: 'মুফাত্তাল',
    origin: 'কাসিম, সৌদি আরব',
    about: 'একই সুক্কারি খেজুর, তবে একটু শুকিয়ে নেওয়া। তাই দানা ঝুরঝুরে, চিবোলে ভেঙে যায়, মুখে মিলিয়ে যায়। মিষ্টি বেশি কিন্তু হাতে চটচটে লাগে না। শুকনো বলে বাইরে রাখলেও অনেকদিন ভালো থাকে।',
    taste: 'বেশ মিষ্টি', texture: 'ঝুরঝুরে, হালকা শুকনো', goodFor: 'চায়ের সাথে, অনেকদিন রেখে খাওয়া',
    img: 'sukkari-mufattal-dates-premium-1',
    gallery: ['sukkari-mufattal-dates-premium-2', 'sukkari-mufattal-dates-premium-3'],
    options: weightOptions({ half: 580, kg: 1100 }),
    sweet: 7.9, soft: 3.4, tags: ['daily', 'iftar'],
  },
  {
    id: 'stuffed',
    name: 'বাদাম-তিল ভরা খেজুর',
    mapLabel: 'বাদাম ভরা',
    origin: 'সৌদি আরব',
    about: 'খেজুরের বিচি সরিয়ে ভেতরে আস্ত কাঠবাদাম দেওয়া, ওপরে তিল ছড়ানো। খেজুরের মিষ্টির সাথে বাদামের কুড়মুড়ে ভাব, একসাথে দারুণ লাগে। সুন্দর বক্সে আসে, তাই দাওয়াত, বিয়ে বা ঈদে উপহার দেওয়ার জন্য ভালো।',
    taste: 'মিষ্টি, সাথে বাদামের স্বাদ', texture: 'নরম, ভেতরে কুড়মুড়ে বাদাম', goodFor: 'উপহার, দাওয়াত, ঈদ',
    img: 'premium-almond-sesame-stuffed-dates-1',
    gallery: [],
    options: boxOptions(1450),
    sweet: 6.9, soft: 7.6, tags: ['gift'],
  },
];

/* ================================================================ */

const $ = (s, r = document) => r.querySelector(s);
const BN = '০১২৩৪৫৬৭৮৯';
const bn = (n) => String(n).replace(/\d/g, (d) => BN[d]);
const numBn = new Intl.NumberFormat('bn-BD');
const taka = (n) => '৳' + numBn.format(n);
const imgSm = (k) => `images/sm/${k}.jpg`;
const imgLg = (k) => `images/products/${k}.webp`;
const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const defaultOpt = (p) => (p.options.length === 4 ? 1 : 0); // ১ কেজি / ১ বক্স
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- cart ---------- */
const CART_KEY = 'khejur-cart-v2';
let cart = [];
try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { cart = []; }
cart = cart.filter((i) => byId[i.id] && byId[i.id].options[i.opt]);

const saveCart = () => {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch { /* private mode */ }
  renderCart();
};
const lineOf = (i) => {
  const p = byId[i.id]; const o = p.options[i.opt];
  return { p, o, total: o.price * i.qty };
};
const subtotal = () => cart.reduce((s, i) => s + lineOf(i).total, 0);
const count = () => cart.reduce((s, i) => s + i.qty, 0);
const area = () => ($('input[name="area"]:checked')?.value || 'dhaka');
const fee = () => CONFIG.delivery[area()];

function addToCart(id, opt, { silent = false } = {}) {
  const ex = cart.find((i) => i.id === id && i.opt === opt);
  if (ex) ex.qty += 1; else cart.push({ id, opt, qty: 1 });
  saveCart();
  const p = byId[id];
  if (!silent) toast(`${p.name} (${p.options[opt].label}) ব্যাগে রাখা হয়েছে`);
}
/* এক ক্লিকে অর্ডার: ব্যাগে না থাকলে রাখে, তারপর সেখানেই অর্ডার উইন্ডো খোলে */
function orderNow(id, opt) {
  if (!cart.some((i) => i.id === id && i.opt === opt)) addToCart(id, opt, { silent: true });
  openCheckout();
}
function openCheckout() {
  document.querySelectorAll('dialog[open]').forEach((d) => d.close());
  if (!cart.length) {
    toast('আগে একটা খেজুর বেছে নিন');
    $('#khejur').scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth' });
    return;
  }
  $('#coMain').hidden = false;
  $('#coFoot').hidden = false;
  $('#coDone').hidden = true;
  $('#formErr').textContent = '';
  const dlg = $('#checkoutDialog');
  dlg.showModal();
  $('#coTitle').focus();
}
function setQty(idx, qty) {
  if (qty <= 0) cart.splice(idx, 1); else cart[idx].qty = Math.min(qty, 99);
  saveCart();
}

/* ---------- products ---------- */
const unitOf = (p) => (p.options.length === 4 ? 'কেজি' : 'বক্স');

/* compact = product cards (dropdown), full = dialog + finder (pills) */
const buyBlock = (p, mode = 'compact') => {
  const d = defaultOpt(p);
  const chooser = mode === 'compact'
    ? `<div class="select-wrap">
        <select data-select aria-label="${esc(p.name)}: পরিমাণ বাছুন">
          ${p.options.map((o, i) => `<option value="${i}"${i === d ? ' selected' : ''}>${o.label}</option>`).join('')}
        </select>
        <svg class="icon" aria-hidden="true"><use href="#i-chev"/></svg>
      </div>`
    : `<div class="pills" role="radiogroup" aria-label="${esc(p.name)}: পরিমাণ">
        ${p.options.map((o, i) => `<button type="button" role="radio" aria-checked="${i === d}" tabindex="${i === d ? 0 : -1}" data-opt="${i}">${o.label}</button>`).join('')}
      </div>`;
  return `
    <div class="buy buy-${mode}" data-id="${p.id}">
      ${mode === 'compact'
        ? `<div class="buy-row"><p class="price" aria-live="polite">${taka(p.options[d].price)}</p>${chooser}</div>`
        : `${chooser}<div class="buy-row"><p class="price" aria-live="polite">${taka(p.options[d].price)}</p></div>`}
      <div class="buy-actions">
        <button class="btn btn-icon" type="button" data-add aria-label="${esc(p.name)} ব্যাগে রাখুন" title="ব্যাগে রাখুন">
          <svg class="icon" aria-hidden="true"><use href="#i-cart-plus"/></svg>
        </button>
        <button class="btn btn-dark" type="button" data-now>${mode === 'compact' ? 'অর্ডার করুন' : 'এখনই অর্ডার করুন'}</button>
      </div>
    </div>`;
};

const factsBlock = (p) => `
  <dl class="facts">
    <div><dt>স্বাদ</dt><dd>${esc(p.taste)}</dd></div>
    <div><dt>খেতে</dt><dd>${esc(p.texture)}</dd></div>
    <div><dt>যার জন্য ভালো</dt><dd>${esc(p.goodFor)}</dd></div>
  </dl>`;

function renderProducts() {
  $('#productList').innerHTML = PRODUCTS.map((p) => `
    <li class="card" id="p-${p.id}">
      <button class="card-media" type="button" data-detail="${p.id}" aria-label="${esc(p.name)}: বিস্তারিত ও ছবি দেখুন">
        <img src="${imgSm(p.img)}" width="720" height="720" loading="lazy" alt="">
        ${p.gallery.length ? `<span class="card-badge">${bn(p.gallery.length + 1)}টা ছবি</span>` : ''}
      </button>
      <div class="card-body">
        <p class="card-origin">${esc(p.origin)}</p>
        <h3 class="card-title"><button type="button" data-detail="${p.id}">${esc(p.name)}</button></h3>
        <p class="card-desc">${esc(p.about)}</p>
        <button class="card-more" type="button" data-detail="${p.id}" aria-label="${esc(p.name)}: পুরো বিবরণ পড়ুন">পুরো বিবরণ</button>
        ${buyBlock(p, 'compact')}
      </div>
    </li>`).join('');
}

const selectedOpt = (buy) => {
  const sel = buy.querySelector('[data-select]');
  if (sel) return +sel.value;
  const on = buy.querySelector('[aria-checked="true"]');
  return on ? +on.dataset.opt : 0;
};
const updatePrice = (buy) => { buy.querySelector('.price').textContent = taka(byId[buy.dataset.id].options[selectedOpt(buy)].price); };

document.addEventListener('change', (e) => {
  if (e.target.matches('[data-select]')) updatePrice(e.target.closest('.buy'));
});

document.addEventListener('click', (e) => {
  const optBtn = e.target.closest('.pills [data-opt]');
  if (optBtn) {
    optBtn.parentElement.querySelectorAll('[data-opt]').forEach((b) => {
      b.setAttribute('aria-checked', b === optBtn);
      b.tabIndex = b === optBtn ? 0 : -1;
    });
    updatePrice(optBtn.closest('.buy'));
    return;
  }
  const add = e.target.closest('[data-add]');
  if (add) {
    const buy = add.closest('.buy');
    addToCart(buy.dataset.id, selectedOpt(buy));
    add.closest('dialog')?.close();
    return;
  }
  const now = e.target.closest('[data-now]');
  if (now) { const buy = now.closest('.buy'); orderNow(buy.dataset.id, selectedOpt(buy)); return; }
  const det = e.target.closest('[data-detail]');
  if (det) { openDetail(det.dataset.detail); return; }
  const q = e.target.closest('[data-qty]');
  if (q) { const [idx, d] = q.dataset.qty.split(':').map(Number); setQty(idx, cart[idx].qty + d); return; }
  const rm = e.target.closest('[data-remove]');
  if (rm) { setQty(+rm.dataset.remove, 0); return; }
  if (e.target.closest('[data-close]')) { e.target.closest('dialog').close(); return; }
  if (e.target.closest('[data-checkout]')) { openCheckout(); return; }
  if (e.target.closest('[data-more]')) {
    $('#checkoutDialog').close();
    $('#khejur').scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth' });
  }
});

/* arrow keys inside size radiogroups */
document.addEventListener('keydown', (e) => {
  const b = e.target.closest('.pills [data-opt]');
  if (!b || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
  e.preventDefault();
  const all = [...b.parentElement.children];
  const dir = ['ArrowRight', 'ArrowDown'].includes(e.key) ? 1 : -1;
  const next = all[(all.indexOf(b) + dir + all.length) % all.length];
  next.focus(); next.click();
});

/* ---------- product detail dialog ---------- */
function openDetail(id) {
  const p = byId[id];
  const imgs = [p.img, ...p.gallery];
  $('#productDialogBody').innerHTML = `
    <button class="icon-btn sheet-close" type="button" data-close aria-label="বন্ধ করুন">
      <svg class="icon" aria-hidden="true"><use href="#i-x"/></svg>
    </button>
    <div class="gallery">
      <img class="gallery-main" id="galleryMain" src="${imgLg(imgs[0])}" width="1024" height="1024" alt="${esc(p.name)}">
      ${imgs.length > 1 ? `<div class="thumbs">${imgs.map((k, i) => `
        <button type="button" data-thumb="${k}" aria-label="ছবি ${bn(i + 1)}" aria-pressed="${i === 0}">
          <img src="${imgSm(k)}" width="120" height="120" alt="" loading="lazy">
        </button>`).join('')}</div>` : ''}
    </div>
    <div class="detail">
      <p class="card-origin">${esc(p.origin)}</p>
      <h2 id="pdName" tabindex="-1" autofocus>${esc(p.name)}</h2>
      <p class="detail-about">${esc(p.about)}</p>
      ${factsBlock(p)}
      ${buyBlock(p, 'full')}
    </div>`;
  $('#productDialog').showModal();
}
$('#productDialog').addEventListener('click', (e) => {
  const t = e.target.closest('[data-thumb]');
  if (t) {
    $('#galleryMain').src = imgLg(t.dataset.thumb);
    t.parentElement.querySelectorAll('[data-thumb]').forEach((b) => b.setAttribute('aria-pressed', b === t));
  }
});
document.querySelectorAll('dialog').forEach((d) => d.addEventListener('click', (e) => { if (e.target === d) d.close(); }));

/* ================================================================
   কোন খেজুরটা আপনার জন্য — interactive finder
   ================================================================ */
const PURPOSE = {
  any: { label: '', note: '' },
  daily: { label: 'রোজ খাওয়ার জন্যও', note: 'রোজ খাওয়ার জন্য যেগুলো সাশ্রয়ী আর একঘেয়ে লাগে না, সেগুলো আগে দেখানো হচ্ছে।' },
  iftar: { label: 'ইফতারে অনেকের জন্যও', note: 'ইফতারে অনেকের জন্য: সবার পছন্দ হয় আর কেজিতে দাম কম, এমন খেজুর আগে।' },
  gift: { label: 'উপহার দেওয়ার জন্যও', note: 'উপহারের জন্য: বড় দানা, দেখতে সুন্দর, বক্সে দেওয়ার মতো খেজুর আগে।' },
  sugar: { label: 'ডায়াবেটিস থাকলেও', note: 'মিষ্টি কমের দিকে সরিয়ে দিয়েছি। খেজুরেও চিনি আছে, দিনে কয়টা খাবেন তা ডাক্তারের কাছে জেনে নিন।', sweet: 3 },
};
const sweetWord = (v) => (v < 3.5 ? 'হালকা মিষ্টি' : v < 6 ? 'মাঝারি মিষ্টি' : v < 8 ? 'বেশ মিষ্টি' : 'খুব মিষ্টি');
const softWord = (v) => (v < 3.5 ? 'চিবিয়ে খাওয়া' : v < 6 ? 'মাঝামাঝি' : v < 8 ? 'নরম' : 'মুখে গলে যায়');

const finder = { sweet: 5, soft: 5, purpose: 'any' };
const pos = (sweet, soft) => ({ x: (sweet - 1) / 9 * 100, y: 100 - (soft - 1) / 9 * 100 });

function scoreAll() {
  return PRODUCTS.map((p) => {
    const dist = Math.hypot(p.sweet - finder.sweet, p.soft - finder.soft);
    const fits = finder.purpose !== 'any' && p.tags.includes(finder.purpose);
    const score = dist - (fits ? 1.6 : 0);
    const match = Math.max(5, Math.min(99, Math.round(100 - Math.max(0, score) * 12)));
    return { p, dist, score, match, fits };
  }).sort((a, b) => a.score - b.score);
}

function whyText(p, fits) {
  const ds = p.sweet - finder.sweet; const dt = p.soft - finder.soft;
  const bits = [
    Math.abs(ds) < 1.2 ? `মিষ্টি আপনার পছন্দের মতোই (${p.taste})`
      : ds > 0 ? `আপনি যতটা চাইছেন তার চেয়ে একটু বেশি মিষ্টি (${p.taste})`
        : `আপনি যতটা চাইছেন তার চেয়ে একটু কম মিষ্টি (${p.taste})`,
    Math.abs(dt) < 1.2 ? `খেতেও আপনার পছন্দমতো: ${p.texture}` : `খেতে ${p.texture}`,
  ];
  if (fits) bits.push(`${PURPOSE[finder.purpose].label} ভালো`);
  return bits.join('। ') + '।';
}

function renderMapDots() {
  const plot = $('#tasteMap');
  PRODUCTS.forEach((p) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'dot';
    b.dataset.detail = p.id;
    b.dataset.pid = p.id;
    const { x, y } = pos(p.sweet, p.soft);
    b.style.left = `${x}%`;
    b.style.top = `${y}%`;
    if (p.sweet > 6.6 || p.labelLeft) b.classList.add('dot-left');
    b.innerHTML = `<span class="dot-pin" aria-hidden="true"></span><span class="dot-label">${esc(p.mapLabel)}</span>`;
    b.setAttribute('aria-label', `${p.name}: ${p.taste}, ${p.texture}। বিস্তারিত দেখুন`);
    plot.appendChild(b);
  });
}

function renderFinder() {
  $('#oSweet').textContent = sweetWord(finder.sweet);
  $('#oSoft').textContent = softWord(finder.soft);
  $('#rSweet').setAttribute('aria-valuetext', sweetWord(finder.sweet));
  $('#rSoft').setAttribute('aria-valuetext', softWord(finder.soft));
  document.querySelectorAll('.range-field input').forEach((r) => r.style.setProperty('--fill', `${(r.value - 1) / 9 * 100}%`));

  const { x, y } = pos(finder.sweet, finder.soft);
  const you = $('#youPin');
  you.style.left = `${x}%`;
  you.style.top = `${y}%`;
  you.classList.toggle('you-left', finder.sweet > 6.6);
  you.classList.toggle('you-down', finder.soft > 8.6);

  const ranked = scoreAll();
  ranked.forEach((r, i) => {
    const dot = $(`.dot[data-pid="${r.p.id}"]`);
    dot.classList.toggle('is-best', i === 0);
    dot.classList.toggle('is-near', i > 0 && i < 3);
  });

  const best = ranked[0];
  const card = $('#matchCard');
  if (card.dataset.best === best.p.id && card.dataset.purpose === finder.purpose) {
    card.querySelector('.match-why').textContent = whyText(best.p, best.fits);
    card.querySelector('.match-score').textContent = `${bn(best.match)}% মিলেছে`;
    return;
  }
  card.dataset.best = best.p.id;
  card.dataset.purpose = finder.purpose;
  const p = best.p;
  card.innerHTML = `
    <p class="match-kicker">আপনার জন্য সবচেয়ে মানানসই</p>
    <div class="match-main">
      <button class="match-img" type="button" data-detail="${p.id}" aria-label="${esc(p.name)}: বিস্তারিত দেখুন">
        <img src="${imgSm(p.img)}" width="720" height="720" alt="">
      </button>
      <div class="match-title">
        <h3>${esc(p.name)}</h3>
        <span class="match-score">${bn(best.match)}% মিলেছে</span>
      </div>
    </div>
    <p class="match-why">${esc(whyText(p, best.fits))}</p>
    ${buyBlock(p, 'compact')}
    <div class="match-alt">
      <p>এগুলোও কাছাকাছি</p>
      <ul>${ranked.slice(1, 3).map((r) => `
        <li><button type="button" class="alt" data-detail="${r.p.id}">
          <img src="${imgSm(r.p.img)}" width="48" height="48" alt="" loading="lazy">
          <span><strong>${esc(r.p.name)}</strong><small>${esc(r.p.taste)}, ${taka(r.p.options[defaultOpt(r.p)].price)}/${unitOf(r.p)}</small></span>
        </button></li>`).join('')}
      </ul>
    </div>`;
  if (!reduceMotion()) { card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap'); }
}

function setFinder(sweet, soft) {
  finder.sweet = Math.round(Math.min(10, Math.max(1, sweet)) * 10) / 10;
  finder.soft = Math.round(Math.min(10, Math.max(1, soft)) * 10) / 10;
  $('#rSweet').value = finder.sweet;
  $('#rSoft').value = finder.soft;
  renderFinder();
}

function initFinder() {
  renderMapDots();
  $('#rSweet').addEventListener('input', (e) => setFinder(+e.target.value, finder.soft));
  $('#rSoft').addEventListener('input', (e) => setFinder(finder.sweet, +e.target.value));
  document.querySelectorAll('input[name="purpose"]').forEach((r) => r.addEventListener('change', () => {
    finder.purpose = r.value;
    const cfg = PURPOSE[r.value];
    $('#purposeNote').textContent = cfg.note;
    if (cfg.sweet != null && finder.sweet > cfg.sweet) setFinder(cfg.sweet, finder.soft);
    else renderFinder();
  }));

  /* drag (or tap) anywhere on the map to move the green "আপনার পছন্দ" pin */
  const plot = $('#tasteMap');
  let dragging = false;
  const fromPointer = (e) => {
    const r = plot.getBoundingClientRect();
    setFinder(1 + ((e.clientX - r.left) / r.width) * 9, 1 + (1 - (e.clientY - r.top) / r.height) * 9);
  };
  plot.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.dot')) return;
    dragging = true;
    plot.classList.add('dragging');
    plot.setPointerCapture(e.pointerId);
    fromPointer(e);
  });
  plot.addEventListener('pointermove', (e) => { if (dragging) fromPointer(e); });
  const stop = () => { dragging = false; plot.classList.remove('dragging'); };
  plot.addEventListener('pointerup', stop);
  plot.addEventListener('pointercancel', stop);
  renderFinder();
}

/* ---------- cart rendering ---------- */
function cartLines() {
  return cart.map((i, idx) => {
    const { p, o, total } = lineOf(i);
    return `
      <li class="line">
        <img src="${imgSm(p.img)}" width="56" height="56" alt="" loading="lazy">
        <div class="line-info">
          <p class="line-name">${esc(p.name)}</p>
          <p class="line-meta">${o.label}, ${taka(o.price)} করে</p>
          <div class="qty">
            <span class="qty-box">
              <button type="button" data-qty="${idx}:-1" aria-label="${esc(p.name)} একটা কমান">−</button>
              <span aria-label="সংখ্যা">${bn(i.qty)}</span>
              <button type="button" data-qty="${idx}:1" aria-label="${esc(p.name)} একটা বাড়ান">+</button>
            </span>
            <button type="button" class="remove" data-remove="${idx}">বাদ দিন</button>
          </div>
        </div>
        <p class="line-total">${taka(total)}</p>
      </li>`;
  }).join('');
}
function totalsHtml() {
  const s = subtotal(); const f = fee();
  return `
    <dl class="totals">
      <div><dt>খেজুরের দাম</dt><dd>${taka(s)}</dd></div>
      <div><dt>ডেলিভারি চার্জ (${area() === 'dhaka' ? 'ঢাকার ভেতরে' : 'ঢাকার বাইরে'})</dt><dd>${taka(f)}</dd></div>
      <div class="grand"><dt>মোট, হাতে পেয়ে দেবেন</dt><dd>${taka(s + f)}</dd></div>
    </dl>`;
}

function renderCart() {
  const n = count();
  const cc = $('#cartCount');
  if (cc.textContent !== bn(n) && n > 0 && !reduceMotion()) { cc.classList.remove('bump'); void cc.offsetWidth; cc.classList.add('bump'); }
  cc.textContent = bn(n);
  cc.classList.toggle('has', n > 0);
  $('#cartOpen').setAttribute('aria-label', `ব্যাগ খুলুন, ${bn(n)}টা আইটেম`);
  $('#cartBody').innerHTML = cart.length
    ? `<ul class="lines">${cartLines()}</ul>${totalsHtml()}<button class="btn btn-dark btn-lg btn-block" type="button" data-checkout>অর্ডার করতে এগিয়ে যান</button>`
    : `<div class="empty"><p>ব্যাগে এখনও কিছু রাখেননি।</p><a class="btn btn-soft" href="#khejur" data-close-link>খেজুর বেছে নিন</a></div>`;
  $('#coItems').innerHTML = cart.length ? `<ul class="lines">${cartLines()}</ul>${totalsHtml()}` : '';
  $('#coTotal').textContent = taka(subtotal() + fee());
  if (!cart.length && $('#checkoutDialog').open && $('#coDone').hidden) $('#checkoutDialog').close();
  $('#mobileCart').hidden = n === 0;
  $('#mobileCartText').textContent = `${bn(n)}টা আইটেম, ${taka(subtotal())}`;
}
$('#cartOpen').addEventListener('click', () => $('#cartDialog').showModal());
$('#cartBody').addEventListener('click', (e) => { if (e.target.closest('[data-close-link]')) $('#cartDialog').close(); });
document.querySelectorAll('input[name="area"]').forEach((r) => r.addEventListener('change', renderCart));

/* ---------- order form ---------- */
const form = $('#orderForm');
const normPhone = (v) => v.replace(/[০-৯]/g, (d) => BN.indexOf(d)).replace(/[\s-]/g, '').replace(/^\+?88/, '');
function setErr(input, msg) {
  const el = $(`#${input.id}Err`);
  el.textContent = msg;
  input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  if (msg) input.setAttribute('aria-errormessage', el.id); else input.removeAttribute('aria-errormessage');
  return !msg;
}
function validate() {
  const ok = [
    setErr(form.name, form.name.value.trim().length < 2 ? 'নাম লিখুন।' : ''),
    setErr(form.phone, /^01[3-9]\d{8}$/.test(normPhone(form.phone.value)) ? '' : '১১ সংখ্যার মোবাইল নম্বর দিন, যেমন 01712345678।'),
    setErr(form.address, form.address.value.trim().length < 10 ? 'বাসা, এলাকা, থানা আর জেলাসহ পুরো ঠিকানা লিখুন।' : ''),
  ];
  return ok.every(Boolean);
}
['name', 'phone', 'address'].forEach((n) => form[n].addEventListener('blur', () => { if (form[n].getAttribute('aria-invalid')) validate(); }));

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const formErr = $('#formErr');
  formErr.textContent = '';
  if (!cart.length) { formErr.textContent = 'কোনো খেজুর বাছা হয়নি। “আরও খেজুর যোগ করুন” চেপে খেজুর বেছে নিন।'; return; }
  if (!validate()) { form.querySelector('[aria-invalid="true"]').focus(); return; }
  if (/x/i.test(CONFIG.whatsapp)) { formErr.textContent = 'দোকানের WhatsApp নম্বর এখনও বসানো হয়নি (js/app.js ফাইলের CONFIG দেখুন)।'; return; }

  const lines = cart.map((i) => { const { p, o, total } = lineOf(i); return `• ${p.name}, ${o.label} × ${i.qty} = ${total} টাকা`; });
  const s = subtotal(); const f = fee();
  const msg = [
    `${CONFIG.shopName}: নতুন অর্ডার`, '',
    ...lines, '',
    `খেজুরের দাম: ${s} টাকা`,
    `ডেলিভারি (${area() === 'dhaka' ? 'ঢাকার ভেতরে' : 'ঢাকার বাইরে'}): ${f} টাকা`,
    `মোট: ${s + f} টাকা (ক্যাশ অন ডেলিভারি)`, '',
    `নাম: ${form.name.value.trim()}`,
    `মোবাইল: ${normPhone(form.phone.value)}`,
    `ঠিকানা: ${form.address.value.trim()}`,
    form.note.value.trim() ? `নোট: ${form.note.value.trim()}` : '',
  ].filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n');

  const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank', 'noopener');
  $('#doneWa').href = url;
  $('#coMain').hidden = true;
  $('#coFoot').hidden = true;
  $('#coDone').hidden = false;
  $('#doneTitle').focus();
  cart = [];
  saveCart();
  form.reset();
});

/* ---------- misc ---------- */
let toastTimer;
function toast(text) {
  const t = $('#toast');
  t.textContent = text;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
}

function fillContact() {
  $('#feeDhaka').textContent = taka(CONFIG.delivery.dhaka);
  $('#feeOutside').textContent = taka(CONFIG.delivery.outside);
  const tel = `tel:+${CONFIG.whatsapp}`;
  const wa = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent('আসসালামু আলাইকুম, খেজুর অর্ডার করতে চাই।')}`;
  const ph = $('#footerPhone');
  ph.querySelector('span').textContent = CONFIG.phoneDisplay;
  ph.href = tel;
  $('#footerWa').href = wa;
  document.querySelectorAll('.js-tel').forEach((a) => { a.href = tel; });
  document.querySelectorAll('.js-tel-text').forEach((t) => { t.textContent = `ফোন করুন ${CONFIG.phoneDisplay}`; });
  document.querySelector('.co-call .js-tel-text').textContent = CONFIG.phoneDisplay;
  document.querySelectorAll('.js-wa').forEach((a) => { a.href = wa; a.target = '_blank'; a.rel = 'noopener'; });
  $('#year').textContent = bn(new Date().getFullYear());
}

renderProducts();
initFinder();
renderCart();
fillContact();
