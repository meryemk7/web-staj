# Test Kontrol Listesi

Bu liste, Görev API'sinin (`http://localhost:3000`) ve React arayüzünün (`http://localhost:5173`) başarılı ve hatalı durumlarda beklendiği gibi çalışıp çalışmadığını kontrol eder.

| No | Senaryo | Adımlar | Beklenen sonuç | Gerçek sonuç | Sonuç |
|---|---|---|---|---|---|
| S1 | Geçerli başlıkla görev ekle | `POST /gorevler`, gövde `{"title":"Test görevi"}` | 201, görev oluşur ve durumu TODO olur |201, görev oluştu, durumu TODO|✅ Geçti|
| S2 | Görevleri listele | `GET /gorevler` | 200, mevcut görevler listelenir |200, görevler listelendi.|✅ Geçti|
| S3 | Var olan görevin durumunu DONE yap ve sayfayı yenile | 1) `PATCH /gorevler/ID`, gövde `{"status":"DONE"}` (ID: S1'de oluşan görevin numarası) <br> 2) `GET /gorevler/ID` ile ya da sayfayı yenileyerek kontrol et | 200, görevin durumu DONE olur ve yenileyince de DONE kalır |200, görev durumu değişti|✅ Geçti|
| S4 | Var olan görevi sil | 1) S1 gibi yeni bir görev ekle, cevaptaki `id`'yi not et <br> 2) `DELETE /gorevler/YENİ-ID` <br> 3) `GET /gorevler/YENİ-ID` | 200, görev silinir. Sonra GET isteği 404 döner |200 görev silindi, sonra GET 404 "Görev bulunamadı" döndü|✅ Geçti|
| S5 | Boş başlıkla görev ekle | `POST /gorevler`, gövde `{"title":""}` | 400, görev eklenmez |400, title should not be empty hatası çıktı|✅ Geçti|
| S6 | 101 karakterlik başlıkla görev ekle | `POST /gorevler`, gövdede 101 karakterlik bir `title` | 400, görev eklenmez |400,"title must be shorter than or equal to 100 characters" hatası çıktı|✅ Geçti|
| S7 | Geçersiz durumla (BITTI) görev ekle | `POST /gorevler`, gövde `{"title":"Test","status":"BITTI"}` | 400, görev eklenmez |400, "status must be one of the following values: TODO, IN_PROGRESS, DONE"|✅ Geçti|
| S8 | Olmayan numaralı görevi getir (/gorevler/9999) | `GET /gorevler/9999` | 404, "Görev bulunamadı" hatası verir |404, görev bulunamadı hatası çıktı|✅ Geçti|
| S9 | Boş gövdeyle ({}) görev güncelle | `PATCH /gorevler/ID`, gövde `{}` (ID: S1'de oluşan görevin numarası) | 400, "Güncellenecek en az bir alan gönderilmeli." mesajı çıkar, görev değişmez |400, hata mesajı çıktı|✅ Geçti|
| S10 | Sunucu kapalıyken sayfayı aç | Backend'i kapat (Ctrl+C), tarayıcıda `http://localhost:5173` sayfasını aç | Durum kodu yok (sunucuya ulaşılamaz). Ekranda "Görevler yüklenemedi. Sunucunun açık olduğundan emin ol." yazar |Durum kodu yok, ekranda "Görevler yüklenemedi. Sunucunun açık olduğundan emin ol." yazdı|✅ Geçti|