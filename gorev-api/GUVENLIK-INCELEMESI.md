# Güvenlik İncelemesi

Bu belge, Görev API'sinin (`gorev-api`) üç güvenlik alanındaki durumunu inceler: gizli ayarların saklanması, kullanıcıdan gelen verinin kontrolü ve erişim kontrolü. Her bulgu için ne kontrol edildiği, ne bulunduğu, riski, önerilen düzeltme ve düzeltmenin durumu kaydedilir. İyi çıkan kontroller de yazılır, böylece neye bakıldığı belli olur.

**Risk seviyeleri:**

| Seviye | Anlamı |
|---|---|
| Yüksek | Biri veriyi silebilir ya da çalabilir, hemen düzeltilmeli |
| Orta | Kötüye kullanılabilir ama etkisi sınırlı |
| Düşük | Küçük pürüz, ileride düzeltilebilir |

## 1. Gizli ayarlar

| No | Ne kontrol edildi | Bulgu | Risk | Düzeltme | Durum |
|---|---|---|---|---|---|
| G1 | `.env` Git'e girmiş mi, hiç girmiş mi? | `git ls-files` ve `git log --all` çıktıları boş, dosya hiç eklenmemiş | - | - | Sorun yok |
| G2 | `.env` ignore listesinde mi? | `git check-ignore` çıktısı `.gitignore` içindeki `.env` satırını gösteriyor | - | - | Sorun yok |
| G3 | Kodda parola ya da bağlantı adresi sabit yazılmış mı? | `git grep` ile `src` klasörlerinde arandı, eşleşme çıkmadı | - | - | Sorun yok |
| G4 | `.env.example` var mı? | Sadece `.env` var, `.env.example` yok. Projeyi indiren kişi gerekli ayarları göremiyor | Düşük | `gorev-api/.env.example` eklendi (değerler boş) | DONE |
| G5 | Kodda sabit yazılmış adres var mı? | `main.ts` içinde CORS adresi, `gun-14/src/api.ts` içinde API adresi sabit yazılı | Düşük | CORS adresi `FRONTEND_URL`'den, API adresi `VITE_API_URL`'den okunuyor (yedek değerlerle) | DONE |

## 2. Kullanıcı girdileri

| No | Ne kontrol edildi | Bulgu | Risk | Düzeltme | Durum |
|---|---|---|---|---|---|
| K1 | Boşluktan oluşan başlık | API `201` ile kabul etti, başlığı sadece boşluk olan görev oluştu. Arayüz bunu engelliyor ama API engellemiyor | Düşük | `@Transform` ile başlık `trim` ediliyor, `ValidationPipe`'a `transform: true` eklendi, DTO testleri yazıldı | DONE |
| K2 | Çok büyük numara (`/gorevler/99999999999`) | `500 Internal Server Error` döndü, kullanıcı hatası sunucu hatası gibi görünüyor (bkz. HATA-RAPORU.md) | Orta | `birGetir` başında numara aralığı kontrolü eklendi, 1'den küçük ya da 2147483647'den büyük numaraya `404` dönüyor, iki test yazıldı | DONE |
| K3 | Eksi numara (`/gorevler/-1`) | `404 Görev bulunamadı` döndü, sunucu hatası yok | - | - | Sorun yok |
| K4 | Başlığa JavaScript yaz (XSS) | API `201` ile kabul edip metni olduğu gibi kaydetti. Arayüzde yazı olarak görünüyor, `alert` çalışmadı (React metni kaçışlıyor) | Düşük | Arayüz güvenli. İleride başka bir istemci aynı veriyi gösterirse risk olabilir | Sorun yok |
| K5 | Başlığa veritabanı komutu yaz (SQL injection) | API `201` ile kabul etti, metin düz yazı olarak kaydedildi. `Task` tablosu yerinde, liste çalışıyor | - | - | Sorun yok |
| K6 | Başlık yerine sayı gönder (`{"title":123}`) | `400 Bad Request` döndü, görev oluşmadı | - | - | Sorun yok |

## 3. Erişim kontrolü

| No | Ne kontrol edildi | Bulgu | Risk | Düzeltme | Durum |
|---|---|---|---|---|---|
| E1 | Giriş yapmadan görevleri listeleyebilir miyim? | Kimlik bilgisi göndermeden `GET /gorevler` isteği `200` ile tüm görevleri döndürdü | Düşük | Mentorla şimdilik herkese açık bırakılmasına karar verildi | Kabul edildi |
| E2 | Giriş yapmadan görevi değiştirebilir miyim? | Kimlik bilgisi göndermeden `PATCH /gorevler/ID` isteği `200` ile görevi değiştirdi | Yüksek | `ApiKeyGuard` eklendi, `x-api-key` başlığı olmadan `PATCH` isteği `401` döndürüyor, bekçi için testler yazıldı | DONE |
| E3 | Giriş yapmadan görevi silebilir miyim? | Kimlik bilgisi göndermeden `DELETE /gorevler/ID` isteği `200` ile görevi sildi | Yüksek | `ApiKeyGuard` eklendi, `x-api-key` başlığı olmadan `DELETE` isteği `401` döndürüyor | DONE |
| E4 | CORS başka siteyi engelliyor mu? | Sunucu her isteğe `Access-Control-Allow-Origin: http://localhost:5173` cevabı veriyor. Tarayıcı, başka adresten gelen istekleri bu yüzden engeller. Ancak `curl` gibi tarayıcı dışı istemciler yine veriye ulaşıyor (CORS kimlik doğrulama yerine geçmez) | Düşük | CORS doğru ayarlı, asıl koruma için kimlik doğrulama gerekir (bkz. E1-E3) | Sorun yok |
| E5 | Cevap başlıkları gereksiz bilgi veriyor mu? | Cevaplarda `X-Powered-By: Express` başlığı var, kullanılan yazılımı dışarıya açıyor | Düşük | `app.disable('x-powered-by')` ile başlık kapatıldı | DONE |
| E6 | Çok sık istek atmaya karşı sınır var mı? | `package.json`'da `@nestjs/throttler` ve `helmet` yok, istek sınırı tanımlı değil. Biri çok sık istek atıp sunucuyu yavaşlatabilir | Orta | `@nestjs/throttler` eklendi, dakikada en fazla 60 istek, aşılırsa `429` | DONE |

## Mentorla görüşme notları
### Özet

17 kontrol yapıldı, 8'inde sorun çıkmadı, 9 bulgu var.

| Risk | Sayı | Kontroller |
|---|---|---|
| Yüksek | 2 | E2, E3 (kimlik doğrulama yok, herkes görevi değiştirebilir ve silebilir) |
| Orta | 2 | K2 (çok büyük numara 500 döndürüyor), E6 (istek sınırı yok) |
| Düşük | 5 | G4, G5, K1, E1, E5 |

### Kendimizin düzelteceği bulgular

| Bulgu | Planlanan düzeltme |
|---|---|
| K1: boşluktan oluşan başlık kabul ediliyor | DTO'da başlığı `trim` ile temizle |
| G4: `.env.example` yok | Değeri olmayan şablon dosyası ekle |
| G5: sabit yazılmış adresler | CORS adresini ortam değişkeninden oku |
| E5: `X-Powered-By` başlığı | Başlığı kapat |
| K2: çok büyük numara | Düzeltildi, (bkz. HATA-RAPORU.md) |

### Mentora sorularım

1. Kimlik doğrulama (E2, E3) için bu projede hangi seviye beklenir: basit bir API anahtarı mı, tam kullanıcı girişi mi, yoksa şimdilik bilinen risk olarak belgelemek mi? (API anahtarı arayüz koduna yazılırsa tarayıcıda herkes görebilir, bu yüzden sınırlı koruma sağlar.)
2. İstek sınırı (E6) için `@nestjs/throttler` eklemek bu görevin kapsamında mı?
3. E1'de (herkes görev listesini okuyabilir) görevler gizli bilgi sayılır mı? Sayılırsa riski yükseltmeliyim.

### Mentor kararları

| Konu | Karar |
|---|---|
| Kimlik doğrulama (E2, E3) | Geçiş anahtarı (API anahtarı) oluşturulacak |
| İstek sınırı (E6) | `@nestjs/throttler` kullanılacak |
| E1 (görev listesini okuma) | Yanıt gelmedi, şimdilik herkese açık bırakıldı |

## Düzeltme özeti

| Durum | Sayı | Kontroller |
|---|---|---|
| Sorun yok | 8 | G1, G2, G3, K3, K4, K5, K6, E4 |
| DONE | 8 | G4, G5, K1, K2, E2, E3, E5, E6 |
| Kabul edildi | 1 | E1 |
| TODO | 0 | - |

## Bilinen sınırlar

- **API anahtarı arayüz koduna gömülü.** Sayfayı açan biri `F12` ile anahtarı okuyabilir. Anahtar, arayüz kullanmadan doğrudan API'ya istek atan botlara ve araçlara karşı korur. Tam koruma için kullanıcı girişi gerekir.
- **Okuma işlemleri herkese açık** (E1), mentorla bilerek bırakıldı.
- **K2** (çok büyük numara `500` döndürüyordu) düzeltildi, bkz. `HATA-RAPORU.md`.