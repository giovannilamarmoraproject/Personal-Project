/* ==========================================================================
   PCrig Lab — CRM Clienti, Lavorazioni Master->Detail & Portale Cliente Live
   ========================================================================== */

(function () {
  'use strict';

  const CUSTOMERS_KEY = 'pcrig_lab_customers_v3';
  const TICKETS_KEY = 'pcrig_lab_tickets_v4';
  const EUR = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' });

  const WA_ICON = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.28-1.65a11.88 11.88 0 0 0 5.78 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.18-3.47-8.42zM12.06 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.45 9.88-9.91 9.88zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z"/></svg>`;

  const STEPS = [
    { id: 0, label: 'Accettato', desc: 'Preso in carico in laboratorio' },
    { id: 1, label: 'Diagnostica', desc: 'Controllo hardware e software' },
    { id: 2, label: 'Preventivo', desc: 'Costi chiari pronti per conferma' },
    { id: 3, label: 'Lavorazione', desc: 'Riparazione / Assemblaggio & Test' },
    { id: 4, label: 'Pronto', desc: 'In sede pronto per ritiro e saldo' },
    { id: 5, label: 'Consegnato', desc: 'Pagato e ritirato dal cliente' }
  ];

  const DEFAULT_CUSTOMERS = [
    {
      id: 'CUST-001',
      name: 'Marco Rossi',
      fiscal: 'RSSMRC88C12F205K',
      phone: '393331234567',
      email: 'marco.rossi@email.it',
      address: 'Via Milano 45',
      city: 'Desio (MB)',
      createdAt: '12/04/2024'
    },
    {
      id: 'CUST-002',
      name: 'Elena Bianchi',
      fiscal: 'BNCLNE94H55F704Y',
      phone: '393479876543',
      email: 'elena.bianchi@email.it',
      address: 'Corso Italia 18',
      city: 'Monza (MB)',
      createdAt: '08/12/2026'
    },
    {
      id: 'CUST-003',
      name: 'Davide Moretti',
      fiscal: 'MRTDVD90M15F704W',
      phone: '393405566778',
      email: 'davide.moretti@email.it',
      address: 'Via Mazzini 9',
      city: 'Seregno (MB)',
      createdAt: '19/09/2025'
    }
  ];

  const DEFAULT_TICKETS = [
    {
      code: 'LAB-2026-1042',
      customerId: 'CUST-001',
      type: 'Riparazione',
      device: 'PC Gaming Custom (RTX 4070 / Ryzen 7)',
      serial: 'PC-CUST-4070',
      accessories: 'Solo tower + cavo alimentazione',
      eta: '2 giorni lavorativi',
      issue: 'Spegnimenti improvvisi in gioco e temperature CPU elevate.',
      step: 2,
      health: 'attention',
      diagnosticNotes:
        'Diagnostica completata: rilevato surriscaldamento CPU (96°C) per pasta termica secca e pompa AIO rumorosa, oltre ad alimentatore instabile sotto carico GPU. Scheda video e SSD NVMe 100% integri.',
      internalNotes:
        'AIO MSI 240mm già disponibile a scaffale B3. Alimentatore 750W Gold ordinato da fornitore (arrivo domani ore 10). Cliente storico affidabile.',
      quoteStatus: 'pending',
      quoteItems: [
        { desc: 'Dissipatore Liquido MSI MAG CoreLiquid 240mm', price: 95 },
        { desc: 'Alimentatore 750W 80+ Gold Modulare', price: 115 },
        { desc: 'Pulizia interna, pasta termica & stress-test 2h', price: 45 }
      ],
      createdAt: '10/12/2026',
      updatedAt: 'Oggi, 14:20'
    },
    {
      code: 'LAB-2026-1088',
      customerId: 'CUST-002',
      type: 'Assemblaggio',
      device: 'PC Gaming Prince Plus (Ryzen 5 9600X + RTX 5060 Ti)',
      serial: 'PCR-2026-PP88',
      accessories: 'Build nuova completa + scatole componenti',
      eta: 'Pronto domani pomeriggio',
      issue: 'Nuovo assemblaggio su misura con 32GB DDR5 e Windows 11 Pro.',
      step: 3,
      health: 'ok',
      diagnosticNotes:
        'Assemblaggio completato con cable management pulito. BIOS aggiornato, profilo EXPO DDR5-6000 attivo e stabile. Stress-test Cinebench + FurMark superati (CPU max 67°C, GPU max 64°C).',
      internalNotes:
        'Chiave Windows 11 Pro attivata e associata a scheda madre. Scatole originali riposte in magazzino zona consegne.',
      quoteStatus: 'approved',
      quoteItems: [
        { desc: 'Configurazione PC Gaming Prince Plus', price: 2190 },
        { desc: 'Assemblaggio, test termici & Windows 11 Pro', price: 0 }
      ],
      createdAt: '08/12/2026',
      updatedAt: 'Oggi, 15:10'
    },
    {
      code: 'LAB-2025-0891',
      customerId: 'CUST-003',
      type: 'Upgrade',
      device: 'MSI Katana 15 Gaming Notebook',
      serial: 'MSI-K15-9082',
      accessories: 'Notebook + alimentatore originale',
      eta: 'Consegnato e saldato',
      issue: 'Espansione SSD 2TB NVMe + pulizia ventole e cambio pasta termica.',
      step: 5,
      health: 'ok',
      diagnosticNotes:
        'Installato SSD Kingston KC3000 2TB NVMe con clonazione sistema operativo. Sostituita pasta termica CPU/GPU con Noctua NT-H2: temperature scese di 14°C sotto carico.',
      internalNotes:
        'Fattura #2025-891 emessa e saldata tramite POS. Garanzia SSD 24 mesi registrata.',
      quoteStatus: 'approved',
      quoteItems: [
        { desc: 'SSD NVMe 2TB PCIe 4.0', price: 145 },
        { desc: 'Installazione, clonazione OS & pulizia termica', price: 50 }
      ],
      createdAt: '19/09/2025',
      updatedAt: '21/09/2025'
    },
    {
      code: 'LAB-2024-0418',
      customerId: 'CUST-001',
      type: 'Assemblaggio',
      device: 'PC Gaming Custom (RTX 4070 / Ryzen 7)',
      serial: 'PC-CUST-4070',
      accessories: 'Build completa + scatole componenti',
      eta: 'Consegnato e saldato',
      issue: 'Assemblaggio primo PC Gaming 1440p su misura con RTX 4070 e 32GB DDR5.',
      step: 5,
      health: 'ok',
      diagnosticNotes:
        'PC assemblato, testato per 4 ore con OCCT e 3DMark Time Spy. Consegna effettuata presso la sede di Desio con verifica accensione insieme al cliente.',
      internalNotes:
        'Build consegnata con scatole componenti. Saldato con bonifico istantaneo.',
      quoteStatus: 'approved',
      quoteItems: [
        { desc: 'Build Custom Ryzen 7 + RTX 4070 12GB + 32GB DDR5', price: 1840 },
        { desc: 'Assemblaggio, BIOS update & stress-test', price: 50 }
      ],
      createdAt: '14/04/2024',
      updatedAt: '18/04/2024'
    }
  ];

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function loadCustomers() {
    try {
      const raw = localStorage.getItem(CUSTOMERS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch {
      // ignore
    }
    saveCustomers(DEFAULT_CUSTOMERS);
    return DEFAULT_CUSTOMERS.slice();
  }

  function saveCustomers(list) {
    try {
      localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(list));
    } catch {
      // ignore
    }
  }

  function loadTickets() {
    try {
      const raw = localStorage.getItem(TICKETS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch {
      // ignore
    }
    saveTickets(DEFAULT_TICKETS);
    return DEFAULT_TICKETS.slice();
  }

  function saveTickets(list) {
    try {
      localStorage.setItem(TICKETS_KEY, JSON.stringify(list));
    } catch {
      // ignore
    }
  }

  function getCustomerForTicket(ticket, customers) {
    return (
      customers.find((c) => c.id === ticket.customerId) || {
        id: ticket.customerId || 'UNKNOWN',
        name: ticket.customerName || 'Cliente PCrig',
        fiscal: ticket.fiscal || '',
        phone: ticket.phone || '',
        email: ticket.email || '',
        address: ticket.address || '',
        city: ticket.city || '',
        createdAt: ticket.createdAt || ''
      }
    );
  }

  function getTotal(ticket) {
    return (ticket.quoteItems || []).reduce((sum, item) => sum + (Number(item.price) || 0), 0);
  }

  function todayDateStr() {
    const d = new Date();
    const dd = String(d.getDate()).padStart(2, '0');
    const mo = String(d.getMonth() + 1).padStart(2, '0');
    return `${dd}/${mo}/${d.getFullYear()}`;
  }

  function nowLabel() {
    const d = new Date();
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return `Oggi, ${hh}:${mm}`;
  }

  function cleanPhone(phone) {
    const digits = String(phone || '').replace(/\D/g, '');
    if (!digits) return '';
    return digits.startsWith('39') ? digits : `39${digits}`;
  }

  function buildTrackingUrl(code) {
    try {
      return new URL(`stato-pratica.html?code=${encodeURIComponent(code)}`, window.location.href).href;
    } catch {
      return `stato-pratica.html?code=${encodeURIComponent(code)}`;
    }
  }

  function buildNotificationMessage(ticket, customer) {
    const stepObj = STEPS[ticket.step] || STEPS[0];
    const total = EUR.format(getTotal(ticket));
    const url = buildTrackingUrl(ticket.code);
    return (
      `Ciao ${customer.name}, aggiornamento dal laboratorio PCrig Desio!\n` +
      `Pratica: ${ticket.code} (${ticket.type} — ${ticket.device})\n` +
      `Stato attuale: ${stepObj.label} (${stepObj.desc})\n` +
      (ticket.diagnosticNotes ? `Diagnostica: ${ticket.diagnosticNotes}\n` : '') +
      `Preventivo totale: ${total}\n` +
      `Segui la pratica e lo storico interventi qui: ${url}`
    );
  }

  function renderTimelineHtml(currentStep) {
    const allCompleted = currentStep >= STEPS.length - 1;
    return `
      <div class="lab-timeline">
        ${STEPS.map((s) => {
          const isDone = allCompleted || s.id < currentStep;
          const cls = isDone ? 'is-done' : s.id === currentStep ? 'is-current' : '';
          const prefix = isDone ? '✓ ' : `${s.id + 1}. `;
          return `
            <div class="lab-step ${cls}">
              <strong>${prefix}${escapeHtml(s.label)}</strong>
              <span>${escapeHtml(s.desc)}</span>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderHealthBadge(health) {
    if (health === 'ok') return `<span class="badge badge--success"><span class="pulse-dot"></span> Procede tutto bene</span>`;
    if (health === 'issue') return `<span class="badge badge--closed"><span class="status-dot status-dot--closed"></span> Problema rilevato — Vedi note</span>`;
    return `<span class="badge badge--warning"><span class="status-dot status-dot--warning"></span> In attesa tua conferma</span>`;
  }

  function renderQuoteStatusBadge(status) {
    if (status === 'approved') return `<span class="badge badge--success">✓ Preventivo Approvato dal Cliente</span>`;
    if (status === 'changes') return `<span class="badge badge--warning">Richiesti chiarimenti dal Cliente</span>`;
    return `<span class="badge badge--cyan">In attesa di approvazione</span>`;
  }

  /* ========================================================================
     1. MANAGER CONSOLE (lab-manager.html) — Master -> Detail Architecture
     ======================================================================== */
  function initLabManager() {
    const root = document.getElementById('lab-manager-root');
    if (!root) return;

    let customers = loadCustomers();
    let tickets = loadTickets();
    let selectedCode = null;
    let selectedCustomerId = null;
    let editingCustomer = false;

    let ticketSearch = '';
    let ticketFilter = 'all'; // 'all' | 'active' | 'quote' | 'done'
    let customerSearch = '';
    let regMode = 'new';

    const kpiStripEl = document.getElementById('mgr-kpi-strip');
    const ticketsOverviewEl = document.getElementById('mgr-tickets-overview');
    const ticketDetailViewEl = document.getElementById('mgr-ticket-detail-view');
    const listEl = document.getElementById('manager-ticket-list');
    const detailEl = document.getElementById('manager-ticket-detail');

    const customersOverviewEl = document.getElementById('mgr-customers-overview');
    const customerDetailViewEl = document.getElementById('mgr-customer-detail-view');
    const customerListEl = document.getElementById('manager-customer-list');
    const customerDetailEl = document.getElementById('manager-customer-detail');

    const newForm = document.getElementById('new-ticket-form');
    const ticketSearchInput = document.getElementById('mgr-search-tickets');
    const customerSearchInput = document.getElementById('mgr-search-customers');
    const existingSelect = document.getElementById('nt-existing-customer');
    const existingPreview = document.getElementById('reg-existing-preview');
    const existingBlock = document.getElementById('reg-existing-block');
    const newBlock = document.getElementById('reg-new-block');
    const tabPanels = document.querySelectorAll('[data-mgr-panel]');

    function switchManagerTab(tabId, resetSubView = true) {
      document.querySelectorAll('.segmented-tab[data-mgr-tab]').forEach((b) => {
        const active = b.dataset.mgrTab === tabId;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      tabPanels.forEach((p) => {
        p.hidden = p.dataset.mgrPanel !== tabId;
      });
      if (tabId === 'pratiche' && resetSubView) {
        showTicketsOverview();
      }
      if (tabId === 'clienti' && resetSubView) {
        showCustomersOverview();
      }
      if (tabId === 'registrazione' && resetSubView) {
        setRegMode('new');
      }
    }

    function showTicketsOverview() {
      selectedCode = null;
      if (ticketsOverviewEl) ticketsOverviewEl.hidden = false;
      if (ticketDetailViewEl) ticketDetailViewEl.hidden = true;
      renderKpiStrip();
      renderTicketList();
    }

    function openTicketDetail(code) {
      selectedCode = code;
      confirmingHandover = false;
      if (ticketsOverviewEl) ticketsOverviewEl.hidden = true;
      if (ticketDetailViewEl) ticketDetailViewEl.hidden = false;
      renderTicketDetail();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function showCustomersOverview() {
      selectedCustomerId = null;
      editingCustomer = false;
      if (customersOverviewEl) customersOverviewEl.hidden = false;
      if (customerDetailViewEl) customerDetailViewEl.hidden = true;
      renderCustomerList();
    }

    function openCustomerDetail(custId, startEditing = false) {
      selectedCustomerId = custId;
      editingCustomer = startEditing;
      if (customersOverviewEl) customersOverviewEl.hidden = true;
      if (customerDetailViewEl) customerDetailViewEl.hidden = false;
      renderCustomerDetail();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    const regHeaderBadge = document.getElementById('reg-header-badge');
    const regHeaderTitle = document.getElementById('reg-header-title');
    const regHeaderDesc = document.getElementById('reg-header-desc');

    function setRegMode(mode, preselectCustomerId = '') {
      regMode = mode;
      const isExisting = mode === 'existing' && Boolean(preselectCustomerId);
      if (existingBlock) existingBlock.hidden = !isExisting;
      if (newBlock) newBlock.hidden = isExisting;

      ['nt-name', 'nt-phone', 'nt-email'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.required = !isExisting;
      });

      if (existingSelect) existingSelect.value = isExisting ? preselectCustomerId : '';

      if (isExisting) {
        const cust = customers.find((c) => c.id === preselectCustomerId);
        if (regHeaderBadge) regHeaderBadge.textContent = `Nuova Pratica • ${cust ? cust.id : ''}`;
        if (regHeaderTitle) regHeaderTitle.textContent = cust ? `Apri Pratica per ${cust.name}` : 'Apri Nuova Pratica';
        if (regHeaderDesc) regHeaderDesc.textContent = 'I dati anagrafici sono già collegati alla scheda cliente: compila solo dispositivo e richiesta.';
        renderExistingCustomerPreview(preselectCustomerId);
      } else {
        if (regHeaderBadge) regHeaderBadge.textContent = 'Accettazione Nuovo Cliente';
        if (regHeaderTitle) regHeaderTitle.textContent = 'Registra Nuovo Cliente & Apri Pratica';
        if (regHeaderDesc) {
          regHeaderDesc.innerHTML =
            'Compila l\'anagrafica del nuovo cliente e i dettagli del dispositivo. Per clienti già registrati, cercali in <strong>Clienti &amp; Storico</strong> e clicca <em>+ Nuova Pratica</em> dalla loro scheda.';
        }
      }
    }

    function renderExistingCustomerPreview(custId) {
      if (!existingPreview) return;
      const cust = customers.find((c) => c.id === custId);
      if (!cust) {
        existingPreview.innerHTML = '';
        return;
      }
      const custTickets = tickets.filter((t) => t.customerId === cust.id);
      existingPreview.innerHTML = `
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;">
          <strong style="color:#fff; font-size:1.05rem;">${escapeHtml(cust.name)}</strong>
          <span class="badge badge--cyan" style="font-size:0.7rem;">${custTickets.length} nello storico</span>
        </div>
        <p style="font-size:0.84rem; margin-top:6px;">
          Tel: ${escapeHtml(cust.phone)} • ${escapeHtml(cust.email)}
          ${cust.fiscal ? ` • CF/P.IVA: ${escapeHtml(cust.fiscal)}` : ''}
          ${cust.city ? ` • ${escapeHtml([cust.address, cust.city].filter(Boolean).join(', '))}` : ''}
        </p>
      `;
    }

    document.querySelectorAll('[data-mgr-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchManagerTab(btn.dataset.mgrTab, true));
    });

    document.getElementById('mgr-back-to-tickets')?.addEventListener('click', showTicketsOverview);
    document.getElementById('mgr-back-to-customers')?.addEventListener('click', showCustomersOverview);

    document.getElementById('mgr-go-customers-btn')?.addEventListener('click', () => {
      switchManagerTab('clienti', true);
    });

    document.getElementById('mgr-clear-selected-cust')?.addEventListener('click', () => {
      setRegMode('new');
    });

    document.getElementById('mgr-new-customer-btn')?.addEventListener('click', () => {
      switchManagerTab('registrazione', false);
      setRegMode('new');
    });

    ticketSearchInput?.addEventListener('input', (e) => {
      ticketSearch = e.target.value.trim().toLowerCase();
      renderTicketList();
    });

    document.querySelectorAll('[data-ticket-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ticketFilter = btn.dataset.ticketFilter;
        document.querySelectorAll('[data-ticket-filter]').forEach((b) => {
          b.classList.toggle('is-active', b.dataset.ticketFilter === ticketFilter);
        });
        renderTicketList();
      });
    });

    customerSearchInput?.addEventListener('input', (e) => {
      customerSearch = e.target.value.trim().toLowerCase();
      renderCustomerList();
    });

    /* --- TAB 1A: KPI & ELENCO DEDICATO LAVORAZIONI --- */
    function renderKpiStrip() {
      if (!kpiStripEl) return;
      const total = tickets.length;
      const inLab = tickets.filter((t) => t.step < 5).length;
      const ready = tickets.filter((t) => t.step === 4).length;
      const delivered = tickets.filter((t) => t.step >= 5).length;

      kpiStripEl.innerHTML = `
        <div class="card" style="padding:16px 18px;">
          <small style="font-family:var(--font-mono); color:var(--text-muted); font-size:0.7rem;">TOTALE LAVORAZIONI</small>
          <strong style="display:block; font-family:var(--font-display); font-size:1.7rem; color:#fff; margin-top:4px;">${total}</strong>
        </div>
        <div class="card" style="padding:16px 18px;">
          <small style="font-family:var(--font-mono); color:var(--text-muted); font-size:0.7rem;">PC PRESENTI IN LAB</small>
          <strong style="display:block; font-family:var(--font-display); font-size:1.7rem; color:#22d3ee; margin-top:4px;">${inLab}</strong>
        </div>
        <div class="card" style="padding:16px 18px;">
          <small style="font-family:var(--font-mono); color:var(--text-muted); font-size:0.7rem;">PRONTI DA RITIRARE</small>
          <strong style="display:block; font-family:var(--font-display); font-size:1.7rem; color:#fbbf24; margin-top:4px;">${ready}</strong>
        </div>
        <div class="card" style="padding:16px 18px;">
          <small style="font-family:var(--font-mono); color:var(--text-muted); font-size:0.7rem;">CONSEGNATI &amp; PAGATI</small>
          <strong style="display:block; font-family:var(--font-display); font-size:1.7rem; color:#34d399; margin-top:4px;">${delivered}</strong>
        </div>
      `;
    }

    function renderTicketList() {
      if (!listEl) return;
      const filtered = tickets.filter((t) => {
        const cust = getCustomerForTicket(t, customers);
        const matchesStatus =
          ticketFilter === 'all' ||
          (ticketFilter === 'active' && t.step < 5) ||
          (ticketFilter === 'quote' && t.step < 4 && t.quoteStatus === 'pending') ||
          (ticketFilter === 'ready' && t.step === 4) ||
          (ticketFilter === 'done' && t.step >= 5);
        if (!matchesStatus) return false;
        if (!ticketSearch) return true;
        return (
          t.code.toLowerCase().includes(ticketSearch) ||
          cust.name.toLowerCase().includes(ticketSearch) ||
          t.device.toLowerCase().includes(ticketSearch)
        );
      });

      if (!filtered.length) {
        listEl.innerHTML = `<p style="font-size:0.88rem; color:var(--text-muted); padding:16px 0;">Nessuna lavorazione corrisponde ai filtri selezionati.</p>`;
        return;
      }

      listEl.innerHTML = filtered
        .map((t) => {
          const cust = getCustomerForTicket(t, customers);
          const stepObj = STEPS[t.step] || STEPS[0];
          const total = EUR.format(getTotal(t));
          const isDelivered = t.step >= 5;
          const isReady = t.step === 4;
          const statusBadge = isDelivered
            ? `<span class="badge badge--success" style="font-size:0.7rem; padding:3px 9px;">✓ Consegnato &amp; Pagato</span>`
            : isReady
            ? `<span class="badge badge--cyan" style="font-size:0.7rem; padding:3px 9px;">📦 Pronto in Sede (da ritirare)</span>`
            : `<span class="badge badge--warning" style="font-size:0.7rem; padding:3px 9px;">Fase ${t.step + 1}/6: ${escapeHtml(stepObj.label)}</span>`;
          return `
            <button type="button" class="lab-wide-row" data-select-ticket="${escapeHtml(t.code)}">
              <div style="flex:1; min-width:260px;">
                <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px;">
                  <strong style="font-family:var(--font-mono); font-size:0.88rem; color:#fff;">${escapeHtml(t.code)}</strong>
                  <span class="badge ${t.type === 'Assemblaggio' ? 'badge--cyan' : 'badge--accent'}" style="font-size:0.7rem; padding:3px 9px;">${escapeHtml(t.type)}</span>
                  ${statusBadge}
                  <span style="font-size:0.76rem; color:var(--text-muted);">Aperta: ${escapeHtml(t.createdAt || '')}</span>
                </div>
                <div style="font-size:1.02rem; font-weight:700; color:#fff; margin-top:7px;">${escapeHtml(cust.name)} — <span style="font-weight:500; color:var(--text-primary);">${escapeHtml(t.device)}</span></div>
                <div style="font-size:0.83rem; color:var(--text-secondary); margin-top:3px;">${escapeHtml(t.issue)}</div>
              </div>

              <div style="display:flex; align-items:center; gap:18px; flex-wrap:wrap;">
                <div style="text-align:right;">
                  <small style="font-family:var(--font-mono); font-size:0.68rem; color:var(--text-muted); display:block;">${isDelivered ? 'SALDATO' : 'PREVENTIVO'}</small>
                  <strong style="font-family:var(--font-display); font-size:1.2rem; color:#34d399;">${total}</strong>
                </div>
                <span class="btn btn-secondary btn-sm">Apri Dettaglio →</span>
              </div>
            </button>
          `;
        })
        .join('');

      listEl.querySelectorAll('[data-select-ticket]').forEach((btn) => {
        btn.addEventListener('click', () => openTicketDetail(btn.dataset.selectTicket));
      });
    }

    let confirmingHandover = false;

    /* --- TAB 1B: DETTAGLIO SINGOLA LAVORAZIONE --- */
    function renderTicketDetail() {
      if (!detailEl) return;
      const ticket = tickets.find((t) => t.code === selectedCode);
      if (!ticket) {
        showTicketsOverview();
        return;
      }

      const cust = getCustomerForTicket(ticket, customers);
      const custHistoryCount = tickets.filter((t) => t.customerId === cust.id).length;
      const total = getTotal(ticket);
      const waMsg = buildNotificationMessage(ticket, cust);
      const waHref = `https://wa.me/${cleanPhone(cust.phone)}?text=${encodeURIComponent(waMsg)}`;
      const mailHref = `mailto:${encodeURIComponent(cust.email)}?subject=${encodeURIComponent(`Aggiornamento Pratica PCrig ${ticket.code}`)}&body=${encodeURIComponent(waMsg)}`;

      const isDelivered = ticket.step >= 5;
      const isReady = ticket.step === 4;
      const prevStep = ticket.step > 0 ? STEPS[ticket.step - 1] : null;
      const nextStep = ticket.step < 5 ? STEPS[ticket.step + 1] : null;

      let workflowBarHtml = '';
      if (isDelivered) {
        workflowBarHtml = `
          <div style="padding:14px 18px; border-radius:var(--radius-sm); background:var(--success-soft); border:1px solid rgba(16,185,129,0.4); display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;">
            <div>
              <strong style="color:#34d399; font-size:0.95rem;">✓ Pratica Completata — Dispositivo consegnato e saldato (${EUR.format(total)})</strong>
              <p style="font-size:0.8rem; color:#a7f3d0; margin-top:2px;">Il PC non è più in laboratorio e tutti gli step risultano completati.</p>
            </div>
            <button type="button" id="mgr-reopen-btn" class="btn btn-secondary btn-sm">↺ Riapri Pratica</button>
          </div>
        `;
      } else if (isReady) {
        workflowBarHtml = `
          <div style="padding:16px 18px; border-radius:var(--radius-sm); background:rgba(34,211,238,0.08); border:1px solid rgba(34,211,238,0.35); display:flex; flex-direction:column; gap:12px;">
            <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;">
              <div>
                <strong style="color:#22d3ee; font-size:0.95rem;">📦 Dispositivo pronto in sede — In attesa di ritiro e pagamento</strong>
                <p style="font-size:0.82rem; color:var(--text-secondary); margin-top:2px;">Quando il cliente ritira il PC e salda il totale (${EUR.format(total)}), conferma la chiusura finale.</p>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                <button type="button" id="mgr-prev-step" class="btn btn-secondary btn-sm">← Torna a ${escapeHtml(prevStep.label)}</button>
                <button type="button" id="mgr-trigger-handover" class="btn btn-primary btn-sm" style="background:linear-gradient(135deg,#10b981,#059669); box-shadow:0 8px 20px -8px rgba(16,185,129,0.6);">✓ Conferma Ritiro &amp; Saldo Finale →</button>
              </div>
            </div>
            ${
              confirmingHandover
                ? `
                  <div style="padding:14px 16px; border-radius:var(--radius-sm); background:rgba(16,185,129,0.12); border:1px solid rgba(16,185,129,0.5); display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;">
                    <div style="font-size:0.86rem; color:#d1fae5;">
                      <strong>Conferma finale di consegna:</strong> confermi che <strong>${escapeHtml(cust.name)}</strong> ha saldato <strong>${EUR.format(total)}</strong> e ritirato il dispositivo?
                    </div>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      <button type="button" id="mgr-confirm-handover-yes" class="btn btn-sm" style="background:#10b981; color:#041a12; font-weight:700;">✓ Sì, Conferma Consegnato</button>
                      <button type="button" id="mgr-confirm-handover-no" class="btn btn-secondary btn-sm">Annulla</button>
                    </div>
                  </div>
                `
                : ''
            }
          </div>
        `;
      } else {
        workflowBarHtml = `
          <div style="padding:14px 18px; border-radius:var(--radius-sm); background:rgba(255,255,255,0.03); border:1px solid var(--border-strong); display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;">
            <div>
              <small style="font-family:var(--font-mono); color:var(--text-muted); font-size:0.68rem;">AVANZAMENTO LAVORAZIONE</small>
              <div style="font-size:0.9rem; color:#fff; margin-top:2px;">Fase attuale: <strong>${ticket.step + 1}. ${escapeHtml(STEPS[ticket.step].label)}</strong></div>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              ${prevStep ? `<button type="button" id="mgr-prev-step" class="btn btn-secondary btn-sm">← Torna a ${escapeHtml(prevStep.label)}</button>` : ''}
              ${nextStep ? `<button type="button" id="mgr-next-step" class="btn btn-primary btn-sm">Procedi a: ${escapeHtml(nextStep.label)} →</button>` : ''}
            </div>
          </div>
        `;
      }

      detailEl.innerHTML = `
        <div class="card" style="display:flex; flex-direction:column; gap:20px;">
          <div style="display:flex; flex-wrap:wrap; align-items:flex-start; justify-content:space-between; gap:14px;">
            <div>
              <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
                <span class="badge badge--accent" style="font-family:var(--font-mono);">${escapeHtml(ticket.code)}</span>
                <span class="badge">${escapeHtml(ticket.type)}</span>
                ${isDelivered ? `<span class="badge badge--success">✓ Consegnato &amp; Pagato</span>` : renderQuoteStatusBadge(ticket.quoteStatus)}
              </div>
              <h2 style="margin-top:10px; font-size:1.55rem;">${escapeHtml(cust.name)} — ${escapeHtml(ticket.device)}</h2>
              <p style="font-size:0.86rem; margin-top:4px;">
                Tel: ${escapeHtml(cust.phone)} • Email: ${escapeHtml(cust.email)}
                ${cust.fiscal ? ` • CF/P.IVA: ${escapeHtml(cust.fiscal)}` : ''}
                ${cust.city ? ` • ${escapeHtml([cust.address, cust.city].filter(Boolean).join(', '))}` : ''}
              </p>
              <p style="font-size:0.8rem; color:var(--text-muted); margin-top:3px;">
                Aperta il: ${escapeHtml(ticket.createdAt || 'Oggi')} • ${ticket.serial ? `S/N: ${escapeHtml(ticket.serial)} • ` : ''}${ticket.accessories ? `Accessori: ${escapeHtml(ticket.accessories)} • ` : ''}${ticket.eta ? `Stima: ${escapeHtml(ticket.eta)} • ` : ''}Aggiornato: ${escapeHtml(ticket.updatedAt)}
              </p>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              <button type="button" id="mgr-jump-customer" class="btn btn-secondary btn-sm">👤 Scheda Cliente (${custHistoryCount})</button>
              <a href="stato-pratica.html?code=${encodeURIComponent(ticket.code)}" target="_blank" class="btn btn-secondary btn-sm">Vista Cliente ↗</a>
            </div>
          </div>

          ${renderTimelineHtml(ticket.step)}

          ${workflowBarHtml}

          <div class="grid-2" style="align-items:start; gap:22px;">
            <!-- Colonna SX: Esito & Diagnostica (bloccati se Consegnato) -->
            <div style="display:flex; flex-direction:column; gap:14px;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <h3 style="font-size:1.08rem;">Diagnostica Visibile al Cliente</h3>
                ${isDelivered ? `<span class="badge badge--success" style="font-size:0.68rem;">🔒 Bloccata</span>` : ''}
              </div>

              <div class="form-group">
                <label for="mgr-health">Stato Esito / Comunicazione al Cliente</label>
                <select id="mgr-health" class="select-control" ${isDelivered ? 'disabled style="opacity:0.65; cursor:not-allowed;"' : ''}>
                  <option value="ok" ${ticket.health === 'ok' ? 'selected' : ''}>🟢 Procede tutto bene</option>
                  <option value="attention" ${ticket.health === 'attention' ? 'selected' : ''}>🟡 In attesa conferma preventivo</option>
                  <option value="issue" ${ticket.health === 'issue' ? 'selected' : ''}>🔴 Anomalia / Problema rilevato</option>
                </select>
              </div>

              <div class="form-group">
                <label for="mgr-notes">Referto Diagnostica / Aggiornamento Tecnico (visibile al cliente)</label>
                <textarea id="mgr-notes" rows="5" class="textarea-control" ${isDelivered ? 'disabled style="opacity:0.65; cursor:not-allowed;"' : ''}>${escapeHtml(ticket.diagnosticNotes)}</textarea>
              </div>

              <div style="padding:14px 16px; border-radius:var(--radius-sm); background:rgba(255,255,255,0.025); border:1px solid var(--border-subtle);">
                <small style="font-family:var(--font-mono); color:var(--text-muted); font-size:0.7rem;">RICHIESTA INIZIALE DEL CLIENTE</small>
                <p style="font-size:0.86rem; margin-top:4px; color:var(--text-primary);">${escapeHtml(ticket.issue)}</p>
              </div>
            </div>

            <!-- Colonna DX: Preventivo & Salvataggio (bloccato se Consegnato) -->
            <div style="display:flex; flex-direction:column; gap:12px;">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                <div style="display:flex; align-items:center; gap:8px;">
                  <h3 style="font-size:1.08rem;">Preventivo Dettagliato</h3>
                  ${isDelivered ? `<span class="badge badge--success" style="font-size:0.68rem;">🔒 Saldato &amp; Bloccato</span>` : ''}
                </div>
                <strong style="font-family:var(--font-display); font-size:1.3rem; color:#34d399;">Totale: ${EUR.format(total)}</strong>
              </div>

              <div id="mgr-quote-items" style="display:flex; flex-direction:column; gap:8px;">
                ${(ticket.quoteItems || [])
                  .map(
                    (item, idx) => `
                  <div class="quote-item-row" style="${isDelivered ? 'grid-template-columns: 1fr 110px;' : ''}">
                    <input type="text" class="input-control" data-q-desc="${idx}" value="${escapeHtml(item.desc)}" placeholder="Descrizione voce o componente" ${isDelivered ? 'disabled style="opacity:0.65; cursor:not-allowed;"' : ''} />
                    <input type="number" class="input-control" data-q-price="${idx}" value="${Number(item.price) || 0}" min="0" step="1" aria-label="Prezzo €" ${isDelivered ? 'disabled style="opacity:0.65; cursor:not-allowed;"' : ''} />
                    ${isDelivered ? '' : `<button type="button" class="icon-btn" data-q-del="${idx}" aria-label="Rimuovi voce" style="width:36px; height:36px;">✕</button>`}
                  </div>
                `
                  )
                  .join('')}
              </div>

              ${
                isDelivered
                  ? `<div style="padding:11px 14px; border-radius:var(--radius-sm); background:rgba(16,185,129,0.08); border:1px solid rgba(16,185,129,0.28); font-size:0.82rem; color:#a7f3d0;">
                      🔒 <strong>Note cliente e preventivo sono bloccati</strong> perché la pratica è stata consegnata e saldata. Usa <em>Riapri Pratica</em> in alto solo se devi apportare correzioni eccezionali.
                    </div>`
                  : `<div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:6px;">
                      <button type="button" id="mgr-add-item" class="btn btn-secondary btn-sm">+ Aggiungi Voce Preventivo</button>
                      <button type="button" id="mgr-save-btn" class="btn btn-primary btn-sm">Salva Modifiche &amp; Aggiorna Cliente ✓</button>
                    </div>`
              }
            </div>
          </div>

          <!-- Sezione Dedicata: Note Interne Laboratorio (NON visibili al cliente) -->
          <div style="padding:16px 18px; border-radius:var(--radius-md); background:rgba(245,158,11,0.06); border:1px dashed rgba(245,158,11,0.42); display:flex; flex-direction:column; gap:10px;">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;">
              <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px;">
                <span class="badge badge--warning" style="font-size:0.7rem;">🔒 SOLO STAFF • NON VISIBILE AL CLIENTE</span>
                <h3 style="font-size:1rem;">Note Interne Laboratorio</h3>
              </div>
              <button type="button" id="mgr-save-internal-btn" class="btn btn-secondary btn-sm">Salva Note Interne ✓</button>
            </div>
            <p style="font-size:0.8rem; color:var(--text-secondary); margin:0;">Annotazioni riservate ai tecnici PCrig (ordini fornitori, codici seriali, password/PIN, fatturazione, garanzie). Non compaiono mai nel portale cliente né nei messaggi WhatsApp/Email.</p>
            <textarea id="mgr-internal-notes" rows="3" class="textarea-control" placeholder="Scrivi qui eventuali appunti interni per il laboratorio...">${escapeHtml(ticket.internalNotes || '')}</textarea>
          </div>

          <!-- Notifiche Dirette al Cliente -->
          <div style="border-top:1px solid var(--border-subtle); padding-top:16px; display:flex; flex-direction:column; gap:10px;">
            <span class="eyebrow">Notifica Cliente</span>
            <p style="font-size:0.84rem; margin-top:0;">Invia al cliente lo stato aggiornato, il preventivo e il link diretto alla sua schermata di tracciamento:</p>
            <div style="display:flex; flex-wrap:wrap; gap:10px;">
              <a href="${waHref}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">${WA_ICON} Invia Notifica WhatsApp</a>
              <a href="${mailHref}" class="btn btn-secondary btn-sm">✉️ Invia Notifica Email</a>
              <button type="button" id="mgr-copy-link" class="btn btn-secondary btn-sm">🔗 Copia Link Cliente</button>
            </div>
          </div>
        </div>
      `;

      document.getElementById('mgr-jump-customer')?.addEventListener('click', () => {
        switchManagerTab('clienti', false);
        openCustomerDetail(cust.id, false);
      });

      function readFormIntoTicket() {
        const internalEl = document.getElementById('mgr-internal-notes');
        if (internalEl) ticket.internalNotes = internalEl.value.trim();

        if (!isDelivered) {
          const healthEl = document.getElementById('mgr-health');
          const notesEl = document.getElementById('mgr-notes');
          if (healthEl) ticket.health = healthEl.value;
          if (notesEl) ticket.diagnosticNotes = notesEl.value.trim();
          const descs = detailEl.querySelectorAll('[data-q-desc]');
          const prices = detailEl.querySelectorAll('[data-q-price]');
          ticket.quoteItems = Array.from(descs).map((el, i) => ({
            desc: el.value.trim() || 'Intervento tecnico',
            price: Number(prices[i]?.value) || 0
          }));
        }
        ticket.updatedAt = nowLabel();
      }

      document.getElementById('mgr-prev-step')?.addEventListener('click', () => {
        readFormIntoTicket();
        confirmingHandover = false;
        if (ticket.step > 0) ticket.step -= 1;
        saveTickets(tickets);
        renderTicketDetail();
      });

      document.getElementById('mgr-next-step')?.addEventListener('click', () => {
        readFormIntoTicket();
        confirmingHandover = false;
        if (ticket.step < 4) ticket.step += 1;
        if (ticket.step === 2 && ticket.quoteStatus === 'pending') ticket.health = 'attention';
        if (ticket.step === 4) ticket.health = 'ok';
        saveTickets(tickets);
        renderTicketDetail();
      });

      document.getElementById('mgr-trigger-handover')?.addEventListener('click', () => {
        readFormIntoTicket();
        confirmingHandover = true;
        saveTickets(tickets);
        renderTicketDetail();
      });

      document.getElementById('mgr-confirm-handover-no')?.addEventListener('click', () => {
        confirmingHandover = false;
        renderTicketDetail();
      });

      document.getElementById('mgr-confirm-handover-yes')?.addEventListener('click', () => {
        readFormIntoTicket();
        confirmingHandover = false;
        ticket.step = 5;
        ticket.health = 'ok';
        ticket.quoteStatus = 'approved';
        ticket.eta = 'Consegnato e saldato';
        saveTickets(tickets);
        renderTicketDetail();
      });

      document.getElementById('mgr-reopen-btn')?.addEventListener('click', () => {
        readFormIntoTicket();
        confirmingHandover = false;
        ticket.step = 4;
        ticket.eta = 'Pronto in sede';
        saveTickets(tickets);
        renderTicketDetail();
      });

      document.getElementById('mgr-add-item')?.addEventListener('click', () => {
        readFormIntoTicket();
        ticket.quoteItems.push({ desc: '', price: 0 });
        saveTickets(tickets);
        renderTicketDetail();
      });

      detailEl.querySelectorAll('[data-q-del]').forEach((btn) => {
        btn.addEventListener('click', () => {
          readFormIntoTicket();
          ticket.quoteItems.splice(Number(btn.dataset.qDel), 1);
          saveTickets(tickets);
          renderTicketDetail();
        });
      });

      document.getElementById('mgr-save-btn')?.addEventListener('click', () => {
        readFormIntoTicket();
        saveTickets(tickets);
        renderTicketDetail();
        alert(`✓ Pratica ${ticket.code} aggiornata! La schermata del cliente ora mostra subito il nuovo stato e preventivo.`);
      });

      document.getElementById('mgr-save-internal-btn')?.addEventListener('click', () => {
        const internalEl = document.getElementById('mgr-internal-notes');
        if (internalEl) ticket.internalNotes = internalEl.value.trim();
        saveTickets(tickets);
        alert(`🔒 Note interne salvate per la pratica ${ticket.code} (non visibili al cliente).`);
      });

      document.getElementById('mgr-copy-link').addEventListener('click', () => {
        const url = buildTrackingUrl(ticket.code);
        navigator.clipboard?.writeText(url).catch(() => {});
        alert(`Link cliente copiato:\n${url}`);
      });
    }

    /* --- TAB 2A: ELENCO DEDICATO ARCHIVIO CLIENTI --- */
    function renderCustomerList() {
      if (!customerListEl) return;
      const filtered = customerSearch
        ? customers.filter(
            (c) =>
              c.name.toLowerCase().includes(customerSearch) ||
              (c.phone || '').toLowerCase().includes(customerSearch) ||
              (c.email || '').toLowerCase().includes(customerSearch) ||
              (c.fiscal || '').toLowerCase().includes(customerSearch) ||
              (c.city || '').toLowerCase().includes(customerSearch)
          )
        : customers;

      if (!filtered.length) {
        customerListEl.innerHTML = `<p style="font-size:0.88rem; color:var(--text-muted); padding:16px 0;">Nessun cliente trovato.</p>`;
        return;
      }

      customerListEl.innerHTML = filtered
        .map((c) => {
          const custTickets = tickets.filter((t) => t.customerId === c.id);
          const activeCount = custTickets.filter((t) => t.step < 5).length;
          const totalSpent = custTickets.reduce((sum, t) => sum + getTotal(t), 0);
          return `
            <button type="button" class="lab-wide-row" data-select-customer="${escapeHtml(c.id)}">
              <div style="flex:1; min-width:260px;">
                <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px;">
                  <strong style="font-size:1.05rem; color:#fff;">${escapeHtml(c.name)}</strong>
                  <span class="badge" style="font-family:var(--font-mono); font-size:0.68rem;">${escapeHtml(c.id)}</span>
                  ${
                    activeCount > 0
                      ? `<span class="badge badge--accent" style="font-size:0.7rem;">${activeCount} in corso</span>`
                      : `<span class="badge badge--success" style="font-size:0.7rem;">Nessuna aperta</span>`
                  }
                </div>
                <div style="font-size:0.84rem; color:var(--text-secondary); margin-top:5px;">
                  Tel: ${escapeHtml(c.phone)} • ${escapeHtml(c.email)}
                  ${c.city ? ` • ${escapeHtml(c.city)}` : ''}
                </div>
              </div>

              <div style="display:flex; align-items:center; gap:20px; flex-wrap:wrap;">
                <div style="text-align:right;">
                  <small style="font-family:var(--font-mono); font-size:0.68rem; color:var(--text-muted); display:block;">STORICO (${custTickets.length})</small>
                  <strong style="font-family:var(--font-display); font-size:1.1rem; color:#fff;">${EUR.format(totalSpent)}</strong>
                </div>
                <span class="btn btn-secondary btn-sm">Apri Scheda &amp; Modifica →</span>
              </div>
            </button>
          `;
        })
        .join('');

      customerListEl.querySelectorAll('[data-select-customer]').forEach((btn) => {
        btn.addEventListener('click', () => openCustomerDetail(btn.dataset.selectCustomer, false));
      });
    }

    /* --- TAB 2B: DETTAGLIO CLIENTE, MODIFICA ANAGRAFICA & STORICO --- */
    function renderCustomerDetail() {
      if (!customerDetailEl) return;
      const cust = customers.find((c) => c.id === selectedCustomerId);
      if (!cust) {
        showCustomersOverview();
        return;
      }

      const custTickets = tickets.filter((t) => t.customerId === cust.id);
      const activeCount = custTickets.filter((t) => t.step < 5).length;
      const totalSpent = custTickets.reduce((sum, t) => sum + getTotal(t), 0);
      const waDirect = `https://wa.me/${cleanPhone(cust.phone)}?text=${encodeURIComponent(`Ciao ${cust.name}, ti scriviamo dal laboratorio PCrig Desio.`)}`;

      customerDetailEl.innerHTML = `
        <div class="card" style="display:flex; flex-direction:column; gap:22px;">
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap:14px;">
            <div>
              <span class="badge badge--cyan" style="font-family:var(--font-mono);">${escapeHtml(cust.id)} • Cliente dal ${escapeHtml(cust.createdAt || '2026')}</span>
              <h2 style="margin-top:10px; font-size:1.7rem;">${escapeHtml(cust.name)}</h2>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              <button type="button" id="cust-toggle-edit-btn" class="btn btn-secondary btn-sm">${editingCustomer ? '✕ Chiudi Modifica' : '✏️ Modifica Dati Cliente'}</button>
              <button type="button" id="cust-new-ticket-btn" class="btn btn-primary btn-sm">+ Nuova Pratica</button>
              <a href="${waDirect}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">${WA_ICON} WhatsApp</a>
              <a href="mailto:${encodeURIComponent(cust.email)}" class="btn btn-secondary btn-sm">✉️ Email</a>
            </div>
          </div>

          <!-- Tutti i Dettagli Anagrafici dell'Utente -->
          ${
            editingCustomer
              ? `
                <form id="mgr-edit-customer-form" class="card" style="background:rgba(255,255,255,0.03); border-color:var(--border-accent); display:flex; flex-direction:column; gap:16px;">
                  <div>
                    <span class="eyebrow">Modifica Anagrafica</span>
                    <h3 style="margin-top:4px;">Aggiorna Informazioni Cliente</h3>
                  </div>
                  <div class="form-grid form-grid--3">
                    <div class="form-group">
                      <label for="ec-name">Nome e Cognome *</label>
                      <input id="ec-name" name="name" type="text" class="input-control" value="${escapeHtml(cust.name)}" required />
                    </div>
                    <div class="form-group">
                      <label for="ec-fiscal">Codice Fiscale / P.IVA</label>
                      <input id="ec-fiscal" name="fiscal" type="text" class="input-control" value="${escapeHtml(cust.fiscal || '')}" />
                    </div>
                    <div class="form-group">
                      <label for="ec-phone">Telefono / WhatsApp *</label>
                      <input id="ec-phone" name="phone" type="tel" class="input-control" value="${escapeHtml(cust.phone)}" required />
                    </div>
                    <div class="form-group">
                      <label for="ec-email">Indirizzo Email *</label>
                      <input id="ec-email" name="email" type="email" class="input-control" value="${escapeHtml(cust.email)}" required />
                    </div>
                    <div class="form-group">
                      <label for="ec-address">Indirizzo di Residenza</label>
                      <input id="ec-address" name="address" type="text" class="input-control" value="${escapeHtml(cust.address || '')}" />
                    </div>
                    <div class="form-group">
                      <label for="ec-city">Città / Provincia</label>
                      <input id="ec-city" name="city" type="text" class="input-control" value="${escapeHtml(cust.city || '')}" />
                    </div>
                  </div>
                  <div style="display:flex; flex-wrap:wrap; gap:10px;">
                    <button type="submit" class="btn btn-primary btn-sm">Salva Modifiche Anagrafica ✓</button>
                    <button type="button" id="ec-cancel-btn" class="btn btn-secondary btn-sm">Annulla</button>
                  </div>
                </form>
              `
              : `
                <div class="lab-info-grid">
                  <div class="lab-info-box">
                    <small>Nome e Cognome</small>
                    <strong>${escapeHtml(cust.name)}</strong>
                  </div>
                  <div class="lab-info-box">
                    <small>Codice Fiscale / P.IVA</small>
                    <strong>${escapeHtml(cust.fiscal || 'Non inserito')}</strong>
                  </div>
                  <div class="lab-info-box">
                    <small>Telefono / WhatsApp</small>
                    <strong>${escapeHtml(cust.phone)}</strong>
                  </div>
                  <div class="lab-info-box">
                    <small>Indirizzo Email</small>
                    <strong>${escapeHtml(cust.email)}</strong>
                  </div>
                  <div class="lab-info-box">
                    <small>Indirizzo di Residenza</small>
                    <strong>${escapeHtml(cust.address || 'Non inserito')}</strong>
                  </div>
                  <div class="lab-info-box">
                    <small>Città / Provincia</small>
                    <strong>${escapeHtml(cust.city || 'Non inserita')}</strong>
                  </div>
                  <div class="lab-info-box">
                    <small>Codice Cliente</small>
                    <strong style="font-family:var(--font-mono);">${escapeHtml(cust.id)}</strong>
                  </div>
                  <div class="lab-info-box">
                    <small>Registrato il</small>
                    <strong>${escapeHtml(cust.createdAt || 'Oggi')}</strong>
                  </div>
                </div>
              `
          }

          <!-- KPI Storico Cliente -->
          <div class="grid-3" style="gap:12px;">
            <div class="card" style="padding:14px 16px; background:rgba(255,255,255,0.025);">
              <small style="font-family:var(--font-mono); color:var(--text-muted); font-size:0.7rem;">INTERVENTI TOTALI</small>
              <strong style="display:block; font-family:var(--font-display); font-size:1.5rem; color:#fff; margin-top:4px;">${custTickets.length}</strong>
            </div>
            <div class="card" style="padding:14px 16px; background:rgba(255,255,255,0.025);">
              <small style="font-family:var(--font-mono); color:var(--text-muted); font-size:0.7rem;">PRATICHE IN CORSO</small>
              <strong style="display:block; font-family:var(--font-display); font-size:1.5rem; color:${activeCount ? '#ff6b78' : '#34d399'}; margin-top:4px;">${activeCount}</strong>
            </div>
            <div class="card" style="padding:14px 16px; background:rgba(255,255,255,0.025);">
              <small style="font-family:var(--font-mono); color:var(--text-muted); font-size:0.7rem;">VALORE STORICO</small>
              <strong style="display:block; font-family:var(--font-display); font-size:1.5rem; color:#34d399; margin-top:4px;">${EUR.format(totalSpent)}</strong>
            </div>
          </div>

          <!-- Cronologia Riparazioni & Assemblaggi del Cliente -->
          <div style="border-top:1px solid var(--border-subtle); padding-top:16px; display:flex; flex-direction:column; gap:12px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
              <h3>Storico Riparazioni &amp; Assemblaggi</h3>
              <span style="font-size:0.8rem; color:var(--text-muted);">Clicca una pratica per aprire diagnostica e preventivo</span>
            </div>

            <div class="lab-table-list">
              ${custTickets
                .map((t) => {
                  const stepObj = STEPS[t.step] || STEPS[0];
                  const isDelivered = t.step >= 5;
                  const isReady = t.step === 4;
                  return `
                    <button type="button" class="lab-wide-row" data-open-history-ticket="${escapeHtml(t.code)}">
                      <div style="flex:1; min-width:240px;">
                        <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
                          <strong style="font-family:var(--font-mono); font-size:0.86rem; color:#fff;">${escapeHtml(t.code)}</strong>
                          <span class="badge ${t.type === 'Assemblaggio' ? 'badge--cyan' : 'badge--accent'}" style="font-size:0.68rem;">${escapeHtml(t.type)}</span>
                          <span class="badge ${isDelivered ? 'badge--success' : isReady ? 'badge--cyan' : 'badge--warning'}" style="font-size:0.68rem;">${isDelivered ? '✓ Consegnato & Pagato' : isReady ? '📦 Pronto in Sede' : escapeHtml(stepObj.label)}</span>
                          <span style="font-size:0.76rem; color:var(--text-muted);">Data: ${escapeHtml(t.createdAt || '')}</span>
                        </div>
                        <div style="font-size:1rem; font-weight:700; color:#fff; margin-top:6px;">${escapeHtml(t.device)}</div>
                        <div style="font-size:0.82rem; color:var(--text-secondary); margin-top:2px;">${escapeHtml(t.issue)}</div>
                      </div>
                      <div style="display:flex; align-items:center; gap:16px;">
                        <div style="text-align:right;">
                          <small style="font-family:var(--font-mono); color:var(--text-muted); font-size:0.7rem; display:block;">IMPORTO</small>
                          <strong style="font-family:var(--font-display); font-size:1.15rem; color:#fff;">${EUR.format(getTotal(t))}</strong>
                        </div>
                        <span class="btn btn-secondary btn-sm">Apri Dettaglio →</span>
                      </div>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
        </div>
      `;

      document.getElementById('cust-toggle-edit-btn')?.addEventListener('click', () => {
        editingCustomer = !editingCustomer;
        renderCustomerDetail();
      });

      document.getElementById('ec-cancel-btn')?.addEventListener('click', () => {
        editingCustomer = false;
        renderCustomerDetail();
      });

      document.getElementById('mgr-edit-customer-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        cust.name = String(fd.get('name') || '').trim();
        cust.fiscal = String(fd.get('fiscal') || '').trim();
        cust.phone = String(fd.get('phone') || '').trim();
        cust.email = String(fd.get('email') || '').trim();
        cust.address = String(fd.get('address') || '').trim();
        cust.city = String(fd.get('city') || '').trim();
        saveCustomers(customers);
        editingCustomer = false;
        renderCustomerDetail();
        alert(`✓ Anagrafica di ${cust.name} aggiornata con successo!`);
      });

      document.getElementById('cust-new-ticket-btn')?.addEventListener('click', () => {
        switchManagerTab('registrazione', false);
        setRegMode('existing', cust.id);
      });

      customerDetailEl.querySelectorAll('[data-open-history-ticket]').forEach((btn) => {
        btn.addEventListener('click', () => {
          switchManagerTab('pratiche', false);
          openTicketDetail(btn.dataset.openHistoryTicket);
        });
      });
    }

    /* --- TAB 3: NUOVA PRATICA (CLIENTE ESISTENTE O NUOVO) --- */
    if (newForm) {
      newForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(newForm);
        let customerId = '';
        let customerName = '';

        if (regMode === 'existing') {
          customerId = fd.get('existingCustomerId');
          const found = customers.find((c) => c.id === customerId);
          if (!found) {
            alert('Seleziona un cliente dall\'archivio oppure registra un nuovo cliente.');
            return;
          }
          customerName = found.name;
        } else {
          customerId = `CUST-${String(customers.length + 1).padStart(3, '0')}`;
          const newCust = {
            id: customerId,
            name: String(fd.get('name') || '').trim(),
            fiscal: String(fd.get('fiscal') || '').trim(),
            phone: String(fd.get('phone') || '').trim(),
            email: String(fd.get('email') || '').trim(),
            address: String(fd.get('address') || '').trim(),
            city: String(fd.get('city') || '').trim(),
            createdAt: todayDateStr()
          };
          customers.unshift(newCust);
          saveCustomers(customers);
          customerName = newCust.name;
        }

        const code = `LAB-2026-${Math.floor(2000 + Math.random() * 7900)}`;
        const newTicket = {
          code,
          customerId,
          type: fd.get('type'),
          device: fd.get('device'),
          serial: fd.get('serial') || '',
          accessories: fd.get('accessories') || '',
          pin: fd.get('pin') || '',
          eta: fd.get('eta') || '',
          issue: fd.get('issue'),
          step: 0,
          health: 'ok',
          diagnosticNotes: 'Dispositivo registrato e preso in carico dal laboratorio PCrig Desio.',
          internalNotes: fd.get('pin') ? `PIN / Password OS cliente: ${fd.get('pin')}` : '',
          quoteStatus: 'pending',
          quoteItems: [{ desc: 'Diagnostica iniziale in laboratorio', price: 0 }],
          createdAt: todayDateStr(),
          updatedAt: nowLabel()
        };

        tickets.unshift(newTicket);
        saveTickets(tickets);
        newForm.reset();
        setRegMode('new');
        switchManagerTab('pratiche', false);
        openTicketDetail(code);
        alert(`✓ Pratica ${code} creata per ${customerName} e aperta nel dettaglio!`);
      });
    }

    setRegMode('new');
    showTicketsOverview();
  }

  /* ========================================================================
     2. CUSTOMER LIVE TRACKER + PROFILE EDIT + HISTORY (stato-pratica.html)
     ======================================================================== */
  function initCustomerTracker() {
    const root = document.getElementById('customer-tracker-root');
    if (!root) return;

    const searchForm = document.getElementById('tracker-search-form');
    const codeInput = document.getElementById('tracker-code-input');
    const demoBtns = document.querySelectorAll('[data-demo-code]');
    let editingProfile = false;

    function showTicket(query) {
      const customers = loadCustomers();
      const tickets = loadTickets();
      const clean = String(query || '').trim().toLowerCase();

      let ticket = tickets.find((t) => t.code.toLowerCase() === clean);
      if (!ticket && clean) {
        const matchedCustomer = customers.find(
          (c) => (c.email || '').toLowerCase() === clean || cleanPhone(c.phone) === cleanPhone(clean)
        );
        if (matchedCustomer) {
          ticket = tickets.find((t) => t.customerId === matchedCustomer.id);
        }
      }

      if (!ticket) {
        root.innerHTML = `
          <div class="card" style="text-align:center; padding:36px 20px;">
            <h3>Pratica o cliente non trovato</h3>
            <p>Verifica il codice pratica (es. <strong>LAB-2026-1042</strong>) oppure inserisci l'email usata in laboratorio.</p>
          </div>
        `;
        return;
      }

      const cust = getCustomerForTicket(ticket, customers);
      const allCustomerTickets = tickets.filter((t) => t.customerId === cust.id);
      const total = getTotal(ticket);
      const stepObj = STEPS[ticket.step] || STEPS[0];
      const waQuestion = `https://wa.me/393534612106?text=${encodeURIComponent(`Ciao PCrig! Ho una domanda sulla mia pratica ${ticket.code} (${ticket.device}).`)}`;

      const profileCardHtml = `
        <div class="card" style="margin-top:22px; display:flex; flex-direction:column; gap:14px;">
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px;">
            <div>
              <span class="eyebrow">Il tuo Profilo Cliente</span>
              <h3 style="margin-top:4px;">Dati Personali &amp; Recapiti</h3>
            </div>
            <button type="button" id="cust-portal-edit-toggle" class="btn btn-secondary btn-sm">
              ${editingProfile ? '✕ Chiudi Modifica' : '✏️ Modifica i miei dati'}
            </button>
          </div>

          ${
            editingProfile
              ? `
                <form id="cust-portal-edit-form" class="form-grid" style="gap:14px;">
                  <div class="form-grid form-grid--3">
                    <div class="form-group">
                      <label for="cp-name">Nome e Cognome *</label>
                      <input id="cp-name" name="name" type="text" class="input-control" value="${escapeHtml(cust.name)}" required />
                    </div>
                    <div class="form-group">
                      <label for="cp-fiscal">Codice Fiscale / P.IVA</label>
                      <input id="cp-fiscal" name="fiscal" type="text" class="input-control" value="${escapeHtml(cust.fiscal || '')}" />
                    </div>
                    <div class="form-group">
                      <label for="cp-phone">Telefono / WhatsApp *</label>
                      <input id="cp-phone" name="phone" type="tel" class="input-control" value="${escapeHtml(cust.phone)}" required />
                    </div>
                    <div class="form-group">
                      <label for="cp-email">Email *</label>
                      <input id="cp-email" name="email" type="email" class="input-control" value="${escapeHtml(cust.email)}" required />
                    </div>
                    <div class="form-group">
                      <label for="cp-address">Indirizzo</label>
                      <input id="cp-address" name="address" type="text" class="input-control" value="${escapeHtml(cust.address || '')}" />
                    </div>
                    <div class="form-group">
                      <label for="cp-city">Città / Provincia</label>
                      <input id="cp-city" name="city" type="text" class="input-control" value="${escapeHtml(cust.city || '')}" />
                    </div>
                  </div>
                  <div style="display:flex; gap:10px;">
                    <button type="submit" class="btn btn-primary btn-sm">Salva i miei dati ✓</button>
                    <button type="button" id="cp-cancel-btn" class="btn btn-secondary btn-sm">Annulla</button>
                  </div>
                </form>
              `
              : `
                <div class="grid-3" style="gap:10px;">
                  <div style="padding:12px 14px; border-radius:var(--radius-sm); background:rgba(255,255,255,0.025); border:1px solid var(--border-subtle);">
                    <small style="font-family:var(--font-mono); color:var(--text-muted); font-size:0.7rem; display:block;">INTESTATARIO &amp; CF/P.IVA</small>
                    <strong style="color:#fff; font-size:0.9rem;">${escapeHtml(cust.name)}</strong>
                    <div style="font-size:0.8rem; color:var(--text-secondary); margin-top:2px;">${escapeHtml(cust.fiscal || 'Non inserito')}</div>
                  </div>
                  <div style="padding:12px 14px; border-radius:var(--radius-sm); background:rgba(255,255,255,0.025); border:1px solid var(--border-subtle);">
                    <small style="font-family:var(--font-mono); color:var(--text-muted); font-size:0.7rem; display:block;">TELEFONO &amp; EMAIL</small>
                    <strong style="color:#fff; font-size:0.9rem;">${escapeHtml(cust.phone)}</strong>
                    <div style="font-size:0.8rem; color:var(--text-secondary); margin-top:2px;">${escapeHtml(cust.email)}</div>
                  </div>
                  <div style="padding:12px 14px; border-radius:var(--radius-sm); background:rgba(255,255,255,0.025); border:1px solid var(--border-subtle);">
                    <small style="font-family:var(--font-mono); color:var(--text-muted); font-size:0.7rem; display:block;">INDIRIZZO</small>
                    <strong style="color:#fff; font-size:0.9rem;">${escapeHtml(cust.address || 'Non inserito')}</strong>
                    <div style="font-size:0.8rem; color:var(--text-secondary); margin-top:2px;">${escapeHtml(cust.city || '')}</div>
                  </div>
                </div>
              `
          }
        </div>
      `;

      const historyHtml =
        allCustomerTickets.length > 1
          ? `
            <div class="card" style="margin-top:22px; display:flex; flex-direction:column; gap:14px;">
              <div>
                <span class="eyebrow">Il tuo Storico Laboratorio PCrig</span>
                <h3 style="margin-top:6px;">Tutti gli interventi di ${escapeHtml(cust.name)} (${allCustomerTickets.length})</h3>
              </div>
              <div class="lab-table-list">
                ${allCustomerTickets
                  .map((t) => {
                    const isCurrent = t.code === ticket.code;
                    const s = STEPS[t.step] || STEPS[0];
                    return `
                      <button type="button" class="lab-wide-row ${isCurrent ? 'is-active' : ''}" data-switch-cust-ticket="${escapeHtml(t.code)}" style="${isCurrent ? 'border-color:var(--border-accent); background:rgba(225,29,46,0.1);' : ''}">
                        <div>
                          <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
                            <strong style="font-family:var(--font-mono); color:#fff;">${escapeHtml(t.code)}</strong>
                            <span class="badge ${t.step >= 5 ? 'badge--success' : 'badge--cyan'}" style="font-size:0.68rem;">${t.step >= 5 ? '✓ Consegnato & Pagato' : escapeHtml(s.label)}</span>
                            <span style="font-size:0.76rem; color:var(--text-muted);">${escapeHtml(t.createdAt || '')}</span>
                          </div>
                          <div style="font-size:0.94rem; font-weight:600; color:#fff; margin-top:4px;">${escapeHtml(t.type)} — ${escapeHtml(t.device)}</div>
                        </div>
                        <div style="display:flex; align-items:center; gap:14px;">
                          <strong style="font-family:var(--font-mono); color:#fff;">${EUR.format(getTotal(t))}</strong>
                          <span style="font-size:0.82rem; color:${isCurrent ? '#ff6b78' : 'var(--text-secondary)'};">${isCurrent ? 'Visualizzato' : 'Apri →'}</span>
                        </div>
                      </button>
                    `;
                  })
                  .join('')}
              </div>
            </div>
          `
          : '';

      root.innerHTML = `
        <div class="card" style="display:flex; flex-direction:column; gap:20px;">
          <div style="display:flex; flex-wrap:wrap; align-items:flex-start; justify-content:space-between; gap:12px;">
            <div>
              <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
                <span class="badge badge--accent" style="font-family:var(--font-mono);">${escapeHtml(ticket.code)}</span>
                <span class="badge">${escapeHtml(ticket.type)}</span>
                ${renderHealthBadge(ticket.health)}
              </div>
              <h2 style="margin-top:10px;">${escapeHtml(ticket.device)}</h2>
              <p style="font-size:0.88rem; margin-top:4px;">Intestatario: <strong>${escapeHtml(cust.name)}</strong> • Aperta il ${escapeHtml(ticket.createdAt || '')} • Ultimo aggiornamento: ${escapeHtml(ticket.updatedAt)}</p>
            </div>
            <div style="text-align:right;">
              <small style="font-family:var(--font-mono); color:var(--text-muted); font-size:0.72rem; display:block;">FASE ATTUALE</small>
              <strong style="font-family:var(--font-display); font-size:1.15rem; color:#fff;">${escapeHtml(stepObj.label)}</strong>
            </div>
          </div>

          ${renderTimelineHtml(ticket.step)}

          <div class="grid-2" style="align-items:start;">
            <!-- Referto Tecnico -->
            <div class="card" style="background:rgba(255,255,255,0.025);">
              <span class="eyebrow">Esito Laboratorio Desio</span>
              <h3 style="margin-top:8px;">Diagnostica &amp; Stato Lavori</h3>
              <p style="margin-top:10px; color:var(--text-primary);">${escapeHtml(ticket.diagnosticNotes)}</p>
              <p style="margin-top:10px; font-size:0.82rem; color:var(--text-muted);">Richiesta iniziale: ${escapeHtml(ticket.issue)}</p>
            </div>

            <!-- Preventivo Trasparente & Conferma -->
            <div class="card" style="background:rgba(255,255,255,0.025); display:flex; flex-direction:column; gap:14px;">
              <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <span class="eyebrow">Costi Trasparenti</span>
                  <h3 style="margin-top:6px;">Dettaglio Preventivo</h3>
                </div>
                ${renderQuoteStatusBadge(ticket.quoteStatus)}
              </div>

              <ul class="specs-list" style="margin-top:0;">
                ${(ticket.quoteItems || [])
                  .map(
                    (i) => `<li><span>${escapeHtml(i.desc)}</span><span>${Number(i.price) === 0 ? 'Incluso' : EUR.format(i.price)}</span></li>`
                  )
                  .join('')}
              </ul>

              <div class="cart-summary-row cart-summary-row--total">
                <span>Totale Preventivo</span>
                <span style="color:#34d399;">${EUR.format(total)}</span>
              </div>

              <div style="display:flex; flex-wrap:wrap; gap:10px;">
                ${
                  ticket.quoteStatus !== 'approved'
                    ? `<button type="button" id="cust-approve-btn" class="btn btn-primary" style="flex:1;">✓ Approva Preventivo</button>`
                    : `<span class="badge badge--success" style="padding:10px 14px;">✓ Preventivo già approvato — Procediamo!</span>`
                }
                <a href="${waQuestion}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">${WA_ICON} Chiedi al Tecnico</a>
              </div>
            </div>
          </div>
        </div>
        ${profileCardHtml}
        ${historyHtml}
      `;

      document.getElementById('cust-approve-btn')?.addEventListener('click', () => {
        ticket.quoteStatus = 'approved';
        ticket.health = 'ok';
        if (ticket.step < 3) ticket.step = 3;
        ticket.updatedAt = nowLabel();
        saveTickets(tickets);
        showTicket(ticket.code);
      });

      document.getElementById('cust-portal-edit-toggle')?.addEventListener('click', () => {
        editingProfile = !editingProfile;
        showTicket(ticket.code);
      });

      document.getElementById('cp-cancel-btn')?.addEventListener('click', () => {
        editingProfile = false;
        showTicket(ticket.code);
      });

      document.getElementById('cust-portal-edit-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const targetCust = customers.find((c) => c.id === cust.id);
        if (targetCust) {
          targetCust.name = String(fd.get('name') || '').trim();
          targetCust.fiscal = String(fd.get('fiscal') || '').trim();
          targetCust.phone = String(fd.get('phone') || '').trim();
          targetCust.email = String(fd.get('email') || '').trim();
          targetCust.address = String(fd.get('address') || '').trim();
          targetCust.city = String(fd.get('city') || '').trim();
          saveCustomers(customers);
        }
        editingProfile = false;
        showTicket(ticket.code);
        alert('✓ I tuoi dati sono stati aggiornati e sincronizzati con il laboratorio PCrig!');
      });

      root.querySelectorAll('[data-switch-cust-ticket]').forEach((btn) => {
        btn.addEventListener('click', () => {
          editingProfile = false;
          const targetCode = btn.dataset.switchCustTicket;
          if (codeInput) codeInput.value = targetCode;
          showTicket(targetCode);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });
    }

    searchForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      editingProfile = false;
      showTicket(codeInput?.value);
    });

    demoBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        editingProfile = false;
        if (codeInput) codeInput.value = btn.dataset.demoCode;
        showTicket(btn.dataset.demoCode);
      });
    });

    const urlCode = new URLSearchParams(window.location.search).get('code');
    const initial = urlCode || 'LAB-2026-1042';
    if (codeInput) codeInput.value = initial;
    showTicket(initial);
  }

  initLabManager();
  initCustomerTracker();
})();
