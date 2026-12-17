# Pudra Nail Atelier — Tanıtım Sitesi (Taslak)

Protez tırnak odaklı güzellik salonları için hazırlanmış, tek sayfalık, WhatsApp randevulu tanıtım şablonu.
**Tüm isim, adres, fiyat, yorum ve görseller temsilidir.** İşletme sahibi siteyi almak isterse kendi bilgileri ve fotoğraflarıyla doldurulacaktır.

## Dosyalar
```
index.html      → Sayfanın tüm içeriği (metinler, fiyatlar, SSS, yorumlar)
style.css       → Tasarım (renkler en üstteki :root değişkenlerinde)
script.js       → Animasyonlar, galeri, yorum kaydırıcı, randevu formu → WhatsApp
assets/         → Logo ve favicon (SVG)
```
Derleme (build) adımı yok; düz HTML/CSS/JS.

## Vercel'e ücretsiz yayınlama
1. https://vercel.com adresinde ücretsiz hesap açın.
2. **Add New → Project** ekranında klasörü sürükleyip bırakın (veya `npx vercel` komutu ile bu klasörden yayınlayın).
3. Framework olarak **Other** seçili kalsın, Build Command boş bırakılsın.
4. Birkaç saniye içinde `xxxx.vercel.app` adresiniz hazır olur.

## Bir işletmeye uyarlarken değiştirilecekler
| Ne | Nerede |
|---|---|
| WhatsApp numarası | `script.js` → `WA_NUMBER` (ülke koduyla, örn. `905xxxxxxxxx`) ve `index.html` içindeki `wa.me/905393688954` bağlantıları |
| Salon adı | `index.html` (başlık, logo metni, footer) ve `script.js` → `SALON_NAME` |
| Çalışma saatleri / kapalı gün | `script.js` → `OPEN_HOUR`, `CLOSE_HOUR`, `CLOSED_DAYS` + `index.html` İletişim bölümü |
| Adres ve harita | `index.html` → İletişim bölümü; haritadaki `iframe` adresindeki `q=` kısmına yeni adresi yazın |
| Fiyatlar ve hizmetler | `index.html` → Hizmetler bölümü; randevu formundaki hizmet listesi (`#fService`) |
| Fotoğraflar | `index.html` içindeki `images.unsplash.com` bağlantılarını işletmenin fotoğraflarıyla değiştirin (örn. `assets/foto1.jpg`) |
| Instagram | `index.html` → `social is-disabled` olan bağlantının `href`'ine profil adresini yazıp `is-disabled` sınıfını kaldırın |
| Renkler | `style.css` → `:root` değişkenleri |
| Demo uyarı bandı | Gerçek yayında `index.html`'deki `demo-bar` bloğunu ve footer'daki `footer__demo` satırını silin |

## İsteğe bağlı eklenti: Kampanya bandı
İşletme isterse sayfanın en üstüne bir kampanya/indirim duyurusu eklenebilir.
`index.html` içinde **KAMPANYA BANDI (İSTEĞE BAĞLI EKLENTİ)** yorumunu bulun, yorum işaretlerini (`<!--` ve `-->`) kaldırın ve metni düzenleyin. Tasarımı `style.css` içinde `.promo-bar` olarak hazırdır.

## Randevu formu nasıl çalışır?
- Müşteri ad, hizmet, tarih ve saat seçer.
- **Hazır mesaj** seçiliyse mesaj, seçilen hizmete göre otomatik oluşturulur.
- **Kendim yazmak istiyorum** seçiliyse müşteri kendi mesajını yazar; randevu bilgileri mesajın altına eklenir.
- “WhatsApp ile Gönder” butonu, mesaj hazır dolu şekilde WhatsApp'ı açar. Mesaj müşteri göndermeden iletilmez.
- Pazar günleri kapalı gösterilir; bugün seçilirse geçmiş saatler listelenmez.

## Görsel kaynağı
Taslaktaki fotoğraflar Unsplash'ten bağlantı olarak çekilmektedir ve yalnızca temsilidir.
