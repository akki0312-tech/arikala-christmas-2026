# ARIKALA — The Christmas Collection 2026

A pure frontend boutique e-commerce storefront for **ARIKALA** (HRBR Layout, Kalyan Nagar, Bengaluru) featuring the Christmas 2026 handmade scented candle collection, custom gift hamper builder, persistent `localStorage` shopping bag, and pre-filled WhatsApp checkout.

---

## File Structure

```text
.
├── index.html                  # Semantic HTML5, SEO & Open Graph meta tags, modals & drawers
├── css/
│   └── styles.css              # Luxury burgundy, forest green, gold & cream boutique styles
├── js/
│   ├── data.js                 # Exact product catalog, variants, prices, fragrances & fees
│   └── app.js                  # Filtering, Quick View modal, Hamper builder, Cart & WhatsApp URL
├── images/                     # Clean, swappable product & hero photography
│   ├── hero-tree-tealights.jpg
│   ├── hero-santa-candles.jpg
│   ├── hero-snow-globe.jpg
│   ├── hero-snowflake-glass.jpg
│   ├── tree-tealights.jpg
│   ├── star-tealights.jpg
│   ├── layered-gift-tealights.jpg
│   ├── layered-gift-card.jpg
│   ├── daisy-bouquet.jpg
│   ├── santa-candles.jpg
│   ├── tree-pillar-candles.jpg
│   ├── snowflake-candles.jpg
│   ├── snowflake-glass-candles.jpg
│   ├── gel-wax-snow-globe.jpg
│   ├── sand-wax-jar.jpg
│   └── berry-glass-jar.jpg
└── README.md
```

---

## How to Run Locally

Because the site uses native ES modules (`<script type="module">`), serve the folder over a local HTTP server rather than opening `index.html` via `file://`:

### Option 1: Python (built-in on macOS/Linux)
```bash
python3 -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

### Option 2: Node.js (`serve`)
```bash
npx serve .
```

### Option 3: VS Code Live Server
Open the project folder in VS Code and click **Go Live** on `index.html`.

---

## Swapping Product Images

All images live in `images/`. Replace any `.jpg` file keeping the exact same filename (or update paths in `index.html` and `js/data.js`):

| Filename | Where Used |
| --- | --- |
| `images/hero-tree-tealights.jpg` | Hero Arch 1 & Glitter Christmas Tree Tealights modal gallery |
| `images/hero-santa-candles.jpg` | Hero Arch 2 & Santa Candles modal gallery |
| `images/hero-snow-globe.jpg` | Hero Arch 3, Open Graph preview & Gel Wax Snow Globe modal gallery |
| `images/hero-snowflake-glass.jpg` | Hero Arch 4 & Snowflake Glass Candles modal gallery |
| `images/tree-tealights.jpg` | Glitter Christmas Tree Tealights card, hamper & cart |
| `images/star-tealights.jpg` | Glitter Star Tealights card, hamper & cart |
| `images/layered-gift-tealights.jpg` | Layered Gift Tealights card, hamper & cart |
| `images/layered-gift-card.jpg` | Layered Gift Tealights Quick View modal secondary photo |
| `images/daisy-bouquet.jpg` | Daisy Bouquet Candles card, hamper & cart |
| `images/santa-candles.jpg` | Santa Candles card, hamper & cart |
| `images/tree-pillar-candles.jpg` | Christmas Tree Pillar Candles card, hamper & cart |
| `images/snowflake-candles.jpg` | Snowflake Candles card, hamper & cart |
| `images/snowflake-glass-candles.jpg` | Snowflake Glass Candles card, hamper & cart |
| `images/gel-wax-snow-globe.jpg` | Gel Wax Snow Globe Jar card, hamper & cart |
| `images/sand-wax-jar.jpg` | Sand Wax (Pearl Wax) Jar card, hamper & cart |
| `images/berry-glass-jar.jpg` | Berry Glass Jar card, hamper & cart |

