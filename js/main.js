/* ==========================================================================
   Our Flame Grill — Interactions, WhatsApp ordering & table booking
   ========================================================================== */
(function () {
  "use strict";

  const CURRENCY = "R";
  const CART_KEY = "flamegrill_cart";
  const BOOKING_KEY = "flamegrill_bookings";
  const WA_NUMBER = "27217821465";

  // Clean royalty-free food photos (downloaded locally into assets/images)
  const IMG = {
    chicken: "assets/images/grilled-chicken.jpg",
    wors: "assets/images/grilled-meat.jpg",
    steak: "assets/images/steak-grill.jpg",
    burgerBbq: "assets/images/burger-bbq.jpg",
    burgerCheese: "assets/images/burger-cheese.jpg",
    breakfast: "assets/images/breakfast.jpg",
    pancakes: "assets/images/pancakes.jpg",
    chips: "assets/images/fries.jpg",
    salad: "assets/images/salad.jpg",
    coffee: "assets/images/coffee.jpg",
    juice: "assets/images/juice.jpg",
    milkshake: "assets/images/milkshake.jpg",
  };

  // Menu data grouped by section (Steers-style categories)
  const SECTIONS = [
    {
      category: "grill",
      title: "Flame Grill & Chips",
      desc: "Flame-grilled to order — from our grill to your plate. Served with your choice of sides.",
      items: [
        { id: "m1", name: "Flame-Grilled Chicken", price: 95, desc: "Half chicken flame-grilled with peri-peri or lemon & herb, served with chips or rice.", tag: "BEST SELLER", img: IMG.chicken, alt: "Flame-grilled chicken breast served with roasted vegetables and lemon" },
        { id: "m2", name: "Beef Wors", price: 85, desc: "Traditional South African boerewors, flame-grilled and served with pap and chakalaka.", img: IMG.wors, alt: "Flame-grilled beef steak and boerewors with grilled tomatoes on a wooden board" },
        { id: "m3", name: "Lamb Chops", price: 140, desc: "Tender lamb chops marinated in rosemary and garlic, flame-grilled to perfection.", tag: "CHEF'S PICK", img: IMG.steak, alt: "Flame-grilled lamb chops served with chips and fresh herbs" },
      ],
    },
    {
      category: "burgers",
      title: "Flame-Grilled Burgers",
      desc: "Flame-grilled beef and chicken burgers, served with chips and a whole lot of care.",
      items: [
        { id: "m4", name: "Smoky BBQ Burger", price: 65, desc: "Beef patty, melted cheese, caramelised onion and house BBQ sauce on a toasted bun.", img: IMG.burgerBbq, alt: "Smoky BBQ beef burger with melted cheese, egg and fresh lettuce" },
        { id: "m5", name: "Cheeseburger", price: 58, desc: "Classic beef patty with American cheese, pickles, lettuce and special sauce.", img: IMG.burgerCheese, alt: "Two flame-grilled cheeseburgers with lettuce and tomato on a wooden board" },
        { id: "m6", name: "Chicken Burger", price: 62, desc: "Flame-grilled chicken fillet with mayo, lettuce and tomato. Mild, hot or lemon & herb.", img: IMG.chicken, alt: "Flame-grilled chicken fillet served with fresh vegetables" },
      ],
    },
    {
      category: "breakfast",
      title: "All-Day Breakfast",
      desc: "Start your day the flame-grilled way — served all day, every day.",
      items: [
        { id: "m7", name: "Full English Breakfast", price: 72, desc: "Eggs, bacon, sausage, grilled tomato, mushrooms, beans and toast.", tag: "ALL DAY", img: IMG.breakfast, alt: "Full English breakfast with fried egg, bacon and toast" },
        { id: "m8", name: "Stack of Pancakes", price: 48, desc: "Fluffy buttermilk pancakes with maple syrup, butter and fresh berries.", img: IMG.pancakes, alt: "Stack of pancakes topped with blueberries and bananas" },
      ],
    },
    {
      category: "sides",
      title: "Sides & Drinks",
      desc: "The perfect companions to any flame-grilled meal.",
      items: [
        { id: "m9", name: "Hot Chips", price: 28, desc: "Crispy golden chips with salt, peri-peri or cheese seasoning.", img: IMG.chips, alt: "Crispy golden fries served in a paper basket" },
        { id: "m10", name: "Creamy Coleslaw", price: 24, desc: "Fresh shredded cabbage and carrot in a creamy mayo dressing.", img: IMG.salad, alt: "Fresh colourful salad bowl with lettuce, tomato and vegetables" },
        { id: "m11", name: "Iced Coffee", price: 32, desc: "Chilled espresso over ice with milk — perfect with any meal.", img: IMG.coffee, alt: "Cup of cappuccino coffee with latte art" },
        { id: "m12", name: "Milkshake", price: 38, desc: "Vanilla, chocolate or strawberry — thick and creamy.", img: IMG.milkshake, alt: "Chocolate milkshake topped with whipped cream" },
      ],
    },
  ];

  let cart = load(CART_KEY) || [];
  let bookings = load(BOOKING_KEY) || [];

  const $ = (id) => document.getElementById(id);

  const els = {
    header: $("site-header"),
    cartBtn: $("cart-btn"),
    cartCount: $("cart-count"),
    cartOverlay: $("cart-overlay"),
    cartDrawer: $("cart-drawer"),
    cartClose: $("cart-close"),
    cartItems: $("cart-items"),
    cartTotal: $("cart-total-amount"),
    cartClear: $("cart-clear"),
    cartCheckout: $("cart-checkout"),
    cartEmptyMsg: $("cart-empty-msg"),
    menuContent: $("menu-content"),
    filterBtns: document.querySelectorAll(".filter-btn"),
    catLinks: document.querySelectorAll(".category-nav a[data-cat]"),
    mobileToggle: $("mobile-menu-toggle"),
    mobileClose: $("mobile-menu-close"),
    mobileMenu: $("mobile-menu"),
    contactForm: $("contact-form"),
    formMsg: $("form-msg"),
    toast: $("toast"),
    year: $("year"),
    modalOverlay: $("modal-overlay"),
    modalClose: $("modal-close"),
    cancelCheckout: $("cancel-checkout"),
    checkoutForm: $("checkout-form"),
    modalOrderList: $("modal-order-list"),
    modalSubtotal: $("modal-subtotal"),
    modalDeliveryFee: $("modal-delivery-fee"),
    deliveryFeeRow: $("delivery-fee-row"),
    modalTotal: $("modal-total"),
    deliveryFields: $("delivery-fields"),
    typeRadios: document.querySelectorAll('input[name="type"]'),
    zoneSelect: $("ch-zone"),
    streetInput: $("ch-street"),
    suburbInput: $("ch-suburb"),
    postcodeInput: $("ch-postcode"),
    waFloat: $("whatsapp-float"),
    waLabel: $("whatsapp-label"),
    bookingForm: $("booking-form"),
    bookingFormWrap: $("booking-form-wrap"),
    bookingConfirm: $("booking-confirm"),
    bookingRef: $("booking-ref"),
    bookingAnother: $("booking-another"),
    bookingMsg: $("booking-msg"),
  };

  function init() {
    renderMenu("all");
    renderCart();
    bindHeader();
    bindCart();
    bindFilters();
    bindMobileMenu();
    bindContactForm();
    bindCheckoutModal();
    bindDeliveryToggle();
    bindFloatingWhatsApp();
    bindBooking();
    bindTestimonials();
    bindSmoothScroll();
    setMinDate();
    if (els.year) els.year.textContent = new Date().getFullYear();
  }

  /* ---------------- Storage ---------------- */
  function load(key) {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : null; }
    catch (e) { return null; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  /* ---------------- Cart ---------------- */
  function cartCount() { return cart.reduce((s, i) => s + i.qty, 0); }
  function cartTotal() { return cart.reduce((s, i) => s + i.price * i.qty, 0); }
  function formatMoney(n) { return CURRENCY + n.toFixed(2); }

  function addToCart(item) {
    const existing = cart.find((c) => c.id === item.id);
    if (existing) existing.qty += 1;
    else cart.push({ ...item, qty: 1 });
    save(CART_KEY, cart);
    renderCart();
    openCart();
    showToast(item.name + " added to your order");
    highlightAdd(item.id, true);
    setTimeout(() => highlightAdd(item.id, false), 1200);
  }

  function changeQty(id, delta) {
    const item = cart.find((c) => c.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter((c) => c.id !== id);
    save(CART_KEY, cart);
    renderCart();
  }

  function removeFromCart(id) {
    cart = cart.filter((c) => c.id !== id);
    save(CART_KEY, cart);
    renderCart();
    showToast("Item removed");
  }

  function renderCart() {
    const count = cartCount();
    els.cartCount.textContent = count;
    els.cartCount.style.display = count > 0 ? "flex" : "none";
    els.cartBtn.setAttribute("aria-label", "Shopping cart (" + count + " items)");

    els.cartItems.innerHTML = "";
    if (!cart.length) {
      els.cartEmptyMsg.hidden = false;
      els.cartTotal.textContent = formatMoney(0);
      return;
    }
    els.cartEmptyMsg.hidden = true;

    cart.forEach((item) => {
      const node = document.createElement("div");
      node.className = "cart-item";
      node.innerHTML = `
        <div class="cart-item-thumb"><img src="${esc(item.img)}" alt="${esc(item.alt || item.name)}" /></div>
        <div class="cart-item-info">
          <h4>${esc(item.name)}</h4>
          <div class="cart-item-price">${formatMoney(item.price)}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" data-id="${item.id}" data-delta="-1">&#8722;</button>
            <span>${item.qty}</span>
            <button class="qty-btn" data-id="${item.id}" data-delta="1">&#43;</button>
          </div>
        </div>
        <button class="cart-item-remove" data-id="${item.id}" title="Remove">Remove</button>
      `;
      els.cartItems.appendChild(node);
    });
    els.cartTotal.textContent = formatMoney(cartTotal());
  }

  function openCart() {
    els.cartOverlay.hidden = false;
    els.cartOverlay.style.display = "block";
    requestAnimationFrame(() => {
      els.cartDrawer.hidden = false;
      requestAnimationFrame(() => els.cartDrawer.classList.add("open"));
    });
    els.cartBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeCart() {
    els.cartDrawer.classList.remove("open");
    els.cartBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    setTimeout(() => {
      els.cartDrawer.hidden = true;
      els.cartOverlay.style.display = "none";
    }, 400);
  }

  function bindCart() {
    els.cartBtn.addEventListener("click", openCart);
    els.cartClose.addEventListener("click", closeCart);
    els.cartOverlay.addEventListener("click", closeCart);

    els.cartItems.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-id]");
      if (!btn) return;
      if (btn.dataset.delta) changeQty(btn.dataset.id, parseInt(btn.dataset.delta, 10));
      else if (btn.classList.contains("cart-item-remove")) removeFromCart(btn.dataset.id);
    });

    els.cartClear.addEventListener("click", () => {
      cart = []; save(CART_KEY, cart); renderCart(); showToast("Cart cleared");
    });

    els.cartCheckout.addEventListener("click", () => {
      if (!cart.length) { showToast("Your order is empty."); return; }
      closeCart();
      openCheckoutModal();
    });
  }

  function highlightAdd(id, added) {
    document.querySelectorAll('.add-btn[data-id="' + id + '"]').forEach((b) => {
      b.classList.toggle("added", added);
      b.textContent = added ? "✓" : "+";
    });
  }

  /* ---------------- Menu rendering ---------------- */
  function renderMenu(category) {
    els.menuContent.innerHTML = "";
    const sections = category === "all" ? SECTIONS : SECTIONS.filter((s) => s.category === category);

    sections.forEach((section) => {
      const wrap = document.createElement("div");
      wrap.className = "menu-section-group";
      wrap.setAttribute("data-category", section.category);

      const heading = document.createElement("h3");
      heading.className = "menu-heading";
      heading.textContent = section.title;
      const desc = document.createElement("p");
      desc.className = "menu-heading-desc";
      desc.textContent = section.desc;
      const grid = document.createElement("div");
      grid.className = "menu-grid";

      section.items.forEach((item) => {
        const inCart = cart.find((c) => c.id === item.id);
        const card = document.createElement("article");
        card.className = "menu-item";
        card.innerHTML = `
          <div class="menu-item-image">
            ${item.tag ? '<span class="menu-item-tag">' + esc(item.tag) + "</span>" : ""}
            <img src="${esc(item.img)}" alt="${esc(item.alt || item.name)}" loading="lazy" />
          </div>
          <div class="menu-item-body">
            <div class="menu-item-header">
              <h3>${esc(item.name)}</h3>
              <span class="menu-item-price">${formatMoney(item.price)}</span>
            </div>
            <p class="menu-item-desc">${esc(item.desc)}</p>
            <div class="menu-item-footer">
              <button class="add-btn" data-id="${item.id}" aria-label="Add ${esc(item.name)} to order">${inCart ? "✓" : "+"}</button>
              <span class="menu-item-hint">Add to order</span>
            </div>
          </div>
        `;
        if (inCart) card.querySelector(".add-btn").classList.add("added");
        grid.appendChild(card);
      });

      wrap.appendChild(heading);
      wrap.appendChild(desc);
      wrap.appendChild(grid);
      els.menuContent.appendChild(wrap);
    });
  }

  function bindFilters() {
    els.menuContent.addEventListener("click", (e) => {
      const btn = e.target.closest(".add-btn");
      if (!btn) return;
      let found = null;
      SECTIONS.forEach((s) => s.items.forEach((i) => { if (i.id === btn.dataset.id) found = i; }));
      if (found) addToCart(found);
    });

    els.filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => applyFilter(btn.dataset.category, btn));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); applyFilter(btn.dataset.category, btn); }
      });
    });

    els.catLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        const cat = link.dataset.cat;
        if (cat === "booking") return;
        els.filterBtns.forEach((b) => { if (b.dataset.category === cat) applyFilter(cat, b); });
      });
    });
  }

  function applyFilter(category, activeBtn) {
    renderMenu(category);
    els.filterBtns.forEach((b) => {
      const active = b === activeBtn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", active);
    });
    els.catLinks.forEach((l) => l.classList.toggle("active", l.dataset.cat === category));
  }

  /* ---------------- Header / mobile ---------------- */
  function bindHeader() {
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          els.header.classList.toggle("is-scrolled", window.scrollY > 10);
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  function bindMobileMenu() {
    els.mobileToggle.addEventListener("click", () => {
      const open = els.mobileMenu.classList.toggle("open");
      els.mobileToggle.setAttribute("aria-expanded", open);
      document.body.style.overflow = open ? "hidden" : "";
    });
    els.mobileClose.addEventListener("click", closeMobileMenu);
    document.querySelectorAll(".mobile-nav-list a").forEach((a) => a.addEventListener("click", closeMobileMenu));
  }

  function closeMobileMenu() {
    els.mobileMenu.classList.remove("open");
    els.mobileToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  /* ---------------- Contact form ---------------- */
  function bindContactForm() {
    els.contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = els.contactForm.elements.name.value.trim();
      const email = els.contactForm.elements.email.value.trim();
      const message = els.contactForm.elements.message.value.trim();
      if (!name || !email || !message) { showMsg(els.formMsg, "Please fill in all fields.", "error"); return; }
      if (!/^\S+@\S+\.\S+$/.test(email)) { showMsg(els.formMsg, "Please enter a valid email address.", "error"); return; }
      const btn = els.contactForm.querySelector('[type="submit"]');
      const orig = btn.textContent;
      btn.textContent = "Sending…"; btn.disabled = true;
      setTimeout(() => {
        els.contactForm.reset(); btn.textContent = orig; btn.disabled = false;
        showMsg(els.formMsg, "Thanks, " + esc(name) + "! Your message has been sent.", "success");
        showToast("Message sent — we'll be in touch soon.");
      }, 800);
    });
  }

  function showMsg(el, text, type) {
    el.textContent = text;
    el.className = "form-msg " + type;
    el.hidden = false;
    if (type === "success") setTimeout(() => { el.hidden = true; }, 6000);
  }

  /* ---------------- Checkout modal (WhatsApp order) ---------------- */
  const DELIVERY_FEE = 30; // small fee for deliveries over 20 km

  function getOrderType() {
    const checked = els.checkoutForm.querySelector('input[name="type"]:checked');
    return checked ? checked.value : "Pickup";
  }

  function getDeliveryFee() {
    return getOrderType() === "Delivery" && els.zoneSelect.value === "far" ? DELIVERY_FEE : 0;
  }

  function updateOrderTotals() {
    const subtotal = cartTotal();
    const fee = getDeliveryFee();
    if (els.modalSubtotal) els.modalSubtotal.textContent = formatMoney(subtotal);
    if (fee > 0) {
      els.deliveryFeeRow.hidden = false;
      els.modalDeliveryFee.textContent = formatMoney(fee);
    } else {
      els.deliveryFeeRow.hidden = true;
      els.modalDeliveryFee.textContent = formatMoney(0);
    }
    els.modalTotal.textContent = formatMoney(subtotal + fee);
  }

  function applyDeliveryMode() {
    const isDelivery = getOrderType() === "Delivery";
    els.deliveryFields.hidden = !isDelivery;
    [els.streetInput, els.suburbInput].forEach((input) => {
      if (input) input.required = isDelivery;
    });
    updateOrderTotals();
  }

  function openCheckoutModal() {
    els.modalOrderList.innerHTML = "";
    cart.forEach((item) => {
      const li = document.createElement("li");
      li.className = "order-item";
      li.innerHTML = '<span class="order-item-name">' + esc(item.name) + " x" + item.qty + '</span><span class="order-item-line">' + formatMoney(item.price * item.qty) + "</span>";
      els.modalOrderList.appendChild(li);
    });
    els.checkoutForm.reset();
    const pickup = els.checkoutForm.querySelector('input[name="type"][value="Pickup"]');
    if (pickup) pickup.checked = true;
    if (els.zoneSelect) els.zoneSelect.value = "near";
    applyDeliveryMode();
    els.modalOverlay.hidden = false;
    els.modalOverlay.style.display = "block";
    requestAnimationFrame(() => els.modalOverlay.classList.add("open"));
    document.body.style.overflow = "hidden";
    updateFloatingWhatsApp();
  }

  function closeCheckoutModal() {
    els.modalOverlay.classList.remove("open");
    document.body.style.overflow = "";
    setTimeout(() => { els.modalOverlay.hidden = true; els.modalOverlay.style.display = "none"; }, 300);
  }

  function bindDeliveryToggle() {
    els.typeRadios.forEach((radio) => radio.addEventListener("change", applyDeliveryMode));
    if (els.zoneSelect) els.zoneSelect.addEventListener("change", updateOrderTotals);
  }

  function bindCheckoutModal() {
    els.modalClose.addEventListener("click", closeCheckoutModal);
    els.cancelCheckout.addEventListener("click", closeCheckoutModal);
    els.modalOverlay.addEventListener("click", (e) => { if (e.target === els.modalOverlay) closeCheckoutModal(); });

    els.checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!els.checkoutForm.checkValidity()) { els.checkoutForm.reportValidity(); return; }

      const f = els.checkoutForm.elements;
      const type = getOrderType();
      const fee = getDeliveryFee();
      const total = cartTotal() + fee;

      const lines = [
        "*New Order — Our Flame Grill*", "",
        "*Customer:* " + escText(f.name.value.trim()),
        "*Phone:* " + escText(f.phone.value.trim()),
        "*Order Type:* " + escText(type), "",
        "*Items:*",
      ];
      cart.forEach((item, i) => lines.push((i + 1) + ". " + escText(item.name) + " x" + item.qty + " — " + formatMoney(item.price * item.qty)));
      lines.push("", "*Subtotal:* " + formatMoney(cartTotal()));

      if (type === "Delivery") {
        const address = [f.street.value.trim(), f.suburb.value.trim(), f.postcode.value.trim()].filter(Boolean).join(", ");
        lines.push("*Delivery Address:* " + escText(address));
        const zoneText = els.zoneSelect.value === "far" ? "More than 20 km" : "Within 20 km";
        lines.push("*Distance:* " + zoneText);
        lines.push("*Delivery Fee:* " + formatMoney(fee));
      } else {
        lines.push("*Pickup:* Collect from Fish Hoek");
      }

      lines.push("*Total:* " + formatMoney(total));
      if (f.notes.value.trim()) lines.push("", "*Notes:* " + escText(f.notes.value.trim()));
      lines.push("", "Please confirm this order. Thank you!");

      const btn = els.checkoutForm.querySelector('[type="submit"]');
      const orig = btn.innerHTML;
      btn.innerHTML = "Sending…"; btn.disabled = true;
      setTimeout(() => {
        btn.innerHTML = orig; btn.disabled = false;
        closeCheckoutModal();
        window.open("https://wa.me/" + WA_NUMBER + "?text=" + lines.join("%0A"), "_blank");
        showToast("Opening WhatsApp with your order...");
      }, 500);
    });
  }

  /* ---------------- Floating WhatsApp ---------------- */
  function updateFloatingWhatsApp() {
    if (!cart.length) {
      els.waFloat.href = "https://wa.me/" + WA_NUMBER + "?text=Hi%20Our%20Flame%20Grill%2C%20I%20would%20like%20to%20place%20an%20order.";
      return;
    }
    let parts = ["Hi%20Our%20Flame%20Grill%2C%20I%20would%20like%20to%20order%3A"];
    cart.forEach((item) => parts.push("%0A- " + encodeURIComponent(item.name) + " x" + item.qty + " — " + formatMoney(item.price * item.qty)));
    parts.push("%0A%0A*Total:* " + formatMoney(cartTotal()));
    els.waFloat.href = "https://wa.me/" + WA_NUMBER + "?text=" + parts.join("");
  }

  function bindFloatingWhatsApp() {
    updateFloatingWhatsApp();
    [["mouseenter", "add"], ["mouseleave", "remove"], ["focus", "add"], ["blur", "remove"]].forEach(([ev, method]) => {
      els.waFloat.addEventListener(ev, () => els.waLabel.classList[method]("show"));
    });
  }

  /* ---------------- Table booking ---------------- */
  function setMinDate() {
    const dateInput = $("bk-date");
    if (dateInput) {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, "0");
      const dd = String(today.getDate()).padStart(2, "0");
      dateInput.min = yyyy + "-" + mm + "-" + dd;
      dateInput.value = yyyy + "-" + mm + "-" + dd;
    }
  }

  function makeBookingRef() {
    return "FG-" + String(Date.now()).slice(-6);
  }

  function bindBooking() {
    els.bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!els.bookingForm.checkValidity()) { els.bookingForm.reportValidity(); return; }

      const f = els.bookingForm.elements;
      const date = f.date.value;
      const time = f.time.value;
      const party = f.party.value;
      const name = f.name.value.trim();
      const phone = f.phone.value.trim();
      const email = f.email.value.trim();
      const notes = f.notes.value.trim();

      if (!date || !time) { showMsg(els.bookingMsg, "Please choose a date and time.", "error"); return; }

      const ref = makeBookingRef();
      const booking = { ref, date, time, party, name, phone, email, notes, created: new Date().toISOString() };
      bookings.push(booking);
      save(BOOKING_KEY, bookings);

      // Build WhatsApp booking message
      const prettyDate = formatDate(date);
      const lines = [
        "*Table Booking — Our Flame Grill*", "",
        "*Reference:* " + ref,
        "*Name:* " + escText(name),
        "*Phone:* " + escText(phone),
        (email ? "*Email:* " + escText(email) : ""),
        "*Date:* " + prettyDate,
        "*Time:* " + escText(time),
        "*Party Size:* " + escText(party),
        (notes ? "*Special Requests:* " + escText(notes) : ""),
        "", "Please confirm our table. Thank you!",
      ].filter(Boolean);

      const btn = els.bookingForm.querySelector('[type="submit"]');
      const orig = btn.innerHTML;
      btn.innerHTML = "Sending…"; btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = orig; btn.disabled = false;
        els.bookingRef.textContent = "REF: " + ref;
        els.bookingFormWrap.style.display = "none";
        els.bookingConfirm.classList.add("show");
        window.open("https://wa.me/" + WA_NUMBER + "?text=" + lines.join("%0A"), "_blank");
        showToast("Booking sent via WhatsApp — ref " + ref);
      }, 600);
    });

    els.bookingAnother.addEventListener("click", () => {
      els.bookingForm.reset();
      setMinDate();
      els.bookingConfirm.classList.remove("show");
      els.bookingFormWrap.style.display = "block";
    });
  }

  function formatDate(iso) {
    const parts = iso.split("-");
    const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return d.toLocaleDateString("en-ZA", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  }

  /* ---------------- Testimonials ---------------- */
  function bindTestimonials() {
    const track = document.querySelector(".testi-track");
    if (!track) return;
    const cards = Array.from(track.children);
    const prev = document.querySelector(".testi-prev");
    const next = document.querySelector(".testi-next");
    let index = 0;

    // Show exactly one card at a time — no gap/transform misalignment.
    function show(i) {
      index = (i + cards.length) % cards.length;
      cards.forEach((c, n) => {
        const active = n === index;
        c.style.display = active ? "block" : "none";
        c.setAttribute("aria-hidden", active ? "false" : "true");
        c.classList.remove("showing");
        if (active) {
          // restart the fade animation
          void c.offsetWidth;
          c.classList.add("showing");
        }
      });
    }

    show(0);
    prev.addEventListener("click", () => show(index - 1));
    next.addEventListener("click", () => show(index + 1));
    setInterval(() => show(index + 1), 6000);

    let startX = 0;
    track.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener("touchend", (e) => {
      const endX = e.changedTouches[0].clientX;
      if (startX - endX > 50) show(index + 1);
      if (endX - startX > 50) show(index - 1);
    }, { passive: true });
  }

  /* ---------------- Smooth scroll ---------------- */
  function bindSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const href = anchor.getAttribute("href");
        if (href.length > 1 && document.querySelector(href)) {
          e.preventDefault();
          document.querySelector(href).scrollIntoView({ behavior: "smooth", block: "start" });
          closeMobileMenu();
        }
      });
    });
  }

  /* ---------------- Utils ---------------- */
  function esc(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }
  function escText(text) {
    return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.hidden = false;
    requestAnimationFrame(() => els.toast.classList.add("show"));
    setTimeout(() => {
      els.toast.classList.remove("show");
      setTimeout(() => { els.toast.hidden = true; }, 350);
    }, 3000);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
