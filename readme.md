# 🚀 My Start Page / Benim Başlangıç Sayfam (Custom New Tab)

> **[EN]** A minimalist, keyboard-friendly, and fully customizable Chrome New Tab extension.
>
> **[TR]** Minimalist, klavye dostu ve tamamen özelleştirilebilir bir Chrome Yeni Sekme eklentisi.

**[EN]** This project replaces the standard browser start page with an aesthetic interface containing weather, frequently used links, and quick keyboard shortcuts.

**[TR]** Bu proje, standart tarayıcı başlangıç sayfasını; hava durumu, sık kullanılan bağlantılar ve hızlı klavye kısayolları içeren estetik bir arayüzle değiştirir.

![Proje Önizlemesi](assets/preview.png)

## ✨ Features / Özellikler

**[EN]**
* **🌤 Live Weather:** Location-based, instant temperature and weather info (uses Open-Meteo API).
* **⌨️ Keyboard Shortcuts (Vim-like):** Press `Tab` to enable "Listening Mode" and press defined keys to warp to sites.
* **👋 Smart Greeting:** Personal greeting message changing by time of day (Good Morning, Good Afternoon, etc.).
* **🔍 Quick Search:** Quick Google search capability (or focus with `/` key).
* **📂 Grouped Links:** Links categorized as School, Social, and Tools.

**[TR]**
* **🌤 Canlı Hava Durumu:** Konum bazlı, anlık sıcaklık ve hava durumu bilgisi (Open-Meteo API kullanılır).
* **⌨️ Klavye Kısayolları (Vim-like):** `Tab` tuşuna basarak "Dinleme Modu"nu açın ve tanımlı harflere basarak sitelere ışınlanın.
* **👋 Akıllı Selamlama:** Günün saatine göre değişen kişisel karşılama mesajı (Günaydın, Tünaydın vb.).
* **🔍 Hızlı Arama:** Google üzerinde hızlı arama yapma imkanı (veya `/` tuşu ile odaklanma).
* **📂 Gruplandırılmış Linkler:** Okul, Sosyal ve Araçlar olarak kategorize edilmiş bağlantılar.

## 🛠️ Installation (Developer Mode) / Kurulum (Geliştirici Modu)

**[EN]** Since this extension is not published in the store, you need to install it as an "Unpacked Extension":
1.  Download this repo to your computer (Clone or Download ZIP).
2.  Open Google Chrome and type `chrome://extensions/` in the address bar.
3.  Toggle the **Developer Mode** switch in the top right corner.
4.  Click the **Load Unpacked** button that appears in the top left.
5.  Select the project folder you downloaded.
6.  Open a new tab and enjoy your personal page! 🎉

**[TR]** Bu eklenti mağazada yayınlanmadığı için "Paketlenmemiş Uzantı" olarak yüklemeniz gerekir:
1.  Bu repoyu bilgisayarınıza indirin (Clone veya Download ZIP).
2.  Google Chrome'u açın ve adres çubuğuna `chrome://extensions/` yazın.
3.  Sağ üst köşedeki **Geliştirici Modu (Developer Mode)** anahtarını açın.
4.  Sol üstte beliren **Paketlenmemiş öğe yükle (Load Unpacked)** butonuna tıklayın.
5.  İndirdiğiniz proje klasörünü seçin.
6.  Yeni bir sekme açın ve kişisel sayfanızın tadını çıkarın! 🎉

## ⚙️ Customization / Özelleştirme

**[EN]** The project is fully customizable. You can add your own links by editing the `script.js` file.

**[TR]** Proje tamamen kişiselleştirilebilir yapıdadır. `script.js` dosyasını düzenleyerek kendi bağlantılarınızı ekleyebilirsiniz.

### 1. Name & Location / İsim ve Lokasyon

**[EN]** You can change your name and coordinates for the weather from the top of the `script.js` file:

**[TR]** `script.js` dosyasının en üst kısmından isminizi ve hava durumu için koordinatlarınızı değiştirebilirsiniz:

```javascript
const NAME = "Kerem"; // Your Name / İsminiz
// Update latitude/longitude values in the Open-Meteo URL according to your city.
// Open-Meteo URL'sindeki latitude/longitude değerlerini kendi şehrinize göre güncelleyin.
const WEATHER_API_URL = "[https://api.open-meteo.com/v1/forecast?latitude=40.214&longitude=28.9157](https://api.open-meteo.com/v1/forecast?latitude=40.214&longitude=28.9157)...";
```
2. Links & Shortcuts / Bağlantılar ve Kısayollar
[EN] You can manage links within the `MASTER_MAP` array:

[TR] Linkleri `MASTER_MAP` dizisi içerisinden yönetebilirsiniz:

```javascript
const MASTER_MAP = [
  {
    groupName: "Okul & Eğitim",
    items: [
      { name: "BTÜ OBS", shortcutKey: "b", url: "[https://obs.btu.edu.tr](https://obs.btu.edu.tr)..." },
      // To add a new link:
      // Yeni link eklemek için:
      // { name: "Site Name", shortcutKey: "shortcut_key", url: "[https://site.com](https://site.com)" }
    ]
  },
  // ...
];
```

⌨️ Shortcut Usage / Kısayol Kullanımı
[EN] You don't need to use a mouse when the page opens:

Press the `Tab` key (Shortcut letters appear next to links).

Press the letter of the site you want to visit (e.g., `b` -> OBS, `g`  -> GitHub).

Press `/` to search and start typing.

[TR] Sayfa açıldığında fare kullanmanıza gerek yoktur:

`Tab` tuşuna basın (Linklerin yanında kısayol harfleri belirir).

Gitmek istediğiniz sitenin harfine basın (Örn: `b` -> OBS, `g` -> GitHub).

Arama yapmak için `/` tuşuna basın ve yazmaya başlayın.

📁 Project Structure / Proje Yapısı
```
.
├── assets/
│   ├── favicon.png
│   └── unnamed.jpg     # Background / Arkaplan
├── index.html          # Main View / Ana görünüm
├── style.css           # Design & Animations / Tasarım ve animasyonlar
├── script.js           # Logic, API & Shortcuts / Mantık, API ve Kısayol yönetimi
└── manifest.json       # Chrome Config (V3) / Chrome eklenti yapılandırması
```

🔗 Contact & Developer / İletişim & Geliştirici
[EN] This project was developed by Kerem Uysal.

[TR] Bu proje Kerem Uysal tarafından geliştirilmiştir.

Web: keremuysal.com

GitHub: @keremuysal

License/Lisans: KEREM UYSAL - KAPSAMLI YAZILIM LİSANS SÖZLEŞMESİ