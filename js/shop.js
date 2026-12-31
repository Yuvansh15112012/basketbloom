/* Product catalogue: live search and category filtering. */
(function () {
  const products = window.BB_PRODUCTS || [];
  const grid = document.getElementById("productGrid");
  if (!grid || !window.BB_RENDER) return;

  const searchInput = document.getElementById("productSearch");
  const categorySelect = document.getElementById("categoryFilter");
  const sortSelect = document.getElementById("sortProducts");
  const resultCount = document.getElementById("resultCount");
  const categoryButtons = document.querySelectorAll("[data-category-filter]");
  let activeCategory = "All";

  function updateProducts() {
    const query = (searchInput?.value || "").trim().toLowerCase();
    let filtered = products.filter((product) => {
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      const matchesQuery = `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    if (sortSelect?.value === "low-high") filtered.sort((a, b) => a.price - b.price);
    if (sortSelect?.value === "high-low") filtered.sort((a, b) => b.price - a.price);
    if (sortSelect?.value === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));

    window.BB_RENDER.renderProducts(grid, filtered);
    if (resultCount) resultCount.textContent = `${filtered.length} ${filtered.length === 1 ? "product" : "products"} found`;
    if (categorySelect && categorySelect.value !== activeCategory) categorySelect.value = activeCategory;
    categoryButtons.forEach((button) => {
      const selected = button.dataset.categoryFilter === activeCategory;
      button.classList.toggle("selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  searchInput?.addEventListener("input", updateProducts);
  categorySelect?.addEventListener("change", () => { activeCategory = categorySelect.value; updateProducts(); });
  sortSelect?.addEventListener("change", updateProducts);
  categoryButtons.forEach((button) => button.addEventListener("click", () => {
    activeCategory = button.dataset.categoryFilter;
    updateProducts();
  }));

  const params = new URLSearchParams(window.location.search);
  const requestedCategory = params.get("category");
  if (requestedCategory) {
    const matching = [...categorySelect.options].find((option) => option.value.toLowerCase() === requestedCategory.toLowerCase());
    if (matching) activeCategory = matching.value;
  }
  updateProducts();
})();
