// =========================================================
// YANZ SPEED GARAGE - SHOP CATALOG & SIDEBAR FILTER ENGINE
// =========================================================

let shopState = {
  category: "all",
  subcat: "all",
  minPrice: null,
  maxPrice: null,
  promoOnly: false,
  search: "",
  sort: "featured"
};

function initShopFromURL() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("cat")) shopState.category = params.get("cat");
  if (params.get("sub")) shopState.subcat = params.get("sub");
  if (params.get("promo") === "1") {
    shopState.promoOnly = true;
    const promoChk = document.getElementById("promoOnlyCheck");
    if (promoChk) promoChk.checked = true;
  }
  if (params.get("q")) {
    shopState.search = params.get("q");
    const sInput = document.getElementById("shopSearchInput");
    if (sInput) sInput.value = shopState.search;
  }
}

function renderSidebarCategories() {
  const list = document.getElementById("sidebarCategoryList");
  if (!list) return;

  list.innerHTML = CATEGORIES.map(cat => {
    const count = cat.id === "all"
      ? PRODUCTS.length
      : PRODUCTS.filter(p => p.category === cat.id).length;
    const isActive = shopState.category === cat.id;

    let subHTML = "";
    if (isActive && cat.subcats && cat.subcats.length > 0) {
      subHTML = `<ul class="subcat-list">
        <li><button class="subcat-btn ${shopState.subcat === 'all' ? 'active' : ''}" onclick="setShopSubcat('all')">Semua ${cat.name}</button></li>
        ${cat.subcats.map(sc => `
          <li><button class="subcat-btn ${shopState.subcat === sc ? 'active' : ''}" onclick="setShopSubcat('${sc}')">${sc}</button></li>
        `).join("")}
      </ul>`;
    }

    return `
      <li>
        <button class="filter-btn ${isActive ? 'active' : ''}" onclick="setShopCategory('${cat.id}')">
          <span>${cat.name}</span>
          <span style="font-size:0.78rem; opacity:0.8;">${count}</span>
        </button>
        ${subHTML}
      </li>
    `;
  }).join("");
}

function setShopCategory(catId) {
  shopState.category = catId;
  shopState.subcat = "all";
  renderSidebarCategories();
  renderShopGrid();
}

function setShopSubcat(sub) {
  shopState.subcat = sub;
  renderSidebarCategories();
  renderShopGrid();
}

function applyPriceFilter() {
  const minVal = document.getElementById("minPriceInput").value;
  const maxVal = document.getElementById("maxPriceInput").value;
  shopState.minPrice = minVal ? parseInt(minVal, 10) : null;
  shopState.maxPrice = maxVal ? parseInt(maxVal, 10) : null;
  renderShopGrid();
}

function resetAllFilters() {
  shopState = {
    category: "all",
    subcat: "all",
    minPrice: null,
    maxPrice: null,
    promoOnly: false,
    search: "",
    sort: "featured"
  };
  document.getElementById("minPriceInput").value = "";
  document.getElementById("maxPriceInput").value = "";
  document.getElementById("promoOnlyCheck").checked = false;
  document.getElementById("shopSearchInput").value = "";
  document.getElementById("sortSelect").value = "featured";
  renderSidebarCategories();
  renderShopGrid();
}

function renderShopGrid() {
  const grid = document.getElementById("shopProductGrid");
  const countLabel = document.getElementById("resultCountLabel");
  if (!grid) return;

  let items = PRODUCTS.filter(p => {
    const matchCat = shopState.category === "all" || p.category === shopState.category;
    const matchSub = shopState.subcat === "all" || p.subcat === shopState.subcat;
    const matchPromo = !shopState.promoOnly || Boolean(p.originalPrice);
    const matchMin = shopState.minPrice === null || p.price >= shopState.minPrice;
    const matchMax = shopState.maxPrice === null || p.price <= shopState.maxPrice;
    const q = shopState.search.toLowerCase();
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.spec.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q);
    return matchCat && matchSub && matchPromo && matchMin && matchMax && matchSearch;
  });

  if (shopState.sort === "price-asc") items.sort((a, b) => a.price - b.price);
  else if (shopState.sort === "price-desc") items.sort((a, b) => b.price - a.price);
  else if (shopState.sort === "newest") items.sort((a, b) => (b.tags.includes("terbaru") ? 1 : 0) - (a.tags.includes("terbaru") ? 1 : 0));

  countLabel.textContent = `Menampilkan ${items.length} dari ${PRODUCTS.length} produk`;

  if (items.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:48px 24px; background:var(--bg-card); border:1px solid var(--border-subtle); border-radius:var(--radius-md);">
      <h3 style="margin-bottom:8px;">Produk Tidak Ditemukan</h3>
      <p style="color:var(--text-muted); margin-bottom:18px;">Coba longgarkan filter harga atau reset pilihan kategori Anda.</p>
      <button class="btn btn-primary btn-sm" onclick="resetAllFilters()">Reset Semua Filter</button>
    </div>`;
    return;
  }

  grid.innerHTML = items.map(p => buildProductCardHTML(p)).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  initShopFromURL();
  renderSidebarCategories();
  renderShopGrid();

  const searchInput = document.getElementById("shopSearchInput");
  if (searchInput) searchInput.addEventListener("input", (e) => { shopState.search = e.target.value; renderShopGrid(); });

  const promoChk = document.getElementById("promoOnlyCheck");
  if (promoChk) promoChk.addEventListener("change", (e) => { shopState.promoOnly = e.target.checked; renderShopGrid(); });

  const sortSel = document.getElementById("sortSelect");
  if (sortSel) sortSel.addEventListener("change", (e) => { shopState.sort = e.target.value; renderShopGrid(); });
});
