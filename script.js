// ==========================================================================
// 1. KONFIGURASI DASAR & PEMBUAT KOMPONEN HEADER / FOOTER
// ==========================================================================
const durasiSlider = 10000;
const fotoHero = ["Teluk Palu", "Panorama Kota Palu", "Sou Raja"];

const awalan = document.body.dataset.root || ".";
const aktif = document.body.dataset.menu || "beranda";
const halaman = (nama) => awalan + "/halaman/" + nama + ".html";
const aset = (nama) => awalan + "/assets/" + nama;
const beranda = awalan + "/index.html";

function ikon(nama) {
  return '<img src="' + aset(nama + ".svg") + '" alt="">';
}

const merek =
  '<a class="merek" href="' +
  beranda +
  '"><img src="' +
  aset("logo.png") +
  '" alt="Lambang Kota Palu"><span><small>PEMERINTAH</small><strong>Kota Palu</strong></span></a>';

function tautanMenu(nama, url, menu) {
  const sekarang = aktif === menu;
  return (
    '<a class="nav-link' +
    (sekarang ? ' aktif" aria-current="page' : "") +
    '" href="' +
    url +
    '">' +
    nama +
    "</a>"
  );
}

function dropdown(nama, kunci, daftar) {
  const tautan = daftar
    .map(([label, slug]) => '<a href="' + halaman(slug) + '">' + label + "</a>")
    .join("");
  return (
    '<div class="nav-item" data-dropdown>' +
    '<button type="button" class="nav-link' +
    (aktif === kunci ? " aktif" : "") +
    '" aria-expanded="false" aria-controls="menu-' +
    kunci +
    '"><span>' +
    nama +
    '</span><span aria-hidden="true">▾</span></button>' +
    '<div class="dropdown" id="menu-' +
    kunci +
    '"><div>' +
    tautan +
    "</div></div></div>"
  );
}

// Pasang Pita Siaran Darurat (di semua halaman) dan Sticky Glass Navbar
const kepala = document.querySelector("#kepala");
const pitaDarurat = document.createElement("div");
pitaDarurat.className = "pita-darurat";
pitaDarurat.innerHTML =
  '<div class="wadah pita-isi">' +
  '<button type="button" class="pita-tombol" data-dialog="darurat">' +
  '<span class="label-darurat"><span class="titik-sinyal" aria-hidden="true"></span><span data-label-pita>DARURAT</span></span>' +
  '<span class="pita-teks" data-teks-pita>Informasi bantuan darurat · periksa status kanal resmi Kota Palu</span>' +
  "</button>" +
  '<button type="button" class="pita-tutup" aria-label="Tutup sementara pita darurat" title="Tutup sementara">✕</button>' +
  "</div>";
kepala.before(pitaDarurat);

function sinkronTinggiPita() {
  const tinggi = pitaDarurat.hidden ? 0 : pitaDarurat.offsetHeight;
  document.documentElement.style.setProperty("--tinggi-pita", tinggi + "px");
}
new ResizeObserver(sinkronTinggiPita).observe(pitaDarurat);

kepala.innerHTML =
  '<nav class="navigasi wadah" aria-label="Navigasi utama">' +
  '<div class="nav-bar kaca">' +
  merek +
  '<div class="nav-menu" id="nav-panel">' +
  tautanMenu("Beranda", beranda, "beranda") +
  dropdown("Profil", "profil", [
    ["Profil Kota Palu", "profil"],
    ["Wilayah administrasi", "wilayah"],
  ]) +
  tautanMenu("Layanan", halaman("layanan"), "layanan") +
  dropdown("Informasi", "informasi", [
    ["Pengumuman & Edaran", "pengumuman"],
    ["Agenda Kota", "agenda"],
    ["Transparansi & Dokumen", "dokumen"],
  ]) +
  tautanMenu("Berita", halaman("berita"), "berita") +
  "</div>" +
  '<div class="nav-aksi">' +
  '<button type="button" class="tombol-tema" aria-pressed="false" aria-label="Mode gelap" title="Ganti mode terang/gelap">' +
  '<svg class="ikon-bulan" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z"/></svg>' +
  '<svg class="ikon-matahari" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>' +
  "</button>" +
  '<button type="button" class="nav-cari" data-cari="semua" aria-label="Cari layanan dan informasi">' +
  ikon("pencarian") +
  '<span class="teks-cari">Cari layanan &amp; informasi</span>' +
  '<kbd class="kbd-cari" aria-hidden="true">Ctrl K</kbd>' +
  "</button>" +
  '<button type="button" class="tombol-menu" aria-expanded="false" aria-controls="nav-panel" aria-label="Buka menu navigasi">' +
  '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">' +
  '<path class="garis-buka" d="M4 7h16M4 12h16M4 17h16" />' +
  '<path class="garis-tutup" d="M6 6l12 12M18 6L6 18" />' +
  "</svg></button>" +
  "</div></div></nav>";

// Pasang Footer seragam di seluruh halaman
const footer = document.querySelector("#footer");
footer.innerHTML =
  '<div class="wadah"><div class="empat">' +
  "<section>" +
  merek +
  "<p>Portal pelayanan dan informasi publik Pemerintah Kota Palu.</p>" +
  "<p>Jl. Balai Kota Timur No. 1, Tanamodindi, Kec. Mantikulore, Kota Palu, Sulawesi Tengah</p>" +
  '<a href="https://palukota.go.id/">Kanal resmi · palukota.go.id ↗</a>' +
  "</section>" +
  '<section><h2>Layanan digital</h2><nav aria-label="Layanan digital">' +
  '<a href="' + halaman("kependudukan") + '">Dokumen kependudukan</a>' +
  '<a href="' + halaman("layanan-perizinan") + '">Perizinan usaha</a>' +
  '<a href="https://palukota.go.id/layanan-ppid/">Informasi publik / PPID ↗</a>' +
  '<a href="https://jdih.palukota.go.id/">Produk hukum / JDIH ↗</a>' +
  '<a href="' + halaman("pengaduan") + '">Lapor masalah di Palu</a>' +
  "</nav></section>" +
  '<section><h2>Portal terintegrasi</h2><nav aria-label="Portal terintegrasi">' +
  '<a href="https://indonesia.go.id/">Pemerintah Indonesia ↗</a>' +
  '<a href="https://sultengprov.go.id/">Provinsi Sulawesi Tengah ↗</a>' +
  '<a href="https://www.lapor.go.id/">SP4N-LAPOR! ↗</a>' +
  '<a href="https://palukota.bps.go.id/">BPS Kota Palu ↗</a>' +
  "</nav></section>" +
  `<section>
    <h2>Terhubung dengan kami</h2>
    <p>Ikuti informasi dan kegiatan Kota Palu melalui media sosial resmi.</p>
    <div class="sosial">
      <a href="https://www.instagram.com/palu.kota/" aria-label="Instagram">${ikon("instagram")}</a>
      <a href="https://www.facebook.com/PaluMantap" aria-label="Facebook">${ikon("facebook")}</a>
      <a href="https://www.youtube.com/@DISKOMINFOSANTIKKOTAPALU" aria-label="YouTube">${ikon("youtube")}</a>
      <a href="https://twitter.com/pemkotpalu/" aria-label="X">${ikon("x")}</a>
    </div>
  </section></div>` +
  '<div class="footer-akhir">' +
  "<span>© Pemerintah Kota Palu. Dikelola oleh Diskominfo Kota Palu.</span>" +
  '<button type="button" class="kredit-tombol" data-dialog="kredit">Kredit &amp; lisensi foto ↗</button>' +
  "</div></div>";

// ==========================================================================
// 1a. MODE GELAP / TERANG (AKSESIBILITAS)
// --------------------------------------------------------------------------
// Atribut data-tema sudah dipasang skrip kecil di <head> (mengikuti pilihan
// tersimpan atau pengaturan sistem). Tombol di navbar mengganti & menyimpan
// pilihan; jika pengguna belum memilih, tema ikut berubah bersama sistem.
// ==========================================================================
const kunciTema = "tema-palu";
const temaSistemGelap = matchMedia("(prefers-color-scheme: dark)");
const tombolTema = kepala.querySelector(".tombol-tema");

function terapkanTema(tema) {
  document.documentElement.dataset.tema = tema;
  const gelap = tema === "gelap";
  tombolTema.setAttribute("aria-pressed", String(gelap));
}

terapkanTema(
  document.documentElement.dataset.tema || (temaSistemGelap.matches ? "gelap" : "terang"),
);

tombolTema.addEventListener("click", () => {
  const berikutnya = document.documentElement.dataset.tema === "gelap" ? "terang" : "gelap";
  try {
    localStorage.setItem(kunciTema, berikutnya);
  } catch {}
  const kurangiGerak = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (document.startViewTransition && !kurangiGerak) {
    document.startViewTransition(() => terapkanTema(berikutnya));
  } else {
    terapkanTema(berikutnya);
  }
});

temaSistemGelap.addEventListener("change", (e) => {
  let tersimpan = null;
  try {
    tersimpan = localStorage.getItem(kunciTema);
  } catch {}
  if (!tersimpan) terapkanTema(e.matches ? "gelap" : "terang");
});

// ==========================================================================
// 1b. EFEK "LIQUID GLASS" ALA iOS (DISTORSI LENSA, KHUSUS BROWSER CHROMIUM)
// --------------------------------------------------------------------------
// Tepi panel kaca membiaskan latar di belakangnya seperti lensa cembung,
// mengikuti bentuk panel (sudut membulat / pil). Hanya Chrome/Edge/Opera yang
// mendukung filter SVG pada backdrop-filter; Safari & Firefox otomatis tetap
// memakai blur biasa + kilau tepi dari styles.css.
//   skala : kekuatan biasan maksimum dalam piksel (0 = mati, 20 halus, 60 kuat)
//   tepi  : lebar pita tepi yang membiaskan, dalam piksel
//   zoom  : pembesaran isi lensa (0 = tanpa, 0.08 = 8% lebih besar)
//   pekat : buat hasil biasan tidak tembus pandang. Wajib untuk lensa di dalam
//           panel kaca lain (latarnya semi-transparan) agar teks asli tidak
//           tampak ganda di bawah teks yang diperbesar.
// Profil pertama yang cocok dipakai. Blur/saturasi diatur di styles.css.
// ==========================================================================
const distorsiKaca = {
  aktif: true,
  profil: [
    { pilih: ".nav-lensa", skala: 22, tepi: 16, zoom: 0.12 },
    { pilih: ".lensa-pil", skala: 18, tepi: 12, zoom: 0.12 },
    { pilih: ".kartu-kaca", skala: 60, tepi: 30, zoom: 0 },
    { pilih: "dialog", skala: 56, tepi: 28, zoom: 0 },
    { pilih: ".dropdown > div", skala: 44, tepi: 18, zoom: 0 },
    { pilih: ".nav-menu", skala: 48, tepi: 22, zoom: 0 },
    { pilih: ".kaca", skala: 64, tepi: 28, zoom: 0.03 },
  ],
};
const pemilihKacaCair = ".kaca, .kartu-kaca, dialog, .dropdown > div, .nav-menu";

const dukungKacaCair =
  distorsiKaca.aktif &&
  !!navigator.userAgentData?.brands?.some((b) => b.brand === "Chromium");

// Peta perpindahan: merah = geser horizontal, hijau = geser vertikal, 128 = diam.
// Untuk tiap piksel dihitung jaraknya ke tepi persegi membulat; di pita tepi,
// piksel diambil dari arah dalam panel dengan kekuatan yang meluruh halus
// (lengkung lensa cembung), ditambah tarikan ke pusat untuk efek pembesaran.
const cachePeta = new Map();
function petaDistorsi(lebar, tinggi, radius, tepi, zoom, skala) {
  const kunci = [lebar, tinggi, radius, tepi, zoom, skala].join("|");
  if (cachePeta.has(kunci)) return cachePeta.get(kunci);

  const kanvas = document.createElement("canvas");
  kanvas.width = lebar;
  kanvas.height = tinggi;
  const konteks = kanvas.getContext("2d");
  const gambar = konteks.createImageData(lebar, tinggi);
  const data = gambar.data;

  const hx = lebar / 2;
  const hy = tinggi / 2;
  const r = Math.min(radius, hx, hy);
  // Pita tepi tidak boleh melebihi radius agar tidak muncul garis diagonal
  const pita = Math.max(1, Math.min(tepi, Math.max(r, 6), hx, hy));
  const bx = hx - r;
  const by = hy - r;

  for (let y = 0; y < tinggi; y++) {
    const py = y + 0.5 - hy;
    for (let x = 0; x < lebar; x++) {
      const px = x + 0.5 - hx;
      const qx = Math.abs(px) - bx;
      const qy = Math.abs(py) - by;
      let jarak, nx, ny;
      if (qx > 0 && qy > 0) {
        const l = Math.hypot(qx, qy);
        jarak = r - l;
        nx = (qx / l) * Math.sign(px);
        ny = (qy / l) * Math.sign(py);
      } else if (qx > qy) {
        jarak = r - qx;
        nx = Math.sign(px);
        ny = 0;
      } else {
        jarak = r - qy;
        nx = 0;
        ny = Math.sign(py);
      }

      let dx = 0;
      let dy = 0;
      if (jarak < pita) {
        const t = Math.max(0, jarak) / pita;
        const kuat = (1 - t) * (1 - t) * (1 - t * 0.5);
        dx = -nx * kuat;
        dy = -ny * kuat;
      }
      if (zoom) {
        // Tarik sampel ke pusat sebanding jarak → isi tampak membesar merata
        dx -= (px * zoom) / skala;
        dy -= (py * zoom) / skala;
      }

      const i = (y * lebar + x) * 4;
      data[i] = 128 + Math.max(-1, Math.min(1, dx)) * 127;
      data[i + 1] = 128 + Math.max(-1, Math.min(1, dy)) * 127;
      data[i + 2] = 128;
      data[i + 3] = 255;
    }
  }

  konteks.putImageData(gambar, 0, 0);
  const url = kanvas.toDataURL();
  cachePeta.set(kunci, url);
  return url;
}

let wadahFilter = null;
let nomorFilter = 0;
const ukuranTerakhir = new WeakMap();

if (dukungKacaCair) {
  wadahFilter = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  wadahFilter.setAttribute("aria-hidden", "true");
  wadahFilter.setAttribute("width", "0");
  wadahFilter.setAttribute("height", "0");
  wadahFilter.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
  document.body.prepend(wadahFilter);
  document.documentElement.classList.add("kaca-cair");
}

// Pasang/perbarui filter biasan untuk satu panel. Ukuran boleh diberikan
// langsung (mis. ukuran tujuan lensa nav yang sedang beranimasi).
function aturKacaCair(panel, lebar = panel.offsetWidth, tinggi = panel.offsetHeight) {
  if (!wadahFilter) return;
  const profil = distorsiKaca.profil.find((p) => panel.matches(p.pilih));
  if (!profil || profil.skala <= 0) return;

  lebar = Math.round(lebar);
  tinggi = Math.round(tinggi);
  if (!lebar || !tinggi) return;
  const radius = parseFloat(getComputedStyle(panel).borderTopLeftRadius) || 0;
  const kunci = lebar + "x" + tinggi + "r" + radius;
  if (ukuranTerakhir.get(panel) === kunci) return;
  ukuranTerakhir.set(panel, kunci);

  if (!panel.dataset.kacaCair) panel.dataset.kacaCair = "kaca-cair-" + ++nomorFilter;
  const id = panel.dataset.kacaCair;

  let filter = wadahFilter.querySelector("#" + id);
  if (!filter) {
    filter = document.createElementNS("http://www.w3.org/2000/svg", "filter");
    filter.id = id;
    filter.setAttribute("filterUnits", "userSpaceOnUse");
    filter.setAttribute("primitiveUnits", "userSpaceOnUse");
    filter.setAttribute("color-interpolation-filters", "sRGB");
    filter.setAttribute("x", "0");
    filter.setAttribute("y", "0");
    wadahFilter.append(filter);
  }
  filter.setAttribute("width", lebar);
  filter.setAttribute("height", tinggi);
  filter.innerHTML =
    '<feImage href="' + petaDistorsi(lebar, tinggi, radius, profil.tepi, profil.zoom, profil.skala) +
    '" x="0" y="0" width="' + lebar + '" height="' + tinggi +
    '" preserveAspectRatio="none" result="peta"/>' +
    '<feDisplacementMap in="SourceGraphic" in2="peta" scale="' + profil.skala * 2 +
    '" xChannelSelector="R" yChannelSelector="G"/>' +
    (profil.pekat
      ? '<feComponentTransfer><feFuncA type="linear" slope="6"/></feComponentTransfer>'
      : "");
  panel.style.setProperty("--kaca-cair-peta", "url(#" + id + ")");
}

if (dukungKacaCair) {
  const pengamatKaca = new ResizeObserver((entri) =>
    entri.forEach((e) => aturKacaCair(e.target)),
  );
  document.querySelectorAll(pemilihKacaCair).forEach((panel) => pengamatKaca.observe(panel));
}

// ==========================================================================
// 2. EFEK STICKY NAVBAR, MENU MOBILE (HAMBURGER), & DROPDOWN
// ==========================================================================
function perbaruiStatusGulir() {
  kepala.classList.toggle("tergulir", window.scrollY > 36);
}
window.addEventListener("scroll", perbaruiStatusGulir, { passive: true });
perbaruiStatusGulir();

const navBar = kepala.querySelector(".nav-bar");
const tombolMenu = kepala.querySelector(".tombol-menu");
const layarDesktop = matchMedia("(min-width: 961px)");
const hoverDesktop = matchMedia("(min-width: 961px) and (hover: hover) and (pointer: fine)");
const dropdowns = [...document.querySelectorAll("[data-dropdown]")];

function aturMenu(item, terbuka) {
  item.querySelector("button").setAttribute("aria-expanded", String(terbuka));
  item.querySelector(".dropdown").inert = !terbuka;
}

function tutupMenuLain(kecuali) {
  dropdowns.forEach((item) => {
    if (item !== kecuali) aturMenu(item, false);
  });
}

function aturDrawerMobile(terbuka) {
  navBar.classList.toggle("menu-terbuka", terbuka);
  tombolMenu.setAttribute("aria-expanded", String(terbuka));
  tombolMenu.setAttribute(
    "aria-label",
    terbuka ? "Tutup menu navigasi" : "Buka menu navigasi",
  );
  if (!terbuka) tutupMenuLain(null);
}

tombolMenu.addEventListener("click", () => {
  const sedangTerbuka = tombolMenu.getAttribute("aria-expanded") === "true";
  aturDrawerMobile(!sedangTerbuka);
});

layarDesktop.addEventListener("change", (e) => {
  if (e.matches) aturDrawerMobile(false);
});

dropdowns.forEach((item) => {
  const tombol = item.querySelector("button");
  let jedaKeluar;
  aturMenu(item, false);

  item.addEventListener("pointerenter", () => {
    clearTimeout(jedaKeluar);
    if (hoverDesktop.matches) {
      tutupMenuLain(item);
      aturMenu(item, true);
    }
  });

  item.addEventListener("pointerleave", () => {
    if (hoverDesktop.matches) {
      jedaKeluar = setTimeout(() => {
        if (!item.contains(document.activeElement)) aturMenu(item, false);
      }, 100);
    }
  });

  tombol.addEventListener("click", (event) => {
    const terbuka = tombol.getAttribute("aria-expanded") === "true";
    tutupMenuLain(item);
    aturMenu(item, event.detail > 0 && hoverDesktop.matches ? true : !terbuka);
  });

  item.addEventListener("focusout", (event) => {
    if (layarDesktop.matches && !item.contains(event.relatedTarget)) {
      aturMenu(item, false);
    }
  });
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".nav-bar")) {
    tutupMenuLain(null);
    if (navBar.classList.contains("menu-terbuka")) aturDrawerMobile(false);
  }
});

// Sorotan lensa "liquid glass" yang meluncur di menu desktop.
// Lensa berada DI BAWAH teks: lensa membiaskan latar, sedangkan teks item yang
// disorot (.disorot) diperbesar lewat CSS agar tetap tajam (tidak ikut
// dirasterisasi filter). Saat berpindah item, lensa melar lalu memantul.
function pasangSorotanMenu() {
  const menu = kepala.querySelector(".nav-menu");
  const terpilih = menu.querySelector(".nav-link.aktif");
  const lensa = document.createElement("span");
  lensa.className = "nav-lensa";
  lensa.setAttribute("aria-hidden", "true");
  menu.append(lensa);

  let awalTerakhir = null;
  let jedaMelar;

  function sorot(item) {
    if (!item || !layarDesktop.matches) {
      menu.querySelectorAll(".nav-link.disorot").forEach((el) => el.classList.remove("disorot"));
      menu.classList.remove("bersorot");
      awalTerakhir = null;
      return;
    }
    const kotakMenu = menu.getBoundingClientRect();
    const kotakItem = item.getBoundingClientRect();
    if (!kotakItem.width) return;
    const awal = kotakItem.left - kotakMenu.left;

    // Efek melar hanya saat lensa benar-benar berpindah dari item lain
    if (awalTerakhir !== null && Math.abs(awal - awalTerakhir) > 1) {
      lensa.classList.add("melar");
      clearTimeout(jedaMelar);
      jedaMelar = setTimeout(() => lensa.classList.remove("melar"), 170);
    }
    awalTerakhir = awal;

    menu.querySelectorAll(".nav-link.disorot").forEach((el) => el.classList.remove("disorot"));
    item.classList.add("disorot");
    menu.style.setProperty("--awal", awal + "px");
    menu.style.setProperty("--panjang", kotakItem.width + "px");
    aturKacaCair(lensa, kotakItem.width, lensa.offsetHeight || 44);
    menu.classList.add("bersorot");
  }

  menu.querySelectorAll(".nav-link").forEach((item) => {
    item.addEventListener("pointerenter", () => sorot(item));
    item.addEventListener("focus", () => sorot(item));
  });

  menu.addEventListener("pointerleave", () => {
    sorot(menu.querySelector(".nav-link:focus-visible") || terpilih);
  });

  menu.addEventListener("focusout", (event) => {
    if (!menu.contains(event.relatedTarget)) sorot(terpilih);
  });

  new ResizeObserver(() => sorot(terpilih)).observe(menu);
  if (document.fonts?.ready) document.fonts.ready.then(() => sorot(terpilih));
}
pasangSorotanMenu();

// ==========================================================================
// 3. PANEL DIALOG (PENCARIAN, BANTUAN DARURAT, & KREDIT FOTO)
// ==========================================================================
const lapisanDialog = document.createElement("div");
lapisanDialog.innerHTML = `
<dialog id="pencarian" aria-labelledby="judul-pencarian">
  <div class="panel">
    <div class="panel-judul">
      <h2 id="judul-pencarian" class="sr-saja">Cari layanan dan informasi</h2>
      <form class="form-cari">
        ${ikon("pencarian-panel")}
        <input aria-label="Kata kunci pencarian" placeholder="Cari layanan, pengumuman, berita, atau dokumen…" type="search" autocomplete="off">
      </form>
      <button class="tombol" type="button" data-tutup aria-label="Tutup pencarian">ESC</button>
    </div>
    <p class="status" id="status-cari" role="status" aria-live="polite"></p>
    <div class="hasil-pencarian"></div>
    <div class="panel-bawah">
      <div class="panel-catatan">
        <span data-panduan-cari>Contoh kata kunci populer</span>
        <span>↑↓ pilih · Enter buka · ESC tutup</span>
      </div>
      <div class="daftar-pil">
        <button type="button" class="pil" data-contoh="KTP">KTP</button>
        <button type="button" class="pil" data-contoh="NIB">NIB</button>
        <button type="button" class="pil" data-contoh="aduan">aduan</button>
        <button type="button" class="pil" data-contoh="APBD">APBD</button>
      </div>
    </div>
  </div>
</dialog>

<dialog id="darurat" aria-labelledby="judul-darurat">
  <div class="panel">
    <div class="panel-judul">
      <h2 id="judul-darurat">Informasi bantuan darurat</h2>
      <button class="tombol" type="button" data-tutup aria-label="Tutup bantuan darurat">ESC</button>
    </div>
    <p class="status">Status kanal Kota Palu • periksa rujukan resmi</p>
    <div class="hasil-pencarian">
      <article>
        <span class="tanggal">STATUS</span>
        <div>
          <strong>Operasional 112 di Palu belum terverifikasi</strong>
          <small>Pastikan informasi nomor darurat daerah melalui kanal resmi Pemerintah Kota Palu.</small>
        </div>
      </article>
      <a href="https://palukota.go.id/rumah-sakit/">
        <span class="tanggal">KESEHATAN</span>
        <div>
          <strong>Daftar rumah sakit Kota Palu</strong>
          <small>Lihat daftar fasilitas kesehatan dan alamat di situs Pemkot.</small>
        </div>
        ${ikon("panah-panel")}
      </a>
      <a href="https://laporwalikota.palukota.go.id/pengaduan/form">
        <span class="tanggal">ADUAN</span>
        <div>
          <strong>Lapor masalah layanan publik</strong>
          <small>Gunakan formulir ini untuk aduan fasilitas dan layanan non-darurat.</small>
        </div>
        ${ikon("panah-panel")}
      </a>
    </div>
    <div class="simulasi-siaran">
      <span>Simulasi Papan Siaran Bencana (Demo Presentasi):</span>
      <div class="daftar-pil" aria-label="Pilih mode simulasi siaran darurat">
        <button type="button" class="pil aktif" data-mode-siaran="normal" aria-pressed="true">Status Normal</button>
        <button type="button" class="pil" data-mode-siaran="gempa" aria-pressed="false">Simulasi Gempa</button>
        <button type="button" class="pil" data-mode-siaran="cuaca" aria-pressed="false">Simulasi Cuaca</button>
      </div>
    </div>
    <div class="panel-bawah panel-catatan">
      <a href="https://jdih.komdigi.go.id/produk_hukum/view/id/539/t/peraturan+menteri+komunikasi+dan+informatika+nomor+10+tahun+2016+tanggal+15+juli+2016">Lihat regulasi layanan 112 ↗</a>
      <span>ESC untuk menutup</span>
    </div>
  </div>
</dialog>

<dialog id="kredit" aria-labelledby="judul-kredit">
  <div class="panel">
    <div class="panel-judul">
      <h2 id="judul-kredit">Kredit &amp; lisensi foto</h2>
      <button class="tombol" type="button" data-tutup>Tutup</button>
    </div>
    <p><a href="https://commons.wikimedia.org/wiki/File:Teluk_Palu,_Sulawesi_Tengah.jpg">Teluk Palu · a_rabin</a> · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a></p>
    <p><a href="https://commons.wikimedia.org/wiki/File:Kota_Palu.jpg">Panorama Kota Palu · Fitrianiidris1981</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></p>
    <p><a href="https://commons.wikimedia.org/wiki/File:Sou_Raja_or_Banua_Oge,_Palu,_Central_Sulawesi_2018-09-17_01.jpg">Sou Raja · Crisco 1492</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></p>
    <p>Foto disesuaikan ukurannya untuk tata letak halaman.</p>
  </div>
</dialog>`;
document.body.append(lapisanDialog);

// Buka tautan eksternal secara aman di tab baru
document.querySelectorAll('a[href^="https://"]').forEach((tautan) => {
  tautan.target = "_blank";
  tautan.rel = "noopener noreferrer";
});

let pemicuDialog = null;
function bukaDialog(id, pemicu) {
  pemicuDialog = pemicu;
  if (navBar.classList.contains("menu-terbuka")) aturDrawerMobile(false);
  document.getElementById(id).showModal();
}

function tutupDialog(dialog) {
  if (dialog.open) dialog.close();
}

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog
    .querySelector("[data-tutup]")
    .addEventListener("click", () => tutupDialog(dialog));

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) tutupDialog(dialog);
  });

  dialog.addEventListener("close", () => pemicuDialog?.focus());
});

document.querySelectorAll("[data-dialog]").forEach((tombol) => {
  tombol.addEventListener("click", () =>
    bukaDialog(tombol.dataset.dialog, tombol),
  );
});

// Kontrol Tutup Sementara & Simulasi Mode Siaran Pita Darurat
const daftarModeSiaran = {
  normal: {
    label: "DARURAT",
    teks: "Informasi bantuan darurat · periksa status kanal resmi Kota Palu",
    kelas: "",
  },
  gempa: {
    label: "SIAGA GEMPA",
    teks: "SIMULASI BMKG: Gempa M 5,8 dirasakan di Palu · Utamakan evakuasi ke ruang terbuka aman →",
    kelas: "mode-gempa",
  },
  cuaca: {
    label: "WASPADA CUACA",
    teks: "SIMULASI BMKG: Potensi hujan lebat & pasang air laut di pesisir Teluk Palu →",
    kelas: "mode-cuaca",
  },
};

function terapkanModeSiaran(namaMode) {
  const mode = daftarModeSiaran[namaMode] ? namaMode : "normal";
  const info = daftarModeSiaran[mode];
  pitaDarurat.className = "pita-darurat" + (info.kelas ? " " + info.kelas : "");
  pitaDarurat.querySelector("[data-label-pita]").textContent = info.label;
  pitaDarurat.querySelector("[data-teks-pita]").textContent = info.teks;

  document.querySelectorAll("[data-mode-siaran]").forEach((btn) => {
    const dipilih = btn.dataset.modeSiaran === mode;
    btn.classList.toggle("aktif", dipilih);
    btn.setAttribute("aria-pressed", String(dipilih));
  });
}

pitaDarurat.querySelector(".pita-tutup").addEventListener("click", () => {
  pitaDarurat.hidden = true;
  sinkronTinggiPita();
  try {
    sessionStorage.setItem("palu-pita-ditutup", "1");
  } catch {}
});

document.querySelectorAll("[data-mode-siaran]").forEach((tombol) => {
  tombol.addEventListener("click", () => {
    const mode = tombol.dataset.modeSiaran;
    pitaDarurat.hidden = false;
    terapkanModeSiaran(mode);
    sinkronTinggiPita();
    try {
      sessionStorage.removeItem("palu-pita-ditutup");
      sessionStorage.setItem("palu-mode-siaran", mode);
    } catch {}
  });
});

try {
  terapkanModeSiaran(sessionStorage.getItem("palu-mode-siaran") || "normal");
  if (sessionStorage.getItem("palu-pita-ditutup") === "1") {
    pitaDarurat.hidden = true;
  }
} catch {}
sinkronTinggiPita();

// Pintasan Keyboard Global (Escape untuk menu, Ctrl+K untuk pencarian)
document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    const tombolCari = kepala.querySelector("[data-cari]");
    if (panelCari.open) {
      inputCari.focus();
      inputCari.select();
    } else {
      bukaPencarian("semua", tombolCari);
    }
    return;
  }

  if (event.key === "Escape") {
    const dropdownTerbuka = dropdowns.find(
      (item) =>
        item.querySelector("button").getAttribute("aria-expanded") === "true",
    );
    if (dropdownTerbuka) {
      aturMenu(dropdownTerbuka, false);
      dropdownTerbuka.querySelector("button").focus();
    } else if (navBar.classList.contains("menu-terbuka")) {
      aturDrawerMobile(false);
      tombolMenu.focus();
    }
  }
});

// ==========================================================================
// 4. LOGIKA PENCARIAN INSTAN & NAVIGASI KEYBOARD
// ==========================================================================
const panelCari = document.querySelector("#pencarian");
const inputCari = panelCari.querySelector("input");
const daftarHasil = panelCari.querySelector(".hasil-pencarian");
let jenisCari = "semua";
let indeksAktif = 0;

function perbaruiSorotanHasil() {
  const daftarTautan = [...daftarHasil.querySelectorAll("a")];
  daftarTautan.forEach((tautan, i) => {
    tautan.classList.toggle("aktif", i === indeksAktif);
  });
  if (daftarTautan[indeksAktif]) {
    daftarTautan[indeksAktif].scrollIntoView({ block: "nearest" });
  }
}

function cariKonten() {
  const kata = inputCari.value
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  const hasil = indeksPencarian.filter((item) => {
    const isi = (
      item.judul +
      " " +
      item.kategori +
      " " +
      item.kataKunci
    ).toLowerCase();
    const cocokJenis =
      jenisCari === "semua" ||
      (item.kategori === "Berita" && item.slug !== "berita");
    return cocokJenis && kata.every((k) => isi.includes(k));
  });

  daftarHasil.replaceChildren();
  panelCari.querySelector("#status-cari").textContent = kata.length
    ? hasil.length
      ? hasil.length + " hasil ditemukan"
      : "Tidak ada hasil. Coba gunakan kata kunci lain."
    : "Akses cepat layanan populer";

  const tampilAksesCepat = jenisCari === "semua" && kata.length === 0;
  const ditampilkan = tampilAksesCepat ? hasil.slice(0, 7) : hasil;

  ditampilkan.forEach((item, indeks) => {
    const tautan = document.createElement("a");
    tautan.href = halaman(item.slug);

    const kategori = document.createElement("span");
    kategori.className = "tanggal";
    kategori.textContent = item.kategori;

    const deskripsi = document.createElement("div");
    const judul = document.createElement("strong");
    judul.textContent =
      tampilAksesCepat && item.judulCepat ? item.judulCepat : item.judul;
    deskripsi.append(judul);

    if (item.ringkasan) {
      const ringkasan = document.createElement("small");
      ringkasan.textContent = item.ringkasan;
      deskripsi.append(ringkasan);
    }

    const panah = document.createElement("img");
    panah.src = aset("panah-panel.svg");
    panah.alt = "";

    tautan.append(kategori, deskripsi, panah);
    tautan.addEventListener("pointerenter", () => {
      indeksAktif = indeks;
      perbaruiSorotanHasil();
    });
    daftarHasil.append(tautan);
  });

  indeksAktif = ditampilkan.length ? 0 : -1;
  perbaruiSorotanHasil();
}

function bukaPencarian(jenis, pemicu, kata = "") {
  jenisCari = jenis;
  inputCari.value = kata;
  panelCari.querySelector("#judul-pencarian").textContent =
    jenis === "Berita" ? "Cari berita" : "Cari layanan dan informasi";
  panelCari.querySelector("[data-contoh]").parentElement.hidden =
    jenis === "Berita";
  panelCari.querySelector("[data-panduan-cari]").hidden = jenis === "Berita";
  inputCari.placeholder =
    jenis === "Berita"
      ? "Cari judul atau kata kunci berita…"
      : "Cari layanan, pengumuman, berita, atau dokumen…";
  cariKonten();
  bukaDialog("pencarian", pemicu);
  inputCari.focus({ preventScroll: true });
}

panelCari.querySelector("form").addEventListener("submit", (event) => {
  event.preventDefault();
  const tautanTerpilih = daftarHasil.querySelectorAll("a")[indeksAktif];
  if (tautanTerpilih) tautanTerpilih.click();
});

inputCari.addEventListener("input", cariKonten);
inputCari.addEventListener("keydown", (event) => {
  const daftarTautan = daftarHasil.querySelectorAll("a");
  if (!daftarTautan.length) return;

  if (event.key === "ArrowDown") {
    event.preventDefault();
    indeksAktif = (indeksAktif + 1) % daftarTautan.length;
    perbaruiSorotanHasil();
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    indeksAktif = (indeksAktif - 1 + daftarTautan.length) % daftarTautan.length;
    perbaruiSorotanHasil();
  }
});

panelCari.querySelectorAll("[data-contoh]").forEach((tombol) =>
  tombol.addEventListener("click", () => {
    inputCari.value = tombol.dataset.contoh;
    cariKonten();
    inputCari.focus();
  }),
);

document.querySelectorAll("[data-cari]").forEach((tombol) =>
  tombol.addEventListener("click", () =>
    bukaPencarian(tombol.dataset.cari, tombol),
  ),
);

const cariBerita = document.querySelector("#form-berita");
if (cariBerita) {
  cariBerita.addEventListener("submit", (event) => {
    event.preventDefault();
    bukaPencarian(
      "Berita",
      cariBerita.querySelector("button"),
      cariBerita.querySelector("input").value,
    );
  });
}

// ==========================================================================
// 5. SLIDER FOTO HERO BERANDA
// ==========================================================================
const kurangiGerakan = matchMedia("(prefers-reduced-motion: reduce)");
const slider = document.querySelector(".slider");
if (slider) {
  const foto = [...document.querySelectorAll(".hero-foto img")];
  const indikator = [...slider.querySelectorAll("[data-foto]")];
  let indeks = 0;
  let timer;
  let disentuhMouse = false;
  let fokusKeyboard = false;

  function tampilkanFoto(nomor) {
    const nama = slider.querySelector("[data-nama-foto]");
    indeks = nomor;
    foto.forEach((gambar, i) => gambar.classList.toggle("aktif", i === nomor));
    indikator.forEach((butir, i) =>
      butir.setAttribute("aria-current", i === nomor ? "true" : "false"),
    );
    nama.textContent = fotoHero[nomor];
  }

  function aturTimer() {
    clearTimeout(timer);
    if (
      !kurangiGerakan.matches &&
      !disentuhMouse &&
      !fokusKeyboard &&
      !document.hidden
    ) {
      timer = setTimeout(() => {
        tampilkanFoto((indeks + 1) % foto.length);
        aturTimer();
      }, durasiSlider);
    }
  }

  indikator.forEach((butir, i) =>
    butir.addEventListener("click", () => {
      tampilkanFoto(i);
      aturTimer();
    }),
  );

  const areaHero = document.querySelector(".hero");
  areaHero.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") {
      disentuhMouse = true;
      aturTimer();
    }
  });
  areaHero.addEventListener("pointerleave", () => {
    disentuhMouse = false;
    aturTimer();
  });

  slider.addEventListener("focusin", (event) => {
    fokusKeyboard = event.target.matches(":focus-visible");
    aturTimer();
  });
  slider.addEventListener("focusout", () => {
    fokusKeyboard = false;
    aturTimer();
  });

  document.addEventListener("visibilitychange", aturTimer);
  kurangiGerakan.addEventListener("change", aturTimer);
  tampilkanFoto(0);
  aturTimer();
}

// ==========================================================================
// 6. FILTER BERITA & TAB 8 KECAMATAN (SOROTAN PIL SEDERHANA)
// ==========================================================================
function pasangSorotanPil(daftarTombol, ubahIsi) {
  const tombol = [...daftarTombol];
  if (!tombol.length) return;

  const grup = tombol[0].parentElement;
  grup.classList.add("kelompok-pil");

  const sorotan = document.createElement("span");
  sorotan.className = "sorotan-pil";
  sorotan.setAttribute("aria-hidden", "true");
  grup.prepend(sorotan);

  let pilihan = grup.querySelector('[aria-pressed="true"]') || tombol[0];
  let jedaMelar;

  // Lensa melar sebentar saat berpindah lalu memantul ke bentuk pil (CSS .melar)
  function melarkan() {
    sorotan.classList.add("melar");
    clearTimeout(jedaMelar);
    jedaMelar = setTimeout(() => sorotan.classList.remove("melar"), 170);
  }

  function posisikanSorotan() {
    sorotan.style.left = pilihan.offsetLeft + "px";
    sorotan.style.top = pilihan.offsetTop + "px";
    sorotan.style.width = pilihan.offsetWidth + "px";
    sorotan.style.height = pilihan.offsetHeight + "px";
  }

  const pengamatUkuran = new ResizeObserver(posisikanSorotan);
  pengamatUkuran.observe(grup);
  tombol.forEach((b) => pengamatUkuran.observe(b));
  posisikanSorotan();

  tombol.forEach((button) =>
    button.addEventListener("click", () => {
      if (button === pilihan) return;
      pilihan = button;
      tombol.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      melarkan();
      posisikanSorotan();
      ubahIsi(button);
    }),
  );
}

document.querySelectorAll("[data-bagian-berita]").forEach((bagian) => {
  pasangSorotanPil(bagian.querySelectorAll("[data-filter-berita]"), (button) => {
    const kategori = button.dataset.filterBerita;
    bagian.querySelectorAll("[data-kategori-berita]").forEach((kartu) => {
      kartu.hidden =
        kategori !== "Semua" && kartu.dataset.kategoriBerita !== kategori;
    });
    const jumlah = bagian.querySelector("[data-jumlah-artikel]");
    if (jumlah) {
      jumlah.textContent =
        bagian.querySelectorAll("[data-kategori-berita]:not([hidden])").length +
        " artikel";
    }
  });
});

const tombolWilayah = document.querySelectorAll("[data-pilih-wilayah]");
if (tombolWilayah.length) {
  pasangSorotanPil(tombolWilayah, (button) => {
    tombolWilayah.forEach((b) => b.classList.toggle("aktif", b === button));
    document.querySelectorAll("[data-wilayah]").forEach((panel) => {
      panel.hidden = panel.dataset.wilayah !== button.dataset.pilihWilayah;
    });
  });
}

// ==========================================================================
// 7. SURVEI PENILAIAN BINTANG (LOCALSTORAGE)
// ==========================================================================
const survei = document.querySelector("#penilaian");
if (survei) {
  const form = survei.querySelector("form");
  const daftarBintang = [...survei.querySelectorAll("[data-bintang]")];
  const tombolKirim = form.querySelector("button");
  const tombolUlangi = survei.querySelector("[data-ulangi]");
  const pesanStatus = survei.querySelector("[role=status]");
  const kunciSimpan = "palu-penilaian-demo";
  let nilaiBintang = 0;

  const svgBintang =
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.93 5.94 6.56.95-4.74 4.62 1.12 6.53L12 17.45l-5.87 3.09 1.12-6.53-4.74-4.62 6.56-.95L12 2.5z"/></svg>';
  daftarBintang.forEach((button) => {
    button.innerHTML = svgBintang;
  });

  function tampilkanBintang(jumlahSorot) {
    daftarBintang.forEach((button, i) => {
      button.classList.toggle("pratinjau", i < jumlahSorot);
      button.classList.toggle("aktif", i < nilaiBintang);
      button.setAttribute("aria-pressed", String(i + 1 === nilaiBintang));
    });
  }

  function pilihBintang(nilai) {
    nilaiBintang = nilai;
    tampilkanBintang(nilai);
    tombolKirim.disabled = nilai === 0;
  }

  function tandaiSelesai() {
    pesanStatus.textContent =
      "Terima kasih atas masukan Anda. Penilaian tersimpan di browser ini.";
    tombolUlangi.hidden = false;
    form.hidden = true;
    daftarBintang.forEach((s) => {
      s.disabled = true;
    });
  }

  daftarBintang.forEach((button, i) => {
    button.addEventListener("pointerenter", (event) => {
      if (!button.disabled && event.pointerType === "mouse") {
        tampilkanBintang(i + 1);
      }
    });
    button.addEventListener("click", () => pilihBintang(i + 1));
  });

  survei
    .querySelector(".rating")
    .addEventListener("pointerleave", () => tampilkanBintang(nilaiBintang));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!nilaiBintang) return;
    try {
      localStorage.setItem(
        kunciSimpan,
        JSON.stringify({
          bintang: nilaiBintang,
          masukan: form.elements.masukan.value.trim(),
        }),
      );
      tandaiSelesai();
    } catch {
      pesanStatus.textContent =
        "Penilaian demo tidak dapat disimpan pada mode browser ini.";
    }
  });

  tombolUlangi.addEventListener("click", () => {
    try {
      localStorage.removeItem(kunciSimpan);
    } catch {
      pesanStatus.textContent = "Data penilaian tidak dapat dihapus.";
      return;
    }
    form.reset();
    form.hidden = false;
    tombolUlangi.hidden = true;
    daftarBintang.forEach((s) => {
      s.disabled = false;
    });
    pilihBintang(0);
    pesanStatus.textContent =
      "Pilih satu bintang untuk mengaktifkan tombol Kirim.";
    daftarBintang[0].focus();
  });

  try {
    const tersimpan = JSON.parse(localStorage.getItem(kunciSimpan));
    if (tersimpan?.bintang >= 1 && tersimpan.bintang <= 5) {
      pilihBintang(tersimpan.bintang);
      tandaiSelesai();
    }
  } catch {
    /* Abaikan jika akses penyimpanan dibatasi browser */
  }
}

// ==========================================================================
// 8. PENANDA BAGIAN AKTIF DI PROFIL & PETA INTERAKTIF WILAYAH
// ==========================================================================
// "Jelajahi bagian profil": tanpa penanda aktif; sorotan hanya muncul saat
// hover/fokus berupa lensa liquid glass yang meluncur antar-pil (bisa pindah
// baris karena pil dapat terbungkus ke baris berikutnya).
function pasangLensaHover(wadah, pemilihItem) {
  if (!wadah) return;
  wadah.classList.add("berlensa");
  const lensa = document.createElement("span");
  lensa.className = "lensa-pil";
  lensa.setAttribute("aria-hidden", "true");
  wadah.append(lensa);

  const bisaHover = matchMedia("(hover: hover) and (pointer: fine)");
  let posisiTerakhir = null;
  let jedaMelar;

  function sorot(item) {
    wadah.querySelectorAll(".disorot").forEach((el) => el.classList.remove("disorot"));
    if (!item) {
      wadah.classList.remove("bersorot");
      posisiTerakhir = null;
      return;
    }
    const x = item.offsetLeft;
    const y = item.offsetTop;
    const posisi = x + "," + y;

    // Saat pertama muncul, lompat langsung ke posisi tanpa meluncur
    if (posisiTerakhir === null) {
      lensa.style.transition = "none";
      requestAnimationFrame(() => requestAnimationFrame(() => (lensa.style.transition = "")));
    } else if (posisi !== posisiTerakhir) {
      lensa.classList.add("melar");
      clearTimeout(jedaMelar);
      jedaMelar = setTimeout(() => lensa.classList.remove("melar"), 170);
    }
    posisiTerakhir = posisi;

    wadah.style.setProperty("--x-lensa", x + "px");
    wadah.style.setProperty("--y-lensa", y + "px");
    wadah.style.setProperty("--lebar-lensa", item.offsetWidth + "px");
    wadah.style.setProperty("--tinggi-lensa", item.offsetHeight + "px");
    aturKacaCair(lensa, item.offsetWidth, item.offsetHeight);
    item.classList.add("disorot");
    wadah.classList.add("bersorot");
  }

  wadah.querySelectorAll(pemilihItem).forEach((item) => {
    item.addEventListener("pointerenter", () => {
      if (bisaHover.matches) sorot(item);
    });
    item.addEventListener("focus", () => {
      if (item.matches(":focus-visible")) sorot(item);
    });
  });
  wadah.addEventListener("pointerleave", () => {
    sorot(wadah.querySelector(pemilihItem + ":focus-visible"));
  });
  wadah.addEventListener("focusout", (event) => {
    if (!wadah.contains(event.relatedTarget)) sorot(null);
  });
}

pasangLensaHover(document.querySelector('[aria-label="Tautan bagian profil"]'), ".pil");

// Sorot cahaya kartu kaca mengikuti posisi kursor (--mx/--my di styles.css)
if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.addEventListener(
    "pointermove",
    (event) => {
      const kartu = event.target.closest?.(".kartu, .kartu-kaca");
      if (!kartu) return;
      const kotak = kartu.getBoundingClientRect();
      kartu.style.setProperty("--mx", event.clientX - kotak.left + "px");
      kartu.style.setProperty("--my", event.clientY - kotak.top + "px");
    },
    { passive: true },
  );
}

const kontrolPeta = document.querySelectorAll("[data-kecamatan]");
let wilayahDipilih = null;

function tandaiPeta(nomor) {
  kontrolPeta.forEach((kontrol) => {
    kontrol.classList.toggle("tersorot", kontrol.dataset.kecamatan === nomor);
    kontrol.setAttribute(
      "aria-pressed",
      String(kontrol.dataset.kecamatan === wilayahDipilih),
    );
  });
}

kontrolPeta.forEach((kontrol) => {
  const nomor = kontrol.dataset.kecamatan;
  kontrol.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse" && hoverDesktop.matches) tandaiPeta(nomor);
  });
  kontrol.addEventListener("pointerleave", () => tandaiPeta(wilayahDipilih));
  kontrol.addEventListener("focus", () => tandaiPeta(nomor));
  kontrol.addEventListener("blur", () => tandaiPeta(wilayahDipilih));
  kontrol.addEventListener("click", () => {
    wilayahDipilih = wilayahDipilih === nomor ? null : nomor;
    tandaiPeta(wilayahDipilih);
  });
});

// Bungkus panah tautan agar animasi geser halus saat di-hover
document.querySelectorAll(".baca").forEach((tautan) => {
  const teks = tautan.lastChild;
  if (teks?.nodeType !== Node.TEXT_NODE) return;
  const akhir = teks.textContent.match(/[→↗]\s*$/);
  if (!akhir) return;
  teks.textContent = teks.textContent.slice(0, akhir.index);
  const panah = document.createElement("span");
  panah.className = "panah-tautan";
  panah.setAttribute("aria-hidden", "true");
  panah.textContent = akhir[0].trim();
  tautan.append(panah);
});