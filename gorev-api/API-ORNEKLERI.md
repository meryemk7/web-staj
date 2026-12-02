# Görev API Örnekleri

Sunucu adresi: `http://localhost:3000`

## Alanlar

| Alan | Anlamı |
|---|---|
| `id` | Görevin numarası |
| `title` | Görevin başlığı |
| `status` | Durum: `TODO`, `IN_PROGRESS` ya da `DONE` |
| `createdAt` | Oluşturulma tarihi |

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