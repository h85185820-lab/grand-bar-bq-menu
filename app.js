const KITCHEN_PHONE = "923491280070";

const STOCK_PHOTOS = {
  wings: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Chicken_wings.jpg/800px-Chicken_wings.jpg",
  tawook: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Shish_taouk.jpg/800px-Shish_taouk.jpg",
  hummus: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Hummus_from_thebibliography.jpg/800px-Hummus_from_thebibliography.jpg",
  kebab: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Seekh_kabab.jpg/800px-Seekh_kabab.jpg",
  chops: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Grilled_lamb_chops.jpg/800px-Grilled_lamb_chops.jpg",
  bbq: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Chicken_tikka.jpg/800px-Chicken_tikka.jpg",
  rotisserie: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Rotisserie_chicken.jpg/800px-Rotisserie_chicken.jpg",
  karahi: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Chicken_karahi.jpg/800px-Chicken_karahi.jpg",
  handi: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Butter_chicken.jpg/800px-Butter_chicken.jpg",
  seafood: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Grilled_fish.jpg/800px-Grilled_fish.jpg",
  prawns: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Grilled_prawns.jpg/800px-Grilled_prawns.jpg",
  rice: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Chicken_biryani.jpg/800px-Chicken_biryani.jpg",
  naan: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Garlic_naan.jpg/800px-Garlic_naan.jpg",
  dessert: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Gulab_jamun_%28dessert%29.jpg/800px-Gulab_jamun_%28dessert%29.jpg",
  drink: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Lemonade_with_mint.jpg/800px-Lemonade_with_mint.jpg",
  side: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Garden_salad.jpg/800px-Garden_salad.jpg",
  fries: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/French_fries.jpg/800px-French_fries.jpg"
};

function fallbackSvgDataUrl(label) {
  const clean = String(label || "Grand Bar BQ").slice(0, 24);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360">
    <rect width="600" height="360" fill="#fff7ed"/>
    <circle cx="300" cy="142" r="54" fill="#ffedd5" stroke="#fdba74" stroke-width="3"/>
    <text x="300" y="156" text-anchor="middle" fill="#c2410c" font-size="34" font-family="Arial, sans-serif" font-weight="bold">BBQ</text>
    <text x="300" y="232" text-anchor="middle" fill="#1c1917" font-size="22" font-family="Arial, sans-serif" font-weight="bold">${clean}</text>
    <text x="300" y="264" text-anchor="middle" fill="#78716c" font-size="14" font-family="Arial, sans-serif">Grand Bar BQ Kitchen Catalog</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const CATALOG = [
  {
    category: "Love at First Bite",
    subtitle: "Starters & Warm Appetizers",
    tag: "Starter",
    items: [
      { id: "bbq-wings", name: "BBQ Chicken Wings", img: STOCK_PHOTOS.wings, variants: [{ label: "Standard", price: 650 }] },
      { id: "shish-tawook", name: "Shish Tawook", img: STOCK_PHOTOS.tawook, variants: [{ label: "Standard", price: 650 }] },
      { id: "hummus-pita", name: "Hummus with Grilled Pita", img: STOCK_PHOTOS.hummus, variants: [{ label: "Standard", price: 1000 }] }
    ]
  },
  {
    category: "Meet with Meat",
    subtitle: "Charcoal Kebabs & Prime Chops",
    tag: "Meat Special",
    items: [
      { id: "chicken-reshmi", name: "Chicken Reshmi Kebab", img: STOCK_PHOTOS.kebab, variants: [{ label: "Standard", price: 999 }] },
      { id: "beef-seekh", name: "Beef Seekh Kebab", img: STOCK_PHOTOS.kebab, variants: [{ label: "Standard", price: 1050 }] },
      { id: "beef-dhaga", name: "Beef Dhaga Kebab", img: STOCK_PHOTOS.kebab, variants: [{ label: "Standard", price: 1050 }] },
      { id: "grand-beef-fry", name: "Grand Beef Fry Kebab", img: STOCK_PHOTOS.bbq, variants: [{ label: "Standard", price: 1200 }] },
      { id: "mutton-chops", name: "Mutton Chops", img: STOCK_PHOTOS.chops, variants: [{ label: "Standard", price: 2200 }] }
    ]
  },
  {
    category: "On the Spear",
    subtitle: "Live Grill Skewers & Rotisserie",
    tag: "Charcoal Grill",
    items: [
      { id: "chicken-tikka", name: "Chicken Tikka", img: STOCK_PHOTOS.bbq, variants: [{ label: "Standard", price: 550 }] },
      { id: "chicken-malai-boti", name: "Chicken Malai Boti", img: STOCK_PHOTOS.tawook, variants: [{ label: "Standard", price: 999 }] },
      { id: "chicken-chatakh-boti", name: "Chicken Chatakh Boti", img: STOCK_PHOTOS.bbq, variants: [{ label: "Standard", price: 999 }] },
      { id: "grilled-chicken-liver", name: "Grilled Chicken Liver", img: STOCK_PHOTOS.bbq, variants: [{ label: "Standard", price: 600 }] },
      { id: "beef-behari-boti", name: "Beef Behari Boti", img: STOCK_PHOTOS.chops, variants: [{ label: "Standard", price: 1050 }] },
      { id: "rotisserie-chicken", name: "Rotisserie Chicken", desc: "Served with baked potatoes", img: STOCK_PHOTOS.rotisserie, variants: [{ label: "Half", price: 1200 }, { label: "Full", price: 2400 }] }
    ]
  },
  {
    category: "From the Fire to the Frypan",
    subtitle: "Signature Karahi & Frypan Classics",
    tag: "Karahi & Frypan",
    items: [
      { id: "peshawari-chicken", name: "Peshawari Chicken Karahi", img: STOCK_PHOTOS.karahi, variants: [{ label: "Half", price: 1200 }, { label: "Full", price: 2400 }] },
      { id: "swati-white-chicken", name: "Swati White Chicken Karahi", img: STOCK_PHOTOS.handi, variants: [{ label: "Half", price: 1300 }, { label: "Full", price: 2500 }] },
      { id: "black-pepper-chicken", name: "Black Pepper Chicken Karahi", img: STOCK_PHOTOS.karahi, variants: [{ label: "Half", price: 1300 }, { label: "Full", price: 2400 }] },
      { id: "shahi-koyla-chicken", name: "Shahi Koyla Chicken Karahi", img: STOCK_PHOTOS.karahi, variants: [{ label: "Half", price: 1300 }, { label: "Full", price: 2400 }] },
      { id: "peshawari-mutton", name: "Peshawari Mutton Karahi", img: STOCK_PHOTOS.karahi, variants: [{ label: "Half", price: 2200 }, { label: "Full", price: 3900 }] },
      { id: "mughlai-mutton", name: "Mughlai Mutton Karahi", img: STOCK_PHOTOS.handi, variants: [{ label: "Half", price: 2200 }, { label: "Full", price: 3900 }] },
      { id: "shinwari-mutton", name: "Shinwari Mutton Karahi", img: STOCK_PHOTOS.karahi, variants: [{ label: "Half", price: 2200 }, { label: "Full", price: 3900 }] },
      { id: "prawns-karahi", name: "Prawns Karahi", img: STOCK_PHOTOS.prawns, variants: [{ label: "Half", price: 2200 }, { label: "Full", price: 3900 }] },
      { id: "chapli-kebab", name: "Chapli Kebab", desc: "Takhatbai Style", img: STOCK_PHOTOS.kebab, variants: [{ label: "Standard", price: 800 }] }
    ]
  },
  {
    category: "Potluck",
    subtitle: "Handi, Nihari & Traditional Curries",
    tag: "Potluck",
    items: [
      { id: "chicken-makhni-handi", name: "Chicken Makhni Handi", img: STOCK_PHOTOS.handi, variants: [{ label: "Standard", price: 2000 }] },
      { id: "chicken-paneer-reshmi", name: "Chicken Paneer Reshmi Handi", img: STOCK_PHOTOS.handi, variants: [{ label: "Standard", price: 2000 }] },
      { id: "brain-masala", name: "Brain Masala", img: STOCK_PHOTOS.karahi, variants: [{ label: "Standard", price: 1500 }] },
      { id: "mix-katakat", name: "Mix Katakat", img: STOCK_PHOTOS.karahi, variants: [{ label: "Standard", price: 1500 }] },
      { id: "akbari-nihari", name: "Akbari Nihari", img: STOCK_PHOTOS.handi, variants: [{ label: "Standard", price: 750 }] },
      { id: "akbari-shahi-nihari", name: "Akbari Shahi Nihari", desc: "Maghaz & Nalli", img: STOCK_PHOTOS.handi, variants: [{ label: "Standard", price: 1200 }] },
      { id: "palak-paneer", name: "Palak Paneer", img: STOCK_PHOTOS.handi, variants: [{ label: "Standard", price: 900 }] },
      { id: "alo-tarkari", name: "Alo Tarkari", img: STOCK_PHOTOS.side, variants: [{ label: "Standard", price: 450 }] },
      { id: "shahi-sabzi-mix", name: "Shahi Sabzi Mix", img: STOCK_PHOTOS.side, variants: [{ label: "Standard", price: 350 }] }
    ]
  },
  {
    category: "Native Jetty Specials",
    subtitle: "Coastal Seafood & Catch of the Day",
    tag: "Seafood",
    items: [
      { id: "flamed-pomfret", name: "Flamed Pomfret", img: STOCK_PHOTOS.seafood, variants: [{ label: "Standard", price: 2800 }] },
      { id: "surmai-tawa", name: "Surmai Tawa", img: STOCK_PHOTOS.seafood, variants: [{ label: "Standard", price: 1500 }] },
      { id: "grilled-fish", name: "Grilled Fish", img: STOCK_PHOTOS.seafood, variants: [{ label: "Standard", price: 2700 }] },
      { id: "grilled-bbq-prawns", name: "Grilled BBQ Prawns", img: STOCK_PHOTOS.prawns, variants: [{ label: "Standard", price: 2200 }] }
    ]
  },
  {
    category: "Chaawal ke Saath",
    subtitle: "All items served with rice",
    tag: "With Rice",
    items: [
      { id: "smoked-mongolian-beef", name: "Smoked Mongolian Beef", desc: "Served with rice", img: STOCK_PHOTOS.rice, variants: [{ label: "Standard", price: 1200 }] },
      { id: "kashmiri-chicken", name: "Sweet & Spicy Kashmiri Chicken", desc: "Served with rice", img: STOCK_PHOTOS.rice, variants: [{ label: "Standard", price: 1200 }] }
    ]
  },
  {
    category: "Tawa & Tandoor",
    subtitle: "Hot Breads Straight from Clay Oven",
    tag: "Tandoor",
    items: [
      { id: "plain-naan", name: "Plain Naan", img: STOCK_PHOTOS.naan, variants: [{ label: "Standard", price: 55 }] },
      { id: "roghni-naan", name: "Roghni Naan", img: STOCK_PHOTOS.naan, variants: [{ label: "Standard", price: 90 }] },
      { id: "garlic-naan", name: "Garlic Naan", img: STOCK_PHOTOS.naan, variants: [{ label: "Standard", price: 90 }] },
      { id: "khandhari-naan", name: "Khandhari Naan", img: STOCK_PHOTOS.naan, variants: [{ label: "Standard", price: 150 }] },
      { id: "puri-paratha", name: "Puri Paratha", img: STOCK_PHOTOS.naan, variants: [{ label: "Standard", price: 150 }] },
      { id: "bay-chetay-sheermal", name: "Bay Chetay Ka Sheermal", img: STOCK_PHOTOS.naan, variants: [{ label: "Standard", price: 150 }] },
      { id: "sheermal", name: "Sheermal", img: STOCK_PHOTOS.naan, variants: [{ label: "Standard", price: 150 }] },
      { id: "chapati", name: "Chapati", img: STOCK_PHOTOS.naan, variants: [{ label: "Standard", price: 50 }] }
    ]
  },
  {
    category: "Desserts",
    subtitle: "Life is too short to skip",
    tag: "Dessert",
    items: [
      { id: "crispy-jalebi", name: "Crispy Jalebi", img: STOCK_PHOTOS.dessert, variants: [{ label: "Standard", price: 350 }] },
      { id: "hot-gulab-jamuns", name: "Hot Gulab Jamuns", img: STOCK_PHOTOS.dessert, variants: [{ label: "Standard", price: 350 }] },
      { id: "suji-halwa", name: "Suji Halwa", img: STOCK_PHOTOS.dessert, variants: [{ label: "Standard", price: 300 }] }
    ]
  },
  {
    category: "Drinks",
    subtitle: "Not to get drunk",
    tag: "Beverage",
    items: [
      { id: "carbonated-drinks", name: "Carbonated Drinks", img: STOCK_PHOTOS.drink, variants: [{ label: "Standard", price: 150 }] },
      { id: "water", name: "Water", img: STOCK_PHOTOS.drink, variants: [{ label: "Large (L)", price: 150 }, { label: "Small (S)", price: 100 }] },
      { id: "fresh-lime", name: "Fresh Lime", img: STOCK_PHOTOS.drink, variants: [{ label: "Standard", price: 180 }] },
      { id: "pina-colada", name: "Pina Colada", img: STOCK_PHOTOS.drink, variants: [{ label: "Standard", price: 400 }] },
      { id: "mint-lemonade", name: "Mint Lemonade", img: STOCK_PHOTOS.drink, variants: [{ label: "Standard", price: 350 }] }
    ]
  },
  {
    category: "On the Side",
    subtitle: "Accompaniments, Rice & Sides",
    tag: "Side",
    items: [
      { id: "zeera-raita", name: "Zeera Raita", img: STOCK_PHOTOS.side, variants: [{ label: "Standard", price: 250 }] },
      { id: "plain-rice", name: "Plain Rice", img: STOCK_PHOTOS.rice, variants: [{ label: "Standard", price: 300 }] },
      { id: "veg-fried-rice", name: "Vegetable Fried Rice", img: STOCK_PHOTOS.rice, variants: [{ label: "Standard", price: 450 }] },
      { id: "french-fries", name: "French Fries", img: STOCK_PHOTOS.fries, variants: [{ label: "Standard", price: 400 }] },
      { id: "fresh-salad", name: "Fresh Salad", img: STOCK_PHOTOS.side, variants: [{ label: "Standard", price: 250 }] }
    ]
  }
];

let activeCat = "All";
let selectedVar = {};
let noteOpen = {};
let itemNotes = {};
let cart = {};

function esc(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function showToast(msg) {
  const box = document.getElementById("toastBox");
  box.textContent = msg;
  box.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => box.classList.remove("show"), 2400);
}

function init() {
  renderCategoryBar();
  renderCatalog();
  document.getElementById("searchBox").addEventListener("input", renderCatalog);
  ["serviceMode", "tableNo", "deliveryAddress", "guestName", "guestPhone", "spicePref", "paymentPref", "kitchenNotes"]
    .forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", refreshTicketPreview);
        el.addEventListener("change", refreshTicketPreview);
      }
    });
  refreshTicketPreview();
}

function renderCategoryBar() {
  const bar = document.getElementById("categoryBar");
  const cats = ["All", ...CATALOG.map(c => c.category)];
  bar.innerHTML = cats.map(cat => {
    const safe = cat.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
    return `<button type="button" class="cat-pill ${cat === activeCat ? "active" : ""}" onclick="selectCategory('${safe}')">${esc(cat)}</button>`;
  }).join("");
}

function selectCategory(cat) {
  activeCat = cat;
  renderCategoryBar();
  renderCatalog();
}

function pickVariant(itemId, idx) {
  selectedVar[itemId] = idx;
  renderCatalog();
}

function toggleItemNote(itemId) {
  noteOpen[itemId] = !noteOpen[itemId];
  renderCatalog();
  if (noteOpen[itemId]) {
    setTimeout(() => {
      const inp = document.getElementById(`note-inp-${itemId}`);
      if (inp) inp.focus();
    }, 20);
  }
}

function setItemNote(itemId, val) {
  itemNotes[itemId] = val;
  refreshTicketPreview();
}

function findDishById(itemId) {
  for (const sec of CATALOG) {
    const found = sec.items.find(i => i.id === itemId);
    if (found) return { section: sec, item: found };
  }
  return null;
}

function adjustQty(itemId, varIdx, delta) {
  const entry = findDishById(itemId);
  if (!entry) return;
  const variant = entry.item.variants[varIdx];
  const key = `${itemId}__${variant.label}`;
  const nextQty = (cart[key]?.qty || 0) + delta;

  if (nextQty <= 0) {
    delete cart[key];
  } else {
    cart[key] = {
      itemId,
      name: entry.item.name,
      variant: variant.label,
      price: variant.price,
      qty: nextQty,
      img: entry.item.img
    };
  }

  renderCatalog();
  updateOrderBar();
  refreshTicketPreview();
}

function renderCatalog() {
  const query = document.getElementById("searchBox").value.trim().toLowerCase();
  const root = document.getElementById("catalogRoot");
  let html = "";

  CATALOG.forEach(sec => {
    if (activeCat !== "All" && sec.category !== activeCat) return;

    const items = sec.items.filter(item =>
      item.name.toLowerCase().includes(query) ||
      (item.desc && item.desc.toLowerCase().includes(query)) ||
      sec.category.toLowerCase().includes(query)
    );

    if (!items.length) return;

    html += `
      <section class="section-block">
        <div class="section-header">
          <h2 class="section-title">${esc(sec.category)}</h2>
          <span class="section-subtitle">${esc(sec.subtitle)}</span>
        </div>
        <div class="catalog-grid">
          ${items.map(item => {
            const vIdx = selectedVar[item.id] ?? 0;
            const currentVar = item.variants[vIdx];
            const key = `${item.id}__${currentVar.label}`;
            const qty = cart[key]?.qty || 0;
            const isNoteOpen = Boolean(noteOpen[item.id] || itemNotes[item.id]);
            const noteVal = itemNotes[item.id] || "";
            const fallback = fallbackSvgDataUrl(item.name);

            return `
              <article class="dish-card">
                <div>
                  <div class="dish-media">
                    <img
                      src="${esc(item.img)}"
                      alt="${esc(item.name)}"
                      loading="lazy"
                      onerror="this.onerror=null;this.src='${esc(fallback)}';"
                    />
                    <span class="dish-tag">${esc(sec.tag)}</span>
                    <span class="dish-price-chip">Rs. ${currentVar.price.toLocaleString()}/-</span>
                  </div>
                  <div class="dish-body">
                    <div class="dish-name">${esc(item.name)}</div>
                    ${item.desc ? `<div class="dish-desc">${esc(item.desc)}</div>` : ""}

                    ${item.variants.length > 1 ? `
                      <div class="variants-wrap">
                        ${item.variants.map((v, idx) => `
                          <button
                            type="button"
                            class="variant-chip ${idx === vIdx ? "active" : ""}"
                            onclick="pickVariant('${item.id}', ${idx})"
                          >
                            ${esc(v.label)} • Rs. ${v.price}
                          </button>
                        `).join("")}
                      </div>
                    ` : ""}

                    <input
                      type="text"
                      id="note-inp-${item.id}"
                      class="dish-note-field ${isNoteOpen ? "open" : ""}"
                      placeholder="Dish spec (e.g. boneless, less oil, extra spicy)..."
                      value="${esc(noteVal)}"
                      oninput="setItemNote('${item.id}', this.value)"
                    />
                  </div>
                </div>

                <div class="dish-body" style="padding-top:0; flex:0;">
                  <div class="dish-footer">
                    <button type="button" class="note-btn" onclick="toggleItemNote('${item.id}')">
                      ${noteVal ? "✎ Edit Spec" : "+ Dish Spec"}
                    </button>

                    ${qty === 0 ? `
                      <button type="button" class="add-btn" onclick="adjustQty('${item.id}', ${vIdx}, 1)">+ Add</button>
                    ` : `
                      <div class="stepper">
                        <button type="button" class="step-btn" onclick="adjustQty('${item.id}', ${vIdx}, -1)">−</button>
                        <span class="step-qty">${qty}</span>
                        <button type="button" class="step-btn" onclick="adjustQty('${item.id}', ${vIdx}, 1)">+</button>
                      </div>
                    `}
                  </div>
                </div>
              </article>
            `;
          }).join("")}
        </div>
      </section>
    `;
  });

  root.innerHTML = html || `<p style="color:var(--text-muted); text-align:center; padding:48px 12px;">No menu items matched "${esc(query)}".</p>`;
}

function getTotals() {
  const list = Object.values(cart);
  const count = list.reduce((acc, row) => acc + row.qty, 0);
  const subtotal = list.reduce((acc, row) => acc + row.qty * row.price, 0);
  return { list, count, subtotal };
}

function updateOrderBar() {
  const { count, subtotal } = getTotals();
  const bar = document.getElementById("orderBar");
  if (count > 0) {
    bar.classList.add("visible");
    document.getElementById("barCount").textContent = `${count} ${count === 1 ? "item" : "items"}`;
    document.getElementById("barTotal").textContent = `Rs. ${subtotal.toLocaleString()}/-`;
  } else {
    bar.classList.remove("visible");
  }
}

function openDrawer() {
  renderDrawerItems();
  updateServiceFields();
  refreshTicketPreview();
  document.getElementById("orderDrawer").classList.add("open");
}

function closeDrawer() {
  document.getElementById("orderDrawer").classList.remove("open");
}

function updateServiceFields() {
  const mode = document.getElementById("serviceMode").value;
  document.getElementById("tableWrap").style.display = mode === "Dine-In" ? "block" : "none";
  document.getElementById("addressWrap").style.display = mode === "Home Delivery" ? "block" : "none";
  refreshTicketPreview();
}

function renderDrawerItems() {
  const { list, subtotal } = getTotals();
  const wrap = document.getElementById("drawerItemsList");

  if (!list.length) {
    wrap.innerHTML = `<p style="color:var(--text-muted); font-size:0.86rem;">No items in cart yet. Close this panel and tap <strong>+ Add</strong> on dishes to build your order.</p>`;
    document.getElementById("subtotalVal").textContent = "Rs. 0";
    document.getElementById("grandTotalVal").textContent = "Rs. 0/-";
    return;
  }

  wrap.innerHTML = list.map(row => {
    const lineTotal = row.qty * row.price;
    const spec = itemNotes[row.itemId]?.trim();
    const fallback = fallbackSvgDataUrl(row.name);
    return `
      <div class="order-line">
        <img src="${esc(row.img)}" alt="${esc(row.name)}" onerror="this.onerror=null;this.src='${esc(fallback)}';" />
        <div class="order-line-info">
          <div class="order-line-title">${row.qty}× ${esc(row.name)} ${row.variant !== "Standard" ? `(${esc(row.variant)})` : ""}</div>
          <div class="order-line-sub">Rs. ${row.price.toLocaleString()} each${spec ? ` • Spec: ${esc(spec)}` : ""}</div>
        </div>
        <div style="font-weight:800; color:var(--primary);">Rs. ${lineTotal.toLocaleString()}/-</div>
      </div>
    `;
  }).join("");

  document.getElementById("subtotalVal").textContent = `Rs. ${subtotal.toLocaleString()}/-`;
  document.getElementById("grandTotalVal").textContent = `Rs. ${subtotal.toLocaleString()}/- (+ Tax)`;
}

function buildTicketText() {
  const { list, subtotal } = getTotals();
  const mode = document.getElementById("serviceMode").value;
  const tableNo = document.getElementById("tableNo").value.trim();
  const address = document.getElementById("deliveryAddress").value.trim();
  const guestName = document.getElementById("guestName").value.trim();
  const guestPhone = document.getElementById("guestPhone").value.trim();
  const spice = document.getElementById("spicePref").value;
  const payment = document.getElementById("paymentPref").value;
  const notes = document.getElementById("kitchenNotes").value.trim();

  const lines = [];
  lines.push("==================================");
  lines.push("GRAND BAR BQ — KITCHEN ORDER TICKET");
  lines.push("==================================");
  lines.push(`Service Mode : ${mode}`);
  if (mode === "Dine-In") lines.push(`Table Number : ${tableNo || "Not specified"}`);
  if (mode === "Home Delivery") lines.push(`Address      : ${address || "Not specified"}`);
  lines.push(`Customer     : ${guestName || "Guest"}`);
  if (guestPhone) lines.push(`Phone        : ${guestPhone}`);
  lines.push(`Spice Level  : ${spice}`);
  lines.push(`Payment      : ${payment}`);
  lines.push("----------------------------------");
  lines.push("ORDERED ITEMS:");

  if (!list.length) {
    lines.push("  (No items selected yet)");
  } else {
    list.forEach((row, idx) => {
      const lineTotal = row.qty * row.price;
      const vTag = row.variant !== "Standard" ? ` [${row.variant}]` : "";
      lines.push(`${idx + 1}. ${row.name}${vTag} x${row.qty} — Rs. ${lineTotal.toLocaleString()}/-`);
      const spec = itemNotes[row.itemId]?.trim();
      if (spec) lines.push(`   -> Dish Spec: ${spec}`);
      lines.push(`   -> Photo Ref: ${row.img}`);
    });
  }

  lines.push("----------------------------------");
  lines.push(`ESTIMATED SUBTOTAL: Rs. ${subtotal.toLocaleString()}/- (+ Govt. Taxes)`);
  if (notes) {
    lines.push(`KITCHEN NOTES: ${notes}`);
  }
  lines.push("==================================");
  return lines.join("\n");
}

function refreshTicketPreview() {
  renderDrawerItems();
  const preview = document.getElementById("ticketPreview");
  if (preview) preview.textContent = buildTicketText();
}

function copyTicket() {
  const text = buildTicketText();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast("Kitchen ticket copied to clipboard!"));
  } else {
    showToast("Select & copy from the preview box above.");
  }
}

function dispatchWhatsApp() {
  const { list } = getTotals();
  if (!list.length) {
    showToast("Please add at least one dish first.");
    return;
  }
  const mode = document.getElementById("serviceMode").value;
  const tableNo = document.getElementById("tableNo").value.trim();
  if (mode === "Dine-In" && !tableNo) {
    showToast("Tip: Enter a Table Number for Dine-In orders.");
  }
  const encoded = encodeURIComponent(buildTicketText());
  window.open(`https://wa.me/${KITCHEN_PHONE}?text=${encoded}`, "_blank");
}

document.addEventListener("DOMContentLoaded", init);
