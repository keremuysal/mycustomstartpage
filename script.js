// --- Konfigürasyon ---
const NAME = "Kerem";
const SHORTCUT_STARTER = 'Tab'; // 'tab' yerine tuş ismi 'Tab' olarak kontrol edilir
const SHORTCUT_TIMEOUT = 1500;
const WELCOME_MESSAGES = ["geceler", "sabahlar", "öğleden sonraları", "akşamlar"];

const WEATHER_API_URL = "https://api.open-meteo.com/v1/forecast?latitude=40.214&longitude=28.9157&hourly=temperature_2m,apparent_temperature,dew_point_2m,relative_humidity_2m,precipitation_probability,precipitation&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,rain,showers,snowfall&timezone=auto";

// Link Verileri
const MASTER_MAP = [
  {
    groupName: "Okul & Eğitim",
    items: [
      { name: "BTÜ OBS", shortcutKey: "b", url: "https://obs.btu.edu.tr/oibs/login.aspx" },
      { name: "BTÜ e-Kampüs", shortcutKey: "e", url: "https://ekampus.btu.edu.tr/my/" },
      { name: "Veri Analizi OBS", shortcutKey: "v", url: "https://obs.verianaliziokulu.com/" }
    ]
  },
  {
    groupName: "Sosyal & Forum",
    items: [
      { name: "YouTube", shortcutKey: "y", url: "https://www.youtube.com" },
      { name: "X (Twitter)", shortcutKey: "x", url: "https://x.com" },
      { name: "DonanımHaber", shortcutKey: "d", url: "https://forum.donanimhaber.com/" }
    ]
  },
  {
    groupName: "Günlük & Araçlar",
    items: [
      { name: "Gmail", shortcutKey: "m", url: "https://mail.google.com/mail/u/0/" },
      { name: "Gemini", shortcutKey: "c", url: "https://gemini.google.com/" },
      { name: "GitHub", shortcutKey: "g", url: "https://github.com" }
    ]
  }
];

// --- Değişkenler ---
let isListening = false;
let listenTimeout = null;
let urlMap = {};

// DOM Elementleri
const welcomeString = document.getElementById('welcome-string');
const weatherWidget = document.getElementById('weather-widget');
const contentDiv = document.getElementById('content');
const searchInput = document.getElementById('search-input');

// --- Başlangıç Fonksiyonları ---

function init() {
    setupGreeting();
    renderGroups();
    fetchWeather();
    setupEventListeners();
}

// 1. Selamlama Mesajı
function setupGreeting() {
    let curHours = new Date().getHours();
    curHours = Math.floor(curHours / 6);
    if (curHours === 4) curHours = 3;
    welcomeString.textContent = `İyi ${WELCOME_MESSAGES[curHours]}, ${NAME}`;
}

// 2. Linkleri Ekrana Basma
function renderGroups() {
    MASTER_MAP.forEach(group => {
        // Grup Container
        const groupDiv = document.createElement('div');
        groupDiv.className = 'group';

        // Başlık
        const h1 = document.createElement('h1');
        h1.textContent = group.groupName;
        groupDiv.appendChild(h1);

        // Linkler
        group.items.forEach(item => {
            // URL Map'i doldur (Kısayollar için)
            urlMap[item.shortcutKey.toLowerCase()] = item.url;

            const p = document.createElement('p');
            
            // Link
            const a = document.createElement('a');
            a.href = item.url;
            a.textContent = item.name;

            // Kısayol İpucu (Shortcut Span)
            const span = document.createElement('span');
            span.className = 'shortcut';
            span.textContent = item.shortcutKey;

            p.appendChild(a);
            p.appendChild(span);
            groupDiv.appendChild(p);
        });

        contentDiv.appendChild(groupDiv);
    });
}

// 3. Hava Durumu
async function fetchWeather() {
    try {
        const response = await fetch(WEATHER_API_URL);
        const data = await response.json();
        renderWeather(data);
    } catch (err) {
        console.error("Hava durumu hatası:", err);
        weatherWidget.innerHTML = '<div class="weather-loading">Hata!</div>';
    }
}

function renderWeather(data) {
    if (!data || !data.current) return;

    const { temperature_2m, apparent_temperature, snowfall, rain, showers, precipitation } = data.current;
    const unit = data.current_units.temperature_2m;

    let condition = "Bulutlu ☁️";
    if (snowfall > 0) condition = "Karlı ❄️";
    else if (rain > 0 || showers > 0) condition = "Yağmurlu 🌧️";
    else if (precipitation === 0) condition = "Açık ☀️";

    weatherWidget.innerHTML = `
        <div class="weather-temp">${temperature_2m}${unit}</div>
        <div class="weather-details">
            <span>${condition}</span>
            <span style="margin-left: 10px;">(His: ${apparent_temperature}${unit})</span>
        </div>
    `;
}

// 4. Olay Dinleyicileri (Shortcuts & Search)
function setupEventListeners() {
    
    // Arama Kutusu Mantığı
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && searchInput.value.trim()) {
            window.location.href = `https://www.google.com/search?q=${encodeURIComponent(searchInput.value)}`;
        }
        // Escape ile odaktan çık
        if (e.key === 'Escape') {
            searchInput.blur();
        }
    });

    // Global Klavye Dinleyicisi
    document.addEventListener('keyup', (e) => {
        // Eğer arama kutusundaysak kısayolları çalıştırma (Sadece Escape hariç)
        if (document.activeElement === searchInput) return;

        const key = e.key.toLowerCase();

        // '/' tuşu ile aramaya odaklan
        if (key === '/') {
            e.preventDefault();
            searchInput.focus();
            return;
        }

        // Kısayol Modunu Başlat (Tab)
        if (e.key === SHORTCUT_STARTER) {
            startListening();
            return;
        }

        // Eğer dinleme modundaysak ve tuş tanımlıysa git
        if (isListening && urlMap.hasOwnProperty(key)) {
            window.location.href = urlMap[key];
        }
    });

    // '/' tuşunun varsayılanını engellemek için (Firefox vb. hızlı aramalar için)
    document.addEventListener('keydown', (e) => {
        if (e.key === '/' && document.activeElement !== searchInput) {
            e.preventDefault();
            searchInput.focus();
        }
    });
}

function startListening() {
    if (listenTimeout) clearTimeout(listenTimeout);

    isListening = true;
    updateShortcutVisuals(true);

    listenTimeout = setTimeout(() => {
        isListening = false;
        updateShortcutVisuals(false);
    }, SHORTCUT_TIMEOUT);
}

// Kısayol ipuçlarını göster/gizle
function updateShortcutVisuals(show) {
    const shortcuts = document.querySelectorAll('.shortcut');
    shortcuts.forEach(el => {
        if (show) {
            el.classList.add('listening');
        } else {
            el.classList.remove('listening');
        }
    });
}

// Uygulamayı Başlat
init();