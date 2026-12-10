# Hata Raporu

## Özet

Çok büyük bir görev numarası istenince API 500 hatası veriyor.

## Tekrar üretme adımları

1. `gorev-api` klasöründe `npm run start:dev` ile API'yi çalıştır.
2. Tarayıcıda şu adresi aç: `http://localhost:3000/gorevler/99999999999`
3. Cevaba bak: `{"statusCode":500,"message":"Internal server error"}`

## Beklenen sonuç

`/gorevler/9999` gibi 404 "Görev bulunamadı". Numara çok büyük de olsa kullanıcının hatası, sunucunun değil.

## Gerçek sonuç

`/gorevler/99999999999` gönderildiğinde çıkan hata: 500, Internal server error. `/gorevler/9999` gönderildiğinde çıkan hata: 404, Görev bulunamadı.

## Kanıtlar

### Console

Tarayıcı Console'unda şu satır görünüyor:

```
GET http://localhost:3000/gorevler/99999999999 500 (Internal Server Error)
```

Console sadece isteğin 500 ile döndüğünü söylüyor. **Sebebi** (neden 500 olduğunu) söylemiyor, çünkü tarayıcı sunucunun içini göremez.

Karşılaştırma: `/gorevler/9999` isteği `404 (Not Found)` olarak görünüyor.

### Network

| İstek | Yöntem | Durum | Cevap gövdesi |
|---|---|---|---|
| `/gorevler/99999999999` | GET | 500 | `{"statusCode":500,"message":"Internal server error"}` |
| `/gorevler/9999` | GET | 404 | `{"message":"Görev bulunamadı","error":"Not Found","statusCode":404}` |

500 cevabının gövdesinde hatanın sebebi yok. Sunucu iç ayrıntıları güvenlik nedeniyle dışarıya vermiyor. Sebep sunucu kaydında aranmalı.

### Sunucu kaydı

Sunucu terminalinde şu kayıt çıkıyor:

```
ERROR [ExceptionsHandler] PrismaClientKnownRequestError
Invalid `this.prisma.task.findUnique()` invocation in gorevler.service.ts:14:42
Value out of range for the type: value "99999999999" is out of range for type integer
code: 'P2020'
```

Kayıt, hatanın `GorevlerService.birGetir` metodundaki `findUnique` çağrısında (`gorevler.service.ts`, 14. satır) başladığını ve sebebin "99999999999 değeri `integer` türünün sınırının dışında" olduğunu gösteriyor. Bu hata yakalanmadığı için tarayıcıya genel 500 cevabı gidiyor.

## Sebep

Veritabanındaki `id` sütunu `Int` türünde ve en fazla 2.147.483.647 değerini alabiliyor. Controller'daki `ParseIntPipe` sadece metnin sayıya çevrilebildiğini kontrol ediyor, sayının büyüklüğüne bakmıyor. Bu yüzden `99999999999` doğrulamadan geçip veritabanına gidiyor ve veritabanı `P2020` (değer sınırın dışında) hatası veriyor. Kodda bu hatayı yakalayan bir kontrol olmadığı için kullanıcı kaynaklı bir hata, sunucu hatası (500) gibi görünüyor.

**Etki:** Kullanıcı anlamlı bir mesaj yerine "Internal server error" görüyor. Ayrıca bu istekler sunucu kaydında gerçek bir sunucu hatası gibi görünüp asıl hataların arasında gürültü yaratıyor.

## Düzeltme ve etkisi

Görev 5'te doldurulacak.