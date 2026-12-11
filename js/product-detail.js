// =========================================================
// YANZ SPEED GARAGE - DYNAMIC PRODUCT DETAIL & VARIANT ENGINE
// =========================================================

let currentProduct = null;
let selectedVariantIdx = 0;

function loadProductDetail() {
  const params = new URLSearchParams(window.location.search);
  const pid = params.get("id") || PRODUCTS[0].id;
  currentProduct = PRODUCTS.find(p => p.id === pid) || PRODUCTS[0];
  selectedVariantIdx = 0;

  document.title = `${currentProduct.name} — Yanz Speed Garage`;
  document.getElementById("bcCategory").textContent = currentProduct.categoryLabel;
  document.getElementById("bcCategory").href = `shop.html?cat=${currentProduct.category}`;
  document.getElementById("bcProduct").textContent = currentProduct.name;

  document.getElementById("detailCategory").textContent = `${currentProduct.categoryLabel} • ${currentProduct.subcat}`;
  document.getElementById("detailTitle").textContent = currentProduct.name;
  document.getElementById("detailShortSpec").textContent = currentProduct.spec;
  document.getElementById("detailDesc").textContent = currentProduct.description;
  document.getElementById("detailFitment").textContent = currentProduct.fitmentNotes;

  if (currentProduct.originalPrice) {
    const oldEl = document.getElementById("detailOldPrice");
    oldEl.textContent = formatRupiah(currentProduct.originalPrice);
    oldEl.style.display = "block";
    document.getElementById("detailPromoBadge").style.display = "inline-block";
  }

  const views = currentProduct.views || ["Tampak Utama", "Detail Material", "Aplikasi Terpasang"];
  document.getElementById("galleryViewLabel").textContent = views[0];
  document.getElementById("galleryThumbs").innerHTML = views.map((v, idx) => `
    <div class="thumb-item ${idx === 0 ? 'active' : ''}" onclick="switchGalleryView(${idx}, this)">
      0${idx + 1} • ${v}
    </div>
  `).join("");

  document.getElementById("detailSpecTable").innerHTML = currentProduct.techSpecs.map(row => `
    <tr>
      <td>${row[0]}</td>
      <td>${row[1]}</td>
    </tr>
  `).join("");

  renderVariantChips();
  updateVariantDisplay();
  renderRelatedProducts();
}

function switchGalleryView(idx, el) {
  const views = currentProduct.views || ["Tampak Utama"];
  document.getElementById("galleryViewLabel").textContent = views[idx];
  document.querySelectorAll(".thumb-item").forEach(t => t.classList.remove("active"));
  el.classList.add("active");
}

function renderVariantChips() {
  const wrap = document.getElementById("variantChips");
  if (!currentProduct.variants || currentProduct.variants.length === 0) {
    wrap.innerHTML = `<span style="color:var(--text-muted); font-size:0.88rem;">Standar Single Spec</span>`;
    return;
  }
  wrap.innerHTML = currentProduct.variants.map((v, idx) => `
    <button class="variant-chip ${idx === selectedVariantIdx ? 'active' : ''}" onclick="selectProductVariant(${idx})">
      ${v.label}
    </button>
  `).join("");
}

function selectProductVariant(idx) {
  selectedVariantIdx = idx;
  renderVariantChips();
  updateVariantDisplay();
}

function updateVariantDisplay() {
  const variant = currentProduct.variants && currentProduct.variants[selectedVariantIdx];
  const price = variant ? variant.price : currentProduct.price;
  const fullSku = variant ? `${currentProduct.sku}-${variant.skuSuffix}` : currentProduct.sku;
  const stockText = variant ? variant.stock : "Ready Stock";

  document.getElementById("detailPrice").textContent = formatRupiah(price);
  document.getElementById("detailSku").textContent = `SKU: ${fullSku}`;
  document.getElementById("gallerySku").textContent = fullSku;
  document.getElementById("detailStock").textContent = `● ${stockText}`;

  const waMsg = `Halo *${SITE_CONFIG.brandName}*, saya mau tanya/order produk:%0A- *${currentProduct.name}*%0A- Varian: *${variant ? variant.label : 'Standar'}* (${fullSku})%0A- Harga: *${formatRupiah(price)}*`;
  document.getElementById("directWaBtn").href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${waMsg}`;
}

function handleDetailAddToCart() {
  if (!currentProduct) return;
  addToCart(currentProduct.id, selectedVariantIdx);
}

function switchDetailTab(tabId, btnEl) {
  document.querySelectorAll(".detail-tab-btn").forEach(b => b.classList.remove("active"));
  document.querySelectorAll(".detail-tab-panel").forEach(p => p.classList.remove("active"));
  btnEl.classList.add("active");
  document.getElementById(tabId).classList.add("active");
}

function renderRelatedProducts() {
  const grid = document.getElementById("relatedProductsGrid");
  if (!grid) return;
  const related = PRODUCTS.filter(p => p.id !== currentProduct.id && p.category === currentProduct.category).slice(0, 4);
  const fallback = related.length > 0 ? related : PRODUCTS.filter(p => p.id !== currentProduct.id).slice(0, 4);
  grid.innerHTML = fallback.map(p => buildProductCardHTML(p)).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  loadProductDetail();
});
