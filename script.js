// Langkah 1 : Ambil elemen HTML yang akan dipakai
const bagianForm = document.getElementById("bagianForm");
const formBooking = document.getElementById("formBooking");
const bagianInvoice = document.getElementById("bagianInvoice");
const pesanError = document.getElementById("pesanError");
const tombolKembali = document.getElementById("tombolKembali");

// elemen input form
const inputNama = document.getElementById("nama");
const inputPaket = document.getElementById("paket");
const inputJumlah = document.getElementById("jumlah");
const inputBerangkat = document.getElementById("berangkat");

// elemen output invoice
const outNama = document.getElementById("outNama");
const outPaket = document.getElementById("outPaket");
const outBerangkat = document.getElementById("outBerangkat");
const outDurasi = document.getElementById("outDurasi");
const outPeserta = document.getElementById("outPeserta");
const outHarga = document.getElementById("outHarga");
const outTotal = document.getElementById("outTotal");

// Data paket wisata (key harus sama persis dengan value di <option>)
const dataPaket = {
    "Bali Escape": { durasi: "3 Hari 2 Malam", malam: 2, harga: 2450000 },
    "Bromo Sunrise Trip": { durasi: "2 Hari 1 Malam", malam: 1, harga: 1350000 },
    "Raja Ampat Discovery": { durasi: "4 Hari 3 Malam", malam: 3, harga: 5750000 },
    "Labuan Bajo Explorer": { durasi: "3 Hari 2 Malam", malam: 2, harga: 3950000 }
};

// Langkah 2 : FORMATTING

// 2450000 -> "Rp 2.450.000"
function formatRupiah(angka) {
    return "Rp " + angka.toLocaleString("id-ID");
}

// objek Date -> "20 November 2026"
function formatTanggal(tanggal) {
    return tanggal.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

// Tanggal berangkat tidak boleh sebelum hari ini
function tanggalHariIni() {
    const hariIni = new Date();
    hariIni.setHours(0, 0, 0, 0);
    return hariIni;
}

function isoLokal(tanggal) {
    const bulan = String(tanggal.getMonth() + 1).padStart(2, "0");
    const hari = String(tanggal.getDate()).padStart(2, "0");
    return tanggal.getFullYear() + "-" + bulan + "-" + hari;
}

inputBerangkat.min = isoLokal(tanggalHariIni());

function tampilkanError(daftarError) {
    pesanError.innerHTML = "";
    const daftar = document.createElement("ul");
    daftar.className = "mb-0 ps-3";
    daftarError.forEach(function (teks) {
        const li = document.createElement("li");
        li.textContent = teks;
        daftar.appendChild(li);
    });
    pesanError.appendChild(daftar);
    pesanError.classList.remove("d-none");
}

// Langkah 3 : saat form di-submit
formBooking.addEventListener("submit", function (event) {
    // cegah halaman reload
    event.preventDefault();

    const nama = inputNama.value.trim();
    const paket = inputPaket.value;
    const jumlah = Number(inputJumlah.value);
    const berangkat = inputBerangkat.value;

    const daftarError = [];

    // "2026-11-18" + jam lokal supaya tidak bergeser zona waktu
    const tanggalBerangkat = new Date(berangkat + "T00:00:00");

    // 1. nama
    if (nama === "") {
        daftarError.push("Nama pemesan wajib diisi!");
    } else if (nama.length < 3) {
        daftarError.push("Nama pemesan minimal 3 karakter!");
    }

    // 2. paket
    if (paket === "" || !dataPaket[paket]) {
        daftarError.push("Pilih salah satu paket wisata!");
    }

    // 3. jumlah orang
    if (inputJumlah.value === "") {
        daftarError.push("Jumlah orang wajib diisi!");
    } else if (!Number.isInteger(jumlah) || jumlah < 1 || jumlah > 20) {
        daftarError.push("Jumlah orang harus berupa angka 1 sampai 20!");
    }

    // 4. tanggal berangkat
    if (berangkat === "" || isNaN(tanggalBerangkat)) {
        daftarError.push("Tanggal berangkat wajib diisi!");
    } else if (tanggalBerangkat < tanggalHariIni()) {
        daftarError.push("Tanggal berangkat tidak boleh sebelum hari ini!");
    }

    // ada error -> tampilkan dan berhenti
    if (daftarError.length > 0) {
        tampilkanError(daftarError);
        return;
    }

    // semua valid -> bersihkan error, hitung, tampilkan invoice
    pesanError.classList.add("d-none");

    const detail = dataPaket[paket];
    const total = detail.harga * jumlah;

    outNama.textContent = nama;
    outPaket.textContent = paket;
    outBerangkat.textContent = formatTanggal(tanggalBerangkat);
    outDurasi.textContent = detail.durasi;
    outPeserta.textContent = jumlah + " orang";
    outHarga.textContent = formatRupiah(detail.harga);
    outTotal.textContent = formatRupiah(total);

    bagianForm.classList.add("d-none");
    bagianInvoice.classList.remove("d-none");
});

// Langkah 4 : tombol "Booking Lagi"
tombolKembali.addEventListener("click", function () {
    formBooking.reset();
    pesanError.classList.add("d-none");
    bagianInvoice.classList.add("d-none");
    bagianForm.classList.remove("d-none");
    inputNama.focus();
});
