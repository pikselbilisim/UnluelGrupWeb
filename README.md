# Ünlüel Grup Web Sitesi

[unluelgrup.com](https://unluelgrup.com) için statik web sitesi. Ünlüel Grup, Ostim / Ankara'da iş makinesi kovası, ripper, çatal ve link imalatı, bom ve kova tamiri ile seyyar borwerk hizmeti veren bir firmadır.

## Yapı

| Yol | İçerik |
|---|---|
| `index.html` | Anasayfa (slider, ürün grupları, seyyar borwerk) |
| `faaliyetlerimiz.html` | İmalat, tamir ve seyyar borwerk |
| `urunler.html` | Ürün grupları ve fotoğrafları |
| `makina-parkimiz.html` | Atölyedeki makinalar |
| `fotograflarimiz.html` | Süzülebilir fotoğraf galerisi ve videolar |
| `hakkimizda.html` | Firma bilgisi |
| `iletisim.html` | Adres, harita, WhatsApp teklif formu |
| `css/style.css` | Tüm stiller |
| `js/main.js` | Menü, slider, galeri, video ve form davranışları |
| `img/` | Logo, simgeler ve paylaşım görseli |
| `img/foto/` | Ürün fotoğrafları (WebP; `-k` ekli olanlar küçük boyut) |
| `video/` | Seyyar borwerk klipleri ve kapak görselleri |
| `sitemap.xml`, `robots.txt` | Arama motorları için |

Derleme adımı ya da bağımlılık yoktur. Dosyalar olduğu gibi sunucuya yüklenir.

## Yerelde açmak

`index.html` dosyasını tarayıcıda açmak yeterlidir. Yazı tipi (Google Fonts) ve harita için internet bağlantısı gerekir.

## Yayına alma

Depodaki dosyaların tamamı sunucunun kök dizinine yüklenir. Sunucuda `http://` ve `www.` adresleri `https://unluelgrup.com` adresine yönlendirilmelidir.

## Depoda olmayanlar

Firmadan gelen ham fotoğraf, video ve PDF dosyaları (`documents/`) ile sitede kullanılmayan görseller depoya eklenmez. Ayrıntılar `.gitignore` dosyasındadır.

---
Piksel Bilişim
