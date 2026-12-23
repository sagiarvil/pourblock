# POURBLOCK • Yayın öncesi denetim

23 Aralık 2026 · Türkçe ve İngilizce

## Görsel kimlik ve sıralama

Tarayıcı simgesi ile ana amblemin kaynağı `site/media/logo.svg`. Üst menüde, açılır menüde, alt bilgide, teknik arşivde, ürün föylerinde ve teklif çıktılarında aynı çizim kullanılıyor. Amblem ve POURBLOCK yazısı açık zeminde koyu, ana sayfanın koyu açılışında beyaz. İki dildeki ana sayfanın kuruluş verisi de aynı amblemi gösteriyor.

Kahve Köşesi ilk menü seçeneği. Nova Portal, ana sayfanın açılış modeli ve ürün stüdyosunda 01 / 14. Kategori listelerinde sekiz kahve modeli altı karşılama bankosundan önce gelir. Proje paketleri, karma teklif, katalog özeti ve teknik arşiv de bu sırayı kullanır. Tek başına banko sayfasını açan bağlantılar doğrudan ilgili modele veya kategoriye gider.

## Mobil görünüm

Açılışta Nova Portal ve Monolith için iki farklı kadraj kullanılır. Telefon dik konumdayken görüntü, üst menü ve başlık arasında kendine ayrılan alana yerleşir. Yatay konumda ürün sağda, metin soldadır. Odadaki duvar ve zemin gibi çevre ayrıntılarının görünen miktarı ekrana göre değişir. Mobilyanın en ve boy oranı korunur.

Koleksiyon kartlarında ürün fotoğrafı doğal oranında gösterilir. Ürün isimleri ve bağlantılar fotoğrafın altındadır. Güvenli ekran alanı, alt gezinme çubuğu, dil ve teklif düğmeleri için yer ayrılır. Bağımsız teknik arşiv de küçük ekranlarda yatay kaydırma gerektirmeyen kartlara geçer.

| Mobil denetim | Bulgular |
| --- | --- |
| Açılış | 65 ekran ve güvenli alan birleşimi × 2 dil × 2 ürün. 260 kontrolde belirlenen ürün sınırları görünür alan içinde kaldı. |
| Yöntem | Afiş ile filmlerin ilk ve en yakın karelerindeki mobilya sınırları ekrandaki gerçek video boyutlarına yansıtıldı. En küçük hesaplanan kenar boşluğu 18,6 CSS pikseli. Değer, ürünün görüntüdeki sınır tahminine dayanır. |
| Alt sayfalar | 14 ürün ve 10 diğer ekran için 2 dilde 12 boyut denendi. 576 yerleşimde denetlenen alanlarda yatay taşma bulunmadı. |
| Teknik arşiv | 504 bağlantı 12 ekran ölçüsünde denetlendi. Dokunma hedefleri en az 44 × 44 CSS pikseli. |
| Etkileşim | Dokunarak menü açma, ekran genişliğini değiştirince menünün kapanması, ikinci filmden ilkine dönüş ve renk ile ölçü seçimi denendi. |

## Giderilen sorunlar

| Kullanıcı işlemi | Düzeltme |
| --- | --- |
| Kataloğu ilk kez açma | Sayfanın hazırlanması sırasında gözlemci bağlantısı kesilen kartlar yeniden izleniyor. Test artık kartı ekrana kaydırıp gerçekten görünür olduğunu ölçüyor. |
| Ürün bulma | “Kahve köşesi”, “kahve kosesi”, “coffee stations” aynı sekiz modeli getiriyor. PB TP 01, PBTP01 ve PB-TP-01 aynı modeli buluyor. Kategori değişiminde çakışan filtreler temizleniyor. |
| Renk ve boyut seçme | Teknik çizim ya da mekân görünümünden ürün görseline dönülüyor. Görsel, genişlik, seçili düğmeler ve çizim birlikte güncelleniyor. |
| Üründen listeye dönme | Listeye dönüş bağlantısı aramayı, filtreleri, görüntüleme tercihini ve kaydırma konumunu geri getiriyor. |
| Paket veya teklif satırını açma | Model, yüzey ve ölçüyle açılıyor. Teklif listesinden gidilen modelde seçilen satırın firma adı ve uygulama tercihi geri yükleniyor. |
| Teklif hazırlama | Yalnızca boşluk içeren zorunlu alanlar reddediliyor. Aynı modelin farklı firma adları ayrı tutuluyor. 9.999 adet sınırını aşan paket kısmen eklenmiyor. |
| Özel fotoğraf ve yerel kayıt | Okunamayan görsel reddediliyor. Geçersiz kayıtlardan sağlam satırlar ayrılıyor. Pano kullanılamazsa metin dosyası indiriliyor. |
| Açılış filmi | Duraklatma, menü açma ve sekmeyi gizleme sırasında ilerleme duruyor. İzlemeye devam edildiğinde sayaç başa dönmüyor. |

## Denetim kapsamı

| Kontrol | Sonuç |
| --- | --- |
| Ana logo | İki dilde 11 sayfa türü ve 13 ekran genişliğiyle 286 başlık yerleşimi geçti. Amblemin vektör yolu favicon ile karşılaştırıldı. |
| Ürün görseli | 14 model × 4 yüzey × 3 genişlik. 168 farklı stüdyo görseli ve 168 detay seçimi doğrulandı. Görüntülerin birbirinden farklılığı, beyaz köşe örneği, büyüyen ürün genişliği ve köşe yarıçapı kontrol edildi. |
| Sayfa yerleşimi | 320–1.366 piksel aralığında 198 sayfa, dil ve ekran birleşiminde kontrol edilen alanlarda yatay taşma bulunmadı. |
| Ürün metinleri | 28 ürün sayfası ve 336 metin birleşimi kontrol edildi. En kısa paragraf toplamı TR 3.615, EN 3.301 karakter. Başlık ve düğmeler sayılmadı. |
| Baskı | 336 föyün her biri Chromium’da tek A4 sayfa üretti. Dil, model kodu, yüzey, ölçü, iki görsel ve üç çizim eşleşti. |
| Teknik arşiv | 42 DXF dosyasındaki birim, ölçü yazıları ve 126 görünüşün dış sınırları kontrol edildi. 126 SVG dosyasının model ve ölçü etiketleri karşılaştırıldı. |
| Dosya bağlantıları | 367 HTML belgesi, 30 site haritası kaydı ve 3.155 dosya başvurusu tarandı. 744 site dosyasının tamamına ulaşıldı. |
| Etkileşimler | Gerçek tıklamalarla menüler, 12 paket bağlantısı, teklif, geri alma, indirme, özel fotoğraf, geçersiz adres, bozuk yerel kayıt ve pano izni reddi denendi. |

## Sınırlar ve yayın

Denetim yerel dosyalar ve 127.0.0.1 üzerinde Chromium 133 ile yapıldı. Safari, Firefox ve fiziksel iOS/Android cihazları test kapsamı dışında. Canlı sunucuda değişiklik yapılmadı. Yalnızca `site` klasörünün içeriği yayınlanır. Önbellekte eski dosyaların kalmaması için HTML, CSS ve JavaScript dosyalarını birlikte güncelleyin. Geri dönüş için önceki site paketini saklayın.

Görseller tasarım görselleştirmeleridir. Çizimler ön proje düzeyindedir. Dış ölçü kontrolü üretim, tolerans, taşıyıcı veya bağlantı onayı sağlamaz. Teklif isteği cihazda hazırlanır. Otomatik iletim için doğrulanmış bir alıcı ve sunucu bağlantısı gerekir.

Test komutları `BASLANGIC.txt` içinde, ölçüm kayıtları `tests/results.txt` ve `tests/character-counts.csv` içindedir.
