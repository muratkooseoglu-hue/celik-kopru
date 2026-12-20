# Çelik Köprü: Komutan

Tarayıcıda çalışan 3B bir "kapı seçme" oyunu. Köprüde ilerleyen ordunu sağa sola sürüklüyorsun, önüne çıkan iki duvardan işlemin sonucu büyük olanı seçiyorsun. Doğru seçim ordunu büyütüyor ve seriyi artırıyor; yanlış duvar askerleri götürüyor. Sonunda kafesteki kahramanı kurtarıp kaleyi ve boss'u devirmen gerekiyor.

- Oyna: https://muratkooseoglu-hue.github.io/celik-kopru/

## Neler var?

- 12 bölüm + "Sonsuz Köprü" modu
- Toplama, çarpma, bölme ve çıkarma işlemli duvarlar; işlem önceliği var (3+2×5 = 13)
- Altın, kalkan ve bomba taşıyan özel duvarlar; seri (combo) sistemi
- Köprüde toplanan altın şeridi, kırmızı ışıklı mayınlar
- Doldurup **Boşluk** ile kullandığın hava desteği
- Altınla alınan kalıcı mağaza yükseltmeleri
- Kahramanı kurtarınca gelen güç sandığı, ayrıca ara boss'lar ve final boss
- Dört kalite seviyesi; telefon ve bilgisayarda çalışır

## Kontroller

| Tuş / hareket | İş |
| --- | --- |
| Sürükle veya A / D | Ordunu yönlendir |
| Boşluk | Hava desteği |
| I | İpucu |
| P | Duraklat |
| C | Kamerayı değiştir |
| M | Ses aç / kapat |
| R | Bölümü yeniden başlat |
| H | Arayüzü gizle |
| Q | Kalite |

## Çalıştırma

Bağımlılık yok, derleme yok. Kök klasörde:

```bash
node server.mjs   # http://127.0.0.1:5180
```

İstersen `index.html` dosyasını herhangi bir statik sunucuyla da açabilirsin. Three.js `vendor/` klasöründe duruyor, yani internet olmadan da çalışır.

## Dosyalar

- `index.html` – ekran düzeni, menü ve stiller
- `src/main.js` – oyun döngüsü, girişler, kamera
- `src/gateplan.js`, `src/levels.js`, `src/levels-extra.js`, `src/endless.js` – bölümler ve kapı planları
- `src/world.js`, `src/units.js`, `src/missile.js`, `src/powers.js`, `src/meta.js` – dünya, askerler, mermiler, güçler ve kayıt
- `src/audio.js` – Web Audio ile üretilen sesler
- `vendor/` – Three.js ve kullandığım eklentiler

## Lisans

MIT. Ayrıntılar için [LICENSE](./LICENSE) dosyasına bakabilirsin.
