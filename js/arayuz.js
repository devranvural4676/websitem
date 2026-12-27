// arayuz.js: Ekrandaki tabloyu, rozeti ve sorgu sonucunu günceller

function hucreOlustur(metin) {
  const td = document.createElement("td");
  td.textContent = metin; // XSS güvenliği için textContent kullanılır
  return td;
}

function tabloyuCiz(liste) {
  const govde = document.getElementById("tabloGovde");
  const rozet = document.getElementById("toplamRozet");

  govde.innerHTML = "";
  rozet.textContent = `${liste.length} Kayıt`;

  if (liste.length === 0) {
    const tr = document.createElement("tr");
    const td = hucreOlustur("Henüz kayıtlı ilaç yok.");
    td.colSpan = 8;
    tr.appendChild(td);
    govde.appendChild(tr);
    return;
  }

  liste.forEach((ilac) => {
    const tr = document.createElement("tr");

    tr.appendChild(hucreOlustur(ilac.barkod));
    tr.appendChild(hucreOlustur(ilac.ad));

    const turTd = document.createElement("td");
    const turSpan = document.createElement("span");
    turSpan.className = ilac.tur === "Bitki İlacı" ? "tur-bitki" : "tur-vet";
    turSpan.textContent = ilac.tur;
    turTd.appendChild(turSpan);
    tr.appendChild(turTd);

    tr.appendChild(hucreOlustur(String(ilac.stok)));
    tr.appendChild(hucreOlustur(ilac.doz));
    tr.appendChild(hucreOlustur(ilac.kisitli_saat || "-"));
    tr.appendChild(hucreOlustur(tarihFormatla(ilac.skt)));

    const islemTd = document.createElement("td");
    const silBtn = document.createElement("button");
    silBtn.type = "button";
    silBtn.className = "btn-sil";
    silBtn.textContent = "Sil";
    silBtn.dataset.barkod = ilac.barkod;
    islemTd.appendChild(silBtn);
    tr.appendChild(islemTd);

    govde.appendChild(tr);
  });
}

function sonucGoster(ilac, barkod, gecersizMi) {
  const kutu = document.getElementById("sonucKutusu");
  kutu.className = "result";

  if (gecersizMi) {
    kutu.classList.add("hata");
    kutu.textContent = "Barkod 8-14 hane arasında sadece rakam olmalıdır.";
    return;
  }

  if (!ilac) {
    kutu.classList.add("hata");
    kutu.textContent = `${barkod} barkod numaralı ilaç bulunamadı.`;
    return;
  }

  kutu.classList.add("bulundu");
  kutu.textContent =
    `${ilac.ad} (${ilac.tur}) | Stok: ${ilac.stok} | Doz: ${ilac.doz} | ` +
    `Kısıtlı Saat: ${ilac.kisitli_saat || "-"} | SKT: ${tarihFormatla(ilac.skt)}`;
}

function mesajGoster(metin, tur) {
  const p = document.getElementById("formMesaj");
  p.textContent = metin;
  p.className = `msg ${tur}`;
}
