# Görev Takip Uygulaması (React + Typescript)

## Amaç
Görev ekleme, tamamlama, silme, arama ve duruma göre filtreleme.
Her görevin kendi detay sayfası vardır.

## Kullanılan teknolojiler
- React
- TypeScript
- Vite
- React Router

## Sayfalar
| Adres | Sayfa |
|---|---|
| `/` | Görev listesi: form, arama, filtre ve görevler |
| `/gorev/:id` | Seçilen görevin detayı |
| Diğer adresler | "Sayfa bulunamadı" mesajı |

Var olmayan bir görev numarası yazılırsa detay sayfasında "Görev bulunamadı" mesajı çıkar.

## API
Görevler kendi API'mizden (`gorev-api`, `http://localhost:3000/gorevler`) gelir ve veritabanında saklanır.
Sayfa açılınca liste API'dan çekilir. Görev ekleme, tamamlama (`PATCH`) ve silme (`DELETE`) işlemleri de API üzerinden yapılır.
Sunucu ulaşılamazsa ya da hata dönerse mesaj ekranda gösterilir.
Veriyi değiştiren istekler (ekleme, güncelleme, silme) `x-api-key` başlığıyla API anahtarı gönderir. Anahtar `.env.local` dosyasından okunur.

## Dosya yapısı
- `src/pages/ListeSayfasi.tsx`: görev listesi sayfası
- `src/pages/DetaySayfasi.tsx`: görev detay sayfası
- `src/pages/BulunamadiSayfasi.tsx`: bilinmeyen adresler için sayfa
- `src/components/GorevFormu.tsx`: yeni görev ekler
- `src/components/GorevFiltresi.tsx`: arama ve durum filtresi
- `src/components/GorevListesi.tsx`: görevleri listeler
- `src/components/GorevKarti.tsx`: tek bir görevi gösterir, tamamlama ve silme işlemleri burada
- `src/App.tsx`: görev verisini tutar ve sayfa yönlendirmesini yapar
- `src/api.ts`: API ile konuşan fonksiyonlar (listele, ekle, güncelle, sil)

## Çalıştırma
Önce API çalışıyor olmalı: `gorev-api` klasöründe `npm run start:dev`. API'nın `.env` dosyasında `API_KEY` tanımlı olmalı (şablon: `gorev-api/.env.example`).

Sonra bu klasörde ayar dosyasını oluştur:
```
cp .env.example .env.local
```
`.env.local` içindeki `VITE_API_KEY` değerini `gorev-api/.env` içindeki `API_KEY` ile aynı yap. Bu dosya Git'e girmez, gizli tutulur.

Sonra:
```
npm install
npm run dev
```
Tarayıcıda `http://localhost:5173` adresini aç.