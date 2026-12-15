# Görev API Örnekleri

Sunucu adresi: `http://localhost:3000`

## Kimlik doğrulama ve istek sınırı

Veriyi **değiştiren** istekler (`POST`, `PATCH`, `DELETE`) `x-api-key` başlığıyla API anahtarı ister. Anahtar, `gorev-api/.env` dosyasındaki `API_KEY` değeridir. Okuma istekleri (`GET`) anahtarsız çalışır.

Her istemci dakikada en fazla 60 istek atabilir, aşılırsa `429 Too Many Requests` döner.

## Alanlar

| Alan | Anlamı |
|---|---|
| `id` | Görevin numarası |
| `title` | Görevin başlığı |
| `createdAt` | Oluşturulma tarihi |
| `status` | Durum: `TODO`, `IN_PROGRESS` ya da `DONE`. Eklerken yazılmazsa `TODO` olur |

## 1. Tüm görevleri listele

**İstek**
```
GET /gorevler
```

**Yanıt: 200 OK**
```json
[
  {
    "id": 1,
    "title": "deneme görev",
    "status": "TODO",
    "createdAt": "2026-12-01T14:14:19.424Z"
  },
  {
    "id": 2,
    "title": "carsamba",
    "status": "TODO",
    "createdAt": "2026-12-02T16:22:56.536Z"
  }
]
```

## 2. Tek görev getir

**İstek**
```
GET /gorevler/1
```

**Yanıt: 200 OK**
```json
{
  "id": 1,
  "title": "deneme görev",
  "status": "TODO",
  "createdAt": "2026-12-01T14:14:19.424Z"
}
```

## 3. Olmayan görev

**İstek**
```
GET /gorevler/999
```

**Yanıt: 404 Not Found**
```json
{
  "message": "Görev bulunamadı",
  "error": "Not Found",
  "statusCode": 404
}
```

## 4. Geçersiz numara

**İstek**
```
GET /gorevler/abc
```

**Yanıt: 400 Bad Request**
```json
{
  "message": "Validation failed (numeric string is expected)",
  "error": "Bad Request",
  "statusCode": 400
}
```
## 5. Yeni görev ekle

**İstek**
```
POST /gorevler
Content-Type: application/json
x-api-key: ANAHTAR
```

**Gövde**
```json
{
  "title": "Rapor yaz"
}
```

`status` gönderilmezse görev `TODO` olarak oluşturulur.

**Yanıt: 201 Created**
```json
{
  "id": 5,
  "title": "Rapor yaz",
  "status": "TODO",
  "createdAt": "2026-12-03T08:40:24.378Z"
}
```

## 6. Görevi güncelle

**İstek**
```
PATCH /gorevler/5
Content-Type: application/json
x-api-key: ANAHTAR
```

**Gövde**

Sadece değişecek alanlar gönderilir. Gönderilmeyen alanlar olduğu gibi kalır.
```json
{
  "status": "DONE"
}
```

**Yanıt: 200 OK**
```json
{
  "id": 5,
  "title": "Rapor yaz",
  "status": "DONE",
  "createdAt": "2026-12-03T08:40:24.378Z"
}
```

## 7. Görevi sil

**İstek**
```
DELETE /gorevler/5
x-api-key: ANAHTAR
```

**Yanıt: 200 OK**

Silinen görev geri döner.
```json
{
  "id": 5,
  "title": "Rapor yaz",
  "status": "DONE",
  "createdAt": "2026-12-03T08:40:24.378Z"
}
```

## 8. Olmayan görevi sil

**İstek**
```
DELETE /gorevler/999
x-api-key: ANAHTAR
```

**Yanıt: 404 Not Found**
```json
{
  "message": "Görev bulunamadı",
  "error": "Not Found",
  "statusCode": 404
}
```

## 9. Başlıksız görev ekle

**İstek**
```
POST /gorevler
Content-Type: application/json
x-api-key: ANAHTAR
```

**Gövde**
```json
{}
```

**Yanıt: 400 Bad Request**

`message` bir liste olarak gelir, çünkü `title` birden fazla kuralı çiğner.
```json
{
  "message": [
    "title must be shorter than or equal to 100 characters",
    "title should not be empty",
    "title must be a string"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

## 10. Geçersiz durum

**İstek**
```
POST /gorevler
Content-Type: application/json
x-api-key: ANAHTAR
```

**Gövde**
```json
{
  "title": "Deneme",
  "status": "BITTI"
}
```

**Yanıt: 400 Bad Request**
```json
{
  "message": [
    "status must be one of the following values: TODO, IN_PROGRESS, DONE"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

## 11. Fazladan alan gönderme

**İstek**
```
POST /gorevler
Content-Type: application/json
x-api-key: ANAHTAR
```

**Gövde**
```json
{
  "title": "Deneme",
  "id": 99
}
```

Sadece `title` ve `status` kabul edilir. `id` gibi tanımsız alanlar reddedilir.

**Yanıt: 400 Bad Request**
```json
{
  "message": [
    "property id should not exist"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

## 12. Boş güncelleme

**İstek**
```
PATCH /gorevler/5
Content-Type: application/json
x-api-key: ANAHTAR
```

**Gövde**
```json
{}
```

En az bir alan (`title` ya da `status`) gönderilmelidir.

**Yanıt: 400 Bad Request**
```json
{
  "message": "Güncellenecek en az bir alan gönderilmeli.",
  "error": "Bad Request",
  "statusCode": 400
}
```
## 13. Anahtar olmadan yazma

**İstek**
```
POST /gorevler
Content-Type: application/json
```

**Gövde**
```json
{
  "title": "Rapor yaz"
}
```

**Yanıt: 401 Unauthorized**
```json
{
  "message": "Geçersiz ya da eksik API anahtarı",
  "error": "Unauthorized",
  "statusCode": 401
}
```

## 14. Çok fazla istek

Bir dakikada 60 istekten fazlası atılırsa API `429 Too Many Requests` döner. Bir dakika sonra sayaç sıfırlanır. Başarılı cevaplarda kalan hak `X-RateLimit-Remaining` başlığında görünür.