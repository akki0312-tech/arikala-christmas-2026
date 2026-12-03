/**
 * ARIKALA — Unified Storefront Catalog & Pricing Config
 * Single source of truth for Christmas 2026, Festive (Diwali), and Shop All pages.
 */

// Flip DIWALI_ACTIVE to false after the festive season to automatically:
// 1. Switch Festive & seasonal items to their regular prices
// 2. Hide struck-through prices and savings tags
// 3. Hide the Diwali deal banner & disable the 3-medium-deepam Mix & Match discount
export const DIWALI_ACTIVE = true;

export const WHATSAPP_NUMBER = '919663197771';
export const DISPLAY_PHONE = '96631 97771';

/**
 * ALL PRODUCT & ORDER PRICING IN ONE CONFIG OBJECT
 * Edit any price here to update cards, modals, cart math, and WhatsApp messages.
 */
export const CATALOG_PRICING = {
  fees: {
    packagingFee: 30,
    deliveryFee: 50,
    giftBoxFee: 100
  },
  diwaliMixAndMatch: {
    requiredCount: 3,
    bundlePrice: 269, // Any 3 medium deepam = ₹269
    baseMediumPrice: 99, // Base standard medium price (Rose/Daisy)
    peonyMediumPrice: 119, // Normal Diwali medium price of Peony (extra = 119 - 99 = ₹20)
    eligibleProductIds: ['rose-deepa', 'daisy-deepa', 'laddu-deepa', 'peony-deepa']
  },
  christmas: {
    'glitter-tree-tealights': { 'set-3': 139, 'set-6': 264 },
    'glitter-star-tealights': { 'set-3': 139, 'set-6': 264 },
    'layered-gift-tealights': { 'set-2': 99, 'set-4': 189, 'set-6': 279 },
    'daisy-bouquet-candles': { 'set-2': 89, 'set-4': 179 },
    'santa-candles': { 'pair-2': 229 },
    'christmas-tree-pillar-candles': { 'pair-2': 269 },
    'snowflake-candles': { 'set-3': 279 },
    'snowflake-glass-candles': { 'pair-2': 499 },
    'gel-wax-snow-globe': { 'jar-1': 329, 'jar-2': 649 },
    'sand-wax-jar': { 'jar-1': 329, 'jar-2': 649 },
    'berry-glass-jar': { 'jar-1': 299 }
  },
  festive: {
    'rose-deepa': {
      medium: { diwali: 99, regular: 119 },
      large: { diwali: 169, regular: 199 }
    },
    'daisy-deepa': {
      medium: { diwali: 99, regular: 119 },
      large: { diwali: 139, regular: 169 }
    },
    'peony-deepa': {
      medium: { diwali: 119, regular: 149 },
      large: { diwali: 199, regular: 229 }
    },
    'rose-heart-deepa': {
      medium: { diwali: 119, regular: 149 },
      large: { diwali: 179, regular: 209 }
    },
    'laddu-deepa': {
      medium: { diwali: 89, regular: 109 },
      large: { diwali: 189, regular: 219 }
    },
    'combo-two-premium': {
      combo: { diwali: 228, regular: 299 }
    }
  },
  shop: {
    'three-tins-loose': {
      pack: { diwali: 349, regular: 399 }
    },
    'single-jar': {
      'jar-1': { diwali: 219, regular: 249 },
      'jar-2': { diwali: 428, regular: 498 }
    },
    'single-tin': {
      single: { diwali: 169, regular: 189 }
    },
    'two-jars-gift-box': {
      box: { diwali: 699, regular: 799 }
    },
    'tin-gift-box': {
      box: { diwali: 599, regular: 699 }
    },
    'deepa-gift-box': {
      box: { diwali: 599, regular: 699 }
    },
    'peony-bloom-mould': {
      single: { regular: 79 },
      'set-2': { regular: 148 }
    },
    'daisy-flower-mould': {
      single: { regular: 39 },
      'set-4': { regular: 99 }
    },
    'rose-heart-mould': {
      single: { regular: 49 },
      'set-2': { regular: 88 }
    },
    'mini-peony-mould': {
      single: { regular: 59 },
      'set-2': { regular: 108 }
    },
    'laddu-mould': {
      single: { regular: 39 },
      'set-4': { regular: 70 }
    }
  }
};

export const PRICING = CATALOG_PRICING.fees;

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

export const FESTIVE_FRAGRANCES = [
  { id: 'Blueberry', label: 'Blueberry — Fruity, fresh & sweet (Free)' },
  { id: 'Vanilla', label: 'Vanilla — Soft, warm & comforting (Free)' },
  { id: 'Coffee', label: 'Coffee — Rich, bold & energising (Free)' },
  { id: 'Lemongrass', label: 'Lemongrass — Fresh, clean & calming (Free)' }
];

export const DEEPA_MOULD_CHOICES = [
  'Rose Deepa',
  'Daisy Flower Deepa',
  'Peony Bloom Deepa',
  'Rose Heart Deepa',
  'Laddu Deepa'
];

export function resolveVariantPricing(variant) {
  const hasSeasonal = typeof variant.diwaliPrice === 'number' && typeof variant.regularPrice === 'number';
  if (!hasSeasonal) {
    return {
      price: variant.price,
      struckPrice: null,
      savings: 0
    };
  }
  if (DIWALI_ACTIVE) {
    return {
      price: variant.diwaliPrice,
      struckPrice: variant.regularPrice,
      savings: Math.max(0, variant.regularPrice - variant.diwaliPrice)
    };
  }
  return {
    price: variant.regularPrice,
    struckPrice: null,
    savings: 0
  };
}

// Helper to map seasonal pricing entry cleanly
const seasonalVariant = (id, label, pricePair, note = '') => ({
  id,
  label,
  diwaliPrice: pricePair.diwali,
  regularPrice: pricePair.regular,
  price: DIWALI_ACTIVE ? pricePair.diwali : pricePair.regular,
  note
});

// ==========================================================================
// 1. CHRISTMAS COLLECTION 2026 (index.html)
// ==========================================================================
export const PRODUCTS = [
  {
    id: 'glitter-tree-tealights',
    pageGroup: 'Christmas Collection',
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
      { id: 'set-3', label: 'Set of 3', price: CATALOG_PRICING.christmas['glitter-tree-tealights']['set-3'] },
      { id: 'set-6', label: 'Set of 6', price: CATALOG_PRICING.christmas['glitter-tree-tealights']['set-6'] }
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
    pageGroup: 'Christmas Collection',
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
      { id: 'set-3', label: 'Set of 3', price: CATALOG_PRICING.christmas['glitter-star-tealights']['set-3'] },
      { id: 'set-6', label: 'Set of 6', price: CATALOG_PRICING.christmas['glitter-star-tealights']['set-6'] }
    ],
    defaultFragrance: 'Vanilla',
    images: ['images/star-tealights.jpg'],
    alt: 'Star-shaped red and cream soy wax tealights with golden glitter'
  },
  {
    id: 'layered-gift-tealights',
    pageGroup: 'Christmas Collection',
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
      { id: 'set-2', label: '2 for', price: CATALOG_PRICING.christmas['layered-gift-tealights']['set-2'] },
      { id: 'set-4', label: 'Set of 4', price: CATALOG_PRICING.christmas['layered-gift-tealights']['set-4'] },
      { id: 'set-6', label: 'Set of 6', price: CATALOG_PRICING.christmas['layered-gift-tealights']['set-6'] }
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
    pageGroup: 'Christmas Collection',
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
      { id: 'set-2', label: '2 for', price: CATALOG_PRICING.christmas['daisy-bouquet-candles']['set-2'] },
      { id: 'set-4', label: 'Set of 4', price: CATALOG_PRICING.christmas['daisy-bouquet-candles']['set-4'] }
    ],
    defaultFragrance: 'Lemongrass',
    images: ['images/daisy-bouquet.jpg'],
    alt: 'Hand poured white soy daisy flower candles with festive red centres'
  },
  {
    id: 'santa-candles',
    pageGroup: 'Christmas Collection',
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
      { id: 'pair-2', label: 'Pair of 2', price: CATALOG_PRICING.christmas['santa-candles']['pair-2'] }
    ],
    defaultFragrance: 'Vanilla',
    images: ['images/santa-candles.jpg', 'images/hero-santa-candles.jpg'],
    alt: 'Pair of hand poured Santa Claus sculptural soy candles in cream and red'
  },
  {
    id: 'christmas-tree-pillar-candles',
    pageGroup: 'Christmas Collection',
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
      { id: 'pair-2', label: 'Pair of 2', price: CATALOG_PRICING.christmas['christmas-tree-pillar-candles']['pair-2'] }
    ],
    defaultFragrance: 'Lemongrass',
    images: ['images/tree-pillar-candles.jpg'],
    alt: 'Pair of textured forest green Christmas tree pillar candles on clay bases'
  },
  {
    id: 'snowflake-candles',
    pageGroup: 'Christmas Collection',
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
      { id: 'set-3', label: 'Set of 3 (mix colours)', price: CATALOG_PRICING.christmas['snowflake-candles']['set-3'] }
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
    pageGroup: 'Christmas Collection',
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
      { id: 'pair-2', label: 'Pair of 2', price: CATALOG_PRICING.christmas['snowflake-glass-candles']['pair-2'] }
    ],
    defaultFragrance: 'Vanilla',
    images: ['images/snowflake-glass-candles.jpg', 'images/hero-snowflake-glass.jpg'],
    alt: 'Pair of glass tumbler soy candles with pearly snowflake wax toppers and golden bells'
  },
  {
    id: 'gel-wax-snow-globe',
    pageGroup: 'Christmas Collection',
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
      { id: 'jar-1', label: '1 Jar', price: CATALOG_PRICING.christmas['gel-wax-snow-globe']['jar-1'] },
      { id: 'jar-2', label: '2 Jars', price: CATALOG_PRICING.christmas['gel-wax-snow-globe']['jar-2'] }
    ],
    defaultFragrance: 'Vanilla',
    images: ['images/gel-wax-snow-globe.jpg', 'images/hero-snow-globe.jpg'],
    alt: 'Crystal clear gel wax snow globe candle jar containing a miniature Christmas tree and snow'
  },
  {
    id: 'sand-wax-jar',
    pageGroup: 'Christmas Collection',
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
      { id: 'jar-1', label: '1 Jar', price: CATALOG_PRICING.christmas['sand-wax-jar']['jar-1'] },
      { id: 'jar-2', label: '2 Jars', price: CATALOG_PRICING.christmas['sand-wax-jar']['jar-2'] }
    ],
    defaultFragrance: 'Lavender',
    extraFragranceNote: true,
    images: ['images/sand-wax-jar.jpg'],
    alt: 'Soft lilac pearl sand wax in a clear glass jar with lid'
  },
  {
    id: 'berry-glass-jar',
    pageGroup: 'Christmas Collection',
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
      { id: 'jar-1', label: '1 Jar', price: CATALOG_PRICING.christmas['berry-glass-jar']['jar-1'] }
    ],
    defaultFragrance: 'Blueberry',
    images: ['images/berry-glass-jar.jpg'],
    alt: 'Layered cream and blue soy wax candle in clear glass jar topped with wax blueberries'
  }
];

// ==========================================================================
// 2. FESTIVE / DIWALI SPECIAL (festive.html)
// ==========================================================================
export const FESTIVE_PRODUCTS = [
  {
    id: 'rose-deepa',
    pageGroup: 'Festive / Diwali',
    name: 'Rose Deepa',
    category: 'deepam',
    categoryLabel: 'Painted Clay Lamp',
    waxType: 'Soy Wax · Clay Diya',
    badges: [{ text: 'MOST LOVED', tone: 'magenta' }],
    tagline: 'Hand-moulded rose candle in a painted clay lamp',
    description: 'Hand-moulded rose candle nestled inside a traditional hand-painted terracotta clay lamp.',
    points: [
      'Medium = everyday glow · eligible for 3 for ₹269 mix & match',
      'Large = bigger bloom, longer festive burn',
      'Free fragrance of your choice included'
    ],
    variants: [
      seasonalVariant('medium', 'Medium', CATALOG_PRICING.festive['rose-deepa'].medium),
      seasonalVariant('large', 'Large', CATALOG_PRICING.festive['rose-deepa'].large)
    ],
    fragranceList: 'festive',
    defaultFragrance: 'Vanilla',
    images: ['images/rose-deepa.jpg'],
    alt: 'Hand-moulded pink rose scented candle set in a painted terracotta clay lamp'
  },
  {
    id: 'daisy-deepa',
    pageGroup: 'Festive / Diwali',
    name: 'Daisy Flower Deepa',
    category: 'deepam',
    categoryLabel: 'Painted Clay Lamp',
    waxType: 'Soy Wax · Clay Diya',
    badges: [{ text: 'MOST LOVED', tone: 'magenta' }],
    tagline: 'Soft daisy bloom candle in a painted clay lamp',
    description: 'Delicate sculpted daisy bloom candle resting inside a painted clay lamp for shelves, balconies, and rangoli corners.',
    points: [
      'Medium = everyday glow · eligible for 3 for ₹269 mix & match',
      'Large = bigger bloom, longer burn',
      'Free fragrance of your choice included'
    ],
    variants: [
      seasonalVariant('medium', 'Medium', CATALOG_PRICING.festive['daisy-deepa'].medium),
      seasonalVariant('large', 'Large', CATALOG_PRICING.festive['daisy-deepa'].large)
    ],
    fragranceList: 'festive',
    defaultFragrance: 'Lemongrass',
    images: ['images/daisy-deepa.jpg'],
    alt: 'Soft blue sculpted daisy bloom candle inside a hand-painted clay lamp'
  },
  {
    id: 'peony-deepa',
    pageGroup: 'Festive / Diwali',
    name: 'Peony Bloom Deepa',
    category: 'deepam',
    categoryLabel: 'Premium Clay Lamp',
    waxType: 'Soy Wax · Clay Diya',
    badges: [{ text: 'BEST SELLER', tone: 'gold' }],
    tagline: 'Premium layered peony candle, a real showstopper',
    description: 'Lush multi-petalled layered peony bloom set in a painted clay cup — a rich statement piece for puja rooms and centrepieces.',
    points: [
      'Medium = everyday glow (eligible in 3 for ₹269 with +₹20 peony extra)',
      'Large = bigger showstopper bloom, longer burn',
      'Free fragrance of your choice included'
    ],
    variants: [
      seasonalVariant('medium', 'Medium', CATALOG_PRICING.festive['peony-deepa'].medium),
      seasonalVariant('large', 'Large', CATALOG_PRICING.festive['peony-deepa'].large)
    ],
    fragranceList: 'festive',
    defaultFragrance: 'Blueberry',
    images: ['images/peony-deepa.jpg', 'images/peony-bloom-hero.jpg'],
    alt: 'Deep plum layered peony flower candle in a painted festive clay lamp'
  },
  {
    id: 'rose-heart-deepa',
    pageGroup: 'Festive / Diwali',
    name: 'Rose Heart Deepa',
    category: 'deepam',
    categoryLabel: 'Premium Deepam',
    waxType: 'Soy Wax · Gift Edition',
    badges: [{ text: 'PREMIUM PICK', tone: 'plum' }],
    tagline: 'Premium rose-heart candle, made to be gifted',
    description: 'Romantic sculpted rose-in-a-heart candle finished with gentle botanical fragrance, crafted especially for festive gifting.',
    points: [
      'Medium = everyday glow · Large = bigger bloom, longer burn',
      'Statement gifting piece for family & hosts',
      'Free fragrance of your choice included'
    ],
    variants: [
      seasonalVariant('medium', 'Medium', CATALOG_PRICING.festive['rose-heart-deepa'].medium),
      seasonalVariant('large', 'Large', CATALOG_PRICING.festive['rose-heart-deepa'].large)
    ],
    fragranceList: 'festive',
    defaultFragrance: 'Vanilla',
    images: ['images/rose-heart-deepa.jpg'],
    alt: 'Pink rose sculpted inside a heart candle crafted for gifting'
  },
  {
    id: 'laddu-deepa',
    pageGroup: 'Festive / Diwali',
    name: 'Laddu Deepa',
    category: 'deepam',
    categoryLabel: 'Painted Clay Lamp',
    waxType: 'Soy Wax · Clay Diya',
    badges: [{ text: 'FESTIVE FAVOURITE', tone: 'forest' }],
    tagline: 'Motichoor laddu candle in a painted clay lamp',
    description: 'Playful, hyper-detailed motichoor laddu candle tucked inside a painted clay diya — loved by kids, guests, and festive hampers.',
    points: [
      'Medium = everyday glow (from ₹89!) · eligible for 3 for ₹269 mix & match',
      'Large = fuller laddu & longer burn',
      'Free fragrance of your choice included'
    ],
    variants: [
      seasonalVariant('medium', 'Medium', CATALOG_PRICING.festive['laddu-deepa'].medium),
      seasonalVariant('large', 'Large', CATALOG_PRICING.festive['laddu-deepa'].large)
    ],
    fragranceList: 'festive',
    defaultFragrance: 'Coffee',
    images: ['images/laddu-deepa.jpg'],
    alt: 'Saffron orange motichoor laddu candle inside a painted clay lamp'
  },
  {
    id: 'combo-two-premium',
    pageGroup: 'Festive / Diwali',
    name: 'Combo of Two Premium',
    category: 'deepam',
    categoryLabel: 'Festive Combo',
    waxType: 'Soy Wax · Combo',
    badges: [{ text: 'BEST VALUE', tone: 'forest' }],
    tagline: 'Any two premium deepam (peony / rose heart)',
    description: 'Pick your favourite pair of premium deepam — mix 1 Peony Bloom & 1 Rose Heart or double up on either design.',
    points: [
      'Pick which two premium deepam you want',
      'Great ready-to-pair hostess & Diwali return gift',
      'Free fragrance of your choice included'
    ],
    variants: [
      seasonalVariant('combo', 'Combo of 2', CATALOG_PRICING.festive['combo-two-premium'].combo, 'Save ₹71')
    ],
    customOption: {
      label: 'Pick Your Two Deepam',
      options: [
        '1 Peony Bloom + 1 Rose Heart',
        '2 × Peony Bloom Deepam',
        '2 × Rose Heart Deepam'
      ]
    },
    fragranceList: 'festive',
    defaultFragrance: 'Vanilla',
    images: ['images/combo-two-premium.jpg'],
    alt: 'Combo of two premium deepam candles featuring peony bloom and rose heart designs'
  }
];

// ==========================================================================
// 3. SHOP ALL / GENERAL CATALOGUE (shop.html)
// ==========================================================================
export const SHOP_PRODUCTS = [
  // CANDLES (jars & tins, loose pieces)
  {
    id: 'three-tins-loose',
    pageGroup: 'Shop All',
    name: '3 Tins (loose)',
    category: 'candles',
    categoryLabel: 'Candles · Loose',
    waxType: 'Soy Wax · Tins',
    badges: [{ text: 'SAVE ₹50', tone: 'forest' }],
    tagline: 'Three scented tin candles — about ₹116 each',
    description: 'Three hand-poured scented tin candles in everyday packing, ready for your desk, bedside, or travel.',
    points: [
      'Three scented tin candles (approx. ₹116 each)',
      'Simple everyday packing — or upgrade to Tin Gift Box for ₹250 more',
      'Free fragrance: Blueberry, Vanilla, Coffee or Lemongrass'
    ],
    variants: [
      seasonalVariant('pack', 'Pack of 3 Tins', CATALOG_PRICING.shop['three-tins-loose'].pack)
    ],
    fragranceList: 'festive',
    defaultFragrance: 'Vanilla',
    images: ['images/three-tins.jpg'],
    alt: 'Three scented pink rose tin candles in loose everyday packing'
  },
  {
    id: 'single-jar',
    pageGroup: 'Shop All',
    name: 'Single Jar',
    category: 'candles',
    categoryLabel: 'Candles · Jars',
    waxType: 'Soy / Pearl Wax',
    badges: [{ text: 'RECOMMENDED', tone: 'magenta' }],
    tagline: '150 ml scented jar candle in a clear glass jar',
    description: '150 ml scented jar candle poured into a clean, reusable clear glass jar. Grab 2 jars for ₹428 and save ₹10.',
    points: [
      '150 ml clear glass jar with lid',
      '2 jars ₹428 — save ₹10 on the pair',
      'Free fragrance of your choice included'
    ],
    variants: [
      seasonalVariant('jar-1', '1 Jar (150 ml)', CATALOG_PRICING.shop['single-jar']['jar-1']),
      seasonalVariant('jar-2', '2 Jars (Save ₹10)', CATALOG_PRICING.shop['single-jar']['jar-2'])
    ],
    fragranceList: 'festive',
    defaultFragrance: 'Blueberry',
    images: ['images/single-jar.jpg'],
    alt: '150 ml scented candle in a clear glass jar with lid'
  },
  {
    id: 'single-tin',
    pageGroup: 'Shop All',
    name: 'Single Tin',
    category: 'candles',
    categoryLabel: 'Candles · Tins',
    waxType: 'Soy Wax · Tin',
    badges: [{ text: 'ADD-ON', tone: 'forest' }],
    tagline: 'Pocket-sized scented tin candle, perfect add-on',
    description: 'Compact pocket-sized scented tin candle — easy to slip into a hamper, travel bag, or add to any order.',
    points: [
      'Pocket-sized tin — spill-safe & portable',
      'Ideal small add-on to any gift order',
      'Free fragrance of your choice included'
    ],
    variants: [
      seasonalVariant('single', '1 Tin', CATALOG_PRICING.shop['single-tin'].single)
    ],
    fragranceList: 'festive',
    defaultFragrance: 'Lemongrass',
    images: ['images/single-tin.jpg'],
    alt: 'Pocket-sized scented tin candle topped with delicate wax roses'
  },

  // GIFT BOXES (premium box + ribbon + fragrance included)
  {
    id: 'two-jars-gift-box',
    pageGroup: 'Shop All',
    name: '2 Jars Gift Box',
    category: 'gift-boxes',
    categoryLabel: 'Gift Boxes',
    waxType: 'Box + Ribbon Included',
    badges: [{ text: 'PERFECT GIFT', tone: 'plum' }],
    tagline: 'No wrapping needed — ready to gift',
    description: 'Two 150 ml scented jar candles presented in a premium quality gift box with ribbon and your choice of fragrance.',
    points: [
      '2 scented jar candles (150 ml each)',
      'Premium quality gift box & festive ribbon included',
      'No separate ₹100 gift box charge required'
    ],
    variants: [
      seasonalVariant('box', 'Gift Box of 2 Jars', CATALOG_PRICING.shop['two-jars-gift-box'].box)
    ],
    fragranceList: 'festive',
    defaultFragrance: 'Vanilla',
    boxIncluded: true,
    images: ['images/two-jars-gift-box.jpg'],
    alt: 'Two 150 ml scented glass jar candles curated for a ready-to-gift box'
  },
  {
    id: 'tin-gift-box',
    pageGroup: 'Shop All',
    name: 'Tin Gift Box',
    category: 'gift-boxes',
    categoryLabel: 'Gift Boxes',
    waxType: 'Box + Ribbon Included',
    badges: [{ text: 'GIFT FAVOURITE', tone: 'magenta' }],
    tagline: '3 scented tin candles in a ribboned gift box',
    description: 'Three hand-poured scented tin candles nestled in shredded filler inside our premium gift box with ribbon.',
    points: [
      '3 scented tin candles inside a premium gift box',
      'Ribbon & your choice of fragrance included',
      'No separate ₹100 gift box charge required'
    ],
    variants: [
      seasonalVariant('box', 'Gift Box of 3 Tins', CATALOG_PRICING.shop['tin-gift-box'].box)
    ],
    fragranceList: 'festive',
    defaultFragrance: 'Blueberry',
    boxIncluded: true,
    images: ['images/tin-gift-box.jpg'],
    alt: 'Three scented tin candles arranged inside a floral gift box with ribbon'
  },
  {
    id: 'deepa-gift-box',
    pageGroup: 'Shop All',
    name: 'Deepa Gift Box',
    category: 'gift-boxes',
    categoryLabel: 'Gift Boxes',
    waxType: 'Box + Ribbon Included',
    badges: [{ text: 'DIWALI GIFT', tone: 'gold' }],
    tagline: '4 flower deepa (pick your moulds) + premium box',
    description: 'Choose any 4 flower deepa designs packed in our premium gift box with ribbon and your favourite fragrance.',
    points: [
      'Pick 4 flower deepa designs of your choice',
      'Premium quality gift box & ribbon included',
      'No separate ₹100 gift box charge required'
    ],
    variants: [
      seasonalVariant('box', 'Gift Box of 4 Deepa', CATALOG_PRICING.shop['deepa-gift-box'].box)
    ],
    deepaPickerCount: 4,
    fragranceList: 'festive',
    defaultFragrance: 'Vanilla',
    boxIncluded: true,
    images: ['images/deepa-gift-box.jpg'],
    alt: 'Four colourful flower deepam in painted clay lamps packed inside a gift box'
  },

  // MOULDS (make your own candles — no fragrance selector)
  {
    id: 'peony-bloom-mould',
    pageGroup: 'Shop All',
    name: 'Peony Bloom Mould',
    category: 'moulds',
    categoryLabel: 'Candle Moulds',
    waxType: 'Silicone Mould',
    badges: [{ text: 'BEST SELLER', tone: 'gold' }],
    tagline: 'A customer favourite',
    description: 'Crisp, layered peony petals that demould cleanly for DIY candle makers and artisan batches.',
    points: [
      'Make your own layered peony candles at home',
      'Flexible, reusable mould with crisp petal detail',
      'Save ₹10 when picking Set of 2'
    ],
    variants: [
      { id: 'single', label: 'Single', price: CATALOG_PRICING.shop['peony-bloom-mould'].single.regular },
      { id: 'set-2', label: 'Set of 2', price: CATALOG_PRICING.shop['peony-bloom-mould']['set-2'].regular }
    ],
    noFragrance: true,
    images: ['images/peony-mould.jpg'],
    alt: 'Deep purple sculpted peony bloom candles showing crisp mould detail'
  },
  {
    id: 'daisy-flower-mould',
    pageGroup: 'Shop All',
    name: 'Daisy Flower Mould',
    category: 'moulds',
    categoryLabel: 'Candle Moulds',
    waxType: 'Silicone Mould',
    badges: [{ text: 'POPULAR', tone: 'magenta' }],
    tagline: 'Pretty daisy shape, easy to pour',
    description: 'Beginner-friendly daisy flower mould — ideal for tealights, clay deepam toppers, and floral bouquets.',
    points: [
      'Clean petal release, easy to pour',
      'Perfect for festive deepam & flower toppers',
      'Set of 4 for ₹99 (great for batch pouring)'
    ],
    variants: [
      { id: 'single', label: 'Single', price: CATALOG_PRICING.shop['daisy-flower-mould'].single.regular },
      { id: 'set-4', label: 'Set of 4', price: CATALOG_PRICING.shop['daisy-flower-mould']['set-4'].regular }
    ],
    noFragrance: true,
    images: ['images/daisy-mould.jpg'],
    alt: 'Bright pink daisy flower candle cast from the Daisy Flower Mould'
  },
  {
    id: 'rose-heart-mould',
    pageGroup: 'Shop All',
    name: 'Rose Heart Mould',
    category: 'moulds',
    categoryLabel: 'Candle Moulds',
    waxType: 'Silicone Mould',
    badges: [],
    tagline: 'Rose-in-a-heart, great for gifting',
    description: 'Romantic rose nestled inside a sculpted heart — popular for Valentine, anniversary, and wedding favours.',
    points: [
      'Detailed rose-in-a-heart cavity',
      'Great for gift sets & return favours',
      'Set of 2 for ₹88'
    ],
    variants: [
      { id: 'single', label: 'Single', price: CATALOG_PRICING.shop['rose-heart-mould'].single.regular },
      { id: 'set-2', label: 'Set of 2', price: CATALOG_PRICING.shop['rose-heart-mould']['set-2'].regular }
    ],
    noFragrance: true,
    images: ['images/rose-heart-mould.jpg'],
    alt: 'Coral pink rose-in-a-heart candle cast from the Rose Heart Mould'
  },
  {
    id: 'mini-peony-mould',
    pageGroup: 'Shop All',
    name: 'Mini Peony Mould',
    category: 'moulds',
    categoryLabel: 'Candle Moulds',
    waxType: 'Silicone Mould',
    badges: [{ text: 'NEW', tone: 'plum' }],
    tagline: 'Cute mini bloom, great for gifting',
    description: 'Compact mini peony flower mould for jar toppers, delicate tealights, and mini gift favours.',
    points: [
      'Delicate miniature peony petals',
      'Lovely as jar toppers or standalone favours',
      'Set of 2 for ₹108'
    ],
    variants: [
      { id: 'single', label: 'Single', price: CATALOG_PRICING.shop['mini-peony-mould'].single.regular },
      { id: 'set-2', label: 'Set of 2', price: CATALOG_PRICING.shop['mini-peony-mould']['set-2'].regular }
    ],
    noFragrance: true,
    images: ['images/mini-peony-mould.jpg'],
    alt: 'Pair of pastel blue mini peony candles made with the Mini Peony Mould'
  },
  {
    id: 'laddu-mould',
    pageGroup: 'Shop All',
    name: 'Moti Choor Laddu Mould',
    category: 'moulds',
    categoryLabel: 'Candle Moulds',
    waxType: 'Silicone Mould',
    badges: [{ text: 'STARTING ₹39', tone: 'forest' }],
    tagline: 'Festive laddu shape',
    description: 'Realistic boondi-textured motichoor laddu mould — a bestseller for Diwali diyas and festive gifting.',
    points: [
      'Authentic motichoor texture in every pour',
      'Best value Set of 4 for ₹70',
      'Ideal for clay diyas & festive platters'
    ],
    variants: [
      { id: 'single', label: 'Single', price: CATALOG_PRICING.shop['laddu-mould'].single.regular },
      { id: 'set-4', label: 'Set of 4', price: CATALOG_PRICING.shop['laddu-mould']['set-4'].regular }
    ],
    noFragrance: true,
    images: ['images/laddu-mould.jpg'],
    alt: 'Saffron yellow motichoor laddu shaped candles made with the Moti Choor Laddu Mould'
  }
];

export const ALL_PRODUCTS = [...PRODUCTS, ...FESTIVE_PRODUCTS, ...SHOP_PRODUCTS];
