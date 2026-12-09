
"use strict";

/* =========================================
   ELECTRONICS STORE - MAIN JAVASCRIPT
========================================= */

// UNIQUE PRODUCT DATA
const products = [
  {
    id: 1,
    name: "iPhone 16 Pro Max",
    category: "Smartphones",
    price: 16500000,
    oldPrice: 18000000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=700&q=85",
    description: "Premium smartfon, kuchli protsessor, professional kamera va zamonaviy dizayn."
  },
  {
    id: 2,
    name: "Samsung Galaxy S25 Ultra",
    category: "Smartphones",
    price: 14500000,
    oldPrice: 15800000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=700&q=85",
    description: "Yuqori sifatli displey, kuchli kamera va ilg‘or Android imkoniyatlari."
  },
  {
    id: 3,
    name: "Google Pixel 9 Pro",
    category: "Smartphones",
    price: 11000000,
    oldPrice: 12000000,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85",
    description: "Aqlli kamera tizimi va sof Android tajribasiga ega smartfon."
  },
  {
    id: 4,
    name: "MacBook Pro M4",
    category: "Laptops",
    price: 25000000,
    oldPrice: 27000000,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=85",
    description: "Professional ish, dasturlash va kreativ loyihalar uchun noutbuk."
  },
  {
    id: 5,
    name: "ASUS ROG Zephyrus",
    category: "Laptops",
    price: 21000000,
    oldPrice: 23000000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=700&q=85",
    description: "Kuchli gaming va professional vazifalar uchun yuqori unumdor noutbuk."
  },
  {
    id: 6,
    name: "iPad Pro 13",
    category: "Tablets",
    price: 14000000,
    oldPrice: 15000000,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=700&q=85",
    description: "Katta ekran, ijodkorlik va kundalik foydalanish uchun planshet."
  },
  {
    id: 7,
    name: "Sony WH-1000XM5",
    category: "Audio",
    price: 4500000,
    oldPrice: 5200000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=700&q=85",
    description: "Shovqinni kamaytirish texnologiyasiga ega premium quloqchin."
  },
  {
    id: 8,
    name: "Apple Watch Ultra 2",
    category: "Smartwatches",
    price: 8500000,
    oldPrice: 9200000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&w=700&q=85",
    description: "Sport, sog‘lom turmush va kundalik faoliyat uchun aqlli soat."
  },
  {
    id: 9,
    name: "PlayStation 5",
    category: "Gaming",
    price: 7500000,
    oldPrice: 8200000,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=700&q=85",
    description: "Yangi avlod konsoli bilan yuqori sifatli gaming tajribasi."
  },
  {
    id: 10,
    name: "Samsung Neo QLED TV",
    category: "TV",
    price: 18000000,
    oldPrice: 19500000,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=700&q=85",
    description: "Katta ekran, yuqori aniqlik va zamonaviy televizor texnologiyasi."
  },
  {
    id: 11,
    name: "Canon EOS R6 Camera",
    category: "Cameras",
    price: 22000000,
    oldPrice: 24000000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=85",
    description: "Professional foto va video tasvirlar uchun kamera."
  },
  {
    id: 12,
    name: "DJI Mini Drone",
    category: "Gaming",
    price: 6500000,
    oldPrice: 7200000,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=700&q=85",
    description: "Havodan sifatli tasvir olish uchun ixcham uchuvchi qurilma."
  },
  {
    id: 13,
    name: "Desktop Gaming PC",
    category: "Computers",
    price: 19500000,
    oldPrice: 21500000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=700&q=85",
    description: "Kuchli gaming va grafik vazifalar uchun zamonaviy kompyuter."
  },
  {
    id: 14,
    name: "Nikon Z6 Camera",
    category: "Cameras",
    price: 17000000,
    oldPrice: 18500000,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=700&q=85",
    description: "Professional fotografiya va videografiya uchun kamera."
  },
  {
    id: 15,
    name: "Smart Home Refrigerator",
    category: "Appliances",
    price: 12500000,
    oldPrice: 14000000,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=700&q=85",
    description: "Zamonaviy oshxona uchun energiya tejamkor sovutkich."
  },
  {
    id: 16,
    name: "Xbox Wireless Controller",
    category: "Gaming",
    price: 950000,
    oldPrice: 1200000,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=700&q=85",
    description: "Qulay boshqaruv va gaming uchun simsiz kontroller."
  }
];

/* =========================================
   DOM ELEMENTS
========================================= */

const $ = (selector) => document.querySelector(selector);

const productGrid = $("#productGrid");
const cartItems = $("#cartItems");
const cartCount = $("#cartCount");
const cartTotal = $("#cartTotal");
const cartDrawer = $("#cartDrawer");
const cartOverlay = $("#cartOverlay");
const toastContainer = $("#toastContainer");

let cart = JSON.parse(localStorage.getItem("electroCart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("electroWishlist") || "[]");
let currentUser = JSON.parse(localStorage.getItem("electroUser") || "null");

let currentSlide = 0;
let carouselTimer = null;
let authMode = "login";

const money = (value) =>
  new Intl.NumberFormat("uz-UZ").format(value) + " so‘m";

function saveCart() {
  localStorage.setItem("electroCart", JSON.stringify(cart));
}

function saveWishlist() {
  localStorage.setItem("electroWishlist", JSON.stringify(wishlist));
}

function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(20px)";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/* =========================================
   IMAGE FALLBACK
========================================= */

const placeholderImage =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="500" height="400">
      <rect width="100%" height="100%" fill="#e9eaf0"/>
      <text x="50%" y="48%" font-size="25" text-anchor="middle"
        fill="#777" font-family="Arial">IMAGE UNAVAILABLE</text>
      <text x="50%" y="58%" font-size="15" text-anchor="middle"
        fill="#999" font-family="Arial">ELECTRONICS STORE</text>
    </svg>
  `);

function handleImageError(img) {
  img.onerror = null;
  img.src = placeholderImage;
}

/* =========================================
   PRODUCT RENDER
========================================= */

function renderProducts(list = products) {
  productGrid.innerHTML = "";

  $("#emptyResults").hidden = list.length !== 0;
  $("#productTotal").textContent = `${list.length} PRODUCTS`;

  list.forEach(product => {
    const discount = Math.round(
      (1 - product.price / product.oldPrice) * 100
    );

    const isLiked = wishlist.includes(product.id);

    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-image">
        <img src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          onerror="handleImageError(this)">

        <span class="product-badge">-${discount}%</span>

        <button class="wishlist-btn ${isLiked ? "active" : ""}"
          data-wishlist="${product.id}"
          aria-label="Wishlist">
          ${isLiked ? "♥" : "♡"}
        </button>
      </div>

      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>

        <div class="rating">
          ★★★★★ <span>(${product.rating})</span>
        </div>

        <div class="product-price">
          <strong>${money(product.price)}</strong>
          <del>${money(product.oldPrice)}</del>
          <span class="discount">-${discount}%</span>
        </div>

        <div class="product-actions">
          <button class="add-btn" data-add="${product.id}">
            🛒 Add to Cart
          </button>
          <button data-quick="${product.id}" title="Quick View">⌕</button>
        </div>
      </div>
    `;

    productGrid.appendChild(card);
  });
}

/* =========================================
   SEARCH AND FILTER
========================================= */

function filterProducts() {
  const search = $("#productSearch").value.toLowerCase().trim();
  const category = $("#categoryFilter").value;
  const sort = $("#sortFilter").value;

  let filtered = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search);

    const matchesCategory =
      category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (sort === "low") {
    filtered.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  if (sort === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  renderProducts(filtered);
}

$("#productSearch").addEventListener("input", filterProducts);
$("#categoryFilter").addEventListener("change", filterProducts);
$("#sortFilter").addEventListener("change", filterProducts);

$("#searchToggle").addEventListener("click", () => {
  $("#searchPanel").classList.toggle("open");

  if ($("#searchPanel").classList.contains("open")) {
    $("#searchInput").focus();
  }
});

function runMainSearch() {
  const value = $("#searchInput").value.trim();

  $("#productSearch").value = value;
  $("#categoryFilter").value = "all";

  filterProducts();
  $("#searchPanel").classList.remove("open");

  $("#products").scrollIntoView({ behavior: "smooth" });
}

$("#searchSubmit").addEventListener("click", runMainSearch);

$("#searchInput").addEventListener("keydown", event => {
  if (event.key === "Enter") runMainSearch();
});

/* CATEGORY BUTTONS */

$("#categoryGrid").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");

  if (!button) return;

  $("#categoryFilter").value = button.dataset.category;
  $("#productSearch").value = "";

  document.querySelectorAll(".category-card").forEach(card => {
    card.classList.remove("selected");
  });

  button.classList.add("selected");

  filterProducts();
  $("#products").scrollIntoView({ behavior: "smooth" });
});

/* =========================================
   SHOPPING CART
========================================= */

function addToCart(id) {
  const product = products.find(p => p.id === Number(id));

  if (!product) return;

  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      quantity: 1
    });
  }

  saveCart();
  renderCart();
  showToast(`${product.name} savatga qo‘shildi!`);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== Number(id));

  saveCart();
  renderCart();
  showToast("Mahsulot savatdan o‘chirildi.");
}

function updateQuantity(id, change) {
  const item = cart.find(item => item.id === Number(id));

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    removeFromCart(id);
    return;
  }

  saveCart();
  renderCart();
}

function getCartTotal() {
  return cart.reduce((total, item) => {
    const product = products.find(p => p.id === item.id);
    return total + (product ? product.price * item.quantity : 0);
  }, 0);
}

function renderCart() {
  // Remove products that no longer exist
  cart = cart.filter(item => products.some(p => p.id === item.id));

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  cartCount.textContent = count;
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <span>🛒</span>
        <h3>Your cart is empty</h3>
        <p>Hali hech qanday mahsulot tanlamadingiz.</p>
      </div>
    `;
  }

  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);

    if (!product) return;

    const element = document.createElement("div");
    element.className = "cart-item";

    element.innerHTML = `
      <img src="${product.image}" alt="${product.name}"
        onerror="handleImageError(this)">

      <div class="cart-item-info">
        <h4>${product.name}</h4>
        <strong>${money(product.price)}</strong>

        <div class="quantity">
          <button data-minus="${product.id}">−</button>
          <span>${item.quantity}</span>
          <button data-plus="${product.id}">+</button>
        </div>
      </div>

      <button class="remove-item"
        data-remove="${product.id}" aria-label="O‘chirish">✕</button>
    `;

    cartItems.appendChild(element);
  });

  cartTotal.textContent = money(getCartTotal());
  $("#checkoutBtn").disabled = cart.length === 0;

  saveCart();
}

/* CART EVENTS */

$("#cartBtn").addEventListener("click", openCart);

$("#closeCart").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
  document.body.style.overflow = "";
}

cartItems.addEventListener("click", event => {
  const plus = event.target.closest("[data-plus]");
  const minus = event.target.closest("[data-minus]");
  const remove = event.target.closest("[data-remove]");

  if (plus) updateQuantity(plus.dataset.plus, 1);
  if (minus) updateQuantity(minus.dataset.minus, -1);
  if (remove) removeFromCart(remove.dataset.remove);
});

/* =========================================
   CHECKOUT
========================================= */

$("#checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Savat bo‘sh!", "error");
    return;
  }

  if (!currentUser) {
    closeCart();
    openProfile();
    showToast("Buyurtma uchun avval tizimga kiring.", "error");
    return;
  }

  const total = money(getCartTotal());

  const confirmed = confirm(
    `Buyurtmani tasdiqlaysizmi?\n\n` +
    `Mahsulotlar: ${cart.reduce((s, i) => s + i.quantity, 0)} ta\n` +
    `Umumiy summa: ${total}`
  );

  if (!confirmed) return;

  const order = {
    orderId: "ES-" + Date.now(),
    customer: currentUser.name,
    email: currentUser.email,
    products: [...cart],
    total: getCartTotal(),
    date: new Date().toISOString()
  };

  const orders = JSON.parse(localStorage.getItem("electroOrders") || "[]");
  orders.push(order);

  localStorage.setItem("electroOrders", JSON.stringify(orders));

  cart = [];
  saveCart();
  renderCart();
  closeCart();

  showToast("Buyurtma muvaffaqiyatli qabul qilindi!");
});

/* =========================================
   WISHLIST
========================================= */

function toggleWishlist(id) {
  id = Number(id);

  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(item => item !== id);
    showToast("Wishlistdan o‘chirildi.");
  } else {
    wishlist.push(id);
    showToast("Wishlistga qo‘shildi! ♥");
  }

  saveWishlist();
  filterProducts();
  renderWishlist();
}

function renderWishlist() {
  const content = $("#wishlistContent");
  content.innerHTML = "";

  const saved = products.filter(p => wishlist.includes(p.id));

  if (!saved.length) {
    content.innerHTML = `
      <div class="empty-cart">
        <span>♡</span>
        <p>Wishlist hozircha bo‘sh.</p>
      </div>
    `;
    return;
  }

  saved.forEach(product => {
    const element = document.createElement("div");
    element.className = "wishlist-product";

    element.innerHTML = `
      <img src="${product.image}" alt="${product.name}"
        onerror="handleImageError(this)">
      <div>
        <h4>${product.name}</h4>
        <strong>${money(product.price)}</strong>
      </div>
      <button data-wish-remove="${product.id}">✕</button>
    `;

    content.appendChild(element);
  });
}

$("#wishlistContent").addEventListener("click", event => {
  const button = event.target.closest("[data-wish-remove]");

  if (button) toggleWishlist(button.dataset.wishRemove);
});

// Add a wishlist button to navbar.
const wishlistButton = document.createElement("button");
wishlistButton.className = "icon-btn";
wishlistButton.id = "wishlistBtn";
wishlistButton.title = "Wishlist";
wishlistButton.textContent = "♡";
$("#profileBtn").before(wishlistButton);

wishlistButton.addEventListener("click", () => {
  renderWishlist();
  openModal("wishlistModal");
});

/* =========================================
   PRODUCT QUICK VIEW
========================================= */

function openProductModal(id) {
  const product = products.find(p => p.id === Number(id));

  if (!product) return;

  $("#productModalContent").innerHTML = `
    <div class="quick-product">
      <img src="${product.image}" alt="${product.name}"
        onerror="handleImageError(this)">

      <div>
        <span class="product-category">${product.category}</span>
        <h2>${product.name}</h2>
        <div class="rating">★★★★★ (${product.rating})</div>
        <h3 style="color:var(--accent);margin:15px 0">
          ${money(product.price)}
        </h3>
        <p>${product.description}</p>
        <button class="primary-btn" id="modalAddCart">
          Add to Cart 🛒
        </button>
      </div>
    </div>
  `;

  openModal("productModal");

  $("#modalAddCart").addEventListener("click", () => {
    addToCart(product.id);
    closeModal("productModal");
  });
}

/* PRODUCT GRID EVENTS */

productGrid.addEventListener("click", event => {
  const add = event.target.closest("[data-add]");
  const quick = event.target.closest("[data-quick]");
  const wish = event.target.closest("[data-wishlist]");

  if (add) addToCart(add.dataset.add);
  if (quick) openProductModal(quick.dataset.quick);
  if (wish) toggleWishlist(wish.dataset.wishlist);
});

/* =========================================
   MODAL HELPERS
========================================= */

function openModal(id) {
  $("#" + id).classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  $("#" + id).classList.remove("open");
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => {
    closeModal(button.dataset.close);
  });
});

document.querySelectorAll(".modal-overlay").forEach(overlay => {
  overlay.addEventListener("click", event => {
    if (event.target === overlay) {
      overlay.classList.remove("open");
      document.body.style.overflow = "";
    }
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
    document.querySelectorAll(".modal-overlay.open").forEach(modal => {
      modal.classList.remove("open");
    });
    document.body.style.overflow = "";
  }
});

/* =========================================
   PROFILE AND DEMO AUTHENTICATION
========================================= */

function openProfile() {
  renderProfile();
  openModal("profileModal");
}

$("#profileBtn").addEventListener("click", openProfile);

function renderProfile() {
  const content = $("#profileContent");

  if (currentUser) {
    content.innerHTML = `
      <h2>My Profile</h2>
      <div style="text-align:center;padding:25px 0">
        <div style="font-size:55px">👤</div>
        <h3>${escapeHTML(currentUser.name)}</h3>
        <p>${escapeHTML(currentUser.email)}</p>
      </div>

      <button class="primary-btn" id="logoutBtn" style="width:100%">
        Logout
      </button>

      <p style="margin-top:15px;font-size:11px">
        Demo account. Ma'lumotlar ushbu brauzerda saqlanadi.
      </p>
    `;

    $("#logoutBtn").addEventListener("click", () => {
      currentUser = null;
      localStorage.removeItem("electroUser");
      renderProfile();
      showToast("Tizimdan chiqdingiz.");
    });

    return;
  }

  content.innerHTML = `
    <h2>${authMode === "login" ? "Welcome Back!" : "Create Account"}</h2>
    <p style="margin:10px 0 22px">
      ${authMode === "login" ? "Hisobingizga kiring." : "Yangi hisob yarating."}
    </p>

    <form id="authForm">
      ${authMode === "register" ?
        '<input id="authName" type="text" placeholder="To‘liq ismingiz" required minlength="2">' : ""}

      <input id="authEmail" type="email"
        placeholder="Email manzilingiz" required>

      <input id="authPassword" type="password"
        placeholder="Parol (kamida 6 belgi)" required minlength="6">

      <button class="primary-btn" type="submit">
        ${authMode === "login" ? "Login" : "Register"}
      </button>
    </form>

    <div class="auth-switch">
      ${authMode === "login" ? "Hisobingiz yo‘qmi?" : "Hisobingiz bormi?"}
      <button id="switchAuth">
        ${authMode === "login" ? "Register" : "Login"}
      </button>
    </div>

    <p style="font-size:10px;margin-top:15px">
      Bu faqat demo autentifikatsiya tizimi.
    </p>
  `;

  $("#switchAuth").addEventListener("click", () => {
    authMode = authMode === "login" ? "register" : "login";
    renderProfile();
  });

  $("#authForm").addEventListener("submit", handleAuth);
}

function handleAuth(event) {
  event.preventDefault();

  const email = $("#authEmail").value.trim();
  const password = $("#authPassword").value;

  if (password.length < 6) {
    showToast("Parol kamida 6 ta belgidan iborat bo‘lsin.", "error");
    return;
  }

  const users = JSON.parse(localStorage.getItem("electroUsers") || "[]");

  if (authMode === "register") {
    const name = $("#authName").value.trim();

    if (name.length < 2) {
      showToast("Ismingizni to‘liq kiriting.", "error");
      return;
    }

    if (users.some(user => user.email.toLowerCase() === email.toLowerCase())) {
      showToast("Bu email allaqachon ro‘yxatdan o‘tgan.", "error");
      return;
    }

    users.push({ name, email, password });
    localStorage.setItem("electroUsers", JSON.stringify(users));

    currentUser = { name, email };
  } else {
    const user = users.find(u =>
      u.email.toLowerCase() === email.toLowerCase() &&
      u.password === password
    );

    if (!user) {
      showToast("Email yoki parol noto‘g‘ri.", "error");
      return;
    }

    currentUser = {
      name: user.name,
      email: user.email
    };
  }

  localStorage.setItem("electroUser", JSON.stringify(currentUser));

  renderProfile();
  showToast(`Xush kelibsiz, ${currentUser.name}!`);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

/* =========================================
   DARK / LIGHT MODE
========================================= */

const themeToggle = $("#themeToggle");

function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  themeToggle.textContent = theme === "dark" ? "☀" : "☾";
  localStorage.setItem("electroTheme", theme);
}

const savedTheme = localStorage.getItem("electroTheme") || "light";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark")
    ? "light"
    : "dark";

  applyTheme(nextTheme);
  showToast(nextTheme === "dark" ? "Dark Mode yoqildi." : "Light Mode yoqildi.");
});

/* =========================================
   CAROUSEL
========================================= */

const track = $("#showcaseTrack");
const slides = [...document.querySelectorAll(".showcase-slide")];
const dotsContainer = $("#sliderDots");

slides.forEach((_, index) => {
  const dot = document.createElement("button");
  dot.setAttribute("aria-label", `Slide ${index + 1}`);

  dot.addEventListener("click", () => {
    goToSlide(index);
    restartCarousel();
  });

  dotsContainer.appendChild(dot);
});

const dots = [...dotsContainer.children];

function goToSlide(index) {
  currentSlide = (index + slides.length) % slides.length;

  track.style.transform = `translateX(-${currentSlide * 100}%)`;

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentSlide);
  });
}

$("#prevSlide").addEventListener("click", () => {
  goToSlide(currentSlide - 1);
  restartCarousel();
});

$("#nextSlide").addEventListener("click", () => {
  goToSlide(currentSlide + 1);
  restartCarousel();
});

function startCarousel() {
  clearInterval(carouselTimer);

  carouselTimer = setInterval(() => {
    goToSlide(currentSlide + 1);
  }, 4500);
}

function restartCarousel() {
  startCarousel();
}

const showcase = $(".showcase-window");

showcase.addEventListener("mouseenter", () => {
  clearInterval(carouselTimer);
});

showcase.addEventListener("mouseleave", startCarousel);

// Mobile swipe
let touchStartX = 0;

showcase.addEventListener("touchstart", event => {
  touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

showcase.addEventListener("touchend", event => {
  const distance = event.changedTouches[0].screenX - touchStartX;

  if (Math.abs(distance) > 45) {
    goToSlide(currentSlide + (distance < 0 ? 1 : -1));
    restartCarousel();
  }
}, { passive: true });

// Carousel product buttons
document.querySelectorAll(".slide-shop").forEach(button => {
  button.addEventListener("click", () => {
    openProductModal(button.dataset.product);
  });
});

/* =========================================
   MOBILE NAVBAR
========================================= */

const hamburger = $("#hamburger");
const navLinks = $("#navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  hamburger.classList.toggle("active");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    hamburger.classList.remove("active");
  });
});

/* =========================================
   CONTACT FORM
========================================= */

$("#contactForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = $("#contactName").value.trim();
  const email = $("#contactEmail").value.trim();
  const message = $("#contactMessage").value.trim();

  if (!name || !email || !message) {
    showToast("Barcha maydonlarni to‘ldiring.", "error");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast("Email manzili noto‘g‘ri.", "error");
    return;
  }

  const messages = JSON.parse(
    localStorage.getItem("electroMessages") || "[]"
  );

  messages.push({
    name,
    email,
    message,
    date: new Date().toISOString()
  });

  localStorage.setItem("electroMessages", JSON.stringify(messages));

  event.target.reset();
  showToast("Xabaringiz saqlandi. Rahmat!");
});

/* =========================================
   SCROLL TO TOP
========================================= */

const scrollTop = $("#scrollTop");

window.addEventListener("scroll", () => {
  scrollTop.classList.toggle("show", window.scrollY > 400);
}, { passive: true });

scrollTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

/* =========================================
   NAVBAR ACTIVE LINKS
========================================= */

const sections = document.querySelectorAll("main section[id]");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 180) {
      current = section.id;
    }
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${current}`
    );
  });
}, { passive: true });

/* =========================================
   INITIALIZATION
========================================= */

function initializeStore() {
  renderProducts();
  renderCart();
  renderWishlist();
  goToSlide(0);
  startCarousel();

  // Remove the loading screen
  setTimeout(() => {
    $("#loader").classList.add("hidden");
  }, 500);

  console.log("ELECTRONICS STORE successfully initialized!");
}

document.addEventListener("DOMContentLoaded", initializeStore);
