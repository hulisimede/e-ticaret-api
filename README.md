# 🛍️ E-Ticaret Projem

Bu proje, temel e-ticaret işlevlerini içeren bir uygulamadır:  
✔️ Ürün listeleme  
✔️ Ürün detay sayfası  
✔️ Sepete ekleme  
✔️ Admin paneli üzerinden içerik yönetimi

---

## ✨ Hakkında



Bu proje, kapsamlı şekilde kendi başıma geliştirdiğim ilk çalışmalardan biridir. Yapay zeka ya da otomatik kod üreticilerinden destek almadan, tamamen dökümantasyon okuyarak ve araştırma yaparak geliştirme yaptım.

İlk aşamada, backend tarafında API desteği olmadan, tüm veri işlemlerini localStorage üzerinden yöneterek temel e-ticaret işlevlerini baştan sona yaptım. Bu sayede ürün yönetimi, sepet sistemi ve kullanıcı etkileşimleri gibi önemli kısımları kendim kurgulama ve uygulama fırsatı yakaladım.

İkinci aşamada ise, arkadaşlarım tarafından geliştirilen ve yayında olan bir e-ticaret sistemine ait RESTful API'yi projeme entegre ederek, gerçek verilerle çalışan dinamik bir frontend arayüz oluşturdum. Bu süreç, hem API entegresi async hem de veri yönetimi konusunda tecrübelenmemi sağladı, frontend ile backend arasındaki api entegrasyonu mantığını da kavramamı sağladı.

---

## 🔧 Kullandığım Teknolojiler

•⁠  ⁠HTML5  
•⁠  ⁠CSS3 / Bootstrap  
•⁠  ⁠JavaScript  
•⁠  ⁠RESTful API 
•⁠  ⁠localStorage (ilk sürümde)

---

## 📌 Özellikler

•⁠  ⁠Admin paneli üzerinden ürün ekleme, listeleme, güncelleme ve silme
•⁠  ⁠Dinamik ürün kartları ile ana sayfa yapısı
•⁠  ⁠Ürün detay sayfası, yorumlar ve puanlama sistemi
•⁠  ⁠Yorum yönetimi ve onaylama süreci
•⁠  ⁠Sepete ürün ekleme, adet güncelleme ve toplam hesaplama
•⁠  ⁠Giriş kontrolü ve kullanıcıya özel görünüm
•⁠  ⁠Sayfalar arası geçişte offcanvas navigasyon

## 🎯 Amaç

Bu proje, hem JavaScript becerilerimi geliştirmek hem de gerçek bir e-ticaret yapısını anlamak için geliştirdiğim bir uygulamadır.  
Aynı zamanda frontend ile backend’in nasıl haberleştiğini gerçek bir senaryoda uygulama şansı yakaladım.

---

## 🔧 Proje Detayları

### 🛠️ Ürün Ekleme Sayfası
![Ürün Ekle](src/img/urunekle.png)

Admin panelinde, ürün ekleme işlemlerinin yapıldığı sayfadır. Hazır bir panel temasını sadeleştirerek kullandım. Ürün adı, fiyat, stok gibi temel bilgiler API aracılığıyla gönderilir.

---

### 🏠 Ana Sayfa Yapısı
![Anasayfa](src/img/index.png)

Ürünler, ana sayfada kart yapısı ile listelenmektedir. JavaScript ile oluşturduğum bir fonksiyon sayesinde, her ürün için bir kart kopyalanır ve doldurulur. Kartta ürün görseli, adı, fiyatı ve yorum sayısı yer alır.

---

### 🔍 Ürün Detay Sayfası
![Ürün Detay](src/img/urundetay.png)
![Ürün Yorum](src/img/yorumyap.png)
Kullanıcı, bir ürüne tıkladığında detay sayfasına yönlendirilir. Bu sayfada ürün açıklaması, değerlendirme puanı ve kullanıcı yorumları gösterilir. Aynı zamanda kullanıcı yeni yorum da yapabilir.

---

### 📋 Ürün Listeleme & Güncelleme Sayfası
![Ürün Listele](src/img/urunlistele.png)
![Ürün Güncelle](src/img/urunduzenle.png)

Admin paneli içerisinde, eklenen ürünleri listeleyen ve gerektiğinde düzenleme yapılabilen bir alan yer alıyor. Ürün güncelleme ekranı, ürün düzenleme ihtiyacına göre şekillendirildi. Görsel ekleme/güncelleme işlemleri sadece düzenleme ekranında yapılabiliyor çünkü ilgili API bu yapıya göre tasarlanmış.

---

### 💬 Yorum Listeleme & Onaylama Sayfası
![Yorum Listele](src/img/adminyorumlistesi.png)
![Yorum Durumu](src/img/adminyorumdurumu.png)

Admin panelinden gelen yorumlar listelenir ve onay durumu değiştirilebilir. Her yorumun detayları görülebilir, ⁠ Yayına Al ⁠ butonu ile yayına alınabilir. Bu yapı, ürün detayındaki yorumların kontrolünü sağlar.

---

### 🧭 Offcanvas Menü Yapısı
![Offcanvas](src/img/panelgecis.png)

Offcanvas menü sayesinde sayfalar arası (admin paneli, sepet, ana sayfa) geçiş sağlanır. Eğer kullanıcı giriş yapmamışsa, ürün ekleme, sepete erişim veya ürün listesi gibi bölümler gösterilmez.

---

### 🛍️ Sepet Sayfası
![Sepet](src/img/sepetim.png)

Sepet sayfasında kullanıcı; sepetteki ürünleri, her bir ürünün adedini ve toplam tutarı görebilir. Sepete eklenen ürünlerde, ekranın üst kısmında toast mesajla bildirim yapılır. Sepet üstündeki ikon sayesinde ürün sayısı anlık olarak güncellenir.
