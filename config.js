/* Pengaturan aplikasi. Ubah di sini, tidak perlu menyentuh file lain. */
window.APP_CONFIG = {
  name: "Bekal Umroh",
  tagline: "Persiapan, manasik, dan peta dalam satu aplikasi",
  /* Naikkan angka versi setiap kali ada pembaruan, lalu tambahkan catatannya di bagian paling atas riwayat. */
  versi: "1.13.1",
  riwayat: [
    {v: "1.13.1", tgl: "17 Desember 2026", isi: ["Tautan sumber Qaf dipindah ke akhir teks bagikan, dan tautan Bekal Umroh kini tampil dengan gambar preview di WhatsApp"]},
    {v: "1.13.0", tgl: "17 Desember 2026", isi: ["Tombol Bagikan dan Salin teks di setiap doa. Teks yang dibagikan memuat Arab, latin, arti, rujukan, dan tautan yang langsung membuka doa tersebut di aplikasi"]},
    {v: "1.12.3", tgl: "17 Desember 2026", isi: ["Doa Allaahumma habbib ilainal iimaan ditambahkan di kelompok Iman dan hati"]},
    {v: "1.12.2", tgl: "17 Desember 2026", isi: ["Dua doa baru di kelompok Iman dan hati: dimudahkan berbuat kebaikan dan meninggalkan kemungkaran, serta takut kepada Allah yang menghalangi dari maksiat"]},
    {v: "1.12.1", tgl: "16 Desember 2026", isi: ["Doa dan adab minum air zamzam ditambahkan di kelompok Di Tanah Suci"]},
    {v: "1.12.0", tgl: "16 Desember 2026", isi: ["Halaman baru Shalat jenazah: tata cara empat takbir dan doa-doanya, karena shalat jenazah hampir selalu digelar setelah shalat fardhu di Haramain","Tiga dzikir pagi petang yang populer ditambahkan dengan catatan derajat haditsnya"]},
    {v: "1.11.0", tgl: "16 Desember 2026", isi: ["Kelompok baru Dzikir pagi dan petang: 12 bacaan dari riwayat yang sahih dan hasan, lengkap dengan jumlah bacaan dan lafaz untuk petang hari"]},
    {v: "1.10.1", tgl: "16 Desember 2026", isi: ["Tambahan doa masuk masjid, doa saat melihat kota yang akan dimasuki, dan doa masuk pasar"]},
    {v: "1.10.0", tgl: "16 Desember 2026", isi: ["Kumpulan doa bertambah 33 doa Rabbana dari Al-Qur'an, lengkap dengan terjemahan Kemenag RI dan tautan ke ayatnya"]},
    {v: "1.9.0", tgl: "16 Desember 2026", isi: ["Kumpulan doa: 45 doa dari Al-Qur'an dan hadits dalam 8 kelompok, dengan indeks dan pencarian (bisa pakai huruf Arab)", "Setiap doa punya tautan untuk mengecek teks haditsnya di kitab aslinya"]},
    {v: "1.8.1", tgl: "7 Desember 2026", isi: ["Perbaikan: memilih foto atau PDF tidak lagi mengunci dokumen dan kembali ke layar PIN"]},
    {v: "1.8.0", tgl: "7 Desember 2026", isi: ["Dokumen perjalanan kini bisa menyimpan PDF, misalnya itinerary, e-ticket, atau voucher hotel dari travel. PDF ikut dikunci PIN dan dibuka langsung di aplikasi"]},
    {v: "1.7.0", tgl: "6 Desember 2026", isi: ["Koper dan bagasi jadi checklist per tempat: tas selempang, koper kabin atau ransel, dan koper bagasi", "Isi checklist menyesuaikan laki-laki atau perempuan dan rute umrah dulu atau Madinah dulu", "Barang yang biasanya disediakan travel diberi tanda"]},
    {v: "1.6.0", tgl: "29 November 2026", isi: ["Dokumen perjalanan: simpan foto paspor, visa, kartu vaksin, dan dokumen lain, dikunci PIN dan dienkripsi di HP sendiri"]},
    {v: "1.5.0", tgl: "27 November 2026", isi: ["Catatan tinjauan di halaman Manasik diringkas jadi tanda *, penjelasannya di halaman Tentang", "Semua rujukan hadits di Manasik, Doa, dan Miqat dicocokkan ke kitab aslinya; label \"perlu dicek\" dihapus", "Beberapa nomor hadits dirapikan (takbir di Hajar Aswad Bukhari 1613, wanita memendekkan rambut Abu Dawud 1985, doa pulang safar Muslim 1342)"]},
    {v: "1.4.0", tgl: "20 November 2026", isi: ["Agenda perjalanan: kegiatan tiap hari di Madinah dan Makkah, disusun dari contoh 9, 12, atau 14 hari lalu bisa diubah", "Kartu Hari ini di Beranda selama perjalanan, lengkap dengan centang dan pengingat larangan ihram pada hari umrah", "Penjelasan lima miqat beserta dalilnya di halaman Manasik", "Daftar belanja dan oleh-oleh", "Cadangan data: simpan dan pulihkan catatan saat ganti HP"]},
    {v: "1.3.0", tgl: "18 November 2026", isi: ["Tampilan baru: layar depan dengan ringkasan isi aplikasi, judul berhuruf serif, dan tema gelap atau terang mengikuti pengaturan HP", "Beranda: hitung mundur keberangkatan dan lingkaran kesiapan dalam satu kartu", "Pencarian cepat lewat tombol kaca pembesar untuk checklist, manasik, doa, koper, info, dan panduan darurat", "Hasil pencarian bisa diteruskan ke Peta untuk mencari pintu dan hotel", "Penghitung tawaf dan sa'i tidak lagi terpotong di layar HP yang sempit"]},
    {v: "1.2.0", tgl: "18 November 2026", isi: ["Statistik pengunjung anonim untuk pengembang (tanpa nama, email, atau cookie)", "Hitungan akun Google yang login dan pengguna tamu baru, tanpa mencatat siapa orangnya", "Menu Statistik untuk admin, dengan grafik kunjungan per hari dan per halaman"]},
    {v: "1.1.1", tgl: "18 November 2026", isi: ["Peta: Maysan Al Mashaer Hotel bisa dicari (di OpenStreetMap masih bernama Rayyana Ajyad Hotel)", "Pencarian peta lebih longgar: urutan kata dan tanda hubung tidak lagi berpengaruh"]},
    {v: "1.1.0", tgl: "18 November 2026", isi: ["Palet warna baru dan logo berlatar amber", "Kartu menu bergambar di Beranda dan Menu", "Ilustrasi latihan dengan tokoh laki-laki", "Halaman Koper dan bagasi serta Info perjalanan", "Nomor versi tampil di bawah nama aplikasi"]},
    {v: "1.0.0", tgl: "17 November 2026", isi: ["Rilis pertama: persiapan, manasik, latihan, doa, peta, kartu perjalanan, dan login Google"]}
  ],
  /* Isi dengan Client ID dari Google Cloud Console (jenis: Web application).
     Selama kosong, tombol Google tidak tampil dan pengguna masuk sebagai tamu. */
  googleClientId: "352862920731-21qfohbl9h0mjrnlhpe4r8a8s41280u7.apps.googleusercontent.com",
  /* Statistik pengunjung anonim lewat GoatCounter. Isi dengan kode akun GoatCounter,
     misalnya "bekalumroh" untuk bekalumroh.goatcounter.com. Selama kosong, tidak ada yang dihitung. */
  goatcounterKode: "bekalumroh",
  /* Akun Google yang melihat menu Statistik di dalam aplikasi. */
  adminEmail: "abahaip76@gmail.com",
  /* Halaman checkout Mayar untuk traktir. */
  mayarUrl: "https://abahdigital-36985.myr.id/pl/traktir-kopi-34630",
  /* Nama peninjau materi. Selama kosong, aplikasi menampilkan label "belum ditinjau". */
  peninjauIbadah: "",
  peninjauFisik: "",
  /* Ajakan traktir: muncul setelah sejumlah aksi, lalu jeda sekian hari. */
  traktirSetelahAksi: 12,
  traktirJedaHari: 7
};
