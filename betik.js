let kavramlar = [];
const kapsayici = document.getElementById("kartlar");

async function kavramlariYukle() {
  kapsayici.textContent = "Kavramlar yükleniyor...";
  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) throw new Error("HTTP " + yanit.status);
    kavramlar = await yanit.json();
    console.log(kavramlar);
  } catch (hata) {
    kapsayici.textContent = "Kavramlar yüklenemedi. Lütfen sayfayı yenileyin.";
  }
}

kavramlariYukle();