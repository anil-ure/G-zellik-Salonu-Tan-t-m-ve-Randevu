# Pudra Nail Atelier · Güzellik Salonu Tanıtım Sitesi

Protez tırnak ve güzellik salonları için hazırlanmış, **tek sayfalık, modern ve animasyonlu** tanıtım sitesi. Müşteri siteden hizmet, tarih ve saat seçer; randevu talebi hazır mesajla **WhatsApp** üzerinden salona iletilir.

🔗 **Canlı demo:** https://guzellik-salonu-demo.vercel.app

> "Pudra Nail Atelier" uydurma bir markadır. İsim, adres, fiyat, yorum ve görseller temsilidir (portfolyo / demo projesi).

<!-- Ekran görüntüsü eklemek için: resmi "docs/ekran-goruntusu.png" adıyla yükleyin ve alttaki satırın başındaki/sonundaki yorum işaretlerini silin -->
<!-- ![Site ekran görüntüsü](docs/ekran-goruntusu.png) -->

## Özellikler
- Hero, hizmetler ve fiyatlar, galeri, müşteri yorumları kaydırıcısı, SSS, iletişim ve harita bölümleri
- **WhatsApp randevu formu:** ad, hizmet, tarih ve saat seçimi
  - "Hazır mesaj" seçeneği seçilen hizmete göre mesajı otomatik oluşturur
  - "Kendim yazmak istiyorum" seçeneğiyle müşteri kendi mesajını yazar
- Kapalı günler ve geçmiş saatler otomatik olarak seçilemez
- Kaydırma animasyonları, mobil uyumlu (responsive) tasarım
- İsteğe bağlı kampanya bandı
- Kolay uyarlama: renkler CSS değişkenlerinde, ayarlar `script.js` başında

## Kullanılan teknolojiler
- HTML5, CSS3 (CSS değişkenleri, Grid, Flexbox, animasyonlar)
- Vanilla JavaScript (framework ve build adımı yok)
- SVG logo ve favicon
- Yayın: Vercel

## Proje yapısı
```
index.html    Sayfanın tüm içeriği
style.css     Tasarım (renkler en üstteki :root değişkenlerinde)
script.js     Animasyonlar, galeri, yorum kaydırıcı, randevu formu → WhatsApp
assets/       Logo ve favicon
KURULUM.md    Bir işletmeye uyarlama ve yayınlama rehberi
```

## Kendi bilgisayarınızda çalıştırma
Klasörü indirip `index.html` dosyasını tarayıcıda açmanız yeterli.

---

### English summary
A single-page, animated, mobile-friendly website template for nail & beauty salons. Visitors pick a service, date and time, and the booking request opens in WhatsApp with a pre-filled message. Built with plain HTML, CSS and JavaScript, no build step. Brand and content are fictional. **Live demo:** https://guzellik-salonu-demo.vercel.app
