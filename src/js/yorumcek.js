document.addEventListener("DOMContentLoaded", function () {
  const token = localStorage.getItem("token");
  const productId = 17; // Daha sonra slug ile dinamik yapacağız

  fetch(`http://localhost:3300/api/v1/comments/product-by-id?productId=${productId}&page=1&limit=10`, {
    method: "GET",
    headers: {
      "Authorization": "Bearer " + token,
      "Content-Type": "application/json",
    }
  })
    .then(res => res.json())
    .then(result => {
      console.log("Yorum verisi:", result);

      // Yorumları güvenli şekilde al
      const yorumlar = result?.data?.comments || [];

      // Sadece onaylı yorumları filtrele
      const onayliYorumlar = yorumlar.filter(y => y.is_approved === true);

      yorumlariGoster(onayliYorumlar);
    })
    .catch(err => {
      console.error("Hata:", err);
    });
});




function yorumlariGoster(yorumlar) {
  const container = document.getElementById("yorumlarAlani");
  const template = document.getElementById("yorumSablon");

  container.innerHTML = ""; // Önce temizle

  yorumlar.forEach(yorum => {
    const clone = template.content.cloneNode(true);
    clone.querySelector(".yorum-adi").textContent = yorum.first_name + " " + yorum.last_name;
    clone.querySelector(".yorum-metin").textContent = yorum.content;
    clone.querySelector(".yorum-puan").textContent = "⭐".repeat(yorum.rating || 0);
    container.appendChild(clone);
  });
}
