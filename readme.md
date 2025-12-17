# 🚀 Benim Başlangıç Sayfam (Custom New Tab)

> Minimalist, klavye dostu ve tamamen özelleştirilebilir bir Chrome Yeni Sekme eklentisi.

Bu proje, standart tarayıcı başlangıç sayfasını; hava durumu, sık kullanılan bağlantılar ve hızlı klavye kısayolları içeren estetik bir arayüzle değiştirir.

![Proje Önizlemesi](assets/preview.png)

## ✨ Özellikler

* **🌤 Canlı Hava Durumu:** Konum bazlı, anlık sıcaklık ve hava durumu bilgisi (Open-Meteo API kullanılır).
* **⌨️ Klavye Kısayolları (Vim-like):** `Tab` tuşuna basarak "Dinleme Modu"nu açın ve tanımlı harflere basarak sitelere ışınlanın.
* **👋 Akıllı Selamlama:** Günün saatine göre değişen kişisel karşılama mesajı (Günaydın, Tünaydın vb.).
* **🔍 Hızlı Arama:** Google üzerinde hızlı arama yapma imkanı (veya `/` tuşu ile odaklanma).
* **📂 Gruplandırılmış Linkler:** Okul, Sosyal ve Araçlar olarak kategorize edilmiş bağlantılar.

## 🛠️ Kurulum (Geliştirici Modu)

Bu eklenti mağazada yayınlanmadığı için "Paketlenmemiş Uzantı" olarak yüklemeniz gerekir:

1.  Bu repoyu bilgisayarınıza indirin (Clone veya Download ZIP).
2.  Google Chrome'u açın ve adres çubuğuna `chrome://extensions/` yazın.
3.  Sağ üst köşedeki **Geliştirici Modu (Developer Mode)** anahtarını açın.
4.  Sol üstte beliren **Paketlenmemiş öğe yükle (Load Unpacked)** butonuna tıklayın.
5.  İndirdiğiniz proje klasörünü seçin.
6.  Yeni bir sekme açın ve kişisel sayfanızın tadını çıkarın! 🎉

## ⚙️ Özelleştirme

Proje tamamen kişiselleştirilebilir yapıdadır. `script.js` dosyasını düzenleyerek kendi bağlantılarınızı ekleyebilirsiniz.

### 1. İsim ve Lokasyon
`script.js` dosyasının en üst kısmından isminizi ve hava durumu için koordinatlarınızı değiştirebilirsiniz:

```javascript
const NAME = "Kerem"; // İsminiz
// Open-Meteo URL'sindeki latitude/longitude değerlerini kendi şehrinize göre güncelleyin.
const WEATHER_API_URL = "[https://api.open-meteo.com/v1/forecast?latitude=40.214&longitude=28.9157](https://api.open-meteo.com/v1/forecast?latitude=40.214&longitude=28.9157)...";
```

2. Bağlantılar ve Kısayollar
Linkleri `MASTER_MAP` dizisi içerisinden yönetebilirsiniz:



```javascript
const MASTER_MAP = [
  {
    groupName: "Okul & Eğitim",
    items: [
      { name: "BTÜ OBS", shortcutKey: "b", url: "[https://obs.btu.edu.tr](https://obs.btu.edu.tr)..." },
      // Yeni link eklemek için:
      // { name: "Site Adı", shortcutKey: "kısayol_harfi", url: "[https://site.com](https://site.com)" }
    ]
  },
  // ...
];
```

⌨️ Kısayol Kullanımı
Sayfa açıldığında fare kullanmanıza gerek yoktur:
`Tab` tuşuna basın (Linklerin yanında kısayol harfleri belirir).
Gitmek istediğiniz sitenin harfine basın (Örn: `b` -> OBS, `g` -> GitHub).
Arama yapmak için `/` tuşuna basın ve yazmaya başlayın.


📁 Proje Yapısı
```
.
├── assets/
│   ├── favicon.png
│   └── unnamed.jpg (Arkaplan)
├── index.html      # Ana görünüm
├── style.css       # Tasarım ve animasyonlar
├── script.js       # Mantık, API ve Kısayol yönetimi
└── manifest.json   # Chrome eklenti yapılandırması (V3)
```

🔗 İletişim & Geliştirici
Bu proje Kerem Uysal tarafından geliştirilmiştir.
Web: keremuysal.com
GitHub: @keremuysal
Lisans: KEREM UYSAL - KAPSAMLI YAZILIM LİSANS SÖZLEŞMESİ