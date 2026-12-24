# İzmir’i Dönüştürmek — GitHub Pages başlangıç sitesi

## Yayınlama (mevcut GitHub Pages deponuz)
1. ZIP dosyasını bilgisayarınızda bir klasöre çıkartın. ZIP dosyasının kendisini yüklemeyin.
2. GitHub'da `cerenaybek.github.io` deponuzu açın. Var olan dosyalarınızın yedeğini alın.
3. Deponun ana dizininde (root) **Add file → Upload files** seçeneğini açın.
4. Çıkarttığınız klasörün İÇİNDEKİ HTML, CSS, JS ve README dosyalarını ve `images`, `videos` klasörlerini yükleyin. Bir üst klasör içine yerleştirmeyin; `index.html` doğrudan depo kökünde olmalı. GitHub boş klasör kabul etmez; gerekirse ilk görselle birlikte klasörü oluşturabilirsiniz.
5. Commit changes ile kaydedin. Mevcut `index.html` değişecekse önce yedeğini aldığınızdan emin olun.
6. Settings → Pages bölümünde yayın kaynağı olarak **Deploy from a branch**, `main` (veya kullanılan dal), `/ (root)` seçili olmalı. Var olan yayın ayarınız doğruysa değiştirmeyin.
7. Actions/Pages bölümünde dağıtımın başarılı olduğunu kontrol edin. Ardından https://cerenaybek.github.io/ adresini açın.

## Görselleri ekleme
Tüm görsel alanları için önceden dosya yolları belirlendi. Aynı isimle geçerli bir WebP görseli yüklediğinizde boş alan otomatik olarak değişir. Kod değişikliği gerekmez. Yalnızca uzantıyı yeniden adlandırmak yerine görseli gerçekten WebP formatında dışa aktarın. Büyük/küçük harfler ve Türkçe karakter içermeyen dosya adları önemlidir. Görselleri önce boyutlandırın; yaklaşık 100–500 KB aralığı mobil kullanım için uygun bir hedef olabilir. Kart görsellerinde kırpma uygulandığı için önemli kısımları ortada tutun. İzmir sayfasındaki iki fotoğraf kendi oranında gösterilir. Kurum logoları için aşağıdaki PNG dosyalarını kullanın.

1. Depoda `images` klasörünü açın. Klasör yoksa ilk yüklemede `images` adlı klasörü bilgisayarda oluşturup dosyayı içine koyun ve klasörü kökten sürükleyerek yükleyin.
2. Add file → Upload files ile görseli yükleyin.
3. Commit changes. Yayın tamamlandığında sayfayı yenileyin (gerekirse Ctrl+F5).
4. Eski görseli değiştirmek için aynı dosya yoluna yeni görseli yükleyin.

| Dosya adı (images/ içinde) | Konum | Önerilen oran |
|---|---|---|
| logo.webp | Tüm sayfaların üst menüsündeki Transforming İzmir logosu | 1024 × 1024, şeffaf zemin |
| ana-gorsel.webp | Ana kampanya görseli | 4:3 |
| kart-yolculuk.webp | Atıktan kaynağa. — illüstrasyon | 16:9 |
| kart-atik.webp | Bir ayrım, bin ihtimal. — illüstrasyon | 16:9 |
| kart-etki.webp | Tüketim geçici, etkisi kalıcı. — illüstrasyon | 16:9 |
| kart-izmir.webp | İzmir’in dönüşüm hikâyesi. — illüstrasyon | 16:9 |
| geri-donusum-asamalari.webp | Geri dönüşümün beş temel aşaması, Türkçe | 2240 × 980 |
| geri-donusum-asamalari-mobil.webp | Beş aşama, Türkçe mobil | 1080 × 2298 |
| geri-donusum-asamalari-en.webp | Beş aşama, İngilizce | 2240 × 980 |
| geri-donusum-asamalari-en-mobil.webp | Beş aşama, İngilizce mobil | 1080 × 2298 |
| sise-01.webp | Plastik şişe | 1:1 |
| sise-02.webp | Ayrıştırma | 1:1 |
| sise-03.webp | İşlenmiş malzeme | 1:1 |
| sise-04.webp | Yeni ürün | 1:1 |
| plastik.webp | Plastik illüstrasyonu | 16:9 |
| kagit.webp | Kâğıt ve karton illüstrasyonu | 16:9 |
| cam.webp | Cam illüstrasyonu | 16:9 |
| metal.webp | Metal illüstrasyonu | 16:9 |
| izdonusum.webp | İzDönüşüm tesis fotoğrafı | Dikey, 1080 × 1264 |
| donusume-evde-basla.webp | QR kodlu poşet fotoğrafı | Dikey, 399 × 501 |
| yasar-logo.png | [Yaşar Üniversitesi logosu](https://apply.yasar.edu.tr/resource/1723023286000/yasarlogo) | 500 × 500, ortada yatay logo |
| kent-konseyi-logo.png | [İzmir Kent Konseyi logosu](https://www.izmirkentkonseyi.org.tr/assets/image/kentkonsyi-logo.png) | 114 × 114 |

## İnfografik ve zaman çizelgesi
“Atığın Yolculuğu” sayfasındaki infografik, seçilen dile ve ekran genişliğine göre değişir. 860 piksele kadar dikey, daha geniş ekranlarda yatay sürüm gösterilir. İçerik değişirse dört görseli ve `atigin-yolculugu.html` içindeki `alt` ve `data-en-alt` açıklamalarını birlikte güncelleyin.

“Çevresel Etki” sayfasındaki çizimler HTML içindeki SVG öğeleridir. `zaman.css` ve `zaman.js` aynı dizinde olmalıdır. Sayaç ilk günden 450 yıla kadar ilerler. İlk aylardaki değişimlerin izlenebilmesi için zaman ölçeği kademeli olarak hızlanır. Çizimler Baker vd. (2017) Tablo 1’deki yaklaşık süreleri temel alır. Ara aşamalar temsilidir. Alttaki 1973 tarihli PET şişe örneği, kaydırıcıdan bağımsız olarak güncel yıla göre hesaplanır.

## Video
`videos/geri-donusum.mp4` dosyasını gerçek MP4 formatında yükleyin. Ana sayfadaki video alanı otomatik çalışır. Video 16:9 önerilir. GitHub web yüklemesi tek dosyada boyut sınırına tabidir; büyük videolar için sıkıştırma veya daha sonra harici video bağlantısı düşünülebilir.

## İletişim ve düzenleme
E-posta adreslerini `iletisim.html` dosyasında hem görünen metinde hem de `mailto:` bağlantısında güncelleyin. Instagram ve TikTok adresleri hazır olduğunda `script.js` içindeki `contacts` bölümüne tam bağlantıları ekleyin.

Renkler ve yazı tipleri `style.css` dosyasının başındaki `:root` alanında tanımlıdır. Sayfa metinleri ilgili HTML dosyasındadır. Poppins ve Lato, Google Fonts üzerinden yüklenir. Bağlantı yoksa yedek sistem fontu kullanılır.

## Prototip notları
- 6 ana sayfa ve footer üzerinden erişilen kaynakça sayfası vardır.
- Bazı görsel, video ve sosyal medya alanları taslak halindedir. Yayın öncesinde kaynak bağlantılarını ve güncel yerel bilgileri kontrol edin.
- Ana sayfadaki iki anket oranı akademik araştırmalardan, PET şişe oranı TÜBİTAK’ın aktardığı 2014 verisinden alınmıştır. Kaynakça sayfasında oranların kapsamı ve yayın bağlantıları yer alır.
- Bilgi testi, harita, blog ve iletişim formu bu sürümde yoktur.
- Kurum logolarını ve fotoğrafları yalnızca gerekli kullanım izinleri varsa ekleyin.

## Dil, görünüm ve anket

Üst menüdeki TR ve EN düğmeleri açık sayfanın dilini değiştirir. Sayfa adresine `?lang=en` veya `?lang=tr` eklenebilir. İlk ziyarette tema cihazı izler. Dil ve tema seçimi tarayıcıda saklanır. Yeni metinleri Türkçe yazıp aynı öğenin `data-en` niteliğine İngilizcesini ekleyin. Resimler için `data-en-alt`, görsel alanları için `data-en-description`, erişilebilir adlar için `data-en-label` kullanın.

Ana sayfadaki `#anket` bölümü proje anketine aittir. Katılım düğmesi Türkçe Google Formu açar. İstatistik kartları bağımsız kaynaklara dayanır. Site, bağlı Google Apps Script uygulamasından sadece dört sorunun seçenek toplamlarını, katılım onayı sayısını ve güncelleme saatini alır. Saatler Türkiye saatidir.

### Anket bağlantısını yenileme

1. Formu yöneten hesapla Google Formlar'dan formun bağlı Apps Script projesini açın. [GoogleForms.gs](_anket/GoogleForms.gs) kodunu ekleyin. Mevcut kodu ve tetikleyicileri koruyun.
2. `kurulum` işlevini bir kez çalıştırın ve izinleri kontrol edin. İşlev, katılım onayını ve dört tek seçenekli soruyu doğrular. Bir soru değişmişse `sorular_` içindeki eşleşmeyi ve `anket.js` içindeki iki dildeki seçenekleri birlikte güncelleyin. Yanıt sırası önemli değildir.
3. Web uygulamasını dağıtımı yapan form düzenleyicisinin hesabında çalışacak ve herkese yalnızca hesaplanmış özeti sunacak şekilde dağıtın. Formun düzenleme izinlerini, yanıt tablosunu ve Google Formlar'ın tüm yanıtlar özetini paylaşmayın. `/exec` adresini oturum açılmamış bir pencerede kontrol edin. Yalnızca sürüm, katılımcı sayısı, özetin hesaplandığı saat ve seçeneklerin toplamları bulunmalıdır.
4. Dağıtımın `https://script.google.com/macros/s/…/exec` adresini [anket.js](anket.js) içindeki `endpoint` değerine girin. Ana sayfadaki `anket.js` sürümünü artırıp yayımlayın. Gerçek sonuçları Google Formlar'daki toplu sayılarla karşılaştırın.

Betik beş dakikada bir katılmayı kabul edenlerin yanıtlarını yeniden sayar. Katılımı onaylayanların sayısıyla bir soruyu yanıtlayanların sayısı farklı olabilir. En az iki yanıt alan sorular görünür. Yüzdelerin paydası ilgili sorudaki geçerli yanıt sayısıdır. Açık ve görünür ana sayfa beş dakikada bir özeti yeniden alır. Güncelleme saati son başarılı hesaplamayı gösterir. Betik değişirse dağıtımı da güncelleyin. Araştırma bittiğinde otomatik güncellemeyi durdurmak için Apps Script’teki `guncelle` zamanlayıcısını kaldırın. Özetin erişimini sonlandırmak için web uygulaması dağıtımını arşivleyin ve sitedeki bölümü güncelleyin.
