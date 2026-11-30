/* Stage 2 Preview — Staff Portal logic (localStorage demo, no backend) */
(function () {
  "use strict";

  const SESSION_KEY = "fg_demo_session";
  const DATA_KEY = "fg_demo_data";
  const USER = "admin";
  const PASS = "demo1234";

  const IMG_BASE = "assets/images/";
  const CATEGORIES = ["Flame Grill", "Flame-Grilled Burgers", "All-Day Breakfast", "Sides & Drinks"];

  function $(id) { return document.getElementById(id); }
  function uid() { return String(Date.now()) + Math.random().toString(36).slice(2, 6); }
  function money(n) { return "R" + Number(n).toFixed(2); }
  function esc(s) {
    const d = document.createElement("div"); d.textContent = s == null ? "" : s; return d.innerHTML;
  }
  function todayISO() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function addDays(n) {
    const d = new Date(); d.setDate(d.getDate() + n);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function prettyDate(iso) {
    if (!iso) return "";
    const p = iso.split("-");
    const d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    return d.toLocaleDateString("en-ZA", { day: "numeric", month: "short" });
  }

  /* ---------- Seed data ---------- */
  function seed() {
    const MRD = "assets/images/mrd/";
    const products = [
      { id: "p1", name: "Beef Burger", price: 95, category: "Classic Burgers", desc: "Flame-grilled beef burger with lettuce and tomato.", image: MRD + "beef-burger.png", tag: "MOST ORDERED" },
      { id: "p2", name: "Crumbed Chicken Burger", price: 95, category: "Classic Burgers", desc: "Crumbed chicken burger with lettuce and mayo.", image: MRD + "crumbed-chicken-burger.png", tag: "" },
      { id: "p3", name: "Double Beef Burger", price: 135, category: "Classic Burgers", desc: "Double beef patty burger.", image: MRD + "double-beef-burger.png", tag: "" },
      { id: "p4", name: "Veggie Burger", price: 99, category: "Classic Burgers", desc: "Vegetarian burger.", image: MRD + "veggie-burger.png", tag: "" },
      { id: "p5", name: "Howzit Gourmet Burger", price: 120, category: "Gourmet Burgers", desc: "Crumbed Chicken Breast, Cheese, Hashbrown & 1000 Island Sauce", image: MRD + "howzit-gourmet-burger.png", tag: "MOST ORDERED" },
      { id: "p6", name: "Van Special Gourmet Burger", price: 150, category: "Gourmet Burgers", desc: "Beef Patty, Bacon, Avo & Feta", image: MRD + "van-special-gourmet-burger.png", tag: "MOST ORDERED" },
      { id: "p7", name: "Dagwood Gourmet Burger", price: 130, category: "Gourmet Burgers", desc: "Beef Patty, Cheese, Bacon & fried Egg", image: MRD + "dagwood-gourmet-burger.png", tag: "" },
      { id: "p8", name: "Lekker Gourmet Burger", price: 220, category: "Gourmet Burgers", desc: "Fillet Steak, Beef Patty, Bacon, Cheese & Choice of Sauce", image: MRD + "lekker-gourmet-burger.png", tag: "" },
      { id: "p9", name: "1/2 Flame-Grilled Chicken & Hand Cut Chips", price: 165, category: "Flame Grilled Chicken", desc: "Half chicken flame-grilled with hand cut chips.", image: MRD + "half-chicken.png", tag: "" },
      { id: "p10", name: "400g BBQ Pork Ribs & Hand Cut Chips", price: 240, category: "Ribs", desc: "BBQ pork ribs with hand cut chips.", image: MRD + "ribs.png", tag: "" },
      { id: "p11", name: "Crumbed Chicken Gatsby", price: 150, category: "Gatsbys", desc: "Loaded Gatsby with crumbed chicken.", image: MRD + "crumbed-chicken-gatsby.png", tag: "MOST ORDERED" },
      { id: "p12", name: "Hake & Chips", price: 145, category: "Seafood", desc: "Fresh hake with hand cut chips.", image: MRD + "hake-chips.png", tag: "" },
      { id: "p13", name: "Regular Hand Cut Chips", price: 60, category: "Sides", desc: "Crispy hand cut chips.", image: MRD + "regular-chips.png", tag: "" },
      { id: "p14", name: "Coleslaw Small", price: 40, category: "Sides", desc: "Fresh creamy coleslaw.", image: MRD + "coleslaw.png", tag: "" },
      { id: "p15", name: "Chocolate Milkshake 500ml", price: 55, category: "Milkshake", desc: "Thick and creamy chocolate milkshake.", image: MRD + "chocolate-milkshake.png", tag: "MOST ORDERED" },
    ];
    const specials = [
      { id: "s1", name: "Howzit Gourmet Burger", price: 120, desc: "Crumbed chicken, cheese, hashbrown & 1000 Island sauce.", image: MRD + "howzit-gourmet-burger.png", tag: "MOST ORDERED" },
      { id: "s2", name: "Van Special Gourmet Burger", price: 150, desc: "Beef patty, bacon, avo & feta.", image: MRD + "van-special-gourmet-burger.png", tag: "MOST ORDERED" },
      { id: "s3", name: "Chocolate Milkshake 500ml", price: 55, desc: "Our most-ordered milkshake.", image: MRD + "chocolate-milkshake.png", tag: "FAVOURITE" },
    ];
    const bookings = [
      { id: "b1", ref: "FG-104821", name: "Thandi Mokoena", phone: "082 456 1122", email: "thandi@example.com", date: todayISO(), time: "18:30", party: "4", notes: "Window table please", status: "Confirmed" },
      { id: "b2", ref: "FG-104822", name: "Jaco Petersen", phone: "021 782 9001", email: "", date: todayISO(), time: "19:00", party: "2", notes: "", status: "Pending" },
      { id: "b3", ref: "FG-104823", name: "Leila Samuels", phone: "083 200 4455", email: "leila@example.com", date: addDays(1), time: "12:30", party: "6", notes: "Birthday — cake at 13:00", status: "Confirmed" },
      { id: "b4", ref: "FG-104824", name: "Mark Dlamini", phone: "071 334 8890", email: "", date: addDays(2), time: "13:00", party: "3", notes: "", status: "Pending" },
      { id: "b5", ref: "FG-104825", name: "Sarie van der Merwe", phone: "021 555 0134", email: "sarie@example.com", date: addDays(3), time: "18:00", party: "8", notes: "High chair needed", status: "Confirmed" },
      { id: "b6", ref: "FG-104826", name: "Ryan Adams", phone: "076 111 2233", email: "", date: addDays(5), time: "19:30", party: "2", notes: "", status: "Pending" },
      { id: "b7", ref: "FG-104827", name: "Nomsa Zulu", phone: "084 222 7788", email: "", date: addDays(-2), time: "12:00", party: "4", notes: "", status: "Completed" },
    ];
    const media = [
      { id: "m1", name: "beef-burger.png", url: MRD + "beef-burger.png" },
      { id: "m2", name: "crumbed-chicken-burger.png", url: MRD + "crumbed-chicken-burger.png" },
      { id: "m3", name: "double-beef-burger.png", url: MRD + "double-beef-burger.png" },
      { id: "m4", name: "veggie-burger.png", url: MRD + "veggie-burger.png" },
      { id: "m5", name: "howzit-gourmet-burger.png", url: MRD + "howzit-gourmet-burger.png" },
      { id: "m6", name: "van-special-gourmet-burger.png", url: MRD + "van-special-gourmet-burger.png" },
      { id: "m7", name: "dagwood-gourmet-burger.png", url: MRD + "dagwood-gourmet-burger.png" },
      { id: "m8", name: "half-chicken.png", url: MRD + "half-chicken.png" },
      { id: "m9", name: "ribs.png", url: MRD + "ribs.png" },
      { id: "m10", name: "crumbed-chicken-gatsby.png", url: MRD + "crumbed-chicken-gatsby.png" },
      { id: "m11", name: "hake-chips.png", url: MRD + "hake-chips.png" },
      { id: "m12", name: "regular-chips.png", url: MRD + "regular-chips.png" },
      { id: "m13", name: "coleslaw.png", url: MRD + "coleslaw.png" },
      { id: "m14", name: "chocolate-milkshake.png", url: MRD + "chocolate-milkshake.png" },
    ];
    const settings = {
      name: "Our Flame Grill", phone: "+27 21 879 2691",
      email: "info@ourflamegrill.com",
      hours: "Fish Hoek: Mon–Sat 12:00–20:30 · Meadowridge: Mon–Sun 09:00–21:00",
      address: "146B Main Road, Fish Hoek, Cape Town 7974",
    };
    return { products, specials, bookings, media, settings };
  }

  function loadData() {
    try {
      const raw = localStorage.getItem(DATA_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    const d = seed();
    localStorage.setItem(DATA_KEY, JSON.stringify(d));
    return d;
  }
  let data = loadData();
  function saveData() {
    try { localStorage.setItem(DATA_KEY, JSON.stringify(data)); } catch (e) { toast("Storage full — try a smaller image"); }
  }

  /* ---------- Toast ---------- */
  function toast(msg) {
    const el = $("admin-toast");
    if (!el) return;
    el.textContent = msg; el.hidden = false;
    requestAnimationFrame(() => el.classList.add("show"));
    setTimeout(() => { el.classList.remove("show"); setTimeout(() => { el.hidden = true; }, 300); }, 2600);
  }

  /* ---------- Auth ---------- */
  function isLoggedIn() {
    try { return localStorage.getItem(SESSION_KEY) === "1"; } catch (e) { return false; }
  }

  function initLogin() {
    const form = $("login-form");
    if (!form) return;
    if (isLoggedIn()) { location.href = "admin.html"; return; }
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const u = form.elements.username.value.trim();
      const p = form.elements.password.value;
      const err = $("login-error");
      if (u === USER && p === PASS) {
        localStorage.setItem(SESSION_KEY, "1");
        location.href = "admin.html";
      } else {
        err.textContent = "Incorrect username or password. Use the demo credentials below.";
        err.hidden = false;
      }
    });
  }

  function initAdminAuth() {
    if (!isLoggedIn()) { location.href = "login.html"; return false; }
    return true;
  }

  /* ---------- Navigation ---------- */
  const TITLES = {
    dashboard: ["Dashboard", "Overview of today at Our Flame Grill"],
    bookings: ["Bookings", "Manage reservations and their status"],
    products: ["Menu & Prices", "Edit items, change prices and add new products"],
    specials: ["Weekly Specials", "Feature deals on the public site"],
    media: ["Picture Library", "Manage images used across the site"],
    settings: ["Settings", "Shop details used across the site"],
  };

  function goSection(name) {
    document.querySelectorAll(".side-link").forEach((b) => b.classList.toggle("active", b.dataset.section === name));
    document.querySelectorAll(".admin-section").forEach((s) => s.classList.toggle("active", s.id === "section-" + name));
    const t = TITLES[name] || ["Dashboard", ""];
    $("page-title").textContent = t[0];
    $("page-sub").textContent = t[1];
    $("sidebar").classList.remove("open");
    if (name === "bookings") renderCalendar();
  }

  /* ---------- Dashboard ---------- */
  function renderDashboard() {
    const today = todayISO();
    const weekEnd = addDays(7);
    const week = data.bookings.filter((b) => b.date >= today && b.date <= weekEnd && b.status !== "Cancelled").length;
    const pending = data.bookings.filter((b) => b.status === "Pending").length;
    const todays = data.bookings.filter((b) => b.date === today && b.status !== "Cancelled").length;
    $("stat-week").textContent = week;
    $("stat-pending").textContent = pending;
    $("stat-today").textContent = todays;
    $("stat-today-date").textContent = prettyDate(today);
    $("stat-products").textContent = data.products.length;
    $("stat-specials").textContent = data.specials.length + " specials";
    $("nav-bookings-badge").textContent = pending;

    const upcoming = data.bookings
      .filter((b) => b.date >= today && b.status !== "Cancelled")
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
      .slice(0, 5);

    $("dash-bookings-table").innerHTML =
      "<thead><tr><th>Date</th><th>Time</th><th>Name</th><th>Party</th><th>Status</th></tr></thead><tbody>" +
      (upcoming.length ? upcoming.map((b) =>
        "<tr><td>" + esc(prettyDate(b.date)) + "</td><td>" + esc(b.time) + "</td><td>" + esc(b.name) +
        "</td><td>" + esc(b.party) + "</td><td><span class='status-" + esc(b.status) + "'>" + esc(b.status) + "</span></td></tr>"
      ).join("") : "<tr><td colspan='5' class='empty-row'>No upcoming bookings</td></tr>") +
      "</tbody>";
  }

  /* ---------- Bookings ---------- */
  let calDate = new Date();
  let calFilterDate = null;

  function renderCalendar() {
    const year = calDate.getFullYear();
    const month = calDate.getMonth();
    $("cal-title").textContent = calDate.toLocaleDateString("en-ZA", { month: "long", year: "numeric" });
    const grid = $("calendar-grid");
    let html = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => "<div class='cal-weekday'>" + d + "</div>").join("");

    const first = new Date(year, month, 1).getDay();
    const days = new Date(year, month + 1, 0).getDate();
    for (let i = 0; i < first; i++) html += "<div class='cal-cell empty'></div>";

    for (let day = 1; day <= days; day++) {
      const iso = year + "-" + String(month + 1).padStart(2, "0") + "-" + String(day).padStart(2, "0");
      const count = data.bookings.filter((b) => b.date === iso && b.status !== "Cancelled").length;
      const classes = ["cal-cell"];
      if (iso === todayISO()) classes.push("today");
      if (iso === calFilterDate) classes.push("selected");
      html += "<div class='" + classes.join(" ") + "' data-date='" + iso + "'>" + day + (count ? "<span class='dot'></span>" : "") + "</div>";
    }
    grid.innerHTML = html;

    grid.querySelectorAll(".cal-cell[data-date]").forEach((cell) => {
      cell.addEventListener("click", () => {
        calFilterDate = calFilterDate === cell.dataset.date ? null : cell.dataset.date;
        $("bookings-heading").textContent = calFilterDate ? "Bookings for " + prettyDate(calFilterDate) : "All bookings";
        renderCalendar(); renderBookings();
      });
    });
  }

  function renderBookings() {
    const statusFilter = $("booking-filter").value;
    let rows = data.bookings.slice();
    if (calFilterDate) rows = rows.filter((b) => b.date === calFilterDate);
    if (statusFilter !== "all") rows = rows.filter((b) => b.status === statusFilter);
    rows.sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));

    let html = "<thead><tr><th>Ref</th><th>Date &amp; time</th><th>Name</th><th>Party</th><th>Contact</th><th>Status</th><th></th></tr></thead><tbody>";
    if (!rows.length) html += "<tr><td colspan='7' class='empty-row'>No bookings found</td></tr>";
    rows.forEach((b) => {
      html += "<tr>" +
        "<td><strong>" + esc(b.ref) + "</strong></td>" +
        "<td>" + esc(prettyDate(b.date)) + " &middot; " + esc(b.time) + "</td>" +
        "<td>" + esc(b.name) + "</td>" +
        "<td>" + esc(b.party) + "</td>" +
        "<td>" + esc(b.phone) + (b.notes ? "<br><small>" + esc(b.notes) + "</small>" : "") + "</td>" +
        "<td><select class='status status-" + esc(b.status) + "' data-id='" + b.id + "'>" +
        ["Pending", "Confirmed", "Completed", "Cancelled"].map((s) => "<option" + (s === b.status ? " selected" : "") + ">" + s + "</option>").join("") +
        "</select></td>" +
        "<td class='row-actions'><button class='mini-btn' data-edit='" + b.id + "'>Edit</button><button class='mini-btn danger' data-del='" + b.id + "'>Del</button></td>" +
        "</tr>";
    });
    $("bookings-table").innerHTML = html + "</tbody>";
  }

  /* ---------- Generic modal form ---------- */
  function openForm(title, html, onSubmit) {
    $("edit-modal-title").textContent = title;
    $("edit-form").innerHTML = html +
      "<div class='form-actions'><button type='button' class='btn-outline' id='form-cancel'>Cancel</button><button type='submit' class='btn-primary'>Save</button></div>";
    $("edit-modal").hidden = false;
    $("form-cancel").onclick = closeModal;
    $("edit-form").onsubmit = (e) => { e.preventDefault(); onSubmit(e); };
  }
  function closeModal() { $("edit-modal").hidden = true; }

  function imageField(selected) {
    const options = "<option value=''>— Choose from library —</option>" +
      data.media.map((m) => "<option value='" + esc(m.url) + "'" + (m.url === selected ? " selected" : "") + ">" + esc(m.name) + "</option>").join("");
    return "<div class='field'><label>Picture from library</label><select id='f-image-select'>" + options + "</select></div>" +
      "<div class='field'><label>Or paste an image URL</label><input type='text' id='f-image-url' placeholder='https://... or assets/images/...' value='" + (selected && selected.indexOf("../") !== 0 ? esc(selected) : "") + "' /></div>";
  }
  function chosenImage() {
    const url = $("f-image-url").value.trim();
    const sel = $("f-image-select").value;
    return url || sel || IMG_BASE + "burger-bbq.jpg";
  }

  /* ---------- Products ---------- */
  function renderProducts() {
    let html = "<thead><tr><th style='width:60px'></th><th>Name</th><th>Price</th><th>Category</th><th>Description</th><th>Tag</th><th></th></tr></thead><tbody>";
    data.products.forEach((p) => {
      html += "<tr>" +
        "<td><img class='thumb' src='" + esc(p.image) + "' alt='' /></td>" +
        "<td><input class='inline' data-table='products' data-id='" + p.id + "' data-field='name' value='" + esc(p.name) + "' /></td>" +
        "<td><input class='inline' data-table='products' data-id='" + p.id + "' data-field='price' type='number' step='0.5' value='" + p.price + "' /></td>" +
        "<td><input class='inline' data-table='products' data-id='" + p.id + "' data-field='category' value='" + esc(p.category) + "' /></td>" +
        "<td><input class='inline' data-table='products' data-id='" + p.id + "' data-field='desc' value='" + esc(p.desc) + "' /></td>" +
        "<td><input class='inline' data-table='products' data-id='" + p.id + "' data-field='tag' value='" + esc(p.tag || "") + "' /></td>" +
        "<td class='row-actions'><button class='mini-btn' data-edit-product='" + p.id + "'>Picture</button><button class='mini-btn danger' data-del-product='" + p.id + "'>Del</button></td>" +
        "</tr>";
    });
    $("products-table").innerHTML = html + "</tbody>";
  }

  function productForm(p) {
    const isNew = !p;
    p = p || { name: "", price: "", category: CATEGORIES[0], desc: "", tag: "", image: "" };
    openForm(isNew ? "Add new product" : "Edit picture & details",
      "<div class='field'><label>Product name *</label><input id='f-name' value='" + esc(p.name) + "' required /></div>" +
      "<div class='field'><label>Price (R) *</label><input id='f-price' type='number' step='0.5' value='" + p.price + "' required /></div>" +
      "<div class='field'><label>Category</label><select id='f-category'>" + CATEGORIES.map((c) => "<option" + (c === p.category ? " selected" : "") + ">" + c + "</option>").join("") + "</select></div>" +
      "<div class='field'><label>Description</label><textarea id='f-desc' rows='3'>" + esc(p.desc) + "</textarea></div>" +
      "<div class='field'><label>Badge / tag</label><input id='f-tag' value='" + esc(p.tag || "") + "' placeholder='BEST SELLER' /></div>" +
      imageField(p.image),
      () => {
        const name = $("f-name").value.trim();
        const price = parseFloat($("f-price").value);
        if (!name || isNaN(price)) { toast("Name and price are required"); return; }
        const obj = {
          id: isNew ? uid() : p.id, name, price,
          category: $("f-category").value, desc: $("f-desc").value.trim(),
          tag: $("f-tag").value.trim(), image: chosenImage(),
        };
        if (isNew) data.products.push(obj);
        else Object.assign(p, obj);
        saveData(); closeModal(); renderProducts(); renderDashboard();
        toast(isNew ? "Product added" : "Product updated");
      });
  }

  /* ---------- Specials ---------- */
  function renderSpecials() {
    let html = "<thead><tr><th style='width:60px'></th><th>Name</th><th>Price</th><th>Description</th><th>Tag</th><th></th></tr></thead><tbody>";
    data.specials.forEach((s) => {
      html += "<tr>" +
        "<td><img class='thumb' src='" + esc(s.image) + "' alt='' /></td>" +
        "<td><input class='inline' data-table='specials' data-id='" + s.id + "' data-field='name' value='" + esc(s.name) + "' /></td>" +
        "<td><input class='inline' data-table='specials' data-id='" + s.id + "' data-field='price' type='number' step='0.5' value='" + s.price + "' /></td>" +
        "<td><input class='inline' data-table='specials' data-id='" + s.id + "' data-field='desc' value='" + esc(s.desc) + "' /></td>" +
        "<td><input class='inline' data-table='specials' data-id='" + s.id + "' data-field='tag' value='" + esc(s.tag || "") + "' /></td>" +
        "<td class='row-actions'><button class='mini-btn' data-edit-special='" + s.id + "'>Picture</button><button class='mini-btn danger' data-del-special='" + s.id + "'>Del</button></td>" +
        "</tr>";
    });
    $("specials-table").innerHTML = html + "</tbody>";
  }

  function specialForm(s) {
    const isNew = !s;
    s = s || { name: "", price: "", desc: "", tag: "", image: "" };
    openForm(isNew ? "Add new special" : "Edit special",
      "<div class='field'><label>Special name *</label><input id='f-name' value='" + esc(s.name) + "' required /></div>" +
      "<div class='field'><label>Price (R) *</label><input id='f-price' type='number' step='0.5' value='" + s.price + "' required /></div>" +
      "<div class='field'><label>Description</label><textarea id='f-desc' rows='3'>" + esc(s.desc) + "</textarea></div>" +
      "<div class='field'><label>Tag</label><input id='f-tag' value='" + esc(s.tag || "") + "' placeholder='NEW' /></div>" +
      imageField(s.image),
      () => {
        const name = $("f-name").value.trim();
        const price = parseFloat($("f-price").value);
        if (!name || isNaN(price)) { toast("Name and price are required"); return; }
        const obj = { id: isNew ? uid() : s.id, name, price, desc: $("f-desc").value.trim(), tag: $("f-tag").value.trim(), image: chosenImage() };
        if (isNew) data.specials.push(obj); else Object.assign(s, obj);
        saveData(); closeModal(); renderSpecials(); renderDashboard();
        toast(isNew ? "Special added" : "Special updated");
      });
  }

  /* ---------- Media ---------- */
  function renderMedia() {
    $("media-grid").innerHTML = data.media.map((m) =>
      "<div class='media-item'><img src='" + esc(m.url) + "' alt='" + esc(m.name) + "' />" +
      "<div class='media-info'><span title='" + esc(m.url) + "'>" + esc(m.name) + "</span>" +
      "<button class='mini-btn danger' data-del-media='" + m.id + "'>Del</button></div></div>"
    ).join("") || "<p style='padding:18px;color:#7d7280'>No pictures yet.</p>";
  }

  function mediaForm() {
    openForm("Add a picture",
      "<div class='field'><label>Picture name</label><input id='f-name' placeholder='e.g. New burger' /></div>" +
      "<div class='field'><label>Image URL</label><input id='f-url' placeholder='https://... or assets/images/...' /></div>" +
      "<div class='field'><label>Or upload a small image (demo)</label><input type='file' id='f-file' accept='image/*' /><small style='color:#7d7280'>Max 150 KB — saved in this browser only</small></div>",
      () => {
        const name = $("f-name").value.trim();
        const urlInput = $("f-url").value.trim();
        const file = $("f-file").files[0];
        const finish = (url) => {
          if (!url) { toast("Enter a URL or choose a file"); return; }
          data.media.push({ id: uid(), name: name || url.split("/").pop(), url });
          saveData(); closeModal(); renderMedia(); toast("Picture added");
        };
        if (file) {
          if (file.size > 150 * 1024) { toast("Image too large for this browser demo (max 150 KB)"); return; }
          const reader = new FileReader();
          reader.onload = () => finish(String(reader.result));
          reader.readAsDataURL(file);
        } else finish(urlInput);
      });
  }

  /* ---------- Settings ---------- */
  function fillSettings() {
    $("set-name").value = data.settings.name || "";
    $("set-phone").value = data.settings.phone || "";
    $("set-email").value = data.settings.email || "";
    $("set-hours").value = data.settings.hours || "";
    $("set-address").value = data.settings.address || "";
  }

  /* ---------- Storefront preview ---------- */
  function renderPreview() {
    const featured = data.specials.slice(0, 3);
    const menu = data.products.slice(0, 6);
    $("preview-body").innerHTML =
      "<p style='font-size:13px;color:#7d7280;margin-bottom:14px'>Live preview of your edits — this is what customers would see.</p>" +
      "<h3 style='font-family:Oswald, sans-serif;color:#4c1940;text-transform:uppercase;margin-bottom:10px'>This week's specials</h3>" +
      featured.map((s) => "<div class='preview-item'><img src='" + esc(s.image) + "' alt='' /><div><h4>" + esc(s.name) + "</h4><p>" + esc(s.desc) + "</p></div><strong>" + money(s.price) + "</strong></div>").join("") +
      "<h3 style='font-family:Oswald, sans-serif;color:#4c1940;text-transform:uppercase;margin:22px 0 10px'>Popular items</h3>" +
      menu.map((p) => "<div class='preview-item'><img src='" + esc(p.image) + "' alt='' /><div><h4>" + esc(p.name) + "</h4><p>" + esc(p.category) + "</p></div><strong>" + money(p.price) + "</strong></div>").join("");
    $("preview-modal").hidden = false;
  }

  /* ---------- Init admin ---------- */
  function initAdmin() {
    if (!initAdminAuth()) return;

    document.querySelectorAll(".side-link").forEach((b) => b.addEventListener("click", () => goSection(b.dataset.section)));
    document.querySelectorAll("[data-section]").forEach((b) => {
      if (!b.classList.contains("side-link")) b.addEventListener("click", () => goSection(b.dataset.section));
    });

    $("logout-btn").addEventListener("click", () => { localStorage.removeItem(SESSION_KEY); location.href = "login.html"; });
    $("sidebar-toggle").addEventListener("click", () => $("sidebar").classList.toggle("open"));

    $("reset-demo").addEventListener("click", () => {
      if (!confirm("Reset all demo data to the original sample values?")) return;
      data = seed(); saveData();
      renderDashboard(); renderBookings(); renderProducts(); renderSpecials(); renderMedia(); fillSettings(); renderCalendar();
      toast("Demo data reset");
    });

    $("cal-prev").addEventListener("click", () => { calDate.setMonth(calDate.getMonth() - 1); renderCalendar(); });
    $("cal-next").addEventListener("click", () => { calDate.setMonth(calDate.getMonth() + 1); renderCalendar(); });
    $("booking-filter").addEventListener("change", renderBookings);

    $("edit-modal-close").addEventListener("click", closeModal);
    $("edit-modal").addEventListener("click", (e) => { if (e.target === $("edit-modal")) closeModal(); });
    $("preview-close").addEventListener("click", () => { $("preview-modal").hidden = true; });
    $("preview-modal").addEventListener("click", (e) => { if (e.target === $("preview-modal")) $("preview-modal").hidden = true; });
    $("preview-site-btn").addEventListener("click", renderPreview);

    // Inline edits on products / specials
    [ $("products-table"), $("specials-table") ].forEach((table) => {
      table.addEventListener("change", (e) => {
        const input = e.target.closest("input[data-field]");
        if (!input) return;
        const list = input.dataset.table === "products" ? data.products : data.specials;
        const item = list.find((x) => x.id === input.dataset.id);
        if (!item) return;
        const field = input.dataset.field;
        item[field] = field === "price" ? parseFloat(input.value) || 0 : input.value;
        saveData(); renderDashboard(); toast("Saved");
      });
    });

    // Booking status / edit / delete
    $("bookings-table").addEventListener("change", (e) => {
      if (!e.target.classList.contains("status")) return;
      const b = data.bookings.find((x) => x.id === e.target.dataset.id);
      if (b) { b.status = e.target.value; e.target.className = "status status-" + b.status; saveData(); renderDashboard(); renderCalendar(); toast("Status updated"); }
    });
    $("bookings-table").addEventListener("click", (e) => {
      const edit = e.target.closest("[data-edit]");
      const del = e.target.closest("[data-del]");
      if (edit) bookingForm(data.bookings.find((x) => x.id === edit.dataset.edit));
      if (del) {
        data.bookings = data.bookings.filter((x) => x.id !== del.dataset.del);
        saveData(); renderBookings(); renderDashboard(); renderCalendar(); toast("Booking deleted");
      }
    });

    $("add-booking-btn").addEventListener("click", () => bookingForm(null));
    $("add-product-btn").addEventListener("click", () => productForm(null));
    $("add-special-btn").addEventListener("click", () => specialForm(null));
    $("add-media-btn").addEventListener("click", mediaForm);

    $("products-table").addEventListener("click", (e) => {
      const edit = e.target.closest("[data-edit-product]");
      const del = e.target.closest("[data-del-product]");
      if (edit) productForm(data.products.find((x) => x.id === edit.dataset.editProduct));
      if (del) { data.products = data.products.filter((x) => x.id !== del.dataset.delProduct); saveData(); renderProducts(); renderDashboard(); toast("Product deleted"); }
    });
    $("specials-table").addEventListener("click", (e) => {
      const edit = e.target.closest("[data-edit-special]");
      const del = e.target.closest("[data-del-special]");
      if (edit) specialForm(data.specials.find((x) => x.id === edit.dataset.editSpecial));
      if (del) { data.specials = data.specials.filter((x) => x.id !== del.dataset.delSpecial); saveData(); renderSpecials(); renderDashboard(); toast("Special deleted"); }
    });
    $("media-grid").addEventListener("click", (e) => {
      const del = e.target.closest("[data-del-media]");
      if (del) { data.media = data.media.filter((x) => x.id !== del.dataset.delMedia); saveData(); renderMedia(); toast("Picture removed"); }
    });

    $("settings-form").addEventListener("submit", (e) => {
      e.preventDefault();
      data.settings = {
        name: $("set-name").value, phone: $("set-phone").value, email: $("set-email").value,
        hours: $("set-hours").value, address: $("set-address").value,
      };
      saveData(); $("settings-saved").hidden = false; toast("Settings saved");
    });

    renderDashboard(); renderBookings(); renderProducts(); renderSpecials(); renderMedia(); fillSettings(); renderCalendar();
  }

  function bookingForm(b) {
    const isNew = !b;
    b = b || { name: "", phone: "", email: "", date: todayISO(), time: "18:00", party: "2", notes: "", status: "Pending" };
    openForm(isNew ? "Add booking" : "Edit booking",
      "<div class='field'><label>Name *</label><input id='f-name' value='" + esc(b.name) + "' required /></div>" +
      "<div class='field'><label>Phone *</label><input id='f-phone' value='" + esc(b.phone) + "' required /></div>" +
      "<div class='field'><label>Email</label><input id='f-email' type='email' value='" + esc(b.email) + "' /></div>" +
      "<div class='field'><label>Date *</label><input id='f-date' type='date' value='" + esc(b.date) + "' required /></div>" +
      "<div class='field'><label>Time *</label><input id='f-time' type='time' value='" + esc(b.time) + "' required /></div>" +
      "<div class='field'><label>Party size</label><select id='f-party'>" + ["1","2","3","4","5","6","7","8","9+"].map((n) => "<option" + (n === b.party ? " selected" : "") + ">" + n + "</option>").join("") + "</select></div>" +
      "<div class='field'><label>Status</label><select id='f-status'>" + ["Pending","Confirmed","Completed","Cancelled"].map((s) => "<option" + (s === b.status ? " selected" : "") + ">" + s + "</option>").join("") + "</select></div>" +
      "<div class='field'><label>Notes</label><textarea id='f-notes' rows='2'>" + esc(b.notes) + "</textarea></div>",
      () => {
        const name = $("f-name").value.trim();
        const phone = $("f-phone").value.trim();
        if (!name || !phone) { toast("Name and phone are required"); return; }
        const obj = {
          id: isNew ? uid() : b.id, ref: b.ref || "FG-" + String(Date.now()).slice(-6),
          name, phone, email: $("f-email").value.trim(), date: $("f-date").value,
          time: $("f-time").value, party: $("f-party").value, status: $("f-status").value,
          notes: $("f-notes").value.trim(),
        };
        if (isNew) data.bookings.push(obj); else Object.assign(b, obj);
        saveData(); closeModal(); renderBookings(); renderDashboard(); renderCalendar();
        toast(isNew ? "Booking added" : "Booking updated");
      });
  }

  if (document.body.classList.contains("login-page")) initLogin();
  if (document.body.classList.contains("admin-page")) initAdmin();
})();
