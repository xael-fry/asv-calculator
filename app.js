/* ============================================================
   ATHENA PLATFORM — Portefeuille Assurance Vie
   app.js — Chronologie éditable + prix par date d'observation
   ============================================================ */

'use strict';

// ── CONSTANTS ────────────────────────────────────────────────
const COLORS = ['#2ab8b8','#c9a84c','#e05484','#5a8de8','#2ec97a','#e84545','#f0a500','#9b59b6'];

const LS_KEYS = {
  PRODUCTS:        'athena_products',
  CURRENT_ID:      'athena_current_id',
  CURRENT_PERIOD:  'athena_period',
  WORST_OF_ACTIVE: 'athena_worst_of'
};

// ── DEFAULT DATA ─────────────────────────────────────────────
const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: "Amélioration du rendement · Athena on SAN FP, MC FP and STMPA FP",
    isin: "XS3111146380", currency: "EUR",
    coupon: 7.35, freq: "Trimestrielle", occ: "Conditionnel", paid: "3.68%",
    mat: "5 ans", emit: "14/10/2025", strike: "09/09/2025", final: "23/09/2030",
    prot: "60%", protType: "Européenne", basket: "Worst of",
    emetteur: "Barclays Bank PLC", settle: "Espèces", bidAsk: "97.63 / 98.63", bought: "100%",
    underlyings: [
      { name:"Moët Hennessy Louis Vuitton SA", color:'#2ab8b8', initLvl:492,   perf:29.47,  lastPx:637,   capBarrier:295.2,  distBarrier:53.66, cpnBarrier:492,   worstOf:false, obsPrices:{"23/12/2025":610,"23/03/2026":637} },
      { name:"STMicroelectronics NV",          color:'#c9a84c', initLvl:22.26, perf:-8.63,  lastPx:20.34, capBarrier:13.36,  distBarrier:34.34, cpnBarrier:22.26, worstOf:true,  obsPrices:{"23/12/2025":21.50,"23/03/2026":20.34} },
      { name:"Sanofi-Aventis SA",              color:'#e05484', initLvl:79.26, perf:13.03,  lastPx:89.59, capBarrier:47.56,  distBarrier:46.92, cpnBarrier:79.26, worstOf:false, obsPrices:{"23/12/2025":85.20,"23/03/2026":89.59} }
    ],
    chronology: [
      { obs:"23/12/2025", pay:"09/01/2026", autocall:"100.00%", cpnBar:"N/A", status:"past",   coupon:"1.84%" },
      { obs:"23/03/2026", pay:"08/04/2026", autocall:"85.00%",  cpnBar:"N/A", status:"next",   coupon:"1.84%" },
      { obs:"23/06/2026", pay:"07/07/2026", autocall:"85.00%",  cpnBar:"N/A", status:"future", coupon:"1.84%" },
      { obs:"23/09/2026", pay:"07/10/2026", autocall:"85.00%",  cpnBar:"N/A", status:"future", coupon:"1.84%" },
      { obs:"23/12/2026", pay:"08/01/2027", autocall:"85.00%",  cpnBar:"N/A", status:"future", coupon:"1.84%" },
      { obs:"23/03/2027", pay:"08/04/2027", autocall:"85.00%",  cpnBar:"N/A", status:"future", coupon:"1.84%" },
      { obs:"23/06/2027", pay:"07/07/2027", autocall:"85.00%",  cpnBar:"N/A", status:"future", coupon:"1.84%" },
      { obs:"23/09/2027", pay:"07/10/2027", autocall:"85.00%",  cpnBar:"N/A", status:"future", coupon:"1.84%" },
      { obs:"23/09/2030", pay:"07/10/2030", autocall:"—",        cpnBar:"N/A", status:"future", coupon:"1.84%", isMaturity:true }
    ],
    stats: [
      { label:"Rendement actuel", value:"7.35%",      cls:"gold"  },
      { label:"P&L latent",       value:"+3.2%",      cls:"green" },
      { label:"Jours restants",   value:"1646 j",     cls:""      },
      { label:"Proch. coupon",    value:"08/04/2026", cls:""      },
      { label:"Montant investit", value:"248 000 €",  cls:"", _raw:248000 },
      { label:"Valeur actuelle",  value:"255 936 €",  cls:"green" }
    ]
  },
  {
    id: 2,
    name: "Phoenix Mémoire · Autocall sur CAC 40",
    isin: "FR0014009H01", currency: "EUR",
    coupon: 9.50, freq: "Semestrielle", occ: "Conditionnel", paid: "9.50%",
    mat: "8 ans", emit: "15/03/2024", strike: "15/03/2024", final: "15/03/2032",
    prot: "50%", protType: "Européenne", basket: "Mono-actif",
    emetteur: "BNP Paribas", settle: "Espèces", bidAsk: "99.10 / 100.10", bought: "100%",
    underlyings: [
      { name:"CAC 40 Index", color:'#5a8de8', initLvl:8078, perf:4.12, lastPx:8411, capBarrier:4039, distBarrier:51.98, cpnBarrier:6462.4, worstOf:true,
        obsPrices:{"15/09/2024":7620,"15/03/2025":7980,"15/09/2025":8100,"15/03/2026":8411} }
    ],
    chronology: [
      { obs:"15/09/2024", pay:"01/10/2024", autocall:"100.00%", cpnBar:"80.00%", status:"past",   coupon:"4.75%" },
      { obs:"15/03/2025", pay:"01/04/2025", autocall:"100.00%", cpnBar:"80.00%", status:"past",   coupon:"4.75%" },
      { obs:"15/09/2025", pay:"01/10/2025", autocall:"100.00%", cpnBar:"80.00%", status:"past",   coupon:"4.75%" },
      { obs:"15/03/2026", pay:"01/04/2026", autocall:"100.00%", cpnBar:"80.00%", status:"next",   coupon:"4.75%" },
      { obs:"15/09/2026", pay:"01/10/2026", autocall:"100.00%", cpnBar:"75.00%", status:"future", coupon:"4.75%" },
      { obs:"15/03/2027", pay:"01/04/2027", autocall:"100.00%", cpnBar:"75.00%", status:"future", coupon:"4.75%" }
    ],
    stats: [
      { label:"Rendement actuel", value:"9.50%",      cls:"gold"  },
      { label:"P&L latent",       value:"+1.8%",      cls:"green" },
      { label:"Jours restants",   value:"2181 j",     cls:""      },
      { label:"Proch. coupon",    value:"01/04/2026", cls:""      },
      { label:"Montant investit", value:"100 000 €",  cls:"", _raw:100000 },
      { label:"Valeur actuelle",  value:"101 800 €",  cls:"green" }
    ]
  },
  {
    id: 3,
    name: "Himalaya Rendement · Multi-actifs Tech",
    isin: "XS2987654321", currency: "USD",
    coupon: 11.20, freq: "Trimestrielle", occ: "Conditionnel", paid: "0.00%",
    mat: "6 ans", emit: "10/01/2025", strike: "10/01/2025", final: "10/01/2031",
    prot: "55%", protType: "Américaine", basket: "Worst of",
    emetteur: "Goldman Sachs", settle: "Espèces", bidAsk: "96.50 / 97.50", bought: "100%",
    underlyings: [
      { name:"Apple Inc.",            color:'#2ab8b8', initLvl:230, perf:14.78,  lastPx:264, capBarrier:126.5,  distBarrier:52.08, cpnBarrier:184,   worstOf:false, obsPrices:{"10/04/2025":245,"10/07/2025":252,"10/10/2025":238,"10/01/2026":258} },
      { name:"NVIDIA Corporation",    color:'#c9a84c', initLvl:138, perf:-12.30, lastPx:121, capBarrier:75.9,   distBarrier:37.20, cpnBarrier:110.4, worstOf:true,  obsPrices:{"10/04/2025":165,"10/07/2025":148,"10/10/2025":125,"10/01/2026":121} },
      { name:"Microsoft Corporation", color:'#e05484', initLvl:415, perf:8.43,   lastPx:450, capBarrier:228.25, distBarrier:49.28, cpnBarrier:332,   worstOf:false, obsPrices:{"10/04/2025":428,"10/07/2025":435,"10/10/2025":420,"10/01/2026":445} },
      { name:"Alphabet Inc.",         color:'#2ec97a', initLvl:195, perf:5.64,   lastPx:206, capBarrier:107.25, distBarrier:47.94, cpnBarrier:156,   worstOf:false, obsPrices:{"10/04/2025":200,"10/07/2025":198,"10/10/2025":192,"10/01/2026":203} }
    ],
    chronology: [
      { obs:"10/04/2025", pay:"25/04/2025", autocall:"105.00%", cpnBar:"70.00%", status:"past",   coupon:"2.80%" },
      { obs:"10/07/2025", pay:"25/07/2025", autocall:"105.00%", cpnBar:"70.00%", status:"past",   coupon:"2.80%" },
      { obs:"10/10/2025", pay:"25/10/2025", autocall:"103.00%", cpnBar:"70.00%", status:"past",   coupon:"0.00%" },
      { obs:"10/01/2026", pay:"26/01/2026", autocall:"103.00%", cpnBar:"70.00%", status:"past",   coupon:"0.00%" },
      { obs:"10/04/2026", pay:"27/04/2026", autocall:"100.00%", cpnBar:"70.00%", status:"next",   coupon:"2.80%" },
      { obs:"10/07/2026", pay:"27/07/2026", autocall:"100.00%", cpnBar:"70.00%", status:"future", coupon:"2.80%" }
    ],
    stats: [
      { label:"Rendement actuel", value:"11.20%",     cls:"gold" },
      { label:"P&L latent",       value:"-3.5%",      cls:"red"  },
      { label:"Jours restants",   value:"1756 j",     cls:""     },
      { label:"Proch. coupon",    value:"27/04/2026", cls:""     },
      { label:"Montant investit", value:"150 000 $",  cls:"", _raw:150000 },
      { label:"Valeur actuelle",  value:"144 750 $",  cls:"red"  }
    ]
  }
];

// ═══════════════════════════════════════════════════════════════
//  STORAGE
// ═══════════════════════════════════════════════════════════════
const Storage = {
  get(key, fallback = null) {
    try { const r = localStorage.getItem(key); return r !== null ? JSON.parse(r) : fallback; }
    catch(e) { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch(e) { return false; }
  },
  reset() {
    if (!confirm('Réinitialiser le portefeuille ? Toutes les données seront effacées.')) return;
    Object.values(LS_KEYS).forEach(k => localStorage.removeItem(k));
    location.reload();
  },
  loadProducts()    { return this.get(LS_KEYS.PRODUCTS, null); },
  saveProducts(p)   { this.set(LS_KEYS.PRODUCTS, p); },
  loadCurrentId()   { return this.get(LS_KEYS.CURRENT_ID, null); },
  saveCurrentId(id) { this.set(LS_KEYS.CURRENT_ID, id); },
  loadPeriod()      { return this.get(LS_KEYS.CURRENT_PERIOD, '3m'); },
  savePeriod(p)     { this.set(LS_KEYS.CURRENT_PERIOD, p); },
  loadWorstOf()     { return this.get(LS_KEYS.WORST_OF_ACTIVE, true); },
  saveWorstOf(v)    { this.set(LS_KEYS.WORST_OF_ACTIVE, v); },
  dump()            { return Object.entries(LS_KEYS).reduce((a,[n,k])=>(a[n]=this.get(k),a),{}); }
};

// ═══════════════════════════════════════════════════════════════
//  STATE
// ═══════════════════════════════════════════════════════════════
let PRODUCTS       = [];
let perfChartInst  = null;
let currentPeriod  = '3m';
let currentProduct = null;

// ── UTILS ────────────────────────────────────────────────────
function showSavedBadge() {
  const b = document.getElementById('saved-badge');
  if (!b) return;
  b.style.opacity = '1';
  clearTimeout(b._t);
  b._t = setTimeout(() => b.style.opacity = '0', 2200);
}

/** dd/mm/yyyy → Date object */
function parseFR(s) {
  if (!s) return null;
  const [d,m,y] = s.split('/');
  return new Date(`${y}-${m}-${d}`);
}

/** Date → dd/mm/yyyy */
function fmtFR(d) {
  return d.toLocaleDateString('fr-FR', { day:'2-digit', month:'2-digit', year:'numeric' });
}

/** ISO yyyy-mm-dd → dd/mm/yyyy */
function isoToFR(iso) {
  if (!iso) return '';
  const [y,m,d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

/** dd/mm/yyyy → yyyy-mm-dd */
function frToISO(fr) {
  if (!fr) return '';
  const [d,m,y] = fr.split('/');
  return `${y}-${m}-${d}`;
}

/** Recompute perf/lastPx/distBarrier from obsPrices */
function recomputeUnderlying(u) {
  const keys   = Object.keys(u.obsPrices || {}).filter(k => u.obsPrices[k] !== '' && !isNaN(u.obsPrices[k]));
  if (keys.length === 0) return;
  // Sort keys as dates
  keys.sort((a,b) => {
    const da = parseFR(a), db = parseFR(b);
    return da - db;
  });
  const lastPx = u.obsPrices[keys[keys.length - 1]];
  u.lastPx      = lastPx;
  u.perf        = +((lastPx / u.initLvl - 1) * 100).toFixed(2);
  u.distBarrier = +((lastPx / u.capBarrier - 1) * 100).toFixed(2);
}

/**
 * Calcule le "Rendement actuel" comme la moyenne des performances moyennes
 * de chaque date d'observation ayant des prix renseignés.
 *
 * Algorithme :
 *   Pour chaque date d'obs qui a au moins un prix renseigné :
 *     perf_date = moyenne des (px_i / initLvl_i − 1) pour les sous-jacents
 *                 ayant un prix à cette date
 *   Rendement actuel = moyenne(perf_date) × 100  [en %]
 *
 * @param {Object} product
 * @returns {{ value: number|null, obsCount: number, detail: string }}
 */
function computeRendementActuel(product) {
  const chrono      = product.chronology  || [];
  const underlyings = product.underlyings || [];

  // Dates d'obs ayant au moins un prix renseigné
  const obsDates = chrono.map(r => r.obs).filter(date =>
    underlyings.some(u => {
      const px = (u.obsPrices || {})[date];
      return px !== undefined && px !== '' && !isNaN(px) && Number(px) > 0;
    })
  );

  if (obsDates.length === 0) return { value: null, obsCount: 0, detail: '—' };

  // Pour chaque date : moyenne des perfs des sous-jacents qui ont un prix
  const perfPerDate = obsDates.map(date => {
    const perfs = underlyings
      .map(u => {
        const px = Number((u.obsPrices || {})[date]);
        if (!px || isNaN(px) || px <= 0) return null;
        return (px / u.initLvl - 1) * 100;
      })
      .filter(p => p !== null);
    return perfs.reduce((s, v) => s + v, 0) / perfs.length;
  });

  // Moyenne des moyennes
  const avg = perfPerDate.reduce((s, v) => s + v, 0) / perfPerDate.length;

  const detail = obsDates.map((date, i) =>
    `${date}: ${perfPerDate[i] >= 0 ? '+' : ''}${perfPerDate[i].toFixed(2)}%`
  ).join(' | ');

  return { value: avg, obsCount: obsDates.length, detail };
}

/**
 * When obs date changes in chrono editor, rename the key in all underlyings' obsPrices.
 * Called from _ceRenameObsKey.
 */
function _migrateObsKey(oldKey, newKey, underlyings) {
  underlyings.forEach(u => {
    if (!u.obsPrices) return;
    if (oldKey in u.obsPrices) {
      u.obsPrices[newKey] = u.obsPrices[oldKey];
      delete u.obsPrices[oldKey];
    }
  });
}

// ── CLOCK ────────────────────────────────────────────────────
function tick() {
  const now = new Date();
  document.getElementById('clock').textContent = now.toLocaleTimeString('fr-FR');
  document.getElementById('today-date').textContent =
    now.toLocaleDateString('fr-FR', { weekday:'short', day:'numeric', month:'long', year:'numeric' });
}

// ── CHART ────────────────────────────────────────────────────
function generatePerfData(product, period) {
  const pts   = period==='3m'?90:period==='6m'?180:period==='1y'?365:500;
  const labels = [], today = new Date(), start = new Date(today);
  start.setDate(start.getDate() - pts);
  const d = new Date(start);
  while (d <= today) {
    if (d.getDay()!==0 && d.getDay()!==6)
      labels.push(d.toLocaleDateString('fr-FR',{month:'short',day:'numeric'}));
    d.setDate(d.getDate()+1);
  }
  const datasets = product.underlyings.map(u => {
    const len = labels.length, data = [100], trend = ((u.perf||0)/100)/(pts/252);
    const obsByLabel = {};
    Object.entries(u.obsPrices||{}).forEach(([fr,px]) => {
      if (px && !isNaN(px)) {
        const parts = fr.split('/');
        if (parts.length===3) {
          const lbl = new Date(`${parts[2]}-${parts[1]}-${parts[0]}`).toLocaleDateString('fr-FR',{month:'short',day:'numeric'});
          obsByLabel[lbl] = +((px/u.initLvl)*100).toFixed(2);
        }
      }
    });
    for (let j=1;j<len;j++) {
      const real = obsByLabel[labels[j]];
      if (real!==undefined) { data.push(real); }
      else {
        const prev=data[j-1], noise=(Math.random()-0.48)*1.8;
        data.push(+(prev+trend*prev/len*252+noise).toFixed(2));
      }
    }
    return { label:u.name, data, borderColor:u.color, backgroundColor:'transparent', borderWidth:u.worstOf?2.5:1.8, tension:0.35, pointRadius:0 };
  });
  return { labels, datasets };
}

function buildChart(product) {
  const ctx = document.getElementById('perfChart').getContext('2d');
  if (perfChartInst) perfChartInst.destroy();
  const { labels, datasets } = generatePerfData(product, currentPeriod);
  perfChartInst = new Chart(ctx, {
    type:'line', data:{labels,datasets},
    options:{
      responsive:true, maintainAspectRatio:false,
      plugins:{
        legend:{display:false},
        tooltip:{
          mode:'index', intersect:false,
          backgroundColor:'rgba(13,27,42,0.95)', borderColor:'rgba(43,150,200,0.4)', borderWidth:1,
          titleColor:'#8ba3b8', bodyColor:'#f0f5fa',
          titleFont:{family:"'DM Mono',monospace",size:10}, bodyFont:{family:"'DM Mono',monospace",size:11},
          callbacks:{label:c=>` ${c.dataset.label.split(' ').slice(0,2).join(' ')}: ${c.parsed.y.toFixed(1)}`}
        }
      },
      scales:{
        x:{grid:{color:'rgba(43,90,130,0.15)',drawBorder:false},ticks:{color:'#8ba3b8',font:{family:"'DM Mono',monospace",size:9},maxTicksLimit:8}},
        y:{grid:{color:'rgba(43,90,130,0.15)',drawBorder:false},ticks:{color:'#8ba3b8',font:{family:"'DM Mono',monospace",size:9},callback:v=>v.toFixed(0)}}
      }
    }
  });
}

function buildLegend(product) {
  document.getElementById('chartLegend').innerHTML = product.underlyings
    .map(u=>`<div class="legend-item"><div class="legend-dot" style="background:${u.color}"></div>${u.name.split(' ').slice(0,3).join(' ')}${u.worstOf?' ★':''}</div>`)
    .join('');
}

// ── UNDERLYINGS TABLE ────────────────────────────────────────
function buildUnderTable(product) {
  const thead = `<thead><tr>
    <th style="text-align:left">Sous-jacent</th>
    <th>Niveau initial</th><th>Performance</th><th>Dernier prix</th>
    <th>Barrière capital</th><th>Distance barrière</th><th>Barrière coupon</th>
    <th style="width:36px"></th>
  </tr></thead>`;
  const rows = product.underlyings.map((u,uIdx) => {
    const dc = u.distBarrier>40?'var(--green)':u.distBarrier>20?'var(--amber)':'var(--red)';
    const obsCount = Object.values(u.obsPrices||{}).filter(v=>v!==''&&!isNaN(v)).length;
    return `<tr>
      <td><div class="edit-cell">
        <div class="ticker-badge">
          <div class="ticker-dot" style="background:${u.color}"></div>
          ${u.name}${u.worstOf?'<span class="worst-of-badge">W</span>':''}
        </div>
        ${obsCount>0?`<span style="font-size:9px;color:var(--teal-bright);font-family:'DM Mono',monospace;margin-left:4px">${obsCount} obs.</span>`:''}
      </div></td>
      <td>${u.initLvl.toLocaleString('fr-FR')}</td>
      <td class="${u.perf>=0?'perf-pos':'perf-neg'}">${u.perf>=0?'+':''}${u.perf.toFixed(2)}%</td>
      <td style="${u.worstOf?'color:var(--amber);font-weight:600':''}">${u.lastPx.toLocaleString('fr-FR')}</td>
      <td>${u.capBarrier.toLocaleString('fr-FR')}</td>
      <td><div class="dist-bar-wrap">
        ${u.distBarrier.toFixed(2)}%
        <div class="dist-bar"><div class="dist-bar-fill" style="width:${Math.min(100,u.distBarrier)}%;background:${dc}"></div></div>
      </div></td>
      <td>${u.cpnBarrier.toLocaleString('fr-FR')}</td>
      <td><button class="btn-edit-row" onclick="openUnderEditor(${uIdx})" title="Éditer">✎</button></td>
    </tr>`;
  }).join('');
  document.getElementById('underTable').innerHTML = thead + `<tbody>${rows}</tbody>`;
}

// ── CHRONO (read view) ───────────────────────────────────────
function buildChrono(product) {
  document.getElementById('chronoBody').innerHTML = product.chronology.map(r => {
    const dotClass = r.isMaturity?'badge-mat':'badge-obs';
    const sLabel   = r.status==='past'?'Payé':r.status==='next'?'Prochain':'En attente';
    const cpnColor = (r.status==='past'&&r.coupon!=='0.00%')?'var(--green)':'var(--slate-light)';
    const pills    = product.underlyings.map(u => {
      const px = (u.obsPrices||{})[r.obs];
      if (px===undefined||px==='') return '';
      const perf = ((px/u.initLvl)-1)*100;
      return `<span class="obs-price-val" style="border-color:${u.color}" title="${u.name}">
        <span style="display:inline-block;width:6px;height:6px;border-radius:1px;background:${u.color};margin-right:2px;vertical-align:middle"></span>
        ${Number(px).toLocaleString('fr-FR')}
        <span style="color:${perf>=0?'var(--green)':'var(--red)'}"> ${perf>=0?'+':''}${perf.toFixed(1)}%</span>
      </span>`;
    }).filter(Boolean).join(' ');
    return `<tr>
      <td><div class="play-btn">▶</div></td>
      <td><div style="display:flex;flex-direction:column;align-items:center;gap:4px">
        <div style="display:flex;align-items:center;gap:5px">
          <div class="chrono-dot ${dotClass}"></div>${r.obs}
          ${r.isMaturity?'<span style="font-size:9px;color:var(--purple,#9b59b6);font-family:\'DM Mono\',monospace">FIN</span>':''}
        </div>
        ${pills?`<div style="display:flex;flex-wrap:wrap;gap:3px;justify-content:center">${pills}</div>`:''}
      </div></td>
      <td>${r.pay}</td>
      <td style="color:var(--slate-light)">${r.autocall}</td>
      <td style="color:var(--slate)">${r.cpnBar}</td>
      <td><span class="status-badge status-${r.status}">${sLabel}</span></td>
      <td style="color:${cpnColor}">${r.coupon}</td>
    </tr>`;
  }).join('');
}

// ── STATS / KPI ──────────────────────────────────────────────
function buildStats(product) {
  document.getElementById('statsRow').innerHTML = product.stats.map(s => {

    // ── Rendement actuel: show obs count detail
    if (s.label === 'Rendement actuel' && s._obsCount) {
      const sub = s._obsCount + ' date' + (s._obsCount > 1 ? 's' : '') + ' observée' + (s._obsCount > 1 ? 's' : '');
      const tip = s._detail ? s._detail.replace(/\|/g, '\n') : '';
      return `<div class="stat-box" title="${tip}" style="cursor:default">
        <div class="stat-box-label">${s.label}</div>
        <div class="stat-box-value ${s.cls || ''}">${s.value}</div>
        <div style="font-size:9px;font-family:'DM Mono',monospace;color:var(--slate);margin-top:3px">${sub} · moy. des moy.</div>
      </div>`;
    }

    // ── Montant investit: editable inline (double-click)
    if (s.label === 'Montant investit') {
      const raw = s._raw || 0;
      return `<div class="stat-box" id="stat-montant-box" style="cursor:pointer" title="Double-clic pour modifier">
        <div class="stat-box-label">${s.label}
          <span style="float:right;font-size:9px;color:var(--teal-bright);font-family:'DM Mono',monospace;opacity:0.7">✎</span>
        </div>
        <div class="stat-box-value" id="stat-montant-display">${s.value}</div>
        <div style="font-size:9px;font-family:'DM Mono',monospace;color:var(--slate);margin-top:3px">Double-clic pour modifier</div>
        <form id="stat-montant-form" style="display:none;margin-top:6px" onsubmit="saveMontant(event)">
          <div style="display:flex;gap:6px;align-items:center">
            <input id="stat-montant-input" type="number" min="0" step="1"
              value="${raw}"
              style="background:var(--bg);border:1px solid var(--teal-bright);color:var(--white);padding:4px 8px;border-radius:4px;font-family:'DM Mono',monospace;font-size:13px;width:130px;outline:none"
              onkeydown="if(event.key==='Escape')cancelMontant()">
            <button type="submit" style="background:var(--teal-bright);color:var(--navy);border:none;padding:4px 10px;border-radius:4px;font-family:'DM Mono',monospace;font-size:11px;cursor:pointer;font-weight:700">✓</button>
            <button type="button" onclick="cancelMontant()" style="background:transparent;border:1px solid var(--border);color:var(--slate);padding:4px 8px;border-radius:4px;font-family:'DM Mono',monospace;font-size:11px;cursor:pointer">✕</button>
          </div>
        </form>
      </div>`;
    }

    // ── Valeur actuelle: show P&L absolute amount as sub-label
    if (s.label === 'Valeur actuelle') {
      const montantRow = product.stats.find(x => x.label === 'Montant investit');
      const raw  = s._raw  || 0;
      const mRaw = montantRow && montantRow._raw ? montantRow._raw : 0;
      const pnlAbs = raw - mRaw;
      const currency = product.currency || 'EUR';
      const symbol   = currency === 'USD' ? '$' : currency === 'GBP' ? '£' : currency === 'CHF' ? 'CHF ' : '€';
      const sub = mRaw > 0
        ? `<div style="font-size:9px;font-family:'DM Mono',monospace;color:${pnlAbs >= 0 ? 'var(--green)' : 'var(--red)'};margin-top:3px">
             P&L : ${pnlAbs >= 0 ? '+' : ''}${pnlAbs.toLocaleString('fr-FR', {maximumFractionDigits:0})} ${symbol}
           </div>`
        : '';
      return `<div class="stat-box">
        <div class="stat-box-label">${s.label}</div>
        <div class="stat-box-value ${s.cls || ''}">${s.value}</div>
        ${sub}
      </div>`;
    }

    // ── Default
    return `<div class="stat-box">
      <div class="stat-box-label">${s.label}</div>
      <div class="stat-box-value ${s.cls || ''}">${s.value}</div>
    </div>`;
  }).join('');

  // Bind double-click on montant box after render
  const box = document.getElementById('stat-montant-box');
  if (box) box.addEventListener('dblclick', openMontantEdit);
}

function updateKPIs(p) {
  document.getElementById('pName').textContent       = p.name;
  document.getElementById('pISIN').textContent       = p.isin;
  document.getElementById('pCurrency').textContent   = p.currency;
  document.getElementById('kpiCoupon').textContent   = p.coupon+'% p.a.';
  document.getElementById('kpiOcc').textContent      = p.occ;
  document.getElementById('kpiFreq').textContent     = p.freq;
  document.getElementById('kpiPaid').textContent     = p.paid;
  document.getElementById('kpiMat').textContent      = p.mat;
  document.getElementById('kpiEmit').textContent     = p.emit;
  document.getElementById('kpiStrike').textContent   = p.strike;
  document.getElementById('kpiFinal').textContent    = p.final;
  document.getElementById('kpiProt').textContent     = p.prot+' '+p.protType;
  document.getElementById('kpiProtType').textContent = p.protType;
  document.getElementById('kpiBasket').textContent   = p.basket;
  document.getElementById('kpiEmetteur').textContent = p.emetteur;
  document.getElementById('kpiSettle').textContent   = p.settle;
  document.getElementById('kpiBidAsk').textContent   = p.bidAsk;
  document.getElementById('kpiBought').textContent   = p.bought;
}

// ── SELECTOR / RENDER ────────────────────────────────────────
function buildSelector() {
  document.getElementById('productSel').innerHTML = PRODUCTS
    .map(p=>`<option value="${p.id}">${p.name.substring(0,50)}… (${p.currency})</option>`)
    .join('');
}
function selectProduct(id) {
  currentProduct = PRODUCTS.find(p=>p.id==id)||PRODUCTS[0];
  Storage.saveCurrentId(currentProduct.id);
  renderAll();
}
function renderAll() {
  _applyRendementActuel(currentProduct);
  updateKPIs(currentProduct);
  buildUnderTable(currentProduct);
  buildChrono(currentProduct);
  buildStats(currentProduct);
  buildLegend(currentProduct);
  buildChart(currentProduct);
}

/**
 * Recalcule le rendement actuel et met a jour la stat dans product.stats.
 * Le KPI coupon (p.coupon) reste inchange -- c est le taux nominal du produit.
 */
function _applyRendementActuel(product) {
  const { value, obsCount, detail } = computeRendementActuel(product);
  const statRow    = product.stats.find(s => s.label === "Rendement actuel");
  const montantRow = product.stats.find(s => s.label === "Montant investit");
  const valeurRow  = product.stats.find(s => s.label === "Valeur actuelle");

  // ── Rendement actuel ──
  let rendPct = null;
  if (statRow) {
    if (value === null) {
      statRow.value = product.coupon + "%";
      statRow.cls   = "gold";
      rendPct       = product.coupon;
    } else {
      const sign    = value >= 0 ? "+" : "";
      statRow.value = sign + value.toFixed(2) + "%";
      statRow.cls   = value >= 0 ? "green" : "red";
      statRow._detail   = detail;
      statRow._obsCount = obsCount;
      rendPct           = value;
    }
  }

  // ── Valeur actuelle = montant × (1 + rendement%) ──
  if (montantRow && valeurRow && rendPct !== null) {
    const rawMontant = montantRow._raw;
    if (rawMontant && !isNaN(rawMontant) && rawMontant > 0) {
      const rawValeur = rawMontant * (1 + rendPct / 100);
      const currency  = product.currency || "€";
      const symbol    = currency === "USD" ? "$" : currency === "GBP" ? "£" : currency === "CHF" ? "CHF " : "€";
      const fmt       = v => v.toLocaleString("fr-FR", { maximumFractionDigits: 0 });
      valeurRow.value = fmt(rawValeur) + " " + symbol;
      valeurRow._raw  = rawValeur;
      const pnl       = rawValeur - rawMontant;
      valeurRow.cls   = pnl >= 0 ? "green" : "red";
      // Also update P&L
      const plRow = product.stats.find(s => s.label === "P&L latent");
      if (plRow) {
        const plPct = (pnl / rawMontant) * 100;
        plRow.value = (plPct >= 0 ? "+" : "") + plPct.toFixed(2) + "%";
        plRow.cls   = plPct >= 0 ? "green" : "red";
        plRow._rawAbs = pnl;
      }
    }
  }
}
function setPeriod(p, btn) {
  currentPeriod = p;
  Storage.savePeriod(p);
  ['btn3m','btn6m','btn1y','btnAll'].forEach(id=>document.getElementById(id).classList.remove('active'));
  btn.classList.add('active');
  buildChart(currentProduct);
}

// ── ADD PRODUCT ──────────────────────────────────────────────
function openModal()  { document.getElementById('modalOverlay').classList.add('open'); }
function closeModal() { document.getElementById('modalOverlay').classList.remove('open'); }

function addProduct() {
  const name=document.getElementById('fName').value.trim(), isin=document.getElementById('fISIN').value.trim();
  const coupon=parseFloat(document.getElementById('fCoupon').value)||0, freq=document.getElementById('fFreq').value;
  const mat=document.getElementById('fMat').value||5, prot=document.getElementById('fProt').value||60;
  const emit=document.getElementById('fEmit').value, emetteur=document.getElementById('fEmetteur').value;
  const currency=document.getElementById('fCurrency').value, basket=document.getElementById('fBasket').value;
  const underStr=document.getElementById('fUnderlying').value;
  if (!name||!isin) { alert('Nom et ISIN requis.'); return; }
  const underlyings = underStr.split(',').map((s,i)=>({
    name:s.trim(), color:COLORS[i%COLORS.length],
    initLvl:100, perf:0, lastPx:100, capBarrier:60, distBarrier:40, cpnBarrier:80,
    worstOf:i===0, obsPrices:{}
  }));
  const emitDate=emit?new Date(emit):new Date(), matDate=new Date(emitDate);
  matDate.setFullYear(matDate.getFullYear()+parseInt(mat));
  const newP = {
    id:Date.now(), name, isin, currency, coupon, freq, occ:"Conditionnel", paid:"0.00%",
    mat:mat+' ans', emit:fmtFR(emitDate), strike:fmtFR(emitDate), final:fmtFR(matDate),
    prot:prot+'%', protType:"Européenne", basket, emetteur, settle:"Espèces", bidAsk:"—", bought:"100%",
    underlyings, chronology:[],
    stats:[
      {label:"Rendement actuel",value:coupon+'%',cls:"gold"},{label:"P&L latent",value:"0.00%",cls:""},
      {label:"Jours restants",value:"—",cls:""},{label:"Proch. coupon",value:"—",cls:""},
      {label:"Montant investit",value:"—",cls:"",_raw:0},{label:"Valeur actuelle",value:"—",cls:""}
    ]
  };
  const qtrMs=freq==='Trimestrielle'?3:freq==='Semestrielle'?6:freq==='Mensuelle'?1:12;
  const cpnAmt=((coupon/100)*(qtrMs/12)).toFixed(2)+'%';
  let obs=new Date(emitDate);
  for (let i=0;i<Math.floor((parseInt(mat)*12)/qtrMs);i++) {
    obs.setMonth(obs.getMonth()+qtrMs);
    const pay=new Date(obs); pay.setDate(pay.getDate()+15);
    const status=obs<new Date()?'past':i===0?'next':'future';
    newP.chronology.push({obs:fmtFR(obs),pay:fmtFR(pay),autocall:"100.00%",cpnBar:"N/A",status,coupon:cpnAmt});
  }
  PRODUCTS.push(newP); Storage.saveProducts(PRODUCTS); Storage.saveCurrentId(newP.id);
  buildSelector(); document.getElementById('productSel').value=newP.id;
  currentProduct=newP; renderAll(); showSavedBadge(); closeModal();
}

// ═══════════════════════════════════════════════════════════════
//  UNDERLYING EDITOR
// ═══════════════════════════════════════════════════════════════
let _editUnderlyings = [], _activeUnderIdx = 0;

function openUnderEditor(focusIdx=0) {
  if (!currentProduct) return;
  _editUnderlyings = JSON.parse(JSON.stringify(currentProduct.underlyings));
  _activeUnderIdx  = focusIdx;
  document.getElementById('underEditorSubtitle').textContent = currentProduct.name+' — '+currentProduct.isin;
  _renderUnderEditorTabs();
  _renderUnderEditorPanel(_activeUnderIdx);
  document.getElementById('underEditorOverlay').classList.add('open');
}
function closeUnderEditor() { document.getElementById('underEditorOverlay').classList.remove('open'); }

function _renderUnderEditorTabs() {
  document.getElementById('underEditorTabs').innerHTML = _editUnderlyings.map((u,i)=>`
    <button class="under-tab ${i===_activeUnderIdx?'active':''}" onclick="_switchUnderTab(${i})">
      <span class="under-tab-dot" style="background:${u.color}"></span>
      ${u.name.split(' ').slice(0,2).join(' ')}
      ${u.worstOf?'<span style="color:var(--amber);font-size:9px">★W</span>':''}
    </button>`).join('');
}

function _switchUnderTab(idx) { _readCurrentPanel(); _activeUnderIdx=idx; _renderUnderEditorTabs(); _renderUnderEditorPanel(idx); }

function _readCurrentPanel() {
  const u=_editUnderlyings[_activeUnderIdx]; if (!u) return;
  const g=id=>document.getElementById(id);
  if(g('ue_name'))      u.name       = g('ue_name').value.trim()||u.name;
  if(g('ue_initLvl'))   u.initLvl    = parseFloat(g('ue_initLvl').value)||u.initLvl;
  if(g('ue_capBarrier'))u.capBarrier = parseFloat(g('ue_capBarrier').value)||u.capBarrier;
  if(g('ue_cpnBarrier'))u.cpnBarrier = parseFloat(g('ue_cpnBarrier').value)||u.cpnBarrier;
  if(g('ue_worstOf'))   u.worstOf    = g('ue_worstOf').checked;
  currentProduct.chronology.forEach(r => {
    const inp = g(`obs_${_activeUnderIdx}_${r.obs.replace(/\//g,'_')}`);
    if (inp) {
      const val=parseFloat(inp.value);
      if (!isNaN(val)&&val>0) u.obsPrices[r.obs]=val; else delete u.obsPrices[r.obs];
    }
  });
}

function _renderUnderEditorPanel(idx) {
  const u=_editUnderlyings[idx], chrono=currentProduct.chronology;
  const obsRows = chrono.map(r => {
    const id=`obs_${idx}_${r.obs.replace(/\//g,'_')}`;
    const stored=(u.obsPrices||{})[r.obs];
    const hasVal=stored!==undefined&&stored!=='';
    const perf=hasVal?((stored/u.initLvl)-1)*100:null;
    const perfCls=perf===null?'nil':perf>=0?'pos':'neg';
    const perfTxt=perf===null?'—':`${perf>=0?'+':''}${perf.toFixed(2)}%`;
    const dotCls=r.isMaturity?'badge-mat':r.status==='past'?'badge-obs':r.status==='next'?'badge-auto':'';
    return `<tr>
      <td><div style="display:flex;align-items:center;gap:5px">
        <span class="chrono-dot ${dotCls}"></span>${r.obs}
        <span class="status-badge status-${r.status}" style="font-size:8px;padding:1px 5px">${r.status==='past'?'Passé':r.status==='next'?'Prochain':'Futur'}</span>
      </div></td>
      <td><input class="obs-input ${hasVal?'has-value':''}" id="${id}" type="number" step="any" min="0"
        value="${hasVal?stored:''}" placeholder="—"
        oninput="_onObsInput(this,${idx},'${r.obs}',${u.initLvl})"></td>
      <td><span class="obs-perf ${perfCls}" id="perf_${id}">${perfTxt}</span></td>
      <td style="color:var(--slate);font-size:10px">${u.capBarrier.toLocaleString('fr-FR')}</td>
      <td>${hasVal
        ?`<span style="font-size:9px;color:${stored>=u.capBarrier?'var(--green)':'var(--red)'}">${stored>=u.capBarrier?'✓ Au-dessus':'✗ En-dessous'}</span>`
        :'<span style="color:var(--slate);font-size:9px">—</span>'
      }</td>
    </tr>`;
  }).join('');
  document.getElementById('underEditorPanels').innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px">
      <div class="form-group" style="margin:0"><label class="form-label">Nom</label>
        <input class="form-input" id="ue_name" type="text" value="${u.name}"></div>
      <div class="form-group" style="margin:0"><label class="form-label">Couleur</label>
        <div style="display:flex;align-items:center;gap:8px">
          <input type="color" value="${u.color}" id="ue_color"
            style="width:40px;height:36px;border:1px solid var(--border-bright);border-radius:5px;background:var(--bg);cursor:pointer;padding:2px"
            oninput="_onColorChange(this)">
          <span style="font-size:11px;font-family:'DM Mono',monospace;color:var(--slate)" id="ue_color_label">${u.color}</span>
        </div></div>
      <div class="form-group" style="margin:0"><label class="form-label">Strike (niveau initial)</label>
        <input class="form-input-sm" id="ue_initLvl" type="number" step="any" value="${u.initLvl}"></div>
      <div class="form-group" style="margin:0"><label class="form-label">Barrière capital</label>
        <input class="form-input-sm" id="ue_capBarrier" type="number" step="any" value="${u.capBarrier}"></div>
      <div class="form-group" style="margin:0"><label class="form-label">Barrière coupon</label>
        <input class="form-input-sm" id="ue_cpnBarrier" type="number" step="any" value="${u.cpnBarrier}"></div>
      <div class="form-group" style="margin:0;display:flex;align-items:flex-end">
        <div style="display:flex;align-items:center;gap:10px;padding:8px 0;font-size:11px;font-family:'DM Mono',monospace;color:var(--slate)">
          <label style="cursor:pointer;display:flex;align-items:center;gap:6px">
            <input type="checkbox" id="ue_worstOf" ${u.worstOf?'checked':''} style="accent-color:var(--amber);width:14px;height:14px;cursor:pointer">
            Worst Of ★
          </label>
        </div></div>
    </div>
    <hr class="modal-divider">
    <div class="obs-editor-wrap">
      <div class="obs-editor-header">
        <span>Prix observés — <span style="color:var(--teal-bright)">${u.name.split(' ').slice(0,2).join(' ')}</span></span>
        <span style="font-size:9px;color:var(--slate)">${chrono.length} dates · Strike : ${u.initLvl.toLocaleString('fr-FR')}</span>
      </div>
      <div style="max-height:260px;overflow-y:auto">
        <table class="obs-table">
          <thead><tr>
            <th style="text-align:left">Date d'observation</th>
            <th>Prix observé</th><th>Perf. / Strike</th><th>Barrière capital</th><th>Vs barrière</th>
          </tr></thead>
          <tbody>${obsRows}</tbody>
        </table>
      </div>
    </div>`;
}

function _onObsInput(input, uIdx, dateFR, initLvl) {
  const val=parseFloat(input.value);
  const perfEl=document.getElementById(`perf_obs_${uIdx}_${dateFR.replace(/\//g,'_')}`);
  input.classList.toggle('has-value', !isNaN(val)&&val>0);
  if (perfEl) {
    if (!isNaN(val)&&val>0) { const p=((val/initLvl)-1)*100; perfEl.textContent=`${p>=0?'+':''}${p.toFixed(2)}%`; perfEl.className=`obs-perf ${p>=0?'pos':'neg'}`; }
    else { perfEl.textContent='—'; perfEl.className='obs-perf nil'; }
  }
}
function _onColorChange(input) {
  _editUnderlyings[_activeUnderIdx].color=input.value;
  document.getElementById('ue_color_label').textContent=input.value;
  _renderUnderEditorTabs();
}

function saveUnderEditor() {
  _readCurrentPanel();
  const colorInput=document.getElementById('ue_color');
  if (colorInput) _editUnderlyings[_activeUnderIdx].color=colorInput.value;
  if (currentProduct.basket==='Worst of' && _editUnderlyings.filter(u=>u.worstOf).length===0) {
    alert('Veuillez sélectionner au moins un sous-jacent "Worst Of".'); return;
  }
  _editUnderlyings.forEach(u=>recomputeUnderlying(u));
  currentProduct.underlyings=_editUnderlyings;
  const idx=PRODUCTS.findIndex(p=>p.id===currentProduct.id);
  if (idx!==-1) PRODUCTS[idx]=currentProduct;
  Storage.saveProducts(PRODUCTS); showSavedBadge();
  closeUnderEditor(); renderAll();
}

// ═══════════════════════════════════════════════════════════════
//  CHRONOLOGY EDITOR
// ═══════════════════════════════════════════════════════════════
let _editChrono = [];   // working copy of chronology rows

function openChronoEditor() {
  if (!currentProduct) return;
  _editChrono = JSON.parse(JSON.stringify(currentProduct.chronology));
  document.getElementById('chronoEditorSubtitle').textContent =
    currentProduct.name + ' — ' + currentProduct.isin + ' · ' + _editChrono.length + ' dates';
  _renderChronoEditorBody();
  document.getElementById('chronoEditorOverlay').classList.add('open');
}
function closeChronoEditor() { document.getElementById('chronoEditorOverlay').classList.remove('open'); }

/** Render all rows of the chrono editor table */
function _renderChronoEditorBody() {
  const underlyings = currentProduct.underlyings;
  const tbody = document.getElementById('chronoEditorBody');
  tbody.innerHTML = _editChrono.map((r, i) => {
    // Per-underlying obs price inputs for this row
    const priceCells = underlyings.map((u, uIdx) => {
      const stored = (u.obsPrices||{})[r.obs];
      const hasVal = stored !== undefined && stored !== '';
      return `<span style="display:inline-flex;flex-direction:column;align-items:center;gap:1px;margin:0 4px">
        <span style="display:flex;align-items:center;gap:3px;font-size:9px;color:var(--slate);font-family:'DM Mono',monospace">
          <span style="display:inline-block;width:6px;height:6px;border-radius:1px;background:${u.color}"></span>
          ${u.name.split(' ')[0]}
        </span>
        <input class="obs-input ${hasVal?'has-value':''}"
          style="width:75px;font-size:10px"
          type="number" step="any" min="0"
          placeholder="—"
          value="${hasVal?stored:''}"
          data-row="${i}" data-uidx="${uIdx}" data-initlvl="${u.initLvl}"
          oninput="_cePriceInput(this)">
        <span class="obs-perf ${hasVal?((stored/u.initLvl-1)*100>=0?'pos':'neg'):'nil'}"
          id="ce_perf_${i}_${uIdx}" style="font-size:8px">
          ${hasVal?`${((stored/u.initLvl-1)*100>=0?'+':'') + ((stored/u.initLvl-1)*100).toFixed(1)}%`:'—'}
        </span>
      </span>`;
    }).join('');

    return `<tr class="${r.isMaturity?'is-maturity':''}">
      <td class="ce-row-num">${i+1}</td>
      <td>
        <input class="ce-input date-input" type="date"
          value="${frToISO(r.obs)}"
          data-row="${i}" data-field="obs"
          onchange="_ceDateChange(this)">
      </td>
      <td>
        <input class="ce-input date-input" type="date"
          value="${frToISO(r.pay)}"
          data-row="${i}" data-field="pay"
          onchange="_ceFieldChange(this)">
      </td>
      <td>
        <input class="ce-input pct-input" type="text"
          value="${r.autocall}"
          data-row="${i}" data-field="autocall"
          onchange="_ceFieldChange(this)">
      </td>
      <td>
        <input class="ce-input pct-input" type="text"
          value="${r.cpnBar}"
          data-row="${i}" data-field="cpnBar"
          onchange="_ceFieldChange(this)">
      </td>
      <td>
        <select class="ce-select" data-row="${i}" data-field="status" onchange="_ceFieldChange(this)">
          <option value="past"   ${r.status==='past'  ?'selected':''}>Passé</option>
          <option value="next"   ${r.status==='next'  ?'selected':''}>Prochain</option>
          <option value="future" ${r.status==='future'?'selected':''}>Futur</option>
        </select>
      </td>
      <td>
        <input class="ce-input cpn-input" type="text"
          value="${r.coupon}"
          data-row="${i}" data-field="coupon"
          onchange="_ceFieldChange(this)">
      </td>
      <td style="text-align:center">
        <input type="checkbox" ${r.isMaturity?'checked':''}
          data-row="${i}" data-field="isMaturity"
          onchange="_ceFieldChange(this)"
          style="accent-color:var(--purple,#9b59b6);cursor:pointer"
          title="Marquer comme maturité finale">
      </td>
      <td style="min-width:${underlyings.length*90}px">
        <div style="display:flex;flex-wrap:nowrap;align-items:flex-start">
          ${priceCells}
        </div>
      </td>
      <td>
        <button class="btn-del-row" onclick="_ceDeleteRow(${i})" title="Supprimer cette ligne">×</button>
      </td>
    </tr>`;
  }).join('');
}

/** When obs date changes: rename the key in all underlyings' obsPrices */
function _ceDateChange(input) {
  const i       = parseInt(input.dataset.row);
  const oldKey  = _editChrono[i].obs;
  const newDate = input.value ? isoToFR(input.value) : '';
  if (!newDate || newDate === oldKey) return;

  // Rename key in working copy of obs prices
  currentProduct.underlyings.forEach(u => {
    if (!u.obsPrices) return;
    if (oldKey in u.obsPrices) {
      u.obsPrices[newDate] = u.obsPrices[oldKey];
      delete u.obsPrices[oldKey];
    }
  });

  _editChrono[i].obs = newDate;
  // Re-render to update price inputs with correct keys
  _renderChronoEditorBody();
}

/** Generic field change handler */
function _ceFieldChange(input) {
  const i     = parseInt(input.dataset.row);
  const field = input.dataset.field;
  if (field === 'isMaturity') {
    _editChrono[i].isMaturity = input.checked;
  } else if (field === 'pay') {
    _editChrono[i].pay = input.value ? isoToFR(input.value) : '';
  } else {
    _editChrono[i][field] = input.value;
  }
}

/** Live price input inside the chrono editor */
function _cePriceInput(input) {
  const rowIdx  = parseInt(input.dataset.row);
  const uIdx    = parseInt(input.dataset.uidx);
  const initLvl = parseFloat(input.dataset.initlvl);
  const val     = parseFloat(input.value);
  const obsDate = _editChrono[rowIdx].obs;
  const u       = currentProduct.underlyings[uIdx];
  if (!u) return;
  if (!u.obsPrices) u.obsPrices = {};
  input.classList.toggle('has-value', !isNaN(val) && val > 0);
  if (!isNaN(val) && val > 0) {
    u.obsPrices[obsDate] = val;
  } else {
    delete u.obsPrices[obsDate];
  }
  // Update perf pill
  const perfEl = document.getElementById(`ce_perf_${rowIdx}_${uIdx}`);
  if (perfEl) {
    if (!isNaN(val) && val > 0) {
      const p = ((val / initLvl) - 1) * 100;
      perfEl.textContent = `${p>=0?'+':''}${p.toFixed(1)}%`;
      perfEl.className   = `obs-perf ${p>=0?'pos':'neg'}`;
    } else {
      perfEl.textContent = '—';
      perfEl.className   = 'obs-perf nil';
    }
  }
}

/** Delete a row from the working copy and re-render */
function _ceDeleteRow(i) {
  if (!confirm(`Supprimer la date d'observation "${_editChrono[i].obs}" ?`)) return;
  _editChrono.splice(i, 1);
  _renderChronoEditorBody();
}

/** Add a blank row at the end */
function chronoAddRow() {
  _editChrono.push({
    obs: '', pay: '', autocall: '100.00%', cpnBar: 'N/A',
    status: 'future', coupon: '0.00%', isMaturity: false
  });
  _renderChronoEditorBody();
  // scroll to bottom
  const tbody = document.getElementById('chronoEditorBody');
  tbody.lastElementChild && tbody.lastElementChild.scrollIntoView({ behavior:'smooth' });
}

/** Save chrono editor: commit to currentProduct, recalc underlyings, persist */
function saveChronoEditor() {
  // Validate: all obs dates must be filled
  for (let i = 0; i < _editChrono.length; i++) {
    if (!_editChrono[i].obs) {
      alert(`La ligne ${i+1} n'a pas de date d'observation. Renseignez-la ou supprimez la ligne.`);
      return;
    }
  }
  // Commit chronology
  currentProduct.chronology = _editChrono;
  // Recompute underlyings from updated obs prices
  currentProduct.underlyings.forEach(u => recomputeUnderlying(u));
  // Persist
  const idx = PRODUCTS.findIndex(p => p.id === currentProduct.id);
  if (idx !== -1) PRODUCTS[idx] = currentProduct;
  Storage.saveProducts(PRODUCTS);
  showSavedBadge();
  closeChronoEditor();
  renderAll();
}

// ── MONTANT INVESTIT — inline editor ────────────────────────

/** Open the inline montant editor */
function openMontantEdit(e) {
  e && e.stopPropagation();
  const form    = document.getElementById('stat-montant-form');
  const display = document.getElementById('stat-montant-display');
  if (!form || !display) return;
  display.style.display = 'none';
  form.style.display    = 'block';
  const input = document.getElementById('stat-montant-input');
  if (input) { input.focus(); input.select(); }
}

/** Save the new montant, recalculate valeur actuelle, persist */
function saveMontant(event) {
  event.preventDefault();
  const input = document.getElementById('stat-montant-input');
  const val   = parseFloat(input.value);
  if (isNaN(val) || val < 0) { cancelMontant(); return; }

  const montantRow = currentProduct.stats.find(s => s.label === 'Montant investit');
  if (!montantRow) return;

  const currency = currentProduct.currency || 'EUR';
  const symbol   = currency === 'USD' ? '$' : currency === 'GBP' ? '£' : currency === 'CHF' ? 'CHF' : '€';
  montantRow._raw   = val;
  montantRow.value  = val.toLocaleString('fr-FR', { maximumFractionDigits: 0 }) + ' ' + symbol;

  // Persist + recalc
  const idx = PRODUCTS.findIndex(p => p.id === currentProduct.id);
  if (idx !== -1) PRODUCTS[idx] = currentProduct;
  Storage.saveProducts(PRODUCTS);
  showSavedBadge();

  // Re-apply rendement to recalculate valeur actuelle
  _applyRendementActuel(currentProduct);
  buildStats(currentProduct);
}

/** Cancel edit, restore display */
function cancelMontant() {
  const form    = document.getElementById('stat-montant-form');
  const display = document.getElementById('stat-montant-display');
  if (form)    form.style.display    = 'none';
  if (display) display.style.display = '';
}

// ── NAV / MISC ───────────────────────────────────────────────
function setTab(el) { document.querySelectorAll('.nav-tab').forEach(t=>t.classList.remove('active')); el.classList.add('active'); }
function toggleWorstOf(btn) { btn.classList.toggle('active'); Storage.saveWorstOf(btn.classList.contains('active')); }
function resetPortfolio() { Storage.reset(); }

// ═══════════════════════════════════════════════════════════════
//  INIT
// ═══════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {

  // 1. Load / seed
  const stored = Storage.loadProducts();
  if (stored && stored.length > 0) {
    stored.forEach(p => {
      p.underlyings.forEach(u => { if (!u.obsPrices) u.obsPrices = {}; });
      // Migrate: ensure _raw exists on "Montant investit" (parse from string if needed)
      const mRow = p.stats && p.stats.find(s => s.label === 'Montant investit');
      if (mRow && (mRow._raw === undefined || isNaN(mRow._raw))) {
        // Try to extract numeric value from string like "248 000 €" or "150 000 $"
        const cleaned = (mRow.value || '').replace(/[^0-9.,]/g, '').replace(/\s/g, '').replace(',', '.');
        const parsed  = parseFloat(cleaned);
        mRow._raw = !isNaN(parsed) ? parsed : 0;
      }
    });
    PRODUCTS = stored;
  } else {
    PRODUCTS = DEFAULT_PRODUCTS;
    Storage.saveProducts(PRODUCTS);
  }

  // 2. Period
  currentPeriod = Storage.loadPeriod();
  const pmap = {'3m':'btn3m','6m':'btn6m','1y':'btn1y','all':'btnAll'};
  document.querySelectorAll('[id^="btn"]').forEach(b=>b.classList.remove('active'));
  const pb = document.getElementById(pmap[currentPeriod]||'btn3m');
  if (pb) pb.classList.add('active');

  // 3. Worst Of
  const woBtn = document.querySelector('.mini-btn[onclick*="toggleWorstOf"]');
  if (woBtn) Storage.loadWorstOf() ? woBtn.classList.add('active') : woBtn.classList.remove('active');

  // 4. Current product
  const savedId = Storage.loadCurrentId();
  currentProduct = (savedId && PRODUCTS.find(p=>p.id==savedId)) ? PRODUCTS.find(p=>p.id==savedId) : PRODUCTS[0];

  // 5. Modal backdrop close
  [['modalOverlay', closeModal], ['underEditorOverlay', closeUnderEditor], ['chronoEditorOverlay', closeChronoEditor]]
    .forEach(([id, fn]) => document.getElementById(id).addEventListener('click', e => { if (e.target===e.currentTarget) fn(); }));

  // 6. Clock
  tick(); setInterval(tick, 1000);

  // 7. Render
  buildSelector();
  document.getElementById('productSel').value = currentProduct.id;
  renderAll();

  window.AthenaDump = () => console.table(Storage.dump());
  console.info('[Athena] Prêt.');
});
