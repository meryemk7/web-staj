# Demo Notları (2-3 dakika)

**Özet:** Çok büyük görev numarasında çıkan 500 hatasını buldum, düzelttim ve testlerle doğruladım.

## Akış

### 1. Hata (30 sn)
- `HATA-RAPORU.md`'yi göster.
- `http://localhost:3000/gorevler/99999999999` adresi **500 Internal Server Error** veriyordu.
- Sebep: veritabanındaki `id` en fazla 2147483647 tutabiliyor. Sunucu kaydında `P2020` hatası vardı.
- Hata kullanıcıdan geliyordu ama sunucu hatası gibi görünüyordu.

### 2. Kırmızı test (30 sn)
- `gorevler.service.spec.ts`'te "sınırı aşan numara için NotFoundException fırlatır" testini göster.
- Düzeltmeden önce bu test **başarısız** olurdu. Böylece hatayı tekrar üretebiliyoruz.

### 3. Düzeltme (30 sn)
- `gorevler.service.ts`'te `birGetir`'in başındaki kontrolü göster:
  `if (id < 1 || id > EN_BUYUK_ID) throw new NotFoundException(...)`
- `guncelle` ve `sil` de `birGetir`'i çağırdığı için GET, PATCH ve DELETE üçü birden düzeldi.

### 4. Yeşil test (30 sn)
- Terminalde `npm test` çalıştır: **4 suite, 14 test geçti**.

### 5. Canlı doğrulama (30 sn)
- Aynı adresi tarayıcıda yeniden aç: artık **404 "Görev bulunamadı"**.
- `/gorevler/9999` ile aynı cevap, tutarlı.

## Etki
- Kullanıcı anlamlı bir hata mesajı görüyor.
- Sunucu kaydı kullanıcı hatalarıyla dolmuyor, gerçek hatalar daha kolay fark ediliyor.
- Üç endpoint (GET, PATCH, DELETE) tek yerden düzeldi.
- Test sayısı 12'den 14'e çıktı, hata geri gelirse test yakalar.

## Ek: güvenlik incelemesinde düzelttiklerimiz
- Veriyi değiştiren istekler artık API anahtarı istiyor (`401`).
- İstek sınırı: dakikada 60 (`429`).
- Sadece boşluktan oluşan başlık artık reddediliyor (`400`).
- `X-Powered-By` başlığı kapatıldı.