// veri.js: Örnek veriler ve tarayıcı hafızası (localStorage)

const DEPO_ANAHTARI = "ilac_kayitlari_sade_v1";

const ORNEK_VERILER = [
  {
    barkod: "8699546010123",
    ad: "AgroGuard Fungisit",
    tur: "Bitki İlacı",
    stok: 14,
    doz: "20 ml / 100 L su",
    kisitli_saat: "11:00 - 16:00",
    skt: "2027-06-15",
  },
  {
    barkod: "8699778801122",
    ad: "VetCure Antiparasit",
    tur: "Veteriner İlacı",
    stok: 8,
    doz: "1 ml / 50 kg",
    kisitli_saat: "Sağım sonrası",
    skt: "2027-11-30",
  },
];

function veriYukle() {
  const kayitli = localStorage.getItem(DEPO_ANAHTARI);
  if (!kayitli) {
    veriKaydet(ORNEK_VERILER);
    return ORNEK_VERILER.slice();
  }
  return JSON.parse(kayitli);
}

function veriKaydet(liste) {
  localStorage.setItem(DEPO_ANAHTARI, JSON.stringify(liste));
}

function tarihFormatla(tarih) {
  // 2027-06-15 -> 15.06.2027
  const parcalar = tarih.split("-");
  return `${parcalar[2]}.${parcalar[1]}.${parcalar[0]}`;
}
