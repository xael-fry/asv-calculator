/**
 * ============================================
 * CALCULATEUR DE RENDEMENT D'ASSURANCE ACTIONS
 * ============================================
 * 
 * Gestion multi-actions avec observations trimestrielles
 * Récupération automatique via API ou import CSV
 * 
 * @author Votre Nom
 * @version 1.0.0
 */

// ============================================
// VARIABLES GLOBALES
// ============================================

let actions = {};
let currentActionId = null;
let actionCounter = 0;

// Configuration des marchés
const MARKETS = {
    US: {
        name: 'États-Unis',
        currency: 'USD',
        symbol: '$',
        suffixes: [],
        timezone: 'America/New_York',
        exchanges: ['NYSE', 'NASDAQ']
    },
    PARIS: {
        name: 'Paris (Euronext)',
        currency: 'EUR',
        symbol: '€',
        suffixes: ['.PA'],
        timezone: 'Europe/Paris',
        exchanges: ['Euronext Paris']
    }
};

// Taux de change EUR/USD (à mettre à jour ou récupérer via API)
let exchangeRates = {
    'USD_TO_EUR': 0.92,
    'EUR_TO_USD': 1.09
};

// ============================================
// INITIALISATION
// ============================================

/**
 * Initialise l'application au chargement de la page
 */
window.onload = function() {
    addAction();
};

// ============================================
// GESTION DES ACTIONS
// ============================================

/**
 * Ajoute une nouvelle action au portefeuille
 */
function addAction() {
    actionCounter++;
    const actionId = `action-${actionCounter}`;
    
    actions[actionId] = {
        id: actionId,
        name: `Action ${actionCounter}`,
        symbol: '',
        market: 'US', // Par défaut US
        currency: 'USD',
        initialPrice: 100,
        observations: []
    };

    createActionTab(actionId);
    createActionContent(actionId);
    switchToAction(actionId);
    
    // Ajouter 4 observations par défaut (1 an)
    for (let i = 0; i < 4; i++) {
        addObservationToAction(actionId);
    }
}

/**
 * Crée l'onglet pour une action
 * @param {string} actionId - ID de l'action
 */
function createActionTab(actionId) {
    const tabsContainer = document.getElementById('actions-tabs');
    
    const tab = document.createElement('div');
    tab.className = 'action-tab';
    tab.id = `tab-${actionId}`;
    tab.onclick = () => switchToAction(actionId);
    
    tab.innerHTML = `
        <span class="tab-name">${actions[actionId].name}</span>
        ${Object.keys(actions).length > 1 ? `<button class="remove-action" onclick="event.stopPropagation(); removeAction('${actionId}')">×</button>` : ''}
    `;
    
    const addButton = document.getElementById('add-action-btn');
    if (addButton) {
        tabsContainer.insertBefore(tab, addButton);
    } else {
        tabsContainer.appendChild(tab);
        
        const addBtn = document.createElement('button');
        addBtn.className = 'btn-add-action';
        addBtn.id = 'add-action-btn';
        addBtn.textContent = '+ Ajouter une action';
        addBtn.onclick = addAction;
        tabsContainer.appendChild(addBtn);
    }
}

/**
 * Crée le contenu (formulaire) pour une action
 * @param {string} actionId - ID de l'action
 */
function createActionContent(actionId) {
    const contentContainer = document.getElementById('actions-content');
    
    const content = document.createElement('div');
    content.className = 'action-content';
    content.id = `content-${actionId}`;
    
    content.innerHTML = `
        <div class="section">
            <div class="section-title">Nom de l'action</div>
            <input type="text" class="action-name-input" id="name-${actionId}" 
                   value="${actions[actionId].name}" 
                   onchange="updateActionName('${actionId}', this.value)"
                   placeholder="Ex: Apple, Microsoft, LVMH...">
        </div>

        <div class="section">
            <div class="section-title">Marché et Symbole</div>
            
            <div class="input-group">
                <label for="market-${actionId}">Marché boursier</label>
                <select id="market-${actionId}" class="action-name-input" 
                        onchange="updateMarket('${actionId}', this.value)" style="margin: 0;">
                    <option value="US">🇺🇸 États-Unis (NASDAQ, NYSE) - USD</option>
                    <option value="PARIS">🇫🇷 Paris (Euronext) - EUR</option>
                </select>
            </div>

            <div class="info-box" id="market-info-${actionId}">
                💡 <strong>Marché sélectionné : États-Unis (USD)</strong><br>
                Exemples de symboles : AAPL (Apple), MSFT (Microsoft), GOOGL (Google), TSLA (Tesla)<br><br>
                <strong>3 façons de remplir les prix :</strong><br>
                1️⃣ <strong>API Automatique</strong> : Entrez le symbole et cliquez "Récupérer" (limité)<br>
                2️⃣ <strong>Import CSV</strong> : Téléchargez depuis <a href="https://finance.yahoo.com" target="_blank">Yahoo Finance</a><br>
                3️⃣ <strong>Manuel</strong> : Saisissez directement les prix
            </div>

            <div class="symbol-input-group">
                <input type="text" class="action-name-input" id="symbol-${actionId}" 
                       value="" 
                       placeholder="Ex: AAPL, MSFT, GOOGL"
                       style="margin: 0;"
                       onchange="updateSymbol('${actionId}', this.value)">
                <button class="btn-fetch" id="fetch-btn-${actionId}" onclick="fetchStockPrices('${actionId}')">
                    🔄 Récupérer les prix
                </button>
            </div>
            <div style="text-align: center; margin: 10px 0; color: #666;">ou</div>
            <div>
                <label for="csv-upload-${actionId}" class="btn-fetch" style="display: inline-block; text-align: center; cursor: pointer;">
                    📁 Importer un CSV
                </label>
                <input type="file" id="csv-upload-${actionId}" accept=".csv" 
                       style="display: none;" 
                       onchange="importCSV('${actionId}', event)">
            </div>
            <div class="success-message" id="success-${actionId}"></div>
        </div>

        <div class="section">
            <div class="section-title">Prix d'achat initial</div>
            <div class="input-group">
                <label for="initial-price-${actionId}">Prix d'achat de départ (<span id="currency-symbol-${actionId}">${MARKETS[actions[actionId].market].symbol}</span>)</label>
                <input type="number" id="initial-price-${actionId}" step="0.01" min="0" 
                       placeholder="Ex: 100.00" value="100"
                       onchange="updateInitialPrice('${actionId}', this.value)">
            </div>
        </div>

        <div class="section">
            <div class="section-title">Prix d'observation trimestriels</div>
            <div class="observations-container" id="observations-${actionId}">
                <!-- Les observations seront ajoutées dynamiquement -->
            </div>
            <button class="btn-add" onclick="addObservationToAction('${actionId}')">+ Ajouter une observation</button>
        </div>
    `;
    
    contentContainer.appendChild(content);
}

/**
 * Bascule vers une action spécifique
 * @param {string} actionId - ID de l'action
 */
function switchToAction(actionId) {
    currentActionId = actionId;
    
    // Mettre à jour les onglets
    document.querySelectorAll('.action-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.getElementById(`tab-${actionId}`).classList.add('active');
    
    // Mettre à jour les contenus
    document.querySelectorAll('.action-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(`content-${actionId}`).classList.add('active');
}

/**
 * Met à jour le nom d'une action
 * @param {string} actionId - ID de l'action
 * @param {string} name - Nouveau nom
 */
function updateActionName(actionId, name) {
    actions[actionId].name = name;
    document.querySelector(`#tab-${actionId} .tab-name`).textContent = name;
}

/**
 * Met à jour le marché d'une action
 * @param {string} actionId - ID de l'action
 * @param {string} market - Code du marché (US ou PARIS)
 */
function updateMarket(actionId, market) {
    actions[actionId].market = market;
    actions[actionId].currency = MARKETS[market].currency;
    
    // Mettre à jour le symbole de devise
    const currencySymbol = document.getElementById(`currency-symbol-${actionId}`);
    if (currencySymbol) {
        currencySymbol.textContent = MARKETS[market].symbol;
    }
    
    // Mettre à jour les informations du marché
    updateMarketInfo(actionId, market);
    
    // Mettre à jour le placeholder du symbole
    const symbolInput = document.getElementById(`symbol-${actionId}`);
    if (symbolInput) {
        if (market === 'PARIS') {
            symbolInput.placeholder = 'Ex: MC.PA, OR.PA, AI.PA';
        } else {
            symbolInput.placeholder = 'Ex: AAPL, MSFT, GOOGL';
        }
    }
}

/**
 * Met à jour les informations d'aide selon le marché sélectionné
 * @param {string} actionId - ID de l'action
 * @param {string} market - Code du marché
 */
function updateMarketInfo(actionId, market) {
    const infoBox = document.getElementById(`market-info-${actionId}`);
    if (!infoBox) return;
    
    const marketInfo = MARKETS[market];
    
    if (market === 'US') {
        infoBox.innerHTML = `
            💡 <strong>Marché sélectionné : ${marketInfo.name} (${marketInfo.currency})</strong><br>
            <strong>Exemples :</strong> AAPL (Apple), MSFT (Microsoft), GOOGL (Google), TSLA (Tesla), AMZN (Amazon)<br><br>
            <strong>3 façons de remplir les prix :</strong><br>
            1️⃣ <strong>API Automatique</strong> : Entrez le symbole et cliquez "Récupérer" (limité)<br>
            2️⃣ <strong>Import CSV</strong> : Téléchargez depuis <a href="https://finance.yahoo.com" target="_blank">Yahoo Finance</a><br>
            3️⃣ <strong>Manuel</strong> : Saisissez directement les prix
        `;
    } else if (market === 'PARIS') {
        infoBox.innerHTML = `
            💡 <strong>Marché sélectionné : ${marketInfo.name} (${marketInfo.currency})</strong><br>
            <strong>Format :</strong> Ajoutez .PA après le symbole (ex: MC.PA pour LVMH)<br>
            <strong>Exemples :</strong> MC.PA (LVMH), OR.PA (L'Oréal), AI.PA (Air Liquide), TTE.PA (TotalEnergies), SAN.PA (Sanofi)<br><br>
            <strong>3 façons de remplir les prix :</strong><br>
            1️⃣ <strong>API Automatique</strong> : Symbole avec .PA et cliquez "Récupérer" (limité)<br>
            2️⃣ <strong>Import CSV</strong> : Téléchargez depuis <a href="https://finance.yahoo.com" target="_blank">Yahoo Finance</a><br>
            3️⃣ <strong>Manuel</strong> : Saisissez directement les prix
        `;
    }
}

/**
 * Met à jour le symbole d'une action
 * @param {string} actionId - ID de l'action
 * @param {string} symbol - Symbole boursier
 */
function updateSymbol(actionId, symbol) {
    actions[actionId].symbol = symbol.trim().toUpperCase();
    
    // Auto-détection du marché basé sur le suffixe
    if (symbol.endsWith('.PA')) {
        const marketSelect = document.getElementById(`market-${actionId}`);
        if (marketSelect && marketSelect.value !== 'PARIS') {
            marketSelect.value = 'PARIS';
            updateMarket(actionId, 'PARIS');
        }
    }
}

/**
 * Met à jour le prix initial d'une action
 * @param {string} actionId - ID de l'action
 * @param {string} price - Prix initial
 */
function updateInitialPrice(actionId, price) {
    actions[actionId].initialPrice = parseFloat(price);
}

/**
 * Supprime une action du portefeuille
 * @param {string} actionId - ID de l'action à supprimer
 */
function removeAction(actionId) {
    if (Object.keys(actions).length <= 1) {
        showError('⚠️ Vous devez avoir au moins une action');
        return;
    }

    if (confirm(`Êtes-vous sûr de vouloir supprimer "${actions[actionId].name}" ?`)) {
        delete actions[actionId];
        document.getElementById(`tab-${actionId}`).remove();
        document.getElementById(`content-${actionId}`).remove();
        
        // Activer une autre action
        const firstActionId = Object.keys(actions)[0];
        switchToAction(firstActionId);
    }
}

// ============================================
// GESTION DES OBSERVATIONS
// ============================================

/**
 * Ajoute une observation à une action
 * @param {string} actionId - ID de l'action
 */
function addObservationToAction(actionId) {
    const action = actions[actionId];
    const obsCount = action.observations.length + 1;
    const obsId = `${actionId}-obs-${obsCount}`;
    
    const container = document.getElementById(`observations-${actionId}`);
    
    const row = document.createElement('div');
    row.className = 'observation-row';
    row.id = obsId;
    
    // Calculer la date (3 mois à partir d'aujourd'hui pour chaque observation)
    const date = new Date();
    date.setMonth(date.getMonth() + (obsCount * 3));
    const dateStr = date.toISOString().split('T')[0];
    
    row.innerHTML = `
        <div class="label">T${obsCount} (3 mois)</div>
        <div class="input-group" style="margin: 0;">
            <input type="date" id="date-${obsId}" value="${dateStr}">
        </div>
        <div class="input-group" style="margin: 0;">
            <input type="number" id="price-${obsId}" step="0.01" min="0" placeholder="Prix (€)">
        </div>
        <button class="btn-remove" onclick="removeObservation('${actionId}', '${obsId}')">✕</button>
    `;
    
    container.appendChild(row);
    action.observations.push(obsId);
}

/**
 * Supprime une observation
 * @param {string} actionId - ID de l'action
 * @param {string} obsId - ID de l'observation
 */
function removeObservation(actionId, obsId) {
    const row = document.getElementById(obsId);
    if (row) {
        row.remove();
        const action = actions[actionId];
        action.observations = action.observations.filter(id => id !== obsId);
    }
}

// ============================================
// RÉCUPÉRATION AUTOMATIQUE DES PRIX
// ============================================

/**
 * Récupère les prix de clôture via API
 * @param {string} actionId - ID de l'action
 */
async function fetchStockPrices(actionId) {
    const symbolInput = document.getElementById(`symbol-${actionId}`);
    const symbol = symbolInput.value.trim().toUpperCase();
    
    if (!symbol) {
        showError('⚠️ Veuillez entrer un symbole boursier');
        return;
    }

    const action = actions[actionId];
    if (action.observations.length === 0) {
        showError('⚠️ Veuillez d\'abord ajouter des dates d\'observation');
        return;
    }

    const fetchBtn = document.getElementById(`fetch-btn-${actionId}`);
    const originalText = fetchBtn.innerHTML;
    fetchBtn.disabled = true;
    fetchBtn.innerHTML = '<span class="loading"></span> Récupération...';

    try {
        const datesToFetch = [];
        action.observations.forEach(obsId => {
            const dateInput = document.getElementById(`date-${obsId}`);
            if (dateInput && dateInput.value) {
                datesToFetch.push({
                    obsId: obsId,
                    date: dateInput.value
                });
            }
        });

        let successCount = 0;
        let errorCount = 0;

        for (const item of datesToFetch) {
            try {
                const price = await fetchStockPriceForDate(symbol, item.date);
                
                if (price) {
                    const priceInput = document.getElementById(`price-${item.obsId}`);
                    if (priceInput) {
                        priceInput.value = price.toFixed(2);
                        successCount++;
                    }
                } else {
                    errorCount++;
                }
                
                await new Promise(resolve => setTimeout(resolve, 500));
                
            } catch (error) {
                console.error(`Erreur pour ${item.date}:`, error);
                errorCount++;
            }
        }

        if (successCount > 0) {
            showSuccess(actionId, `✅ ${successCount} prix récupéré${successCount > 1 ? 's' : ''} avec succès !`);
        }
        
        if (errorCount > 0) {
            showError(`⚠️ ${errorCount} prix non disponible${errorCount > 1 ? 's' : ''} - vérifiez les dates ou le symbole`);
        }

    } catch (error) {
        console.error('Erreur:', error);
        showError('❌ Erreur lors de la récupération des données. Vérifiez le symbole et réessayez.');
    } finally {
        fetchBtn.disabled = false;
        fetchBtn.innerHTML = originalText;
    }
}

/**
 * Récupère le prix de clôture pour une date donnée via API Alpha Vantage
 * @param {string} symbol - Symbole boursier
 * @param {string} date - Date au format YYYY-MM-DD
 * @returns {Promise<number|null>} Prix de clôture ou null
 */
async function fetchStockPriceForDate(symbol, date) {
    try {
        data = await fetchFromAlphaAvantageAPI(symbol, date);
        
        if(isNaN(data) || data == null ){
            data = await fetchFromYahooAPI(symbol, date);
        }
        if(isNaN(data) || data == null ){
            data = await fetchFromYfAPI(symbol, date);
        }
        if(isNaN(data) || data == null ){
            data = await fetchFromAlphaAvantageAPI(symbol, date);
        }
        if(isNaN(data) || data == null ){
            data = await fetchFromPolygonAPI(symbol, date);
        }

        return data;
           
    } catch (error) {
        console.error(`Erreur pour ${symbol} à ${date}:`, error);
        
        try {
            return await fetchFromPolygonAPI(symbol, date);
        } catch (e) {
            console.error('Fallback API échoué:', e);
            return null;
        }
    }
}

/**
 * Récupère le prix de clôture d'une action depuis Yahoo Finance
 * @param {string} symbol - Symbole boursier (ex: AAPL, MSFT, MC.PA)
 * @param {string} date - Date au format YYYY-MM-DD
 * @returns {Promise<number|null>} Prix de clôture ou null
 */
async function fetchFromYahooAPI(symbol, date) {
    try {
        // Convertir la date en timestamps Unix
        const targetDate = new Date(date);
        const period1 = Math.floor(targetDate.getTime() / 1000) - 86400; // 1 jour avant
        const period2 = Math.floor(targetDate.getTime() / 1000) + 86400; // 1 jour après
        
        // URL de l'API Yahoo Finance v8
                // Utiliser un proxy CORS public
        const proxyUrl = 'https://api.allorigins.win/raw?url=';
        const yahooUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?period1=${period1}&period2=${period2}&interval=1d`;
        const url = proxyUrl + encodeURIComponent(yahooUrl);
           
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
        });
        
        if (!response.ok) {
            console.error(`Erreur HTTP: ${response.status}`);
            return null;
        }
        
        const data = await response.json();
        
        // Vérifier si les données sont présentes
        if (!data.chart || !data.chart.result || data.chart.result.length === 0) {
            console.error('Aucune donnée disponible');
            return null;
        }
        
        const result = data.chart.result[0];
        
        // Extraire les prix de clôture
        const closePrices = result.indicators.quote[0].close;
        const timestamps = result.timestamp;
        
        if (!closePrices || closePrices.length === 0) {
            console.error('Aucun prix de clôture trouvé');
            return null;
        }
        
        // Trouver le prix le plus proche de la date demandée
        const targetTimestamp = Math.floor(targetDate.getTime() / 1000);
        let closestIndex = 0;
        let minDiff = Math.abs(timestamps[0] - targetTimestamp);
        
        for (let i = 1; i < timestamps.length; i++) {
            const diff = Math.abs(timestamps[i] - targetTimestamp);
            if (diff < minDiff) {
                minDiff = diff;
                closestIndex = i;
            }
        }
        
        const closePrice = closePrices[closestIndex];
        
        if (closePrice === null || closePrice === undefined) {
            console.error('Prix de clôture null');
            return null;
        }
        
        console.log(`Prix trouvé pour ${symbol} le ${date}: ${closePrice}`);
        return closePrice;
        
    } catch (error) {
        console.error(`Erreur pour ${symbol} à ${date}:`, error);
        return null;
    }
}

/**
 * Récupère le prix de clôture d'une action depuis Yahoo Finance
 * @param {string} symbol - Symbole boursier (ex: AAPL, MSFT, MC.PA)
 * @param {string} date - Date au format YYYY-MM-DD
 * @returns {Promise<number|null>} Prix de clôture ou null
 */
async function fetchFromYfAPI(symbol, date) {
    try {
        // API publique basée sur yfinance
        const url = `https://yfapi.net/v6/finance/quote?region=US&lang=en&symbols=${symbol}`;
        
        const response = await fetch(url, {
            headers: {
                'x-api-key': 'VOTRE_CLE_API' // Obtenez une clé sur rapidapi.com
            }
        });
        
        const data = await response.json();
        
        if (data.quoteResponse && data.quoteResponse.result.length > 0) {
            return data.quoteResponse.result[0].regularMarketPrice;
        }
        
        return null;
        
    } catch (error) {
        console.error('Erreur:', error);
        return null;
    }
}

/**
 * API alternative alphavantage.co
 * @param {string} symbol - Symbole boursier
 * @param {string} date - Date au format YYYY-MM-DD
 * @returns {Promise<number|null>} Prix de clôture ou null
 */
async function fetchFromAlphaAvantageAPI(symbol, date) {
    const API_KEY = 'Z34O3KCB7X8NX07I'; //'demo'; // Clé démo - limitée à certains symboles
    
    try {
        const targetDate = new Date(date);
        const url = `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${API_KEY}&outputsize=compact`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            console.error('Erreur HTTP:', response.status);
            return null;
        }
        
        const data = await response.json();
        
        if (data['Error Message']) {
            console.error('Erreur API:', data['Error Message']);
            return null;
        }
        
        if (data['Note']) {
            console.warn('Limite API atteinte:', data['Note']);
            return null;
        }
        
        const timeSeries = data['Time Series (Daily)'];
        
        if (!timeSeries) {
            console.error('Pas de données disponibles');
            return null;
        }
        
        const dateStr = date;
        
        // Essayer la date exacte
        if (timeSeries[dateStr]) {
            const closePrice = parseFloat(timeSeries[dateStr]['4. close']);
            return closePrice;
        }
        
        // Sinon, chercher la date la plus proche
        const dates = Object.keys(timeSeries).sort().reverse();
        const targetTimestamp = targetDate.getTime();
        
        let closestDate = null;
        let minDiff = Infinity;
        
        for (const d of dates) {
            const currentDate = new Date(d);
            const diff = Math.abs(currentDate.getTime() - targetTimestamp);
            
            if (diff < 7 * 24 * 60 * 60 * 1000 && diff < minDiff) {
                minDiff = diff;
                closestDate = d;
            }
        }
        
        if (closestDate && timeSeries[closestDate]) {
            const closePrice = parseFloat(timeSeries[closestDate]['4. close']);
            console.log(`Date demandée: ${dateStr}, date trouvée: ${closestDate}`);
            return closePrice;
        }
        
        return null;
        
    } catch (error) {
        console.error(`Erreur pour ${symbol} à ${date}:`, error);
        
        try {
            return await fetchFromPolygonAPI(symbol, date);
        } catch (e) {
            console.error('Fallback API échoué:', e);
            return null;
        }
    }
}

/**
 * API alternative Polygon.io
 * @param {string} symbol - Symbole boursier
 * @param {string} date - Date au format YYYY-MM-DD
 * @returns {Promise<number|null>} Prix de clôture ou null
 */
async function fetchFromPolygonAPI(symbol, date) {
    try {
        const url = `https://api.polygon.io/v1/open-close/${symbol}/${date}?adjusted=true&apiKey=demo`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            return null;
        }
        
        const data = await response.json();
        
        if (data.close) {
            return data.close;
        }
        
        return null;
    } catch (error) {
        console.error('Polygon API error:', error);
        return null;
    }
}

// ============================================
// IMPORT CSV
// ============================================

/**
 * Importe les prix depuis un fichier CSV
 * @param {string} actionId - ID de l'action
 * @param {Event} event - Événement de changement de fichier
 */
function importCSV(actionId, event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    
    reader.onload = function(e) {
        try {
            const text = e.target.result;
            const lines = text.split('\n');
            
            let successCount = 0;
            
            for (let i = 1; i < lines.length; i++) {
                const line = lines[i].trim();
                if (!line) continue;
                
                const parts = line.split(/[,;]/);
                if (parts.length >= 2) {
                    const date = parts[0].trim();
                    const price = parseFloat(parts[1].trim());
                    
                    if (date && !isNaN(price)) {
                        const action = actions[actionId];
                        for (const obsId of action.observations) {
                            const dateInput = document.getElementById(`date-${obsId}`);
                            if (dateInput && dateInput.value === date) {
                                const priceInput = document.getElementById(`price-${obsId}`);
                                if (priceInput) {
                                    priceInput.value = price.toFixed(2);
                                    successCount++;
                                }
                            }
                        }
                    }
                }
            }
            
            if (successCount > 0) {
                showSuccess(actionId, `✅ ${successCount} prix importé${successCount > 1 ? 's' : ''} avec succès !`);
            } else {
                showError('⚠️ Aucune correspondance trouvée. Vérifiez le format du CSV (Date,Prix)');
            }
            
        } catch (error) {
            console.error('Erreur import CSV:', error);
            showError('❌ Erreur lors de la lecture du fichier CSV');
        }
    };
    
    reader.readAsText(file);
}

// ============================================
// CALCULS DE RENDEMENT
// ============================================

/**
 * Calcule le rendement de toutes les actions
 */
function calculateAll() {
    const allResults = {};
    let hasValidData = false;
    let totalAvgReturn = 0;
    let totalActions = 0;
    let totalObservations = 0;

    for (const [actionId, action] of Object.entries(actions)) {
        const result = calculateAction(actionId);
        if (result) {
            allResults[actionId] = result;
            hasValidData = true;
            totalAvgReturn += result.avgReturn;
            totalActions++;
            totalObservations += result.observations.length;
        }
    }

    if (!hasValidData) {
        showError('⚠️ Veuillez remplir au moins une action avec des observations valides');
        return;
    }

    const portfolioAvgReturn = totalAvgReturn / totalActions;

    displayAllResults(allResults, portfolioAvgReturn, totalActions, totalObservations);
}

/**
 * Calcule le rendement d'une action
 * @param {string} actionId - ID de l'action
 * @returns {Object|null} Résultats du calcul ou null
 */
function calculateAction(actionId) {
    const action = actions[actionId];
    
    const initialPriceInput = document.getElementById(`initial-price-${actionId}`);
    const initialPrice = parseFloat(initialPriceInput.value);
    
    if (!initialPrice || initialPrice <= 0) {
        return null;
    }

    const observations = [];
    
    action.observations.forEach((obsId, index) => {
        const dateInput = document.getElementById(`date-${obsId}`);
        const priceInput = document.getElementById(`price-${obsId}`);
        
        if (dateInput && priceInput && priceInput.value) {
            const price = parseFloat(priceInput.value);
            if (price > 0) {
                observations.push({
                    date: dateInput.value,
                    price: price,
                    quarter: index + 1
                });
            }
        }
    });

    if (observations.length === 0) {
        return null;
    }

    observations.sort((a, b) => new Date(a.date) - new Date(b.date));

    let totalReturn = 0;
    const details = [];

    observations.forEach(obs => {
        const variation = obs.price - initialPrice;
        const returnPercent = ((obs.price - initialPrice) / initialPrice) * 100;
        
        totalReturn += returnPercent;
        
        details.push({
            date: obs.date,
            price: obs.price,
            variation: variation,
            returnPercent: returnPercent
        });
    });

    const avgReturn = totalReturn / observations.length;
    const totalGain = (avgReturn / 100) * initialPrice;

    return {
        actionName: action.name,
        initialPrice: initialPrice,
        avgReturn: avgReturn,
        totalGain: totalGain,
        observations: details
    };
}

// ============================================
// AFFICHAGE DES RÉSULTATS
// ============================================

/**
 * Affiche tous les résultats
 * @param {Object} allResults - Résultats de toutes les actions
 * @param {number} portfolioAvgReturn - Rendement moyen du portefeuille
 * @param {number} totalActions - Nombre d'actions
 * @param {number} totalObservations - Nombre total d'observations
 */
function displayAllResults(allResults, portfolioAvgReturn, totalActions, totalObservations) {
    // Résumé du portefeuille
    if (totalActions > 1) {
        document.getElementById('portfolio-summary').style.display = 'block';
        
        const portfolioReturnEl = document.getElementById('portfolio-avg-return');
        portfolioReturnEl.textContent = portfolioAvgReturn.toFixed(2) + '%';
        
        document.getElementById('portfolio-action-count').textContent = totalActions;
        document.getElementById('portfolio-obs-count').textContent = totalObservations;
    } else {
        document.getElementById('portfolio-summary').style.display = 'none';
    }

    const container = document.getElementById('all-results-container');
    container.innerHTML = '';

    for (const [actionId, result] of Object.entries(allResults)) {
        const action = actions[actionId];
        const currencySymbol = MARKETS[action.market].symbol;
        const marketFlag = action.market === 'US' ? '🇺🇸' : '🇫🇷';
        
        const actionResult = document.createElement('div');
        actionResult.style.marginBottom = '40px';
        
        actionResult.innerHTML = `
            <h3 style="color: #667eea; margin-bottom: 20px; font-size: 1.3em;">
                📊 ${result.actionName} ${marketFlag} ${action.currency}
            </h3>
            
            <div class="result-grid">
                <div class="result-card">
                    <div class="label">Prix Initial</div>
                    <div class="value">${result.initialPrice.toFixed(2)} ${currencySymbol}</div>
                </div>
                <div class="result-card">
                    <div class="label">Rendement Moyen</div>
                    <div class="value ${result.avgReturn >= 0 ? 'positive' : 'negative'}">
                        ${result.avgReturn.toFixed(2)}%
                    </div>
                </div>
                <div class="result-card">
                    <div class="label">Gain/Perte Total</div>
                    <div class="value ${result.totalGain >= 0 ? 'positive' : 'negative'}">
                        ${result.totalGain >= 0 ? '+' : ''}${result.totalGain.toFixed(2)} ${currencySymbol}
                    </div>
                </div>
                <div class="result-card">
                    <div class="label">Observations</div>
                    <div class="value">${result.observations.length}</div>
                </div>
            </div>

            <div class="details-table" style="margin-top: 20px;">
                <table>
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Prix observé (${currencySymbol})</th>
                            <th>Variation (${currencySymbol})</th>
                            <th>Rendement (%)</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${result.observations.map(detail => {
                            const dateFormatted = new Date(detail.date).toLocaleDateString('fr-FR', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            });
                            
                            const variationClass = detail.variation >= 0 ? 'gain' : 'loss';
                            const returnClass = detail.returnPercent >= 0 ? 'gain' : 'loss';
                            
                            return `
                                <tr>
                                    <td>${dateFormatted}</td>
                                    <td>${detail.price.toFixed(2)} ${currencySymbol}</td>
                                    <td class="${variationClass}">
                                        ${detail.variation >= 0 ? '+' : ''}${detail.variation.toFixed(2)} ${currencySymbol}
                                    </td>
                                    <td class="${returnClass}">
                                        ${detail.returnPercent >= 0 ? '+' : ''}${detail.returnPercent.toFixed(2)}%
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        `;
        
        container.appendChild(actionResult);
    }

    document.getElementById('results').classList.add('show');
    document.getElementById('results').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ============================================
// UTILITAIRES
// ============================================

/**
 * Affiche un message d'erreur
 * @param {string} message - Message à afficher
 */
function showError(message) {
    const errorDiv = document.getElementById('error');
    errorDiv.textContent = message;
    errorDiv.classList.add('show');
    setTimeout(() => {
        errorDiv.classList.remove('show');
    }, 5000);
}

/**
 * Affiche un message de succès
 * @param {string} actionId - ID de l'action
 * @param {string} message - Message à afficher
 */
function showSuccess(actionId, message) {
    const successDiv = document.getElementById(`success-${actionId}`);
    successDiv.textContent = message;
    successDiv.classList.add('show');
    setTimeout(() => {
        successDiv.classList.remove('show');
    }, 5000);
}
