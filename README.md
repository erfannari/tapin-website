# Tapin

**Logistics infrastructure for online stores.**

Register an order once. Tapin picks the route, prints the label, and tracks the parcel to the door.

[tapin.ir](https://tapin.ir) · [Panel](https://my.tapin.ir/) · [API docs](https://docs.tapin.ir/)

---

تاپین زیرساخت ارسال فروشگاه‌های آنلاین است: ثبت سفارش، اتصال به شرکت‌های حمل، لیبل، رهگیری و مالی — در یک پنل.

---

## The business

Tapin is a **logistics integration platform** for merchants in Iran. Stores should not run a separate workflow for every carrier. They register a shipment once; Tapin connects that order to the national shipping network.

The product is built by **MAD Intelligent Commerce Development** (شرکت توسعه تجارت هوشمند ماد). It started with doorstep book delivery and became the shipping hub for online businesses: quotes, barcodes, pickup, tracking, and finance without a large in-house logistics team.

### The problem

As order volume grows, so do carriers, invoices, tracking messages, and settlement. Those pieces usually live in different tools. Tapin puts them in one flow.

### How it works

1. The store (or ERP / plugin) registers the order.
2. Tapin quotes postage and chooses a route on the carrier network.
3. A print-ready label and barcode are issued.
4. The parcel is handed to the carrier (Iran Post, Tipax, intra-city, rail, lockers, and others).
5. Status and tracking stay visible until delivery — and finance stays in the same panel.

### Who it is for

| Audience | What Tapin does |
| --- | --- |
| **Online stores** | Auto-register, compare carriers, print labels in one panel |
| **Instagram / social sellers** | Manual or bulk register, invoices, SMS tracking |
| **Marketplaces** | Multi-seller, multi-origin shipping (e.g. Dokan sub-panels) |
| **Developers** | One API for quotes, register, labels, status, and tracking |
| **Carriers** | Reach stores without asking them to install a second shipping app |

### Product

The **Tapin panel** is the daily workspace:

- **Orders** — register, filter, and see every shipment
- **Tracking** — every stop from register to delivery
- **Finance** — shipping cost, tax, and totals
- **Labels** — print-ready labels and invoices with the parcel barcode

Subscription is annual and covers the panel (quotes, barcodes, support, dashboard, carrier connections). Live postage follows the **carrier tariff** (for example Iran Post), not a hidden Tapin markup in this site’s sample calculator.

### Network

Carriers include **Iran Post**, **Tipax**, **AloPeyk** (intra-city), and **Ghatarbar** (rail).

Integrations include **WooCommerce**, **Dokan**, **Basalam**, Telegram, and a single **API** for custom stores, ERP, and WMS.

Public scale on the site: **53K+** active businesses, **36M+** orders shipped, **27+** connections. The WordPress plugin is rated **4.6+**; Tapin is **rank 1** with Iran Post.

---

## This repository

This repo is the **public marketing website** for Tapin: home, solutions, features, integrations, developers, pricing, tracking UI, about, FAQ, contact, and journal.

It is a front-end presentation of the product. The live operations panel is [my.tapin.ir](https://my.tapin.ir/). Tracking search and consult forms on this site are **UI samples** and are not wired to production APIs.

### Stack

- [Nuxt 4](https://nuxt.com/) + Vue 3 + TypeScript
- Sass
- [@nuxtjs/i18n](https://i18n.nuxtjs.org/) — Persian (default, RTL) and English
- WebGL for the home hub / field effects
- Lenis for smooth scroll

Default locale is **Farsi**. English lives under `/en`.

### Pages

| Route | Purpose |
| --- | --- |
| `/` | Home — story, panel mock, carriers, tracking, API, FAQ |
| `/solutions` | Shipping solutions |
| `/features` | Panel features |
| `/integrations` | Store builders, marketplaces, ERP, API |
| `/developers` | API overview |
| `/pricing` | Subscription model |
| `/tracking` | Tracking UI sample |
| `/about` | Company story |
| `/faq` | FAQ |
| `/contact` | Consult form (demo) |
| `/blog` | Journal |

### Run locally

Requires Node.js 20+ and [pnpm](https://pnpm.io/).

```bash
pnpm install
pnpm dev
```

App: [http://localhost:3000](http://localhost:3000)

```bash
pnpm build      # production build
pnpm preview    # serve the build
pnpm generate   # static generate (prerenders `/` and `/en`)
pnpm typecheck
```

### Project layout

```
app/
  pages/          routes
  components/     home, product mocks, layout, WebGL
  data/           copy, carriers, integrations, use cases
  assets/styles/  design tokens and base CSS
i18n/locales/     fa.json, en.json
public/           logos and static assets
nuxt.config.ts
```

Live site URL in config: `https://tapin.ir`.

---

## Company

**شرکت توسعه تجارت هوشمند ماد**  
No. 10, Bazmeh Alley, N. Jamalzadeh St., Azadi St., Tehran  
Phone: 021-92127 (09:00–16:30)  
Email: [info@tapin.ir](mailto:info@tapin.ir)

---

## License

Private. All rights reserved by MAD Intelligent Commerce Development.
