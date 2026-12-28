const PRODUCTS = [
    { id: "p1", name: "Blush Embroidered Kurta", category: "Dresses", price: 2499, oldPrice: 2899, badge: "Bestseller", image: "images/product1.jpg", description: "A pretty, easy-going look for everyday plans.", tags: ["demographic", "behavioural", "geographic"] },
    { id: "p2", name: "Printed Co-ord Set", category: "Co-ords", price: 2799, oldPrice: 3299, badge: "New arrival", image: "images/product2.jpg", description: "A colourful matching set made to stand out.", tags: ["psychographic", "demographic"] },
    { id: "p3", name: "Casual Everyday Top", category: "Tops", price: 1699, oldPrice: 1999, badge: "Easy favourite", image: "images/product3.jpg", description: "A relaxed pick for busy, on-the-go days.", tags: ["geographic", "behavioural"] },
    { id: "p4", name: "Flowy Printed Dress", category: "Dresses", price: 3199, oldPrice: 3599, badge: "Feel-good fit", image: "images/product4.jpg", description: "A light and graceful style for any outing.", tags: ["psychographic", "demographic"] },
    { id: "p5", name: "Denim Layer Jacket", category: "Outerwear", price: 3499, oldPrice: 3999, badge: "Trending", image: "images/product5.jpg", description: "The extra layer that brings the look together.", tags: ["behavioural", "demographic"] },
    { id: "p6", name: "Relaxed Wide-Leg Trousers", category: "Co-ords", price: 2199, oldPrice: 2499, badge: "Comfort pick", image: "images/product6.jpg", description: "Easy movement with a clean, modern shape.", tags: ["geographic", "psychographic"] },
    { id: "p7", name: "Colour Pop Printed Stole", category: "Accessories", price: 999, oldPrice: 1199, badge: "Little extra", image: "images/product7.jpg", description: "A bright finishing touch for your outfit.", tags: ["psychographic", "behavioural"] },
    { id: "p8", name: "Everyday Mini Handbag", category: "Accessories", price: 2499, oldPrice: 2799, badge: "Customer love", image: "images/product8.jpg", description: "A handy little bag for your daily essentials.", tags: ["behavioural", "demographic"] }
];

const PREMIUM_UPSELL = {
    id: "premium", name: "Premium Printed Co-ord Set", category: "Co-ords", price: 3499,
    oldPrice: 3899, badge: "Premium edit", image: "images/product2.jpg",
    description: "An upgraded co-ord look with extra statement detail.", tags: ["psychographic"]
};

const PERSONAS = [
    {
        id: "geographic", title: "Geographic", icon: "📍", question: "Where do they live?",
        description: "Urban shoppers from cities such as Lahore, Karachi and Islamabad. They enjoy convenient online shopping and styles suited to city life.",
        short: "City shoppers who love convenient, versatile outfits.", products: ["p1", "p3", "p6"]
    },
    {
        id: "demographic", title: "Demographic", icon: "👩", question: "Who are they?",
        description: "Women aged around 18–30, including university students and young professionals who look for stylish options at approachable prices.",
        short: "Students and young professionals aged around 18–30.", products: ["p1", "p2", "p4", "p8"]
    },
    {
        id: "psychographic", title: "Psychographic", icon: "💗", question: "What do they value?",
        description: "Fashion-conscious customers who value comfort, self-expression, colour and confidence. They enjoy trying fresh looks that match their personality.",
        short: "Style-conscious shoppers who value comfort and expression.", products: ["p2", "p4", "p6", "p7"]
    },
    {
        id: "behavioural", title: "Behavioural", icon: "🛍️", question: "How do they shop?",
        description: "Frequent online shoppers who respond to new arrivals, limited-time offers, bundles and loyalty rewards. They appreciate simple and convenient buying experiences.",
        short: "Online shoppers who enjoy offers and reward points.", products: ["p3", "p5", "p7", "p8"]
    }
];

const PROMOTION_TOOLS = [
    { id: "advertising", name: "Advertising", type: "Above-the-Line (ATL)", plan: "Reach a broad audience through outdoor, print and mass-media campaigns." },
    { id: "sales", name: "Sales Promotion", type: "Below-the-Line (BTL)", plan: "Offer short-term discounts, coupon codes, bundles and flash sales." },
    { id: "public-relations", name: "Public Relations", type: "Above-the-Line (ATL)", plan: "Build brand awareness through press features, public stories and community coverage." },
    { id: "personal-selling", name: "Personal Selling", type: "Below-the-Line (BTL)", plan: "Give one-to-one styling guidance and answer customer questions through chat." },
    { id: "direct-marketing", name: "Direct Marketing", type: "Below-the-Line (BTL)", plan: "Send email updates, new-arrival alerts and offers to subscribers." },
    { id: "outdoor", name: "Outdoor Advertising", type: "Above-the-Line (ATL)", plan: "Use posters and billboards in relevant shopping and lifestyle areas." }
];

const STORAGE_KEYS = {
    cart: "fashionFitCart",
    loyalty: "fashionFitLoyaltyPoints",
    emails: "fashionFitEmails",
    messages: "fashionFitMessages",
    persona: "fashionFitPersona",
    promotions: "fashionFitPromotionPlan",
    countdown: "fashionFitFlashCountdown"
};

let cart = loadData(STORAGE_KEYS.cart, []);
let loyaltyPoints = Number(loadData(STORAGE_KEYS.loyalty, 0)) || 0;
let selectedPersona = loadData(STORAGE_KEYS.persona, "all");
let selectedPromotions = loadData(STORAGE_KEYS.promotions, []);
let appliedCoupon = "";
let toastTimer = null;

function loadData(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
    } catch (error) {
        return fallback;
    }
}

function saveData(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        showToast("Your browser could not save this information.");
    }
}

function money(amount) {
    return "Rs. " + Math.round(amount).toLocaleString("en-PK");
}

function getProduct(id) {
    if (id === PREMIUM_UPSELL.id) return PREMIUM_UPSELL;
    return PRODUCTS.find(product => product.id === id);
}

function showToast(message) {
    const toast = document.getElementById("toast-message");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function activePersona() {
    return PERSONAS.find(persona => persona.id === selectedPersona) || null;
}

function getFeaturedProducts() {
    const persona = activePersona();
    if (!persona) return PRODUCTS;
    return persona.products.map(getProduct).filter(Boolean);
}

function productCard(product) {
    const badgeClass = product.badge === "New arrival" || product.badge === "Comfort pick" ? "product-badge teal-badge" : "product-badge";
    return `
        <article class="product-card">
            <div class="product-image-wrap">
                <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.classList.add('image-missing')">
                <span class="${badgeClass}">${product.badge}</span>
            </div>
            <div class="product-details">
                <span class="product-category">${product.category}</span>
                <h3>${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price-row"><strong class="product-price">${money(product.price)}</strong><del class="product-old-price">${money(product.oldPrice)}</del></div>
                <div class="product-card-actions">
                    <button class="add-to-cart-button" data-add-product="${product.id}">Add to bag</button>
                    <button class="wishlist-button" data-wishlist-product="${product.id}" aria-label="Save ${product.name}" title="Save to wishlist">♡</button>
                </div>
            </div>
        </article>`;
}

function renderProducts() {
    const homeGrid = document.getElementById("home-product-grid");
    const shopGrid = document.getElementById("shop-product-grid");
    let featured = getFeaturedProducts();
    if (homeGrid) homeGrid.innerHTML = featured.slice(0, 4).map(productCard).join("");

    let visible = [...featured];
    const category = document.getElementById("category-filter")?.value || "all";
    const sort = document.getElementById("sort-products")?.value || "featured";
    const searchText = (document.getElementById("product-search")?.value || "").trim().toLowerCase();

    if (category !== "all") visible = visible.filter(product => product.category === category);
    if (searchText) visible = visible.filter(product => `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(searchText));
    if (sort === "low") visible.sort((a, b) => a.price - b.price);
    if (sort === "high") visible.sort((a, b) => b.price - a.price);
    if (sort === "name") visible.sort((a, b) => a.name.localeCompare(b.name));
    if (shopGrid) shopGrid.innerHTML = visible.length ? visible.map(productCard).join("") : `<div class="no-products">No products match this selection. Try another category or customer profile.</div>`;

    const persona = activePersona();
    const note = persona ? `Featured for ${persona.title.toLowerCase()} customers: ${persona.short}` : "Showing the full Fashion Fit collection.";
    const homeNote = document.getElementById("home-persona-note");
    const shopNote = document.getElementById("shop-persona-note");
    if (homeNote) homeNote.textContent = persona ? note : "Our latest favourites, picked for you.";
    if (shopNote) shopNote.textContent = note;
}

function renderPersonaCards() {
    const cards = document.getElementById("persona-cards");
    const miniCards = document.getElementById("home-persona-grid");
    const selected = activePersona();

    if (cards) {
        cards.innerHTML = PERSONAS.map(persona => `
            <button class="persona-card ${selectedPersona === persona.id ? "selected" : ""}" type="button" data-persona="${persona.id}">
                <span class="persona-card-icon">${persona.icon}</span>
                <span class="persona-question">${persona.question}</span>
                <h3>${persona.title}</h3>
                <p>${persona.description}</p>
            </button>`).join("");
    }
    if (miniCards) {
        miniCards.innerHTML = PERSONAS.map(persona => `
            <button class="persona-mini-card ${selectedPersona === persona.id ? "selected" : ""}" type="button" data-persona="${persona.id}">
                <span class="persona-symbol">${persona.icon}</span><strong>${persona.title}</strong><small>${persona.short}</small>
            </button>`).join("");
    }
    const message = document.getElementById("persona-selected-message");
    if (message) message.textContent = selected ? `${selected.title} persona selected. The Home and Shop pages now feature products suited to this customer profile.` : "All customer profiles are included. Select a persona to personalize the store's featured products.";
}

function selectPersona(personaId) {
    selectedPersona = selectedPersona === personaId ? "all" : personaId;
    saveData(STORAGE_KEYS.persona, selectedPersona);
    renderPersonaCards();
    renderProducts();
    const persona = activePersona();
    showToast(persona ? `${persona.title} customer profile selected.` : "Showing all Fashion Fit products.");
}

function getCartQuantity() {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function getSubtotal() {
    return cart.reduce((sum, item) => {
        const product = getProduct(item.id);
        return product ? sum + product.price * item.quantity : sum;
    }, 0);
}

function getDiscount(subtotal) {
    return appliedCoupon === "FASHION10" ? Math.round(subtotal * 0.10) : 0;
}

function addToCart(productId) {
    const product = getProduct(productId);
    if (!product) return;
    const existing = cart.find(item => item.id === productId);
    if (existing) existing.quantity += 1;
    else cart.push({ id: productId, quantity: 1 });
    saveData(STORAGE_KEYS.cart, cart);
    renderCart();
    showToast(`${product.name} added to your bag.`);
}

function changeQuantity(productId, change) {
    const item = cart.find(entry => entry.id === productId);
    if (!item) return;
    item.quantity += change;
    if (item.quantity <= 0) cart = cart.filter(entry => entry.id !== productId);
    saveData(STORAGE_KEYS.cart, cart);
    renderCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveData(STORAGE_KEYS.cart, cart);
    renderCart();
    showToast("Product removed from your bag.");
}

function renderCrossSell() {
    const container = document.getElementById("cross-sell-grid");
    if (!container) return;
    const inCart = cart.map(item => item.id);
    let candidates = ["p7", "p8", "p6", "p3", "p1", "p5"].map(getProduct).filter(product => product && !inCart.includes(product.id));
    if (!candidates.length) candidates = PRODUCTS.filter(product => !inCart.includes(product.id));
    container.innerHTML = candidates.slice(0, 3).map(product => `
        <article class="cross-sell-item">
            <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.classList.add('image-missing')">
            <div><strong>${product.name}</strong><small>${money(product.price)}</small><button type="button" data-add-product="${product.id}">Add</button></div>
        </article>`).join("");
}

function renderCart() {
    const container = document.getElementById("cart-items");
    const count = document.getElementById("cart-count");
    const subtotal = getSubtotal();
    const discount = getDiscount(subtotal);
    const shipping = subtotal === 0 || subtotal >= 3000 ? 0 : 200;
    const total = Math.max(0, subtotal - discount + shipping);

    if (count) count.textContent = String(getCartQuantity());
    if (container) {
        if (!cart.length) {
            container.innerHTML = `<div class="empty-cart"><span>🛍️</span><h3>Your bag is waiting for something lovely.</h3><p>Add a few favourites and they will appear here.</p><button class="button button-primary" data-page-link="shop">Explore products</button></div>`;
        } else {
            container.innerHTML = cart.map(item => {
                const product = getProduct(item.id);
                if (!product) return "";
                return `<article class="cart-item">
                    <img src="${product.image}" alt="${product.name}" onerror="this.classList.add('image-missing')">
                    <div><h3>${product.name}</h3><p>${money(product.price)}</p></div>
                    <div class="quantity-control" aria-label="Quantity controls"><button type="button" data-quantity="${product.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button type="button" data-quantity="${product.id}" data-change="1" aria-label="Increase quantity">+</button></div>
                    <button type="button" class="remove-item" data-remove-product="${product.id}" aria-label="Remove ${product.name}">×</button>
                </article>`;
            }).join("");
        }
    }

    document.getElementById("cart-subtotal").textContent = money(subtotal);
    document.getElementById("cart-discount").textContent = "− " + money(discount);
    document.getElementById("cart-shipping").textContent = shipping === 0 ? "Free" : money(shipping);
    document.getElementById("cart-total").textContent = money(total);
    document.getElementById("loyalty-points").textContent = String(loyaltyPoints);

    const progress = document.getElementById("shipping-progress");
    const message = document.getElementById("shipping-message");
    const percentage = Math.min(100, (subtotal / 3000) * 100);
    if (progress) progress.style.width = `${percentage}%`;
    if (message) {
        if (subtotal >= 3000) message.textContent = "Yay! Your order qualifies for free shipping.";
        else if (subtotal === 0) message.textContent = "Add products to start your free-shipping progress.";
        else message.textContent = `Add ${money(3000 - subtotal)} more to unlock free shipping.`;
    }

    const couponInput = document.getElementById("coupon-input");
    const couponMessage = document.getElementById("coupon-message");
    if (couponInput && appliedCoupon) couponInput.value = appliedCoupon;
    if (couponMessage && appliedCoupon === "FASHION10") couponMessage.textContent = "FASHION10 applied — you saved 10%!";
    renderCrossSell();
}

function applyCoupon() {
    const input = document.getElementById("coupon-input");
    const message = document.getElementById("coupon-message");
    const code = (input?.value || "").trim().toUpperCase();
    if (code === "FASHION10") {
        appliedCoupon = code;
        message.textContent = "Success! 10% discount applied to your subtotal.";
        message.style.color = "var(--teal-dark)";
        renderCart();
        showToast("Your FASHION10 discount is active.");
    } else {
        appliedCoupon = "";
        message.textContent = "That code is not valid. Try FASHION10.";
        message.style.color = "var(--coral-dark)";
        renderCart();
    }
}

function completeDemoOrder() {
    if (!cart.length) {
        showToast("Your bag is empty. Add a product first.");
        return;
    }
    const subtotal = getSubtotal();
    const discount = getDiscount(subtotal);
    const shipping = subtotal >= 3000 ? 0 : 200;
    const total = Math.max(0, subtotal - discount + shipping);
    const earned = Math.floor(total / 100);
    loyaltyPoints += earned;
    saveData(STORAGE_KEYS.loyalty, loyaltyPoints);
    cart = [];
    appliedCoupon = "";
    saveData(STORAGE_KEYS.cart, cart);
    const couponInput = document.getElementById("coupon-input");
    const couponMessage = document.getElementById("coupon-message");
    if (couponInput) couponInput.value = "";
    if (couponMessage) {
        couponMessage.textContent = "Try FASHION10 for 10% off.";
        couponMessage.style.color = "";
    }
    renderCart();
    showToast(`Demo order complete! You earned ${earned} loyalty points.`);
}

function setupCountdown() {
    const storageKey = STORAGE_KEYS.countdown;
    let endTime = Number(localStorage.getItem(storageKey));
    const now = Date.now();
    if (!endTime || endTime <= now) {
        endTime = now + (24 * 60 * 60 * 1000);
        localStorage.setItem(storageKey, String(endTime));
    }
    function tick() {
        let remaining = Math.max(0, endTime - Date.now());
        if (remaining <= 0) {
            endTime = Date.now() + (24 * 60 * 60 * 1000);
            localStorage.setItem(storageKey, String(endTime));
            remaining = endTime - Date.now();
        }
        const hours = Math.floor(remaining / 3600000);
        const minutes = Math.floor((remaining % 3600000) / 60000);
        const seconds = Math.floor((remaining % 60000) / 1000);
        document.getElementById("count-hours").textContent = String(hours).padStart(2, "0");
        document.getElementById("count-minutes").textContent = String(minutes).padStart(2, "0");
        document.getElementById("count-seconds").textContent = String(seconds).padStart(2, "0");
    }
    tick();
    window.setInterval(tick, 1000);
}

function renderPromotionPlanner() {
    const body = document.getElementById("promotion-table-body");
    if (!body) return;
    body.innerHTML = PROMOTION_TOOLS.map(tool => `
        <tr>
            <td class="promotion-name">${tool.name}</td>
            <td><span class="classification-pill ${tool.type.includes("BTL") ? "btl" : ""}">${tool.type}</span></td>
            <td>${tool.plan}</td>
            <td><input class="plan-checkbox" type="checkbox" data-promotion="${tool.id}" aria-label="Include ${tool.name}" ${selectedPromotions.includes(tool.id) ? "checked" : ""}></td>
        </tr>`).join("");
    updatePromotionSummary();
}

function updatePromotionSummary() {
    const count = document.getElementById("promotion-plan-count");
    const note = document.getElementById("promotion-plan-note");
    if (count) count.textContent = `${selectedPromotions.length} of 6 tools selected`;
    if (note) note.textContent = selectedPromotions.length ? "Your selected activities are saved in this browser." : "Select the activities you would include in the campaign.";
}

function calculateMarketShare(event) {
    if (event) event.preventDefault();
    const ourSales = Number(document.getElementById("our-sales").value);
    const totalSales = Number(document.getElementById("total-sales").value);
    const message = document.getElementById("market-share-message");
    if (!Number.isFinite(ourSales) || !Number.isFinite(totalSales) || ourSales < 0 || totalSales <= 0) {
        message.textContent = "Enter valid sales figures. Total market sales must be greater than zero.";
        message.style.color = "var(--coral-dark)";
        return;
    }
    if (ourSales > totalSales) {
        message.textContent = "Fashion Fit sales cannot be greater than total market sales.";
        message.style.color = "var(--coral-dark)";
        return;
    }
    const share = (ourSales / totalSales) * 100;
    const otherShare = 100 - share;
    document.getElementById("market-share-percent").textContent = `${share.toFixed(1)}%`;
    document.getElementById("market-share-legend").textContent = `${share.toFixed(1)}%`;
    document.getElementById("other-share-legend").textContent = `${otherShare.toFixed(1)}%`;
    document.getElementById("market-donut").style.background = `conic-gradient(var(--teal) 0 ${share}%, var(--yellow) ${share}% 100%)`;
    document.getElementById("market-donut").setAttribute("aria-label", `Fashion Fit market share ${share.toFixed(1)} percent; other brands ${otherShare.toFixed(1)} percent`);
    message.textContent = "Market share calculated successfully.";
    message.style.color = "var(--teal-dark)";
}

function showPage(pageName) {
    const target = document.querySelector(`[data-page="${pageName}"]`);
    if (!target) return;
    document.querySelectorAll(".page-section").forEach(section => section.classList.toggle("active-page", section === target));
    document.querySelectorAll(".nav-link[data-page-link]").forEach(button => button.classList.toggle("active", button.dataset.pageLink === pageName));
    document.getElementById("main-nav")?.classList.remove("open");
    document.getElementById("mobile-menu-button")?.setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (pageName === "deals") renderCart();
    if (pageName === "shop") renderProducts();
}

function setupNavigation() {
    document.addEventListener("click", event => {
        const pageButton = event.target.closest("[data-page-link]");
        if (pageButton) {
            event.preventDefault();
            showPage(pageButton.dataset.pageLink);
            return;
        }
    });

    document.getElementById("mobile-menu-button").addEventListener("click", () => {
        const nav = document.getElementById("main-nav");
        nav.classList.toggle("open");
        document.getElementById("mobile-menu-button").setAttribute("aria-expanded", nav.classList.contains("open") ? "true" : "false");
    });
}

function setupSearch() {
    const strip = document.getElementById("search-strip");
    document.getElementById("search-toggle").addEventListener("click", () => { strip.hidden = !strip.hidden; if (!strip.hidden) document.getElementById("product-search").focus(); });
    document.getElementById("search-close").addEventListener("click", () => { strip.hidden = true; document.getElementById("product-search").value = ""; renderProducts(); });
    document.getElementById("search-submit").addEventListener("click", () => { showPage("shop"); renderProducts(); });
    document.getElementById("product-search").addEventListener("keydown", event => { if (event.key === "Enter") { showPage("shop"); renderProducts(); } });
}

function setupStoreEvents() {
    document.addEventListener("click", event => {
        const addButton = event.target.closest("[data-add-product]");
        if (addButton) { addToCart(addButton.dataset.addProduct); return; }
        const quantityButton = event.target.closest("[data-quantity]");
        if (quantityButton) { changeQuantity(quantityButton.dataset.quantity, Number(quantityButton.dataset.change)); return; }
        const removeButton = event.target.closest("[data-remove-product]");
        if (removeButton) { removeFromCart(removeButton.dataset.removeProduct); return; }
        const personaButton = event.target.closest("[data-persona]");
        if (personaButton) { selectPersona(personaButton.dataset.persona); return; }
        const wishlistButton = event.target.closest("[data-wishlist-product]");
        if (wishlistButton) {
            const id = wishlistButton.dataset.wishlistProduct;
            const saved = loadData("fashionFitWishlist", []);
            const next = saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id];
            saveData("fashionFitWishlist", next);
            wishlistButton.textContent = next.includes(id) ? "♥" : "♡";
            showToast(next.includes(id) ? "Saved to your wishlist." : "Removed from your wishlist.");
        }
    });

    document.getElementById("category-filter").addEventListener("change", renderProducts);
    document.getElementById("sort-products").addEventListener("change", renderProducts);
    document.getElementById("apply-coupon").addEventListener("click", applyCoupon);
    document.getElementById("coupon-input").addEventListener("keydown", event => { if (event.key === "Enter") applyCoupon(); });
    document.getElementById("demo-checkout").addEventListener("click", completeDemoOrder);
    document.getElementById("add-upsell").addEventListener("click", () => addToCart("premium"));
    document.getElementById("copy-coupon-home").addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText("FASHION10");
            showToast("Coupon code copied: FASHION10");
        } catch (error) {
            showToast("Use coupon code FASHION10 at checkout.");
        }
    });
}

function setupPromotionPlanner() {
    document.getElementById("promotion-table-body").addEventListener("change", event => {
        const checkbox = event.target.closest("[data-promotion]");
        if (!checkbox) return;
        if (checkbox.checked && !selectedPromotions.includes(checkbox.dataset.promotion)) selectedPromotions.push(checkbox.dataset.promotion);
        if (!checkbox.checked) selectedPromotions = selectedPromotions.filter(id => id !== checkbox.dataset.promotion);
        saveData(STORAGE_KEYS.promotions, selectedPromotions);
        updatePromotionSummary();
    });
}

function setupForms() {
    document.querySelectorAll("[data-newsletter-form]").forEach(form => {
        form.addEventListener("submit", event => {
            event.preventDefault();
            const input = form.querySelector("input[type='email']");
            const email = input.value.trim().toLowerCase();
            const emails = loadData(STORAGE_KEYS.emails, []);
            if (!emails.includes(email)) emails.push(email);
            saveData(STORAGE_KEYS.emails, emails);
            const message = form.querySelector(".form-message");
            message.textContent = "You're on the list! Thanks for joining Fashion Fit.";
            input.value = "";
            showToast("Thanks for signing up to the Fit Letter!");
        });
    });

    document.getElementById("contact-form").addEventListener("submit", event => {
        event.preventDefault();
        const message = {
            name: document.getElementById("contact-name").value.trim(),
            email: document.getElementById("contact-email").value.trim(),
            text: document.getElementById("contact-message").value.trim(),
            submittedAt: new Date().toISOString()
        };
        const messages = loadData(STORAGE_KEYS.messages, []);
        messages.push(message);
        saveData(STORAGE_KEYS.messages, messages);
        document.getElementById("contact-message-status").textContent = "Thank you! Your demo message has been saved in this browser.";
        event.target.reset();
        showToast("Your demo message has been saved.");
    });
}

function initialize() {
    document.getElementById("current-year").textContent = String(new Date().getFullYear());
    setupNavigation();
    setupSearch();
    setupStoreEvents();
    setupPromotionPlanner();
    setupForms();
    renderPersonaCards();
    renderProducts();
    renderCart();
    renderPromotionPlanner();
    document.getElementById("market-share-form").addEventListener("submit", calculateMarketShare);
    calculateMarketShare();
    setupCountdown();
}

document.addEventListener("DOMContentLoaded", initialize);