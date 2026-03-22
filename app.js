/* ============================================================
   ATHENA PLATFORM — Portefeuille Assurance Vie
   app.js
   ============================================================ */

'use strict';

// ── CONSTANTS ────────────────────────────────────────────────
const COLORS = [
  '#2ab8b8', '#c9a84c', '#e05484',
  '#5a8de8', '#2ec97a', '#e84545',
  '#f0a500', '#9b59b6'
];

// ── PRODUCTS DATA ────────────────────────────────────────────
const PRODUCTS = [
  {
    id: 1,
    name: "Amélioration du rendement · Athena on SAN FP, MC FP and STMPA FP",
    isin: "XS3111146380",
    currency: "EUR",
    coupon: 7.35, freq: "Trimestrielle", occ: "Conditionnel", paid: "3.68%",
    mat: "5 ans", emit: "14/10/2025", strike: "09/09/2025", final: "23/09/2030",
    prot: "60%", protType: "Européenne", basket: "Worst of",
    emetteur: "Barclays Bank PLC", settle: "Espèces", bidAsk: "97.63 / 98.63", bought: "100%",
    underlyings: [
      { name: "Moët Hennessy Louis Vuitton SA", color: '#2ab8b8', initLvl: 492,   perf: 29.47,  lastPx: 637,   capBarrier: 295.2, distBarrier: 53.66, cpnBarrier: 492 },
      { name: "STMicroelectronics NV",          color: '#c9a84c', initLvl: 22.26, perf: -8.63,  lastPx: 20.34, capBarrier: 13.36, distBarrier: 34.34, cpnBarrier: 22.26, worstOf: true },
      { name: "Sanofi-Aventis SA",              color: '#e05484', initLvl: 79.26, perf: 13.03,  lastPx: 89.59, capBarrier: 47.56, distBarrier: 46.92, cpnBarrier: 79.26 }
    ],
    chronology: [
      { obs: "23/12/2025", pay: "09/01/2026", autocall: "100.00%", cpnBar: "N/A", status: "past",   coupon: "1.84%" },
      { obs: "23/03/2026", pay: "08/04/2026", autocall: "85.00%",  cpnBar: "N/A", status: "next",   coupon: "1.84%" },
      { obs: "23/06/2026", pay: "07/07/2026", autocall: "85.00%",  cpnBar: "N/A", status: "future", coupon: "1.84%" },
      { obs: "23/09/2026", pay: "07/10/2026", autocall: "85.00%",  cpnBar: "N/A", status: "future", coupon: "1.84%" },
      { obs: "23/12/2026", pay: "08/01/2027", autocall: "85.00%",  cpnBar: "N/A", status: "future", coupon: "1.84%" },
      { obs: "23/03/2027", pay: "08/04/2027", autocall: "85.00%",  cpnBar: "N/A", status: "future", coupon: "1.84%" },
      { obs: "23/06/2027", pay: "07/07/2027", autocall: "85.00%",  cpnBar: "N/A", status: "future", coupon: "1.84%" },
      { obs: "23/09/2027", pay: "07/10/2027", autocall: "85.00%",  cpnBar: "N/A", status: "future", coupon: "1.84%" },
      { obs: "23/12/2027", pay: "08/01/2028", autocall: "85.00%",  cpnBar: "N/A", status: "future", coupon: "1.84%" },
      { obs: "23/03/2028", pay: "07/04/2028", autocall: "85.00%",  cpnBar: "N/A", status: "future", coupon: "1.84%" },
      { obs: "23/06/2028", pay: "07/07/2028", autocall: "85.00%",  cpnBar: "N/A", status: "future", coupon: "1.84%" },
      { obs: "23/09/2028", pay: "07/10/2028", autocall: "85.00%",  cpnBar: "N/A", status: "future", coupon: "1.84%" },
      { obs: "23/09/2030", pay: "07/10/2030", autocall: "—",        cpnBar: "N/A", status: "future", coupon: "1.84%", isMaturity: true }
    ],
    stats: [
      { label: "Rendement actuel", value: "7.35%",      cls: "gold"  },
      { label: "P&L latent",       value: "+3.2%",      cls: "green" },
      { label: "Jours restants",   value: "1646 j",     cls: ""      },
      { label: "Proch. coupon",    value: "08/04/2026", cls: ""      },
      { label: "Montant investit", value: "248 000 €",  cls: ""      },
      { label: "Valeur actuelle",  value: "255 936 €",  cls: "green" }
    ]
  },
  {
    id: 2,
    name: "Phoenix Mémoire · Autocall sur CAC 40",
    isin: "FR0014009H01",
    currency: "EUR",
    coupon: 9.50, freq: "Semestrielle", occ: "Conditionnel", paid: "9.50%",
    mat: "8 ans", emit: "15/03/2024", strike: "15/03/2024", final: "15/03/2032",
    prot: "50%", protType: "Européenne", basket: "Mono-actif",
    emetteur: "BNP Paribas", settle: "Espèces", bidAsk: "99.10 / 100.10", bought: "100%",
    underlyings: [
      { name: "CAC 40 Index", color: '#5a8de8', initLvl: 8078, perf: 4.12, lastPx: 8411, capBarrier: 4039, distBarrier: 51.98, cpnBarrier: 6462.4 }
    ],
    chronology: [
      { obs: "15/09/2024", pay: "01/10/2024", autocall: "100.00%", cpnBar: "80.00%", status: "past",   coupon: "4.75%" },
      { obs: "15/03/2025", pay: "01/04/2025", autocall: "100.00%", cpnBar: "80.00%", status: "past",   coupon: "4.75%" },
      { obs: "15/09/2025", pay: "01/10/2025", autocall: "100.00%", cpnBar: "80.00%", status: "past",   coupon: "4.75%" },
      { obs: "15/03/2026", pay: "01/04/2026", autocall: "100.00%", cpnBar: "80.00%", status: "next",   coupon: "4.75%" },
      { obs: "15/09/2026", pay: "01/10/2026", autocall: "100.00%", cpnBar: "75.00%", status: "future", coupon: "4.75%" },
      { obs: "15/03/2027", pay: "01/04/2027", autocall: "100.00%", cpnBar: "75.00%", status: "future", coupon: "4.75%" }
    ],
    stats: [
      { label: "Rendement actuel", value: "9.50%",      cls: "gold"  },
      { label: "P&L latent",       value: "+1.8%",      cls: "green" },
      { label: "Jours restants",   value: "2181 j",     cls: ""      },
      { label: "Proch. coupon",    value: "01/04/2026", cls: ""      },
      { label: "Montant investit", value: "100 000 €",  cls: ""      },
      { label: "Valeur actuelle",  value: "101 800 €",  cls: "green" }
    ]
  },
  {
    id: 3,
    name: "Himalaya Rendement · Multi-actifs Tech",
    isin: "XS2987654321",
    currency: "USD",
    coupon: 11.20, freq: "Trimestrielle", occ: "Conditionnel", paid: "0.00%",
    mat: "6 ans", emit: "10/01/2025", strike: "10/01/2025", final: "10/01/2031",
    prot: "55%", protType: "Américaine", basket: "Worst of",
    emetteur: "Goldman Sachs", settle: "Espèces", bidAsk: "96.50 / 97.50", bought: "100%",
    underlyings: [
      { name: "Apple Inc.",          color: '#2ab8b8', initLvl: 230, perf: 14.78,  lastPx: 264, capBarrier: 126.5,  distBarrier: 52.08, cpnBarrier: 184   },
      { name: "NVIDIA Corporation",  color: '#c9a84c', initLvl: 138, perf: -12.30, lastPx: 121, capBarrier: 75.9,   distBarrier: 37.20, cpnBarrier: 110.4, worstOf: true },
      { name: "Microsoft Corporation", color: '#e05484', initLvl: 415, perf: 8.43, lastPx: 450, capBarrier: 228.25, distBarrier: 49.28, cpnBarrier: 332   },
      { name: "Alphabet Inc.",       color: '#2ec97a', initLvl: 195, perf: 5.64,   lastPx: 206, capBarrier: 107.25, distBarrier: 47.94, cpnBarrier: 156   }
    ],
    chronology: [
      { obs: "10/04/2025", pay: "25/04/2025", autocall: "105.00%", cpnBar: "70.00%", status: "past",   coupon: "2.80%" },
      { obs: "10/07/2025", pay: "25/07/2025", autocall: "105.00%", cpnBar: "70.00%", status: "past",   coupon: "2.80%" },
      { obs: "10/10/2025", pay: "25/10/2025", autocall: "103.00%", cpnBar: "70.00%", status: "past",   coupon: "0.00%" },
      { obs: "10/01/2026", pay: "26/01/2026", autocall: "103.00%", cpnBar: "70.00%", status: "past",   coupon: "0.00%" },
      { obs: "10/04/2026", pay: "27/04/2026", autocall: "100.00%", cpnBar: "70.00%", status: "next",   coupon: "2.80%" },
      { obs: "10/07/2026", pay: "27/07/2026", autocall: "100.00%", cpnBar: "70.00%", status: "future", coupon: "2.80%" }
    ],
    stats: [
      { label: "Rendement actuel", value: "11.20%",     cls: "gold" },
      { label: "P&L latent",       value: "-3.5%",      cls: "red"  },
      { label: "Jours restants",   value: "1756 j",     cls: ""     },
      { label: "Proch. coupon",    value: "27/04/2026", cls: ""     },
      { label: "Montant investit", value: "150 000 $",  cls: ""     },
      { label: "Valeur actuelle",  value: "144 750 $",  cls: "red"  }
    ]
  }
];

// ── STATE ────────────────────────────────────────────────────
let perfChartInst  = null;
let currentPeriod  = '3m';
let currentProduct = PRODUCTS[0];

// ── CLOCK ────────────────────────────────────────────────────
function tick() {
  const now = new Date();
  document.getElementById('clock').textContent =
    now.toLocaleTimeString('fr-FR');
  document.getElementById('today-date').textContent =
    now.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
}

// ── CHART ────────────────────────────────────────────────────

/**
 * Génère des données de performance simulées pour un produit et une période.
 * @param {Object} product
 * @param {string} period - '3m' | '6m' | '1y' | 'all'
 * @returns {{ labels: string[], datasets: Object[] }}
 */
function generatePerfData(product, period) {
  const pts   = period === '3m' ? 90 : period === '6m' ? 180 : period === '1y' ? 365 : 500;
  const labels = [];
  const today  = new Date('2026-03-22');
  const start  = new Date(today);
  start.setDate(start.getDate() - pts);

  const d = new Date(start);
  while (d <= today) {
    if (d.getDay() !== 0 && d.getDay() !== 6) {
      labels.push(d.toLocaleDateString('fr-FR', { month: 'short', day: 'numeric' }));
    }
    d.setDate(d.getDate() + 1);
  }

  const datasets = product.underlyings.map(u => {
    const len  = labels.length;
    const data = [100];
    const trend = (u.perf / 100) / (pts / 252);

    for (let j = 1; j < len; j++) {
      const prev  = data[j - 1];
      const noise = (Math.random() - 0.48) * 1.8;
      data.push(+(prev + trend * prev / len * 252 + noise).toFixed(2));
    }

    return {
      label:           u.name,
      data,
      borderColor:     u.color,
      backgroundColor: 'transparent',
      borderWidth:     u.worstOf ? 2.5 : 1.8,
      tension:         0.35,
      pointRadius:     0
    };
  });

  return { labels, datasets };
}

/**
 * Construit ou reconstruit le graphique Chart.js.
 * @param {Object} product
 */
function buildChart(product) {
  const ctx = document.getElementById('perfChart').getContext('2d');
  if (perfChartInst) perfChartInst.destroy();

  const { labels, datasets } = generatePerfData(product, currentPeriod);

  perfChartInst = new Chart(ctx, {
    type: 'line',
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          mode:            'index',
          intersect:       false,
          backgroundColor: 'rgba(13,27,42,0.95)',
          borderColor:     'rgba(43,150,200,0.4)',
          borderWidth:     1,
          titleColor:      '#8ba3b8',
          bodyColor:       '#f0f5fa',
          titleFont:       { family: "'DM Mono', monospace", size: 10 },
          bodyFont:        { family: "'DM Mono', monospace", size: 11 },
          callbacks: {
            label: ctx =>
              ` ${ctx.dataset.label.split(' ').slice(0, 2).join(' ')}: ${ctx.parsed.y.toFixed(1)}`
          }
        }
      },
      scales: {
        x: {
          grid:  { color: 'rgba(43,90,130,0.15)', drawBorder: false },
          ticks: { color: '#8ba3b8', font: { family: "'DM Mono',monospace", size: 9 }, maxTicksLimit: 8 }
        },
        y: {
          grid:  { color: 'rgba(43,90,130,0.15)', drawBorder: false },
          ticks: {
            color:    '#8ba3b8',
            font:     { family: "'DM Mono',monospace", size: 9 },
            callback: v => v.toFixed(0)
          }
        }
      }
    }
  });
}

/**
 * Construit la légende du graphique.
 * @param {Object} product
 */
function buildLegend(product) {
  const el = document.getElementById('chartLegend');
  el.innerHTML = product.underlyings
    .map(u => `
      <div class="legend-item">
        <div class="legend-dot" style="background:${u.color}"></div>
        ${u.name.split(' ').slice(0, 3).join(' ')}${u.worstOf ? ' ★' : ''}
      </div>
    `)
    .join('');
}

// ── UNDERLYINGS TABLE ────────────────────────────────────────

/**
 * Construit la table des sous-jacents.
 * @param {Object} product
 */
function buildUnderTable(product) {
  const t = document.getElementById('underTable');

  const thead = `
    <thead><tr>
      <th style="text-align:left">Sous-jacent</th>
      <th>Niveau initial</th>
      <th>Performance</th>
      <th>Dernier prix</th>
      <th>Barrière capital</th>
      <th>Distance barrière</th>
      <th>Barrière coupon</th>
    </tr></thead>`;

  const rows = product.underlyings.map(u => {
    const distColor = u.distBarrier > 40
      ? 'var(--green)'
      : u.distBarrier > 20
        ? 'var(--amber)'
        : 'var(--red)';

    return `
      <tr>
        <td>
          <div class="ticker-badge">
            <div class="ticker-dot" style="background:${u.color}"></div>
            ${u.name}
            ${u.worstOf ? '<span class="worst-of-badge">W</span>' : ''}
          </div>
        </td>
        <td>${u.initLvl.toLocaleString('fr-FR')}</td>
        <td class="${u.perf >= 0 ? 'perf-pos' : 'perf-neg'}">
          ${u.perf >= 0 ? '+' : ''}${u.perf.toFixed(2)}%
        </td>
        <td>${u.lastPx.toLocaleString('fr-FR')}</td>
        <td>${u.capBarrier.toLocaleString('fr-FR')}</td>
        <td>
          <div class="dist-bar-wrap">
            ${u.distBarrier.toFixed(2)}%
            <div class="dist-bar">
              <div class="dist-bar-fill"
                   style="width:${Math.min(100, u.distBarrier)}%;background:${distColor}">
              </div>
            </div>
          </div>
        </td>
        <td>${u.cpnBarrier.toLocaleString('fr-FR')}</td>
      </tr>`;
  }).join('');

  t.innerHTML = thead + `<tbody>${rows}</tbody>`;
}

// ── CHRONOLOGY ───────────────────────────────────────────────

/**
 * Construit la table de chronologie des coupons.
 * @param {Object} product
 */
function buildChrono(product) {
  const tbody = document.getElementById('chronoBody');

  tbody.innerHTML = product.chronology.map(r => {
    const dotClass = r.isMaturity ? 'badge-mat' : 'badge-obs';
    const sLabel   = r.status === 'past' ? 'Payé' : r.status === 'next' ? 'Prochain' : 'En attente';
    const cpnColor = (r.status === 'past' && r.coupon !== '0.00%')
      ? 'var(--green)' : 'var(--slate-light)';

    return `
      <tr>
        <td><div class="play-btn">▶</div></td>
        <td>
          <div style="display:flex;align-items:center;gap:5px;justify-content:center">
            <div class="chrono-dot ${dotClass}"></div>${r.obs}
          </div>
        </td>
        <td>${r.pay}</td>
        <td style="color:var(--slate-light)">${r.autocall}</td>
        <td style="color:var(--slate)">${r.cpnBar}</td>
        <td>
          <span class="status-badge status-${r.status}">${sLabel}</span>
        </td>
        <td style="color:${cpnColor}">${r.coupon}</td>
      </tr>`;
  }).join('');
}

// ── STATS ────────────────────────────────────────────────────

/**
 * Construit la grille des indicateurs de risque.
 * @param {Object} product
 */
function buildStats(product) {
  const el = document.getElementById('statsRow');
  el.innerHTML = product.stats.map(s => `
    <div class="stat-box">
      <div class="stat-box-label">${s.label}</div>
      <div class="stat-box-value ${s.cls || ''}">${s.value}</div>
    </div>
  `).join('');
}

// ── KPI ──────────────────────────────────────────────────────

/**
 * Met à jour les 4 cartes KPI avec les données du produit sélectionné.
 * @param {Object} p
 */
function updateKPIs(p) {
  document.getElementById('pName').textContent      = p.name;
  document.getElementById('pISIN').textContent      = p.isin;
  document.getElementById('pCurrency').textContent  = p.currency;

  document.getElementById('kpiCoupon').textContent  = p.coupon + '% p.a.';
  document.getElementById('kpiOcc').textContent     = p.occ;
  document.getElementById('kpiFreq').textContent    = p.freq;
  document.getElementById('kpiPaid').textContent    = p.paid;

  document.getElementById('kpiMat').textContent     = p.mat;
  document.getElementById('kpiEmit').textContent    = p.emit;
  document.getElementById('kpiStrike').textContent  = p.strike;
  document.getElementById('kpiFinal').textContent   = p.final;

  document.getElementById('kpiProt').textContent     = p.prot + ' ' + p.protType;
  document.getElementById('kpiProtType').textContent = p.protType;
  document.getElementById('kpiBasket').textContent   = p.basket;

  document.getElementById('kpiEmetteur').textContent = p.emetteur;
  document.getElementById('kpiSettle').textContent   = p.settle;
  document.getElementById('kpiBidAsk').textContent   = p.bidAsk;
  document.getElementById('kpiBought').textContent   = p.bought;
}

// ── PRODUCT SELECTOR ─────────────────────────────────────────

/** Reconstruit le <select> de produits. */
function buildSelector() {
  const sel = document.getElementById('productSel');
  sel.innerHTML = PRODUCTS
    .map(p => `<option value="${p.id}">${p.name.substring(0, 50)}… (${p.currency})</option>`)
    .join('');
}

/**
 * Change le produit affiché.
 * @param {number|string} id
 */
function selectProduct(id) {
  currentProduct = PRODUCTS.find(p => p.id == id) || PRODUCTS[0];
  renderAll();
}

/** Rafraîchit l'intégralité du dashboard. */
function renderAll() {
  updateKPIs(currentProduct);
  buildUnderTable(currentProduct);
  buildChrono(currentProduct);
  buildStats(currentProduct);
  buildLegend(currentProduct);
  buildChart(currentProduct);
}

// ── PERIOD FILTER ────────────────────────────────────────────

/**
 * Change la période du graphique.
 * @param {string} p   - '3m' | '6m' | '1y' | 'all'
 * @param {HTMLElement} btn
 */
function setPeriod(p, btn) {
  currentPeriod = p;
  ['btn3m', 'btn6m', 'btn1y', 'btnAll'].forEach(id => {
    document.getElementById(id).classList.remove('active');
  });
  btn.classList.add('active');
  buildChart(currentProduct);
}

// ── MODAL ────────────────────────────────────────────────────

function openModal()  { document.getElementById('modalOverlay').classList.add('open'); }
function closeModal() { document.getElementById('modalOverlay').classList.remove('open'); }

/** Crée un nouveau produit depuis le formulaire et l'ajoute au portefeuille. */
function addProduct() {
  const name       = document.getElementById('fName').value.trim();
  const isin       = document.getElementById('fISIN').value.trim();
  const coupon     = parseFloat(document.getElementById('fCoupon').value) || 0;
  const freq       = document.getElementById('fFreq').value;
  const mat        = document.getElementById('fMat').value || 5;
  const prot       = document.getElementById('fProt').value || 60;
  const emit       = document.getElementById('fEmit').value;
  const emetteur   = document.getElementById('fEmetteur').value;
  const currency   = document.getElementById('fCurrency').value;
  const basket     = document.getElementById('fBasket').value;
  const underStr   = document.getElementById('fUnderlying').value;

  if (!name || !isin) { alert('Nom et ISIN requis.'); return; }

  // Sous-jacents depuis la chaîne CSV
  const underlyings = underStr.split(',').map((s, i) => ({
    name:        s.trim(),
    color:       COLORS[i % COLORS.length],
    initLvl:     100,
    perf:        0,
    lastPx:      100,
    capBarrier:  60,
    distBarrier: 40,
    cpnBarrier:  80,
    worstOf:     i === 0
  }));

  // Dates
  const emitDate = emit ? new Date(emit) : new Date();
  const matDate  = new Date(emitDate);
  matDate.setFullYear(matDate.getFullYear() + parseInt(mat));

  const newP = {
    id:       Date.now(),
    name, isin, currency,
    coupon, freq, occ: "Conditionnel", paid: "0.00%",
    mat:      mat + ' ans',
    emit:     emitDate.toLocaleDateString('fr-FR'),
    strike:   emitDate.toLocaleDateString('fr-FR'),
    final:    matDate.toLocaleDateString('fr-FR'),
    prot:     prot + '%', protType: "Européenne", basket,
    emetteur, settle: "Espèces", bidAsk: "—", bought: "100%",
    underlyings,
    chronology: [],
    stats: [
      { label: "Rendement actuel", value: coupon + '%', cls: "gold" },
      { label: "P&L latent",       value: "0.00%",      cls: ""     },
      { label: "Jours restants",   value: "—",           cls: ""     },
      { label: "Proch. coupon",    value: "—",           cls: ""     },
      { label: "Montant investit", value: "—",           cls: ""     },
      { label: "Valeur actuelle",  value: "—",           cls: ""     }
    ]
  };

  // Génération automatique de la chronologie des coupons
  const qtrMs  = freq === 'Trimestrielle' ? 3 : freq === 'Semestrielle' ? 6 : freq === 'Mensuelle' ? 1 : 12;
  const cpnAmt = ((coupon / 100) * (qtrMs / 12)).toFixed(2) + '%';
  let obs      = new Date(emitDate);

  for (let i = 0; i < Math.floor((parseInt(mat) * 12) / qtrMs); i++) {
    obs.setMonth(obs.getMonth() + qtrMs);
    const pay    = new Date(obs);
    pay.setDate(pay.getDate() + 15);
    const status = obs < new Date() ? 'past' : i === 0 ? 'next' : 'future';

    newP.chronology.push({
      obs:      obs.toLocaleDateString('fr-FR'),
      pay:      pay.toLocaleDateString('fr-FR'),
      autocall: "100.00%",
      cpnBar:   "N/A",
      status,
      coupon:   cpnAmt
    });
  }

  PRODUCTS.push(newP);
  buildSelector();
  document.getElementById('productSel').value = newP.id;
  currentProduct = newP;
  renderAll();
  closeModal();
}

// ── NAVIGATION ───────────────────────────────────────────────

/**
 * Active l'onglet de navigation sélectionné.
 * @param {HTMLElement} el
 */
function setTab(el) {
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
}

// ── WORST OF TOGGLE ──────────────────────────────────────────

/**
 * Active/désactive le filtre Worst Of.
 * @param {HTMLElement} btn
 */
function toggleWorstOf(btn) {
  btn.classList.toggle('active');
}

// ── INIT ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Fermer la modale en cliquant en dehors
  document.getElementById('modalOverlay').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal();
  });

  // Horloge
  tick();
  setInterval(tick, 1000);

  // Chargement initial
  buildSelector();
  renderAll();
});
