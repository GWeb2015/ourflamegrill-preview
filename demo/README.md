# Stage 2 Preview — Staff Portal

**This is a sales demo, not a live product.** It is intentionally kept in a separate
`demo/` folder and is not linked from the public site.

## What it demonstrates

- **Central booking list** — every reservation in one place, searchable/filterable by
  status and date, with a month calendar and status tracking (Pending → Confirmed →
  Completed / Cancelled).
- **Menu & Prices** — edit any product name, price, description, category and badge
  inline. Add new products or delete existing ones.
- **Specials** — edit or add weekly specials and their prices.
- **Picture Library** — manage the images used for products and specials, add by URL
  or a small local upload.
- **Settings** — shop name, phone, email, address and opening hours.
- **Preview site button** — shows the current edits as the customer would see them.

## Demo login

| | |
|---|---|
| Username | `admin` |
| Password | `demo1234` |

Open `demo/login.html` in a browser.

## Important notes for the pitch

- All data is **sample data** stored in the browser's `localStorage`. Nothing is sent
  anywhere and no real customer details are used.
- Changes survive a refresh in that browser only. "Reset demo data" restores the
  original samples.
- In the **live Stage 2**, the booking list would be populated from the public
  website's booking form into a real database, with automatic email/WhatsApp
  confirmations and staff logins. The menu/specials editors would write to the same
  data source the public site reads from.
- Do not hand over this folder or its credentials as part of the Stage 1 package.
  Present it as a **preview of the upgrade**, price it separately, and keep the demo
  on a separate URL from the client's live site.
