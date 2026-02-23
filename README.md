1. HTML5: İskelet ve Yapı
HTML, sitemizin iskeletidir. Burada en önemli nokta Semantik (Anlamsal) etiketler kullanmış olmamız:

<header> ve <main>: Sayfanın bölgelerini tarayıcıya açıkça söyler.

<article>: Her bir ürün kartını bu etiketle sardık. Bu, arama motorları ve ekran okuyucular için "bu kendi başına anlamlı bir içeriktir" demektir.

<form>: Veri girişini standart bir yapıyla toplarız.

2. CSS3: Görünüm ve Ruh
Sitenin "modern" hissettirmesinin sebebi burada kullandığımız teknikler:

CSS Değişkenleri (--primary-color): Renkleri bir kez tanımlayıp her yerde kullandık. Bu sayede Gece Modu (Dark Mode) yapmak çok kolaylaştı; sadece değişkenlerin değerini değiştirmemiz yetti.

Grid ve Flexbox: Ürünlerin yan yana dizilmesi (Masaüstü) veya alt alta gelmesi (Mobil) tamamen bu iki sistemle yönetiliyor.

Transitions: Butonların üzerine geldiğinde renginin yumuşakça değişmesi sitenin "canlı" görünmesini sağlar.

3. JavaScript: Beyin ve Hareket
Uygulamanın asıl gücü burada. JS şu üç ana görevi üstleniyor:

State Management (Durum Yönetimi): Uygulama o an kaç ürün olduğunu, hangi kategorinin seçildiğini bir state (bellek) içinde tutar. Bir şey değiştiğinde tüm sayfayı yenilemek yerine sadece gerekli yerleri günceller.

LocalStorage (Hafıza): Verileri tarayıcının küçük hafızasına kaydeder. Böylece sayfayı kapatsan bile ürünlerin silinmez.

Event Delegation (Olay Delegasyonu): Her beğeni butonuna tek tek "tıklanma özelliği" eklemek yerine, en üstteki kapsayıcıya bir tane ekledik. Bu, yüzlerce ürün olsa bile sitenin çok hızlı çalışmasını sağlar (Senin için "Senior" bir dokunuş!).

4. Veri Akışı Nasıl Çalışıyor?
Bir ürün eklediğinde arka planda şu döngü gerçekleşiyor:

Girdi: Formdan veriyi al (Başlık, fiyat vb.).

Dönüşüm: Resim dosyasını FileReader ile Base64 denilen uzun bir yazı dizisine çevir (Böylece veritabanı olmadan resmi saklayabiliriz).

Kayıt: Bu veriyi bir objeye çevirip state.products dizisine ekle ve localStorage'a yaz.

Render: Sayfadaki eski listeyi temizle ve yeni listeyi ekrana çiz.

Projenin "En Havalı" 3 Teknik Detayı (Hoca Sorarsa Söylemelisin 😉):
Modüler Yapı: "Hocam, kodları fonksiyonlara ayırdım; her fonksiyonun (render, save, filter) tek bir görevi var (Single Responsibility)."

Base64 Image Handling: "Resimleri harici bir server olmadan, doğrudan tarayıcı hafızasında Base64 formatıyla saklıyorum."

High-Order Functions: "Ürünleri listelerken, ararken ve istatistik hesaplarken filter(), map() ve reduce() gibi modern JS metodlarını kullandım."
