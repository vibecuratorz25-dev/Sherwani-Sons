// ============================================================
//  SHERWANI SONS — APP LOGIC  (Ultimate Edition)
//  Multi-image gallery + video, dynamic categories, admin-sync
// ============================================================

// ── HELPERS ──────────────────────────────────────────────────
function fmt(n) {
  const cfg = getConfig();
  return cfg.currency + n.toLocaleString('en-IN');
}
function getConfig() {
  const saved = localStorage.getItem('ss_config');
  return saved ? JSON.parse(saved) : STORE_CONFIG;
}
function getProducts() {
  const saved = localStorage.getItem('ss_products');
  return saved ? JSON.parse(saved) : PRODUCTS;
}
function getCategories() {
  const saved = localStorage.getItem('ss_categories');
  return saved ? JSON.parse(saved) : CATEGORIES;
}

// ── PRODUCT GRID ─────────────────────────────────────────────
function renderProducts(filter = 'all') {
  const grid = document.getElementById('pGrid');
  const prods = getProducts();
  const list  = filter === 'all' ? prods : prods.filter(p => p.category === filter);

  grid.innerHTML = list.map(p => {
    const imgs = p.images && p.images.length ? p.images : (p.image ? [p.image] : []);
    const thumb = imgs[0] || '';
    const hasMedia = thumb || p.video;
    const discount = p.originalPrice > 0 ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;

    return `
    <div class="prod-card reveal" onclick="openQV(${p.id})">
      <div class="prod-img" style="background:${p.bgStyle}">
        ${hasMedia
          ? `<img src="${thumb}" alt="${p.name}" loading="lazy" style="width:100%;height:100%;object-fit:cover;position:absolute;inset:0">`
          : `<div class="prod-emblem">${emblemSVG()}</div>`}
        ${p.badge ? `<div class="prod-badge ${p.badge}">${p.badge.toUpperCase()}</div>` : ''}

        <button class="prod-wish ${wishlist.includes(p.id)?'active':''}"
          onclick="event.stopPropagation();toggleWish(${p.id})" aria-label="Wishlist">♡</button>
      </div>
      <div class="prod-info">
        <p class="prod-fab">${p.fabric}</p>
        <h3 class="prod-name">${p.name}</h3>
        <div class="prod-price-row">
          <span class="prod-price">${fmt(p.price)}</span>
          ${p.originalPrice > 0 ? `<span class="prod-orig">${fmt(p.originalPrice)}</span>` : ''}
          ${discount > 0 ? `<span class="prod-disc">${discount}% off</span>` : ''}
        </div>
        <button class="prod-qv-btn" onclick="event.stopPropagation();openQV(${p.id})">Quick View</button>
      </div>
    </div>`;
  }).join('');

  grid.querySelectorAll('.reveal').forEach(el => revObs.observe(el));
}

// ── CATEGORY FILTERS ─────────────────────────────────────────
function renderCategoryCards() {
  const cats = getCategories();
  const grid = document.getElementById('catGrid');
  if (!grid) return;
  grid.innerHTML = cats.map((c, i) => `
    <div class="cat-card reveal ${i>0?'d'+i:''}" onclick="filterProducts('${c.id}',null);goTo('products')">
      <div class="cat-bg" style="background:${c.bg}"></div>
      <div class="cat-fabric"></div>
      <div class="cat-num">0${i+1}</div>
      <div class="cat-info">
        <h3 class="cat-name">${c.label}</h3>
        <p class="cat-cnt">${c.subLabel}</p>
      </div>
    </div>`).join('');
  grid.querySelectorAll('.reveal').forEach(el => revObs.observe(el));
}

function renderFilterTabs() {
  const cats = getCategories();
  const wrap = document.getElementById('filterTabs');
  if (!wrap) return;
  wrap.innerHTML = `<button class="ftab active" data-cat="all" onclick="filterProducts('all',this)">All</button>` +
    cats.map(c => `<button class="ftab" data-cat="${c.id}" onclick="filterProducts('${c.id}',this)">${c.label}</button>`).join('');
}

function filterProducts(cat, btn) {
  document.querySelectorAll('.ftab').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  else {
    const t = document.querySelector(`.ftab[data-cat="${cat}"]`);
    if (t) t.classList.add('active');
  }
  renderProducts(cat);
}

// ── CART ─────────────────────────────────────────────────────
let cart = JSON.parse(localStorage.getItem('ss_cart') || '[]');
function saveCart() { localStorage.setItem('ss_cart', JSON.stringify(cart)); }

function addToCart(btn, id, sz) {
  const prods = getProducts();
  const p = prods.find(x => x.id === id);
  if (!p) return;
  const key = id + '-' + sz;
  const existing = cart.find(i => i.key === key);
  if (existing) existing.qty++;
  else {
    const imgs = p.images && p.images.length ? p.images : (p.image ? [p.image] : []);
    cart.push({ key, id, name: p.name, fabric: p.fabric, price: p.price, size: sz, qty: 1, bgStyle: p.bgStyle, image: imgs[0] || '' });
  }
  saveCart();
  updateCartBadge();
  renderCartItems();
  showToast(`✦ ${p.name} added to cart`);
}

function updateCartBadge() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cBadge').textContent = total;
}

function changeQty(key, delta) {
  const item = cart.find(i => i.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.key !== key);
  saveCart();
  updateCartBadge();
  renderCartItems();
}

function removeItem(key) {
  cart = cart.filter(i => i.key !== key);
  saveCart();
  updateCartBadge();
  renderCartItems();
}

function renderCartItems() {
  const cfg = getConfig();
  const wrap = document.getElementById('cItems');
  const ft   = document.getElementById('cFt');
  const sum  = document.getElementById('cSummary');
  if (!cart.length) {
    wrap.innerHTML = `<div class="cart-empty"><p>Your selection is empty</p><button class="btn-gold" style="margin-top:16px" onclick="closeCart();goTo('products')">Browse Collection</button></div>`;
    ft.style.display = 'none';
    return;
  }
  wrap.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="ci-img" style="background:${item.bgStyle}">
        ${item.image ? `<img src="${item.image}" alt="${item.name}" style="width:100%;height:100%;object-fit:cover">` : emblemSVG()}
      </div>
      <div class="ci-info">
        <div class="ci-name">${item.name}</div>
        <div class="ci-fab">${item.fabric} · Size ${item.size}"</div>
        <div class="ci-price">${fmt(item.price * item.qty)}</div>
        <div class="ci-qty-row">
          <button class="ci-qty-btn" onclick="changeQty('${item.key}',-1)">−</button>
          <span class="ci-qty">${item.qty}</span>
          <button class="ci-qty-btn" onclick="changeQty('${item.key}',1)">+</button>
          <button class="ci-rm" onclick="removeItem('${item.key}')">✕</button>
        </div>
      </div>
    </div>`).join('');
  ft.style.display = 'block';

  const sub      = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const gst      = Math.round(sub * cfg.gstPercent / 100);
  const shipping = sub >= cfg.freeShippingAbove ? 0 : cfg.shippingCharge;
  const total    = sub + gst + shipping;
  sum.innerHTML  = `
    <div class="cart-sum">
      <div class="sum-row"><span>Subtotal</span><span>${fmt(sub)}</span></div>
      <div class="sum-row"><span>GST (${cfg.gstPercent}%)</span><span>${fmt(gst)}</span></div>
      <div class="sum-row"><span>Shipping</span><span>${shipping === 0 ? '<span class="free-ship">FREE</span>' : fmt(shipping)}</span></div>
      <div class="sum-row total"><span>Total</span><span>${fmt(total)}</span></div>
    </div>`;
}

function openCart()  { document.getElementById('cDr').classList.add('open'); document.getElementById('cOv').classList.add('open'); renderCartItems(); }
function closeCart() { document.getElementById('cDr').classList.remove('open'); document.getElementById('cOv').classList.remove('open'); }

// ── WHATSAPP CHECKOUT ─────────────────────────────────────────
function proceedToWhatsApp() {
  if (!cart.length) return;
  const cfg = getConfig();
  let msg = `*New Order – ${cfg.storeName}*\n\n`;
  let total = 0;
  cart.forEach(i => {
    msg  += `• ${i.name}\n  Size: ${i.size}" | Qty: ${i.qty} | ${fmt(i.price * i.qty)}\n`;
    total += i.price * i.qty;
  });
  const gst      = Math.round(total * cfg.gstPercent / 100);
  const shipping = total >= cfg.freeShippingAbove ? 0 : cfg.shippingCharge;
  msg += `\n*Subtotal:* ${fmt(total)}\n*GST:* ${fmt(gst)}\n*Shipping:* ${shipping ? fmt(shipping) : 'FREE'}\n*TOTAL: ${fmt(total + gst + shipping)}*`;
  window.open(`https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
}

// ── WISHLIST ──────────────────────────────────────────────────
let wishlist = JSON.parse(localStorage.getItem('ss_wish') || '[]');
function saveWish() { localStorage.setItem('ss_wish', JSON.stringify(wishlist)); }

function toggleWish(id) {
  const idx = wishlist.indexOf(id);
  if (idx > -1) wishlist.splice(idx, 1);
  else wishlist.push(id);
  saveWish();
  document.querySelectorAll(`.prod-wish`).forEach(b => {
    const card = b.closest('.prod-card');
    if (!card) return;
    const onclick = b.getAttribute('onclick');
    const idMatch = onclick && onclick.match(/toggleWish\((\d+)\)/);
    if (idMatch && parseInt(idMatch[1]) === id) {
      b.classList.toggle('active', wishlist.includes(id));
    }
  });
}

function openWishlist()  { document.getElementById('wlDr').classList.add('open'); document.getElementById('cOv').classList.add('open'); renderWishlist(); }
function closeWishlist() { document.getElementById('wlDr').classList.remove('open'); document.getElementById('cOv').classList.remove('open'); }

function renderWishlist() {
  const prods = getProducts();
  const wrap  = document.getElementById('wlItems');
  if (!wishlist.length) { wrap.innerHTML = '<div class="cart-empty"><p>Your wishlist is empty</p></div>'; return; }
  wrap.innerHTML = wishlist.map(id => {
    const p = prods.find(x => x.id === id); if (!p) return '';
    const imgs = p.images && p.images.length ? p.images : (p.image ? [p.image] : []);
    return `
    <div class="cart-item">
      <div class="ci-img" style="background:${p.bgStyle}">
        ${imgs[0] ? `<img src="${imgs[0]}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover">` : emblemSVG()}
      </div>
      <div class="ci-info">
        <div class="ci-name">${p.name}</div>
        <div class="ci-fab">${p.fabric}</div>
        <div class="ci-price">${fmt(p.price)}</div>
        <div style="display:flex;gap:8px;margin-top:8px">
          <button class="btn-gold" style="font-size:11px;padding:6px 12px" onclick="openQV(${p.id});closeWishlist()">View</button>
          <button class="c-rm" onclick="toggleWish(${p.id}); renderWishlist();">Remove ✕</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

// ── QUICK VIEW MODAL WITH GALLERY ────────────────────────────
let activeQVId = null;
let selSize    = null;
let galleryIdx = 0;

function openQV(id) {
  const prods = getProducts();
  const p = prods.find(x => x.id === id);
  if (!p) return;
  activeQVId = id;
  selSize    = null;
  galleryIdx = 0;

  const discount = p.originalPrice > 0 ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
  const imgs = p.images && p.images.length ? p.images : (p.image ? [p.image] : []);
  const hasVideo = !!p.video;

  document.getElementById('qvFab').textContent   = p.fabric;
  document.getElementById('qvName').textContent  = p.name;
  document.getElementById('qvDesc').textContent  = p.description;
  document.getElementById('qvPrice').textContent = fmt(p.price);

  const origEl = document.getElementById('qvOrig');
  const saveEl = document.getElementById('qvSave');
  origEl.textContent = p.originalPrice > 0 ? fmt(p.originalPrice) : '';
  saveEl.textContent = discount > 0 ? `${discount}% OFF` : '';

  // Build gallery
  const galWrap = document.getElementById('qvGallery');
  galWrap.innerHTML = '';

  // Video tab (if exists)
  if (hasVideo) {
    const vd = document.createElement('video');
    vd.src = p.video; vd.controls = true; vd.muted = true; vd.playsInline = true;
    vd.style.cssText = 'width:100%;height:100%;object-fit:cover;display:none;position:absolute;inset:0;border-radius:4px;z-index:5';
    vd.id = 'qvVideo';
    galWrap.appendChild(vd);
  }

  // Image layers
  const bg = document.createElement('div');
  bg.id = 'qvImgBg';
  bg.style.cssText = `position:absolute;inset:0;border-radius:4px;transition:background .4s;background:${p.bgStyle}`;
  galWrap.appendChild(bg);

  const img = document.createElement('img');
  img.id = 'qvImgEl';
  img.alt = p.name;
  img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:4px;display:none;transition:opacity .3s';
  galWrap.appendChild(img);

  // Emblem fallback
  const emb = document.createElement('div');
  emb.id = 'qvEmblem';
  emb.className = 'qv-img-emblem';
  emb.innerHTML = `<svg viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="35" stroke="#C9A84C" stroke-width=".5" stroke-dasharray="4 4" opacity=".6"/><circle cx="50" cy="50" r="22" stroke="#C9A84C" stroke-width=".5" opacity=".4"/><path d="M50 15L55 43L83 50L55 57L50 85L45 57L17 50L45 43Z" stroke="#C9A84C" stroke-width=".8" fill="none" opacity=".7"/></svg>`;
  galWrap.appendChild(emb);

  // Prev/Next arrows (show only if multiple items)
  const totalMedia = imgs.length + (hasVideo ? 1 : 0);
  if (totalMedia > 1) {
    galWrap.insertAdjacentHTML('beforeend',
      `<button class="gal-arrow gal-prev" onclick="galShift(-1)">‹</button>
       <button class="gal-arrow gal-next" onclick="galShift(1)">›</button>`);
  }

  // Thumbnails
  const tnWrap = document.getElementById('qvThumbs');
  tnWrap.innerHTML = '';
  if (hasVideo) {
    const tn = document.createElement('div');
    tn.className = 'qv-thumb video-thumb active';
    tn.innerHTML = '▶';
    tn.onclick = () => galGoTo(-1); // -1 = video
    tnWrap.appendChild(tn);
  }
  imgs.forEach((src, i) => {
    const tn = document.createElement('div');
    tn.className = `qv-thumb ${!hasVideo && i===0 ? 'active' : ''}`;
    tn.style.backgroundImage = `url(${src})`;
    tn.onclick = () => galGoTo(i);
    tnWrap.appendChild(tn);
  });

  // Colors
  const cWrap = document.getElementById('qvColors');
  cWrap.innerHTML = p.colors.map((c, i) =>
    `<div class="qv-cdot ${i===0?'active':''}" style="background:${c}"
      onclick="this.parentElement.querySelectorAll('.qv-cdot').forEach(d=>d.classList.remove('active'));this.classList.add('active')"></div>`
  ).join('');

  // Sizes
  const sWrap = document.getElementById('qvSizes');
  sWrap.innerHTML = p.sizes.map(s =>
    `<button class="qv-sz" onclick="selQVSize(this,'${s}')">${s}"</button>`
  ).join('');

  // Show first frame
  galGoTo(hasVideo ? -1 : 0);
  document.getElementById('qvOv').classList.add('open');
}

function galGoTo(idx) {
  const prods   = getProducts();
  const p       = prods.find(x => x.id === activeQVId); if (!p) return;
  const imgs    = p.images && p.images.length ? p.images : (p.image ? [p.image] : []);
  const hasVideo = !!p.video;
  galleryIdx    = idx;

  const imgEl   = document.getElementById('qvImgEl');
  const vd      = document.getElementById('qvVideo');
  const emb     = document.getElementById('qvEmblem');
  const bg      = document.getElementById('qvImgBg');

  // Pause video when switching away
  if (vd) { vd.pause(); vd.style.display = 'none'; }
  if (imgEl) imgEl.style.display = 'none';
  if (emb)   emb.style.display   = 'block';

  if (idx === -1 && hasVideo && vd) {
    vd.style.display = 'block';
    vd.style.zIndex  = '5';
    emb.style.display = 'none';
    bg.style.opacity  = '0';
    vd.play().catch(() => {}); // autoplay (muted = allowed on all browsers)
  } else if (imgs[idx]) {
    imgEl.src = imgs[idx];
    imgEl.style.display = 'block';
    emb.style.display   = 'none';
    bg.style.opacity    = '1';
  } else {
    emb.style.display  = 'block';
    bg.style.opacity   = '1';
  }

  // Update thumbnails active state
  const thumbs = document.querySelectorAll('#qvThumbs .qv-thumb');
  thumbs.forEach((tn, i) => {
    const targetIdx = hasVideo ? i - 1 : i;
    tn.classList.toggle('active', targetIdx === idx);
  });
}

function galShift(dir) {
  const prods    = getProducts();
  const p        = prods.find(x => x.id === activeQVId); if (!p) return;
  const imgs     = p.images && p.images.length ? p.images : (p.image ? [p.image] : []);
  const hasVideo = !!p.video;
  const total    = imgs.length + (hasVideo ? 1 : 0);
  const start    = hasVideo ? -1 : 0;
  let next = galleryIdx + dir;
  if (next < start) next = imgs.length - 1;
  if (next >= imgs.length) next = start;
  galGoTo(next);
}

function selQVSize(btn, size) {
  document.querySelectorAll('.qv-sz').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  selSize = size;
}

function addFromQV() {
  if (!selSize) {
    showToast('Please select a size first');
    document.querySelectorAll('.qv-sz').forEach(b => {
      b.style.borderColor = 'var(--accent)';
      setTimeout(() => b.style.borderColor = '', 1000);
    });
    return;
  }
  addToCart(null, activeQVId, selSize);
  document.getElementById('qvOv').classList.remove('open');
  openCart();
}

function closeQV() {
  document.getElementById('qvOv').classList.remove('open');
  const vd = document.getElementById('qvVideo');
  if (vd) vd.pause();
}

// ── SIZE GUIDE ────────────────────────────────────────────────
function openSzGuide()  { document.getElementById('szOv').classList.add('open'); }
function closeSzGuide() { document.getElementById('szOv').classList.remove('open'); }
function selSzBtn(btn) {
  document.querySelectorAll('.sz-btn').forEach(b => b.classList.remove('sel'));
  btn.classList.add('sel');
  selSize = btn.textContent.replace('"', '');
}
function confirmSz() {
  if (!selSize) { showToast('Please select a size'); return; }
  showToast(`✦ Size ${selSize}" saved`);
  closeSzGuide();
}

// ── TESTIMONIALS ──────────────────────────────────────────────
let tPos = 0;
function slideT(dir) {
  const track = document.getElementById('tTrack');
  const cards = track.querySelectorAll('.testi-card');
  const visible = window.innerWidth >= 768 ? 3 : 1;
  const max = Math.max(0, cards.length - visible);
  tPos = Math.max(0, Math.min(max, tPos + dir));
  const w = cards[0].offsetWidth + 16;
  track.style.transform = `translateX(-${tPos * w}px)`;
}

// ── NEWSLETTER ────────────────────────────────────────────────
function doSubscribe() {
  const inp = document.getElementById('emailInp');
  if (!inp.value || !inp.value.includes('@')) {
    inp.style.borderColor = 'var(--accent)';
    setTimeout(() => inp.style.borderColor = '', 2000);
    showToast('Please enter a valid email');
    return;
  }
  showToast('✦ Welcome to the Sherwani Sons circle!');
  inp.value = '';
}

// ── NAVIGATION ────────────────────────────────────────────────
function goTo(id) { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); }
function toggleMenu() {
  document.getElementById('mMenu').classList.toggle('open');
  document.getElementById('hbg').classList.toggle('active');
}
function closeMenu() {
  document.getElementById('mMenu').classList.remove('open');
  document.getElementById('hbg').classList.remove('active');
}

// ── TOAST ─────────────────────────────────────────────────────
let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toastEl');
  document.getElementById('toastTxt').textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3000);
}

// ── SCROLL REVEAL ─────────────────────────────────────────────
const revObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revObs.unobserve(e.target); } });
}, { threshold: 0.1 });

// ── NAVBAR SCROLL ─────────────────────────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('nb').classList.toggle('scrolled', window.scrollY > 60);
});

// ── EMBLEM SVG ────────────────────────────────────────────────
function emblemSVG() {
  return `<svg viewBox="0 0 100 100" fill="none" style="width:60px;height:60px;opacity:.4"><circle cx="50" cy="50" r="35" stroke="#C9A84C" stroke-width=".5" stroke-dasharray="4 4"/><circle cx="50" cy="50" r="22" stroke="#C9A84C" stroke-width=".5" opacity=".6"/><path d="M50 15L55 43L83 50L55 57L50 85L45 57L17 50L45 43Z" stroke="#C9A84C" stroke-width=".8" fill="none"/></svg>`;
}

// ── INIT ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Apply saved store config to page title etc
  const cfg = getConfig();
  document.title = cfg.storeName + ' — Royal Indian Menswear';

  renderCategoryCards();
  renderFilterTabs();
  renderProducts('all');
  renderCartItems();
  updateCartBadge();

  // Observe all .reveal elements (including lookbook, story, newsletter, etc.)
  document.querySelectorAll('.reveal').forEach(el => revObs.observe(el));
});
