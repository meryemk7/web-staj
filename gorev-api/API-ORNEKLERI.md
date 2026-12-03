# Görev API Örnekleri

Sunucu adresi: `http://localhost:3000`

## Alanlar

| Alan | Anlamı |
|---|---|
| `id` | Görevin numarası |
| `title` | Görevin başlığı |
| `status` | Durum: `TODO`, `IN_PROGRESS` ya da `DONE` |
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
```

**Yanıt: 404 Not Found**
```json
{
  "message": "Görev bulunamadı",
  "error": "Not Found",
  "statusCode": 404
}
```