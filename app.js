// CONFIGURACIÓN INICIAL
const API_KEY = '8a0dffc79e6de75e9a1afb8a'; // Consigue una gratis en exchangerate-api.com
const BASE_URL = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/DOP`;

const currencyGrid = document.getElementById('currencyGrid');
const amountInput = document.getElementById('amount');
const targetCurrency = document.getElementById('targetCurrency');
const resultText = document.createElement('p'); // Para mostrar el resultado del cálculo

// Lista de las 12 monedas a mostrar
const selectedCurrencies = ['USD', 'EUR', 'GBP', 'CAD', 'CHF', 'JPY', 'BRL', 'MXN', 'CNY', 'RUB', 'COP', 'VEF'];

// 1. OBTENER DATOS DE LA API
async function fetchExchangeRates() {
    try {
        const response = await fetch(BASE_URL);
        const data = await response.json();
        
        if (data.result === "success") {
            renderCards(data.conversion_rates);
            setupCalculator(data.conversion_rates);
        }
    } catch (error) {
        console.error("Error conectando con la Matrix:", error);
        currencyGrid.innerHTML = `<p class="text-magenta-500">Error al cargar datos del sistema...</p>`;
    }
}

// 2. RENDERIZAR TARJETAS NEÓN (12 Monedas)
function renderCards(rates) {
    currencyGrid.innerHTML = ''; // Limpiar grid

    selectedCurrencies.forEach(code => {
        // La API nos da 1 DOP = X Moneda extranjera. 
        // Para obtener 1 Moneda = X DOP, hacemos: 1 / tasa
        const rateToDOP = (1 / rates[code]).toFixed(2);
        
        const card = document.createElement('div');
        card.className = 'cyber-card rounded-lg p-4 text-center animate-pulse-slow';
        card.innerHTML = `
            <img src="https://www.countryflagicons.com/FLAT/64/${code.substring(0,2)}.png" 
                 alt="${code}" class="w-12 h-12 mx-auto mb-3 rounded-full border border-cyan-500">
            <h3 class="font-bold text-cyan-400 text-lg">${code}</h3>
            <p class="text-2xl text-white font-mono">$${rateToDOP}</p>
            <span class="text-xs text-gray-500 uppercase tracking-tighter">Pesos por unidad</span>
        `;
        currencyGrid.appendChild(card);
    });
}

// 3. LÓGICA DEL CALCULADOR MAESTRO
function setupCalculator(rates) {
    const btn = document.getElementById('calcBtn');
    const display = document.getElementById('resultDisplay'); // Usamos el ID del título
    
    targetCurrency.innerHTML = selectedCurrencies.map(c => 
        `<option value="${c}">${c} - Divisa Extranjera</option>`
    ).join('');

    btn.onclick = () => {
        const amount = amountInput.value;
        const currency = targetCurrency.value;
        
        if (amount > 0) {
            // Cálculo: Monto / (Tasa de la moneda respecto al DOP)
            // La API v6 entrega cuánto equivale 1 DOP en la otra moneda
            const result = (amount * rates[currency]).toFixed(2);
            
            // Cambiamos el título por el resultado con efecto neón
            display.innerHTML = `<span class="text-white animate-pulse">${amount} DOP = </span> <span class="text-cyan-400">${result} ${currency}</span>`;
            
            btn.classList.add('bg-white');
            setTimeout(() => btn.classList.remove('bg-white'), 200);
        } else {
            alert("Sincronización fallida: Ingresa un monto válido.");
        }
    };
}

// 4. INICIALIZAR APEXCHARTS CON DATOS SIMULADOS (6 MESES)
function initChart() {
    const options = {
        series: [{
            name: 'Dólar (USD)',
            data: [56.20, 56.85, 57.40, 58.10, 58.90, 59.35] // Simulación de tendencia
        }],
        chart: {
            type: 'area',
            height: 300,
            toolbar: { show: false },
            background: 'transparent'
        },
        colors: ['#00fbff'],
        fill: {
            type: 'gradient',
            gradient: { shadeIntensity: 1, opacityFrom: 0.7, opacityTo: 0.2 }
        },
        dataLabels: { enabled: false },
        stroke: { curve: 'smooth', width: 3 },
        xaxis: {
            categories: ['Nov', 'Dic', 'Ene', 'Feb', 'Mar', 'Abr'],
            labels: { style: { colors: '#00fbff' } }
        },
        yaxis: {
            labels: { style: { colors: '#ff00ff' } }
        },
        grid: { borderColor: '#111' },
        theme: { mode: 'dark' }
    };

    const chart = new ApexCharts(document.querySelector("#chart"), options);
    chart.render();
}

// EJECUCIÓN
fetchExchangeRates();
initChart();