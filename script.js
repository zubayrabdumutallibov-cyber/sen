/* =========================================================
   ShifoPlus Online Dorixona - Vanilla JS Funksional Mantiq
   ========================================================= */

"use strict";

// Internet uzilganda yoki rasm yuklanmay qolganda ishlaydigan zaxira SVG rasm
function createFallbackArt(accentColor = "#10b981") {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 180">
      <rect width="240" height="180" fill="#f1f5f9"/>
      <rect x="85" y="45" width="70" height="90" rx="14" fill="${accentColor}" opacity="0.2"/>
      <rect x="112" y="65" width="16" height="50" rx="4" fill="${accentColor}"/>
      <rect x="95" y="82" width="50" height="16" rx="4" fill="${accentColor}"/>
    </svg>
  `;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const FALLBACK_IMAGE = createFallbackArt("#10b981");

// Kategoriyalar ro'yxati
const CATEGORIES = [
  { id: "Dori vositalari", name: "Dori vositalari", icon: "💊" },
  { id: "Vitaminlar", name: "Vitaminlar", icon: "🍊" },
  { id: "Antibiotiklar", name: "Antibiotiklar", icon: "🛡️" },
  { id: "Og‘riq qoldiruvchi vositalar", name: "Og‘riq qoldiruvchi vositalar", icon: "🩹" },
  { id: "Bolalar uchun mahsulotlar", name: "Bolalar uchun mahsulotlar", icon: "🧸" },
  { id: "Kosmetika", name: "Kosmetika", icon: "✨" },
  { id: "Gigiyena vositalari", name: "Gigiyena vositalari", icon: "🧼" },
  { id: "Tibbiy jihozlar", name: "Tibbiy jihozlar", icon: "🩺" }
];

// Dorixona mahsulotlari ma'lumotlar bazasi (haqiqiy fotosuratlar bilan)
const PRODUCTS = [
  {
    id: 1,
    name: "Paratsetamol 500 mg №20",
    category: "Og‘riq qoldiruvchi vositalar",
    price: 12000,
    oldPrice: 15000,
    discount: 20,
    prescriptionRequired: false,
    popular: true,
    isNew: false,
    manufacturer: "O‘zfarm Sanoat",
    form: "Tabletkalar, 20 dona",
    description: "Harorat ko‘tarilishi va yengil-o‘rtacha og‘riqlarda qo‘llaniladigan isitma tushiruvchi vosita.",
    usage: "Kattalar uchun shifokor yoki yo‘riqnomada ko‘rsatilgan dozada suv bilan ichiladi.",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Vitamin D3 2000 XB kapsulalar",
    category: "Vitaminlar",
    price: 68000,
    oldPrice: 85000,
    discount: 20,
    prescriptionRequired: false,
    popular: true,
    isNew: false,
    manufacturer: "Nordic Health",
    form: "Yumshoq kapsulalar, 60 dona",
    description: "Suyak tizimi va immun tizimining normal faoliyatini qo‘llab-quvvatlovchi xolekalsiferol.",
    usage: "Ovqatlanish vaqtida kuniga 1 kapsuladan qabul qilish tavsiya etiladi.",
    image: "https://images.unsplash.com/photo-1550572017-edd951aa8f72?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Amoksitsillin 500 mg (Retseptli)",
    category: "Antibiotiklar",
    price: 34000,
    oldPrice: null,
    discount: 0,
    prescriptionRequired: true,
    popular: false,
    isNew: false,
    manufacturer: "EuroPharma",
    form: "Kapsulalar, 16 dona",
    description: "Penitsillinlar guruhiga mansub antibakterial preparat. Faqat shifokor retsepti bilan beriladi.",
    usage: "Dozalash va davolash davomiyligi faqat davolovchi shifokor tomonidan belgilanadi.",
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "Avtomatik elektron tonometr M3",
    category: "Tibbiy jihozlar",
    price: 420000,
    oldPrice: 495000,
    discount: 15,
    prescriptionRequired: false,
    popular: true,
    isNew: true,
    manufacturer: "MedTech Diagnostics",
    form: "Yelkaga taqiladigan to‘plam",
    description: "Arterial qon bosimi va pulsni uyda aniq o‘lchash uchun xotira funksiyali qurilma.",
    usage: "Tinch holatda o‘tirib, manjetni chap qo‘l yuqori qismiga taqing va Start tugmasini bosing.",
    image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    name: "Bolalar uchun Vitamin C siropi",
    category: "Bolalar uchun mahsulotlar",
    price: 45000,
    oldPrice: 54000,
    discount: 17,
    prescriptionRequired: false,
    popular: true,
    isNew: true,
    manufacturer: "BabyCare Lab",
    form: "Sirop, 150 ml",
    description: "3 yoshdan oshgan bolalar uchun tabiiy na'matak ekstrakti bilan boyitilgan vitaminli sirop.",
    usage: "O‘lchov qoshig‘i yordamida ovqatdan keyin yoshga mos miqdorda beriladi.",
    image: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "Ibuprofen 400 mg №20",
    category: "Og‘riq qoldiruvchi vositalar",
    price: 22000,
    oldPrice: null,
    discount: 0,
    prescriptionRequired: false,
    popular: true,
    isNew: false,
    manufacturer: "FarmStandart",
    form: "Qobiq bilan qoplangan tabletkalar",
    description: "Bosh, tish, mushak og‘riqlari hamda shamollashdagi isitmani kamaytirishga yordam beradi.",
    usage: "Ovqatdan so‘ng yetarli miqdorda suv bilan ichiladi.",
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 7,
    name: "Namlovchi gialuron yuz kremi SPF 30",
    category: "Kosmetika",
    price: 115000,
    oldPrice: 145000,
    discount: 21,
    prescriptionRequired: false,
    popular: false,
    isNew: true,
    manufacturer: "DermaPure",
    form: "Tuba, 50 ml",
    description: "Sezuvchan terini chuqur namlovchi va ultrabinafsha nurlardan himoyalovchi dermatokosmetika.",
    usage: "Ertalab tozalangan yuz va bo‘yin terisiga yupqa qatlamda surtiladi.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 8,
    name: "Antiseptik qo‘l geli 250 ml",
    category: "Gigiyena vositalari",
    price: 19000,
    oldPrice: 24000,
    discount: 21,
    prescriptionRequired: false,
    popular: false,
    isNew: false,
    manufacturer: "CleanMed",
    form: "Dozatorli flakon, 250 ml",
    description: "Aloe vera ekstrakti bilan qo‘l terisini quritmasdan tozalovchi gigiyenik gel.",
    usage: "Oz miqdorda qo‘l kaftiga surtib, to‘liq quriguncha ishqalang.",
    image: "https://images.unsplash.com/photo-1584483766114-2cea6facdf57?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 9,
    name: "Mezim Forte ferment preparati",
    category: "Dori vositalari",
    price: 38000,
    oldPrice: null,
    discount: 0,
    prescriptionRequired: false,
    popular: true,
    isNew: false,
    manufacturer: "Berlin-Chemie",
    form: "Tabletkalar, 20 dona",
    description: "Ovqat hazm qilish jarayonini yengillashtiruvchi pankreatin fermentlari majmuasi.",
    usage: "Ovqatlanish vaqtida chaynamasdan suv bilan ichiladi.",
    image: "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 10,
    name: "Azitromitsin 500 mg (Retseptli)",
    category: "Antibiotiklar",
    price: 49000,
    oldPrice: null,
    discount: 0,
    prescriptionRequired: true,
    popular: false,
    isNew: false,
    manufacturer: "Sandoz",
    form: "Tabletkalar, 3 dona",
    description: "Makrolidlar sinfiga kiruvchi antibakterial vosita. Retseptsiz sotilmaydi.",
    usage: "Faqat shifokor tayinlovi va retsepti asosida qo‘llaniladi.",
    image: "https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 11,
    name: "Kontaktsiz infraqizil termometr",
    category: "Tibbiy jihozlar",
    price: 265000,
    oldPrice: 310000,
    discount: 15,
    prescriptionRequired: false,
    popular: false,
    isNew: true,
    manufacturer: "MedTech Diagnostics",
    form: "Raqamli termometr",
    description: "Tana haroratini 1 soniya ichida tegmasdan o‘lchaydigan qulay tibbiy asbob.",
    usage: "Peshonadan 2-3 sm masofada ushlab o‘lchash tugmasini bosing.",
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 12,
    name: "Bolalar pantenol himoya kremi",
    category: "Bolalar uchun mahsulotlar",
    price: 36000,
    oldPrice: 42000,
    discount: 14,
    prescriptionRequired: false,
    popular: false,
    isNew: true,
    manufacturer: "BabyCare Lab",
    form: "Krem, 75 ml",
    description: "Chaqaloqlar va bolalarning nozik terisini parvarish qilish hamda yumshatish uchun krem.",
    usage: "Toza va quruq teriga kuniga 1-2 marta yumshoq harakatlar bilan surtiladi.",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 13,
    name: "Omega-3 1000 mg + Vitamin E",
    category: "Vitaminlar",
    price: 94000,
    oldPrice: 120000,
    discount: 22,
    prescriptionRequired: false,
    popular: true,
    isNew: false,
    manufacturer: "Nordic Health",
    form: "Kapsulalar, 60 dona",
    description: "Yurak-qon tomir tizimi va umumiy quvvatni qo‘llab-quvvatlash uchun tozalangan baliq yog‘i.",
    usage: "Kattalar uchun kuniga 1-2 kapsuladan ovqat bilan birga.",
    image: "https://images.unsplash.com/photo-1577401239170-897942555fb3?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 14,
    name: "Loratadin 10 mg allergiyaga qarshi",
    category: "Dori vositalari",
    price: 16000,
    oldPrice: null,
    discount: 0,
    prescriptionRequired: false,
    popular: false,
    isNew: false,
    manufacturer: "FarmStandart",
    form: "Tabletkalar, 10 dona",
    description: "Mavsumiy allergik tumov va teri qichishishi alomatlarini yengillashtiruvchi vosita.",
    usage: "Kuniga 1 tabletkadan suv bilan ichiladi.",
    image: "https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 15,
    name: "Sezuvchan tishlar uchun ftorli pasta",
    category: "Gigiyena vositalari",
    price: 29000,
    oldPrice: 35000,
    discount: 17,
    prescriptionRequired: false,
    popular: false,
    isNew: true,
    manufacturer: "DentaCare",
    form: "Tuba, 100 g",
    description: "Tish emalini mustahkamlovchi va milklar sezuvchanligini kamaytiruvchi tish pastasi.",
    usage: "Kuniga 2 marta 2 daqiqa davomida tishlarni tozalash uchun foydalaning.",
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 16,
    name: "Ingalyator-nebulayzer kompressorli",
    category: "Tibbiy jihozlar",
    price: 390000,
    oldPrice: 460000,
    discount: 15,
    prescriptionRequired: false,
    popular: true,
    isNew: false,
    manufacturer: "RespiraMed",
    form: "Kattalar va bolalar niqobi bilan",
    description: "Nafas yo‘llari ingalyatsiyasi uchun mo‘ljallangan sokin ishlovchi uy nebulayzeri.",
    usage: "Shifokor tavsiya etgan eritmani rezervuarga quyib, yo‘riqnoma asosida foydalaning.",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80"
  }
];

// Ilova holati (State)
const state = {
  cart: JSON.parse(localStorage.getItem("shifoplus_cart")) || [],
  wishlist: JSON.parse(localStorage.getItem("shifoplus_wishlist")) || [],
  orders: JSON.parse(localStorage.getItem("shifoplus_orders")) || [],
  theme: localStorage.getItem("shifoplus_theme") || "light",
  searchQuery: "",
  selectedCategory: "all",
  sortBy: "default",
  discountOnly: false,
  visibleCount: 8
};

// Narxni chiroyli formatlash
function formatPrice(amount) {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
}

// LocalStorage ga saqlash
function saveState() {
  localStorage.setItem("shifoplus_cart", JSON.stringify(state.cart));
  localStorage.setItem("shifoplus_wishlist", JSON.stringify(state.wishlist));
  localStorage.setItem("shifoplus_orders", JSON.stringify(state.orders));
}

// Toast bildirishnoma ko'rsatish
function showToast(message) {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(-15px)";
    toast.style.transition = "all 0.25s ease";
    setTimeout(() => toast.remove(), 260);
  }, 2800);
}

// Mahsulot kartochkasi HTML shabloni
function createProductCardHTML(product) {
  const isWished = state.wishlist.includes(product.id);

  return `
    <article class="product-card" data-id="${product.id}">
      <div class="product-image-wrap">
        <div class="product-badges">
          ${product.discount > 0 ? `<span class="p-badge p-badge-discount">-${product.discount}%</span>` : ""}
          ${product.isNew ? `<span class="p-badge p-badge-new">Yangi</span>` : ""}
          ${product.prescriptionRequired ? `<span class="p-badge p-badge-rx">Retsept bilan</span>` : ""}
        </div>

        <button
          type="button"
          class="wish-card-btn ${isWished ? "active" : ""}"
          data-action="toggle-wish"
          data-id="${product.id}"
          title="Sevimlilarga qo‘shish"
          aria-label="Sevimlilarga qo‘shish"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>

        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
        />
      </div>

      <div class="product-body">
        <span class="product-category">${product.category}</span>
        <h3 class="product-title">${product.name}</h3>
        <p class="product-desc">${product.description}</p>

        <div class="product-price-box">
          ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ""}
          <span class="current-price">${formatPrice(product.price)}</span>
        </div>

        <div class="product-actions">
          <button type="button" class="btn btn-primary btn-sm" data-action="add-cart" data-id="${product.id}">
            Savatchaga qo‘shish
          </button>
          <button type="button" class="btn btn-ghost btn-sm" data-action="view-detail" data-id="${product.id}">
            Batafsil
          </button>
        </div>
      </div>
    </article>
  `;
}

// Kategoriyalarni chizish
function renderCategories() {
  const grid = document.getElementById("categoriesGrid");
  const select = document.getElementById("categoryFilterSelect");

  grid.innerHTML = CATEGORIES.map((cat) => {
    const count = PRODUCTS.filter((p) => p.category === cat.id).length;
    const isActive = state.selectedCategory === cat.id;

    return `
      <button type="button" class="category-card ${isActive ? "active" : ""}" data-category="${cat.id}">
        <div class="cat-icon" style="font-size: 1.45rem;">${cat.icon}</div>
        <div class="cat-info">
          <h3>${cat.name}</h3>
          <span>${count} ta mahsulot</span>
        </div>
      </button>
    `;
  }).join("");

  if (select.options.length === 1) {
    CATEGORIES.forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = cat.id;
      opt.textContent = cat.name;
      select.appendChild(opt);
    });
  }
}

// Bosh sahifadagi maxsus bo'limlar (Mashhur, Chegirma, Yangi)
function renderFeaturedSections() {
  const popularGrid = document.getElementById("popularProductsGrid");
  const discountGrid = document.getElementById("discountProductsGrid");
  const newGrid = document.getElementById("newProductsGrid");

  popularGrid.innerHTML = PRODUCTS.filter((p) => p.popular)
    .slice(0, 4)
    .map(createProductCardHTML)
    .join("");

  discountGrid.innerHTML = PRODUCTS.filter((p) => p.discount > 0)
    .slice(0, 4)
    .map(createProductCardHTML)
    .join("");

  newGrid.innerHTML = PRODUCTS.filter((p) => p.isNew)
    .slice(0, 4)
    .map(createProductCardHTML)
    .join("");
}

// Katalog filtrlash va saralash
function getFilteredProducts() {
  let list = [...PRODUCTS];

  if (state.searchQuery.trim() !== "") {
    const q = state.searchQuery.toLowerCase().trim();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }

  if (state.selectedCategory !== "all") {
    list = list.filter((p) => p.category === state.selectedCategory);
  }

  if (state.discountOnly) {
    list = list.filter((p) => p.discount > 0);
  }

  switch (state.sortBy) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "discount":
      list.sort((a, b) => b.discount - a.discount);
      break;
    case "name-asc":
      list.sort((a, b) => a.name.localeCompare(b.name, "uz"));
      break;
    default:
      break;
  }

  return list;
}

// Katalog mahsulotlarini chizish
function renderCatalog() {
  const catalogGrid = document.getElementById("catalogGrid");
  const emptyState = document.getElementById("emptyState");
  const loadMoreWrap = document.getElementById("loadMoreWrap");
  const counter = document.getElementById("resultsCounter");

  const filtered = getFilteredProducts();
  counter.textContent = `Topildi: ${filtered.length} ta mahsulot`;

  if (filtered.length === 0) {
    catalogGrid.innerHTML = "";
    emptyState.classList.remove("hidden");
    loadMoreWrap.classList.add("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  const visibleItems = filtered.slice(0, state.visibleCount);
  catalogGrid.innerHTML = visibleItems.map(createProductCardHTML).join("");

  if (filtered.length > state.visibleCount) {
    loadMoreWrap.classList.remove("hidden");
  } else {
    loadMoreWrap.classList.add("hidden");
  }
}

// Savatcha UI yangilash
function updateCartUI() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = state.cart.reduce((sum, item) => {
    const prod = PRODUCTS.find((p) => p.id === item.id);
    return prod ? sum + prod.price * item.qty : sum;
  }, 0);

  document.getElementById("cartCount").textContent = totalQty;
  document.getElementById("drawerCartCount").textContent = `(${totalQty})`;
  document.getElementById("cartTotalItems").textContent = `${totalQty} dona`;
  document.getElementById("cartTotalPrice").textContent = formatPrice(totalPrice);

  const container = document.getElementById("cartItemsContainer");
  const footer = document.getElementById("cartFooter");

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h4>Savatchangiz bo‘sh</h4>
        <p>Kerakli dori vositalari yoki vitaminlarni katalogdan tanlang.</p>
      </div>
    `;
    footer.classList.add("hidden");
    return;
  }

  footer.classList.remove("hidden");
  container.innerHTML = state.cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.id);
      if (!product) return "";

      return `
        <div class="cart-item">
          <img
            src="${product.image}"
            alt="${product.name}"
            onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
          />
          <div class="cart-item-info">
            <div class="cart-item-title">${product.name}</div>
            <div class="cart-item-price">${formatPrice(product.price * item.qty)}</div>
            <div class="cart-item-controls">
              <div class="qty-box">
                <button type="button" class="qty-btn" data-cart-action="dec" data-id="${product.id}">−</button>
                <span class="qty-val">${item.qty}</span>
                <button type="button" class="qty-btn" data-cart-action="inc" data-id="${product.id}">+</button>
              </div>
              <button type="button" class="remove-item-btn" data-cart-action="remove" data-id="${product.id}">O‘chirish</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

// Sevimlilar UI yangilash
function updateWishlistUI() {
  document.getElementById("wishlistCount").textContent = state.wishlist.length;
  const container = document.getElementById("wishlistItemsContainer");

  if (state.wishlist.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h4>Sevimlilar ro‘yxati bo‘sh</h4>
        <p>Mahsulot kartochkasidagi yurakcha belgisini bosib saqlab qo‘ying.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = state.wishlist
    .map((id) => {
      const product = PRODUCTS.find((p) => p.id === id);
      if (!product) return "";

      return `
        <div class="cart-item">
          <img
            src="${product.image}"
            alt="${product.name}"
            onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
          />
          <div class="cart-item-info">
            <div class="cart-item-title">${product.name}</div>
            <div class="cart-item-price">${formatPrice(product.price)}</div>
            <div class="cart-item-controls">
              <button type="button" class="btn btn-primary btn-sm" data-action="add-cart" data-id="${product.id}">Savatchaga</button>
              <button type="button" class="remove-item-btn" data-action="toggle-wish" data-id="${product.id}">O‘chirish</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

// Savatchaga qo'shish
function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: productId, qty: 1 });
  }

  saveState();
  updateCartUI();
  showToast(`"${product.name}" savatchaga qo‘shildi`);
}

// Sevimlilarni o'zgartirish
function toggleWishlist(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const index = state.wishlist.indexOf(productId);
  if (index > -1) {
    state.wishlist.splice(index, 1);
    showToast(`"${product.name}" sevimlilardan olib tashlandi`);
  } else {
    state.wishlist.push(productId);
    showToast(`"${product.name}" sevimlilarga qo‘shildi`);
  }

  saveState();
  updateWishlistUI();
  renderFeaturedSections();
  renderCatalog();
}

// Batafsil ko'rish modalini ochish
function openProductDetailModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const content = document.getElementById("productModalContent");
  content.innerHTML = `
    <div class="detail-grid">
      <div class="detail-img-box">
        <img
          src="${product.image}"
          alt="${product.name}"
          onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
        />
      </div>
      <div>
        <div class="detail-meta">
          <span class="section-tag">${product.category}</span>
          ${product.discount > 0 ? `<span class="p-badge p-badge-discount">-${product.discount}% chegirma</span>` : ""}
          ${product.prescriptionRequired ? `<span class="p-badge p-badge-rx">Faqat shifokor retsepti bilan</span>` : `<span class="p-badge p-badge-new">Retseptsiz beriladi</span>`}
        </div>

        <h2 style="margin-bottom: 10px;">${product.name}</h2>
        <p style="color: var(--text-secondary); margin-bottom: 12px;">${product.description}</p>

        <div class="detail-specs">
          <p><strong>Ishlab chiqaruvchi:</strong> ${product.manufacturer}</p>
          <p><strong>Chiqarilish shakli:</strong> ${product.form}</p>
          <p><strong>Qo‘llash bo‘yicha umumiy ma'lumot:</strong> ${product.usage}</p>
        </div>

        <div class="detail-warning">
          <strong>Tibbiy ogohlantirish:</strong> Ushbu ma'lumot shifokor maslahati o‘rnini bosmaydi. Ishlatishdan oldin rasmiy yo‘riqnoma bilan tanishing.
        </div>

        <div class="product-price-box">
          ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ""}
          <span class="current-price" style="font-size: 1.45rem;">${formatPrice(product.price)}</span>
        </div>

        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
          <button type="button" class="btn btn-primary" data-action="add-cart" data-id="${product.id}">
            Savatchaga qo‘shish
          </button>
          <button type="button" class="btn btn-ghost" data-action="toggle-wish" data-id="${product.id}">
            ${state.wishlist.includes(product.id) ? "Sevimlilardan olish" : "Sevimlilarga saqlash"}
          </button>
        </div>
      </div>
    </div>
  `;

  openModal("productModal");
}

// Drawer va Modal boshqaruvi
function openDrawer(id) {
  document.getElementById(id).classList.add("open");
  document.getElementById(id).setAttribute("aria-hidden", "false");
}

function closeDrawer(id) {
  document.getElementById(id).classList.remove("open");
  document.getElementById(id).setAttribute("aria-hidden", "true");
}

function openModal(id) {
  document.getElementById(id).classList.add("open");
  document.getElementById(id).setAttribute("aria-hidden", "false");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("open");
  document.getElementById(id).setAttribute("aria-hidden", "true");
}

// Checkout oynasini tayyorlash
function openCheckoutModal() {
  if (state.cart.length === 0) {
    showToast("Buyurtma berish uchun avval savatchaga mahsulot qo‘shing");
    return;
  }

  closeDrawer("cartDrawer");

  const listEl = document.getElementById("checkoutItemsList");
  const totalEl = document.getElementById("checkoutTotalAmount");
  const rxWarning = document.getElementById("prescriptionWarningBox");

  let total = 0;
  let hasRx = false;

  listEl.innerHTML = state.cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.id);
      if (!product) return "";
      if (product.prescriptionRequired) hasRx = true;

      const sub = product.price * item.qty;
      total += sub;

      return `
        <div class="checkout-item-row">
          <span>${product.name} × ${item.qty}</span>
          <strong>${formatPrice(sub)}</strong>
        </div>
      `;
    })
    .join("");

  totalEl.textContent = formatPrice(total);

  if (hasRx) {
    rxWarning.classList.remove("hidden");
  } else {
    rxWarning.classList.add("hidden");
  }

  openModal("checkoutModal");
}

// Tema (Dark / Light mode)
function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-mode", isDark);
  document.getElementById("moonIcon").classList.toggle("hidden", isDark);
  document.getElementById("sunIcon").classList.toggle("hidden", !isDark);
  localStorage.setItem("shifoplus_theme", theme);
}

// Filtrlarni sinxronlashtirish
function syncFilterInputs() {
  document.getElementById("globalSearchInput").value = state.searchQuery;
  document.getElementById("catalogSearchInput").value = state.searchQuery;
  document.getElementById("categoryFilterSelect").value = state.selectedCategory;
  document.getElementById("sortSelect").value = state.sortBy;
  document.getElementById("discountOnlyCheckbox").checked = state.discountOnly;

  const clearBtn = document.getElementById("clearSearchBtn");
  clearBtn.classList.toggle("hidden", state.searchQuery.trim() === "");

  renderCategories();
  renderCatalog();
}

// Barcha hodisalarni ulash
function initEvents() {
  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    applyTheme(state.theme);
  });

  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mainNav = document.getElementById("mainNav");
  mobileMenuBtn.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => mainNav.classList.remove("open"));
  });

  document.getElementById("openCartBtn").addEventListener("click", () => openDrawer("cartDrawer"));
  document.getElementById("openWishlistBtn").addEventListener("click", () => openDrawer("wishlistDrawer"));

  document.querySelectorAll("[data-close-drawer]").forEach((el) => {
    el.addEventListener("click", () => closeDrawer(el.getAttribute("data-close-drawer")));
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => closeModal(el.getAttribute("data-close-modal")));
  });

  const handleSearch = (val) => {
    state.searchQuery = val;
    state.visibleCount = 8;
    syncFilterInputs();
  };

  document.getElementById("globalSearchInput").addEventListener("input", (e) => {
    handleSearch(e.target.value);
  });

  document.getElementById("catalogSearchInput").addEventListener("input", (e) => {
    handleSearch(e.target.value);
  });

  document.getElementById("clearSearchBtn").addEventListener("click", () => {
    handleSearch("");
  });

  document.getElementById("categoriesGrid").addEventListener("click", (e) => {
    const card = e.target.closest(".category-card");
    if (!card) return;

    const cat = card.getAttribute("data-category");
    state.selectedCategory = state.selectedCategory === cat ? "all" : cat;
    state.visibleCount = 8;
    syncFilterInputs();
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  });

  document.querySelectorAll("[data-footer-cat]").forEach((link) => {
    link.addEventListener("click", () => {
      state.selectedCategory = link.getAttribute("data-footer-cat");
      state.visibleCount = 8;
      syncFilterInputs();
    });
  });

  document.getElementById("categoryFilterSelect").addEventListener("change", (e) => {
    state.selectedCategory = e.target.value;
    state.visibleCount = 8;
    syncFilterInputs();
  });

  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderCatalog();
  });

  document.getElementById("discountOnlyCheckbox").addEventListener("change", (e) => {
    state.discountOnly = e.target.checked;
    state.visibleCount = 8;
    renderCatalog();
  });

  const activateDiscountFilter = () => {
    state.discountOnly = true;
    state.selectedCategory = "all";
    state.visibleCount = 8;
    syncFilterInputs();
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  };

  document.getElementById("heroDiscountBtn").addEventListener("click", activateDiscountFilter);
  document.getElementById("filterSaleOnlyBtn").addEventListener("click", activateDiscountFilter);

  const resetAllFilters = () => {
    state.searchQuery = "";
    state.selectedCategory = "all";
    state.sortBy = "default";
    state.discountOnly = false;
    state.visibleCount = 8;
    syncFilterInputs();
  };

  document.getElementById("resetCategoryBtn").addEventListener("click", resetAllFilters);
  document.getElementById("resetFiltersBtn").addEventListener("click", resetAllFilters);
  document.getElementById("emptyResetBtn").addEventListener("click", resetAllFilters);

  document.getElementById("loadMoreBtn").addEventListener("click", () => {
    state.visibleCount += 4;
    renderCatalog();
  });

  document.body.addEventListener("click", (e) => {
    const actionBtn = e.target.closest("[data-action]");
    if (actionBtn) {
      const action = actionBtn.getAttribute("data-action");
      const id = Number(actionBtn.getAttribute("data-id"));

      if (action === "add-cart") addToCart(id);
      if (action === "toggle-wish") toggleWishlist(id);
      if (action === "view-detail") openProductDetailModal(id);
      return;
    }

    const cartBtn = e.target.closest("[data-cart-action]");
    if (cartBtn) {
      const action = cartBtn.getAttribute("data-cart-action");
      const id = Number(cartBtn.getAttribute("data-id"));
      const itemIndex = state.cart.findIndex((i) => i.id === id);

      if (itemIndex > -1) {
        if (action === "inc") {
          state.cart[itemIndex].qty += 1;
        } else if (action === "dec") {
          if (state.cart[itemIndex].qty > 1) {
            state.cart[itemIndex].qty -= 1;
          } else {
            state.cart.splice(itemIndex, 1);
          }
        } else if (action === "remove") {
          state.cart.splice(itemIndex, 1);
        }
        saveState();
        updateCartUI();
      }
    }
  });

  document.getElementById("proceedCheckoutBtn").addEventListener("click", openCheckoutModal);

  document.getElementById("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const address = document.getElementById("customerAddress").value.trim();
    const note = document.getElementById("orderNote").value.trim();

    if (!name || !phone || !address) {
      showToast("Iltimos, barcha majburiy maydonlarni to‘ldiring");
      return;
    }

    const totalAmount = state.cart.reduce((sum, item) => {
      const prod = PRODUCTS.find((p) => p.id === item.id);
      return prod ? sum + prod.price * item.qty : sum;
    }, 0);

    const newOrder = {
      orderId: "DEMO-" + Math.floor(100000 + Math.random() * 900000),
      customer: { name, phone, address, note },
      items: [...state.cart],
      totalAmount,
      createdAt: new Date().toLocaleString("uz-UZ"),
      mode: "demo"
    };

    state.orders.unshift(newOrder);
    state.cart = [];
    saveState();
    updateCartUI();

    e.target.reset();
    closeModal("checkoutModal");

    document.getElementById("successOrderDetails").innerHTML = `
      Hurmatli <strong>${name}</strong>, sizning <strong>#${newOrder.orderId}</strong> raqamli demo buyurtmangiz qabul qilindi.<br>
      Umumiy summa: <strong>${formatPrice(totalAmount)}</strong>.<br>
      Manzil: ${address}
    `;

    openModal("successModal");
  });

  const scrollTopBtn = document.getElementById("scrollTopBtn");
  window.addEventListener("scroll", () => {
    scrollTopBtn.classList.toggle("visible", window.scrollY > 380);
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Sahifa ishga tushishi
document.addEventListener("DOMContentLoaded", () => {
  applyTheme(state.theme);
  renderCategories();
  renderFeaturedSections();
  renderCatalog();
  updateCartUI();
  updateWishlistUI();
  initEvents();

  setTimeout(() => {
    const loader = document.getElementById("loader");
    loader.classList.add("fade-out");
    loader.setAttribute("aria-hidden", "true");
  }, 450);
});