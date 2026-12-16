/* Materi aplikasi. Setiap dalil punya status: "ok" = nomor sudah dicocokkan dengan sumber,
   Semua dalil sudah dicocokkan ke kitab hadits lewat perpustakaan Qaf (November 2026). */
window.MATERI = {
  checklist: [
    {id:"dok", judul:"Dokumen", butir:[
      "Paspor masih berlaku lama (umumnya minimal 6 bulan, pastikan ke travel)",
      "Visa umrah sudah terbit",
      "Tiket pesawat pergi dan pulang",
      "Bukti pesan hotel Makkah dan Madinah",
      "Bukti vaksin sesuai ketentuan terbaru (tanyakan ke travel)",
      "Fotokopi paspor dan visa, disimpan terpisah dari aslinya",
      "Foto paspor dan visa tersimpan di HP",
      "Pas foto cadangan",
      "Kartu perjalanan di aplikasi ini sudah diisi"]},
    {id:"trv", judul:"Travel dan perizinan", butir:[
      "Izin travel sudah dicek di kanal resmi pemerintah",
      "Jadwal dan rute penerbangan jelas",
      "Nama dan nomor pembimbing atau muthawif dicatat",
      "Nama dan alamat hotel dicatat",
      "Aplikasi Nusuk terpasang dan akunnya aktif",
      "Izin Raudhah sudah dipesan, atau sudah tahu cara memesannya"]},
    {id:"kpr", judul:"Koper dan perlengkapan", butir:[
      "Pakaian ihram: dua set kain untuk pria, pakaian longgar untuk wanita",
      "Sabuk ihram",
      "Sandal nyaman yang sudah dipakai latihan jalan",
      "Kantong sandal",
      "Obat rutin cukup untuk seluruh perjalanan, ditambah cadangan",
      "Obat umum: pereda nyeri, obat maag, obat diare, plester",
      "Masker dan pembersih tangan",
      "Botol minum",
      "Payung lipat dan kacamata hitam",
      "Pelembap bibir dan kulit tanpa wewangian",
      "Adaptor steker dan power bank",
      "Tas kecil untuk paspor dan HP",
      "Sajadah lipat dan tas serut kecil untuk sandal",
      "Botol semprot untuk wudu",
      "Peralatan mandi dan handuk kecil",
      "Plastik untuk baju kotor",
      "Charger HP dan kabelnya",
      "Kacamata baca atau minus, bila memakai",
      "Mushaf kecil dan buku doa dan dzikir",
      "Pulpen untuk mengisi formulir",
      "Pria: peci atau kopiah, dan tas selempang untuk dokumen",
      "Wanita: hijab segi empat, legging, kaus kaki, manset tangan, dan pembalut",
      "Pakaian hangat (jaket, sweater, syal, sarung tangan) bila berangkat di musim dingin",
      "Makanan kering dari rumah secukupnya, misalnya sambal kemasan atau abon"
    ]},
    {id:"sht", judul:"Kesehatan", butir:[
      "Periksa ke dokter, terutama bila ada penyakit kronis",
      "Ringkasan riwayat penyakit dan daftar obat sudah ditulis",
      "Program latihan jalan sudah dimulai",
      "Alas kaki sudah diuji untuk jalan jauh",
      "Asuransi perjalanan, bila ada"]},
    {id:"kom", judul:"Komunikasi dan uang", butir:[
      "Paket roaming, eSIM, atau rencana beli SIM lokal",
      "Riyal tunai secukupnya",
      "Kartu debit sudah aktif untuk luar negeri",
      "Nomor darurat keluarga tersimpan",
      "Hotel sudah dipilih di menu Peta",
      "Kartu debit atau kredit berlogo Visa atau Mastercard",
      "Sudah bergabung di grup WhatsApp rombongan",
      "Earphone, dan aplikasi yang diminta travel untuk mendengar penjelasan pembimbing"
    ]},
    {id:"ilm", judul:"Ilmu", butir:[
      "Seluruh langkah manasik sudah dibaca",
      "Talbiyah sudah hafal",
      "Larangan ihram sudah dipahami",
      "Sudah tahu apa yang dilakukan bila tersesat",
      "Sudah ikut manasik dari travel",
      "Sudah membaca halaman Koper dan bagasi serta Info perjalanan di aplikasi ini"
    ]}
  ],

  manasik: [
    {id:"siap", judul:"Bersiap sebelum miqat", ringkas:"Mandi, memakai pakaian ihram",
     kerjakan:["Mandi dan bersihkan badan sebelum berihram.","Pria memakai dua helai kain ihram tanpa pakaian berjahit yang membentuk badan. Wanita memakai pakaian biasa yang menutup aurat.","Wewangian hanya dipakai di badan sebelum niat, tidak di kain ihram."],
     catatan:"Kalau naik pesawat langsung ke Jeddah, pakaian ihram dipakai sebelum pesawat melintasi miqat. Awak kabin biasanya mengumumkannya.",
     dalil:[{t:"Urutan ibadah Nabi dalam hadits Jabir", r:"HR. Muslim no. 1218", s:"ok"}]},
    {id:"niat", judul:"Niat dan talbiyah di miqat", ringkas:"Mulai ihram, lalu bertalbiyah",
     kerjakan:["Di miqat, niatkan umrah lalu ucapkan niatnya.","Perbanyak talbiyah sepanjang jalan. Pria mengeraskan suara, wanita cukup terdengar oleh dirinya."],
     baca:[
      {ar:"لَبَّيْكَ عُمْرَةً", lt:"Labbaika 'umratan", id:"Aku memenuhi panggilan-Mu untuk umrah.", lb:"Niat"},
      {ar:"لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ", lt:"Labbaik Allahumma labbaik, labbaika laa syariika laka labbaik, innal hamda wan ni'mata laka wal mulk, laa syariika lak", id:"Aku penuhi panggilan-Mu ya Allah, aku penuhi panggilan-Mu. Tiada sekutu bagi-Mu. Segala puji, nikmat, dan kerajaan milik-Mu, tiada sekutu bagi-Mu.", lb:"Talbiyah"},
      {ar:"اللَّهُمَّ مَحِلِّي حَيْثُ حَبَسْتَنِي", lt:"Allahumma mahillii haitsu habastanii", id:"Ya Allah, tempat tahallulku adalah di mana Engkau menahanku.", lb:"Syarat, bagi yang khawatir terhalang sakit"}],
     catatan:"Sejak niat, larangan ihram berlaku. Lihat kartu Larangan ihram di bawah daftar langkah.",
     dalil:[{t:"Lafaz talbiyah", r:"HR. Bukhari no. 1549, Muslim no. 1184", s:"ok"},{t:"Lafaz syarat (hadits Dhuba'ah)", r:"HR. Bukhari no. 5089, Muslim no. 1207", s:"ok"},{t:"Lafaz niat dengan menyebut umrah dalam talbiyah (hadits Anas: labbaika 'umratan wa hajjan)", r:"HR. Muslim, Abu Dawud no. 1795", s:"ok"}]},
    {id:"masuk", judul:"Masuk Masjidil Haram", ringkas:"Kaki kanan, doa masuk masjid",
     kerjakan:["Masuk dengan kaki kanan dan baca doa masuk masjid.","Tidak ada doa khusus yang sahih dari Nabi saat pertama melihat Ka'bah. Berdoalah dengan doa apa saja."],
     baca:[{ar:"اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ", lt:"Allahummaftah lii abwaaba rahmatik", id:"Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu.", lb:"Doa masuk masjid"}],
     dalil:[{t:"Doa masuk masjid", r:"HR. Muslim no. 713", s:"ok"}]},
    {id:"tawaf", judul:"Tawaf tujuh putaran", ringkas:"Mulai dan selesai di Hajar Aswad",
     kerjakan:["Talbiyah berhenti saat mulai tawaf.","Pria membuka bahu kanan selama tawaf ini (idhtiba').","Mulai dari garis sejajar Hajar Aswad. Kalau tidak bisa menyentuhnya, cukup beri isyarat tangan sambil bertakbir. Tidak perlu berdesakan.","Ka'bah selalu di sebelah kiri. Pria berjalan cepat pada tiga putaran pertama bila lapang.","Usap Rukun Yamani bila mudah, tanpa mencium dan tanpa isyarat bila tidak terjangkau.","Di antara Rukun Yamani dan Hajar Aswad, baca doa di bawah. Di bagian lain, bebas berdzikir, berdoa, atau membaca Al-Qur'an."],
     baca:[
      {ar:"اللهُ أَكْبَرُ", lt:"Allahu akbar", id:"Allah Mahabesar.", lb:"Tiap sejajar Hajar Aswad"},
      {ar:"رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ", lt:"Rabbanaa aatinaa fid dunyaa hasanah wa fil aakhirati hasanah wa qinaa 'adzaaban naar", id:"Ya Rabb kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, dan lindungilah kami dari azab neraka.", lb:"Antara Rukun Yamani dan Hajar Aswad"}],
     catatan:"Tidak ada doa khusus untuk tiap putaran. Buku doa putaran pertama sampai ketujuh tidak punya dasar riwayat dari Nabi. Boleh berhenti sejenak bila lelah, lalu lanjut dari tempat berhenti.",
     dalil:[{t:"Doa di antara dua rukun", r:"HR. Abu Dawud no. 1892, dinilai hasan oleh Al-Albani", s:"ok"},{t:"Takbir tiap sejajar Hajar Aswad", r:"HR. Bukhari no. 1613", s:"ok"},{t:"Tidak ada doa khusus tiap putaran", r:"Majmu' Fatawa Ibnu Utsaimin 22/336", s:"ok"},{t:"Berjalan cepat tiga putaran pertama", r:"HR. Muslim no. 1218", s:"ok"}]},
    {id:"maqam", judul:"Salat dua rakaat setelah tawaf", ringkas:"Di belakang Maqam Ibrahim bila lapang",
     kerjakan:["Tutup kembali bahu kanan.","Menuju Maqam Ibrahim sambil membaca ayat di bawah.","Salat dua rakaat di belakangnya. Kalau padat, salat di mana saja di dalam masjid.","Rakaat pertama membaca Al-Kafirun, rakaat kedua Al-Ikhlas.","Minum air Zamzam dan berdoa sesuai hajat."],
     baca:[{ar:"وَاتَّخِذُوا مِنْ مَقَامِ إِبْرَاهِيمَ مُصَلًّى", lt:"Wattakhidzuu min maqaami Ibraahiima mushallaa", id:"Dan jadikanlah sebagian Maqam Ibrahim sebagai tempat salat. (QS. Al-Baqarah: 125)", lb:"Saat menuju Maqam Ibrahim"}],
     dalil:[{t:"Ayat, salat dua rakaat, dan surat yang dibaca", r:"HR. Muslim no. 1218", s:"ok"}]},
    {id:"sai", judul:"Sa'i tujuh kali", ringkas:"Dari Shafa, selesai di Marwah",
     kerjakan:["Saat mendekati Shafa untuk pertama kali, baca ayat dan kalimat di bawah. Ini hanya dibaca sekali di awal.","Naik ke Shafa, menghadap Ka'bah, angkat tangan, bertakbir, lalu baca dzikir di bawah tiga kali. Berdoalah di sela-selanya.","Berjalan ke Marwah. Pria berlari kecil di antara dua lampu hijau, wanita berjalan biasa.","Di Marwah lakukan seperti di Shafa, tanpa membaca ayat.","Shafa ke Marwah dihitung satu. Marwah ke Shafa dihitung dua. Hitungan ketujuh selesai di Marwah."],
     baca:[
      {ar:"إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ", lt:"Innash shafaa wal marwata min sya'aa-irillaah", id:"Sesungguhnya Shafa dan Marwah termasuk syiar Allah. (QS. Al-Baqarah: 158)", lb:"Saat mendekati Shafa, sekali saja"},
      {ar:"أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ", lt:"Abda-u bimaa bada-allaahu bih", id:"Aku memulai dengan apa yang Allah mulai.", lb:"Lanjutannya"},
      {ar:"لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ، أَنْجَزَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الْأَحْزَابَ وَحْدَهُ", lt:"Laa ilaaha illallaahu wahdahu laa syariika lah, lahul mulku wa lahul hamdu wa huwa 'alaa kulli syai-in qadiir. Laa ilaaha illallaahu wahdah, anjaza wa'dah, wa nashara 'abdah, wa hazamal ahzaaba wahdah", id:"Tiada sesembahan yang berhak disembah selain Allah semata, tiada sekutu bagi-Nya. Milik-Nya kerajaan dan pujian, dan Dia Mahakuasa atas segala sesuatu. Tiada sesembahan selain Allah semata, yang menepati janji-Nya, menolong hamba-Nya, dan mengalahkan pasukan sekutu sendirian.", lb:"Dzikir di Shafa dan Marwah, tiga kali"}],
     catatan:"Tidak ada doa khusus untuk tiap lintasan. Boleh istirahat di tengah sa'i, dan boleh memakai kursi roda bila tidak mampu berjalan.",
     dalil:[{t:"Seluruh tata cara di Shafa dan Marwah", r:"HR. Muslim no. 1218", s:"ok"}]},
    {id:"tahallul", judul:"Tahallul", ringkas:"Cukur atau memendekkan rambut",
     kerjakan:["Pria mencukur habis atau memendekkan seluruh rambut. Mencukur habis lebih utama.","Wanita memotong ujung rambut kira-kira seruas jari.","Setelah ini umrah selesai dan seluruh larangan ihram tidak berlaku lagi."],
     dalil:[{t:"Doa Nabi untuk yang mencukur habis", r:"HR. Bukhari no. 1727, Muslim no. 1301", s:"ok"},{t:"Wanita cukup memendekkan", r:"HR. Abu Dawud no. 1985, dinilai sahih oleh Al-Albani", s:"ok"}]}
  ],

  larangan: {
    semua:["Memakai wewangian di badan atau pakaian","Memotong rambut atau kuku","Berburu hewan darat","Melamar, menikah, atau menikahkan","Bercumbu dan berhubungan suami istri"],
    pria:["Memakai pakaian berjahit yang membentuk badan, seperti kemeja, celana, atau kaus kaki","Menutup kepala dengan peci, topi, atau sejenisnya"],
    wanita:["Memakai cadar yang diikat di wajah","Memakai sarung tangan"]
  },

  doa: [
    {"n": 1, "k": "Perjalanan dan safar", "lb": "Keluar rumah", "ar": "بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ", "lt": "Bismillaah, tawakkaltu 'alallaah, laa hawla wa laa quwwata illaa billaah", "id": "Dengan nama Allah, aku bertawakal kepada Allah. Tidak ada daya dan kekuatan kecuali dengan pertolongan Allah.", "r": "HR. Abu Dawud no. 5095, dinilai sahih oleh Al-Albani", "s": "ok", "q": "https://qaf.ai/passages/f037e7d2-39b3-5645-8a06-5924ccd10822"},
    {"n": 2, "k": "Perjalanan dan safar", "lb": "Naik kendaraan", "ar": "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ", "lt": "Subhaanalladzii sakhkhara lanaa haadzaa wa maa kunnaa lahu muqriniin, wa innaa ilaa rabbinaa lamunqalibuun", "id": "Mahasuci Allah yang menundukkan kendaraan ini untuk kami, padahal kami tidak mampu menguasainya. Dan kepada Rabb kami, kami akan kembali. (QS. Az-Zukhruf: 13-14)", "r": "HR. Muslim no. 1342", "s": "ok", "q": "https://qaf.ai/passages/88f6b3bf-3146-596b-8963-b5b4579b2996"},
    {"n": 3, "k": "Perjalanan dan safar", "lb": "Pamit kepada yang ditinggal", "ar": "أَسْتَوْدِعُكَ اللَّهَ الَّذِي لَا تَضِيعُ وَدَائِعُهُ", "lt": "Astaudi'ukallaahal ladzii laa tadhii'u wadaa-i'uh", "id": "Aku titipkan engkau kepada Allah, yang titipan-Nya tidak pernah hilang.", "r": "HR. Ibnu Majah no. 2825 dan Ahmad; sanadnya hasan", "s": "ok", "q": "https://qaf.ai/passages/363a269e-ba3c-5026-a093-704079662288"},
    {"n": 4, "k": "Perjalanan dan safar", "lb": "Doa untuk orang yang akan bersafar", "ar": "زَوَّدَكَ اللَّهُ التَّقْوَى، وَغَفَرَ ذَنْبَكَ، وَيَسَّرَ لَكَ الْخَيْرَ حَيْثُمَا كُنْتَ", "lt": "Zawwadakallaahut taqwaa, wa ghafara dzanbaka, wa yassara lakal khaira haitsumaa kunta", "id": "Semoga Allah membekalimu dengan takwa, mengampuni dosamu, dan memudahkan kebaikan untukmu di mana pun engkau berada.", "r": "HR. Tirmidzi no. 3444, hasan gharib", "s": "ok", "q": "https://qaf.ai/passages/f6b9a38f-5f98-5a76-a3d3-36e898000c5b"},
    {"n": 5, "k": "Perjalanan dan safar", "lb": "Singgah di suatu tempat", "ar": "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ", "lt": "A'uudzu bikalimaatillaahit taammaati min syarri maa khalaq", "id": "Aku berlindung dengan kalimat-kalimat Allah yang sempurna dari kejahatan makhluk-Nya.", "r": "HR. Muslim no. 2708", "s": "ok", "q": "https://qaf.ai/passages/6836e4ab-1251-5da5-85d9-3b3ca5daa050"},
    {"n": 6, "k": "Perjalanan dan safar", "lb": "Pulang dari safar", "ar": "آيِبُونَ تَائِبُونَ عَابِدُونَ لِرَبِّنَا حَامِدُونَ", "lt": "Aayibuuna taa-ibuuna 'aabiduuna lirabbinaa haamiduun", "id": "Kami kembali, bertobat, beribadah, dan memuji Rabb kami.", "r": "HR. Muslim no. 1342 (hadits Ibnu Umar)", "s": "ok", "q": "https://qaf.ai/passages/88f6b3bf-3146-596b-8963-b5b4579b2996"},
    {"n": 7, "k": "Di Tanah Suci", "lb": "Keluar masjid", "ar": "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ", "lt": "Allahumma innii as-aluka min fadhlik", "id": "Ya Allah, aku memohon karunia-Mu.", "r": "HR. Muslim no. 713", "s": "ok", "q": "https://qaf.ai/passages/afeacfc7-6281-5656-ac58-1c8435930a1f"},
    {"n": 8, "k": "Di Tanah Suci", "lb": "Salam di makam Nabi dan dua sahabatnya", "ar": "السَّلَامُ عَلَيْكَ يَا رَسُولَ اللَّهِ، السَّلَامُ عَلَيْكَ يَا أَبَا بَكْرٍ، السَّلَامُ عَلَيْكَ يَا عُمَرُ", "lt": "Assalaamu 'alaika yaa Rasuulallaah, assalaamu 'alaika yaa Abaa Bakr, assalaamu 'alaika yaa 'Umar", "id": "Salam untukmu wahai Rasulullah, salam untukmu wahai Abu Bakar, salam untukmu wahai Umar.", "r": "Atsar Ibnu Umar saat datang dari safar, diriwayatkan Abdurrazzaq dan Ibnu Abi Syaibah dalam Al-Mushannaf. Ibnu Umar mengucapkan 'yaa abataah' (wahai ayahku) untuk Umar", "s": "ok", "q": "https://qaf.ai/passages/25c594e3-c59f-5bf3-8036-998bde289135"},
    {"n": 9, "k": "Di Tanah Suci", "lb": "Ziarah kubur, misalnya di Baqi", "ar": "السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ، وَإِنَّا إِنْ شَاءَ اللَّهُ بِكُمْ لَاحِقُونَ، نَسْأَلُ اللَّهَ لَنَا وَلَكُمُ الْعَافِيَةَ", "lt": "Assalaamu 'alaikum ahlad diyaari minal mu'miniina wal muslimiin, wa innaa in syaa-allaahu bikum laahiquun, nas-alullaaha lanaa wa lakumul 'aafiyah", "id": "Salam untuk kalian wahai penghuni kubur dari kaum mukminin dan muslimin. Kami insya Allah akan menyusul kalian. Kami memohon keselamatan kepada Allah untuk kami dan kalian.", "r": "HR. Muslim no. 975", "s": "ok", "q": "https://qaf.ai/passages/afc998cf-6ad5-5ecd-a9ad-53ae50d0a62d"},
    {"n": 10, "k": "Di Tanah Suci", "lb": "Antara Rukun Yamani dan Hajar Aswad", "ar": "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً، وَفِي الْآخِرَةِ حَسَنَةً، وَقِنَا عَذَابَ النَّارِ", "lt": "Rabbanaa aatinaa fid dunyaa hasanah, wa fil aakhirati hasanah, wa qinaa 'adzaaban naar", "id": "Ya Rabb kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, dan lindungilah kami dari azab neraka.", "r": "QS. Al-Baqarah: 201. Dibaca Nabi di antara rukun dan Hajar Aswad: HR. Ibnu Hibban no. 3826, hasan menurut Al-Albani", "s": "ok", "q": "https://qaf.ai/passages/3a047770-b48f-5465-9829-9e60000e0e09"},
    {"n": 11, "k": "Kebaikan dunia dan akhirat", "lb": "Doa yang paling sering dibaca Nabi", "ar": "اللَّهُمَّ رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً، وَفِي الْآخِرَةِ حَسَنَةً، وَقِنَا عَذَابَ النَّارِ", "lt": "Allaahumma rabbanaa aatinaa fid dunyaa hasanah, wa fil aakhirati hasanah, wa qinaa 'adzaaban naar", "id": "Ya Allah, Rabb kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, dan lindungilah kami dari azab neraka.", "r": "HR. Bukhari no. 4522 dan 6389, Muslim no. 2690", "s": "ok", "q": "https://qaf.ai/passages/3a047770-b48f-5465-9829-9e60000e0e09"},
    {"n": 12, "k": "Kebaikan dunia dan akhirat", "lb": "Perbaikan urusan agama, dunia, dan akhirat", "ar": "اللَّهُمَّ أَصْلِحْ لِي دِينِي الَّذِي هُوَ عِصْمَةُ أَمْرِي، وَأَصْلِحْ لِي دُنْيَايَ الَّتِي فِيهَا مَعَاشِي، وَأَصْلِحْ لِي آخِرَتِي الَّتِي فِيهَا مَعَادِي، وَاجْعَلِ الْحَيَاةَ زِيَادَةً لِي فِي كُلِّ خَيْرٍ، وَاجْعَلِ الْمَوْتَ رَاحَةً لِي مِنْ كُلِّ شَرٍّ", "lt": "Allaahumma ashlih lii diiniyal ladzii huwa 'ishmatu amrii, wa ashlih lii dunyaayal latii fiihaa ma'aasyii, wa ashlih lii aakhiratil latii fiihaa ma'aadii, waj'alil hayaata ziyaadatan lii fii kulli khair, waj'alil mauta raahatan lii min kulli syarr", "id": "Ya Allah, perbaikilah agamaku yang menjadi penjaga urusanku, perbaikilah duniaku tempat aku hidup, dan perbaikilah akhiratku tempat aku kembali. Jadikan hidup ini tambahan bagiku dalam setiap kebaikan, dan jadikan kematian sebagai istirahat bagiku dari setiap keburukan.", "r": "HR. Muslim no. 2720", "s": "ok", "q": "https://qaf.ai/passages/86651f5f-a071-5da1-835c-9af99fe605cf"},
    {"n": 13, "k": "Kebaikan dunia dan akhirat", "lb": "Petunjuk, takwa, kehormatan diri, dan kecukupan", "ar": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى، وَالتُّقَى، وَالْعَفَافَ، وَالْغِنَى", "lt": "Allaahumma innii as-alukal hudaa, wat tuqaa, wal 'afaafa, wal ghinaa", "id": "Ya Allah, aku memohon kepada-Mu petunjuk, ketakwaan, terjaganya kehormatan diri, dan rasa cukup.", "r": "HR. Muslim; Tirmidzi no. 3489, sahih", "s": "ok", "q": "https://qaf.ai/passages/74889a11-40b1-5f30-b6fa-3c7bb4fd1b96"},
    {"n": 14, "k": "Kebaikan dunia dan akhirat", "lb": "Empat permintaan yang menghimpun kebaikan dunia dan akhirat", "ar": "اللَّهُمَّ اغْفِرْ لِي، وَارْحَمْنِي، وَعَافِنِي، وَارْزُقْنِي", "lt": "Allaahummaghfir lii, warhamnii, wa 'aafinii, warzuqnii", "id": "Ya Allah, ampunilah aku, rahmatilah aku, berilah aku keselamatan, dan berilah aku rezeki.", "r": "HR. Ibnu Majah no. 3845, sahih. Riwayat lain menambah وَاهْدِنِي (berilah aku petunjuk)", "s": "ok", "q": "https://qaf.ai/passages/9ebdfa14-271c-587c-b8be-a4fdaedcad3b"},
    {"n": 15, "k": "Kebaikan dunia dan akhirat", "lb": "Memohon seluruh kebaikan dan takdir yang baik", "ar": "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنَ الْخَيْرِ كُلِّهِ عَاجِلِهِ وَآجِلِهِ، مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ، وَأَعُوذُ بِكَ مِنَ الشَّرِّ كُلِّهِ عَاجِلِهِ وَآجِلِهِ، مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ، اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ خَيْرِ مَا سَأَلَكَ عَبْدُكَ وَنَبِيُّكَ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا عَاذَ بِهِ عَبْدُكَ وَنَبِيُّكَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ وَمَا قَرَّبَ إِلَيْهَا مِنْ قَوْلٍ أَوْ عَمَلٍ، وَأَعُوذُ بِكَ مِنَ النَّارِ وَمَا قَرَّبَ إِلَيْهَا مِنْ قَوْلٍ أَوْ عَمَلٍ، وَأَسْأَلُكَ أَنْ تَجْعَلَ كُلَّ قَضَاءٍ قَضَيْتَهُ لِي خَيْرًا", "lt": "Allaahumma innii as-aluka minal khairi kullihi 'aajilihi wa aajilih, maa 'alimtu minhu wa maa lam a'lam, wa a'uudzu bika minasy syarri kullihi 'aajilihi wa aajilih, maa 'alimtu minhu wa maa lam a'lam. Allaahumma innii as-aluka min khairi maa sa-alaka 'abduka wa nabiyyuk, wa a'uudzu bika min syarri maa 'aadza bihi 'abduka wa nabiyyuk. Allaahumma innii as-alukal jannata wa maa qarraba ilaihaa min qaulin au 'amal, wa a'uudzu bika minan naari wa maa qarraba ilaihaa min qaulin au 'amal, wa as-aluka an taj'ala kulla qadhaa-in qadhaitahu lii khairaa", "id": "Ya Allah, aku memohon kepada-Mu seluruh kebaikan, yang segera dan yang nanti, yang aku ketahui dan yang tidak. Aku berlindung kepada-Mu dari seluruh keburukan, yang segera dan yang nanti, yang aku ketahui dan yang tidak. Ya Allah, aku memohon kebaikan yang dimohon hamba dan Nabi-Mu, dan berlindung dari keburukan yang darinya hamba dan Nabi-Mu berlindung. Ya Allah, aku memohon surga dan ucapan atau amal yang mendekatkan kepadanya, dan berlindung dari neraka dan ucapan atau amal yang mendekatkan kepadanya. Aku memohon agar setiap ketetapan yang Engkau tetapkan untukku menjadi kebaikan.", "r": "HR. Ibnu Majah no. 3846, sahih", "s": "ok", "q": "https://qaf.ai/passages/63d263c4-1e72-551f-938d-0a74256ad824"},
    {"n": 16, "k": "Kebaikan dunia dan akhirat", "lb": "Petunjuk dan ketepatan", "ar": "اللَّهُمَّ اهْدِنِي وَسَدِّدْنِي", "lt": "Allaahummahdinii wa saddidnii", "id": "Ya Allah, berilah aku petunjuk dan luruskanlah aku.", "r": "HR. Muslim no. 2725", "s": "ok", "q": "https://qaf.ai/passages/c5678cda-3bd2-5807-a4d3-37237b2726e2"},
    {"n": 17, "k": "Kebaikan dunia dan akhirat", "lb": "Doa Nabi Dawud memohon cinta Allah", "ar": "اللَّهُمَّ إِنِّي أَسْأَلُكَ حُبَّكَ، وَحُبَّ مَنْ يُحِبُّكَ، وَالْعَمَلَ الَّذِي يُبَلِّغُنِي حُبَّكَ، اللَّهُمَّ اجْعَلْ حُبَّكَ أَحَبَّ إِلَيَّ مِنْ نَفْسِي وَأَهْلِي وَمِنَ الْمَاءِ الْبَارِدِ", "lt": "Allaahumma innii as-aluka hubbak, wa hubba man yuhibbuk, wal 'amalal ladzii yuballighunii hubbak. Allaahummaj'al hubbaka ahabba ilayya min nafsii wa ahlii wa minal maa-il baarid", "id": "Ya Allah, aku memohon cinta-Mu, cinta orang yang mencintai-Mu, dan amal yang menyampaikanku kepada cinta-Mu. Ya Allah, jadikan cinta-Mu lebih aku sukai daripada diriku, keluargaku, dan air yang dingin.", "r": "HR. Tirmidzi, hasan menurut Tirmidzi", "s": "ok", "q": "https://qaf.ai/passages/8b05334e-18df-51ad-8d59-62e330ecb412"},
    {"n": 18, "k": "Kebaikan dunia dan akhirat", "lb": "Doa Nabi untuk Anas: harta, anak, dan berkah", "ar": "اللَّهُمَّ أَكْثِرْ مَالَهُ، وَوَلَدَهُ، وَبَارِكْ لَهُ فِيمَا أَعْطَيْتَهُ", "lt": "Allaahumma aktsir maalahu, wa waladahu, wa baarik lahu fiimaa a'thaitah", "id": "Ya Allah, perbanyaklah hartanya dan anaknya, dan berkahilah apa yang Engkau berikan kepadanya.", "r": "HR. Bukhari no. 6334 dan 6378, Muslim no. 2480. Bisa dipakai mendoakan anak atau orang lain", "s": "ok", "q": "https://qaf.ai/passages/0d5e60e4-ba83-5ce2-a8b8-1c216cc31fbc"},
    {"n": 19, "k": "Kebaikan dunia dan akhirat", "lb": "Dicukupkan dengan yang halal", "ar": "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ", "lt": "Allaahummakfinii bihalaalika 'an haraamik, wa aghninii bifadhlika 'amman siwaak", "id": "Ya Allah, cukupkan aku dengan yang halal sehingga tidak butuh yang haram, dan cukupkan aku dengan karunia-Mu sehingga tidak bergantung kepada selain-Mu.", "r": "HR. Tirmidzi no. 3563, hasan gharib. Diajarkan untuk orang yang terlilit utang", "s": "ok", "q": "https://qaf.ai/passages/8e11d756-eae2-50a1-82dd-47aecdceba0b"},
    {"n": 20, "k": "Iman dan hati", "lb": "Keteguhan hati di atas agama", "ar": "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ", "lt": "Yaa muqallibal quluub, tsabbit qalbii 'alaa diinik", "id": "Wahai Dzat yang membolak-balikkan hati, teguhkan hatiku di atas agama-Mu.", "r": "HR. Tirmidzi no. 2140, sahih", "s": "ok", "q": "https://qaf.ai/passages/4f3d43b6-e0f1-5bc1-86a4-734eb061eafa"},
    {"n": 21, "k": "Iman dan hati", "lb": "Jiwa yang bertakwa, tidak malas, hati yang khusyuk", "ar": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْعَجْزِ، وَالْكَسَلِ، وَالْجُبْنِ، وَالْبُخْلِ، وَالْهَرَمِ، وَعَذَابِ الْقَبْرِ، اللَّهُمَّ آتِ نَفْسِي تَقْوَاهَا، وَزَكِّهَا أَنْتَ خَيْرُ مَنْ زَكَّاهَا، أَنْتَ وَلِيُّهَا وَمَوْلَاهَا، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عِلْمٍ لَا يَنْفَعُ، وَمِنْ قَلْبٍ لَا يَخْشَعُ، وَمِنْ نَفْسٍ لَا تَشْبَعُ، وَمِنْ دَعْوَةٍ لَا يُسْتَجَابُ لَهَا", "lt": "Allaahumma innii a'uudzu bika minal 'ajzi, wal kasali, wal jubni, wal bukhli, wal harami, wa 'adzaabil qabr. Allaahumma aati nafsii taqwaahaa, wa zakkihaa anta khairu man zakkaahaa, anta waliyyuhaa wa maulaahaa. Allaahumma innii a'uudzu bika min 'ilmin laa yanfa', wa min qalbin laa yakhsya', wa min nafsin laa tasyba', wa min da'watin laa yustajaabu lahaa", "id": "Ya Allah, aku berlindung kepada-Mu dari lemah, malas, penakut, kikir, pikun, dan azab kubur. Ya Allah, berikan jiwaku ketakwaannya dan sucikanlah ia, Engkau sebaik-baik yang menyucikannya, Engkau pelindung dan penguasanya. Ya Allah, aku berlindung kepada-Mu dari ilmu yang tidak bermanfaat, hati yang tidak khusyuk, jiwa yang tidak pernah puas, dan doa yang tidak dikabulkan.", "r": "HR. Muslim no. 2722", "s": "ok", "q": "https://qaf.ai/passages/a470d5de-42d1-5181-9eb2-027190254496"},
    {"n": 22, "k": "Iman dan hati", "lb": "Tawakal dan berserah diri", "ar": "اللَّهُمَّ لَكَ أَسْلَمْتُ، وَبِكَ آمَنْتُ، وَعَلَيْكَ تَوَكَّلْتُ، وَإِلَيْكَ أَنَبْتُ، وَبِكَ خَاصَمْتُ، اللَّهُمَّ إِنِّي أَعُوذُ بِعِزَّتِكَ، لَا إِلَهَ إِلَّا أَنْتَ، أَنْ تُضِلَّنِي، أَنْتَ الْحَيُّ الَّذِي لَا يَمُوتُ، وَالْجِنُّ وَالْإِنْسُ يَمُوتُونَ", "lt": "Allaahumma laka aslamtu, wa bika aamantu, wa 'alaika tawakkaltu, wa ilaika anabtu, wa bika khaashamtu. Allaahumma innii a'uudzu bi'izzatika, laa ilaaha illaa anta, an tudhillanii. Antal hayyul ladzii laa yamuut, wal jinnu wal insu yamuutuun", "id": "Ya Allah, kepada-Mu aku berserah diri, kepada-Mu aku beriman, kepada-Mu aku bertawakal, kepada-Mu aku kembali, dan karena-Mu aku berselisih. Ya Allah, aku berlindung dengan kemuliaan-Mu, tiada sesembahan selain Engkau, agar Engkau tidak menyesatkanku. Engkau Yang Maha Hidup dan tidak mati, sedangkan jin dan manusia akan mati.", "r": "HR. Muslim no. 2717; Bukhari no. 7383", "s": "ok", "q": "https://qaf.ai/passages/a9272018-4b4a-594f-9502-b452af2d256b"},
    {"n": 23, "k": "Iman dan hati", "lb": "Terhindar dari syirik yang disadari maupun tidak", "ar": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أُشْرِكَ بِكَ وَأَنَا أَعْلَمُ، وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُ", "lt": "Allaahumma innii a'uudzu bika an usyrika bika wa ana a'lam, wa astaghfiruka limaa laa a'lam", "id": "Ya Allah, aku berlindung kepada-Mu dari menyekutukan-Mu sementara aku mengetahuinya, dan aku memohon ampun kepada-Mu atas apa yang tidak aku ketahui.", "r": "Hadits Abu Bakar, dinilai sahih oleh Al-Albani dalam Shahih Al-Jami'. Sebagian jalurnya lemah", "s": "ok", "q": "https://qaf.ai/passages/9a7de784-d1d2-5d83-907c-703d9d405706"},
    {"n": 24, "k": "Iman dan hati", "lb": "Dijauhkan dari akhlak, amal, dan hawa nafsu yang buruk", "ar": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ مُنْكَرَاتِ الْأَخْلَاقِ، وَالْأَعْمَالِ، وَالْأَهْوَاءِ", "lt": "Allaahumma innii a'uudzu bika min munkaraatil akhlaaq, wal a'maal, wal ahwaa'", "id": "Ya Allah, aku berlindung kepada-Mu dari akhlak, amal, dan hawa nafsu yang mungkar.", "r": "HR. Tirmidzi no. 3591, hasan gharib", "s": "ok", "q": "https://qaf.ai/passages/ea301bbd-7355-5dda-8a33-a27fabd2dd65"},
    {"n": 25, "k": "Iman dan hati", "lb": "Perlindungan dari keburukan pendengaran sampai kemaluan", "ar": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ شَرِّ سَمْعِي، وَمِنْ شَرِّ بَصَرِي، وَمِنْ شَرِّ لِسَانِي، وَمِنْ شَرِّ قَلْبِي، وَمِنْ شَرِّ مَنِيِّي", "lt": "Allaahumma innii a'uudzu bika min syarri sam'ii, wa min syarri basharii, wa min syarri lisaanii, wa min syarri qalbii, wa min syarri maniyyii", "id": "Ya Allah, aku berlindung kepada-Mu dari keburukan pendengaranku, penglihatanku, lisanku, hatiku, dan kemaluanku.", "r": "HR. Abu Dawud no. 1551, Tirmidzi no. 3492, sahih", "s": "ok", "q": "https://qaf.ai/passages/f498312d-d3af-5c21-ae53-116011fbd499"},
    {"n": 26, "k": "Ampunan dan taubat", "lb": "Sayyidul istighfar", "ar": "اللَّهُمَّ أَنْتَ رَبِّي، لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ", "lt": "Allaahumma anta rabbii, laa ilaaha illaa anta, khalaqtanii wa ana 'abduk, wa ana 'alaa 'ahdika wa wa'dika mastatha'tu, a'uudzu bika min syarri maa shana'tu, abuu-u laka bini'matika 'alayya, wa abuu-u laka bidzanbii, faghfir lii, fa innahu laa yaghfirudz dzunuuba illaa anta", "id": "Ya Allah, Engkau Rabbku, tiada sesembahan selain Engkau. Engkau menciptakanku dan aku hamba-Mu. Aku berada di atas perjanjian dan janji-Mu semampuku. Aku berlindung kepada-Mu dari keburukan perbuatanku. Aku mengakui nikmat-Mu kepadaku dan mengakui dosaku, maka ampunilah aku, karena tidak ada yang mengampuni dosa selain Engkau.", "r": "HR. Tirmidzi no. 3393, sahih. Dibaca pagi dan petang", "s": "ok", "q": "https://qaf.ai/passages/b2562cd9-3d5d-5a2a-aa43-1d1d386297ba"},
    {"n": 27, "k": "Ampunan dan taubat", "lb": "Doa yang diajarkan kepada Abu Bakar", "ar": "اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا، وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ، وَارْحَمْنِي، إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ", "lt": "Allaahumma innii zhalamtu nafsii zhulman katsiiraa, wa laa yaghfirudz dzunuuba illaa anta, faghfir lii maghfiratan min 'indik, warhamnii, innaka antal ghafuurur rahiim", "id": "Ya Allah, aku telah banyak menzalimi diriku, dan tidak ada yang mengampuni dosa selain Engkau. Maka ampunilah aku dengan ampunan dari sisi-Mu dan rahmatilah aku. Sungguh Engkau Maha Pengampun lagi Maha Penyayang.", "r": "HR. Bukhari no. 834, Muslim no. 2705. Dibaca dalam shalat, sebelum salam", "s": "ok", "q": "https://qaf.ai/passages/d9870124-64e4-5937-82fd-c00786ef6c25"},
    {"n": 28, "k": "Ampunan dan taubat", "lb": "Malam Lailatul Qadar", "ar": "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي", "lt": "Allaahumma innaka 'afuwwun tuhibbul 'afwa fa'fu 'annii", "id": "Ya Allah, sungguh Engkau Maha Pemaaf dan suka memaafkan, maka maafkanlah aku.", "r": "HR. Tirmidzi no. 3513 (hasan sahih), Ibnu Majah no. 3850", "s": "ok", "q": "https://qaf.ai/passages/e1244d7c-6483-5e7d-a1be-1b5438203e49"},
    {"n": 29, "k": "Ampunan dan taubat", "lb": "Dibersihkan dari kesalahan", "ar": "اللَّهُمَّ اغْسِلْ خَطَايَايَ بِمَاءِ الثَّلْجِ وَالْبَرَدِ، وَنَقِّ قَلْبِي مِنَ الْخَطَايَا كَمَا نَقَّيْتَ الثَّوْبَ الْأَبْيَضَ مِنَ الدَّنَسِ، وَبَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ", "lt": "Allaahummaghsil khathaayaaya bimaa-its tsalji wal barad, wa naqqi qalbii minal khathaayaa kamaa naqqaitats tsaubal abyadha minad danas, wa baa'id bainii wa baina khathaayaaya kamaa baa'adta bainal masyriqi wal maghrib", "id": "Ya Allah, cucilah kesalahanku dengan air salju dan embun beku, bersihkan hatiku dari kesalahan sebagaimana Engkau membersihkan kain putih dari kotoran, dan jauhkan aku dari kesalahanku sebagaimana Engkau menjauhkan timur dan barat.", "r": "HR. Bukhari no. 6377, Muslim no. 589", "s": "ok", "q": "https://qaf.ai/passages/f49793a6-f0d3-5e19-828c-1c4986172b23"},
    {"n": 30, "k": "Perlindungan", "lb": "Agar nikmat tidak hilang", "ar": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ، وَتَحَوُّلِ عَافِيَتِكَ، وَفُجَاءَةِ نِقْمَتِكَ، وَجَمِيعِ سَخَطِكَ", "lt": "Allaahumma innii a'uudzu bika min zawaali ni'matik, wa tahawwuli 'aafiyatik, wa fujaa-ati niqmatik, wa jamii'i sakhathik", "id": "Ya Allah, aku berlindung kepada-Mu dari hilangnya nikmat-Mu, berubahnya keselamatan dari-Mu, datangnya hukuman-Mu secara tiba-tiba, dan dari segala murka-Mu.", "r": "HR. Muslim no. 2739, Abu Dawud no. 1545", "s": "ok", "q": "https://qaf.ai/passages/62676910-aabb-59b8-be57-c3aa0560905b"},
    {"n": 31, "k": "Perlindungan", "lb": "Keselamatan pagi dan petang", "ar": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي، وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي", "lt": "Allaahumma innii as-alukal 'afwa wal 'aafiyata fid dunyaa wal aakhirah. Allaahumma innii as-alukal 'afwa wal 'aafiyata fii diinii wa dunyaaya wa ahlii wa maalii. Allaahummastur 'auraatii, wa aamin rau'aatii. Allaahummahfazhnii min baini yadayya, wa min khalfii, wa 'an yamiinii, wa 'an syimaalii, wa min fauqii, wa a'uudzu bi'azhamatika an ughtaala min tahtii", "id": "Ya Allah, aku memohon ampunan dan keselamatan di dunia dan akhirat. Ya Allah, aku memohon ampunan dan keselamatan dalam agamaku, duniaku, keluargaku, dan hartaku. Ya Allah, tutupilah aibku dan tenteramkan rasa takutku. Ya Allah, jagalah aku dari depan, belakang, kanan, kiri, dan atasku, dan aku berlindung dengan keagungan-Mu agar tidak dibinasakan dari bawahku.", "r": "HR. Ibnu Majah no. 3871, sahih; Ahmad no. 4785", "s": "ok", "q": "https://qaf.ai/passages/481ba2d4-4dff-51c1-8c82-59c95efa1e2b"},
    {"n": 32, "k": "Perlindungan", "lb": "Dari gelisah, sedih, malas, dan beban utang", "ar": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ، وَغَلَبَةِ الرِّجَالِ", "lt": "Allaahumma innii a'uudzu bika minal hammi wal hazan, wal 'ajzi wal kasal, wal bukhli wal jubn, wa dhala'id dain, wa ghalabatir rijaal", "id": "Ya Allah, aku berlindung kepada-Mu dari gelisah dan sedih, lemah dan malas, kikir dan penakut, beratnya utang, dan tekanan orang lain.", "r": "HR. Bukhari no. 6363", "s": "ok", "q": "https://qaf.ai/passages/01591e52-0fbf-548f-bf61-f101f9017132"},
    {"n": 33, "k": "Perlindungan", "lb": "Dari dosa dan lilitan utang", "ar": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْمَأْثَمِ وَالْمَغْرَمِ", "lt": "Allaahumma innii a'uudzu bika minal ma'tsami wal maghram", "id": "Ya Allah, aku berlindung kepada-Mu dari dosa dan lilitan utang.", "r": "HR. Bukhari no. 2397, Muslim no. 589", "s": "ok", "q": "https://qaf.ai/passages/166d819d-cf86-5c9d-85ff-949a3711a77a"},
    {"n": 34, "k": "Perlindungan", "lb": "Dari beratnya musibah dan takdir yang buruk", "ar": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ جَهْدِ الْبَلَاءِ، وَدَرَكِ الشَّقَاءِ، وَسُوءِ الْقَضَاءِ، وَشَمَاتَةِ الْأَعْدَاءِ", "lt": "Allaahumma innii a'uudzu bika min jahdil balaa', wa darakisy syaqaa', wa suu-il qadhaa', wa syamaatatil a'daa'", "id": "Ya Allah, aku berlindung kepada-Mu dari beratnya musibah, ditimpa kesengsaraan, takdir yang buruk, dan kegembiraan musuh atas musibahku.", "r": "Nabi berlindung dari empat perkara ini: HR. Bukhari no. 6347, Muslim no. 2707", "s": "ok", "q": "https://qaf.ai/passages/72e2c50d-0583-57fa-bc43-c732965aea7c"},
    {"n": 35, "k": "Perlindungan", "lb": "Dari penyakit yang berat", "ar": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْبَرَصِ، وَالْجُنُونِ، وَالْجُذَامِ، وَمِنْ سَيِّئِ الْأَسْقَامِ", "lt": "Allaahumma innii a'uudzu bika minal barash, wal junuun, wal judzaam, wa min sayyi-il asqaam", "id": "Ya Allah, aku berlindung kepada-Mu dari penyakit belang, gila, kusta, dan penyakit-penyakit yang buruk.", "r": "HR. Abu Dawud no. 1554, Nasai", "s": "ok", "q": "https://qaf.ai/passages/0a8ccd40-8d6b-5071-8815-7570faf313f9"},
    {"n": 36, "k": "Perlindungan", "lb": "Dari kelaparan dan sifat khianat", "ar": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْجُوعِ، فَإِنَّهُ بِئْسَ الضَّجِيعُ، وَأَعُوذُ بِكَ مِنَ الْخِيَانَةِ، فَإِنَّهَا بِئْسَتِ الْبِطَانَةُ", "lt": "Allaahumma innii a'uudzu bika minal juu', fa innahu bi'sadh dhajii', wa a'uudzu bika minal khiyaanah, fa innahaa bi'satil bithaanah", "id": "Ya Allah, aku berlindung kepada-Mu dari kelaparan, karena ia seburuk-buruk teman tidur, dan aku berlindung kepada-Mu dari khianat, karena ia seburuk-buruk teman dekat.", "r": "HR. Abu Dawud no. 1547, Nasai no. 5468", "s": "ok", "q": "https://qaf.ai/passages/87061738-f37d-554c-be75-cb28e34662dd"},
    {"n": 37, "k": "Sedih dan kesulitan", "lb": "Saat ditimpa kesusahan berat", "ar": "لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَالْأَرْضِ، وَرَبُّ الْعَرْشِ الْعَظِيمِ", "lt": "Laa ilaaha illallaahul 'azhiimul haliim, laa ilaaha illallaahu rabbus samaawaati wal ardh, wa rabbul 'arsyil 'azhiim", "id": "Tiada sesembahan selain Allah Yang Maha Agung lagi Maha Penyantun. Tiada sesembahan selain Allah, Rabb langit dan bumi, Rabb Arsy yang agung.", "r": "HR. Bukhari no. 6345", "s": "ok", "q": "https://qaf.ai/passages/1c100f05-5517-5f7f-ab87-063a2b8ee5e0"},
    {"n": 38, "k": "Sedih dan kesulitan", "lb": "Saat sedih dan gelisah mendalam", "ar": "اللَّهُمَّ إِنِّي عَبْدُكَ، وَابْنُ عَبْدِكَ، ابْنُ أَمَتِكَ، نَاصِيَتِي بِيَدِكَ، مَاضٍ فِيَّ حُكْمُكَ، عَدْلٌ فِيَّ قَضَاؤُكَ، أَسْأَلُكَ بِكُلِّ اسْمٍ هُوَ لَكَ، سَمَّيْتَ بِهِ نَفْسَكَ، أَوْ أَنْزَلْتَهُ فِي كِتَابِكَ، أَوْ عَلَّمْتَهُ أَحَدًا مِنْ خَلْقِكَ، أَوِ اسْتَأْثَرْتَ بِهِ فِي عِلْمِ الْغَيْبِ عِنْدَكَ، أَنْ تَجْعَلَ الْقُرْآنَ رَبِيعَ قَلْبِي، وَنُورَ صَدْرِي، وَجَلَاءَ حُزْنِي، وَذَهَابَ هَمِّي", "lt": "Allaahumma innii 'abduka, wabnu 'abdika, ibnu amatik, naashiyatii biyadik, maadhin fiyya hukmuk, 'adlun fiyya qadhaa-uk. As-aluka bikullismin huwa lak, sammaita bihi nafsak, au anzaltahu fii kitaabik, au 'allamtahu ahadan min khalqik, awista'tsarta bihi fii 'ilmil ghaibi 'indak, an taj'alal qur-aana rabii'a qalbii, wa nuura shadrii, wa jalaa-a huznii, wa dzahaaba hammii", "id": "Ya Allah, aku hamba-Mu, anak hamba laki-laki-Mu dan hamba perempuan-Mu. Ubun-ubunku di tangan-Mu, hukum-Mu berlaku padaku, ketetapan-Mu adil bagiku. Aku memohon dengan setiap nama milik-Mu, yang Engkau namakan diri-Mu dengannya, Engkau turunkan dalam kitab-Mu, Engkau ajarkan kepada salah satu makhluk-Mu, atau Engkau simpan dalam ilmu gaib di sisi-Mu, agar Engkau jadikan Al-Qur'an penyejuk hatiku, cahaya dadaku, pelipur sedihku, dan penghilang gelisahku.", "r": "HR. Ahmad dari Ibnu Mas'ud. Al-Haitsami: perawi Ahmad adalah perawi kitab sahih kecuali Abu Salamah Al-Juhani, yang dinilai tepercaya oleh Ibnu Hibban", "s": "ok", "q": "https://qaf.ai/passages/2538e1dc-1ad4-57c7-8b03-31d98fcf2c1a"},
    {"n": 39, "k": "Sedih dan kesulitan", "lb": "Doa orang yang sedang kesulitan", "ar": "اللَّهُمَّ رَحْمَتَكَ أَرْجُو، فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لَا إِلَهَ إِلَّا أَنْتَ", "lt": "Allaahumma rahmataka arjuu, falaa takilnii ilaa nafsii tharfata 'ain, wa ashlih lii sya'nii kullah, laa ilaaha illaa anta", "id": "Ya Allah, rahmat-Mu yang aku harapkan, maka jangan Engkau serahkan aku kepada diriku sendiri walau sekejap mata, dan perbaikilah seluruh urusanku. Tiada sesembahan selain Engkau.", "r": "HR. Ahmad no. 20430, Ibnu Hibban no. 970; hasan menurut Al-Albani", "s": "ok", "q": "https://qaf.ai/passages/7d08c74c-7a0e-5749-a08f-d48063188925"},
    {"n": 40, "k": "Sedih dan kesulitan", "lb": "Doa Nabi Yunus", "ar": "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ", "lt": "Laa ilaaha illaa anta subhaanaka innii kuntu minazh zhaalimiin", "id": "Tiada sesembahan selain Engkau, Mahasuci Engkau, sungguh aku termasuk orang-orang yang zalim.", "r": "QS. Al-Anbiya: 87. Keutamaannya: HR. Al-Hakim, sanadnya sahih menurut Al-Hakim", "s": "ok", "q": "https://qaf.ai/passages/bc896e1f-22f1-5372-ba81-12a644a143f8"},
    {"n": 41, "k": "Ibadah dan shalat", "lb": "Agar kuat berdzikir, bersyukur, dan beribadah", "ar": "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ، وَشُكْرِكَ، وَحُسْنِ عِبَادَتِكَ", "lt": "Allaahumma a'innii 'alaa dzikrika, wa syukrika, wa husni 'ibaadatik", "id": "Ya Allah, tolonglah aku untuk berdzikir kepada-Mu, bersyukur kepada-Mu, dan beribadah dengan baik kepada-Mu.", "r": "Wasiat Nabi kepada Mu'adz untuk dibaca di akhir setiap shalat: HR. Abu Dawud dan Ahmad no. 22126; sahih menurut Al-Albani", "s": "ok", "q": "https://qaf.ai/passages/bb28cfaf-0e0b-5887-925b-c39b3aa9ef30"},
    {"n": 42, "k": "Ibadah dan shalat", "lb": "Sebelum salam dalam shalat", "ar": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْمَأْثَمِ وَالْمَغْرَمِ", "lt": "Allaahumma innii a'uudzu bika min 'adzaabil qabr, wa a'uudzu bika min fitnatil masiihid dajjaal, wa a'uudzu bika min fitnatil mahyaa wal mamaat. Allaahumma innii a'uudzu bika minal ma'tsami wal maghram", "id": "Ya Allah, aku berlindung kepada-Mu dari azab kubur, dari fitnah Al-Masih Ad-Dajjal, dan dari fitnah kehidupan dan kematian. Ya Allah, aku berlindung kepada-Mu dari dosa dan lilitan utang.", "r": "HR. Bukhari no. 2397, Muslim no. 589", "s": "ok", "q": "https://qaf.ai/passages/166d819d-cf86-5c9d-85ff-949a3711a77a"},
    {"n": 43, "k": "Ibadah dan shalat", "lb": "Qunut witir", "ar": "اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ، وَعَافِنِي فِيمَنْ عَافَيْتَ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ، وَبَارِكْ لِي فِيمَا أَعْطَيْتَ، وَقِنِي شَرَّ مَا قَضَيْتَ، إِنَّكَ تَقْضِي وَلَا يُقْضَى عَلَيْكَ، وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ، وَلَا يَعِزُّ مَنْ عَادَيْتَ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ", "lt": "Allaahummahdinii fiiman hadait, wa 'aafinii fiiman 'aafait, wa tawallanii fiiman tawallait, wa baarik lii fiimaa a'thait, wa qinii syarra maa qadhait, innaka taqdhii wa laa yuqdhaa 'alaik, wa innahu laa yadzillu man waalait, wa laa ya'izzu man 'aadait, tabaarakta rabbanaa wa ta'aalait", "id": "Ya Allah, berilah aku petunjuk bersama orang yang Engkau beri petunjuk, keselamatan bersama orang yang Engkau beri keselamatan, dan perlindungan bersama orang yang Engkau lindungi. Berkahilah apa yang Engkau berikan, dan jagalah aku dari keburukan yang Engkau tetapkan. Engkau yang menetapkan dan tidak ada yang menetapkan atas-Mu. Tidak akan hina orang yang Engkau bela, dan tidak akan mulia orang yang Engkau musuhi. Mahaberkah Engkau, Rabb kami, dan Mahatinggi.", "r": "Diajarkan Nabi kepada Al-Hasan bin Ali: HR. Abu Dawud, Tirmidzi (hasan), Nasai, Ibnu Majah", "s": "ok", "q": "https://qaf.ai/passages/ee980816-2a6e-547b-ab85-dbebbf8eefa1"},
    {"n": 44, "k": "Ibadah dan shalat", "lb": "Istikharah", "ar": "اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ، اللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاقْدُرْهُ لِي، وَيَسِّرْهُ لِي، ثُمَّ بَارِكْ لِي فِيهِ، وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاصْرِفْهُ عَنِّي، وَاصْرِفْنِي عَنْهُ، وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ، ثُمَّ أَرْضِنِي بِهِ", "lt": "Allaahumma innii astakhiiruka bi'ilmik, wa astaqdiruka biqudratik, wa as-aluka min fadhlikal 'azhiim, fa innaka taqdiru wa laa aqdir, wa ta'lamu wa laa a'lam, wa anta 'allaamul ghuyuub. Allaahumma in kunta ta'lamu anna haadzal amra khairun lii fii diinii wa ma'aasyii wa 'aaqibati amrii faqdurhu lii, wa yassirhu lii, tsumma baarik lii fiih. Wa in kunta ta'lamu anna haadzal amra syarrun lii fii diinii wa ma'aasyii wa 'aaqibati amrii fashrifhu 'annii, washrifnii 'anhu, waqdur liyal khaira haitsu kaan, tsumma ardhinii bih", "id": "Ya Allah, aku memohon pilihan kepada-Mu dengan ilmu-Mu, memohon kemampuan dengan kuasa-Mu, dan memohon karunia-Mu yang agung. Engkau mampu sedangkan aku tidak, Engkau mengetahui sedangkan aku tidak, dan Engkau Maha Mengetahui perkara gaib. Ya Allah, jika Engkau tahu urusan ini (sebutkan urusannya) baik bagiku dalam agamaku, kehidupanku, dan akhir urusanku, maka takdirkanlah untukku, mudahkanlah, lalu berkahilah. Jika Engkau tahu urusan ini buruk bagiku dalam agamaku, kehidupanku, dan akhir urusanku, maka jauhkanlah ia dariku dan jauhkan aku darinya, takdirkan kebaikan untukku di mana pun adanya, lalu jadikan aku rida dengannya.", "r": "Dibaca setelah shalat dua rakaat selain shalat wajib: HR. Bukhari no. 1162; Abu Dawud no. 1538", "s": "ok", "q": "https://qaf.ai/passages/d1a55aa4-225a-5771-881e-630f00fb5fe1"},
    {"n": 45, "k": "Ibadah dan shalat", "lb": "Memohon pertolongan dan diterimanya taubat", "ar": "رَبِّ أَعِنِّي وَلَا تُعِنْ عَلَيَّ، وَانْصُرْنِي وَلَا تَنْصُرْ عَلَيَّ، وَامْكُرْ لِي وَلَا تَمْكُرْ عَلَيَّ، وَاهْدِنِي وَيَسِّرِ الْهُدَى لِي، وَانْصُرْنِي عَلَى مَنْ بَغَى عَلَيَّ، رَبِّ اجْعَلْنِي لَكَ شَاكِرًا، لَكَ ذَاكِرًا، لَكَ أَوَّاهًا، لَكَ مِطْوَاعًا، لَكَ مُخْبِتًا أَوَّاهًا مُنِيبًا، رَبِّ تَقَبَّلْ تَوْبَتِي، وَاغْسِلْ حَوْبَتِي، وَأَجِبْ دَعْوَتِي، وَثَبِّتْ حُجَّتِي، وَاهْدِ قَلْبِي، وَسَدِّدْ لِسَانِي، وَاسْلُلْ سَخِيمَةَ قَلْبِي", "lt": "Rabbi a'innii wa laa tu'in 'alayya, wanshurnii wa laa tanshur 'alayya, wamkur lii wa laa tamkur 'alayya, wahdinii wa yassiril hudaa lii, wanshurnii 'alaa man baghaa 'alayya. Rabbij'alnii laka syaakiraa, laka dzaakiraa, laka awwaahaa, laka mithwaa'aa, laka mukhbitan awwaahan muniibaa. Rabbi taqabbal taubatii, waghsil haubatii, wa ajib da'watii, wa tsabbit hujjatii, wahdi qalbii, wa saddid lisaanii, waslul sakhiimata qalbii", "id": "Rabbku, tolonglah aku dan jangan menolong orang yang melawanku. Menangkanlah aku dan jangan menangkan orang atasku. Buatlah rencana yang baik untukku dan jangan membuat rencana yang merugikanku. Berilah aku petunjuk dan mudahkan petunjuk itu bagiku, dan menangkan aku atas orang yang zalim kepadaku. Rabbku, jadikan aku hamba yang banyak bersyukur, banyak berdzikir, banyak merintih, taat, tunduk, dan kembali kepada-Mu. Rabbku, terimalah taubatku, cucilah dosaku, kabulkan doaku, teguhkan hujahku, tunjukilah hatiku, luruskan lisanku, dan cabutlah dengki dari hatiku.", "r": "HR. Ahmad no. 1997, Ibnu Hibban no. 947; sahih menurut Al-Albani", "s": "ok", "q": "https://qaf.ai/passages/8c28dd33-ca89-543d-9baf-1db098e1857f"}
  ],
  madinah: ["Ziarah ke Madinah bukan bagian dari umrah. Umrah sudah selesai dengan tahallul di Makkah.","Salat di Masjid Nabawi punya keutamaan besar. Niatkan safar ke Madinah untuk salat di masjidnya.","Raudhah hanya bisa dimasuki dengan izin di aplikasi Nusuk atau tasreh rombongan, dan gratis.","Salat di Masjid Quba dianjurkan. Datang dalam keadaan sudah berwudu dari penginapan."],

  /* Program latihan: susunan umum dari anjuran jalan kaki 30 menit sehari dan latihan
     penguatan serta keseimbangan sederhana. Belum ditinjau tenaga medis. */
  latihan: {
    gerakan: [
      {n:"Duduk-berdiri dari kursi", c:"Duduk di kursi kokoh, berdiri tegak tanpa bantuan tangan bila mampu, lalu duduk perlahan."},
      {n:"Jinjit berpegangan", c:"Pegang sandaran kursi atau tembok, angkat tumit setinggi mungkin, tahan sebentar, turunkan perlahan."},
      {n:"Angkat kaki ke samping", c:"Berdiri berpegangan, angkat satu kaki lurus ke samping, turunkan perlahan. Ganti kaki."},
      {n:"Berdiri satu kaki", c:"Berpegangan pada kursi, angkat satu kaki dan tahan. Lepas pegangan hanya bila sudah mantap."},
      {n:"Regang betis di tembok", c:"Dua tangan di tembok, satu kaki ke belakang dengan tumit menapak, condongkan badan. Tahan, lalu ganti kaki."}
    ],
    minggu: [
      {jalan:"15 sampai 20 menit, langkah santai", set:"1 set", rep:"8 kali tiap gerakan, tahan 10 detik untuk berdiri satu kaki dan regang betis", khusus:"Hari ke-7: jalan 30 menit tanpa terburu-buru."},
      {jalan:"25 sampai 30 menit", set:"2 set", rep:"8 sampai 10 kali, tahan 15 detik", khusus:"Hari ke-14: jalan 45 menit, boleh berhenti minum."},
      {jalan:"30 sampai 40 menit, selipkan berdiri diam 5 menit di tengah", set:"2 set", rep:"10 sampai 12 kali, tahan 20 detik", khusus:"Hari ke-21: jalan 60 menit dengan alas kaki yang akan dibawa."},
      {jalan:"40 sampai 45 menit, selipkan berdiri diam 10 menit", set:"2 sampai 3 set", rep:"12 kali, tahan 20 sampai 30 detik", khusus:"Hari ke-26: jalan panjang sesuai target dari hotel Anda. Tiga hari terakhir cukup jalan ringan 20 menit."}
    ],
    berhenti:["Nyeri atau rasa tertekan di dada","Sesak napas yang tidak biasa","Pusing, pandangan gelap, atau hampir pingsan","Nyeri sendi yang tajam atau bengkak"],
    konsul:["Penyakit jantung atau pernah serangan jantung","Tekanan darah tinggi yang belum terkontrol","Diabetes dengan luka di kaki atau kesemutan berat","Cedera lutut, pinggul, atau pinggang yang sedang kambuh","Usia 60 tahun ke atas dan sudah lama tidak berolahraga"]
  },

  koper: {
    ihram: [
      "Umrah dulu (mendarat di Jeddah lalu langsung ke Makkah): pakaian ihram masuk tas kabin. Pakai di hotel transit atau bandara sebelum terbang, lalu niat di pesawat sebelum melewati miqat.",
      "Madinah dulu: pakaian ihram boleh masuk koper bagasi. Ihram dipakai di hotel Madinah dan niat di miqat Bir Ali (Dzul Hulaifah) saat bus menuju Makkah.",
      "Tanyakan rute rombongan Anda ke travel, karena ini menentukan di mana pakaian ihram disimpan."
    ],
    /* Checklist per tempat. tas: s = selempang, k = kabin/ransel, b = koper bagasi.
       jk: pria/wanita (kosong = semua). rute: u = umrah dulu, m = Madinah dulu (kosong = semua).
       tr: biasanya disediakan travel. */
    tasInfo: {
      s:{judul:"Tas selempang", ket:"Selalu menempel di badan, termasuk di pesawat dan bandara."},
      k:{judul:"Koper kabin atau ransel", ket:"Umumnya maksimal 7 kg. Dibawa ke kabin pesawat."},
      b:{judul:"Koper bagasi", ket:"Umumnya 20 sampai 23 kg, tergantung maskapai dan paket."}
    },
    daftar: [
      {id:"s1",tas:"s",t:"Paspor"},
      {id:"s2",tas:"s",t:"KTP"},
      {id:"s3",tas:"s",t:"ID card jamaah",tr:1},
      {id:"s4",tas:"s",t:"Kartu ATM atau kartu kredit"},
      {id:"s5",tas:"s",t:"Dompet berisi riyal"},
      {id:"s6",tas:"s",t:"HP"},
      {id:"s7",tas:"s",t:"Pulpen, untuk mengisi formulir"},
      {id:"s8",tas:"s",t:"Kacamata"},
      {id:"s9",tas:"s",t:"Mushaf Al-Qur'an kecil"},
      {id:"s10",tas:"s",t:"Peci atau kopiah",jk:"pria"},
      {id:"k1",tas:"k",t:"Kain ihram dua lembar dan sabuk ihram",jk:"pria",rute:"u",tr:1},
      {id:"k2",tas:"k",t:"Pakaian ihram (baju syar'i dan legging)",jk:"wanita",rute:"u",tr:1},
      {id:"k3",tas:"k",t:"Baju seragam dari travel",jk:"pria",tr:1},
      {id:"k4",tas:"k",t:"Buku panduan umrah, doa, dan dzikir",tr:1},
      {id:"k5",tas:"k",t:"Botol semprot untuk wudu",tr:1},
      {id:"k6",tas:"k",t:"Pakaian ganti untuk hari keberangkatan"},
      {id:"k7",tas:"k",t:"Jaket, dipakai di pesawat yang dingin"},
      {id:"k8",tas:"k",t:"Kaus kaki"},
      {id:"k9",tas:"k",t:"Obat pribadi dan vitamin, bawa resep bila ada"},
      {id:"k10",tas:"k",t:"Peralatan mandi ukuran kecil, cairan di bawah 100 ml"},
      {id:"k11",tas:"k",t:"Plastik untuk baju kotor"},
      {id:"k12",tas:"k",t:"Power bank, maksimal 20.000 mAh"},
      {id:"k13",tas:"k",t:"Adaptor colokan kaki tiga"},
      {id:"k14",tas:"k",t:"Charger HP"},
      {id:"k15",tas:"k",t:"Manset tangan (handsock)",jk:"wanita"},
      {id:"k16",tas:"k",t:"Pembalut, walau sedang tidak jadwal haid",jk:"wanita"},
      {id:"b1",tas:"b",t:"Kain ihram dua lembar dan sabuk ihram",jk:"pria",rute:"m",tr:1},
      {id:"b2",tas:"b",t:"Pakaian ihram (baju syar'i dan legging)",jk:"wanita",rute:"m",tr:1},
      {id:"b3",tas:"b",t:"Sajadah",tr:1},
      {id:"b4",tas:"b",t:"Botol minum lipat",tr:1},
      {id:"b5",tas:"b",t:"Tas serut untuk sandal",tr:1},
      {id:"b6",tas:"b",t:"Hijab segi empat",jk:"wanita",tr:1},
      {id:"b7",tas:"b",t:"Baju koko dan gamis secukupnya",jk:"pria"},
      {id:"b8",tas:"b",t:"Gamis secukupnya",jk:"wanita"},
      {id:"b9",tas:"b",t:"Pakaian dalam dan pakaian tidur secukupnya"},
      {id:"b10",tas:"b",t:"Jaket atau sweater tambahan"},
      {id:"b11",tas:"b",t:"Sandal dan sepatu"},
      {id:"b12",tas:"b",t:"Plastik untuk baju kotor"},
      {id:"b13",tas:"b",t:"Handuk kecil"},
      {id:"b14",tas:"b",t:"Peralatan mandi ukuran besar"},
      {id:"b15",tas:"b",t:"Makanan kering dari rumah"}
    ],
    dingin: "Bila berangkat di musim dingin (sekitar Desember sampai Februari), tambahkan sweater, kaus kaki tebal, syal, penutup kepala, sarung tangan, dan masker. Yang dipakai di perjalanan masuk tas kabin, sisanya di koper bagasi.",
    aturan: [
      ["Cairan di bawah 100 ml per wadah","ya","ya",""],
      ["Cairan di atas 100 ml","tidak","ya",""],
      ["Gunting kuku, pisau kecil, benda tajam","tidak","ya",""],
      ["Parfum atau semprotan ukuran besar","tidak","ya","Ingat, wewangian tidak dipakai selama ihram"],
      ["Power bank (maksimal 20.000 mAh)","ya","tidak","Dilarang di bagasi. Banyak maskapai juga melarang memakainya selama terbang, ikuti arahan awak kabin"],
      ["Uang dan perhiasan","ya","sebaiknya tidak","Rawan hilang bila di bagasi"],
      ["HP, laptop, tablet","ya","sebaiknya tidak","Mudah rusak dan rawan hilang"],
      ["Pakaian","ya","ya",""],
      ["Obat pribadi","ya","ya","Obat rutin selalu di kabin, bawa resep atau surat dokter"],
      ["Makanan kering yang tidak berbau","ya","ya",""],
      ["Air zamzam","tidak","tidak","Jangan dimasukkan ke koper. Biasanya disediakan atau dibeli dalam galon 5 liter di bandara saat pulang. Tanyakan ke travel"]
    ],
    tips: [
      "Beri tanda khusus pada koper, misalnya pita atau stiker nama, supaya mudah dikenali di antara koper rombongan yang seragam.",
      "Sebagian travel menjemput koper ke rumah beberapa hari sebelum berangkat. Sisakan pakaian untuk hari-hari itu dan untuk perjalanan ke bandara di tas kabin.",
      "Timbang koper di rumah. Kelebihan bagasi dikenai biaya di bandara.",
      "Sisakan ruang di koper untuk oleh-oleh saat pulang."
    ]
  },
  info: {
    waktu: "Waktu Arab Saudi 4 jam lebih lambat dari WIB, 5 jam dari WITA, dan 6 jam dari WIT. Saudi tidak memakai jam musim panas, jadi selisihnya tetap sepanjang tahun. Contoh: pukul 12.00 WIB sama dengan pukul 08.00 di Makkah.",
    uang: [
      "Mata uangnya riyal Saudi (SAR). Kursnya naik turun, jadi cek kurs hari itu sebelum menukar.",
      "Bawa riyal tunai secukupnya untuk jajan, sedekah, dan oleh-oleh. Toko besar menerima kartu berlogo Visa atau Mastercard.",
      "Simpan uang di dua tempat, sebagian di tas selempang dan sebagian di hotel."
    ],
    cuaca: [
      {musim:"Desember sampai Februari", bulan:[12,1,2], mk:"siang sekitar 30°C, malam sekitar 19°C", md:"siang sekitar 24°C, malam bisa 11 sampai 13°C", saran:"Madinah dingin di malam dan subuh hari. Bawa jaket, kaus kaki, syal, dan sarung tangan."},
      {musim:"Maret sampai Mei", bulan:[3,4,5], mk:"siang 33 sampai 40°C, malam 22 sampai 28°C", md:"siang 28 sampai 38°C, malam 16 sampai 25°C", saran:"Mulai panas. Bawa payung dan kacamata hitam, banyak minum."},
      {musim:"Juni sampai Agustus", bulan:[6,7,8], mk:"siang 42 sampai 45°C, malam sekitar 30°C", md:"siang sekitar 42°C, malam sekitar 29°C", saran:"Sangat panas. Hindari berjalan di luar pada siang hari, minum sedikit-sedikit tapi sering, dan pilih waktu tawaf malam hari."},
      {musim:"September sampai November", bulan:[9,10,11], mk:"siang 33 sampai 40°C, malam 23 sampai 29°C", md:"siang 28 sampai 39°C, malam 16 sampai 26°C", saran:"Panas di awal, mulai sejuk di akhir November. Siapkan jaket tipis."}
    ],
    hp: [
      "Paket roaming umroh, eSIM, atau rencana membeli SIM lokal setibanya di sana.",
      "Aplikasi Nusuk terpasang dan akunnya aktif. Izin masuk Raudhah dipesan lewat aplikasi ini atau lewat rombongan.",
      "Masuk grup WhatsApp rombongan. Pengumuman jadwal dan titik kumpul biasanya dikirim di sana.",
      "Earphone, ditambah aplikasi yang diminta travel (misalnya Zoom) bila pembimbing menjelaskan lewat HP saat di dalam masjid.",
      "Simpan nomor tour leader, muthawif, dan kantor travel. Isi juga di Kartu perjalanan."
    ],
    adab: [
      "Selalu kenakan ID card dari travel selama di Tanah Suci. Isinya nama, rombongan, dan nomor yang bisa dihubungi petugas.",
      "Pakai seragam rombongan saat berangkat dan pulang supaya mudah dikenali di bandara.",
      "Wanita yang ke Raudhah memakai pakaian longgar dan tertutup, tanpa wewangian. Rombongan biasanya menentukan warna seragamnya.",
      "Benda tajam, bahan mudah terbakar, dan yang sejenisnya dilarang dibawa ke kabin pesawat."
    ]
  },
  /* Miqat: lima tempat mulai ihram. Jarak ke Makkah dibulatkan karena sumber berbeda-beda. */
  miqat: {
    pengantar:"Miqat adalah batas tempat jamaah umrah mulai berihram. Pakaian ihram boleh dipakai lebih awal, tetapi niat diucapkan di miqat atau saat sejajar dengannya.",
    daftar:[
      {n:"Dzul Hulaifah (Bir Ali)", untuk:"Penduduk Madinah dan yang datang lewat Madinah", jarak:"±420–450 km", ket:"Jamaah yang ke Madinah lebih dulu berniat di sini saat bus menuju Makkah."},
      {n:"Al-Juhfah", untuk:"Dari arah Syam, Mesir, dan Afrika Utara", jarak:"±180–190 km", ket:"Kini jamaah biasanya berihram di Rabigh, sedikit sebelum Juhfah."},
      {n:"Qarnul Manazil (As-Sail al-Kabir)", untuk:"Dari Najd, Riyadh, dan Thaif", jarak:"±75–80 km", ket:"Miqat terdekat ke Makkah."},
      {n:"Yalamlam (As-Sa'diyah)", untuk:"Dari Yaman dan arah selatan", jarak:"±90–100 km", ket:"Pesawat dari Indonesia ke Jeddah biasanya melintasi garis sejajar miqat di sisi selatan atau timur. Awak kabin mengumumkan saatnya."},
      {n:"Dzatu 'Irq", untuk:"Dari Irak dan arah timur laut", jarak:"±90–110 km", ket:"Ditetapkan oleh Umar bin Khattab, dan ada riwayat dari Aisyah bahwa Nabi juga menetapkannya."}
    ],
    catatan:[
      "Jangan melewati miqat tanpa berihram bila berniat umrah. Bila terlanjur, segera tanyakan pembimbing.",
      "Orang yang tinggal di dalam batas miqat berihram dari tempat tinggalnya.",
      "Untuk umrah yang dimulai dari Makkah, jamaah keluar dulu ke tanah halal, misalnya Tan'im (Masjid Aisyah), lalu berniat di sana.",
      "Ada ulama yang membolehkan niat di Bandara Jeddah bagi jamaah yang mendarat di sana. Bila travel Anda memakai pendapat ini, ikuti arahan pembimbing."
    ],
    dalil:[
      {t:"Empat miqat yang ditetapkan Nabi", r:"HR. Bukhari no. 1524, Muslim no. 1181", s:"ok"},
      {t:"Dzatu 'Irq ditetapkan Umar", r:"HR. Bukhari no. 1531", s:"ok"},
      {t:"Dzatu 'Irq untuk penduduk Irak (riwayat Aisyah)", r:"HR. Abu Dawud no. 1739, An-Nasa'i", s:"ok"},
      {t:"Umrah Aisyah dari Tan'im", r:"HR. Bukhari no. 1784, Muslim no. 1212", s:"ok"}
    ]
  },

  /* Templat agenda perjalanan. Kegiatan umum tanpa nama travel; jamaah mengubahnya
     sesuai itinerary masing-masing. go: rute di aplikasi yang relevan. */
  agenda: {
    berangkat:[{t:"Kumpul di bandara sesuai jadwal travel"},{t:"Pastikan paspor, tiket, dan Kartu perjalanan ada di tas kecil", go:"kartu"}],
    tibaMd:[{t:"Tiba di Madinah, check-in hotel, lalu istirahat"},{t:"Salat pertama di Masjid Nabawi. Masuk dengan kaki kanan dan baca doa masuk masjid", go:"doa"}],
    tibaMkUdara:[{t:"Pakai ihram sebelum naik pesawat atau di pesawat", go:"manasik/siap"},{t:"Niat umrah dan talbiyah saat pesawat melintasi miqat (awak kabin mengumumkan)", go:"manasik/niat"},{t:"Tiba di Jeddah, lanjut ke Makkah, check-in hotel"},{t:"Umrah: tawaf, salat dua rakaat, sa'i, tahallul. Bila tiba larut, ikuti jadwal pembimbing", go:"manasik", umrah:true}],
    md:[{t:"Salat lima waktu berjamaah di Masjid Nabawi"}],
    mdZiarah:[{t:"Ziarah Madinah bersama rombongan (Quba, Uhud, dan lainnya sesuai jadwal travel)", go:"peta"}],
    mdRaudhah:[{t:"Masuk Raudhah sesuai jadwal izin di aplikasi Nusuk atau tasreh rombongan", go:"doa"}],
    mdAkhir:[{t:"Siapkan pakaian ihram dan sandal di tas kabin untuk besok", go:"koper"}],
    keMk:[{t:"Mandi sunnah dan pakai pakaian ihram di hotel", go:"manasik/siap"},{t:"Check-out, berangkat ke Makkah"},{t:"Niat umrah dan talbiyah di miqat Bir Ali", go:"manasik/niat"},{t:"Check-in hotel di Makkah, istirahat sejenak"},{t:"Umrah: tawaf, salat dua rakaat, sa'i, tahallul", go:"manasik", umrah:true}],
    mk:[{t:"Salat lima waktu berjamaah di Masjidil Haram"},{t:"Perbanyak tawaf sunnah di luar waktu padat"}],
    mkZiarah:[{t:"Ziarah Makkah bersama rombongan sesuai jadwal travel", go:"peta"}],
    wada:[{t:"Tawaf wada (perpisahan) sebelum meninggalkan Makkah. Ikuti arahan pembimbing", go:"manasik/tawaf"}],
    keMd:[{t:"Check-out, perjalanan ke Madinah"},{t:"Check-in hotel di Madinah, salat di Masjid Nabawi"}],
    pulang:[{t:"Check-out dan timbang ulang koper", go:"koper"},{t:"Menuju bandara, penerbangan pulang"}]
  },

  belanjaSaran:["Kurma","Sajadah","Tasbih","Peci atau kopiah","Mukena","Al-Qur'an saku","Kacang dan cokelat","Minyak wangi tanpa alkohol"],

  darurat: [
    {judul:"Tersesat atau terpisah dari rombongan", langkah:["Berhenti dan menepi. Jangan terus berjalan sambil panik.","Lihat nomor pintu atau nomor toilet terdekat. Catat atau foto.","Buka menu Peta, cari nomor itu, lalu lihat arah ke hotel Anda.","Telepon tour leader atau muthawif, atau tulis posisi Anda di grup WhatsApp rombongan.","Cari petugas berseragam atau pos jamaah tersesat, lalu tunjukkan Kartu perjalanan dan ID card dari travel.","Kalau baterai hampir habis, tunggu di titik kumpul yang sudah disepakati rombongan."]},
    {judul:"Sakit atau sangat lelah", langkah:["Istirahat dulu. Ibadah boleh ditunda sampai badan pulih.","Minum air dan cari tempat teduh.","Hubungi pembimbing. Minta diantar ke pos kesehatan atau klinik terdekat.","Tunjukkan catatan riwayat penyakit dan obat di Kartu perjalanan.","Nyeri dada, sesak berat, atau pingsan adalah keadaan gawat. Minta tolong orang terdekat memanggil petugas saat itu juga."]},
    {judul:"Datang haid", langkah:["Niat ihram, talbiyah, dzikir, dan doa tetap boleh dikerjakan.","Tawaf menunggu sampai suci. Sa'i dikerjakan setelah tawaf.","Kalau jadwal pulang mepet, tanyakan jalan keluarnya kepada pembimbing sebelum mengambil keputusan sendiri."]},
    {judul:"Paspor atau barang hilang", langkah:["Segera kabari pembimbing dan pihak travel.","Tunjukkan fotokopi atau foto paspor yang tersimpan terpisah.","Travel akan mengurus laporan dan dokumen pengganti lewat perwakilan Indonesia."]},
    {judul:"HP hilang atau mati", langkah:["Kartu perjalanan versi cetak di tas kecil jadi pegangan. Cetak sebelum berangkat.","Kembali ke hotel dengan menunjukkan kartu itu kepada petugas atau sopir taksi resmi."]}
  ]
};
