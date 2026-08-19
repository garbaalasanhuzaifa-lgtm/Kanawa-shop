# KANAWA SHOP — Stage 1

**Nigeria → Africa → The World**

A mobile-first, multi-vendor marketplace foundation, built as a real Progressive Web App (PWA) with React + Vite.

This is **Stage 1 only**: the project structure, Home page, navigation, and product/category UI, built on mock data — no backend, auth, or payments yet.

---

## How to run it

You need [Node.js](https://nodejs.org) version 18 or higher installed.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Then open the URL shown in your terminal (usually `http://localhost:5173`) in your browser. Resize the window, or open it on your phone using your computer's local IP address (also printed in the terminal, since `vite.config.js` has `host: true`), to see the mobile/tablet/desktop layouts.

### Building for production / installing as a PWA

```bash
npm run build
npm run preview
```

`npm run preview` serves the production build. Open it in Chrome on Android (or any PWA-capable mobile browser) and you'll see an "Install app" / "Add to Home Screen" prompt — that's the PWA manifest and service worker working. No Android Studio needed.

---

## Project folder structure

```
kanawa-shop/
├── index.html                  # HTML entry point, PWA meta tags, fonts
├── package.json
├── vite.config.js
├── .gitignore
├── README.md
├── public/
│   ├── manifest.json           # Web App Manifest (name, icons, theme color)
│   ├── sw.js                   # Service worker foundation (pass-through only)
│   ├── robots.txt
│   └── icons/                  # Generated app icons (192, 512, maskable, favicon)
└── src/
    ├── main.jsx                 # React entry point, registers service worker
    ├── App.jsx                  # App shell: Header + Home + BottomNav + Footer
    ├── config/
    │   └── app.config.js        # Brand constants + Stage 2+ feature flags
    ├── utils/
    │   ├── formatCurrency.js
    │   └── constants.js
    ├── data/                    # Mock data (Stage 1 only)
    │   ├── categories.js
    │   ├── products.js
    │   ├── sellers.js
    │   └── banners.js
    ├── services/                 # Promise-based data layer (swap-in point for a real API later)
    │   ├── categoryService.js
    │   ├── productService.js
    │   └── sellerService.js
    ├── styles/
    │   ├── variables.css         # Design tokens (color, type, spacing)
    │   └── index.css             # Global base styles + responsive grid helpers
    ├── components/
    │   ├── icons/
    │   │   └── Icons.jsx         # Inline SVG icon set + KANAWA logo mark
    │   ├── ui/                   # Reusable, presentation-only building blocks
    │   │   ├── Button.jsx / .css
    │   │   ├── SearchBar.jsx / .css
    │   │   ├── LocationSelector.jsx / .css
    │   │   ├── ProductCard.jsx / .css
    │   │   ├── CategoryPill.jsx / .css
    │   │   ├── SellerCard.jsx / .css
    │   │   ├── SectionHeader.jsx / .css
    │   │   └── PromoBanner.jsx / .css
    │   └── layout/                # Structural shell
    │       ├── Header.jsx / .css
    │       ├── BottomNav.jsx / .css
    │       └── Footer.jsx / .css
    └── pages/
        └── Home.jsx / .css        # Assembles all sections using the service layer
```

---

## What has been completed (Stage 1)

- Full component-based project structure — UI, layout, pages, data, services, utils, config, and assets are all separated into their own folders. Nothing is dumped into one giant file.
- Mobile-first Home page with: logo, search bar, location selector, cart/account icons, categories grid, promotional banner, featured products, popular products, seller section, recommended products, and a mobile bottom navigation bar.
- Fully responsive layout: single-column stacked mobile view, a wider grid on tablet, and a full desktop layout with a footer replacing the bottom nav.
- Real PWA foundation: a valid `manifest.json` with generated icons, a registered service worker, and correct meta tags — installable once served over `https` (or `localhost`) in production.
- Brand system: Green (`#1B6B4A`) + Orange (`#F2762E`) on a warm sand background, with a custom "woven K" logo mark used as the signature visual element.
- Clean mock data for categories, products, sellers, and a promo banner — all routed through a Promise-based service layer so real API calls can replace it later without touching any component.
- Feature flags in `app.config.js` already list every Stage 2+ system (auth, cart, orders, payments, dashboards, notifications, reviews, delivery, multi-country) so future work has an obvious place to plug in.

## What Stage 1 intentionally does NOT include

- No real authentication, backend, database, or payments.
- No routing — this is a single Home page (the App shell is already structured so a router slots in cleanly later).
- Cart, account, and category taps are visual only; they don't yet navigate or store state.

## What will be built in Stage 2

- Routing between pages (product detail, category listing, seller storefront, cart, checkout).
- Authentication (sign up / log in) for buyers and sellers.
- A real product and cart data layer (replacing the mock service layer's internals only).
- Seller onboarding and a basic seller dashboard.
- Order placement and order history.
- Notifications and product reviews.
- Delivery/location logic beyond the current mock city selector.
- Expansion beyond Nigeria to other African countries, then international.
