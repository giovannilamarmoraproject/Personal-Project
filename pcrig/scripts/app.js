/* ==========================================================================
   PCrig — Core Interactive App (Cart, Product Modal, Shop Filters, Forms)
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.PCRIG_DATA;
  if (!DATA) return;

  const CART_KEY = 'pcrig_cart_v1';
  const CHECKOUT_META_KEY = 'pcrig_checkout_meta_v1';
  const EUR = new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2
  });

  // Progressive reveal opt-in
  document.documentElement.classList.add('js-ready');

  /* ------------------------------------------------------------------------
     State & Helpers
     ------------------------------------------------------------------------ */
  let cart = loadCart();
  const savedMeta = loadCheckoutMeta();
  let shippingMode = savedMeta.shippingMode || 'pickup'; // 'pickup' (0€) or 'courier' (9.90€)
  let promoApplied = Boolean(savedMeta.promoApplied);

  function loadCheckoutMeta() {
    try {
      const raw = localStorage.getItem(CHECKOUT_META_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveCheckoutMeta() {
    try {
      localStorage.setItem(CHECKOUT_META_KEY, JSON.stringify({ shippingMode, promoApplied }));
    } catch {
      // ignore
    }
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues in private mode
    }
  }

  function getProduct(id) {
    return DATA.products.find((p) => p.id === id);
  }

  function waLink(message) {
    return `https://wa.me/${DATA.business.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  const WA_ICON = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.28-1.65a11.88 11.88 0 0 0 5.78 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.18-3.47-8.42zM12.06 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.45 9.88-9.91 9.88zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z"/></svg>`;

  function getStoreOpenStatus() {
    const now = new Date();
    const day = now.getDay();
    const mins = now.getHours() * 60 + now.getMinutes();
    const mOpen = 9 * 60 + 30;
    const mClose = 12 * 60 + 30;
    const aOpen = 15 * 60;
    const aClose = 19 * 60;

    if (day >= 1 && day <= 5) {
      if (mins >= mOpen && mins < mClose) {
        return { state: 'open', text: 'Aperto ora • Chiude alle 12:30' };
      }
      if (mins >= aOpen && mins < aClose) {
        return { state: 'open', text: 'Aperto ora • Chiude alle 19:00' };
      }
      if (mins < mOpen) {
        return { state: 'closed', text: 'Chiuso ora • Apre oggi alle 09:30' };
      }
      if (mins >= mClose && mins < aOpen) {
        return { state: 'closed', text: 'Chiuso per pausa • Apre oggi alle 15:00' };
      }
      if (day === 5) {
        return { state: 'closed', text: 'Chiuso ora • Apre Lunedì alle 09:30' };
      }
      return { state: 'closed', text: 'Chiuso ora • Apre domani alle 09:30' };
    }

    if (day === 6) {
      return { state: 'warning', text: 'Sabato su appuntamento • Apre Lunedì alle 09:30' };
    }
    return { state: 'closed', text: 'Chiuso ora • Apre Lunedì alle 09:30' };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ------------------------------------------------------------------------
     Toast Notifications
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    let el = document.getElementById('pcrig-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'pcrig-toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2600);
  }

  /* ------------------------------------------------------------------------
     Shared Dialogs (Product Detail & Cart Drawer)
     ------------------------------------------------------------------------ */
  function ensureSharedDialogs() {
    if (!document.getElementById('product-modal')) {
      const productDialog = document.createElement('dialog');
      productDialog.id = 'product-modal';
      productDialog.className = 'modal-dialog';
      productDialog.setAttribute('aria-labelledby', 'pm-title');
      productDialog.innerHTML = `
        <div class="dialog-shell">
          <div class="dialog-header">
            <div>
              <span class="badge badge--accent" id="pm-cat"></span>
              <h3 id="pm-title" style="margin-top:6px;"></h3>
            </div>
            <button type="button" class="icon-btn" data-close-dialog aria-label="Chiudi scheda prodotto">✕</button>
          </div>
          <div class="dialog-body" id="pm-body"></div>
          <div class="dialog-footer" id="pm-footer"></div>
        </div>
      `;
      document.body.appendChild(productDialog);
      setupLightDismiss(productDialog);
    }

    if (!document.getElementById('cart-drawer')) {
      const cartDialog = document.createElement('dialog');
      cartDialog.id = 'cart-drawer';
      cartDialog.className = 'cart-drawer';
      cartDialog.setAttribute('aria-labelledby', 'cd-title');
      cartDialog.innerHTML = `
        <div class="dialog-shell">
          <div class="dialog-header">
            <h3 id="cd-title">Il tuo Carrello</h3>
            <button type="button" class="icon-btn" data-close-dialog aria-label="Chiudi carrello">✕</button>
          </div>
          <div class="dialog-body" id="cd-body"></div>
          <div class="dialog-footer" id="cd-footer"></div>
        </div>
      `;
      document.body.appendChild(cartDialog);
      setupLightDismiss(cartDialog);
    }
  }

  function setupLightDismiss(dialog) {
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog || e.target.closest('[data-close-dialog]')) {
        dialog.close();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Cart Logic & Rendering
     ------------------------------------------------------------------------ */
  function addToCart(productId) {
    const product = getProduct(productId);
    if (!product) return;
    const existing = cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: productId, qty: 1 });
    }
    saveCart();
    updateCartBadges();
    renderCartDrawer();
    showToast(`✓ ${product.name} aggiunto al carrello`);
  }

  function updateQty(productId, delta) {
    const item = cart.find((i) => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter((i) => i.id !== productId);
    }
    saveCart();
    updateCartBadges();
    renderCartDrawer();
  }

  function updateCartBadges() {
    const count = cart.reduce((sum, i) => sum + i.qty, 0);
    document.querySelectorAll('[data-cart-badge]').forEach((badge) => {
      badge.textContent = count;
      badge.setAttribute('data-count', String(count));
    });
  }

  function openCart() {
    ensureSharedDialogs();
    renderCartDrawer();
    document.getElementById('cart-drawer').showModal();
  }

  function renderCartDrawer() {
    const body = document.getElementById('cd-body');
    const footer = document.getElementById('cd-footer');
    if (!body || !footer) return;

    if (cart.length === 0) {
      body.innerHTML = `
        <div style="text-align:center; padding: 48px 16px;">
          <div style="font-size:2.4rem; margin-bottom:12px;">🛒</div>
          <h4 style="margin-bottom:8px;">Il carrello è vuoto</h4>
          <p style="color:var(--text-secondary); font-size:0.92rem; margin-bottom:20px;">
            Esplora i nostri PC Gaming, Workstation e Notebook pronti alla consegna o assemblati su misura a Desio.
          </p>
          <a href="shop.html" class="btn btn-primary">Vai allo Shop</a>
        </div>
      `;
      footer.innerHTML = '';
      return;
    }

    let subtotal = 0;
    const itemsHtml = cart
      .map((entry) => {
        const p = getProduct(entry.id);
        if (!p) return '';
        subtotal += p.price * entry.qty;
        return `
          <div class="cart-item">
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy" />
            <div>
              <div style="display:flex; justify-content:space-between; gap:8px; align-items:flex-start;">
                <strong style="font-size:0.95rem; line-height:1.25;">${escapeHtml(p.name)}</strong>
                <button type="button" data-remove-id="${escapeHtml(p.id)}" aria-label="Rimuovi ${escapeHtml(p.name)}" style="color:var(--text-muted); font-size:0.85rem;">✕</button>
              </div>
              <div style="font-size:0.8rem; color:var(--text-muted); margin-top:2px;">${escapeHtml(p.categoryLabel)}</div>
              <div style="display:flex; justify-content:space-between; align-items:center; margin-top:10px;">
                <div class="qty-stepper" aria-label="Quantità">
                  <button type="button" data-qty-id="${escapeHtml(p.id)}" data-qty-delta="-1" aria-label="Diminuisci quantità">−</button>
                  <span>${entry.qty}</span>
                  <button type="button" data-qty-id="${escapeHtml(p.id)}" data-qty-delta="1" aria-label="Aumenta quantità">+</button>
                </div>
                <strong style="font-family:var(--font-mono); font-size:0.92rem;">${EUR.format(p.price * entry.qty)}</strong>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    const discount = promoApplied ? subtotal * 0.05 : 0;
    const shipping = shippingMode === 'courier' ? 9.9 : 0;
    const total = subtotal - discount + shipping;

    body.innerHTML = `
      <div>${itemsHtml}</div>
      <div style="margin-top:20px; display:flex; flex-direction:column; gap:10px;">
        <label style="font-size:0.82rem; font-weight:600; color:var(--text-secondary);">Modalità di consegna</label>
        <div style="display:grid; gap:8px;">
          <label class="contact-chip" style="cursor:pointer;">
            <input type="radio" name="cart-shipping" value="pickup" ${shippingMode === 'pickup' ? 'checked' : ''} style="accent-color:var(--accent);" />
            <div>
              <strong>Ritiro in sede a Desio (Via Villani 4)</strong>
              <small>Gratuito — Controllo e consegna di persona</small>
            </div>
          </label>
          <label class="contact-chip" style="cursor:pointer;">
            <input type="radio" name="cart-shipping" value="courier" ${shippingMode === 'courier' ? 'checked' : ''} style="accent-color:var(--accent);" />
            <div>
              <strong>Corriere Espresso Assicurato</strong>
              <small>€9,90 in tutta Italia con imballo anti-urto</small>
            </div>
          </label>
        </div>

        <div style="display:flex; gap:8px; margin-top:6px;">
          <input type="text" id="promo-input" class="input-control" placeholder="Codice promo (es. PCRIG5)" value="${promoApplied ? 'PCRIG5' : ''}" style="padding:9px 12px; font-size:0.86rem;" />
          <button type="button" id="apply-promo-btn" class="btn btn-secondary btn-sm">Applica</button>
        </div>
      </div>
    `;

    const waSummary = cart
      .map((i) => {
        const p = getProduct(i.id);
        return p ? `- ${i.qty}x ${p.name} (${EUR.format(p.price)})` : '';
      })
      .join('\n');

    footer.innerHTML = `
      <div class="cart-summary-row"><span>Subtotale</span><span>${EUR.format(subtotal)}</span></div>
      ${promoApplied ? `<div class="cart-summary-row" style="color:#34d399;"><span>Sconto PCRIG5 (-5%)</span><span>−${EUR.format(discount)}</span></div>` : ''}
      <div class="cart-summary-row"><span>Consegna</span><span>${shipping === 0 ? 'Gratis' : EUR.format(shipping)}</span></div>
      <div class="cart-summary-row cart-summary-row--total"><span>Totale</span><span>${EUR.format(total)}</span></div>
      <button type="button" id="checkout-demo-btn" class="btn btn-primary btn-block">Procedi al Checkout →</button>
      <a href="${waLink(`Ciao PCrig! Vorrei informazioni/ordinare questo carrello:\n${waSummary}\nConsegna: ${shipping === 0 ? 'Ritiro in sede Desio' : 'Corriere €9,90'}\nTotale stimato: ${EUR.format(total)}`)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm btn-block">${WA_ICON} Chiedi su WhatsApp</a>
    `;

    // Bind dynamic cart events
    body.querySelectorAll('[data-qty-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        updateQty(btn.dataset.qtyId, Number(btn.dataset.qtyDelta));
      });
    });
    body.querySelectorAll('[data-remove-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        cart = cart.filter((i) => i.id !== btn.dataset.removeId);
        saveCart();
        updateCartBadges();
        renderCartDrawer();
      });
    });
    body.querySelectorAll('input[name="cart-shipping"]').forEach((radio) => {
      radio.addEventListener('change', (e) => {
        shippingMode = e.target.value;
        saveCheckoutMeta();
        renderCartDrawer();
      });
    });
    const promoBtn = document.getElementById('apply-promo-btn');
    if (promoBtn) {
      promoBtn.addEventListener('click', () => {
        const val = (document.getElementById('promo-input')?.value || '').trim().toUpperCase();
        if (val === 'PCRIG5') {
          promoApplied = true;
          showToast('✓ Codice PCRIG5 applicato (-5%)');
        } else {
          promoApplied = false;
          showToast('Codice non valido. Prova PCRIG5');
        }
        saveCheckoutMeta();
        renderCartDrawer();
      });
    }
    const checkoutBtn = document.getElementById('checkout-demo-btn');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        saveCheckoutMeta();
        window.location.href = 'checkout.html';
      });
    }
  }

  /* ------------------------------------------------------------------------
     Dedicated Checkout Page (checkout.html — 3 Steps + Sticky Order Summary)
     ------------------------------------------------------------------------ */
  function initCheckoutPage() {
    const root = document.getElementById('checkout-page-root');
    if (!root) return;

    let step = 1;
    let customer = { name: '', email: '', phone: '', fiscal: '', address: '', city: '' };
    let paymentMethod = 'Carta di Credito / Debito (Stripe)';
    let confirmedOrder = null;

    function computeTotals(items) {
      const subtotal = items.reduce((s, i) => s + i.product.price * i.qty, 0);
      const discount = promoApplied ? subtotal * 0.05 : 0;
      const shipping = shippingMode === 'courier' ? 9.9 : 0;
      const total = subtotal - discount + shipping;
      return { subtotal, discount, shipping, total };
    }

    function renderSummarySidebar(items, totals, editable) {
      const itemsRows = items
        .map(
          (i) => `
          <div class="cart-item" style="padding-block:10px;">
            <img src="${escapeHtml(i.product.image)}" alt="${escapeHtml(i.product.name)}" />
            <div>
              <strong style="font-size:0.88rem; display:block;">${escapeHtml(i.product.name)}</strong>
              <span style="font-size:0.78rem; color:var(--text-muted);">Quantità: ${i.qty}</span>
              <div style="font-family:var(--font-mono); font-size:0.86rem; margin-top:4px; color:#fff;">${EUR.format(i.product.price * i.qty)}</div>
            </div>
          </div>
        `
        )
        .join('');

      return `
        <aside class="card checkout-sidebar">
          <h3>Riepilogo Ordine</h3>
          <div>${itemsRows}</div>
          ${
            editable
              ? `
            <div style="display:flex; gap:8px;">
              <input type="text" id="co-promo-input" class="input-control" placeholder="Codice promo (PCRIG5)" value="${promoApplied ? 'PCRIG5' : ''}" style="padding:9px 12px; font-size:0.84rem;" />
              <button type="button" id="co-apply-promo" class="btn btn-secondary btn-sm">Applica</button>
            </div>`
              : ''
          }
          <div style="display:flex; flex-direction:column; gap:8px; padding-top:8px; border-top:1px solid var(--border-subtle);">
            <div class="cart-summary-row"><span>Subtotale</span><span>${EUR.format(totals.subtotal)}</span></div>
            ${promoApplied ? `<div class="cart-summary-row" style="color:#34d399;"><span>Sconto PCRIG5 (-5%)</span><span>−${EUR.format(totals.discount)}</span></div>` : ''}
            <div class="cart-summary-row"><span>Consegna</span><span>${totals.shipping === 0 ? 'Gratis (Ritiro a Desio)' : EUR.format(totals.shipping)}</span></div>
            <div class="cart-summary-row cart-summary-row--total"><span>Totale</span><span>${EUR.format(totals.total)}</span></div>
          </div>
          <p style="font-size:0.76rem; color:var(--text-muted); margin-top:4px;">
            Garanzia Italia 24 mesi • Spedizione assicurata o ritiro gratuito in Via Villani 4, Desio.
          </p>
        </aside>
      `;
    }

    function render() {
      if (step === 3 && confirmedOrder) {
        const { orderNum, itemsSnapshot, totals, waMsg } = confirmedOrder;
        root.innerHTML = `
          <div class="checkout-layout">
            <div class="card">
              <div class="checkout-steps">
                <div class="checkout-step is-done">✓ 1. Dati &amp; Consegna</div>
                <div class="checkout-step is-done">✓ 2. Pagamento</div>
                <div class="checkout-step is-done">✓ 3. Confermato</div>
              </div>
              <div class="order-confirm-box">
                <div class="order-check-circle" aria-hidden="true">✓</div>
                <div>
                  <span class="badge badge--success">Ordine Confermato (Simulazione)</span>
                  <h2 style="margin-top:10px; font-size:1.7rem;">Grazie ${escapeHtml(customer.name)}!</h2>
                  <p style="color:var(--text-secondary); font-size:0.94rem; margin-top:6px;">
                    Il tuo ordine <strong style="color:#fff; font-family:var(--font-mono);">#${orderNum}</strong> è stato registrato con successo. Riepilogo inviato a <strong>${escapeHtml(customer.email)}</strong>.
                  </p>
                </div>

                <ul class="specs-list" style="width:100%; text-align:left;">
                  <li><span>Cliente</span><span>${escapeHtml(customer.name)} (${escapeHtml(customer.phone)})</span></li>
                  <li><span>Fatturazione</span><span>${escapeHtml(customer.fiscal)}</span></li>
                  <li><span>Consegna</span><span>${totals.shipping === 0 ? 'Ritiro gratuito — Via F. Villani 4, Desio (MB)' : escapeHtml(`${customer.address}, ${customer.city}`)}</span></li>
                  <li><span>Pagamento</span><span>${escapeHtml(paymentMethod)}</span></li>
                  <li><span>Totale</span><span style="color:#34d399; font-weight:700;">${EUR.format(totals.total)}</span></li>
                </ul>

                <div style="display:flex; flex-wrap:wrap; gap:10px; width:100%; margin-top:8px;">
                  <a href="${waLink(waMsg)}" target="_blank" rel="noopener" class="btn btn-whatsapp" style="flex:1;">${WA_ICON} Invia Riepilogo su WhatsApp</a>
                  <a href="shop.html" class="btn btn-secondary">Torna allo Shop</a>
                </div>
              </div>
            </div>
            ${renderSummarySidebar(itemsSnapshot, totals, false)}
          </div>
        `;
        return;
      }

      const items = cart.map((i) => ({ ...i, product: getProduct(i.id) })).filter((i) => i.product);
      if (items.length === 0) {
        root.innerHTML = `
          <div class="card" style="text-align:center; padding:56px 24px; max-width:600px; margin-inline:auto;">
            <div style="font-size:2.6rem; margin-bottom:12px;">🛒</div>
            <h2>Il tuo carrello è vuoto</h2>
            <p style="margin:10px auto 22px; max-width:44ch;">Aggiungi un PC Gaming, una Workstation o un Notebook dallo shop per simulare l'acquisto completo fino alla conferma.</p>
            <a href="shop.html" class="btn btn-primary">Esplora lo Shop PC →</a>
          </div>
        `;
        return;
      }

      const totals = computeTotals(items);
      const rate3 = EUR.format(totals.total / 3);
      const rate24 = EUR.format(totals.total / 24);

      if (step === 1) {
        root.innerHTML = `
          <div class="checkout-layout">
            <div class="card">
              <div class="checkout-steps">
                <div class="checkout-step is-active">1. Dati &amp; Consegna</div>
                <div class="checkout-step">2. Pagamento</div>
                <div class="checkout-step">3. Conferma</div>
              </div>

              <form id="co-page-step1" class="form-grid">
                <div style="display:grid; gap:8px; margin-bottom:6px;">
                  <label style="font-size:0.83rem; font-weight:600; color:var(--text-secondary);">Modalità di Consegna</label>
                  <div class="form-grid form-grid--2">
                    <label class="payment-option">
                      <input type="radio" name="co-shipping" value="pickup" ${shippingMode === 'pickup' ? 'checked' : ''} />
                      <div>
                        <strong style="display:block; font-size:0.88rem;">Ritiro a Desio (Gratis)</strong>
                        <small style="color:var(--text-secondary); font-size:0.76rem;">Via F. Villani 4, Desio (MB)</small>
                      </div>
                    </label>
                    <label class="payment-option">
                      <input type="radio" name="co-shipping" value="courier" ${shippingMode === 'courier' ? 'checked' : ''} />
                      <div>
                        <strong style="display:block; font-size:0.88rem;">Corriere Assicurato (€9,90)</strong>
                        <small style="color:var(--text-secondary); font-size:0.76rem;">Consegna in tutta Italia</small>
                      </div>
                    </label>
                  </div>
                </div>

                <div class="form-grid form-grid--2">
                  <div class="form-group">
                    <label for="co-name">Nome e Cognome *</label>
                    <input id="co-name" name="name" type="text" class="input-control" value="${escapeHtml(customer.name)}" placeholder="Es. Marco Rossi" required autocomplete="name" />
                  </div>
                  <div class="form-group">
                    <label for="co-phone">Telefono / WhatsApp *</label>
                    <input id="co-phone" name="phone" type="tel" class="input-control" value="${escapeHtml(customer.phone)}" placeholder="Es. 333 1234567" required autocomplete="tel" />
                  </div>
                </div>

                <div class="form-grid form-grid--2">
                  <div class="form-group">
                    <label for="co-email">Email per conferma ordine *</label>
                    <input id="co-email" name="email" type="email" class="input-control" value="${escapeHtml(customer.email)}" placeholder="Es. marco@email.it" required autocomplete="email" />
                  </div>
                  <div class="form-group">
                    <label for="co-fiscal">Codice Fiscale o P.IVA *</label>
                    <input id="co-fiscal" name="fiscal" type="text" class="input-control" value="${escapeHtml(customer.fiscal)}" placeholder="Obbligatorio per fatturazione" required />
                  </div>
                </div>

                ${
                  shippingMode === 'courier'
                    ? `
                  <div class="form-grid form-grid--2">
                    <div class="form-group">
                      <label for="co-address">Indirizzo di spedizione *</label>
                      <input id="co-address" name="address" type="text" class="input-control" value="${escapeHtml(customer.address)}" placeholder="Via e numero civico" required autocomplete="street-address" />
                    </div>
                    <div class="form-group">
                      <label for="co-city">CAP e Città *</label>
                      <input id="co-city" name="city" type="text" class="input-control" value="${escapeHtml(customer.city)}" placeholder="Es. 20832 Desio (MB)" required />
                    </div>
                  </div>`
                    : ''
                }

                <div style="display:flex; justify-content:flex-end; margin-top:8px;">
                  <button type="submit" class="btn btn-primary">Continua al Pagamento →</button>
                </div>
              </form>
            </div>
            ${renderSummarySidebar(items, totals, true)}
          </div>
        `;

        root.querySelectorAll('input[name="co-shipping"]').forEach((r) => {
          r.addEventListener('change', (e) => {
            shippingMode = e.target.value;
            saveCheckoutMeta();
            render();
          });
        });

        document.getElementById('co-page-step1').addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          customer = {
            name: fd.get('name') || '',
            phone: fd.get('phone') || '',
            email: fd.get('email') || '',
            fiscal: fd.get('fiscal') || '',
            address: fd.get('address') || '',
            city: fd.get('city') || ''
          };
          step = 2;
          render();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      } else if (step === 2) {
        const methods = [
          { val: 'Carta di Credito / Debito (Stripe)', sub: 'Visa, MasterCard, American Express — Conferma immediata', isCard: true },
          { val: `PayPal (3 Rate da ${rate3})`, sub: 'Dividi in 3 rate senza interessi con Protezione Acquisti PayPal' },
          { val: `Finanziamento (es. 24 rate da ~${rate24})`, sub: 'Rateizzazione 12, 24 o 48 mesi soggetta ad approvazione' },
          { val: 'Bonifico Bancario', sub: 'Coordinate inviate via email • Lavorazione in 1–2 gg lavorativi' },
          { val: 'Satispay', sub: 'Pagamento rapido dall’app Satispay o in sede a Desio' }
        ];

        root.innerHTML = `
          <div class="checkout-layout">
            <div class="card">
              <div class="checkout-steps">
                <div class="checkout-step is-done">✓ 1. Dati &amp; Consegna</div>
                <div class="checkout-step is-active">2. Pagamento</div>
                <div class="checkout-step">3. Conferma</div>
              </div>

              <form id="co-page-step2" class="form-grid">
                <div style="display:grid; gap:10px;">
                  ${methods
                    .map(
                      (m) => `
                    <label class="payment-option">
                      <input type="radio" name="payment" value="${escapeHtml(m.val)}" ${paymentMethod === m.val ? 'checked' : ''} />
                      <div>
                        <strong style="display:block; font-size:0.9rem;">${escapeHtml(m.val)}</strong>
                        <small style="color:var(--text-secondary); font-size:0.78rem;">${escapeHtml(m.sub)}</small>
                      </div>
                    </label>
                  `
                    )
                    .join('')}
                </div>

                ${
                  paymentMethod.startsWith('Carta')
                    ? `
                  <div class="checkout-card-fields form-grid">
                    <span style="font-size:0.76rem; color:var(--text-muted); font-family:var(--font-mono);">DATI CARTA DEMO (NESSUN ADDEBITO REALE)</span>
                    <div class="form-group">
                      <label for="cc-num">Numero Carta</label>
                      <input id="cc-num" type="text" class="input-control" value="4242 •••• •••• 4242" />
                    </div>
                    <div class="form-grid form-grid--2">
                      <div class="form-group">
                        <label for="cc-exp">Scadenza</label>
                        <input id="cc-exp" type="text" class="input-control" value="12 / 29" />
                      </div>
                      <div class="form-group">
                        <label for="cc-cvc">CVC</label>
                        <input id="cc-cvc" type="text" class="input-control" value="424" />
                      </div>
                    </div>
                  </div>`
                    : ''
                }

                <label class="filter-toggle-check" style="margin-top:4px;">
                  <input type="checkbox" required checked />
                  <span>Accetto le <a href="info-legali.html#condizioni-di-vendita" target="_blank" style="color:#ff6b78; text-decoration:underline;">Condizioni di Vendita</a> e la <a href="info-legali.html#privacy-policy" target="_blank" style="color:#ff6b78; text-decoration:underline;">Privacy Policy</a></span>
                </label>

                <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px; margin-top:8px;">
                  <button type="button" id="co-page-back" class="btn btn-secondary">← Modifica Dati</button>
                  <button type="submit" class="btn btn-primary">Paga e Conferma Ordine (${EUR.format(totals.total)}) ✓</button>
                </div>
              </form>
            </div>
            ${renderSummarySidebar(items, totals, true)}
          </div>
        `;

        root.querySelectorAll('input[name="payment"]').forEach((r) => {
          r.addEventListener('change', (e) => {
            paymentMethod = e.target.value;
            render();
          });
        });

        document.getElementById('co-page-back').addEventListener('click', () => {
          step = 1;
          render();
        });

        document.getElementById('co-page-step2').addEventListener('submit', (e) => {
          e.preventDefault();
          const orderNum = `PCR-2026-${Math.floor(1000 + Math.random() * 9000)}`;
          const itemsText = items.map((i) => `- ${i.qty}x ${i.product.name} (${EUR.format(i.product.price)})`).join('\n');
          const waMsg = `Ciao PCrig! Ho completato l'ordine #${orderNum}:\n${itemsText}\nCliente: ${customer.name} (${customer.phone})\nConsegna: ${totals.shipping === 0 ? 'Ritiro in sede Desio' : `${customer.address}, ${customer.city}`}\nPagamento: ${paymentMethod}\nTotale: ${EUR.format(totals.total)}`;

          confirmedOrder = { orderNum, itemsSnapshot: items, totals, waMsg };
          cart = [];
          promoApplied = false;
          saveCart();
          saveCheckoutMeta();
          updateCartBadges();
          step = 3;
          render();
          window.scrollTo({ top: 0, behavior: 'smooth' });
          showToast(`✓ Ordine #${orderNum} confermato!`);
        });
      }

      document.getElementById('co-apply-promo')?.addEventListener('click', () => {
        const val = (document.getElementById('co-promo-input')?.value || '').trim().toUpperCase();
        if (val === 'PCRIG5') {
          promoApplied = true;
          showToast('✓ Codice PCRIG5 applicato (-5%)');
        } else {
          promoApplied = false;
          showToast('Codice non valido. Prova PCRIG5');
        }
        saveCheckoutMeta();
        render();
      });
    }

    render();
  }

  /* ------------------------------------------------------------------------
     Product Detail Modal
     ------------------------------------------------------------------------ */
  function openProductModal(productId) {
    const p = getProduct(productId);
    if (!p) return;
    ensureSharedDialogs();

    document.getElementById('pm-cat').textContent = p.categoryLabel;
    document.getElementById('pm-title').textContent = p.name;

    const specsRows = Object.entries(p.specs)
      .map(
        ([k, v]) => `<li><span>${escapeHtml(k)}</span><span>${escapeHtml(v)}</span></li>`
      )
      .join('');

    const installment3 = EUR.format(p.price / 3);

    document.getElementById('pm-body').innerHTML = `
      <div style="display:grid; gap:18px;">
        <div style="border-radius:14px; overflow:hidden; border:1px solid var(--border-subtle); background:#ffffff; padding:18px; display:flex; align-items:center; justify-content:center;">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" style="width:100%; max-height:240px; object-fit:contain;" />
        </div>
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;">
          <div class="price-block">
            ${p.oldPrice ? `<span class="price-old">${EUR.format(p.oldPrice)}</span>` : ''}
            <span class="price-current" style="font-size:1.75rem;">${EUR.format(p.price)}</span>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:6px;">
            <span class="badge badge--success"><span class="pulse-dot"></span> Disponibile</span>
            <span class="badge badge--cyan">3 rate da ${installment3} (PayPal)</span>
          </div>
        </div>
        <div>
          <h4 style="font-size:0.95rem; color:var(--text-secondary);">Scheda Componenti Completa</h4>
          <ul class="specs-list">${specsRows}</ul>
        </div>
        <p style="font-size:0.84rem; color:var(--text-muted);">
          Ogni PC viene assemblato, cablato e stress-testato nel nostro laboratorio di Desio con 24 mesi di garanzia Italia. Modifiche su richiesta disponibili.
        </p>
      </div>
    `;

    document.getElementById('pm-footer').innerHTML = `
      <div style="display:flex; flex-wrap:wrap; gap:10px;">
        <button type="button" class="btn btn-primary" style="flex:1;" id="pm-add-cart">Aggiungi al Carrello</button>
        <a href="${waLink(`Ciao PCrig! Vorrei informazioni su ${p.name} (${EUR.format(p.price)}).`)}" target="_blank" rel="noopener" class="btn btn-whatsapp">${WA_ICON} Chiedi su WhatsApp</a>
      </div>
    `;

    document.getElementById('pm-add-cart').addEventListener('click', () => {
      addToCart(p.id);
      document.getElementById('product-modal').close();
      openCart();
    });

    document.getElementById('product-modal').showModal();
  }

  /* ------------------------------------------------------------------------
     Product Card Renderer
     ------------------------------------------------------------------------ */
  function renderProductCard(p) {
    const discountPct =
      p.oldPrice && p.oldPrice > p.price
        ? `-${Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)}%`
        : null;

    return `
      <article class="card product-card">
        <div class="product-media">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy" />
          ${discountPct ? `<div class="product-badges"><span class="discount-tag">${discountPct}</span></div>` : ''}
        </div>
        <div class="product-body">
          <div>
            <span class="product-cat-label">${escapeHtml(p.categoryLabel)}</span>
            <h3 style="margin-top:3px;">${escapeHtml(p.name)}</h3>
          </div>
          <div class="product-specs-preview">
            ${p.shortSpecs.map((s) => `<span class="spec-chip">${escapeHtml(s)}</span>`).join('')}
          </div>
          <div class="product-footer">
            <div class="product-price-row">
              <div class="price-block">
                <span class="price-current">${EUR.format(p.price)}</span>
                ${p.oldPrice ? `<span class="price-old">${EUR.format(p.oldPrice)}</span>` : ''}
              </div>
              <span style="font-size:0.72rem; color:#34d399; font-family:var(--font-mono);">● Disponibile</span>
            </div>
            <div class="product-actions">
              <button type="button" class="btn btn-secondary btn-sm" data-view-product="${escapeHtml(p.id)}">Dettagli</button>
              <button type="button" class="btn btn-primary btn-sm" data-add-cart="${escapeHtml(p.id)}" aria-label="Aggiungi ${escapeHtml(p.name)} al carrello">+ Carrello</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     Homepage Initializer (Hours, Reviews, Featured Builds)
     ------------------------------------------------------------------------ */
  function initHomePage() {
    // Full-width cinematic hero banner slider (3 original PCrig banners)
    const bannerImg = document.getElementById('hero-banner-img');
    const dots = Array.from(document.querySelectorAll('[data-hero-dot]'));
    const prevBtn = document.getElementById('hero-prev');
    const nextBtn = document.getElementById('hero-next');
    if (bannerImg && DATA.heroSlides && DATA.heroSlides.length) {
      let currentSlide = 0;
      const showSlide = (idx) => {
        currentSlide = (idx + DATA.heroSlides.length) % DATA.heroSlides.length;
        const slide = DATA.heroSlides[currentSlide];
        dots.forEach((d, i) => d.classList.toggle('is-active', i === currentSlide));
        bannerImg.style.opacity = '0.35';
        setTimeout(() => {
          bannerImg.src = slide.image;
          bannerImg.alt = slide.title;
          bannerImg.style.opacity = '1';
        }, 140);
      };
      dots.forEach((d, i) => d.addEventListener('click', () => showSlide(i)));
      prevBtn?.addEventListener('click', () => showSlide(currentSlide - 1));
      nextBtn?.addEventListener('click', () => showSlide(currentSlide + 1));
    }

    const hoursEl = document.getElementById('hours-list');
    if (hoursEl) {
      const todayIdx = new Date().getDay();
      hoursEl.innerHTML = DATA.business.hours
        .map(
          (row) => `
          <li class="${row.idx === todayIdx ? 'is-today' : ''}">
            <span>${escapeHtml(row.day)}${row.idx === todayIdx ? ' (Oggi)' : ''}</span>
            <span>${escapeHtml(row.hours)}</span>
          </li>
        `
        )
        .join('');
    }

    // Live Open / Closed status badges based on current local time
    const status = getStoreOpenStatus();
    document.querySelectorAll('[data-open-status]').forEach((el) => {
      el.classList.remove('badge--success', 'badge--closed', 'badge--warning');
      if (status.state === 'open') {
        el.classList.add('badge--success');
        el.innerHTML = `<span class="pulse-dot"></span> ${escapeHtml(status.text)}`;
      } else if (status.state === 'warning') {
        el.classList.add('badge--warning');
        el.innerHTML = `<span class="status-dot status-dot--warning"></span> ${escapeHtml(status.text)}`;
      } else {
        el.classList.add('badge--closed');
        el.innerHTML = `<span class="status-dot status-dot--closed"></span> ${escapeHtml(status.text)}`;
      }
    });

    const googleSvg = `
      <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65z"/>
        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.29v3.1A12 12 0 0 0 12 24z"/>
        <path fill="#FBBC05" d="M5.28 14.29A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.29v-3.1H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.39l3.99-3.1z"/>
        <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.61l3.99 3.1c.95-2.84 3.6-4.96 6.72-4.96z"/>
      </svg>`;

    const reviewsEl = document.getElementById('reviews-track');
    if (reviewsEl) {
      reviewsEl.innerHTML = DATA.reviews
        .map(
          (r) => `
          <article class="card review-card">
            <div>
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
                <div class="stars" aria-label="${r.rating} stelle su 5">★★★★★</div>
                <span class="google-pill">${googleSvg} Google</span>
              </div>
              <p class="review-text" style="margin-top:10px;">“${escapeHtml(r.text)}”</p>
            </div>
            <div class="review-author">
              <div class="author-meta">
                <img class="author-avatar" src="${escapeHtml(r.avatar)}" alt="${escapeHtml(r.author)}" loading="lazy" />
                <div>
                  <strong>${escapeHtml(r.author)}</strong>
                  <small>${escapeHtml(r.date)} • Recensione Google</small>
                </div>
              </div>
            </div>
          </article>
        `
        )
        .join('');
    }

    const featuredEl = document.getElementById('featured-products');
    if (featuredEl) {
      const featured = DATA.products.filter((p) => p.featured).slice(0, 3);
      featuredEl.innerHTML = featured.map(renderProductCard).join('');
    }
  }

  /* ------------------------------------------------------------------------
     Shop Page Initializer (Search, Category Pills, Sort)
     ------------------------------------------------------------------------ */
  function initShopPage() {
    const grid = document.getElementById('shop-grid');
    if (!grid) return;

    const pillsWrap = document.getElementById('category-pills');
    const searchInput = document.getElementById('shop-search');
    const sortSelect = document.getElementById('shop-sort');
    const countLabel = document.getElementById('shop-count');
    const toggleBtn = document.getElementById('toggle-filters-btn');
    const filtersPanel = document.getElementById('shop-filters-panel');
    const activeBadge = document.getElementById('active-filters-badge');
    const priceSelect = document.getElementById('filter-price');
    const cpuSelect = document.getElementById('filter-cpu');
    const gpuSelect = document.getElementById('filter-gpu');
    const ramSelect = document.getElementById('filter-ram');
    const discountCheck = document.getElementById('filter-discount');
    const resetBtn = document.getElementById('reset-filters-btn');

    const params = new URLSearchParams(window.location.search);
    let activeCategory = params.get('cat') || 'all';
    let searchQuery = '';
    let sortBy = 'featured';
    let priceFilter = 'all';
    let cpuFilter = 'all';
    let gpuFilter = 'all';
    let ramFilter = 'all';
    let onlyDiscount = false;

    // On mobile, collapse advanced filters by default to keep products above the fold
    if (filtersPanel && toggleBtn && window.innerWidth < 768) {
      filtersPanel.hidden = true;
      toggleBtn.setAttribute('aria-expanded', 'false');
    }

    toggleBtn?.addEventListener('click', () => {
      if (!filtersPanel) return;
      const willOpen = filtersPanel.hidden;
      filtersPanel.hidden = !willOpen;
      toggleBtn.setAttribute('aria-expanded', String(willOpen));
    });

    function updateFilterBadge() {
      if (!activeBadge) return;
      let count = 0;
      if (priceFilter !== 'all') count++;
      if (cpuFilter !== 'all') count++;
      if (gpuFilter !== 'all') count++;
      if (ramFilter !== 'all') count++;
      if (onlyDiscount) count++;
      activeBadge.textContent = String(count);
      activeBadge.setAttribute('data-count', String(count));
    }

    function renderPills() {
      if (!pillsWrap) return;
      pillsWrap.innerHTML = DATA.categories
        .map(
          (c) => `
          <button type="button" class="filter-pill ${c.id === activeCategory ? 'is-active' : ''}" data-cat="${escapeHtml(c.id)}">
            ${escapeHtml(c.label)}
          </button>
        `
        )
        .join('');
      pillsWrap.querySelectorAll('[data-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeCategory = btn.dataset.cat;
          renderPills();
          renderProducts();
        });
      });
    }

    function renderProducts() {
      updateFilterBadge();
      let list = DATA.products.slice();

      if (activeCategory !== 'all') {
        list = list.filter((p) => p.category === activeCategory);
      }
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        list = list.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.categoryLabel.toLowerCase().includes(q) ||
            p.shortSpecs.some((s) => s.toLowerCase().includes(q)) ||
            Object.values(p.specs).some((v) => String(v).toLowerCase().includes(q))
        );
      }
      if (priceFilter === 'under1000') list = list.filter((p) => p.price <= 1000);
      if (priceFilter === '1000-2500') list = list.filter((p) => p.price > 1000 && p.price <= 2500);
      if (priceFilter === 'over2500') list = list.filter((p) => p.price > 2500);

      if (cpuFilter === 'amd') {
        list = list.filter((p) => /amd|ryzen|threadripper/i.test(p.specs.Processore || ''));
      }
      if (cpuFilter === 'intel') {
        list = list.filter((p) => /intel/i.test(p.specs.Processore || ''));
      }

      if (gpuFilter === 'rtx50') {
        list = list.filter((p) => /rtx\s*50/i.test(p.specs['Scheda Video'] || ''));
      }
      if (gpuFilter === 'rtx40') {
        list = list.filter((p) => /rtx\s*(40|a4000)/i.test(p.specs['Scheda Video'] || ''));
      }
      if (gpuFilter === 'integrated') {
        list = list.filter((p) => !p.specs['Scheda Video']);
      }

      if (ramFilter === '16') {
        list = list.filter((p) => /\b16\s*gb/i.test(p.specs.RAM || ''));
      }
      if (ramFilter === '32plus') {
        list = list.filter((p) => /\b(32|64|128)\s*gb/i.test(p.specs.RAM || ''));
      }

      if (onlyDiscount) {
        list = list.filter((p) => Boolean(p.oldPrice && p.oldPrice > p.price));
      }

      if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
      if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
      if (sortBy === 'discount') {
        list.sort((a, b) => ((b.oldPrice || b.price) - b.price) - ((a.oldPrice || a.price) - a.price));
      }

      if (countLabel) {
        countLabel.textContent = `${list.length} ${list.length === 1 ? 'prodotto disponibile' : 'prodotti disponibili'}`;
      }

      if (list.length === 0) {
        grid.innerHTML = `
          <div class="card" style="grid-column: 1 / -1; text-align:center; padding:40px 20px;">
            <h3>Nessun PC trovato con questi filtri</h3>
            <p style="margin-bottom:16px;">Prova a resettare i filtri oppure richiedici una configurazione personalizzata su misura.</p>
            <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
              <button type="button" class="btn btn-secondary" id="empty-reset-filters">Resetta tutti i filtri</button>
              <a href="servizi.html#preventivi" class="btn btn-primary">Richiedi Preventivo Su Misura</a>
            </div>
          </div>
        `;
        document.getElementById('empty-reset-filters')?.addEventListener('click', resetAllFilters);
        return;
      }

      grid.innerHTML = list.map(renderProductCard).join('');
    }

    function resetAllFilters() {
      activeCategory = 'all';
      searchQuery = '';
      sortBy = 'featured';
      priceFilter = 'all';
      cpuFilter = 'all';
      gpuFilter = 'all';
      ramFilter = 'all';
      onlyDiscount = false;
      if (searchInput) searchInput.value = '';
      if (sortSelect) sortSelect.value = 'featured';
      if (priceSelect) priceSelect.value = 'all';
      if (cpuSelect) cpuSelect.value = 'all';
      if (gpuSelect) gpuSelect.value = 'all';
      if (ramSelect) ramSelect.value = 'all';
      if (discountCheck) discountCheck.checked = false;
      renderPills();
      renderProducts();
    }

    searchInput?.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim();
      renderProducts();
    });
    sortSelect?.addEventListener('change', (e) => {
      sortBy = e.target.value;
      renderProducts();
    });
    priceSelect?.addEventListener('change', (e) => {
      priceFilter = e.target.value;
      renderProducts();
    });
    cpuSelect?.addEventListener('change', (e) => {
      cpuFilter = e.target.value;
      renderProducts();
    });
    gpuSelect?.addEventListener('change', (e) => {
      gpuFilter = e.target.value;
      renderProducts();
    });
    ramSelect?.addEventListener('change', (e) => {
      ramFilter = e.target.value;
      renderProducts();
    });
    discountCheck?.addEventListener('change', (e) => {
      onlyDiscount = e.target.checked;
      renderProducts();
    });
    resetBtn?.addEventListener('click', resetAllFilters);

    renderPills();
    renderProducts();
  }

  /* ------------------------------------------------------------------------
     Services Page Initializer (Repair Form + Custom Quote Builder)
     ------------------------------------------------------------------------ */
  function initServicesPage() {
    // Compact segmented tab switcher (Riparazioni vs Preventivi)
    const tabBtns = document.querySelectorAll('[data-service-tab]');
    const panels = document.querySelectorAll('[data-service-panel]');
    if (tabBtns.length && panels.length) {
      const activateTab = (tabId) => {
        tabBtns.forEach((b) => {
          const active = b.dataset.serviceTab === tabId;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        panels.forEach((p) => {
          p.hidden = p.dataset.servicePanel !== tabId;
        });
      };
      tabBtns.forEach((btn) => {
        btn.addEventListener('click', () => activateTab(btn.dataset.serviceTab));
      });
      if (window.location.hash === '#preventivi') {
        activateTab('preventivi');
      }
      window.addEventListener('hashchange', () => {
        if (window.location.hash === '#preventivi') activateTab('preventivi');
        if (window.location.hash === '#riparazioni') activateTab('riparazioni');
      });
    }

    const budgetSlider = document.getElementById('quote-budget');
    const budgetOut = document.getElementById('quote-budget-value');
    if (budgetSlider && budgetOut) {
      const syncBudget = () => {
        budgetOut.textContent = EUR.format(Number(budgetSlider.value));
      };
      budgetSlider.addEventListener('input', syncBudget);
      syncBudget();
    }

    const repairForm = document.getElementById('repair-form');
    if (repairForm) {
      repairForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(repairForm);
        const name = fd.get('name');
        const device = fd.get('device');
        const issue = fd.get('issue');
        const notes = fd.get('notes');
        const msg = `Ciao PCrig! Richiesta Assistenza/Riparazione:\nNome: ${name}\nDispositivo: ${device}\nIntervento: ${issue}\nDettagli: ${notes}`;
        const fb = document.getElementById('repair-feedback');
        if (fb) {
          fb.innerHTML = `
            <strong>✓ Richiesta registrata!</strong> Ti ricontatteremo a breve per confermare la diagnosi trasparente a Desio.
            <div style="margin-top:10px;">
              <a href="${waLink(msg)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">${WA_ICON} Invia subito anche su WhatsApp</a>
            </div>
          `;
          fb.classList.add('is-visible');
        }
        showToast('✓ Richiesta di assistenza inviata');
      });
    }

    const quoteForm = document.getElementById('quote-form');
    if (quoteForm) {
      quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(quoteForm);
        const name = fd.get('name');
        const usage = fd.get('usage');
        const budget = EUR.format(Number(fd.get('budget')));
        const cooling = fd.get('cooling');
        const notes = fd.get('notes');
        const msg = `Ciao PCrig! Richiesta Preventivo PC Su Misura:\nNome: ${name}\nUtilizzo: ${usage}\nBudget indicativo: ${budget}\nRaffreddamento: ${cooling}\nNote/Giochi/Software: ${notes}`;
        const fb = document.getElementById('quote-feedback');
        if (fb) {
          fb.innerHTML = `
            <strong>✓ Richiesta preventivo ricevuta!</strong> Dario e il team prepareranno la configurazione ottimale per il tuo budget (${budget}).
            <div style="margin-top:10px;">
              <a href="${waLink(msg)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">${WA_ICON} Invia riepilogo su WhatsApp</a>
            </div>
          `;
          fb.classList.add('is-visible');
        }
        showToast('✓ Richiesta preventivo inviata');
      });
    }

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(contactForm);
        const name = fd.get('name');
        const email = fd.get('email');
        const phone = fd.get('phone');
        const message = fd.get('message');
        const msg = `Ciao PCrig! Messaggio dal sito:\nNome: ${name}\nEmail: ${email}\nTelefono: ${phone}\nMessaggio: ${message}`;
        const fb = document.getElementById('contact-feedback');
        if (fb) {
          fb.innerHTML = `
            <strong>✓ Messaggio inviato!</strong> Grazie ${escapeHtml(name)}, ti risponderemo al più presto da Desio.
            <div style="margin-top:10px;">
              <a href="${waLink(msg)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">${WA_ICON} Invia subito anche su WhatsApp</a>
            </div>
          `;
          fb.classList.add('is-visible');
        }
        showToast('✓ Messaggio inviato con successo');
      });
    }
  }

  /* ------------------------------------------------------------------------
     Global Event Delegation & Scroll Reveal
     ------------------------------------------------------------------------ */
  function initGlobalEvents() {
    document.addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-add-cart]');
      if (addBtn) {
        addToCart(addBtn.dataset.addCart);
        return;
      }
      const viewBtn = e.target.closest('[data-view-product]');
      if (viewBtn) {
        openProductModal(viewBtn.dataset.viewProduct);
        return;
      }
      const cartBtn = e.target.closest('[data-open-cart]');
      if (cartBtn) {
        e.preventDefault();
        openCart();
      }
    });

    // Smooth Scroll Reveal
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && reveals.length) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-visible'));
    }
  }

  /* ------------------------------------------------------------------------
     Dynamic Header (Scroll State, Progress Bar & Active Section Scroll-Spy)
     ------------------------------------------------------------------------ */
  function initDynamicHeader() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    const progress = document.createElement('div');
    progress.className = 'header-progress';
    progress.setAttribute('aria-hidden', 'true');
    header.appendChild(progress);

    const navLinks = Array.from(document.querySelectorAll('[data-scroll-nav]'));
    const sections = navLinks
      .map((link) => ({
        id: link.dataset.scrollNav,
        link,
        el: document.getElementById(link.dataset.scrollNav)
      }))
      .filter((s) => s.el);

    let clickLockUntil = 0;

    function setActiveNav(id) {
      navLinks.forEach((l) => {
        l.classList.toggle('is-active', l.dataset.scrollNav === id);
      });
    }

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        setActiveNav(link.dataset.scrollNav);
        clickLockUntil = Date.now() + 700;
      });
    });

    function onScroll() {
      const y = window.scrollY;
      header.classList.toggle('is-scrolled', y > 24);

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (y / maxScroll) * 100));
      progress.style.width = `${pct}%`;

      if (!sections.length || Date.now() < clickLockUntil) return;

      const offset = header.offsetHeight + 120;
      let current = sections[0].id;
      for (const sec of sections) {
        if (sec.el.getBoundingClientRect().top <= offset) {
          current = sec.id;
        }
      }
      setActiveNav(current);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('hashchange', () => {
      const hashId = window.location.hash.replace('#', '');
      if (hashId && sections.some((s) => s.id === hashId)) {
        setActiveNav(hashId);
      }
    });

    // Respect incoming hash (e.g. navigating from shop.html -> index.html#dove-siamo)
    const initialHash = window.location.hash.replace('#', '');
    if (initialHash && sections.some((s) => s.id === initialHash)) {
      setActiveNav(initialHash);
      clickLockUntil = Date.now() + 500;
    }
    onScroll();
  }

  /* ------------------------------------------------------------------------
     Legal & Info Page Tabs (info-legali.html)
     ------------------------------------------------------------------------ */
  function initLegalPage() {
    const tabBtns = document.querySelectorAll('[data-legal-tab]');
    const panels = document.querySelectorAll('[data-legal-panel]');
    if (!tabBtns.length || !panels.length) return;

    const validIds = Array.from(tabBtns).map((b) => b.dataset.legalTab);

    function activate(tabId, updateHash) {
      const target = validIds.includes(tabId) ? tabId : validIds[0];
      tabBtns.forEach((b) => {
        const active = b.dataset.legalTab === target;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      panels.forEach((p) => {
        p.hidden = p.dataset.legalPanel !== target;
      });
      if (updateHash && history.replaceState) {
        history.replaceState(null, '', `#${target}`);
      }
    }

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => activate(btn.dataset.legalTab, true));
    });

    const initial = window.location.hash.replace('#', '');
    activate(initial || validIds[0], false);

    window.addEventListener('hashchange', () => {
      const h = window.location.hash.replace('#', '');
      if (h) activate(h, false);
    });
  }

  /* ------------------------------------------------------------------------
     GDPR Cookie Consent Banner
     ------------------------------------------------------------------------ */
  function initCookieBanner() {
    const COOKIE_KEY = 'pcrig_cookie_consent_v1';
    let banner = document.getElementById('pcrig-cookie-banner');
    if (!banner) {
      banner = document.createElement('aside');
      banner.id = 'pcrig-cookie-banner';
      banner.className = 'cookie-banner';
      banner.setAttribute('role', 'dialog');
      banner.setAttribute('aria-label', 'Preferenze Cookie');
      banner.hidden = true;
      banner.innerHTML = `
        <div>
          <strong style="font-family:var(--font-display); font-size:0.98rem;">Rispettiamo la tua privacy</strong>
          <p style="font-size:0.84rem; color:var(--text-secondary); margin-top:4px;">
            Utilizziamo cookie tecnici per il carrello e, solo con il tuo consenso, servizi di terze parti (Google Maps, pagamenti, analytics). Consulta <a href="info-legali.html#privacy-policy" style="color:#ff6b78; text-decoration:underline;">Privacy</a> e <a href="info-legali.html#cookie-policy" style="color:#ff6b78; text-decoration:underline;">Cookie Policy</a>.
          </p>
        </div>
        <div class="cookie-banner-actions">
          <button type="button" class="btn btn-primary btn-sm" data-cookie-choice="all">Accetta tutti</button>
          <button type="button" class="btn btn-secondary btn-sm" data-cookie-choice="necessary">Solo necessari</button>
        </div>
      `;
      document.body.appendChild(banner);
    }

    let saved = null;
    try {
      saved = localStorage.getItem(COOKIE_KEY);
    } catch {
      saved = null;
    }
    if (!saved) {
      banner.hidden = false;
    }

    banner.querySelectorAll('[data-cookie-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const choice = btn.dataset.cookieChoice;
        try {
          localStorage.setItem(COOKIE_KEY, choice);
        } catch {
          // ignore
        }
        banner.hidden = true;
        showToast(choice === 'all' ? '✓ Preferenze cookie salvate (Tutti)' : '✓ Salvati solo cookie tecnici necessari');
      });
    });

    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-open-cookie-banner]')) {
        banner.hidden = false;
      }
    });
  }

  /* ------------------------------------------------------------------------
     Financing Calculator (finanziamenti.html)
     ------------------------------------------------------------------------ */
  function initFinancingPage() {
    const slider = document.getElementById('fin-amount');
    if (!slider) return;

    const disp = document.getElementById('fin-amount-display');
    const r3 = document.getElementById('fin-rate-3');
    const r12 = document.getElementById('fin-rate-12');
    const r24 = document.getElementById('fin-rate-24');
    const r48 = document.getElementById('fin-rate-48');
    const waCta = document.getElementById('fin-wa-cta');

    function sync() {
      const val = Number(slider.value);
      if (disp) disp.textContent = EUR.format(val);
      if (r3) r3.textContent = `${EUR.format(val / 3)} / mese`;
      if (r12) r12.textContent = `${EUR.format(val / 12)} / mese`;
      if (r24) r24.textContent = `${EUR.format(val / 24)} / mese`;
      if (r48) r48.textContent = `${EUR.format(val / 48)} / mese`;
      if (waCta) {
        waCta.href = waLink(`Ciao PCrig! Vorrei informazioni sul finanziamento per un PC da circa ${EUR.format(val)}.`);
      }
    }

    slider.addEventListener('input', sync);
    sync();
  }

  /* ------------------------------------------------------------------------
     Full-Screen Animated Mobile Menu (All Pages + Quick Links + Socials)
     ------------------------------------------------------------------------ */
  function initMobileMenuDrawer() {
    let drawer = document.getElementById('mobile-menu-drawer');
    const currentFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

    const mainItems = [
      { href: 'index.html', label: 'Azienda & Sede', sub: 'Home' },
      { href: 'shop.html', label: 'Shop PC', sub: '21 build' },
      { href: 'msi.html', label: 'Powered by MSI', sub: '6 build MSI' },
      { href: 'preventivi.html', label: 'Preventivi Su Misura', sub: 'Custom' },
      { href: 'finanziamenti.html', label: 'Finanziamenti', sub: '3–48 rate' },
      { href: 'servizi.html', label: 'Assistenza & Riparazioni', sub: 'Laboratorio' },
      { href: 'news.html', label: 'News & Guide', sub: 'Blog' },
      { href: 'contatti.html', label: 'Contatti', sub: 'Desio' }
    ];

    if (!drawer) {
      drawer = document.createElement('dialog');
      drawer.id = 'mobile-menu-drawer';
      drawer.className = 'mobile-fullscreen-menu';
      drawer.setAttribute('aria-label', 'Menu completo PCrig');
      drawer.innerHTML = `
        <div class="mfm-shell">
          <div class="mfm-header">
            <a href="index.html" style="display:inline-flex; align-items:center; gap:10px;">
              <img src="assets/original/logo.png" alt="PCrig" style="height:36px; width:auto;" />
            </a>
            <button type="button" class="icon-btn" data-close-dialog aria-label="Chiudi menu" style="border-radius:50%;">✕</button>
          </div>

          <div class="mfm-body">
            <div>
              <div class="mfm-section-label">Esplora PCrig</div>
              <nav class="mfm-primary-list" aria-label="Menu mobile principale">
                ${mainItems
                  .map(
                    (item, idx) => `
                  <a href="${item.href}" class="mfm-link ${currentFile === item.href ? 'is-active' : ''}" style="animation-delay:${idx * 35}ms;">
                    <span>${item.label}</span>
                    <span class="mfm-link-sub">${item.sub} →</span>
                  </a>
                `
                  )
                  .join('')}
              </nav>
            </div>

            <div>
              <div class="mfm-section-label">Accesso Rapido &amp; Info</div>
              <div class="mfm-quick-grid">
                <a href="index.html#dove-siamo" class="mfm-pill" data-close-dialog>📍 Orari &amp; Mappa</a>
                <a href="index.html#recensioni" class="mfm-pill" data-close-dialog>★ Recensioni 5.0</a>
                <a href="checkout.html" class="mfm-pill">🛒 Checkout</a>
                <a href="info-legali.html" class="mfm-pill">📄 Legale &amp; Privacy</a>
              </div>
            </div>
          </div>

          <div class="mfm-footer">
            <div class="mfm-cta-row">
              <a href="https://wa.me/393534612106" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">${WA_ICON} WhatsApp</a>
              <a href="tel:+393534612106" class="btn btn-secondary btn-sm">📞 Chiama</a>
            </div>
            <div class="mfm-socials-row">
              <span style="font-size:0.75rem; color:var(--text-muted);">Via Villani 4, Desio (MB)</span>
              <div class="social-links">
                <a href="https://www.facebook.com/pcrig.it/" target="_blank" rel="noopener" class="social-btn social-btn--fb" aria-label="Facebook"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.91h-2.34V22c4.78-.76 8.43-4.92 8.43-9.94z"/></svg></a>
                <a href="https://www.instagram.com/pcrig_it/" target="_blank" rel="noopener" class="social-btn social-btn--ig" aria-label="Instagram"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>
                <a href="https://www.tiktok.com/@pcrig.it" target="_blank" rel="noopener" class="social-btn social-btn--tt" aria-label="TikTok"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg></a>
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(drawer);
      setupLightDismiss(drawer);
    }

    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-open-mobile-menu]')) {
        drawer.showModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Powered by MSI Landing Page (msi.html — Scroll-Driven PC Assembly)
     ------------------------------------------------------------------------ */
  function initMsiPage() {
    const grid = document.getElementById('msi-products-grid');
    if (grid) {
      const msiProducts = DATA.products.filter((p) => p.category === 'msi');
      grid.innerHTML = msiProducts.map(renderProductCard).join('');
    }

    // Auto-triggered MSI PC assembly on slight scroll down, disassembles cleanly when scrolling back to top
    const track = document.getElementById('msi-assembly-track');
    if (track) {
      const syncAssembly = () => {
        track.classList.toggle('is-assembled', window.scrollY > 30);
      };
      window.addEventListener('scroll', syncAssembly, { passive: true });
      syncAssembly();
    }

    const tierBtns = document.querySelectorAll('[data-msi-tier]');
    const tierPanels = document.querySelectorAll('[data-msi-panel]');
    if (tierBtns.length && tierPanels.length) {
      tierBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = btn.dataset.msiTier;
          tierBtns.forEach((b) => {
            const active = b.dataset.msiTier === target;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-selected', String(active));
          });
          tierPanels.forEach((p) => {
            p.hidden = p.dataset.msiPanel !== target;
          });
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     Tiny Discrete Footer Banner for Lab Management & Customer Tracking
     ------------------------------------------------------------------------ */
  function initLabFooterBanner() {
    const footerContainer = document.querySelector('.site-footer .container');
    if (!footerContainer || document.getElementById('lab-micro-banner')) return;
    const strip = document.createElement('div');
    strip.id = 'lab-micro-banner';
    strip.className = 'lab-micro-banner';
    strip.innerHTML = `
      <span>🔧 <strong>Area Laboratorio PCrig</strong> — Tracciamento live riparazioni/assemblaggi &amp; console manager</span>
      <div class="lab-micro-actions">
        <a href="stato-pratica.html" class="lab-micro-link">Stato Pratica Cliente →</a>
        <a href="lab-manager.html" class="lab-micro-link">Console Manager Lab →</a>
      </div>
    `;
    footerContainer.appendChild(strip);
  }

  // Boot
  ensureSharedDialogs();
  updateCartBadges();
  initDynamicHeader();
  initHomePage();
  initShopPage();
  initServicesPage();
  initFinancingPage();
  initMsiPage();
  initLegalPage();
  initCheckoutPage();
  initMobileMenuDrawer();
  initLabFooterBanner();
  initCookieBanner();
  initGlobalEvents();
})();
