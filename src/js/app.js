let detayUrun = null;

let mevcutUrun = null;



document.addEventListener("DOMContentLoaded", function () {

  sepetSayisiniGuncelle();

let urunEkleForm = document.getElementById("urunEkleForm");
  if (urunEkleForm) {
    urunEkleForm.addEventListener("submit", function (e) {
      e.preventDefault();
      urunEkle();
    });
  }



let loginFormEl = document.getElementById("loginForm");
  if (loginFormEl) {
    loginFormEl.addEventListener("submit", function (e) {
      e.preventDefault();
      adminLogin();
    });
  }

if (window.location.pathname.includes("urunlistele.html")) {
    urunGet();
  }

if (window.location.pathname.includes("index.html")) {

  indexUrunGet();

  }
if (window.location.pathname.includes("urundetay.html")) {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");

    if (slug) {
      detayUrunGetirSlugIle(slug);
    }




    const yorumForm = document.getElementById("yorumForm");
    if (yorumForm) {
      yorumForm.addEventListener("submit", function (e) {
        e.preventDefault();
        yorumGonder();
        
      });
    }


    
  }

if (window.location.pathname.includes("yorumlistele.html")) {
    yorumGet();
    yorumGuncelleFormuHazirla();
  }

if (window.location.pathname.includes("sepetim.html")) {
  sepetiYukle();


  }
  
});







function adminLogin(){

  let form = document.getElementById("loginForm");

  let formData = new FormData(form);

  let data = {}


  formData.forEach((value, key) => {

    data[key] = value;

  })


  fetch("http://localhost:3300/api/v1/auth/admin/login", {

    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })
  .then(response => response.json())
  .then(result => {
    console.log("Giriş sonucu:", result);
    console.log("Giriş tokeni", result.data.access_token)



    let token = result.data.access_token;
    localStorage.setItem("token", token);
  })

  .catch(error =>{
    console.error("Admin girişinde hata oluştu:", error);
  })

}



function urunEkle() {
  const token = localStorage.getItem("token");
  let form = document.getElementById("urunEkleForm");
  let formData = new FormData(form);

  const title = formData.get("title");

  const slug = slugify(title); 

  let data = {
    video: formData.get("video"),
    default_sku: formData.get("default_sku"),
    default_stock: Number(formData.get("default_stock")),
    default_price: Number(formData.get("default_price")),
    default_discount_price: Number(formData.get("default_discount_price")),
    category_ids: [Number(formData.get("category_ids"))], // array olarak gönderiyoruz

    // Bizim arkada gönderdiğimiz veriler
    status: "published",
    price_status: false,
    color_default_status: true,

    
    translations: [{
      language_code: formData.get("language_code"),
      title: formData.get("title"),
      description: formData.get("description"),
      short_description: formData.get("short_description"),
      technical_information: formData.get("technical_information")
    }],

    // SEO bilgileri (slug vs.)
    seo_translations: [{
      language_code: formData.get("language_code"),
      slug: slug
    }]
  };

  fetch("http://localhost:3300/api/v1/admin/products", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
    body: JSON.stringify(data)
  })
    .then(response => response.json())
    .then(result => {
      console.log("Ürün başarıyla eklendi:", result);
      
      
    })
    .catch(error => {
      console.error("Ürün eklenirken bir hata oluştu:", error);
    });
}





function urunListele(veriler) {
  const tbody = document.getElementById("urunListesi");
  const template = document.getElementById("urunTemplate");

  tbody.innerHTML = "";

  veriler.forEach(item => {
    const clone = template.content.cloneNode(true);
    const ceviri = item.translations?.[0] || {};

    clone.querySelector(".urunId").textContent = item.id || "-";
    clone.querySelector(".urunAdi").textContent = ceviri.title || "-";
    clone.querySelector(".uzunAciklama").textContent = ceviri.description || "-";
    clone.querySelector(".kisaAciklama").textContent = ceviri.short_description || "-";
    clone.querySelector(".teknikBilgi").textContent = ceviri.technical_information || "-";

    clone.querySelector(".urunFiyati").textContent = item.default_price || "-";
    clone.querySelector(".indirimliFiyati").textContent = item.default_discount_price || "-";
    clone.querySelector(".stokSayisi").textContent = item.default_stock || "-";
    clone.querySelector(".stokKodu").textContent = item.default_sku || "-";

    clone.querySelector(".status").textContent = item.status || "-";
    clone.querySelector(".fiyatGorunur").textContent = item.price_status === true ? "Evet" : "Hayır";

    clone.querySelector(".btn-edit").setAttribute("data-id", item.id);
    clone.querySelector(".btn-delete").setAttribute("data-id", item.id);

    tbody.appendChild(clone);
  });
}


function urunGet() {
  const token = localStorage.getItem("token");

  fetch("http://localhost:3300/api/v1/admin/products/", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
  })
    .then(response => response.json())
    .then(result => {
      console.log("Get işlemi başarılı:", result);
      urunListele(result.data.products);
    })
    .catch(error => {
      console.error("Hata oluştu:", error);
    });
}


function urunSil(id){
  const token = localStorage.getItem("token");

  fetch(`http://localhost:3300/api/v1/admin/products/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    }
  })
    .then(response => response.json())
    .then(result => {
      console.log("Silme başarılı:", result);
      //listeyi yeniden çek
      urunGet();
    })
    .catch(error => {
      console.error("Silme sırasında hata oluştu:", error);
    });
}


document.getElementById("urunListesi").addEventListener("click", function (e) {
  if (e.target.closest(".btn-delete")) {
    const id = e.target.closest(".btn-delete").getAttribute("data-id");
    urunSil(Number(id));
  }
});














//Buradan sonrası modalla alakalı

// !!  MODAL






document.getElementById("urunListesi").addEventListener("click", function (e) {
  if (e.target.closest(".btn-edit")) {
    const id = e.target.closest(".btn-edit").getAttribute("data-id");
    urunModalVeri(id);
  }
});




function urunModalVeri(id) {
  const token = localStorage.getItem("token");
  
  fetch(`http://localhost:3300/api/v1/admin/products/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    }
  })
    .then(res => res.json())
    .then(result => {
      mevcutUrun = result.data;

      console.log("tüm veriler burada", mevcutUrun);

      let veri = result.data;

      let deger = result.data.translations?.[0];
      
      
      
      
      
      document.getElementById("duzenleUrunAdi").value = deger.title;
      document.getElementById("duzenleUzunAciklama").value = deger.description;
      document.getElementById("duzenleKisaAciklama").value = deger.short_description;
      document.getElementById("duzenleTeknik").value = deger.technical_information;
      document.getElementById("duzenleFiyat").value = veri.default_price;
      document.getElementById("duzenleIndirimliFiyat").value = veri.default_discount_price;
      document.getElementById("duzenleStok").value = veri.default_stock;
      document.getElementById("duzenleStokKodu").value = veri.default_sku;
      

      // Radio butonlar burada..
      if (veri.status === "published") {
        document.getElementById("statusPuplished").checked = true;
      } else {
        document.getElementById("statusAnswered").checked = true;
      }

      urunResimleriGetir(id);

      // Düzenle kısmı için lazım olacak id'yi elde tutuyoruz
      document.getElementById("guncelleForm").setAttribute("data-id", id);
    })
    .catch(err => {
      console.error("Veri alınırken hata:", err);
    });
}





document.getElementById("guncelleForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const form = document.getElementById("guncelleForm");
  const formData = new FormData(form);

  const title = formData.get("title");
  const slug = slugify(title); // title'dan slug üret

  const id = form.getAttribute("data-id");
  const token = localStorage.getItem("token");

  const data = {
  mevcutUrun:{

    default_sku: formData.get("default_sku"),
    default_stock: Number(formData.get("default_stock")),
    default_price: Number(formData.get("default_price")),
    default_discount_price: Number(formData.get("default_discount_price")),

    status: formData.get("status"),
    // price_status: formData.get("price_status") === "true", // Buraya dikkat

    translations: [{
      language_code: "tr",
      title: title,
      description: formData.get("description"),
      short_description: formData.get("short_description"),
      technical_information: formData.get("technical_information")
    }],

    seo_translations: [{
      language_code: "tr",
      slug: slug
    }]
  }
}


  fetch(`http://localhost:3300/api/v1/admin/products/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
    body: JSON.stringify(data)
  })
    .then(res => res.json())
    .then(result => {
      console.log("Güncelleme başarılı:", result);
      urunGet(); // Listeyi yenile
      
    })
    .catch(err => {
      console.error("Güncelleme hatası:", err);
    });
});



//Slug için burayı baz alıyor


function slugify(text) {
  return text.toString().toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
}

//Modal'da image yükleme



document.getElementById("resimYukleBtn").addEventListener("click", function () {
  const dosyaInput = document.getElementById("urunResimInput");
  const dosya = dosyaInput.files[0];

  if (!dosya) {
    alert("Lütfen bir dosya seçin.");
    return;
  }

  const productId = document.getElementById("guncelleForm").getAttribute("data-id");
  const token = localStorage.getItem("token");

  const formData = new FormData();
  formData.append("file", dosya);
  formData.append("product_id", productId);
  formData.append("product_variant_id", productId); // Şimdilik aynı ID, varyant API'ye göre değiştir
  formData.append("sequence", 1);
  formData.append("type", "product_image");
  formData.append("alt_text", "örnek resim");

  fetch("http://localhost:3300/api/v1/product/image", {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + token
    },
    body: formData
  })
    .then(res => res.json())
    .then(result => {
      console.log("Resim yüklendi:", result);
      alert("Resim başarıyla yüklendi.");
    })
    .catch(err => {
      console.error("Resim yüklenirken hata:", err);
      alert("Resim yüklenemedi.");
    });
});





function urunResimleriGetir(productId) {
  const token = localStorage.getItem("token");
  const galeriDiv = document.getElementById("urunResimGaleri");
  galeriDiv.innerHTML = "Yükleniyor...";

  fetch(`http://localhost:3300/api/v1/product?product_id=${productId}&variant_id=${productId}&type=product_image`, {
    method: "GET",
    headers: {
      "Authorization": "Bearer " + token
    }
  })
    .then(res => res.json())
    .then(result => {
      galeriDiv.innerHTML = "";


      
      if (result.data && result.data.length > 0) {
        result.data.forEach(resim => {
          const img = document.createElement("img");
          img.src = resim.thumbnail_image_url;
          img.alt = resim.alt_text || "ürün resmi";
          img.style.width = "100px";
          img.style.height = "100px";
          img.style.objectFit = "cover";
          img.classList.add("mr-2");

          galeriDiv.appendChild(img);
        });
      } else {
        galeriDiv.innerText = "Bu ürüne ait resim bulunamadı.";
      }
    })
    .catch(err => {
      console.error("Resimler çekilirken hata:", err);
      galeriDiv.innerText = "Resimler yüklenemedi.";
    });
}









/* Buradan sonrası index yapısııı */



/* 
  ! İndex başlangıçç 
*/


function indexUrunGet() {
  const token = localStorage.getItem("token"); 

  fetch("http://localhost:3300/api/v1/admin/products", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token 
    }
  })
    .then(res => res.json())
    .then(result => {
      const urunler = result.data.products;
      urunleriListele(urunler); // Listeleme fonksiyonu
    })
    .catch(err => {
      console.error("Ürünler alınamadı:", err);
    });
}




function urunleriListele(urunler) {
  let liste = document.getElementById("urunListesi");
  let sablon = document.getElementById("urunKartiSablon");

  liste.innerHTML = "";
  urunler.sort((a, b) => a.id - b.id);

  urunler.forEach(urun => {
    let kopya = sablon.content.cloneNode(true);
    const tr = urun.translations.find(t => t.language_code === "tr");
    const slug = urun.seo_translations.find(t => t.language_code === "tr")?.slug;

    // Başlık ve fiyat
    kopya.querySelector(".urun-baslik").textContent = tr?.title || "Başlıksız Ürün";
    kopya.querySelector(".urun-fiyat").textContent = "₺" + urun.default_price;
    kopya.querySelector(".urun-dusuk-fiyat").textContent = "₺" + urun.default_discount_price;

    // Sayfa yönlendirme
    kopya.querySelector(".product-card").addEventListener("click", function () {
      window.location.href = `urundetay.html?slug=${slug}`;
    });


    const sepeteEkleBtn = kopya.querySelector(".btn-buy");
    sepeteEkleBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      sepeteEkle(urun);
    });


    // Resim apisi
    const token = localStorage.getItem("token");
    fetch(`http://localhost:3300/api/v1/product?product_id=${urun.id}&variant_id=${urun.id}&type=product_image`, {
      headers: {
        "Authorization": "Bearer " + token
      }
    })
      .then(res => res.json())
      .then(result => {
        const img = kopya.querySelector(".product-img");
        img.src = (result.data && result.data.length > 0) ? result.data[0].thumbnail_image_url : "default.jpg";


      })

      .catch(err => {
        console.error("Resim alınamadı:", err);
        kopya.querySelector(".product-img").src = "default.jpg";
      });

      

    // Yorum apisi
    fetch(`http://localhost:3300/api/v1/comments/product-by-id?productId=${urun.id}&page=1&limit=100`, {
      headers: {
        "Authorization": "Bearer " + token
      }
    })
      .then(res => res.json())
      .then(result => {
        const yorumlar = result.data.comments || [];
        const onayliYorumlar = yorumlar.filter(y => y.is_approved);

        const toplamPuan = onayliYorumlar.reduce((sum, y) => sum + y.rating, 0);
        const ortalama = onayliYorumlar.length > 0 ? toplamPuan / onayliYorumlar.length : 0;
        const yildizSayisi = Math.round(ortalama);

        // Yorum sayısını yaz
        kopya.querySelector(".yorum-sayisi").textContent = `(${onayliYorumlar.length} yorum)`;

        // Yıldızları görsel olarak yaz
        let yildizHtml = "★★★★★☆☆☆☆☆".slice(5 - yildizSayisi, 10 - yildizSayisi);
        kopya.querySelector(".yildiz").textContent = yildizHtml;

        liste.appendChild(kopya);
      })
      .catch(err => {
        console.error("Yorum alınamadı:", err);
        kopya.querySelector(".yorum-sayisi").textContent = "(0 yorum)";
        kopya.querySelector(".yildiz").textContent = "☆☆☆☆☆";
        liste.appendChild(kopya);
      });
  });
}





function detayUrunGetirSlugIle(slug) {
  const token = localStorage.getItem("token");

  fetch("http://localhost:3300/api/v1/admin/products", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    }
  })
    .then(res => res.json())
    .then(result => {
      const tumUrunler = result.data.products;

      const urun = tumUrunler.find(u => {
        const seo = u.seo_translations.find(t => t.language_code === "tr");
        return seo?.slug === slug;
      });

      if (!urun) {
        alert("Ürün bulunamadı.");
        return;
      }


      detayUrun = urun;

      yorumlariYukle()


      const sepeteEkleBtn = document.querySelector(".btn-buy");
        if (sepeteEkleBtn) {
          sepeteEkleBtn.addEventListener("click", function () {
            sepeteEkle(detayUrun);
          });
        }

      console.log("Ürünün ID'si:", detayUrun.id); // Burada ürün ID yazdırıp kontrol sağlayacağım.

      //Global değişkene aktardım.

      // Ürün bilgilerini dolduruyoruz.
      const tr = urun.translations.find(t => t.language_code === "tr");

      document.getElementById("urunBaslik").textContent = tr?.title || "Başlık yok";
      document.getElementById("urunFiyat").textContent = "₺" + urun.default_discount_price;
      document.getElementById("urunEskiFiyat").textContent = "₺" + urun.default_price;
      document.getElementById("urunKisaAciklama").textContent = tr?.short_description || "-";
      document.getElementById("urunUzunAciklama").textContent = tr?.description || "-";
      document.getElementById("urunTeknik").textContent = tr?.technical_information || "-";

      


      
      // Ayrı bir api ile resim çekiyoruz
      fetch(`http://localhost:3300/api/v1/product?product_id=${urun.id}&variant_id=${urun.id}&type=product_image`, {
        headers: {
          "Authorization": "Bearer " + token
        }
      })
        .then(res => res.json())
        .then(res => {
          const imgEl = document.getElementById("urunImg");
          if (res.data && res.data.length > 0) {
            imgEl.src = res.data[0].thumbnail_image_url;
          } else {
            imgEl.src = "default.jpg";
          }
        })
        .catch(err => {
          console.error("Detay sayfası için resim alınamadı:", err);
          document.getElementById("urunImg").src = "default.jpg";
        });
    })
    .catch(err => {
      console.error("Ürün detayları alınamadı:", err);
    });
}





//Yorum kısmı ile ilgili api


function yorumGonder() {

  console.log({
  ad: document.getElementById("ad"),
  soyad: document.getElementById("soyad"),
  email: document.getElementById("email"),
  yorum: document.getElementById("modalyorum"),
  puan: document.getElementById("puan"),
  gosterilsinMi: document.getElementById("gosterilsinMi")
});

  if (!detayUrun) {
    alert("Ürün bilgisi bulunamadı.");
    return;
  }

  const token = localStorage.getItem("token");

  const yorumVerisi = {
    first_name: document.getElementById("ad").value.trim(),
    last_name: document.getElementById("soyad").value.trim(),
    email: document.getElementById("email").value.trim(),
    content: document.getElementById("modalyorum").value.trim(),
    rating: parseInt(document.getElementById("puan").value),
    product_id: detayUrun.id,
    show_name: document.getElementById("gosterilsinMi").checked
  };

  console.log("Gönderilecek Yorum:", yorumVerisi);

  fetch("http://localhost:3300/api/v1/comments", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
    body: JSON.stringify(yorumVerisi)
  })
    .then(res => {
      if (!res.ok) throw new Error("Sunucu hatası");
      return res.json();
    })
    .then(data => {
      alert("Yorum başarıyla gönderildi!");
      document.getElementById("yorumForm").reset();
    })
    .catch(err => {
      console.error("Yorum gönderme hatası:", err);
      alert("Yorum gönderilemedi.");
    });
}


//Admin Yorum Listesi.



function yorumGet() {
  const token = localStorage.getItem("token");

  fetch("http://localhost:3300/api/v1/comments/admin/all/", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
  })
    .then(response => response.json())
    .then(result => {
      console.log("Get işlemi başarılı:", result);
      yorumListele(result.data);
    })
    .catch(error => {
      console.error("Hata oluştu:", error);
    });
}


function yorumListele(veriler) {
  const tbody = document.getElementById("yorumListesi");
  const template = document.getElementById("yorumTemplate");

  tbody.innerHTML = "";

  veriler.forEach(item => {
    const clone = template.content.cloneNode(true);

    // Verileri doldurdum.
    clone.querySelector(".yorumId").textContent = item.id || "-";
    clone.querySelector(".yorumAd").textContent = item.first_name || "-";
    clone.querySelector(".yorumSoyad").textContent = item.last_name || "-";
    clone.querySelector(".yorumMail").textContent = item.email || "-";
    clone.querySelector(".yorumMesaj").textContent = item.content || "-";
    clone.querySelector(".yorumPuan").textContent = item.rating || "-";
    clone.querySelector(".yorumDurum").textContent = item.is_approved ? "Onaylı" : "Onaysız";
    clone.querySelector(".yorumGoster").textContent = item.show_name ? "Göster" : "Gizli";

    
    clone.querySelector(".btn-edit").setAttribute("data-id", item.id);
    clone.querySelector(".btn-delete").setAttribute("data-id", item.id);

    tbody.appendChild(clone);
  });
    document.querySelectorAll(".btn-edit").forEach(btn => {
      btn.addEventListener("click", function () {
        const id = this.getAttribute("data-id");
        const form = document.getElementById("guncelleYorum");
        form.setAttribute("data-id", id);
      });
    });
  document.querySelectorAll(".btn-delete").forEach(btn => {
    btn.addEventListener("click", function () {
      const id = this.getAttribute("data-id");
        yorumSil(id);
    });
  });
}


function yorumSil(id) {
  const token = localStorage.getItem("token");

  fetch(`http://localhost:3300/api/v1/comments/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    }
  })
    .then(response => {
      console.log("Yorum silindi:", id);
      yorumGet(); // Listeyi yeniden yüklüyoruz, son hali geliyor.
    })
    .catch(error => {
      console.error("Silme hatası:", error.message);
      
    });
}


function yorumGuncelleFormuHazirla() {
  const form = document.getElementById("guncelleYorum");

  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const token = localStorage.getItem("token");
    const id = form.getAttribute("data-id"); // Yorum ID

    const selected = form.querySelector('input[name="is_approved"]:checked');
    const isApproved = selected?.value === "true" ? true : false;

    console.log("Gönderilen is_approved:", isApproved, typeof isApproved);


    fetch(`http://localhost:3300/api/v1/comments/${id}/approve`, {
      method: "PUT",
      headers: {
        "Authorization": "Bearer " + token,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ is_approved: isApproved })
    })
      .then(res => {
        if (!res.ok) throw new Error("Güncelleme başarısız.");
        return res.json();
      })
      .then(data => {
        alert("Yorum güncellendi!");
        yorumGet(); // Listeyi yeniden çekiyoruz.
      })
      .catch(err => {
        console.error("PUT hatası:", err);
        alert("Bir hata oluştu.");
      });
  });
}







function yorumlariEkranaBas(yorumlar) {
  let container = document.getElementById("yorumlarAlani");
  let template = document.getElementById("yorumSablon");

  container.innerHTML = ""; 

  if (yorumlar.length === 0) {
    // Eğer yorum yoksa mesajı gösteriyorum.
    let mesaj = document.createElement("p");
    mesaj.textContent = "Henüz onaylanmış bir yorum yoktur.";
    mesaj.classList.add("text-muted", "fst-italic");
    container.appendChild(mesaj);
    return;
  }

  yorumlar.forEach((yorum) => {
    const clone = template.content.cloneNode(true);
    clone.querySelector(".yorum-adi").textContent = yorum.first_name + " " + yorum.last_name;
    clone.querySelector(".yorum-puan").textContent = "⭐".repeat(yorum.rating || 0);
    clone.querySelector(".yorum-metin").textContent = yorum.content;
    container.appendChild(clone);
  });
}


function yorumlariYukle() {
  const token = localStorage.getItem("token");

  if (!detayUrun || !detayUrun.id) {
    console.error("Ürün bilgisi bulunamadı.");
    return;
  }

  let productId = detayUrun.id;

  fetch(`http://localhost:3300/api/v1/comments/product-by-id?productId=${productId}&page=1&limit=100`, {
    method: "GET",
    headers: {
      "Authorization": "Bearer " + token,
      "Content-Type": "application/json"
    }
  })
    .then(res => res.json())
    .then(result => {
      let yorumlar = result?.data?.comments || [];
      let onayliYorumlar = yorumlar.filter(y => y.is_approved === true);
      yorumlariEkranaBas(onayliYorumlar); // ✅ HTML'e yazdır
    })
    .catch(err => {
      console.error("Yorumlar alınırken hata oluştu:", err);
    });
}






function sepeteEkle(urun) {
  const token = localStorage.getItem("token");

  const veri = {
    customer_id: 0,
    product_id: urun.id,
    variant_id: 0,
    variant_code: "string",
    quantity: 1,
    price: parseFloat(urun.default_discount_price),
    total_price: parseFloat(urun.default_discount_price),
    is_gift: false
  };

  fetch("http://localhost:3300/api/v1/cart-items", {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + token,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(veri)
  })
    .then(res => {
      if (!res.ok) throw new Error("Sepete ekleme başarısız");
      return res.json();
    })
    .then(() => {
      toastGoster(`${urun.translations?.find(t => t.language_code === "tr")?.title || "Ürün"} sepete eklendi!`);
      sepetSayisiniGuncelle(); // Başarılıysa güncelle
    })
    .catch(err => {
      console.error("Sepete ekleme hatası:", err);
    });
}










function sepetSayisiniGuncelle() {
  const token = localStorage.getItem("token");

  fetch("http://localhost:3300/api/v1/cart-items", {
    method: "GET",
    headers: {
      "Authorization": "Bearer " + token,
      "Content-Type": "application/json"
    }
  })
    .then(res => res.json())
    .then(result => {
      const sayac = document.querySelector(".sepet-sayisi");
      let toplamAdet = 0;

      // Her bir ürünün quantity değeriyle toplanır, bunu asla unutma.. 
      result.data.forEach(item => {
        toplamAdet += item.quantity;
      });

      sayac.textContent = toplamAdet;
    })
    .catch(err => {
      console.error("Sepet sayısı güncellenemedi:", err);
    });
}






//Bu toast mesaj, bununla bilgileri baz alıyoruz. Hangi ürün sepete ekleniyor..
function toastGoster(mesaj) {
  let toastEl = document.getElementById("sepetToast");
  let toastMesaj = document.getElementById("toastMesaj");
  toastMesaj.textContent = mesaj;

  let toast = new bootstrap.Toast(toastEl);
  toast.show();
}












// Sepetim kısmı








async function sepetiYukle() {
  const token = localStorage.getItem("token");
  const sepetListesi = document.getElementById("sepetListesi");
  const sablon = document.getElementById("sepetItemSablon");
  let toplamTutarEl = document.getElementById("toplamTutar");

  try {
    const [cartRes, productRes] = await Promise.all([
      fetch("http://localhost:3300/api/v1/cart-items", {
        headers: { Authorization: "Bearer " + token }
      }),
      fetch("http://localhost:3300/api/v1/admin/products?languageCode=tr", {
        headers: { Authorization: "Bearer " + token }
      })
    ]);

    const cartData = await cartRes.json();
    const productData = await productRes.json();

    const cartItems = cartData.data || [];
    const allProducts = productData.data?.products || [];

    let toplamTutar = 0;
    sepetListesi.innerHTML = "";

    if (cartItems.length === 0) {
      sepetListesi.innerHTML = `
        <div class="alert alert-warning text-center" role="alert">
          Sepetinizde ürün yoktur.
        </div>
      `;
      toplamTutarEl.textContent = "0.00";
      return; // Aşağıdaki işlemleri yapmadan çık
    }

    cartItems.forEach(item => {
      const urun = allProducts.find(p => p.id === item.product_id);
      if (!urun) return;

      const kopya = sablon.content.cloneNode(true);
      const kart = kopya.querySelector(".sepet-urun");

      kart.dataset.id = item.id;

      
      const imgEl = kart.querySelector(".ürün-img");
      
      resmiGetirVeAta(urun.id, imgEl);

      
      const tr = urun.translations.find(t => t.language_code === "tr");
      kart.querySelector(".ürün-baslik").textContent = tr?.title || "Ürün";
      kart.querySelector(".ürün-aciklama").textContent = tr?.short_description || "";

      
      kart.querySelector(".adet").textContent = item.quantity;
      kart.querySelector(".fiyat-birim").textContent = item.total_price;

      // Butonlar
      const azaltBtn = kart.querySelector(".btn-azalt");
      const arttirBtn = kart.querySelector(".btn-arttir");
      const silBtn = kart.querySelector(".btn-sil");
      

      azaltBtn.addEventListener("click", () => {
        let mevcutAdet = parseInt(kart.querySelector(".adet").textContent);
        if (mevcutAdet === 1) {
          fetch(`http://localhost:3300/api/v1/cart-items/${item.id}`, {
            method: "DELETE",
            headers: { Authorization: "Bearer " + token }
          }).then(() => {
            sepetiYukle();
            sepetSayisiniGuncelle();

          });
        } else {
          let yeniAdet = mevcutAdet - 1;
          let birimFiyat = item.total_price / item.quantity;
          let yeniToplam = birimFiyat * yeniAdet;

          fetch(`http://localhost:3300/api/v1/cart-items/${item.id}`, {
            method: "PUT",
            headers: {
              Authorization: "Bearer " + token,
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              quantity: yeniAdet,
              total_price: yeniToplam
            })
          }).then(() => {
            kart.querySelector(".adet").textContent = yeniAdet;
            kart.querySelector(".fiyat-birim").textContent = yeniToplam.toFixed(2);
            guncelleToplam();
            sepetSayisiniGuncelle(); // Sepet sayısını burada günceledik. Burası karışık.
            
          });
        }
      });

      arttirBtn.addEventListener("click", () => {
        let mevcutAdet = parseInt(kart.querySelector(".adet").textContent);
        let yeniAdet = mevcutAdet + 1;
        let birimFiyat = item.total_price / item.quantity;
        let yeniToplam = birimFiyat * yeniAdet;

        fetch(`http://localhost:3300/api/v1/cart-items/${item.id}`, {
          method: "PUT",
          headers: {
            Authorization: "Bearer " + token,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            quantity: yeniAdet,
            total_price: yeniToplam
          })
        }).then(() => {
          kart.querySelector(".adet").textContent = yeniAdet;
          kart.querySelector(".fiyat-birim").textContent = yeniToplam.toFixed(2);
          guncelleToplam();
          sepetSayisiniGuncelle(); // Sepet sayısını burada güncelliyoruz. 
        });
      });

      silBtn.addEventListener("click", () => {
        fetch(`http://localhost:3300/api/v1/cart-items/${item.id}`, {
          method: "DELETE",
          headers: { Authorization: "Bearer " + token }
        })
          .then(res => {
            if (!res.ok) throw new Error("Silme işlemi başarısız");
            kart.remove(); // Ekrandan sil
            guncelleToplam(); // Toplam tutarı güncelle
            sepetSayisiniGuncelle(); // Sepet sayısını güncelle
            sepetiYukle(); 
          })
          .catch(err => {
            console.error("Silme hatası:", err);
          });
      });


      sepetListesi.appendChild(kart);
      toplamTutar += item.total_price;
    });

    guncelleToplam();

    function guncelleToplam() {
      let toplam = 0;
      sepetListesi.querySelectorAll(".fiyat-birim").forEach(span => {
        toplam += parseFloat(span.textContent);
      });
      toplamTutarEl.textContent = toplam.toFixed(2);
    }

  } catch (err) {
    console.error("Sepet yüklenemedi:", err);
  }
}


function resmiGetirVeAta(urunId, imgEl) {
  const token = localStorage.getItem("token");

  fetch(`http://localhost:3300/api/v1/product?product_id=${urunId}&variant_id=${urunId}&type=product_image`, {
    headers: {
      Authorization: "Bearer " + token,
    },
  })
    .then(res => res.json())
    .then(res => {
      if (res.data && res.data.length > 0) {
        imgEl.src = res.data[0].thumbnail_image_url;
      } else {
        imgEl.src = "https://via.placeholder.com/100";
      }
    })
    .catch(err => {
      console.error("Resim alınamadı:", err);
      imgEl.src = "https://via.placeholder.com/100";
    });
}
