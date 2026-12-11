// =========================================================
// YANZ SPEED GARAGE - SHARED ENGINE & HOMEPAGE LOGIC (STAGE 4)
// =========================================================

let state = {
  currentSlide: 0,
  activeTab: "unggulan",
  activeCategory: "all",
  searchQuery: "",
  cart: JSON.parse(localStorage.getItem("ysg_cart") || "[]")
};

let slideTimer = null;

function formatRupiah(num) {
  return "Rp " + num.toLocaleString("id-ID");
}

function getPriceRangeText(product) {
  if (!product.variants || product.variants.length <= 1) {
    return formatRupiah(product.price);
  }
  const prices = product.variants.map(v => v.price);
  const minP = Math.min(...prices);
  const maxP = Math.max(...prices);
  return minP === maxP ? formatRupiah(minP) : `${formatRupiah(minP)} – ${formatRupiah(maxP)}`;
}

/* --- CART --- */
function saveCart() {
  localStorage.setItem("ysg_cart", JSON.stringify(state.cart));
  updateCartUI();
}

function addToCart(productId, variantIndex = 0) {
  const item = PRODUCTS.find(p => p.id === productId);
  if (!item) return;
  const variant = item.variants && item.variants[variantIndex] ? item.variants[variantIndex] : null;
  const cartKey = variant ? `${item.id}::${variant.skuSuffix}` : item.id;
  const displayName = variant ? `${item.name} [${variant.label}]` : item.name;
  const unitPrice = variant ? variant.price : item.price;

  const existing = state.cart.find(c => c.key === cartKey);
  if (existing) existing.qty += 1;
  else state.cart.push({ key: cartKey, id: item.id, name: displayName, price: unitPrice, qty: 1 });
  saveCart();
  openCart();
}

function updateQty(cartKey, delta) {
  const idx = state.cart.findIndex(c => c.key === cartKey);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  saveCart();
}

function openCart() {
  const drawer = document.getElementById("cartDrawer");
  const overlay = document.getElementById("cartOverlay");
  if (drawer) drawer.classList.add("open");
  if (overlay) overlay.classList.add("open");
}

function closeCart() {
  const drawer = document.getElementById("cartDrawer");
  const overlay = document.getElementById("cartOverlay");
  if (drawer) drawer.classList.remove("open");
  if (overlay) overlay.classList.remove("open");
}

function updateCartUI() {
  const countEl = document.getElementById("cartCount");
  const listEl = document.getElementById("cartItemsContainer");
  const totalEl = document.getElementById("cartTotal");
  if (!countEl || !listEl || !totalEl) return;

  const totalQty = state.cart.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = state.cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  countEl.textContent = totalQty;
  totalEl.textContent = formatRupiah(totalPrice);

  if (state.cart.length === 0) {
    listEl.innerHTML = `<p style="color: var(--text-muted); text-align:center; margin-top:40px;">Keranjang masih kosong. Pilih part atau jasa workshop terlebih dahulu.</p>`;
    return;
  }

  listEl.innerHTML = state.cart.map(item => `
    <div class="cart-item">
      <div>
        <div style="font-weight:600; font-size:0.88rem;">${item.name}</div>
        <div style="color:var(--primary); font-size:0.84rem; font-weight:700;">${formatRupiah(item.price)}</div>
      </div>
      <div class="qty-ctrl">
        <button class="qty-btn" onclick="updateQty('${item.key}', -1)">-</button>
        <span style="min-width:20px; text-align:center; font-weight:700;">${item.qty}</span>
        <button class="qty-btn" onclick="updateQty('${item.key}', 1)">+</button>
      </div>
    </div>
  `).join("");
}

function checkoutWhatsApp() {
  if (state.cart.length === 0) {
    alert("Keranjang masih kosong, bro!");
    return;
  }
  let lines = [
    `Halo *${SITE_CONFIG.brandName}*, saya mau order part/layanan berikut:`,
    ""
  ];
  let total = 0;
  state.cart.forEach((item, i) => {
    const sub = item.price * item.qty;
    total += sub;
    lines.push(`${i + 1}. ${item.name} (${item.qty}x) — ${formatRupiah(sub)}`);
  });
  lines.push("");
  lines.push(`*Total Estimasi: ${formatRupiah(total)}*`);
  lines.push("Mohon info ketersediaan stok & ongkir / jadwal workshop. Terima kasih!");

  const url = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(url, "_blank");
}

function buildProductCardHTML(p) {
  const hasVariants = p.variants && p.variants.length > 1;
  return `
    <article class="product-card">
      <a href="product-detail.html?id=${p.id}" class="product-thumb">
        ${p.originalPrice ? '<span class="badge-promo">Promo</span>' : ''}
        ${hasVariants ? `<span class="badge-variant">${p.variants.length} Varian</span>` : ''}
        <span class="product-sku">${p.sku}</span>
        <span class="product-thumb-label">${p.subcat || p.categoryLabel}</span>
      </a>
      <div class="product-body">
        <div class="product-cat">${p.categoryLabel} ${p.subcat ? '• ' + p.subcat : ''}</div>
        <h3 class="product-title"><a href="product-detail.html?id=${p.id}">${p.name}</a></h3>
        <p style="font-size:0.82rem; color:var(--text-muted); margin-bottom:14px;">${p.spec}</p>
        <div class="product-price-box">
          ${p.originalPrice ? `<span class="price-old">${formatRupiah(p.originalPrice)}</span>` : ''}
          <div class="price-now">${getPriceRangeText(p)}</div>
        </div>
        <div class="card-actions">
          <a href="product-detail.html?id=${p.id}" class="btn btn-outline btn-sm">Pilih Varian</a>
          <button class="btn btn-primary btn-sm" onclick="addToCart('${p.id}', 0)">+ Keranjang</button>
        </div>
      </div>
    </article>
  `;
}

/* --- HOMEPAGE --- */
function renderHeroSlides() {
  const track = document.getElementById("heroTrack");
  const dots = document.getElementById("heroDots");
  if (!track || !dots) return;

  track.innerHTML = HERO_SLIDES.map(slide => `
    <div class="hero-slide">
      <div class="container hero-grid">
        <div>
          <span class="hero-kicker">${slide.kicker}</span>
          <h1 class="hero-title">${slide.title}</h1>
          <p class="hero-desc">${slide.desc}</p>
          <div class="hero-actions">
            <a href="${slide.ctaPrimary.href}" ${slide.ctaPrimary.href.startsWith('http') ? 'target="_blank"' : ''} class="btn btn-primary">${slide.ctaPrimary.label}</a>
            <a href="${slide.ctaSecondary.href}" ${slide.ctaSecondary.href.startsWith('http') ? 'target="_blank"' : ''} class="btn btn-outline">${slide.ctaSecondary.label}</a>
          </div>
        </div>
        <div class="telemetry-box chamfer-card">
          <div style="font-family:var(--font-display); font-weight:800; color:var(--text-main); margin-bottom:12px; font-size:1rem;">SPEC &amp; BENCHMARK</div>
          ${slide.telemetry.map(t => `
            <div class="tele-row">
              <span style="color:var(--text-muted);">${t.label}</span>
              <span class="tele-val">${t.val}</span>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `).join("");

  dots.innerHTML = HERO_SLIDES.map((_, idx) => `
    <button class="hero-dot ${idx === 0 ? 'active' : ''}" aria-label="Slide ${idx + 1}" onclick="goToSlide(${idx})"></button>
  `).join("");
}

function updateSlidePosition() {
  const track = document.getElementById("heroTrack");
  const dots = document.querySelectorAll(".hero-dot");
  if (!track) return;
  track.style.transform = `translateX(-${state.currentSlide * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle("active", i === state.currentSlide));
}

function goToSlide(idx) {
  state.currentSlide = (idx + HERO_SLIDES.length) % HERO_SLIDES.length;
  updateSlidePosition();
  resetSlideAutoplay();
}
function nextSlide() { goToSlide(state.currentSlide + 1); }
function prevSlide() { goToSlide(state.currentSlide - 1); }

function resetSlideAutoplay() {
  if (slideTimer) clearInterval(slideTimer);
  slideTimer = setInterval(() => {
    state.currentSlide = (state.currentSlide + 1) % HERO_SLIDES.length;
    updateSlidePosition();
  }, 6000);
}

function animateCounters() {
  document.querySelectorAll("[data-target]").forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || "+";
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 45));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current.toLocaleString("id-ID") + suffix;
    }, 28);
  });
}

function renderHomeCategories() {
  const grid = document.getElementById("categoryGrid");
  if (!grid) return;
  grid.innerHTML = CATEGORIES.map(cat => {
    const count = cat.id === "all" ? PRODUCTS.length : PRODUCTS.filter(p => p.category === cat.id).length;
    return `
      <a href="shop.html?cat=${cat.id}" class="cat-card">
        <div class="cat-icon">${cat.code}</div>
        <h3 class="cat-name">${cat.name}</h3>
        <div class="cat-count">${count} Produk Tersedia →</div>
      </a>
    `;
  }).join("");
}

function selectTab(tabName) {
  state.activeTab = tabName;
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  renderHomeProducts();
}

function renderHomeProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  const filtered = PRODUCTS.filter(p => {
    const matchTab = state.activeTab === "all" || p.tags.includes(state.activeTab);
    const q = state.searchQuery.toLowerCase();
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.spec.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q);
    return matchTab && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:40px; color:var(--text-muted); background:var(--bg-card); border-radius:var(--radius-md); border:1px solid var(--border-subtle);">Tidak ada produk yang cocok dengan pencarian Anda.</div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => buildProductCardHTML(p)).join("");
}

function renderTestimonials() {
  const grid = document.getElementById("testimonialGrid");
  if (!grid) return;
  grid.innerHTML = TESTIMONIALS.map(t => `
    <div class="testi-card">
      <p style="color:var(--text-main); font-size:0.94rem; margin-bottom:20px;">“${t.quote}”</p>
      <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border-subtle); padding-top:14px;">
        <div>
          <strong style="display:block; font-size:0.92rem;">${t.name}</strong>
          <span style="font-size:0.78rem; color:var(--text-muted);">${t.car}</span>
        </div>
        <span class="source-badge">${t.source}</span>
      </div>
    </div>
  `).join("");
}

function renderBlogs(limit = 3) {
  const grid = document.getElementById("blogGrid");
  if (!grid) return;
  const list = limit ? BLOG_POSTS.slice(0, limit) : BLOG_POSTS;
  grid.innerHTML = list.map(b => `
    <article class="blog-card">
      <div class="blog-banner">
        <span class="source-badge">${b.category} • ${b.readTime}</span>
      </div>
      <div class="blog-body">
        <div style="font-size:0.78rem; color:var(--text-dim); margin-bottom:8px;">${b.date}</div>
        <h3 style="font-size:1.08rem; line-height:1.35; margin-bottom:10px;">${b.title}</h3>
        <p style="font-size:0.86rem; color:var(--text-muted); margin-bottom:18px; flex:1;">${b.excerpt}</p>
        <a href="blog.html#${b.id}" style="color:var(--primary); font-family:var(--font-display); font-weight:700; font-size:0.85rem;">BACA SELENGKAPNYA →</a>
      </div>
    </article>
  `).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartUI();

  if (document.getElementById("heroTrack")) {
    renderHeroSlides();
    resetSlideAutoplay();
    animateCounters();
    renderHomeCategories();
    renderHomeProducts();
    renderTestimonials();
    renderBlogs(3);

    const searchInput = document.getElementById("liveSearch");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        renderHomeProducts();
      });
    }
  }
});
