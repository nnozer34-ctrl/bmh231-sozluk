let kavramlar = [];
const kapsayici = document.getElementById("kartlar");
const arama = document.getElementById("arama");
const sayac = document.getElementById("sayac");

async function kavramlariYukle() {
  kapsayici.textContent = "Kavramlar yükleniyor...";
  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) throw new Error("HTTP " + yanit.status);
    kavramlar = await yanit.json();
    kartlariCiz(kavramlar);
  } catch (hata) {
    kapsayici.textContent = "Kavramlar yüklenemedi. Lütfen sayfayı yenileyin.";
  }
}

function kartlariCiz(liste) {
  kapsayici.textContent = "";
  sayac.textContent = liste.length + " kavram gösteriliyor";

  if (liste.length === 0) {
    kapsayici.textContent = "Aramanıza uygun kavram yok.";
  }

  for (const k of liste) {
    const kart = document.createElement("article");
    kart.className = "kart";

    const baslik = document.createElement("h2");
    baslik.textContent = k.terim + " ";
    const ingilizce = document.createElement("span");
    ingilizce.className = "ingilizce";
    ingilizce.textContent = k.ingilizce;
    baslik.appendChild(ingilizce);

    const etiket = document.createElement("p");
    etiket.className = "etiket";
    etiket.textContent = "Hafta " + k.hafta;

    const tanim = document.createElement("p");
    tanim.textContent = k.tanim;

    const ornek = document.createElement("p");
    ornek.className = "ornek";
    ornek.textContent = "Örnek: " + k.ornek;

    kart.appendChild(baslik);
    kart.appendChild(etiket);
    kart.appendChild(tanim);
    kart.appendChild(ornek);
    kapsayici.appendChild(kart);
  }
}

function listeyiGuncelle() {
  const aranan = arama.value.toLocaleLowerCase("tr");
  const sonuc = kavramlar.filter(function (k) {
    return k.terim.toLocaleLowerCase("tr").includes(aranan) ||
      k.tanim.toLocaleLowerCase("tr").includes(aranan);
  });
  kartlariCiz(sonuc);
}

arama.addEventListener("input", listeyiGuncelle);

kavramlariYukle();