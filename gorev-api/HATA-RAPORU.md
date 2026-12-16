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

`GorevlerService.birGetir` metodunun başına bir numara kontrolü eklendi. Numara 1'den küçükse ya da veritabanının `Int` sınırından (2147483647) büyükse, veritabanına sormadan `404 Görev bulunamadı` dönüyor. `guncelle` ve `sil` de önce `birGetir`'i çağırdığı için `GET`, `PATCH` ve `DELETE` üçü birden düzeldi.

```ts
const EN_BUYUK_ID = 2147483647;

if (id < 1 || id > EN_BUYUK_ID) {
  throw new NotFoundException('Görev bulunamadı');
}
```

### Önce / Sonra

| Kontrol | Önce | Sonra |
|---|---|---|
| `GET /gorevler/99999999999` | 500 | 404 |
| `GET /gorevler/-99999999999` | 500 | 404 |
| `GET /gorevler/2147483648` | 500 | 404 |
| `PATCH` ve `DELETE` aynı numarayla | 500 | 404 |
| `GET /gorevler/2147483647` (sınırdaki numara) | veritabanına sorulur | hâlâ veritabanına sorulur |
| Sunucu kaydında `P2020` | var | yok |
| Otomatik test sayısı | 12 | 14 |

Düzeltmeyi korumak için iki test eklendi: sınırı aşan numara `NotFoundException` fırlatır ve veritabanına hiç sorulmaz. Sınırdaki numara (2147483647) veritabanına sorulur.

### Etki

Kullanıcı artık "Internal server error" yerine anlamlı bir `404 Görev bulunamadı` mesajı görüyor. Sunucu kaydı kullanıcı kaynaklı hatalarla dolmuyor, gerçek sunucu hataları daha kolay fark edilir.