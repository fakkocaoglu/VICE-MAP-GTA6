# Vice Map

**Site:** https://fakkocaoglu.github.io/VICE-MAP-GTA6/

GTA 6 oyuncuları için Türkçe, etkileşimli rehber: harita, görev akışı, son ağacı, hile kodları, kasa şifreleri, koleksiyon ve kupa takibi, karakterler, Türkçe görev özetleri, "Yanımda ne var?" ve rota planlayıcı.

Site düz dosyalardan oluşur, derleme gerekmez. Yerelde denemek için klasörde bir sunucu aç:

```bash
python3 -m http.server 8000
```

Sonra tarayıcıda `http://localhost:8000` adresine git.

## Dosyalar

- `index.html`: sayfalar, stil, kod ve rehber verisi
- `mekanlar.json`: mekân adları ve konumları
- `kartlar.json`: koleksiyon kartlarının yerleri
- `konteynerler.json`: SCOOP konteyneri ve sandıklarının yerleri
- `toplanabilir.json`: toplanabilirler, kasalar, zulalar ve sürpriz yumurtalar
- `rehber.json`: karakterler, çeteler, Türkçe görev özetleri, kupalar, alıcılar, sözlük, hatalar
- `harita/`: harita karoları
- `sw.js`, `manifest.webmanifest`: çevrimdışı kullanım ve ana ekrana ekleme
- `hileler/`, `kasa-sifreleri/` ve diğer sayfa klasörleri: `node araclar/sayfalar.js` ile veriden üretilir, elle düzenleme. Komut `sitemap.xml` dosyasını da yeniler.

## Kaynaklar ve lisans

- Harita: YANIS v18 topluluk haritası, [GTADB.org](https://map.gtadb.org) deposundan, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.tr). Kırpıldı, birleştirildi ve WebP olarak yeniden sıkıştırıldı.
- Konum verisi: GTADB.org ve katkıcıları, CC BY 4.0. Süzüldü ve sadeleştirildi.
- Kartlar, toplanabilirler, kasalar ve SCOOP konteynerleri: [Open GTA 6 Map](https://github.com/fbritoferreira/gta6) (fbritoferreira), CC BY 4.0. Koordinatlar bu haritaya çevrildi, açıklamalar kısaltılıp Türkçeye uyarlandı.

Bu bağımsız bir hayran projesidir. Rockstar Games veya Take-Two ile bağı yoktur; GTA adı ve oyun içeriği sahiplerine aittir. Bilgiler rehberlerden derlendi, oyun içinde denenmedi.
