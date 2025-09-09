document.addEventListener("DOMContentLoaded", function () {
  const yorumForm = document.getElementById("yorumForm");

  yorumForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Test için sabit product_id (gerçek id'yi yaz)
    const productId = 17;

    // localStorage'dan token al
    const token = localStorage.getItem("token");

    // Formdan verileri al
    const yorumVerisi = {
      first_name: document.getElementById("ad").value.trim(),
      last_name: document.getElementById("soyad").value.trim(),
      email: document.getElementById("email").value.trim(),
      content: document.getElementById("yorum").value.trim(),
      rating: parseInt(document.getElementById("puan").value),
      product_id: productId,
      show_name: document.getElementById("gosterilsinMi").checked
    };

    console.log("Gönderilecek Yorum:", yorumVerisi);

    // API'ye POST gönder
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
        yorumForm.reset();
      })
      .catch(err => {
        console.error("Yorum gönderme hatası:", err);
        alert("Yorum gönderilirken hata oluştu.");
      });
  });
});
