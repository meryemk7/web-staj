# Hata Raporu: Liste sırası değişiyor

## Özet

Bir görev güncellenince `GET /gorevler` listesinin sırası değişiyor. Güncellenen görev listenin sonuna geçebiliyor.

## Tekrar üretme adımları

1. `gorev-api` klasöründe `npm run start:dev` ile API'yi çalıştır.
2. Sırayla üç görev ekle: A, B, C (`x-api-key: ANAHTAR` başlığıyla):
   ```
   curl -s -X POST http://localhost:3000/gorevler -H "Content-Type: application/json" -H "x-api-key: $ANAHTAR" -d '{"title":"A"}'
   ```
3. A'yı güncelle (`ID` yerine A'nın numarasını yaz):
   ```
   curl -s -X PATCH http://localhost:3000/gorevler/ID -H "Content-Type: application/json" -H "x-api-key: $ANAHTAR" -d '{"status":"DONE"}'
   ```
4. Listeyi çek: `curl -s http://localhost:3000/gorevler`

## Beklenen sonuç

Liste eklenme sırasına göre gelir: A, B, C.

## Gerçek sonuç

Liste B, C, A sırasıyla geldi. Güncellenen A listenin sonuna geçti. Sorun arayüzde değil, API'de: aynı sıra curl ile de bozuldu.

Not: PostgreSQL sıra garantisi vermediği için hata her denemede çıkmayabilir.

## Kök neden

`GorevlerService.hepsiniGetir` metodundaki `findMany()` çağrısı sıralama (`orderBy`) belirtmiyordu. PostgreSQL sıra istenmediğinde sıra garantisi vermez. Güncellenen satır tabloda farklı bir yere yazılınca liste sırası değişiyor.

## Düzeltme ve etkisi

`findMany` artık sıralama istiyor:

```ts
return await this.prisma.task.findMany({ orderBy: [{ createdAt: 'asc' }, { id: 'asc' }] });
```

Önce `createdAt`'e (eklenme zamanı), eşitse `id`'ye göre eskiden yeniye sıralanıyor. `id` eşitlik bozucu olarak eklendi: iki görev aynı anda eklenirse `createdAt` eşit çıkabilir.

| Kontrol | Önce | Sonra |
|---|---|---|
| A, B, C ekle, A'yı DONE yap, listele | B, C, A | A, B, C |
| B'yi üç kez güncelle (DONE, IN_PROGRESS, TODO) | - | A, B, C (sıra bozulmadı) |
| Otomatik test sayısı | 14 | 15 |

Düzeltmeyi korumak için bir test eklendi: `hepsiniGetir`, veritabanına eklenme sırasına göre sıralama istemeli (`orderBy`).

**Etki:** Liste artık her zaman aynı, öngörülebilir sırada geliyor. Kullanıcı bir görevi güncelleyince kartların yeri değişmiyor.