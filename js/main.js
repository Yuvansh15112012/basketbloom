/* Shared interactions used by all BasketBloom pages. */
(function () {
  const config = window.BB_CONFIG || {};
  const products = window.BB_PRODUCTS || [];
  const offers = window.BB_OFFERS || [];

  const formatPrice = (amount) => new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 0
  }).format(amount);

  function whatsappNumberIsReady() {
    const digits = String(config.whatsappNumber || "").replace(/\D/g, "");
    return digits.length >= 10 && !/[xX]/.test(String(config.whatsappNumber));
  }

  function openWhatsApp(message) {
    if (!whatsappNumberIsReady()) {
      alert("Demo setup: add the authorised store WhatsApp number in js/products.js before using this button.");
      return;
    }
    const number = String(config.whatsappNumber).replace(/\D/g, "");
    const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  window.BB_UTILS = { formatPrice, openWhatsApp };

  function productCard(product) {
    const message = `Hello ${config.storeName || "BasketBloom"}, I am interested in ${product.name} (${product.unit}) listed at ${formatPrice(product.price)}. Please confirm today's availability.`;
    return `
      <article class="product-card">
        <a class="product-image-wrap" href="shop.html" aria-label="View ${product.name}">
          <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.onerror=null;this.src='images/product-placeholder.svg';">
          <span class="product-category">${product.category}</span>
        </a>
        <div class="product-card-body">
          <p class="product-unit">${product.unit}</p>
          <h3>${product.name}</h3>
          <p class="product-description">${product.description}</p>
          <div class="product-card-bottom">
            <strong class="product-price">${formatPrice(product.price)} <small>/ ${product.unit}</small></strong>
            <button class="icon-whatsapp" type="button" data-wa-message="${escapeAttribute(message)}" aria-label="Enquire about ${product.name} on WhatsApp" title="Enquire on WhatsApp"><span>WA ↗</span></button>
          </div>
        </div>
      </article>`;
  }

  function escapeAttribute(value) {
    return String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function offerCard(offer, index) {
    return `
      <article class="offer-card offer-${offer.tone || "mint"}">
        <div class="offer-card-top"><span class="offer-icon">${offer.icon || "✦"}</span><span class="offer-index">TODAY'S PICK 0${index + 1}</span></div>
        <p class="offer-discount">${offer.discount}</p>
        <h3>${offer.title}</h3>
        <p>${offer.description}</p>
        <div class="offer-code-row"><span>DEMO CODE</span><strong>${offer.code}</strong></div>
      </article>`;
  }

  function getDailyOffers() {
    if (!offers.length) return [];
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((now - start) / 86400000);
    const first = dayOfYear % offers.length;
    return [0, 1, 2].map((offset) => offers[(first + offset) % offers.length]);
  }

  function renderProducts(target, list) {
    const element = typeof target === "string" ? document.querySelector(target) : target;
    if (!element) return;
    element.innerHTML = list.length ? list.map(productCard).join("") : '<div class="empty-state"><span>🔎</span><h3>No products found</h3><p>Try another search or category.</p></div>';
  }

  function renderDailyOffers(target) {
    const element = typeof target === "string" ? document.querySelector(target) : target;
    if (!element) return;
    element.innerHTML = getDailyOffers().map(offerCard).join("");
    const dateLabel = document.querySelectorAll("[data-today-date]");
    const today = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" }).format(new Date());
    dateLabel.forEach((node) => { node.textContent = today; });
  }

  window.BB_RENDER = { productCard, renderProducts, renderDailyOffers, getDailyOffers };

  // Mobile navigation.
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      nav.classList.toggle("is-open", !isOpen);
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
    }));
  }

  // Highlight the current page in the shared navigation.
  const currentPage = document.body.dataset.page;
  document.querySelectorAll(".site-nav a[data-page-link]").forEach((link) => {
    if (link.dataset.pageLink === currentPage) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  // Fill business details from one central configuration object.
  document.querySelectorAll("[data-store-name]").forEach((node) => { node.textContent = config.storeName || "BasketBloom"; });
  document.querySelectorAll("[data-store-phone]").forEach((node) => { node.textContent = config.phone || "Add store phone number"; });
  document.querySelectorAll("[data-store-email]").forEach((node) => { node.textContent = config.email || "Add store email"; });
  document.querySelectorAll("[data-store-address]").forEach((node) => { node.textContent = config.address || "Add store address"; });
  document.querySelectorAll("[data-store-hours]").forEach((node) => { node.textContent = config.hours || "Add business hours"; });
  document.querySelectorAll("[data-store-year]").forEach((node) => { node.textContent = new Date().getFullYear(); });

  document.querySelectorAll("[data-store-phone-link]").forEach((node) => {
    const digits = String(config.phone || "").replace(/\D/g, "");
    if (digits.length >= 10 && !/[xX]/.test(String(config.phone))) node.href = `tel:${digits}`;
    else node.addEventListener("click", (event) => { event.preventDefault(); alert("Add the store phone number in js/products.js first."); });
  });
  document.querySelectorAll("[data-store-email-link]").forEach((node) => { node.href = `mailto:${config.email || ""}`; });
  document.querySelectorAll("[data-map-link]").forEach((node) => { node.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(config.mapsQuery || config.address || "")}`; });
  const mapFrame = document.getElementById("storeMap");
  if (mapFrame) mapFrame.src = `https://www.google.com/maps?q=${encodeURIComponent(config.mapsQuery || config.address || "India")}&output=embed`;

  // All WhatsApp enquiry buttons use event delegation, including generated product cards.
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-wa-message]");
    if (button) openWhatsApp(button.dataset.waMessage || `Hello ${config.storeName || "BasketBloom"}, I have an enquiry.`);
  });
  document.querySelectorAll("[data-general-whatsapp]").forEach((button) => {
    button.addEventListener("click", () => openWhatsApp(`Hello ${config.storeName || "BasketBloom"}, I have an enquiry. Please share more details.`));
  });

  // Home page featured products and offer sections.
  renderProducts("#featuredProducts", products.slice(0, 4));
  renderDailyOffers("#homeOffers");
  renderDailyOffers("#offersGrid");
})();
