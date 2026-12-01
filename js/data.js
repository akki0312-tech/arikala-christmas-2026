/**
 * ARIKALA — The Christmas Collection 2026
 * Product Catalog, Fragrances & Pricing Configuration
 */

export const WHATSAPP_NUMBER = '919663197771';
export const DISPLAY_PHONE = '96631 97771';

export const PRICING = {
  packagingFee: 30,
  deliveryFee: 50,
  giftBoxFee: 100
};

export const FRAGRANCES = [
  { id: 'Blueberry', label: 'Blueberry — Fresh & Fruity', group: 'Standard' },
  { id: 'Lemongrass', label: 'Lemongrass — Light & Uplifting', group: 'Standard' },
  { id: 'Vanilla', label: 'Vanilla — Warm, Sweet & Cosy', group: 'Standard' },
  { id: 'Lavender', label: 'Lavender — Calm & Soothing (Best Seller)', group: 'Signature' },
  { id: 'Coffee', label: 'Coffee — Rich & Comforting', group: 'Signature' }
];

export const SAND_WAX_FRAGRANCES = [
  { id: 'Lavender', label: 'Lavender — Calm & Soothing (Best Seller)' },
  { id: 'Blueberry', label: 'Blueberry — Fresh & Fruity' },
  { id: 'Lemongrass', label: 'Lemongrass — Light & Uplifting' },
  { id: 'Vanilla', label: 'Vanilla — Warm, Sweet & Cosy' },
  { id: 'Coffee', label: 'Coffee — Rich & Comforting' },
  { id: 'Custom (Confirm on WhatsApp)', label: 'Other scent (Ask us on WhatsApp for more)' }
];

export const PRODUCTS = [
  {
    id: 'glitter-tree-tealights',
    name: 'Glitter Christmas Tree Tealights',
    category: 'tealights',
    categoryLabel: 'Tealights',
    waxType: 'Soy Wax',
    badges: [{ text: 'BEST SELLER', tone: 'burgundy' }],
    tagline: 'Little trees, big festive glow',
    description: 'Red and green tree-shaped tealights with golden glitter. Mix colours as you like.',
    points: [
      'Sparkle on every table, mantel and window',
      'Soy wax burns slowly and cleanly, so the glow lasts',
      'Double the glow: set of 6 is just ₹125 more'
    ],
    variants: [
      { id: 'set-3', label: 'Set of 3', price: 139 },
      { id: 'set-6', label: 'Set of 6', price: 264 }
    ],
    customOption: {
      label: 'Colour Mix',
      options: ['Red & Green Mix', 'All Red', 'All Green']
    },
    defaultFragrance: 'Vanilla',
    images: ['images/tree-tealights.jpg', 'images/hero-tree-tealights.jpg'],
    alt: 'Red and green Christmas tree shaped soy tealights dusted with gold glitter'
  },
  {
    id: 'glitter-star-tealights',
    name: 'Glitter Star Tealights',
    category: 'tealights',
    categoryLabel: 'Tealights',
    waxType: 'Soy Wax',
    badges: [],
    tagline: 'Twinkle, twinkle, Christmas night',
    description: 'Star-shaped red and cream tealights sprinkled with gold glitter.',
    points: [
      'Adds a starry sparkle to your Christmas decor',
      'Soft, steady glow that makes evenings cosy',
      'Double the glow: set of 6 is just ₹125 more'
    ],
    variants: [
      { id: 'set-3', label: 'Set of 3', price: 139 },
      { id: 'set-6', label: 'Set of 6', price: 264 }
    ],
    defaultFragrance: 'Vanilla',
    images: ['images/star-tealights.jpg'],
    alt: 'Star-shaped red and cream soy wax tealights with golden glitter'
  },
  {
    id: 'layered-gift-tealights',
    name: 'Layered Gift Tealights',
    category: 'tealights',
    categoryLabel: 'Tealights',
    waxType: 'Soy Wax',
    badges: [
      { text: 'STARTER PRICE', tone: 'gold' },
      { text: 'RECOMMENDED', tone: 'burgundy' }
    ],
    tagline: 'Tiny presents that glow',
    description: 'Striped layers topped with a gift box, stocking, candy cane or tree. Choose your toppers.',
    points: [
      'Perfect stocking fillers and Secret Santa gifts',
      'Pick your own toppers to make it personal',
      'Add 2 more tealights for just ₹90'
    ],
    variants: [
      { id: 'set-2', label: '2 for', price: 99 },
      { id: 'set-4', label: 'Set of 4', price: 189 },
      { id: 'set-6', label: 'Set of 6', price: 279 }
    ],
    customOption: {
      label: 'Choose Topper',
      options: ['Assorted Mix (All 4)', 'Gift Box', 'Stocking', 'Candy Cane', 'Christmas Tree']
    },
    defaultFragrance: 'Vanilla',
    images: ['images/layered-gift-tealights.jpg', 'images/layered-gift-card.jpg'],
    alt: 'Red, green and cream striped layered soy tealights with festive wax toppers'
  },
  {
    id: 'daisy-bouquet-candles',
    name: 'Daisy Bouquet Candles',
    category: 'gifts',
    categoryLabel: 'Gifts & Decor',
    waxType: 'Soy Wax',
    badges: [{ text: 'MINI BOUQUET', tone: 'burgundy' }],
    tagline: 'Not just a flower: a mini bouquet that never wilts',
    description: 'Red-centre daisies on a stick, like a real flower.',
    points: [
      'Gift a single stem or a small bouquet',
      'Light them or display them as pretty decor',
      'Add 2 more daisies for just ₹90'
    ],
    variants: [
      { id: 'set-2', label: '2 for', price: 89 },
      { id: 'set-4', label: 'Set of 4', price: 179 }
    ],
    defaultFragrance: 'Lemongrass',
    images: ['images/daisy-bouquet.jpg'],
    alt: 'Hand poured white soy daisy flower candles with festive red centres'
  },
  {
    id: 'santa-candles',
    name: 'Santa Candles',
    category: 'gifts',
    categoryLabel: 'Gifts & Decor',
    waxType: 'Soy Wax',
    badges: [{ text: 'GIFT FAVOURITE', tone: 'burgundy' }],
    tagline: 'Santa is coming to your home',
    description: 'Hand poured Santa figure candles in red and cream. A cheerful pair for any shelf or gift hamper.',
    points: [
      'Makes kids and grown-ups smile',
      'Looks lovely on a shelf even when not lit',
      'Ready to gift for hampers and Secret Santa'
    ],
    variants: [
      { id: 'pair-2', label: 'Pair of 2', price: 229 }
    ],
    defaultFragrance: 'Vanilla',
    images: ['images/santa-candles.jpg', 'images/hero-santa-candles.jpg'],
    alt: 'Pair of hand poured Santa Claus sculptural soy candles in cream and red'
  },
  {
    id: 'christmas-tree-pillar-candles',
    name: 'Christmas Tree Pillar Candles',
    category: 'gifts',
    categoryLabel: 'Gifts & Decor',
    waxType: 'Soy Wax',
    badges: [],
    tagline: 'A forest of cosy light',
    description: 'Textured green tree candles on a warm clay-coloured base.',
    points: [
      'A dinner-table centrepiece guests will notice',
      'Rich tree texture looks beautiful in the light',
      'Brings a cosy forest feel to your home'
    ],
    variants: [
      { id: 'pair-2', label: 'Pair of 2', price: 269 }
    ],
    defaultFragrance: 'Lemongrass',
    images: ['images/tree-pillar-candles.jpg'],
    alt: 'Pair of textured forest green Christmas tree pillar candles on clay bases'
  },
  {
    id: 'snowflake-candles',
    name: 'Snowflake Candles',
    category: 'premium',
    categoryLabel: 'Premium Picks',
    waxType: 'Soy Wax',
    badges: [],
    tagline: 'Red, green and white',
    description: 'Detailed snowflake candles in classic Christmas colours. Pick your own colour mix for the set.',
    points: [
      'Choose your colour mix to match your decor',
      'Fine snowflake detail looks great on a tray',
      'Brings the magic of winter into any room'
    ],
    variants: [
      { id: 'set-3', label: 'Set of 3 (mix colours)', price: 279 }
    ],
    customOption: {
      label: 'Colour Mix',
      options: ['Red, Green & White Mix', 'All White', 'Red & White', 'Green & White']
    },
    defaultFragrance: 'Vanilla',
    images: ['images/snowflake-candles.jpg'],
    alt: 'Detailed soy wax snowflake candles in white, red and forest green'
  },
  {
    id: 'snowflake-glass-candles',
    name: 'Snowflake Glass Candles',
    category: 'premium',
    categoryLabel: 'Premium Picks',
    waxType: 'Soy Wax',
    badges: [{ text: 'PREMIUM', tone: 'gold' }],
    tagline: 'Frosted winter luxury',
    description: 'A pearly snowflake topper in a clear glass tumbler with a golden bell.',
    points: [
      'Feels like a boutique gift, ready to give',
      'A lovely glass tumbler to keep and reuse',
      'Clean, steady glow from soy wax'
    ],
    variants: [
      { id: 'pair-2', label: 'Pair of 2', price: 499 }
    ],
    defaultFragrance: 'Vanilla',
    images: ['images/snowflake-glass-candles.jpg', 'images/hero-snowflake-glass.jpg'],
    alt: 'Pair of glass tumbler soy candles with pearly snowflake wax toppers and golden bells'
  },
  {
    id: 'gel-wax-snow-globe',
    name: 'Gel Wax Snow Globe Jar',
    category: 'premium',
    categoryLabel: 'Premium Picks',
    waxType: 'Gel Wax',
    badges: [
      { text: 'NEW', tone: 'forest' },
      { text: 'TOP PICK', tone: 'burgundy' }
    ],
    tagline: 'A little Christmas tree inside',
    description: 'Crystal-clear gel wax jar with a mini Christmas tree, snow, and red and green layers.',
    points: [
      'Crystal clear, so you see the tiny tree and snow',
      'A candle and a decor piece in one',
      'Burns for a long time. A truly unique gift'
    ],
    variants: [
      { id: 'jar-1', label: '1 Jar', price: 329 },
      { id: 'jar-2', label: '2 Jars', price: 649 }
    ],
    defaultFragrance: 'Vanilla',
    images: ['images/gel-wax-snow-globe.jpg', 'images/hero-snow-globe.jpg'],
    alt: 'Crystal clear gel wax snow globe candle jar containing a miniature Christmas tree and snow'
  },
  {
    id: 'sand-wax-jar',
    name: 'Sand Wax (Pearl Wax) Jar',
    category: 'premium',
    categoryLabel: 'Premium Picks',
    waxType: 'Sand Wax',
    badges: [
      { text: 'NEW', tone: 'forest' },
      { text: 'TOP PICK', tone: 'burgundy' }
    ],
    tagline: 'Soft as sand, pretty as pearls',
    description: 'Tiny wax pearls fill a clear glass jar, shown here in soft lilac.',
    points: [
      'Unique sandy texture, lovely even when unlit',
      'Many fragrances available, DM us. Best seller: Lavender',
      'A different, pretty gift that stands out'
    ],
    variants: [
      { id: 'jar-1', label: '1 Jar', price: 329 },
      { id: 'jar-2', label: '2 Jars', price: 649 }
    ],
    defaultFragrance: 'Lavender',
    extraFragranceNote: true,
    images: ['images/sand-wax-jar.jpg'],
    alt: 'Soft lilac pearl sand wax in a clear glass jar with lid'
  },
  {
    id: 'berry-glass-jar',
    name: 'Berry Glass Jar',
    category: 'premium',
    categoryLabel: 'Premium Picks',
    waxType: 'Soy Wax',
    badges: [],
    tagline: 'Fresh berries, cosy glow',
    description: 'Layered cream and blue wax in a clear glass jar, topped with little blueberries.',
    points: [
      'A fresh, different look among reds and greens',
      'Cute blueberry topping makes it a standout gift',
      'Pair it with Blueberry fragrance'
    ],
    variants: [
      { id: 'jar-1', label: '1 Jar', price: 249 }
    ],
    defaultFragrance: 'Blueberry',
    images: ['images/berry-glass-jar.jpg'],
    alt: 'Layered cream and blue soy wax candle in clear glass jar topped with wax blueberries'
  }
];

