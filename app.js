/*
  PUSHPAK demo interactions.
  This is browser-only JavaScript. Orders, identity checks and payments are not real.
*/
(function () {
  "use strict";

  const source = window.PUSHPAK_DATA;
  const storageKey = "pushpak-marketplace-demo-v1";
  const money = value => "₹" + Number(value || 0).toLocaleString("en-IN");
  const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[char]));
  const clone = value => JSON.parse(JSON.stringify(value));

  function readSavedData() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
      if (!saved) return null;
      return saved;
    } catch (_) { return null; }
  }
  const saved = readSavedData();
  const state = {
    categories: source.categories,
    products: saved?.products || clone(source.products),
    vehicles: saved?.vehicles || clone(source.vehicles),
    orders: saved?.orders || clone(source.orders),
    verificationQueue: saved?.verificationQueue || clone(source.verificationQueue),
    bookings: saved?.bookings || [],
    returnLoads: saved?.returnLoads || [
      { id: "RL-01", route: "Vijayawada → Ravulapalem", load: "Vegetable crates · 1,200 kg", status: "Sample match" }
    ],
    reviews: saved?.reviews || [],
    cart: {},
    category: "all",
    query: "",
    sort: "featured",
    favoriteIds: saved?.favoriteIds || [],
    role: "buyer",
    page: "marketplace"
  };
  function saveState() {
    try {
      localStorage.setItem(storageKey, JSON.stringify({
        products: state.products,
        vehicles: state.vehicles,
        orders: state.orders,
        verificationQueue: state.verificationQueue,
        bookings: state.bookings,
        returnLoads: state.returnLoads,
        reviews: state.reviews,
        favoriteIds: state.favoriteIds
      }));
    } catch (_) { /* The site still works for the current browser session. */ }
  }

  const byId = id => state.products.find(product => Number(product.id) === Number(id));
  const vehicleById = id => state.vehicles.find(vehicle => Number(vehicle.id) === Number(id));
  const toast = document.getElementById("toast");
  let toastTimeout;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove("show"), 1900);
  }

  function goPage(page) {
    state.page = page;
    document.querySelectorAll(".page").forEach(section => {
      const active = section.id === `page-${page}`;
      section.classList.toggle("active", active);
      section.hidden = !active;
    });
    document.querySelectorAll(".nav-link").forEach(button => button.classList.toggle("active", button.dataset.page === page));
    if (page === "seller") renderSeller();
    if (page === "orders") renderOrders();
    if (page === "transport") renderTransport();
    if (page === "admin") renderAdmin();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderCategories() {
    document.getElementById("categoryGrid").innerHTML = state.categories.map(category => `
      <button class="category-card" data-category="${escapeHtml(category.name)}" type="button">
        <span class="category-icon" aria-hidden="true">${category.icon}</span><span>${escapeHtml(category.name)}</span>
      </button>`).join("");
    document.getElementById("filterChips").innerHTML = [
      `<button class="filter-chip selected" data-category="all" type="button">All products</button>`,
      ...state.categories.map(category => `<button class="filter-chip" data-category="${escapeHtml(category.name)}" type="button">${escapeHtml(category.name.replace(" & ", " / "))}</button>`)
    ].join("");
  }

  function getVisibleProducts() {
    let products = state.products.filter(product => state.category === "all" || product.category === state.category);
    const query = state.query.trim().toLowerCase();
    if (query) products = products.filter(product => [product.name, product.category, product.seller, product.location].some(value => value.toLowerCase().includes(query)));
    if (state.sort === "low") products.sort((a, b) => a.price - b.price);
    if (state.sort === "high") products.sort((a, b) => b.price - a.price);
    if (state.sort === "name") products.sort((a, b) => a.name.localeCompare(b.name));
    return products;
  }

  function renderProducts() {
    const products = getVisibleProducts();
    const grid = document.getElementById("productGrid");
    document.getElementById("resultCount").textContent = state.query || state.category !== "all"
      ? `${products.length} product${products.length === 1 ? "" : "s"} found`
      : "Browse sample listings from local sellers.";
    document.querySelectorAll(".filter-chip").forEach(button => button.classList.toggle("selected", button.dataset.category === state.category));
    if (!products.length) {
      grid.innerHTML = `<div class="empty-state"><strong>No matching products</strong><br>Try another search or choose a different category.</div>`;
      return;
    }
    grid.innerHTML = products.map(product => `
      <article class="product-card">
        <div class="product-photo-wrap">
          <img class="product-photo" src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy">
          <span class="badge">${escapeHtml(product.badge || "Sample listing")}</span>
          <button class="favorite-button ${state.favoriteIds.includes(product.id) ? "active" : ""}" data-favorite="${product.id}" type="button" aria-label="Save ${escapeHtml(product.name)}">♡</button>
        </div>
        <div class="product-body">
          <div class="product-overline"><span>${escapeHtml(product.category)}</span><span class="product-rating">★ ${Number(product.rating || 0).toFixed(1)}</span></div>
          <h3 class="product-title">${escapeHtml(product.name)}</h3>
          <div class="seller-line"><span class="verified-dot">✓</span>${escapeHtml(product.seller)} · ${escapeHtml(product.location)}</div>
          <div class="product-pricing"><div><div class="product-price">${money(product.price)} <small>/ ${escapeHtml(product.unit)}</small></div><div class="product-minimum">Minimum: ${escapeHtml(product.minimumLabel)}</div></div><span class="product-stock">${Number(product.stockQty).toLocaleString("en-IN")} ${escapeHtml(product.stockUnit)} in stock</span></div>
          <button class="add-button" data-add="${product.id}" type="button">＋ Add minimum order</button>
        </div>
      </article>`).join("");
  }

  function setCategory(category) {
    state.category = category;
    renderProducts();
    document.getElementById("productsSection").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function addToCart(id) {
    const product = byId(id);
    if (!product) return;
    state.cart[id] = (state.cart[id] || 0) + 1;
    renderCart();
    showToast(`${product.name} added to cart`);
  }

  function cartEntries() {
    return Object.entries(state.cart).map(([id, lots]) => ({ product: byId(id), lots: Number(lots) })).filter(item => item.product);
  }
  function cartTotals() {
    const entries = cartEntries();
    const goods = entries.reduce((sum, item) => sum + item.product.price * item.product.minimumQty * item.lots, 0);
    return { entries, goods, fee: entries.length * 10, lines: entries.length };
  }

  function renderCart() {
    const { entries, goods, fee, lines } = cartTotals();
    const lotCount = entries.reduce((sum, entry) => sum + entry.lots, 0);
    document.getElementById("cartCount").textContent = lotCount;
    const items = document.getElementById("cartItems");
    const summary = document.getElementById("cartSummary");
    if (!entries.length) {
      items.innerHTML = `<div class="cart-empty">Your cart is empty.<br>Browse bulk listings and add a minimum order lot.</div>`;
      summary.innerHTML = "";
      return;
    }
    items.innerHTML = entries.map(({ product, lots }) => `
      <div class="cart-row">
        <img src="${escapeHtml(product.image)}" alt="">
        <div><h3>${escapeHtml(product.name)}</h3><small>${money(product.price)} / ${escapeHtml(product.unit)} · Minimum ${escapeHtml(product.minimumLabel)}</small>
          <div class="cart-quantity"><button type="button" data-cart-qty="${product.id}" data-delta="-1" aria-label="Remove one lot">−</button><span>${lots} lot${lots === 1 ? "" : "s"}</span><button type="button" data-cart-qty="${product.id}" data-delta="1" aria-label="Add one lot">+</button><button class="cart-remove" type="button" data-cart-remove="${product.id}">Remove</button></div>
        </div><span class="cart-line-price">${money(product.price * product.minimumQty * lots)}</span>
      </div>`).join("");
    summary.innerHTML = `
      <div class="cart-summary">
        <div class="summary-row"><span>Indicative goods value</span><strong>${money(goods)}</strong></div>
        <div class="summary-row"><span>PUSHPAK fee (${lines} product line${lines === 1 ? "" : "s"} × ₹10)</span><strong>${money(fee)}</strong></div>
        <div class="summary-row summary-total"><span>Fee collected in PUSHPAK</span><strong>${money(fee)}</strong></div>
        <p class="cart-note">Goods payment is arranged directly between buyer and seller. This demo does not collect any real payment.</p>
        <button class="button wide" id="checkoutButton" type="button">Review order</button>
      </div>`;
  }

  function openCart() {
    document.getElementById("backdrop").classList.add("open");
    document.getElementById("cartDrawer").classList.add("open");
    document.getElementById("cartDrawer").setAttribute("aria-hidden", "false");
  }
  function closeCart() {
    document.getElementById("backdrop").classList.remove("open");
    document.getElementById("cartDrawer").classList.remove("open");
    document.getElementById("cartDrawer").setAttribute("aria-hidden", "true");
  }

  function showModal(title, description, content, actions = "") {
    const root = document.getElementById("modalRoot");
    root.innerHTML = `<div class="modal-backdrop" data-modal-backdrop><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle"><div class="modal-heading"><div><h2 id="modalTitle">${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p></div><button class="icon-close" type="button" data-close-modal aria-label="Close">×</button></div>${content}${actions}</section></div>`;
    root.querySelector("[data-close-modal]").focus();
  }
  function closeModal() { document.getElementById("modalRoot").innerHTML = ""; }

  function reviewOrder() {
    const { entries, fee } = cartTotals();
    if (!entries.length) return;
    const summary = entries.map(({ product, lots }) => `${lots} × ${product.minimumLabel} of ${product.name}`).join("; ");
    const sellerNames = [...new Set(entries.map(item => item.product.seller))];
    showModal("Review your order", "Confirm a sample order and view the buyer–seller contact step.", `
      <div class="modal-message"><strong>Order items:</strong> ${escapeHtml(summary)}<br><strong>Platform fee:</strong> ${money(fee)} · ₹10 per product line<br><strong>Seller(s):</strong> ${escapeHtml(sellerNames.join(", "))}</div>
      <p class="form-help">Goods payment is agreed directly with the seller. No payment gateway is connected here, so this action will not charge money or reveal real contact details.</p>
      <div class="modal-actions"><button class="button button-outline" type="button" data-close-modal>Go back</button><button class="button" type="button" id="placeDemoOrder">Create sample order</button></div>`);
    document.getElementById("placeDemoOrder").addEventListener("click", createDemoOrder);
  }

  function createDemoOrder() {
    const { entries, fee } = cartTotals();
    if (!entries.length) return;
    const products = entries.map(({ product, lots }) => ({ id: product.id, name: product.name, seller: product.seller, lots, minimumLabel: product.minimumLabel }));
    const sellers = [...new Set(products.map(product => product.seller))];
    state.orders.unshift({
      id: `PP-${String(Date.now()).slice(-6)}`, date: new Date().toLocaleDateString("en-IN"), buyer: "Demo Buyer",
      seller: sellers.join(", "), productIds: products.map(product => product.id), products,
      status: "Order request", platformFee: fee, reviewByBuyer: false, reviewBySeller: false,
      contactUnlocked: false, demo: true
    });
    state.cart = {};
    saveState(); renderCart(); renderOrders();
    showModal("Sample order created", "Next step: fee payment and contact exchange in the real service.", `
      <div class="modal-message"><strong>Demo only:</strong> no actual payment was taken. In production, verify the ₹${fee} fee with the payment provider before showing contact details.</div>
      <div class="contact-card"><div><strong>${escapeHtml(sellers.join(", "))}</strong><small>Seller contact is protected in this demo.</small></div><span>Phone not connected</span></div>
      <div class="modal-actions"><button class="button button-outline" type="button" data-close-modal>Close</button><button class="button" type="button" id="findTransportAfterOrder">Choose transport (optional)</button></div>`);
    document.getElementById("findTransportAfterOrder").addEventListener("click", () => {
      closeModal(); goPage("transport");
      const approximateKg = entries.reduce((sum, item) => sum + (item.product.unit === "kg" ? item.product.minimumQty * item.lots : 0), 0);
      document.getElementById("loadWeight").value = Math.max(1, approximateKg || 1000);
      renderVehicleMatches();
    });
  }

  function sellerProducts() { return state.products.filter(product => product.seller === "Lakshmi Agro Traders" || product.seller === "Your business"); }
  function renderSeller() {
    const products = sellerProducts();
    const availableListings = products.filter(product => Number(product.stockQty || 0) > 0).length;
    document.getElementById("sellerStats").innerHTML = `
      <div class="stat-card"><span>My listings</span><strong>${products.length}</strong></div>
      <div class="stat-card"><span>In-stock listings</span><strong>${availableListings}</strong></div>
      <div class="stat-card"><span>Seller listing fee</span><strong>₹0</strong></div>
      <div class="stat-card"><span>Seller verification</span><strong style="font-size:14px">Sample verified</strong></div>`;
    const tbody = document.getElementById("sellerInventory");
    if (!products.length) { tbody.innerHTML = `<tr><td colspan="6">No products yet. Add your first listing.</td></tr>`; return; }
    tbody.innerHTML = products.map(product => `
      <tr><td><div class="table-product"><img src="${escapeHtml(product.image)}" alt=""><span>${escapeHtml(product.name)}<small style="display:block;color:#86919a;font-weight:500;margin-top:2px">${escapeHtml(product.category)}</small></span></div></td>
      <td>${money(product.price)} / ${escapeHtml(product.unit)}</td><td>${Number(product.stockQty).toLocaleString("en-IN")} ${escapeHtml(product.stockUnit)}</td>
      <td>${escapeHtml(product.minimumLabel)}</td><td><span class="status">Available</span></td>
      <td><div class="stock-editor"><button type="button" data-stock="${product.id}" data-step="-1" aria-label="Reduce stock">−</button><button type="button" data-stock="${product.id}" data-step="1" aria-label="Increase stock">+</button><button type="button" class="small-button" data-edit-product="${product.id}">Edit</button></div></td></tr>`).join("");
  }

  function openProductForm(product = null) {
    const isEdit = Boolean(product);
    const options = state.categories.map(category => `<option value="${escapeHtml(category.name)}" ${product?.category === category.name ? "selected" : ""}>${escapeHtml(category.name)}</option>`).join("");
    const content = `<form id="productForm"><div class="form-grid">
      <div class="form-field full"><label for="listingName">Product name</label><input id="listingName" name="name" required value="${escapeHtml(product?.name || "")}" placeholder="For example, BPT rice"></div>
      <div class="form-field"><label for="listingCategory">Category</label><select id="listingCategory" name="category">${options}</select></div>
      <div class="form-field"><label for="listingPrice">Price in rupees</label><input id="listingPrice" name="price" type="number" min="1" required value="${escapeHtml(product?.price || "")}" placeholder="45"></div>
      <div class="form-field"><label for="listingUnit">Price unit</label><input id="listingUnit" name="unit" required value="${escapeHtml(product?.unit || "kg")}" placeholder="kg"></div>
      <div class="form-field"><label for="listingStock">Available stock</label><input id="listingStock" name="stockQty" type="number" min="0" required value="${escapeHtml(product?.stockQty || "")}"></div>
      <div class="form-field"><label for="listingMinimum">Minimum order</label><input id="listingMinimum" name="minimumLabel" required value="${escapeHtml(product?.minimumLabel || "100 kg")}" placeholder="100 kg"></div>
      <div class="form-field"><label for="listingLocation">Location</label><input id="listingLocation" name="location" required value="${escapeHtml(product?.location || "Ravulapalem, AP")}"></div>
      <div class="form-field full"><label for="listingImage">Product photo URL (optional)</label><input id="listingImage" name="imageUrl" type="url" value="${escapeHtml(product?.image || "")}" placeholder="https://…"></div>
      <div class="form-field full"><label for="listingDescription">Quality notes (optional)</label><textarea id="listingDescription" name="description">${escapeHtml(product?.description || "")}</textarea></div>
    </div><div class="form-help">Sample listing only. Product photos use a category photo until image upload is connected.</div><div class="modal-actions"><button type="button" class="button button-outline" data-close-modal>Cancel</button><button type="submit" class="button">${isEdit ? "Save changes" : "Publish listing"}</button></div></form>`;
    showModal(isEdit ? "Edit product" : "List a product", "Create a simple business listing.", content);
    document.getElementById("productForm").addEventListener("submit", event => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const category = String(form.get("category"));
      const photo = state.products.find(item => item.category === category)?.image || state.products[0].image;
      const values = {
        name: String(form.get("name")), category, seller: product?.seller || "Your business", location: String(form.get("location")),
        price: Number(form.get("price")), unit: String(form.get("unit")), minimumQty: Number(String(form.get("minimumLabel")).match(/\d+/)?.[0] || 1),
        minimumLabel: String(form.get("minimumLabel")), stockQty: Number(form.get("stockQty")), stockUnit: String(form.get("unit")),
        rating: product?.rating || 0, badge: product?.badge || "New listing", verified: false, image: String(form.get("imageUrl") || product?.image || photo),
        description: String(form.get("description"))
      };
      if (product) Object.assign(product, values);
      else state.products.unshift({ id: Date.now(), ...values });
      saveState(); closeModal(); renderSeller(); renderProducts(); showToast(isEdit ? "Listing updated" : "Listing added in this demo");
    });
  }

  function renderOrders() {
    const root = document.getElementById("ordersContent");
    if (!state.orders.length) { root.innerHTML = `<div class="empty-state">No sample orders yet. Place an order from the marketplace to see it here.</div>`; return; }
    root.innerHTML = `<div class="orders-list">${state.orders.map(order => {
      const orderProducts = order.products || (order.productIds || []).map(id => byId(id)).filter(Boolean).map(product => ({ id: product.id, name: product.name, seller: product.seller, lots: 1, minimumLabel: product.minimumLabel }));
      const productsHtml = orderProducts.map(product => `<span>${escapeHtml(product.name)} · ${Number(product.lots || 1)} lot</span>`).join("");
      const statusClass = order.status === "Completed" ? "status" : "status status-pending";
      return `<article class="order-card"><div class="order-top"><div><h2>Order ${escapeHtml(order.id)}</h2><p>${escapeHtml(order.date)} · ${escapeHtml(order.seller || orderProducts.map(p => p.seller).join(", "))}</p></div><span class="${statusClass}">${escapeHtml(order.status)}</span></div>
        <div class="order-products">${productsHtml}</div><div class="order-bottom"><small>Platform fee shown: ${money(order.platformFee)} · ${order.contactUnlocked ? "Contact exchange demo enabled" : "Contact details protected"}</small><div class="order-actions">
          ${order.status === "Completed" ? `${order.reviewByBuyer ? `<span class="status">Buyer reviewed seller</span>` : `<button class="small-button" data-review="${escapeHtml(order.id)}" data-party="seller">Buyer reviews seller</button>`}${order.reviewBySeller ? `<span class="status">Seller reviewed buyer</span>` : `<button class="small-button" data-review="${escapeHtml(order.id)}" data-party="buyer">Seller reviews buyer</button>`}` : `<button class="small-button" data-order-complete="${escapeHtml(order.id)}">Mark delivered (demo)</button>`}
          ${order.status !== "Completed" ? `<button class="small-button" data-order-transport="${escapeHtml(order.id)}">Find transport (optional)</button>` : ""}
        </div></div></article>`;
    }).join("")}</div>`;
  }

  function markOrderComplete(orderId) {
    const order = state.orders.find(item => item.id === orderId);
    if (!order) return;
    order.status = "Completed";
    saveState(); renderOrders(); showToast("Order marked delivered in demo");
  }

  function openReview(orderId, party) {
    const order = state.orders.find(item => item.id === orderId);
    if (!order) return;
    const isSellerReviewingBuyer = party === "buyer";
    const choices = isSellerReviewingBuyer
      ? ["Payment reliability", "Communication", "Order commitment", "Cancellation behaviour"]
      : ["Product quality", "Quantity accuracy", "Communication", "Delivery coordination"];
    const content = `<form id="reviewForm"><p class="review-target">${isSellerReviewingBuyer ? "Seller → Buyer" : "Buyer → Seller"} · ${escapeHtml(isSellerReviewingBuyer ? order.buyer || "Demo Buyer" : order.seller)}</p>
      <div class="form-field"><label>Overall rating</label><div class="star-picker" id="starPicker" role="radiogroup" aria-label="Rating from one to five">${[1,2,3,4,5].map(value => `<button type="button" data-star="${value}" aria-label="${value} stars">★</button>`).join("")}</div><input type="hidden" id="ratingValue" value="5"></div>
      <div class="form-field" style="margin-top:10px"><label for="reviewAspect">Review area</label><select id="reviewAspect">${choices.map(item => `<option>${escapeHtml(item)}</option>`).join("")}</select></div>
      <div class="form-field" style="margin-top:10px"><label for="reviewText">Comment (optional)</label><textarea id="reviewText" maxlength="400" placeholder="Share a short, useful note about this completed order."></textarea></div>
      <div class="form-help">Reviews are allowed after a completed sample order. A real service should enforce one review per person per order and provide moderation/reporting.</div>
      <div class="modal-actions"><button type="button" class="button button-outline" data-close-modal>Cancel</button><button type="submit" class="button">Submit sample review</button></div></form>`;
    showModal("Rate this completed order", "Give the other side clear, transaction-based feedback.", content);
    let rating = 5;
    const stars = [...document.querySelectorAll("[data-star]")];
    const paintStars = () => stars.forEach(button => button.classList.toggle("selected", Number(button.dataset.star) <= rating));
    paintStars();
    stars.forEach(button => button.addEventListener("click", () => { rating = Number(button.dataset.star); document.getElementById("ratingValue").value = rating; paintStars(); }));
    document.getElementById("reviewForm").addEventListener("submit", event => {
      event.preventDefault();
      const flag = isSellerReviewingBuyer ? "reviewBySeller" : "reviewByBuyer";
      if (order[flag]) { closeModal(); showToast("A review already exists for this side"); return; }
      order[flag] = true;
      state.reviews.push({ orderId, party, rating, aspect: document.getElementById("reviewAspect").value, comment: document.getElementById("reviewText").value.trim() });
      saveState(); closeModal(); renderOrders(); showToast("Sample review saved");
    });
  }

  function renderVehicleMatches() {
    const root = document.getElementById("vehicleMatches");
    const weight = Number(document.getElementById("loadWeight").value || 1);
    const radius = Number(document.getElementById("distanceRadius").value || 50);
    const available = state.vehicles.filter(vehicle => vehicle.status === "Approved" && vehicle.active && vehicle.subscriptionPaid && vehicle.capacityKg >= weight && vehicle.distanceKm <= radius).sort((a, b) => a.distanceKm - b.distanceKm);
    if (!available.length) {
      root.innerHTML = `<div class="empty-state">No active sample vehicle matches ${weight.toLocaleString("en-IN")} kg within ${radius} km. Try a larger radius or a lighter load.</div>`;
      return;
    }
    root.innerHTML = available.map(vehicle => `<div class="vehicle-card"><div><strong>${escapeHtml(vehicle.name)} · ${vehicle.capacityKg.toLocaleString("en-IN")} kg</strong><small>${escapeHtml(vehicle.company)} · ${escapeHtml(vehicle.location)} · ${vehicle.distanceKm} km away</small></div><button class="small-button" data-book-vehicle="${vehicle.id}" type="button">Request vehicle</button></div>`).join("");
  }

  function createTransportRequest(vehicleId) {
    const vehicle = vehicleById(vehicleId);
    if (!vehicle) return;
    const booking = {
      id: `TR-${String(Date.now()).slice(-5)}`, vehicleId: vehicle.id,
      vehicle: vehicle.name, company: vehicle.company, pickup: document.getElementById("pickupLocation").value,
      delivery: document.getElementById("deliveryLocation").value, weightKg: Number(document.getElementById("loadWeight").value),
      status: "Waiting for transporter", date: new Date().toLocaleDateString("en-IN")
    };
    state.bookings.unshift(booking); saveState(); renderTransport(); showToast("Transport request sent in demo");
  }

  function renderTransport() {
    renderVehicleMatches();
    const vehicles = document.getElementById("vehicleList");
    vehicles.innerHTML = state.vehicles.map(vehicle => `<div class="vehicle-card"><div><strong>${escapeHtml(vehicle.name)} · ${vehicle.capacityKg.toLocaleString("en-IN")} kg</strong><small>${escapeHtml(vehicle.company)} · ${escapeHtml(vehicle.location)} · ${escapeHtml(vehicle.plate)}</small></div><div class="vehicle-actions"><span class="${vehicle.status === "Approved" && vehicle.active ? "status" : "status status-pending"}">${escapeHtml(vehicle.status === "Approved" && vehicle.active ? "Active demo" : vehicle.status)}</span>${vehicle.status === "Approved" && !vehicle.subscriptionPaid ? `<button class="small-button" data-vehicle-subscribe="${vehicle.id}" type="button">₹100/month (demo)</button>` : ""}</div></div>`).join("");
    const bookings = document.getElementById("transportBookings");
    if (!state.bookings.length) bookings.innerHTML = `<div class="empty-state">No transport requests yet. A buyer can request a matching vehicle above.</div>`;
    else bookings.innerHTML = state.bookings.map(booking => `<div class="vehicle-card"><div><strong>${escapeHtml(booking.vehicle)} · ${escapeHtml(booking.weightKg)} kg</strong><small>${escapeHtml(booking.pickup)} → ${escapeHtml(booking.delivery)} · ${escapeHtml(booking.company)}</small></div><div class="vehicle-actions"><span class="${booking.status === "Confirmed" ? "status" : "status status-pending"}">${escapeHtml(booking.status)}</span>${booking.status === "Waiting for transporter" ? `<button class="small-button" data-accept-booking="${escapeHtml(booking.id)}" type="button">Transporter accepts</button>` : ""}${booking.status === "Accepted by transporter" ? `<button class="small-button" data-confirm-booking="${escapeHtml(booking.id)}" type="button">Buyer confirms</button>` : ""}</div></div>`).join("");
    document.getElementById("returnLoadList")?.replaceChildren();
    const returnRoot = document.getElementById("returnLoadList");
    if (returnRoot) returnRoot.innerHTML = state.returnLoads.map(load => `<div class="activity-row"><span><strong>${escapeHtml(load.route)}</strong><br>${escapeHtml(load.load)}</span><span class="status status-muted">${escapeHtml(load.status)}</span></div>`).join("");
  }

  function openVehicleForm() {
    const content = `<form id="vehicleForm"><div class="form-grid">
      <div class="form-field"><label for="vehicleName">Vehicle type</label><input id="vehicleName" name="name" required placeholder="Small truck"></div>
      <div class="form-field"><label for="vehicleBody">Body type</label><select id="vehicleBody" name="type"><option>Goods carrier</option><option>Pickup</option><option>Covered truck</option><option>Refrigerated truck</option><option>Lorry</option><option>Container</option></select></div>
      <div class="form-field"><label for="vehicleCapacity">Capacity (kg)</label><input id="vehicleCapacity" name="capacity" type="number" min="1" required placeholder="3000"></div>
      <div class="form-field"><label for="vehicleLocation">Current location</label><input id="vehicleLocation" name="location" required value="Ravulapalem"></div>
      <div class="form-field full"><label for="vehicleCompany">Transport company</label><input id="vehicleCompany" name="company" required placeholder="Company name"></div>
    </div><div class="form-help">Vehicle papers and identity documents are not uploaded in this demo. Add secure private document storage and admin checks before accepting real vehicles.</div><div class="modal-actions"><button type="button" class="button button-outline" data-close-modal>Cancel</button><button class="button" type="submit">Send for sample review</button></div></form>`;
    showModal("Add a vehicle", "Create a transporter listing for review.", content);
    document.getElementById("vehicleForm").addEventListener("submit", event => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      state.vehicles.push({ id: Date.now(), name: String(form.get("name")), type: String(form.get("type")), capacityKg: Number(form.get("capacity")), location: String(form.get("location")), distanceKm: 10, plate: "Not entered", status: "Pending review", active: false, subscriptionPaid: false, company: String(form.get("company")) });
      saveState(); closeModal(); renderTransport(); showToast("Vehicle added to demo review queue");
    });
  }

  function renderAdmin() {
    const sellerCount = new Set(state.products.map(product => product.seller)).size;
    const pendingCount = state.verificationQueue.filter(item => item.status === "Pending review").length;
    const fees = state.orders.reduce((sum, order) => sum + Number(order.platformFee || 0), 0);
    document.getElementById("adminStats").innerHTML = `
      <div class="stat-card"><span>Sample sellers</span><strong>${sellerCount}</strong></div>
      <div class="stat-card"><span>Sample vehicles</span><strong>${state.vehicles.length}</strong></div>
      <div class="stat-card"><span>Orders</span><strong>${state.orders.length}</strong></div>
      <div class="stat-card"><span>Displayed platform fees</span><strong>${money(fees)}</strong></div>`;
    document.getElementById("verificationQueue").innerHTML = state.verificationQueue.map(item => `<div class="queue-card"><div><strong>${escapeHtml(item.name)} · ${escapeHtml(item.type)}</strong><small>${escapeHtml(item.location)}</small></div>${item.status === "Pending review" ? `<div class="vehicle-actions"><button class="small-button" data-verify="${escapeHtml(item.id)}" type="button">Approve sample</button><button class="small-button" data-reject="${escapeHtml(item.id)}" type="button">Reject</button></div>` : `<span class="${item.status === "Approved" ? "status" : "status status-muted"}">${escapeHtml(item.status)}</span>`}</div>`).join("") || `<div class="empty-state">Verification queue is empty.</div>`;
    document.getElementById("adminActivity").innerHTML = `
      <div class="activity-row"><span>Marketplace orders</span><strong>${state.orders.length}</strong></div>
      <div class="activity-row"><span>Vehicle bookings</span><strong>${state.bookings.length}</strong></div>
      <div class="activity-row"><span>Buyer / seller reviews</span><strong>${state.reviews.length}</strong></div>
      <div class="activity-row"><span>Pending verification tasks</span><strong>${pendingCount}</strong></div>
      <div class="form-help">All values are local sample data. No revenue was collected.</div>`;
  }

  function editSampleProfile() {
    showModal("Edit sample profile", "Change the example seller profile shown in this browser.", `<form id="profileForm"><div class="form-grid"><div class="form-field full"><label for="businessName">Business name</label><input id="businessName" value="Lakshmi Agro Traders" required></div><div class="form-field full"><label for="businessLocation">Business location</label><input id="businessLocation" value="Ravulapalem, AP" required></div></div><div class="form-help">A real profile needs sign-in, validation, and verified business information.</div><div class="modal-actions"><button type="button" class="button button-outline" data-close-modal>Cancel</button><button type="submit" class="button">Save in demo</button></div></form>`);
    document.getElementById("profileForm").addEventListener("submit", event => {
      event.preventDefault();
      const name = document.getElementById("businessName").value.trim();
      const location = document.getElementById("businessLocation").value.trim();
      state.products.filter(product => product.seller === "Lakshmi Agro Traders").forEach(product => { product.seller = name; product.location = location; });
      saveState(); closeModal(); renderSeller(); renderProducts(); showToast("Sample profile updated");
    });
  }

  function openReturnLoadForm() {
    const content = `<form id="returnLoadForm"><div class="form-grid">
      <div class="form-field"><label for="returnFrom">Pickup / starting city</label><input id="returnFrom" name="from" required placeholder="Vijayawada"></div>
      <div class="form-field"><label for="returnTo">Return destination</label><input id="returnTo" name="to" required placeholder="Ravulapalem"></div>
      <div class="form-field full"><label for="returnGoods">Available load and weight</label><input id="returnGoods" name="goods" required placeholder="Vegetable crates · 1,200 kg"></div>
    </div><div class="form-help">This adds a visible sample route only. Real matching needs verified users and location permissions.</div><div class="modal-actions"><button type="button" class="button button-outline" data-close-modal>Cancel</button><button class="button" type="submit">Post sample load</button></div></form>`;
    showModal("Post a return load", "Let nearby buyers see a sample backhaul route.", content);
    document.getElementById("returnLoadForm").addEventListener("submit", event => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      state.returnLoads.unshift({ id: `RL-${Date.now()}`, route: `${String(form.get("from"))} → ${String(form.get("to"))}`, load: String(form.get("goods")), status: "Sample listing" });
      saveState(); closeModal(); renderTransport(); showToast("Return load added in demo");
    });
  }

  document.addEventListener("click", event => {
    const pageButton = event.target.closest("[data-page]");
    if (pageButton) { goPage(pageButton.dataset.page); return; }
    const categoryButton = event.target.closest("[data-category]");
    if (categoryButton) { setCategory(categoryButton.dataset.category); return; }
    const addButton = event.target.closest("[data-add]");
    if (addButton) { addToCart(addButton.dataset.add); return; }
    const favorite = event.target.closest("[data-favorite]");
    if (favorite) {
      const id = Number(favorite.dataset.favorite);
      state.favoriteIds = state.favoriteIds.includes(id) ? state.favoriteIds.filter(item => item !== id) : [...state.favoriteIds, id];
      saveState(); renderProducts(); showToast(state.favoriteIds.includes(id) ? "Saved for later" : "Removed from saved items"); return;
    }
    const quantityButton = event.target.closest("[data-cart-qty]");
    if (quantityButton) {
      const id = quantityButton.dataset.cartQty;
      const next = Number(state.cart[id] || 0) + Number(quantityButton.dataset.delta);
      if (next <= 0) delete state.cart[id]; else state.cart[id] = next;
      renderCart(); return;
    }
    const removeButton = event.target.closest("[data-cart-remove]");
    if (removeButton) { delete state.cart[removeButton.dataset.cartRemove]; renderCart(); return; }
    const stockButton = event.target.closest("[data-stock]");
    if (stockButton) {
      const product = byId(stockButton.dataset.stock);
      if (!product) return;
      const step = Math.max(1, Math.round((product.stockQty || 100) / 20));
      product.stockQty = Math.max(0, Number(product.stockQty) + Number(stockButton.dataset.step) * step);
      saveState(); renderSeller(); renderProducts(); return;
    }
    const editProduct = event.target.closest("[data-edit-product]");
    if (editProduct) { const product = byId(editProduct.dataset.editProduct); if (product) openProductForm(product); return; }
    const reviewButton = event.target.closest("[data-review]");
    if (reviewButton) { openReview(reviewButton.dataset.review, reviewButton.dataset.party); return; }
    const completeButton = event.target.closest("[data-order-complete]");
    if (completeButton) { markOrderComplete(completeButton.dataset.orderComplete); return; }
    const transportButton = event.target.closest("[data-order-transport]");
    if (transportButton) { goPage("transport"); return; }
    const bookButton = event.target.closest("[data-book-vehicle]");
    if (bookButton) { createTransportRequest(Number(bookButton.dataset.bookVehicle)); return; }
    const acceptButton = event.target.closest("[data-accept-booking]");
    if (acceptButton) {
      const booking = state.bookings.find(item => item.id === acceptButton.dataset.acceptBooking);
      if (booking) { booking.status = "Accepted by transporter"; saveState(); renderTransport(); showToast("Transporter accepted in demo"); }
      return;
    }
    const confirmButton = event.target.closest("[data-confirm-booking]");
    if (confirmButton) {
      const booking = state.bookings.find(item => item.id === confirmButton.dataset.confirmBooking);
      if (booking) { booking.status = "Confirmed"; saveState(); renderTransport(); showToast("Buyer confirmed in demo"); }
      return;
    }
    const subButton = event.target.closest("[data-vehicle-subscribe]");
    if (subButton) {
      const vehicle = vehicleById(subButton.dataset.vehicleSubscribe);
      if (vehicle) { vehicle.subscriptionPaid = true; vehicle.active = true; saveState(); renderTransport(); showToast("Vehicle activated in demo; no fee was collected"); }
      return;
    }
    const verifyButton = event.target.closest("[data-verify]");
    if (verifyButton) { const item = state.verificationQueue.find(row => row.id === verifyButton.dataset.verify); if (item) item.status = "Approved"; saveState(); renderAdmin(); showToast("Sample account approved"); return; }
    const rejectButton = event.target.closest("[data-reject]");
    if (rejectButton) { const item = state.verificationQueue.find(row => row.id === rejectButton.dataset.reject); if (item) item.status = "Rejected"; saveState(); renderAdmin(); showToast("Sample account rejected"); return; }
    if (event.target.closest("[data-close-modal]") || event.target.matches("[data-modal-backdrop]")) closeModal();
  });

  document.getElementById("openCart").addEventListener("click", openCart);
  document.getElementById("closeCart").addEventListener("click", closeCart);
  document.getElementById("backdrop").addEventListener("click", closeCart);
  document.getElementById("cartSummary").addEventListener("click", event => { if (event.target.closest("#checkoutButton")) reviewOrder(); });
  document.getElementById("searchInput").addEventListener("input", event => { state.query = event.target.value; renderProducts(); });
  document.getElementById("searchButton").addEventListener("click", () => { state.query = document.getElementById("searchInput").value; renderProducts(); document.getElementById("productsSection").scrollIntoView({ behavior: "smooth" }); });
  document.getElementById("sortSelect").addEventListener("change", event => { state.sort = event.target.value; renderProducts(); });
  document.getElementById("roleSelect").addEventListener("change", event => { state.role = event.target.value; showToast(`Demo role: ${state.role}`); });
  document.getElementById("addProductButton").addEventListener("click", () => openProductForm());
  document.getElementById("addVehicleButton").addEventListener("click", openVehicleForm);
  document.getElementById("addReturnLoad").addEventListener("click", openReturnLoadForm);
  document.getElementById("editProfileButton").addEventListener("click", editSampleProfile);
  document.getElementById("transportSearchForm").addEventListener("submit", event => { event.preventDefault(); renderVehicleMatches(); });
  document.getElementById("modalRoot").addEventListener("click", event => {
    if (event.target.matches("[data-modal-backdrop]")) closeModal();
  });
  document.addEventListener("keydown", event => { if (event.key === "Escape") { closeCart(); closeModal(); } });

  renderCategories();
  renderProducts();
  renderCart();
  renderSeller();
  renderOrders();
  renderTransport();
  renderAdmin();
})();
