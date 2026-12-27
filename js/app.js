// app.js: Form işlemleri, barkod sorgulama, silme ve sayfa başlangıcı

let ilaclar = [];

function barkodGecerliMi(barkod) {
  return /^\d{8,14}$/.test(barkod);
}

// 1) Barkod Sorgulama
function barkodAra(event) {
  event.preventDefault();
  const barkod = document.getElementById("barkodInput").value.trim();

  if (!barkodGecerliMi(barkod)) {
    sonucGoster(null, barkod, true);
    return;
  }

  const bulunan = ilaclar.find((ilac) => ilac.barkod === barkod);
  sonucGoster(bulunan, barkod, false);
}

// 2) Yeni İlaç Ekleme
function ilacEkle(event) {
  event.preventDefault();
  const form = event.target;
  const barkod = form.barkod.value.trim();

  if (!barkodGecerliMi(barkod)) {
    mesajGoster("Barkod 8-14 hane arasında sadece rakam olmalıdır.", "err");
    return;
  }

  if (ilaclar.some((ilac) => ilac.barkod === barkod)) {
    mesajGoster("Bu barkod zaten kayıtlı!", "err");
    return;
  }

  const yeniIlac = {
    barkod: barkod,
    ad: form.ad.value.trim(),
    tur: form.tur.value,
    stok: Number(form.stok.value),
    doz: form.doz.value.trim(),
    kisitli_saat: form.kisitli_saat.value.trim(),
    skt: form.skt.value,
  };

  ilaclar.push(yeniIlac);
  veriKaydet(ilaclar);
  tabloyuCiz(ilaclar);
  form.reset();
  mesajGoster(`"${yeniIlac.ad}" kaydedildi.`, "ok");
}

// 3) Kayıt Silme (Event Delegation)
function tabloTiklandi(event) {
  const silBtn = event.target.closest(".btn-sil");
  if (!silBtn) return;

  const barkod = silBtn.dataset.barkod;
  ilaclar = ilaclar.filter((ilac) => ilac.barkod !== barkod);
  veriKaydet(ilaclar);
  tabloyuCiz(ilaclar);
  mesajGoster("Kayıt silindi.", "ok");
}

// Sayfa açıldığında çalışır
document.addEventListener("DOMContentLoaded", () => {
  ilaclar = veriYukle();
  tabloyuCiz(ilaclar);

  document.getElementById("aramaFormu").addEventListener("submit", barkodAra);
  document.getElementById("eklemeFormu").addEventListener("submit", ilacEkle);
  document.getElementById("tabloGovde").addEventListener("click", tabloTiklandi);
});
