/**
 * ARIKALA — The Christmas Collection 2026
 * Storefront Interactivity: Filters, Product Modal, Hamper Builder,
 * Persistent Cart (localStorage), WhatsApp Checkout & Particle Canvas
 */

import {
  WHATSAPP_NUMBER,
  PRICING,
  FRAGRANCES,
  SAND_WAX_FRAGRANCES,
  PRODUCTS
} from './data.js';

const STORAGE_KEY = 'arikala_christmas_2026_state_v1';

// State
const state = {
  activeCategory: 'all',
  cart: [],
  giftBox: false,
  deliveryArea: '',
  hamper: {
    // keyed by product.id -> { qty, variantId, fragrance, customOption }
    items: {},
    giftBox: true
  },
  modalProductId: null,
  modalState: {
    variantId: null,
    fragrance: null,
    customOption: null,
    qty: 1,
    activeImageIdx: 0
  }
};

// Format INR cleanly
const formatINR = (amount) => `₹${Number(amount).toLocaleString('en-IN')}`;

// Escape HTML for safe rendering
const escapeHTML = (str) =>
  String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

// Load & Save localStorage
function loadPersistedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.cart)) {
      state.cart = parsed.cart.filter(
        (item) =>
          item &&
          typeof item.productId === 'string' &&
          typeof item.variantId === 'string' &&
          Number(item.qty) > 0
      );
    }
    state.giftBox = Boolean(parsed.giftBox);
    if (typeof parsed.deliveryArea === 'string') {
      state.deliveryArea = parsed.deliveryArea.slice(0, 140);
    }
  } catch {
    // Ignore corrupted storage gracefully
  }
}

function savePersistedState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        cart: state.cart,
        giftBox: state.giftBox,
        deliveryArea: state.deliveryArea
      })
    );
  } catch {
    // Ignore storage quota errors
  }
}

function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function getFragrancesForProduct(product) {
  return product.extraFragranceNote ? SAND_WAX_FRAGRANCES : FRAGRANCES;
}

// ==========================================================================
// Cart Calculations & WhatsApp Message Builder
// ==========================================================================
function computeCartTotals() {
  const itemCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const hasItems = itemCount > 0;
  const packaging = hasItems ? PRICING.packagingFee : 0;
  const delivery = hasItems ? PRICING.deliveryFee : 0;
  const giftBox = hasItems && state.giftBox ? PRICING.giftBoxFee : 0;
  const total = subtotal + packaging + delivery + giftBox;
  return { itemCount, subtotal, packaging, delivery, giftBox, total, hasItems };
}

function buildWhatsAppOrderURL(items, options = {}) {
  const useGiftBox = Boolean(options.giftBox);
  const area = (options.deliveryArea || '').trim();
  const isHamper = Boolean(options.isHamper);

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const packaging = PRICING.packagingFee;
  const delivery = PRICING.deliveryFee;
  const giftBoxFee = useGiftBox ? PRICING.giftBoxFee : 0;
  const total = subtotal + packaging + delivery + giftBoxFee;

  const lines = [
    `Hello ARIKALA! I would like to place an order from *The Christmas Collection 2026*${isHamper ? ' (Custom Gift Hamper)' : ''}:`,
    ''
  ];

  items.forEach((item, idx) => {
    const lineTotal = item.unitPrice * item.qty;
    const details = [`Variant: ${item.variantLabel}`, `Fragrance: ${item.fragrance}`];
    if (item.customOption) {
      details.push(`${item.customOptionLabel || 'Option'}: ${item.customOption}`);
    }
    lines.push(`${idx + 1}. *${item.name}* x ${item.qty} (${details.join(' | ')}) — ${formatINR(lineTotal)}`);
  });

  lines.push('');
  lines.push(`*Gift Box (+₹100):* ${useGiftBox ? 'Yes, add Premium Gift Box' : 'No'}`);
  if (area) {
    lines.push(`*Delivery Area / Note:* ${area}`);
  }
  lines.push('');
  lines.push(`Candles Subtotal: ${formatINR(subtotal)}`);
  lines.push(`Standard Packaging: ${formatINR(packaging)}`);
  lines.push(`Delivery Charge: ${formatINR(delivery)} (Far-away deliveries charged at actuals)`);
  if (useGiftBox) {
    lines.push(`Premium Gift Box: ${formatINR(giftBoxFee)}`);
  }
  lines.push(`*Estimated Total: ${formatINR(total)}*`);
  lines.push('');
  lines.push('Please confirm availability & payment details. Thank you!');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function addToCart({ productId, variantId, fragrance, customOption, qty = 1 }) {
  const product = getProduct(productId);
  if (!product) return;
  const variant = product.variants.find((v) => v.id === variantId) || product.variants[0];
  const cleanQty = Math.max(1, Number(qty) || 1);

  const existing = state.cart.find(
    (entry) =>
      entry.productId === product.id &&
      entry.variantId === variant.id &&
      entry.fragrance === fragrance &&
      (entry.customOption || '') === (customOption || '')
  );

  if (existing) {
    existing.qty += cleanQty;
  } else {
    state.cart.push({
      key: `${product.id}__${variant.id}__${fragrance}__${customOption || 'none'}`,
      productId: product.id,
      name: product.name,
      image: product.images[0],
      variantId: variant.id,
      variantLabel: variant.label,
      unitPrice: variant.price,
      fragrance,
      customOptionLabel: product.customOption ? product.customOption.label : '',
      customOption: customOption || '',
      qty: cleanQty
    });
  }

  savePersistedState();
  renderCart();
  showToast(`${product.name}`, `${variant.label} · ${fragrance} (×${cleanQty})`);
}

// ==========================================================================
// Product Grid & Category Filter Tabs
// ==========================================================================
const gridEl = document.getElementById('product-grid');
const statusEl = document.getElementById('collection-status');
const tabButtons = Array.from(document.querySelectorAll('.category-tab'));

function badgeClass(tone) {
  if (tone === 'forest') return 'badge badge-forest';
  if (tone === 'gold') return 'badge badge-gold';
  return 'badge badge-burgundy';
}

function renderProducts() {
  const filtered =
    state.activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === state.activeCategory);

  const categoryNames = {
    all: 'all 11 festive creations',
    tealights: '3 soy wax tealight sets',
    gifts: '3 gifts & decor candles',
    premium: '5 premium picks'
  };
  if (statusEl) {
    statusEl.textContent = `Showing ${categoryNames[state.activeCategory] || `${filtered.length} products`}`;
  }

  gridEl.innerHTML = filtered
    .map((product) => {
      const defaultVariant = product.variants[0];
      const fragrances = getFragrancesForProduct(product);
      const badgesHTML = product.badges
        .map((b) => `<span class="${badgeClass(b.tone)}">${escapeHTML(b.text)}</span>`)
        .join('');

      const variantsHTML = product.variants
        .map(
          (v, i) => `
          <button type="button"
                  class="variant-btn"
                  data-variant-id="${escapeHTML(v.id)}"
                  data-price="${v.price}"
                  aria-pressed="${i === 0 ? 'true' : 'false'}">
            <span>${escapeHTML(v.label)}</span>
            <span class="variant-price">${formatINR(v.price)}</span>
          </button>`
        )
        .join('');

      const fragranceOptionsHTML = fragrances
        .map(
          (f) =>
            `<option value="${escapeHTML(f.id)}" ${f.id === product.defaultFragrance ? 'selected' : ''}>${escapeHTML(f.label)}</option>`
        )
        .join('');

      const customOptionHTML = product.customOption
        ? `
          <div>
            <label class="control-label" for="opt-${escapeHTML(product.id)}">${escapeHTML(product.customOption.label)}</label>
            <select id="opt-${escapeHTML(product.id)}" class="card-select" data-role="custom-option">
              ${product.customOption.options
                .map((opt) => `<option value="${escapeHTML(opt)}">${escapeHTML(opt)}</option>`)
                .join('')}
            </select>
          </div>`
        : '';

      const extraScentNote = product.extraFragranceNote
        ? `<p class="scent-wa-hint">More scents available — <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi ARIKALA! What extra scents are available for the ${product.name}?`)}" target="_blank" rel="noopener noreferrer">Ask us on WhatsApp for more</a></p>`
        : '';

      return `
        <article class="product-card" data-product-id="${escapeHTML(product.id)}">
          <div class="product-media">
            ${badgesHTML ? `<div class="product-badges">${badgesHTML}</div>` : ''}
            <img src="${escapeHTML(product.images[0])}"
                 alt="${escapeHTML(product.alt)}"
                 width="800"
                 height="660"
                 loading="lazy">
            <button type="button"
                    class="quick-view-trigger"
                    data-quick-view="${escapeHTML(product.id)}">
              Quick View
            </button>
          </div>

          <div class="product-body">
            <div class="product-meta-row">
              <span class="wax-pill" data-wax="${escapeHTML(product.waxType)}">${escapeHTML(product.waxType)}</span>
              <span class="product-category-label">${escapeHTML(product.categoryLabel)}</span>
            </div>

            <div>
              <h3 class="product-title">${escapeHTML(product.name)}</h3>
              <p class="product-tagline">${escapeHTML(product.tagline)}</p>
            </div>

            <p class="product-desc">${escapeHTML(product.description)}</p>

            <ul class="product-points">
              ${product.points.map((pt) => `<li>${escapeHTML(pt)}</li>`).join('')}
            </ul>

            <div class="product-controls">
              <div>
                <span class="control-label">Select Pack / Size</span>
                <div class="variant-group" role="group" aria-label="Pack options for ${escapeHTML(product.name)}">
                  ${variantsHTML}
                </div>
              </div>

              <div>
                <label class="control-label" for="frag-${escapeHTML(product.id)}">Fragrance</label>
                <select id="frag-${escapeHTML(product.id)}" class="card-select" data-role="fragrance">
                  ${fragranceOptionsHTML}
                </select>
                ${extraScentNote}
              </div>

              ${customOptionHTML}

              <div class="product-action-row">
                <span class="card-live-price" data-role="live-price">${formatINR(defaultVariant.price)}</span>
                <button type="button" class="btn btn-burgundy add-to-cart-btn" data-add-card="${escapeHTML(product.id)}">
                  Add to Bag
                </button>
              </div>
            </div>
          </div>
        </article>`;
    })
    .join('');
}

function selectCategoryTab(tab) {
  const category = tab.dataset.category;
  state.activeCategory = category;

  tabButtons.forEach((btn) => {
    const isSelected = btn === tab;
    btn.setAttribute('aria-selected', String(isSelected));
    btn.tabIndex = isSelected ? 0 : -1;
  });

  gridEl.setAttribute('aria-labelledby', tab.id);
  tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  renderProducts();
}

tabButtons.forEach((btn, idx) => {
  btn.addEventListener('click', () => selectCategoryTab(btn));
  btn.addEventListener('keydown', (e) => {
    let nextIdx = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabButtons.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabButtons.length) % tabButtons.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = tabButtons.length - 1;
    if (nextIdx !== null) {
      e.preventDefault();
      tabButtons[nextIdx].focus();
      selectCategoryTab(tabButtons[nextIdx]);
    }
  });
});

// Product grid event delegation (variants, quick view, add to cart)
gridEl.addEventListener('click', (e) => {
  const variantBtn = e.target.closest('.variant-btn');
  if (variantBtn) {
    const card = variantBtn.closest('.product-card');
    card.querySelectorAll('.variant-btn').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    variantBtn.setAttribute('aria-pressed', 'true');
    const livePrice = card.querySelector('[data-role="live-price"]');
    if (livePrice) livePrice.textContent = formatINR(variantBtn.dataset.price);
    return;
  }

  const quickBtn = e.target.closest('[data-quick-view]');
  if (quickBtn) {
    openProductModal(quickBtn.dataset.quickView);
    return;
  }

  const addBtn = e.target.closest('[data-add-card]');
  if (addBtn) {
    const card = addBtn.closest('.product-card');
    const activeVariant = card.querySelector('.variant-btn[aria-pressed="true"]');
    const fragranceSelect = card.querySelector('[data-role="fragrance"]');
    const customSelect = card.querySelector('[data-role="custom-option"]');
    addToCart({
      productId: addBtn.dataset.addCard,
      variantId: activeVariant ? activeVariant.dataset.variantId : undefined,
      fragrance: fragranceSelect ? fragranceSelect.value : 'Vanilla',
      customOption: customSelect ? customSelect.value : ''
    });
  }
});

// Hero arch links jump directly to product Quick View or collection
document.querySelectorAll('[data-product-jump]').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    openProductModal(link.dataset.productJump);
  });
});

// ==========================================================================
// Product Quick View Modal (<dialog>)
// ==========================================================================
const productModal = document.getElementById('product-modal');
const modalContent = document.getElementById('modal-product-content');

function installClosedByFallback(dialogEl) {
  if ('closedBy' in HTMLDialogElement.prototype) return;
  let pressedOutside = false;
  const isOutside = (ev) => {
    const r = dialogEl.getBoundingClientRect();
    return ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom;
  };
  dialogEl.addEventListener('pointerdown', (ev) => {
    pressedOutside = isOutside(ev);
  });
  dialogEl.addEventListener('pointerup', (ev) => {
    if (pressedOutside && isOutside(ev)) dialogEl.close();
  });
}

installClosedByFallback(productModal);

document.getElementById('close-product-modal').addEventListener('click', () => {
  productModal.close();
});

function openProductModal(productId) {
  const product = getProduct(productId);
  if (!product) return;

  state.modalProductId = product.id;
  state.modalState = {
    variantId: product.variants[0].id,
    fragrance: product.defaultFragrance,
    customOption: product.customOption ? product.customOption.options[0] : '',
    qty: 1,
    activeImageIdx: 0
  };

  renderProductModal();
  productModal.showModal();
}

function renderProductModal() {
  const product = getProduct(state.modalProductId);
  if (!product) return;

  const currentVariant =
    product.variants.find((v) => v.id === state.modalState.variantId) || product.variants[0];
  const fragrances = getFragrancesForProduct(product);

  const thumbsHTML =
    product.images.length > 1
      ? `<div class="modal-thumbs">
          ${product.images
            .map(
              (src, idx) => `
              <button type="button"
                      class="modal-thumb-btn"
                      data-modal-thumb="${idx}"
                      aria-label="View photo ${idx + 1}"
                      aria-pressed="${idx === state.modalState.activeImageIdx ? 'true' : 'false'}">
                <img src="${escapeHTML(src)}" alt="">
              </button>`
            )
            .join('')}
        </div>`
      : '';

  const variantsHTML = product.variants
    .map(
      (v) => `
      <button type="button"
              class="variant-btn"
              data-modal-variant="${escapeHTML(v.id)}"
              aria-pressed="${v.id === currentVariant.id ? 'true' : 'false'}">
        <span>${escapeHTML(v.label)}</span>
        <span class="variant-price">${formatINR(v.price)}</span>
      </button>`
    )
    .join('');

  const customHTML = product.customOption
    ? `
      <div>
        <label class="control-label" for="modal-custom-select">${escapeHTML(product.customOption.label)}</label>
        <select id="modal-custom-select" class="card-select">
          ${product.customOption.options
            .map(
              (opt) =>
                `<option value="${escapeHTML(opt)}" ${opt === state.modalState.customOption ? 'selected' : ''}>${escapeHTML(opt)}</option>`
            )
            .join('')}
        </select>
      </div>`
    : '';

  const extraNote = product.extraFragranceNote
    ? `<p class="scent-wa-hint">Many more fragrances available for pearl sand wax — <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi ARIKALA! I'd like to know all scents available for ${product.name}.`)}" target="_blank" rel="noopener noreferrer">Ask us on WhatsApp for more</a>.</p>`
    : '';

  modalContent.innerHTML = `
    <div class="modal-grid">
      <div class="modal-gallery">
        <img src="${escapeHTML(product.images[state.modalState.activeImageIdx])}"
             alt="${escapeHTML(product.alt)}"
             class="modal-main-img">
        ${thumbsHTML}
      </div>

      <div class="modal-details">
        <div class="product-meta-row">
          <span class="wax-pill" data-wax="${escapeHTML(product.waxType)}">${escapeHTML(product.waxType)}</span>
          <span class="product-category-label">${escapeHTML(product.categoryLabel)}</span>
        </div>

        <h1 id="modal-product-title">${escapeHTML(product.name)}</h1>
        <p class="product-tagline">${escapeHTML(product.tagline)}</p>
        <p class="product-desc">${escapeHTML(product.description)}</p>

        <ul class="product-points">
          ${product.points.map((pt) => `<li>${escapeHTML(pt)}</li>`).join('')}
        </ul>

        <div class="modal-price-banner">${formatINR(currentVariant.price * state.modalState.qty)}</div>

        <div>
          <span class="control-label">Select Pack / Size</span>
          <div class="variant-group">
            ${variantsHTML}
          </div>
        </div>

        <div>
          <label class="control-label" for="modal-frag-select">Fragrance</label>
          <select id="modal-frag-select" class="card-select">
            ${fragrances
              .map(
                (f) =>
                  `<option value="${escapeHTML(f.id)}" ${f.id === state.modalState.fragrance ? 'selected' : ''}>${escapeHTML(f.label)}</option>`
              )
              .join('')}
          </select>
          ${extraNote}
        </div>

        ${customHTML}

        <div class="product-action-row">
          <div class="qty-stepper" aria-label="Quantity">
            <button type="button" class="qty-btn" data-modal-qty="-1" aria-label="Decrease quantity">−</button>
            <span class="qty-val">${state.modalState.qty}</span>
            <button type="button" class="qty-btn" data-modal-qty="1" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" class="btn btn-burgundy add-to-cart-btn" id="modal-add-btn" autofocus>
            Add to Bag — ${formatINR(currentVariant.price * state.modalState.qty)}
          </button>
        </div>
      </div>
    </div>`;
}

modalContent.addEventListener('click', (e) => {
  const thumbBtn = e.target.closest('[data-modal-thumb]');
  if (thumbBtn) {
    state.modalState.activeImageIdx = Number(thumbBtn.dataset.modalThumb);
    renderProductModal();
    return;
  }

  const varBtn = e.target.closest('[data-modal-variant]');
  if (varBtn) {
    state.modalState.variantId = varBtn.dataset.modalVariant;
    renderProductModal();
    return;
  }

  const qtyBtn = e.target.closest('[data-modal-qty]');
  if (qtyBtn) {
    const delta = Number(qtyBtn.dataset.modalQty);
    state.modalState.qty = Math.max(1, state.modalState.qty + delta);
    renderProductModal();
    return;
  }

  if (e.target.closest('#modal-add-btn')) {
    const productId = state.modalProductId;
    const { variantId, fragrance, customOption, qty } = state.modalState;
    productModal.close();
    addToCart({ productId, variantId, fragrance, customOption, qty });
  }
});

modalContent.addEventListener('change', (e) => {
  if (e.target.id === 'modal-frag-select') {
    state.modalState.fragrance = e.target.value;
  } else if (e.target.id === 'modal-custom-select') {
    state.modalState.customOption = e.target.value;
  }
});

// ==========================================================================
// Build Your Own Gift Hamper
// ==========================================================================
const hamperPickerEl = document.getElementById('hamper-picker');
const hamperSelectedEl = document.getElementById('hamper-selected-list');
const hamperCountPill = document.getElementById('hamper-count-pill');
const hamperGiftboxCheckbox = document.getElementById('hamper-giftbox-checkbox');
const hamperSubtotalEl = document.getElementById('hamper-subtotal');
const hamperBoxFeeEl = document.getElementById('hamper-box-fee');
const hamperGrandTotalEl = document.getElementById('hamper-grand-total');
const addHamperCartBtn = document.getElementById('add-hamper-to-cart-btn');
const waHamperBtn = document.getElementById('whatsapp-hamper-btn');

function initHamperState() {
  PRODUCTS.forEach((p) => {
    state.hamper.items[p.id] = {
      qty: 0,
      variantId: p.variants[0].id,
      fragrance: p.defaultFragrance,
      customOption: p.customOption ? p.customOption.options[0] : ''
    };
  });
}

function renderHamperPicker() {
  hamperPickerEl.innerHTML = PRODUCTS.map((product) => {
    const itemState = state.hamper.items[product.id];
    const fragrances = getFragrancesForProduct(product);

    const variantSelect =
      product.variants.length > 1
        ? `<select class="hamper-mini-select" data-hamper-field="variantId" aria-label="Pack for ${escapeHTML(product.name)}">
            ${product.variants
              .map(
                (v) =>
                  `<option value="${escapeHTML(v.id)}" ${v.id === itemState.variantId ? 'selected' : ''}>${escapeHTML(v.label)} (${formatINR(v.price)})</option>`
              )
              .join('')}
          </select>`
        : `<span class="hamper-mini-select" style="display:inline-flex;align-items:center;">${escapeHTML(product.variants[0].label)} (${formatINR(product.variants[0].price)})</span>`;

    const fragSelect = `<select class="hamper-mini-select" data-hamper-field="fragrance" aria-label="Fragrance for ${escapeHTML(product.name)}">
      ${fragrances
        .map(
          (f) =>
            `<option value="${escapeHTML(f.id)}" ${f.id === itemState.fragrance ? 'selected' : ''}>${escapeHTML(f.id)}</option>`
        )
        .join('')}
    </select>`;

    const customSelect = product.customOption
      ? `<select class="hamper-mini-select" data-hamper-field="customOption" aria-label="${escapeHTML(product.customOption.label)} for ${escapeHTML(product.name)}">
          ${product.customOption.options
            .map(
              (opt) =>
                `<option value="${escapeHTML(opt)}" ${opt === itemState.customOption ? 'selected' : ''}>${escapeHTML(opt)}</option>`
            )
            .join('')}
        </select>`
      : '';

    return `
      <div class="hamper-item-row ${itemState.qty > 0 ? 'has-qty' : ''}" data-hamper-id="${escapeHTML(product.id)}">
        <img src="${escapeHTML(product.images[0])}" alt="" class="hamper-thumb" width="60" height="60" loading="lazy">
        <div class="hamper-item-info">
          <p class="hamper-item-title">${escapeHTML(product.name)}</p>
          <div class="hamper-item-selects">
            ${variantSelect}
            ${fragSelect}
            ${customSelect}
          </div>
        </div>
        <div class="qty-stepper">
          <button type="button" class="qty-btn" data-hamper-step="-1" aria-label="Remove one ${escapeHTML(product.name)} from hamper">−</button>
          <span class="qty-val">${itemState.qty}</span>
          <button type="button" class="qty-btn" data-hamper-step="1" aria-label="Add one ${escapeHTML(product.name)} to hamper">+</button>
        </div>
      </div>`;
  }).join('');
}

function getHamperSelectedList() {
  return PRODUCTS.map((p) => {
    const sel = state.hamper.items[p.id];
    if (!sel || sel.qty <= 0) return null;
    const variant = p.variants.find((v) => v.id === sel.variantId) || p.variants[0];
    return {
      productId: p.id,
      name: p.name,
      image: p.images[0],
      variantId: variant.id,
      variantLabel: variant.label,
      unitPrice: variant.price,
      fragrance: sel.fragrance,
      customOptionLabel: p.customOption ? p.customOption.label : '',
      customOption: sel.customOption || '',
      qty: sel.qty
    };
  }).filter(Boolean);
}

function renderHamperSummary() {
  const selected = getHamperSelectedList();
  const count = selected.reduce((s, item) => s + item.qty, 0);
  const subtotal = selected.reduce((s, item) => s + item.unitPrice * item.qty, 0);
  const boxFee = state.hamper.giftBox ? PRICING.giftBoxFee : 0;
  const estimatedTotal =
    count > 0 ? subtotal + boxFee + PRICING.packagingFee + PRICING.deliveryFee : boxFee;

  hamperCountPill.textContent = `${count} ${count === 1 ? 'item' : 'items'}`;
  hamperSubtotalEl.textContent = formatINR(subtotal);
  hamperBoxFeeEl.textContent = formatINR(boxFee);
  hamperGrandTotalEl.textContent = count > 0 ? formatINR(estimatedTotal) : formatINR(0);

  if (count === 0) {
    hamperSelectedEl.innerHTML =
      '<p class="hamper-empty-msg">Pick candles on the left to start curating your festive hamper.</p>';
  } else {
    hamperSelectedEl.innerHTML = selected
      .map(
        (item) => `
        <div class="hamper-line">
          <div>
            <strong>${escapeHTML(item.name)} × ${item.qty}</strong>
            <span class="hamper-line-meta">${escapeHTML(item.variantLabel)} · ${escapeHTML(item.fragrance)}${item.customOption ? ` · ${escapeHTML(item.customOption)}` : ''}</span>
          </div>
          <span>${formatINR(item.unitPrice * item.qty)}</span>
        </div>`
      )
      .join('');
  }

  addHamperCartBtn.disabled = count === 0;
  waHamperBtn.disabled = count === 0;
}

hamperPickerEl.addEventListener('change', (e) => {
  const row = e.target.closest('[data-hamper-id]');
  if (!row) return;
  const field = e.target.dataset.hamperField;
  if (!field) return;
  state.hamper.items[row.dataset.hamperId][field] = e.target.value;
  renderHamperSummary();
});

hamperPickerEl.addEventListener('click', (e) => {
  const stepBtn = e.target.closest('[data-hamper-step]');
  if (!stepBtn) return;
  const row = stepBtn.closest('[data-hamper-id]');
  const productId = row.dataset.hamperId;
  const delta = Number(stepBtn.dataset.hamperStep);
  const nextQty = Math.max(0, state.hamper.items[productId].qty + delta);
  state.hamper.items[productId].qty = nextQty;

  row.classList.toggle('has-qty', nextQty > 0);
  row.querySelector('.qty-val').textContent = String(nextQty);
  renderHamperSummary();
});

hamperGiftboxCheckbox.addEventListener('change', () => {
  state.hamper.giftBox = hamperGiftboxCheckbox.checked;
  renderHamperSummary();
});

addHamperCartBtn.addEventListener('click', () => {
  const selected = getHamperSelectedList();
  if (!selected.length) return;
  selected.forEach((item) => {
    const existing = state.cart.find(
      (entry) =>
        entry.productId === item.productId &&
        entry.variantId === item.variantId &&
        entry.fragrance === item.fragrance &&
        (entry.customOption || '') === (item.customOption || '')
    );
    if (existing) {
      existing.qty += item.qty;
    } else {
      state.cart.push({
        ...item,
        key: `${item.productId}__${item.variantId}__${item.fragrance}__${item.customOption || 'none'}`
      });
    }
  });
  if (state.hamper.giftBox) {
    state.giftBox = true;
  }
  savePersistedState();
  renderCart();

  // Reset hamper counts cleanly after moving to bag
  initHamperState();
  renderHamperPicker();
  renderHamperSummary();
  showToast('Custom Hamper added', `${selected.length} candle selection(s) moved to your bag`);
});

waHamperBtn.addEventListener('click', () => {
  const selected = getHamperSelectedList();
  if (!selected.length) return;
  const url = buildWhatsAppOrderURL(selected, {
    giftBox: state.hamper.giftBox,
    deliveryArea: state.deliveryArea,
    isHamper: true
  });
  window.open(url, '_blank', 'noopener,noreferrer');
});

// ==========================================================================
// Slide-In Cart Drawer (<dialog>)
// ==========================================================================
const cartDrawer = document.getElementById('cart-drawer');
const openCartBtn = document.getElementById('open-cart-btn');
const closeCartBtn = document.getElementById('close-cart-btn');
const headerCartCount = document.getElementById('header-cart-count');
const cartSubtitle = document.getElementById('cart-drawer-subtitle');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartFooter = document.getElementById('cart-footer');
const cartGiftboxCheckbox = document.getElementById('cart-giftbox-checkbox');
const cartDeliveryInput = document.getElementById('cart-delivery-area');
const cartSubtotalEl = document.getElementById('cart-subtotal');
const cartPackagingEl = document.getElementById('cart-packaging');
const cartDeliveryEl = document.getElementById('cart-delivery');
const cartGiftboxLine = document.getElementById('cart-giftbox-line');
const cartGiftboxFeeEl = document.getElementById('cart-giftbox-fee');
const cartTotalEl = document.getElementById('cart-total');
const waCheckoutBtn = document.getElementById('whatsapp-checkout-btn');
const clearCartBtn = document.getElementById('clear-cart-btn');

function openCartDrawer() {
  renderCart();
  cartDrawer.showModal();
  openCartBtn.setAttribute('aria-expanded', 'true');
}

function closeCartDrawer() {
  cartDrawer.close();
  openCartBtn.setAttribute('aria-expanded', 'false');
}

openCartBtn.addEventListener('click', openCartDrawer);
closeCartBtn.addEventListener('click', closeCartDrawer);
cartDrawer.addEventListener('click', (e) => {
  if (e.target.hasAttribute('data-close-drawer')) closeCartDrawer();
});
cartDrawer.addEventListener('close', () => {
  openCartBtn.setAttribute('aria-expanded', 'false');
});

function renderCart() {
  const totals = computeCartTotals();
  headerCartCount.textContent = String(totals.itemCount);
  cartSubtitle.textContent = `${totals.itemCount} ${totals.itemCount === 1 ? 'item' : 'items'} selected`;

  cartGiftboxCheckbox.checked = state.giftBox;
  if (cartDeliveryInput.value !== state.deliveryArea) {
    cartDeliveryInput.value = state.deliveryArea;
  }

  if (!totals.hasItems) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <h2>Your festive bag is empty</h2>
        <p>Explore our small-batch tealights, snow globe jars, and sculptural soy candles to start gifting.</p>
        <button type="button" class="btn btn-burgundy" id="empty-shop-btn">Browse Collection</button>
      </div>`;
    cartFooter.hidden = true;
    return;
  }

  cartFooter.hidden = false;
  cartItemsContainer.innerHTML = state.cart
    .map(
      (item, index) => `
      <article class="cart-item">
        <img src="${escapeHTML(item.image)}" alt="" class="cart-item-img" width="64" height="64">
        <div class="cart-item-body">
          <div class="cart-item-top">
            <h2 class="cart-item-title">${escapeHTML(item.name)}</h2>
            <button type="button" class="cart-remove-btn" data-cart-remove="${index}">Remove</button>
          </div>
          <p class="cart-item-meta">${escapeHTML(item.variantLabel)} · ${escapeHTML(item.fragrance)}${item.customOption ? ` · ${escapeHTML(item.customOption)}` : ''}</p>
          <div class="cart-item-bottom">
            <div class="qty-stepper">
              <button type="button" class="qty-btn" data-cart-step="${index}" data-delta="-1" aria-label="Decrease quantity of ${escapeHTML(item.name)}">−</button>
              <span class="qty-val">${item.qty}</span>
              <button type="button" class="qty-btn" data-cart-step="${index}" data-delta="1" aria-label="Increase quantity of ${escapeHTML(item.name)}">+</button>
            </div>
            <span class="cart-line-price">${formatINR(item.unitPrice * item.qty)}</span>
          </div>
        </div>
      </article>`
    )
    .join('');

  cartSubtotalEl.textContent = formatINR(totals.subtotal);
  cartPackagingEl.textContent = formatINR(totals.packaging);
  cartDeliveryEl.textContent = formatINR(totals.delivery);
  cartGiftboxLine.hidden = !state.giftBox;
  cartGiftboxFeeEl.textContent = formatINR(totals.giftBox);
  cartTotalEl.textContent = formatINR(totals.total);

  waCheckoutBtn.href = buildWhatsAppOrderURL(state.cart, {
    giftBox: state.giftBox,
    deliveryArea: state.deliveryArea
  });
}

cartItemsContainer.addEventListener('click', (e) => {
  if (e.target.id === 'empty-shop-btn') {
    closeCartDrawer();
    document.getElementById('collection').scrollIntoView({ behavior: 'smooth' });
    return;
  }

  const removeBtn = e.target.closest('[data-cart-remove]');
  if (removeBtn) {
    state.cart.splice(Number(removeBtn.dataset.cartRemove), 1);
    savePersistedState();
    renderCart();
    return;
  }

  const stepBtn = e.target.closest('[data-cart-step]');
  if (stepBtn) {
    const idx = Number(stepBtn.dataset.cartStep);
    const delta = Number(stepBtn.dataset.delta);
    const target = state.cart[idx];
    if (!target) return;
    target.qty += delta;
    if (target.qty <= 0) state.cart.splice(idx, 1);
    savePersistedState();
    renderCart();
  }
});

cartGiftboxCheckbox.addEventListener('change', () => {
  state.giftBox = cartGiftboxCheckbox.checked;
  savePersistedState();
  renderCart();
});

cartDeliveryInput.addEventListener('input', () => {
  state.deliveryArea = cartDeliveryInput.value;
  savePersistedState();
  if (state.cart.length > 0) {
    waCheckoutBtn.href = buildWhatsAppOrderURL(state.cart, {
      giftBox: state.giftBox,
      deliveryArea: state.deliveryArea
    });
  }
});

clearCartBtn.addEventListener('click', () => {
  state.cart = [];
  state.giftBox = false;
  savePersistedState();
  renderCart();
});

// ==========================================================================
// Mobile Navigation Drawer (<dialog>)
// ==========================================================================
const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const closeMobileNavBtn = document.getElementById('close-mobile-nav-btn');

mobileMenuBtn.addEventListener('click', () => {
  mobileNavDrawer.showModal();
  mobileMenuBtn.setAttribute('aria-expanded', 'true');
});

closeMobileNavBtn.addEventListener('click', () => {
  mobileNavDrawer.close();
});

mobileNavDrawer.addEventListener('click', (e) => {
  if (e.target.hasAttribute('data-close-mobile-nav') || e.target.closest('.mobile-nav-links a')) {
    mobileNavDrawer.close();
  }
});

mobileNavDrawer.addEventListener('close', () => {
  mobileMenuBtn.setAttribute('aria-expanded', 'false');
});

// ==========================================================================
// Bulk & Corporate Preset Selector
// ==========================================================================
const corporateWaBtn = document.getElementById('corporate-wa-btn');
const presetChips = document.querySelectorAll('[data-bulk-preset]');

presetChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    presetChips.forEach((c) => c.classList.remove('is-selected'));
    chip.classList.add('is-selected');
    const msg = `Hi ARIKALA! I'd like to enquire about bulk / corporate gifting rates for: ${chip.dataset.bulkPreset}.`;
    corporateWaBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  });
});

// ==========================================================================
// Toast Notification (popover="manual" + polite screen reader announcement)
// ==========================================================================
const toastEl = document.getElementById('cart-toast');
const toastTitle = document.getElementById('toast-title');
const toastDetail = document.getElementById('toast-detail');
const toastOpenCart = document.getElementById('toast-open-cart');
const srAnnouncer = document.getElementById('sr-announcer');

let toastTimer = null;
const supportsPopover = Object.hasOwn(HTMLElement.prototype, 'popover');

if (!supportsPopover) {
  import('https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js').catch(() => {});
}

function hideToast() {
  clearTimeout(toastTimer);
  try {
    if (typeof toastEl.hidePopover === 'function' && toastEl.matches(':popover-open')) {
      toastEl.hidePopover();
    } else {
      toastEl.classList.remove(':popover-open');
    }
  } catch {
    toastEl.classList.remove(':popover-open');
  }
}

function scheduleToastHide() {
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    if (!toastEl.matches(':hover') && !toastEl.matches(':focus-within')) {
      hideToast();
    }
  }, 4200);
}

function showToast(title, detail) {
  toastTitle.textContent = `Added: ${title}`;
  toastDetail.textContent = detail;

  if (srAnnouncer) {
    srAnnouncer.textContent = `Added ${title}, ${detail}, to your festive bag.`;
  }

  try {
    if (typeof toastEl.showPopover === 'function') {
      toastEl.showPopover();
    } else {
      toastEl.classList.add(':popover-open');
    }
  } catch {
    toastEl.classList.add(':popover-open');
  }
  scheduleToastHide();
}

toastEl.addEventListener('focusout', scheduleToastHide);
toastEl.addEventListener('mouseleave', scheduleToastHide);

toastOpenCart.addEventListener('click', () => {
  hideToast();
  openCartDrawer();
});

// ==========================================================================
// Sticky Navbar Shadow & Smooth Scroll Reveals
// ==========================================================================
const siteHeader = document.getElementById('site-header');
window.addEventListener(
  'scroll',
  () => {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 20);
  },
  { passive: true }
);

function initScrollReveals() {
  const nodes = document.querySelectorAll('.reveal');
  if (
    !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    nodes.forEach((n) => n.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  nodes.forEach((n) => observer.observe(n));
}

// ==========================================================================
// Subtle Hero Snowflake & Warm Gold Bokeh Canvas
// ==========================================================================
function initHeroParticles() {
  const canvas = document.getElementById('hero-particles');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  let rafId = null;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(34, Math.max(16, Math.floor(width / 42)));
    particles = Array.from({ length: count }, (_, idx) => {
      const isBokeh = idx % 4 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: isBokeh ? 10 + Math.random() * 22 : 1.1 + Math.random() * 1.8,
        vy: isBokeh ? 0.12 + Math.random() * 0.16 : 0.25 + Math.random() * 0.35,
        vx: (Math.random() - 0.5) * 0.22,
        alpha: isBokeh ? 0.04 + Math.random() * 0.05 : 0.22 + Math.random() * 0.35,
        isBokeh
      };
    });
  }

  function tick() {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.y += p.vy;
      p.x += p.vx;
      if (p.y - p.r > height) {
        p.y = -p.r;
        p.x = Math.random() * width;
      }
      if (p.x < -p.r) p.x = width + p.r;
      if (p.x > width + p.r) p.x = -p.r;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.isBokeh
        ? `rgba(212, 175, 106, ${p.alpha})`
        : `rgba(255, 250, 240, ${p.alpha})`;
      ctx.fill();
    }
    rafId = requestAnimationFrame(tick);
  }

  resize();
  tick();

  let resizeTimeout = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(resize, 150);
  });

  // Pause animation cleanly when tab is hidden to save battery
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !rafId) {
      tick();
    }
  });
}

// ==========================================================================
// Boot
// ==========================================================================
loadPersistedState();
initHamperState();
renderProducts();
renderHamperPicker();
renderHamperSummary();
renderCart();
initScrollReveals();
initHeroParticles();

