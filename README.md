# ARIKALA — Multi-Page Boutique Storefront

A pure frontend e-commerce storefront for **ARIKALA** (HRBR Layout, Kalyan Nagar, Bengaluru) across three connected pages sharing one persistent `localStorage` cart and WhatsApp checkout:

1. **`index.html`** — **The Christmas Collection 2026** (burgundy, forest green, gold & cream; arch frames, category filters, custom gift hamper builder, fragrances & corporate gifting).
2. **`festive.html`** (`/festive`) — **Diwali & Festive Special** (deep plum `#43124a`, pink `#f7a8c4`, gold `#f5b83d` & cream `#fff6ec`; clay-lamp flower deepam, struck-through regular prices controlled by `DIWALI_ACTIVE`, and automatic 3-medium-deepam Mix & Match ₹269 bundle logic).
3. **`shop.html`** (`/shop`) — **Shop All / Evergreen Catalogue** (loose jars & tins, ready-to-gift boxes with 4-deepa picker, loose vs gift box comparison, and DIY silicone candle moulds).

---

## File Structure

```text
.
├── index.html                  # Home (Christmas Collection 2026)
├── festive.html                # Festive / Diwali Special page (/festive)
├── shop.html                   # Evergreen Shop All page (/shop)
├── vercel.json                 # Clean URLs config for Vercel (/festive, /shop)
├── css/
│   └── styles.css              # Shared design system + [data-theme="plum"] overrides
├── js/
│   ├── data.js                 # Unified CATALOG_PRICING config, DIWALI_ACTIVE flag & products
│   └── app.js                  # Multi-page rendering, Mix & Match deal, Cart & WhatsApp checkout
├── images/                     # Clean, swappable product photography
└── README.md
```

---

## How to Run Locally

```bash
python3 -m http.server 8080
```
Then open `http://localhost:8080` (or `/festive.html` and `/shop.html`).

---

## Turning Off Diwali Special Pricing After the Season

Open `js/data.js` and change line 10:
```js
export const DIWALI_ACTIVE = false;
```
This automatically switches all seasonal items to their regular prices, hides struck-through prices, hides the Diwali deal banner, and disables the 3-medium-deepam Mix & Match bundle discount.

---

## Swapping Product Images

### Christmas Page (`index.html`)
- `images/hero-tree-tealights.jpg`, `images/hero-santa-candles.jpg`, `images/hero-snow-globe.jpg`, `images/hero-snowflake-glass.jpg`
- `images/tree-tealights.jpg`, `images/star-tealights.jpg`, `images/layered-gift-tealights.jpg`, `images/layered-gift-card.jpg`
- `images/daisy-bouquet.jpg`, `images/santa-candles.jpg`, `images/tree-pillar-candles.jpg`
- `images/snowflake-candles.jpg`, `images/snowflake-glass-candles.jpg`, `images/gel-wax-snow-globe.jpg`, `images/sand-wax-jar.jpg`, `images/berry-glass-jar.jpg`

### Festive Page (`festive.html`)
- `images/peony-bloom-hero.jpg` (hero center showcase)
- `images/rose-deepa.jpg` (Rose Deepa + hero showcase)
- `images/daisy-deepa.jpg` (Daisy Flower Deepa)
- `images/peony-deepa.jpg` (Peony Bloom Deepa)
- `images/rose-heart-deepa.jpg` (Rose Heart Deepa)
- `images/laddu-deepa.jpg` (Laddu Deepa)
- `images/combo-two-premium.jpg` (Combo of Two Premium)

### Shop All Page (`shop.html`)
- `images/three-tins.jpg` (3 Tins loose)
- `images/single-jar.jpg` (Single Jar + Festive hero showcase)
- `images/single-tin.jpg` (Single Tin)
- `images/two-jars-gift-box.jpg` (2 Jars Gift Box)
- `images/tin-gift-box.jpg` (Tin Gift Box)
- `images/deepa-gift-box.jpg` (Deepa Gift Box + Festive spotlight)
- `images/peony-mould.jpg` (Peony Bloom Mould)
- `images/daisy-mould.jpg` (Daisy Flower Mould)
- `images/rose-heart-mould.jpg` (Rose Heart Mould)
- `images/mini-peony-mould.jpg` (Mini Peony Mould)
- `images/laddu-mould.jpg` (Moti Choor Laddu Mould)
