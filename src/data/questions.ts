import { Question } from '../types/game';

export const LEVEL_QUESTIONS: Record<'level1' | 'level2' | 'level3' | 'level4', Question[]> = {
  level1: [
    {
      id: 'L1_Q1',
      levelId: 'level1',
      subTopic: 'konsep_rasio',
      bloom: 'C1',
      sourceTag: 'adaptasi_buku',
      sourceNote: 'Adaptasi Subbab A: Perbedaan Pecahan dan Rasio (Hal. 88–89)',
      prompt:
        'Di dapur Bojonegoro terdapat 10 mangkuk adonan Ledre: 7 mangkuk berisi adonan tepung beras dan 3 mangkuk berisi adonan tepung tapioka. Manakah pernyataan yang TEPAT sesuai Konsep Rasio di buku matematika?',
      visualAid: {
        type: 'ratio_boxes',
        title: 'Komposisi 10 Mangkuk Adonan',
        leftCount: 7,
        rightCount: 3,
        leftLabel: 'Tepung Beras',
        rightLabel: 'Tepung Tapioka',
      },
      options: [
        {
          id: 'A',
          label:
            'Pecahan adonan tepung beras adalah 7/10 dari seluruh mangkuk, sedangkan rasio tepung beras terhadap tapioka adalah 7 : 3 (tanda : bukan pembagian).',
        },
        {
          id: 'B',
          label:
            'Rasio adonan tepung beras terhadap tapioka adalah 7/10 karena tanda titik dua (:) sama artinya dengan pembagian.',
        },
        {
          id: 'C',
          label:
            'Pecahan dan rasio sama saja, yaitu sama-sama ditulis 7/3 untuk membandingkan tepung beras dengan seluruh adonan.',
        },
        {
          id: 'D',
          label:
            'Rasio tepung tapioka terhadap tepung beras adalah 3 : 10 karena harus selalu dibandingkan dengan jumlah total.',
        },
      ],
      correctOptionId: 'A',
      hint: 'Ingat catatan buku: Pecahan membandingkan bagian terhadap keseluruhan, sedangkan rasio membandingkan dua besaran dan tanda (:) tidak bermakna pembagian.',
      stepByStepSolution: [
        'Jumlah seluruh mangkuk = 7 + 3 = 10 mangkuk.',
        'Pecahan menyatakan bagian dari keseluruhan: adonan tepung beras = 7/10 bagian.',
        'Rasio membandingkan dua besaran: banyak mangkuk tepung beras berbanding tapioka = 7 : 3, di mana tanda ":" dibaca berbanding, bukan pembagian.',
      ],
    },
    {
      id: 'L1_Q2',
      levelId: 'level1',
      subTopic: 'konsep_rasio',
      bloom: 'C2',
      sourceTag: 'konteks_kuliner',
      sourceNote: 'Konteks Kuliner: Takaran Simulasi Ledre Bojonegoro',
      prompt:
        'Untuk satu loyang simulasi Ledre Pisang Raja, digunakan 180 gram tepung beras dan 120 gram gula pasir. Bagaimana bentuk paling sederhana dan makna rasio tepung beras terhadap gula pasir?',
      options: [
        {
          id: 'A',
          label: '3 : 2, artinya setiap 3 gram tepung beras berbanding 2 gram gula pasir.',
        },
        {
          id: 'B',
          label: '2 : 3, artinya setiap 2 gram tepung beras berbanding 3 gram gula pasir.',
        },
        {
          id: 'C',
          label: '9 : 6, artinya tidak bisa disederhanakan lagi.',
        },
        {
          id: 'D',
          label: '60 : 1, artinya selisih berat tepung dan gula adalah 60 gram.',
        },
      ],
      correctOptionId: 'A',
      hint: 'Tentukan faktor persekutuan terbesar (FPB) dari kedua takaran bahan tersebut, lalu bagi kedua bilangan dengan FPB yang sama tanpa menukar urutan perbandingannya!',
      stepByStepSolution: [
        'Tulis rasio awal sesuai urutan yang ditanyakan: tepung beras : gula pasir = 180 : 120.',
        'Sederhanakan dengan membagi kedua bilangan dengan FPB(180, 120) = 60.',
        '(180 ÷ 60) : (120 ÷ 60) = 3 : 2.',
        'Maknanya: setiap 3 gram tepung beras terdapat 2 gram gula pasir.',
      ],
    },
    {
      id: 'L1_Q3',
      levelId: 'level1',
      subTopic: 'konsep_rasio',
      bloom: 'C2',
      sourceTag: 'adaptasi_buku',
      sourceNote: 'Adaptasi Subbab A: Mengubah Persen ke Rasio (Hal. 90)',
      prompt:
        'Kakek mencatat bahwa campuran tepung kering Ledre terdiri atas 75% tepung beras dan 25% tepung tapioka. Berapakah rasio paling sederhana tepung beras terhadap tepung tapioka?',
      options: [
        { id: 'A', label: '1 : 3' },
        { id: 'B', label: '3 : 1' },
        { id: 'C', label: '3 : 4' },
        { id: 'D', label: '75 : 100' },
      ],
      correctOptionId: 'B',
      hint: 'Persen adalah bagian per seratus. Kamu dapat langsung membandingkan angka persentase kedua bahan tersebut, lalu menyederhanakannya hingga bentuk paling kecil!',
      stepByStepSolution: [
        'Persentase masing-masing bahan: 75% tepung beras dan 25% tepung tapioka (total 100%).',
        'Rasio = 75 : 25.',
        'Bagi kedua ruas dengan 25 -> (75 ÷ 25) : (25 ÷ 25) = 3 : 1.',
      ],
    },
    {
      id: 'L1_Q4',
      levelId: 'level1',
      subTopic: 'konsep_rasio',
      bloom: 'C3',
      sourceTag: 'adaptasi_buku',
      sourceNote: 'Konsep Dasar: Menyamakan Satuan Sebelum Menyederhanakan Rasio',
      prompt:
        'Di meja dapur tersedia 1,2 kg pisang raja matang dan 400 gram gula pasir untuk membuat stok selai isian Ledre. Berapakah rasio berat pisang raja terhadap gula pasir?',
      options: [
        { id: 'A', label: '3 : 1000' },
        { id: 'B', label: '1,2 : 400' },
        { id: 'C', label: '3 : 1' },
        { id: 'D', label: '1 : 3' },
      ],
      correctOptionId: 'C',
      hint: 'Periksa satuannya terlebih dahulu! Apabila satuannya belum sama, samakan kedua besaran ke satuan berat yang sama (ingat konversi kilogram ke gram) sebelum menyederhanakan rasio.',
      stepByStepSolution: [
        'Samakan satuan ke gram: 1,2 kg = 1,2 × 1.000 = 1.200 gram.',
        'Tulis rasio dalam satuan sama: 1.200 gram : 400 gram = 1.200 : 400.',
        'Sederhanakan dengan membagi kedua angka dengan 400 -> 3 : 1.',
      ],
    },
    {
      id: 'L1_Q5',
      levelId: 'level1',
      subTopic: 'konsep_rasio',
      bloom: 'C3',
      sourceTag: 'adaptasi_buku',
      sourceNote: 'Konsep Dasar: Membaca Diagram Kotak Rasio',
      prompt:
        'Untuk melarutkan adonan Ledre, rasio santan kental terhadap air matang ditunjukkan diagram kotak 3 : 5. Jika total seluruh cairan yang dibuat adalah 400 ml, berapa ml santan kental yang dibutuhkan?',
      visualAid: {
        type: 'ratio_boxes',
        title: 'Diagram Kotak Cairan Adonan (Total = 400 ml)',
        leftCount: 3,
        rightCount: 5,
        leftLabel: 'Santan Kental (3 kotak)',
        rightLabel: 'Air Matang (5 kotak)',
      },
      options: [
        { id: 'A', label: '120 ml' },
        { id: 'B', label: '150 ml' },
        { id: 'C', label: '240 ml' },
        { id: 'D', label: '250 ml' },
      ],
      correctOptionId: 'B',
      hint: 'Jumlahkan seluruh kotak pada kedua bahan terlebih dahulu untuk mengetahui total bagian. Selanjutnya, bagi total volume cairan dengan jumlah seluruh kotak untuk menemukan isi setiap satu kotak!',
      stepByStepSolution: [
        'Jumlah seluruh kotak = 3 + 5 = 8 kotak.',
        'Nilai 1 kotak = 400 ml ÷ 8 = 50 ml.',
        'Santan kental memiliki 3 kotak = 3 × 50 ml = 150 ml.',
      ],
    },
    {
      id: 'L1_Q6',
      levelId: 'level1',
      subTopic: 'konsep_rasio',
      bloom: 'C4',
      sourceTag: 'adaptasi_buku',
      sourceNote: 'Adaptasi Ayo Berpikir Kritis Hal. 94: Perbandingan Multiplikatif vs Aditif',
      prompt:
        'Dua adonan olesan gula pisang dibandingkan kepekatannya. Adonan A memakai 2 sendok gula dan 1 gelas santan (2 : 1). Adonan B memakai 5 sendok gula dan 4 gelas santan (5 : 4). Meski selisih gula dan santannya sama-sama 1, manakah yang lebih manis dan mengapa?',
      options: [
        {
          id: 'A',
          label: 'Sama manisnya karena selisih angka gula dan santan keduanya sama-sama 1.',
        },
        {
          id: 'B',
          label:
            'Adonan B lebih manis karena memakai 5 sendok gula, lebih banyak daripada 2 sendok.',
        },
        {
          id: 'C',
          label:
            'Adonan A lebih manis karena rasio 2 : 1 setara dengan 8 : 4, lebih pekat dibandingkan 5 : 4.',
        },
        {
          id: 'D',
          label:
            'Adonan A tidak bisa dibandingkan dengan Adonan B karena jumlah gelas santannya berbeda.',
        },
      ],
      correctOptionId: 'C',
      hint: 'Kepekatan rasa ditentukan oleh rasio (hubungan perkalian), bukan selisih! Samakan jumlah salah satu bahan pembanding di kedua adonan memakai rasio ekuivalen, lalu bandingkan bahan pasangannya.',
      stepByStepSolution: [
        'Kepekatan rasa ditentukan oleh rasio (hubungan perkalian/multiplikatif), bukan selisih (aditif).',
        'Kalikan rasio Adonan A (2 : 1) dengan 4 sehingga menjadi 8 : 4 (8 sendok gula untuk 4 gelas santan).',
        'Bandingkan dengan Adonan B yang hanya memakai 5 sendok gula untuk 4 gelas santan (5 : 4).',
        'Karena 8 > 5 pada volume santan yang sama, Adonan A lebih manis/pekat.',
      ],
    },
    {
      id: 'L1_Q7',
      levelId: 'level1',
      subTopic: 'konsep_rasio',
      bloom: 'C4',
      sourceTag: 'adaptasi_buku',
      sourceNote: 'Konsep Rasio: Dampak Penambahan Bilangan Sama pada Dua Besaran',
      prompt:
        'Sebuah nampan berisi 4 potong pisang raja dan 6 potong nangka (rasio 2 : 3). Jika kamu menambahkan masing-masing 2 potong pisang raja dan 2 potong nangka ke nampan itu, apakah rasionya tetap sama?',
      options: [
        {
          id: 'A',
          label: 'Tetap sama 2 : 3 karena kedua bahan ditambah jumlah yang sama.',
        },
        {
          id: 'B',
          label: 'Berubah menjadi 3 : 4 karena 6 : 8 tidak ekuivalen dengan 2 : 3.',
        },
        {
          id: 'C',
          label: 'Berubah menjadi 4 : 6 karena hanya bertambah dua.',
        },
        {
          id: 'D',
          label: 'Tetap sama selama selisihnya masih 2 potong.',
        },
      ],
      correctOptionId: 'B',
      hint: 'Hitung jumlah baru masing-masing bahan setelah ditambah, lalu sederhanakan rasio yang baru terbentuk dan bandingkan dengan rasio awalnya!',
      stepByStepSolution: [
        'Jumlah baru pisang raja = 4 + 2 = 6 potong.',
        'Jumlah baru nangka = 6 + 2 = 8 potong.',
        'Rasio baru = 6 : 8, disederhanakan (dibagi 2) menjadi 3 : 4.',
        'Jadi menambahkan bilangan yang sama pada kedua besaran MENGUBAH rasio.',
      ],
    },
    {
      id: 'L1_Q8',
      levelId: 'level1',
      subTopic: 'konsep_rasio',
      bloom: 'C4',
      sourceTag: 'adaptasi_buku',
      sourceNote: 'Konsep Rasio: Membandingkan Rasio Campuran Dapur',
      prompt:
        'Resep standar Kakek memiliki rasio takaran tepung : santan sebesar 1 : 2. Hari ini asisten dapur mencampur 31 sendok tepung dengan 60 sendok santan. Bagaimana kondisi adonan hari ini dibanding resep standar?',
      options: [
        {
          id: 'A',
          label:
            'Lebih kental (kelebihan tepung) karena untuk 60 sendok santan seharusnya butuh 30 sendok tepung, bukan 31.',
        },
        {
          id: 'B',
          label:
            'Lebih encer karena 31 sendok tepung masih terlalu sedikit untuk 60 sendok santan.',
        },
        {
          id: 'C',
          label: 'Sama persis dengan standar Kakek karena 31 mendekati 30.',
        },
        {
          id: 'D',
          label: 'Rasio tepung lebih kecil daripada rasio standar 1 : 2.',
        },
      ],
      correctOptionId: 'A',
      hint: 'Gunakan rasio ekuivalen dari resep standar untuk mencari banyak tepung yang seharusnya dipakai sesuai jumlah santan yang dituang, lalu bandingkan apakah adonan kelebihan atau kekurangan tepung!',
      stepByStepSolution: [
        'Pada rasio standar 1 : 2, jika santan 60 sendok (dikali 30), maka tepung seharusnya 1 × 30 = 30 sendok.',
        'Asisten memakai 31 sendok tepung untuk 60 sendok santan (31/60 > 30/60 = 1/2).',
        'Karena tepung lebih banyak dari seharusnya, adonan menjadi lebih kental.',
      ],
    },
  ],

  level2: [
    {
      id: 'L2_Q1',
      levelId: 'level2',
      subTopic: 'skala',
      bloom: 'C1',
      sourceTag: 'adaptasi_buku',
      sourceNote: 'Adaptasi Subbab B: Ukuran Foto Proporsional (Hal. 100–102)',
      prompt:
        'Kartu menu Soto Lamongan milik Kakek berukuran lebar 8 cm dan tinggi 12 cm. Kamu ingin mencetak poster promosi yang proporsional (tidak gepeng atau memanjang). Ukuran mana yang proporsional dengan kartu menu tersebut?',
      options: [
        { id: 'A', label: 'Lebar 10 cm dan tinggi 14 cm' },
        { id: 'B', label: 'Lebar 12 cm dan tinggi 18 cm' },
        { id: 'C', label: 'Lebar 12 cm dan tinggi 16 cm' },
        { id: 'D', label: 'Lebar 16 cm dan tinggi 20 cm' },
      ],
      correctOptionId: 'B',
      hint: 'Sederhanakan rasio lebar terhadap tinggi kartu menu awal menjadi bentuk paling sederhana, lalu periksa pilihan ukuran mana yang menghasilkan rasio ekuivalen yang sama!',
      stepByStepSolution: [
        'Rasio awal kartu menu: lebar : tinggi = 8 : 12 = 2 : 3.',
        'Periksa opsi B: 12 : 18 = (12 ÷ 6) : (18 ÷ 6) = 2 : 3 (atau dikali faktor skala 1,5).',
        'Karena rasio 12 : 18 ekuivalen dengan 8 : 12, ukuran 12 cm × 18 cm proporsional.',
      ],
    },
    {
      id: 'L2_Q2',
      levelId: 'level2',
      subTopic: 'skala',
      bloom: 'C2',
      sourceTag: 'konteks_kuliner',
      sourceNote: 'Konsep Skala Peta Jawa Timur (Hal. 107–109)',
      prompt:
        'Pada peta wisata kuliner Jawa Timur tertera skala 1 : 500.000. Apa arti penulisan skala tersebut?',
      options: [
        {
          id: 'A',
          label: '1 meter pada peta mewakili 500.000 kilometer jarak sebenarnya.',
        },
        {
          id: 'B',
          label: '1 cm pada peta mewakili 500.000 cm (atau 5 km) jarak sebenarnya.',
        },
        {
          id: 'C',
          label: '1 cm pada peta mewakili 50 km jarak sebenarnya.',
        },
        {
          id: 'D',
          label: 'Jarak sebenarnya dikurangi 500.000 cm dari jarak peta.',
        },
      ],
      correctOptionId: 'B',
      hint: 'Skala peta menggunakan satuan sentimeter (cm). Ingat: 1 km = 100.000 cm.',
      stepByStepSolution: [
        'Skala 1 : 500.000 artinya setiap 1 cm pada peta mewakili 500.000 cm jarak sebenarnya.',
        'Karena 1 km = 100.000 cm, maka 500.000 cm = 500.000 ÷ 100.000 = 5 km.',
      ],
    },
    {
      id: 'L2_Q3',
      levelId: 'level2',
      subTopic: 'skala',
      bloom: 'C3',
      sourceTag: 'konteks_kuliner',
      sourceNote: 'Penerapan Peta Perjalanan Bojonegoro – Lamongan',
      prompt:
        'Untuk membeli kerupuk udang koya dari Bojonegoro ke Lamongan, kamu mengukur jarak kedua kota pada peta berskala 1 : 500.000 adalah 13 cm. Berapakah jarak sebenarnya?',
      visualAid: {
        type: 'scale_map',
        title: 'Pengukuran Rute Peta',
        scaleText: 'Skala 1 : 500.000 | Jarak di Peta = 13 cm',
      },
      options: [
        { id: 'A', label: '6,5 km' },
        { id: 'B', label: '50 km' },
        { id: 'C', label: '65 km' },
        { id: 'D', label: '650 km' },
      ],
      correctOptionId: 'C',
      hint: 'Kalikan jarak pada peta dengan bilangan penyebut skalanya untuk memperoleh jarak sebenarnya dalam sentimeter, lalu ubah satuan sentimeter menjadi kilometer!',
      stepByStepSolution: [
        'Jarak sebenarnya = Jarak peta × penyebut skala = 13 × 500.000 cm = 6.500.000 cm.',
        'Ubah ke kilometer: 6.500.000 ÷ 100.000 = 65 km.',
      ],
    },
    {
      id: 'L2_Q4',
      levelId: 'level2',
      subTopic: 'skala',
      bloom: 'C3',
      sourceTag: 'konteks_kuliner',
      sourceNote: 'Penerapan Peta Perjalanan Bojonegoro – Gresik',
      prompt:
        'Jarak sebenarnya dari rumah usaha di Bojonegoro menuju pemasok ikan bandeng di Gresik adalah 95 km. Pada peta berskala 1 : 500.000, berapa sentimeter jarak kedua daerah tersebut?',
      options: [
        { id: 'A', label: '19 cm' },
        { id: 'B', label: '9,5 cm' },
        { id: 'C', label: '47,5 cm' },
        { id: 'D', label: '190 cm' },
      ],
      correctOptionId: 'A',
      hint: 'Tentukan terlebih dahulu berapa kilometer jarak sebenarnya yang diwakili setiap 1 cm pada skala peta tersebut, lalu bagi jarak sebenarnya antar kota dengan nilai per 1 cm tersebut!',
      stepByStepSolution: [
        'Skala 1 : 500.000 berarti 1 cm mewakili 5 km.',
        'Jarak pada peta = 95 km ÷ 5 km/cm = 19 cm.',
      ],
    },
    {
      id: 'L2_Q5',
      levelId: 'level2',
      subTopic: 'skala',
      bloom: 'C3',
      sourceTag: 'adaptasi_buku',
      sourceNote: 'Skala & Proporsi: Cara 1 & Cara 2 Memperbesar Resep',
      prompt:
        'Dalam resep simulasi Soto Lamongan, 4 porsi membutuhkan 60 gram bubuk koya udang. Berapa gram bubuk koya yang diperlukan jika ada pesanan 24 porsi?',
      options: [
        { id: 'A', label: '240 gram' },
        { id: 'B', label: '300 gram' },
        { id: 'C', label: '360 gram' },
        { id: 'D', label: '420 gram' },
      ],
      correctOptionId: 'C',
      hint: 'Gunakan Cara 1 (tentukan berapa kali lipat target porsi dibanding resep dasar, lalu kalikan bahan) atau Cara 2 (hitung kebutuhan bahan untuk 1 porsi dahulu, lalu kalikan dengan target porsi)!',
      stepByStepSolution: [
        'Cara Pertama ("di antara"): Faktor pengali porsi = 24 ÷ 4 = 6. Maka koya = 60 × 6 = 360 gram.',
        'Cara Kedua ("di dalam"): Sederhanakan rasio 4 : 60 = 1 : 15 (15 g/porsi). Untuk 24 porsi = 24 × 15 = 360 gram.',
      ],
    },
    {
      id: 'L2_Q6',
      levelId: 'level2',
      subTopic: 'skala',
      bloom: 'C3',
      sourceTag: 'adaptasi_buku',
      sourceNote: 'Adaptasi Subbab B: Skala Denah Dapur/Rumah (Hal. 107)',
      prompt:
        'Denah dapur baru Warung Mbah Joyo digambar dengan skala 1 : 50. Jika panjang meja racik soto pada denah adalah 6 cm, berapa meter panjang meja racik sebenarnya?',
      options: [
        { id: 'A', label: '3 meter' },
        { id: 'B', label: '30 meter' },
        { id: 'C', label: '1,2 meter' },
        { id: 'D', label: '6 meter' },
      ],
      correctOptionId: 'A',
      hint: 'Kalikan panjang pada denah dengan bilangan penyebut skalanya untuk memperoleh panjang sebenarnya dalam sentimeter, lalu ubah ke satuan meter!',
      stepByStepSolution: [
        'Panjang sebenarnya = 6 cm × 50 = 300 cm.',
        'Ubah ke meter: 300 cm ÷ 100 = 3 meter.',
      ],
    },
    {
      id: 'L2_Q7',
      levelId: 'level2',
      subTopic: 'skala',
      bloom: 'C4',
      sourceTag: 'adaptasi_buku',
      sourceNote: 'Proporsi Dapur: Bahan Pembatas & Sisa Stok Bahan',
      prompt:
        'Satu porsi Soto Lamongan memerlukan 100 gram ayam suwir dan 300 ml kuah kaldu. Di dapur saat ini tersedia stok 800 gram ayam suwir dan 1.800 ml kuah kaldu. Berapa porsi maksimal yang dapat dibuat dan bahan apa yang tersisa?',
      visualAid: {
        type: 'table',
        title: 'Stok Dapur vs Kebutuhan Per Porsi',
        headers: ['Bahan', 'Kebutuhan 1 Porsi', 'Stok Tersedia'],
        rows: [
          ['Ayam suwir', '100 gram', '800 gram'],
          ['Kuah kaldu', '300 ml', '1.800 ml'],
        ],
      },
      options: [
        { id: 'A', label: '8 porsi maksimal, tidak ada bahan yang tersisa.' },
        { id: 'B', label: '6 porsi maksimal, kuah kaldu habis dan ayam suwir tersisa 200 gram.' },
        { id: 'C', label: '6 porsi maksimal, ayam suwir habis dan kuah kaldu tersisa 300 ml.' },
        { id: 'D', label: '7 porsi maksimal, ayam suwir tersisa 100 gram.' },
      ],
      correctOptionId: 'B',
      hint: 'Hitung berapa porsi maksimal dari masing-masing bahan. Bahan yang menghasilkan porsi lebih sedikit itulah batas maksimalnya!',
      stepByStepSolution: [
        'Kapasitas dari ayam suwir = 800 ÷ 100 = 8 porsi.',
        'Kapasitas dari kuah kaldu = 1.800 ÷ 300 = 6 porsi.',
        'Karena kuah kaldu hanya cukup untuk 6 porsi, maksimal hanya 6 porsi yang bisa dibuat.',
        'Ayam suwir yang terpakai = 6 × 100 = 600 gram, sehingga tersisa 800 - 600 = 200 gram.',
      ],
    },
    {
      id: 'L2_Q8',
      levelId: 'level2',
      subTopic: 'skala',
      bloom: 'C4',
      sourceTag: 'adaptasi_buku',
      sourceNote: 'Adaptasi Subbab B: Skala Garis pada Peta (Hal. 108)',
      prompt:
        'Pada peta jalur kuliner pantai utara terdapat skala garis di mana panjang ruas 2 cm tertulis mewakili 30 km. Jika jarak Tuban ke Surabaya pada peta itu adalah 7 cm, berapakah jarak sebenarnya?',
      options: [
        { id: 'A', label: '90 km' },
        { id: 'B', label: '105 km' },
        { id: 'C', label: '120 km' },
        { id: 'D', label: '210 km' },
      ],
      correctOptionId: 'B',
      hint: 'Cari terlebih dahulu berapa km yang diwakili oleh 1 cm pada skala garis tersebut!',
      stepByStepSolution: [
        '2 cm mewakili 30 km -> maka 1 cm mewakili 30 ÷ 2 = 15 km.',
        'Untuk jarak 7 cm pada peta: 7 × 15 km = 105 km.',
      ],
    },
  ],

  level3: [
    {
      id: 'L3_Q1',
      levelId: 'level3',
      subTopic: 'laju_perubahan_satuan',
      bloom: 'C1',
      sourceTag: 'adaptasi_buku',
      sourceNote: 'Adaptasi Subbab C: Pengertian Laju Perubahan Satuan (Hal. 112–113)',
      prompt:
        'Manakah di bawah ini yang merupakan contoh Laju Perubahan Satuan dalam pengelolaan usaha kuliner?',
      options: [
        {
          id: 'A',
          label: 'Perbandingan tepung beras dan tepung ketan 150 gram : 50 gram.',
        },
        {
          id: 'B',
          label: 'Harga daging rawon Rp120.000 per 1 kilogram (membandingkan dua satuan berbeda dengan satu besaran bernilai 1).',
        },
        {
          id: 'C',
          label: 'Selisih berat daging dan tulang adalah 400 gram.',
        },
        {
          id: 'D',
          label: 'Skala peta 1 : 500.000 dengan satuan yang sama-sama sentimeter.',
        },
      ],
      correctOptionId: 'B',
      hint: 'Laju perubahan satuan membandingkan dua besaran dengan SATUAN BERBEDA dan salah satunya bernilai 1.',
      stepByStepSolution: [
        'Laju perubahan satuan adalah rasio yang melibatkan satuan berbeda (contoh: rupiah dan kilogram) dan dinyatakan per 1 satuan.',
        'Opsi A dan D melibatkan satuan sejenis (gram:gram dan cm:cm). Opsi C adalah selisih.',
      ],
    },
    {
      id: 'L3_Q2',
      levelId: 'level3',
      subTopic: 'laju_perubahan_satuan',
      bloom: 'C2',
      sourceTag: 'adaptasi_buku',
      sourceNote: 'Laju Satuan: Membandingkan Harga per Satuan Massa',
      prompt:
        'Untuk bumbu Rawon Surabaya, Pemasok A menjual 250 gram kluwek seharga Rp12.500, sedangkan Pemasok B menjual 400 gram kluwek seharga Rp18.000. Pemasok mana yang lebih hemat?',
      visualAid: {
        type: 'unit_comparison',
        title: 'Perbandingan Harga Kluwek',
        headers: ['Pemasok', 'Berat Kemasan', 'Harga Total'],
        rows: [
          ['Pemasok A', '250 gram', 'Rp12.500'],
          ['Pemasok B', '400 gram', 'Rp18.000'],
        ],
      },
      options: [
        {
          id: 'A',
          label: 'Pemasok A lebih hemat karena harga kemasannya lebih murah (Rp12.500).',
        },
        {
          id: 'B',
          label: 'Pemasok B lebih hemat karena harganya Rp45/gram, lebih murah daripada Rp50/gram.',
        },
        {
          id: 'C',
          label: 'Sama saja harganya jika dihitung per 100 gram.',
        },
        {
          id: 'D',
          label: 'Pemasok A lebih hemat karena harganya Rp40/gram.',
        },
      ],
      correctOptionId: 'B',
      hint: 'Jadikan beratnya sama-sama 1 gram (atau 100 gram) dengan membagi harga total dengan berat kemasannya!',
      stepByStepSolution: [
        'Pemasok A: Rp12.500 ÷ 250 gram = Rp50 per gram (atau Rp5.000 per 100 gram).',
        'Pemasok B: Rp18.000 ÷ 400 gram = Rp45 per gram (atau Rp4.500 per 100 gram).',
        'Karena Rp45 < Rp50, Pemasok B lebih hemat.',
      ],
    },
    {
      id: 'L3_Q3',
      levelId: 'level3',
      subTopic: 'laju_perubahan_satuan',
      bloom: 'C3',
      sourceTag: 'adaptasi_buku',
      sourceNote: 'Laju Satuan: Efisiensi Bahan Bakar Kendaraan Kurir',
      prompt:
        'Motor kurir A menempuh jarak 135 km ke Pasuruan menghabiskan 3 liter bensin. Motor kurir B menempuh 192 km menghabiskan 4 liter bensin. Motor manakah yang lebih irit bensin?',
      options: [
        {
          id: 'A',
          label: 'Motor A lebih irit karena hanya menghabiskan 3 liter bensin.',
        },
        {
          id: 'B',
          label: 'Motor B lebih irit karena menempuh 48 km/liter, sedangkan Motor A hanya 45 km/liter.',
        },
        {
          id: 'C',
          label: 'Motor A lebih irit karena menempuh 48 km/liter.',
        },
        {
          id: 'D',
          label: 'Keduanya sama irit karena selisih bensinnya 1 liter.',
        },
      ],
      correctOptionId: 'B',
      hint: 'Buat banyak bensinnya bernilai 1 liter (hitung jarak ÷ liter) untuk kedua motor!',
      stepByStepSolution: [
        'Efisiensi Motor A = 135 km ÷ 3 liter = 45 km per 1 liter.',
        'Efisiensi Motor B = 192 km ÷ 4 liter = 48 km per 1 liter.',
        'Motor B menempuh jarak lebih jauh untuk setiap 1 liter bensin, jadi Motor B lebih irit.',
      ],
    },
    {
      id: 'L3_Q4',
      levelId: 'level3',
      subTopic: 'laju_perubahan_satuan',
      bloom: 'C3',
      sourceTag: 'adaptasi_buku',
      sourceNote: 'Laju Satuan: Massa Jenis Bahan (gram/cm³)',
      prompt:
        'Dalam pengemasan minyak bumbu Rawon, satu wadah berisi 450 gram minyak goreng murni yang memiliki volume 500 cm³. Berapakah massa jenis minyak tersebut dalam gram/cm³?',
      options: [
        { id: 'A', label: '0,9 gram/cm³' },
        { id: 'B', label: '1,11 gram/cm³' },
        { id: 'C', label: '50 gram/cm³' },
        { id: 'D', label: '0,8 gram/cm³' },
      ],
      correctOptionId: 'A',
      hint: 'Massa jenis adalah perbandingan massa (gram) terhadap setiap 1 cm³ volume -> massa ÷ volume.',
      stepByStepSolution: [
        'Massa jenis = Massa ÷ Volume = 450 gram ÷ 500 cm³.',
        '450 ÷ 500 = 9/10 = 0,9 gram/cm³.',
      ],
    },
    {
      id: 'L3_Q5',
      levelId: 'level3',
      subTopic: 'laju_perubahan_satuan',
      bloom: 'C3',
      sourceTag: 'adaptasi_buku',
      sourceNote: 'Laju Satuan: Laju Produksi Dapur per Jam',
      prompt:
        'Dapur Kakek dapat mengemas 45 porsi Rawon dalam waktu 1,5 jam. Jika laju produksi dapur tetap sama, berapa porsi Rawon yang dapat diselesaikan dalam 4 jam?',
      options: [
        { id: 'A', label: '90 porsi' },
        { id: 'B', label: '105 porsi' },
        { id: 'C', label: '120 porsi' },
        { id: 'D', label: '135 porsi' },
      ],
      correctOptionId: 'C',
      hint: 'Cari terlebih dahulu laju produksi dapur untuk setiap 1 jam (banyak porsi dibagi lama waktu), lalu kalikan dengan total waktu yang ditanyakan!',
      stepByStepSolution: [
        'Laju produksi per 1 jam = 45 porsi ÷ 1,5 jam = 30 porsi/jam.',
        'Total produksi dalam 4 jam = 30 × 4 = 120 porsi.',
      ],
    },
    {
      id: 'L3_Q6',
      levelId: 'level3',
      subTopic: 'laju_perubahan_satuan',
      bloom: 'C3',
      sourceTag: 'konteks_kuliner',
      sourceNote: 'Konteks Kuliner: Belanja Kerupuk Udang Sidoarjo',
      prompt:
        'Tiga toko di Sidoarjo menjual kerupuk udang pelengkap Rawon:\n• Toko X: 200 g seharga Rp12.000\n• Toko Y: 500 g seharga Rp27.500\n• Toko Z: 1 kg seharga Rp58.000\nToko manakah yang menawarkan harga paling murah per gramnya?',
      options: [
        { id: 'A', label: 'Toko X (Rp60/gram)' },
        { id: 'B', label: 'Toko Y (Rp55/gram)' },
        { id: 'C', label: 'Toko Z (Rp58/gram)' },
        { id: 'D', label: 'Toko X dan Z sama murahnya' },
      ],
      correctOptionId: 'B',
      hint: 'Samakan terlebih dahulu seluruh satuan berat ke gram, lalu hitung harga per 1 gram pada masing-masing toko untuk menemukan yang paling murah!',
      stepByStepSolution: [
        'Toko X: Rp12.000 ÷ 200 g = Rp60/gram.',
        'Toko Y: Rp27.500 ÷ 500 g = Rp55/gram.',
        'Toko Z: 1 kg = 1.000 g -> Rp58.000 ÷ 1.000 g = Rp58/gram.',
        'Yang paling murah adalah Toko Y (Rp55/gram).',
      ],
    },
    {
      id: 'L3_Q7',
      levelId: 'level3',
      subTopic: 'laju_perubahan_satuan',
      bloom: 'C4',
      sourceTag: 'adaptasi_buku',
      sourceNote: 'Laju Satuan: Kepadatan Pelanggan per Luas Wilayah',
      prompt:
        'Untuk membuka gerai cabang Rawon, kamu membandingkan dua lokasi. Zona Pasar Lama luasnya 2 km² memiliki 180 calon pelanggan tetap. Zona Pusat Kota luasnya 5 km² memiliki 400 calon pelanggan tetap. Zona manakah yang kepadatan pelanggannya lebih tinggi per km²?',
      options: [
        {
          id: 'A',
          label: 'Zona Pusat Kota karena total pelanggannya 400 orang.',
        },
        {
          id: 'B',
          label: 'Zona Pasar Lama karena kepadatannya 90 pelanggan/km², lebih tinggi dari 80 pelanggan/km².',
        },
        {
          id: 'C',
          label: 'Keduanya sama padat karena perbandingannya sama.',
        },
        {
          id: 'D',
          label: 'Zona Pusat Kota karena 5 km² lebih luas daripada 2 km².',
        },
      ],
      correctOptionId: 'B',
      hint: 'Hitung jumlah pelanggan untuk setiap 1 km² luas wilayah di kedua zona!',
      stepByStepSolution: [
        'Kepadatan Zona Pasar Lama = 180 ÷ 2 = 90 pelanggan/km².',
        'Kepadatan Zona Pusat Kota = 400 ÷ 5 = 80 pelanggan/km².',
        'Zona Pasar Lama lebih padat (90 > 80 pelanggan per 1 km²).',
      ],
    },
    {
      id: 'L3_Q8',
      levelId: 'level3',
      subTopic: 'laju_perubahan_satuan',
      bloom: 'C4',
      sourceTag: 'konteks_kuliner',
      sourceNote: 'Konteks Kuliner: Kecepatan Pemanasan Kuah Rawon',
      prompt:
        'Kompor Panci A mendidihkan 18 liter kuah rawon dalam waktu 30 menit. Kompor Panci B mendidihkan 25 liter kuah rawon dalam waktu 50 menit. Kompor manakah yang laju pemanasannya lebih cepat per menit?',
      options: [
        {
          id: 'A',
          label: 'Kompor Panci A (0,6 liter/menit) lebih cepat daripada Kompor Panci B (0,5 liter/menit).',
        },
        {
          id: 'B',
          label: 'Kompor Panci B (0,5 liter/menit) lebih cepat karena volumenya 25 liter.',
        },
        {
          id: 'C',
          label: 'Kompor Panci A (1,67 liter/menit) lebih cepat.',
        },
        {
          id: 'D',
          label: 'Keduanya memiliki kecepatan yang sama.',
        },
      ],
      correctOptionId: 'A',
      hint: 'Hitung banyak liter kuah yang dididihkan per 1 menit (Volume ÷ Waktu)!',
      stepByStepSolution: [
        'Laju Kompor A = 18 liter ÷ 30 menit = 0,6 liter/menit.',
        'Laju Kompor B = 25 liter ÷ 50 menit = 0,5 liter/menit.',
        'Karena 0,6 > 0,5, Kompor Panci A lebih cepat.',
      ],
    },
  ],

  level4: [
    {
      id: 'L4_Q1',
      levelId: 'level4',
      subTopic: 'integrasi',
      bloom: 'C3',
      sourceTag: 'konteks_kuliner',
      sourceNote: 'Integrasi Konsep Rasio: Menu Pecel Madiun Festival',
      prompt:
        'Di Festival Kuliner Jawa Timur, bumbu Pecel Madiun dibuat dari 50% kacang tanah sangrai, 30% gula merah, dan 20% bumbu rempah. Berapakah rasio paling sederhana dari kacang tanah : gula merah : bumbu rempah?',
      options: [
        { id: 'A', label: '5 : 3 : 2' },
        { id: 'B', label: '10 : 6 : 4' },
        { id: 'C', label: '5 : 4 : 3' },
        { id: 'D', label: '15 : 9 : 5' },
      ],
      correctOptionId: 'A',
      hint: 'Tuliskan perbandingan ketiga persentase bahan tersebut, lalu bagi ketiganya dengan faktor persekutuan terbesar (FPB) agar diperoleh bentuk paling sederhana!',
      stepByStepSolution: [
        'Rasio awal dari persentase = 50 : 30 : 20.',
        'Bagi ketiga angka dengan 10 -> (50 ÷ 10) : (30 ÷ 10) : (20 ÷ 10) = 5 : 3 : 2.',
      ],
    },
    {
      id: 'L4_Q2',
      levelId: 'level4',
      subTopic: 'integrasi',
      bloom: 'C4',
      sourceTag: 'konteks_kuliner',
      sourceNote: 'Integrasi Skala Peta: Rute Bojonegoro – Nganjuk – Malang',
      prompt:
        'Mobil festival berangkat dari Bojonegoro ke Kota Nganjuk (14,4 cm di peta), lalu melanjutkan dari Nganjuk ke Kota Malang (21,6 cm di peta). Jika peta berskala 1 : 500.000 (1 cm = 5 km), berapa kilometer total jarak perjalanan tersebut?',
      options: [
        { id: 'A', label: '165 km' },
        { id: 'B', label: '180 km' },
        { id: 'C', label: '200 km' },
        { id: 'D', label: '360 km' },
      ],
      correctOptionId: 'B',
      hint: 'Jumlahkan terlebih dahulu seluruh jarak rute pada peta, lalu ubah menjadi jarak sebenarnya menggunakan arti skala peta (jarak tiap 1 cm)!',
      stepByStepSolution: [
        'Total jarak pada peta = 14,4 cm + 21,6 cm = 36 cm.',
        'Karena 1 cm = 5 km, total jarak sebenarnya = 36 × 5 km = 180 km.',
      ],
    },
    {
      id: 'L4_Q3',
      levelId: 'level4',
      subTopic: 'integrasi',
      bloom: 'C4',
      sourceTag: 'konteks_kuliner',
      sourceNote: 'Integrasi Laju Perubahan Satuan: Logistik & Produksi',
      prompt:
        'Untuk perjalanan 180 km tersebut, mobil katering memiliki efisiensi 15 km/liter dengan harga BBM Rp10.000/liter. Berapa liter BBM yang dibutuhkan dan berapa total biaya BBM-nya?',
      options: [
        { id: 'A', label: '12 liter dengan biaya Rp120.000' },
        { id: 'B', label: '15 liter dengan biaya Rp150.000' },
        { id: 'C', label: '18 liter dengan biaya Rp180.000' },
        { id: 'D', label: '10 liter dengan biaya Rp100.000' },
      ],
      correctOptionId: 'A',
      hint: 'Bagi total jarak tempuh perjalanan dengan efisiensi bahan bakar per liter untuk mencari banyak liter yang dibutuhkan, lalu kalikan dengan harga BBM per liter!',
      stepByStepSolution: [
        'Kebutuhan BBM = 180 km ÷ 15 km/liter = 12 liter.',
        'Total biaya BBM = 12 liter × Rp10.000/liter = Rp120.000.',
      ],
    },
    {
      id: 'L4_Q4',
      levelId: 'level4',
      subTopic: 'integrasi',
      bloom: 'C4',
      sourceTag: 'adaptasi_buku',
      sourceNote: 'Adaptasi Uji Kompetensi: Mengubah Kalimat Pecahan ke Rasio',
      prompt:
        'Dalam paket minuman festival Es Sinom, tertulis keterangan: "3/4 bagian dari seluruh minuman adalah rebusan kunyit, sisanya adalah air asam gula." Berapakah rasio rebusan kunyit terhadap air asam gula?',
      options: [
        { id: 'A', label: '3 : 4' },
        { id: 'B', label: '3 : 1' },
        { id: 'C', label: '4 : 3' },
        { id: 'D', label: '1 : 3' },
      ],
      correctOptionId: 'B',
      hint: 'Pecahan menunjukkan bagian terhadap keseluruhan bagian. Tentukan sisa bagian bahan lainnya dari keseluruhan bagian, lalu bandingkan kedua bagian tersebut sebagai rasio!',
      stepByStepSolution: [
        'Total campuran = 4 bagian. Rebusan kunyit = 3 bagian.',
        'Sisa air asam gula = 4 - 3 = 1 bagian.',
        'Jadi rasio rebusan kunyit : air asam gula = 3 : 1.',
      ],
    },
  ],
};

export const FINAL_EVAL_QUESTIONS: Question[] = [
  {
    id: 'FE_01',
    levelId: 'final_eval',
    subTopic: 'konsep_rasio',
    bloom: 'C1',
    sourceTag: 'adaptasi_buku',
    sourceNote: 'Konsep Dasar Subbab A',
    prompt:
      'Dalam satu besek berisi 12 kue tradisional khas Jawa Timur, terdapat 5 kue Wingko Babat dan 7 kue Pudak Gresik. Berapakah rasio kue Wingko Babat terhadap seluruh kue dalam besek dan terhadap kue Pudak secara berturut-turut?',
    options: [
      { id: 'A', label: '5 : 12 dan 5 : 7' },
      { id: 'B', label: '5 : 7 dan 7 : 12' },
      { id: 'C', label: '7 : 12 dan 5 : 7' },
      { id: 'D', label: '12 : 5 dan 7 : 5' },
    ],
    correctOptionId: 'A',
    hint: 'Urutan penyebutan menentukan urutan rasio: Wingko terhadap seluruh kue, lalu Wingko terhadap Pudak.',
    stepByStepSolution: [
      'Wingko Babat = 5, Pudak = 7, seluruh kue = 12.',
      'Rasio Wingko terhadap seluruh kue = 5 : 12.',
      'Rasio Wingko terhadap Pudak = 5 : 7.',
    ],
  },
  {
    id: 'FE_02',
    levelId: 'final_eval',
    subTopic: 'skala',
    bloom: 'C1',
    sourceTag: 'adaptasi_buku',
    sourceNote: 'Konsep Dasar Subbab B',
    prompt:
      'Jika peta wisata kuliner memiliki skala 1 : 250.000, berapa kilometer jarak sebenarnya yang diwakili oleh 1 cm pada peta tersebut?',
    options: [
      { id: 'A', label: '0,25 km' },
      { id: 'B', label: '2,5 km' },
      { id: 'C', label: '25 km' },
      { id: 'D', label: '250 km' },
    ],
    correctOptionId: 'B',
    hint: 'Ubah satuan sentimeter pada penyebut skala peta menjadi kilometer dengan memperhatikan kesetaraan 1 km terhadap cm.',
    stepByStepSolution: [
      '1 cm di peta mewakili 250.000 cm.',
      '250.000 cm ÷ 100.000 = 2,5 km.',
    ],
  },
  {
    id: 'FE_03',
    levelId: 'final_eval',
    subTopic: 'konsep_rasio',
    bloom: 'C2',
    sourceTag: 'konteks_kuliner',
    sourceNote: 'Persentase ke Rasio — Bumbu Pecel Madiun',
    prompt:
      'Kemasan sambal pecel Madiun tertulis komposisi 65% kacang tanah dan 35% gula-rempah. Nyatakan perbandingan kacang tanah terhadap gula-rempah dalam bentuk rasio paling sederhana!',
    options: [
      { id: 'A', label: '13 : 7' },
      { id: 'B', label: '7 : 13' },
      { id: 'C', label: '65 : 100' },
      { id: 'D', label: '13 : 20' },
    ],
    correctOptionId: 'A',
    hint: 'Bandingkan kedua angka persentase tersebut, lalu sederhanakan dengan membagi keduanya oleh FPB yang sama!',
    stepByStepSolution: [
      'Rasio = 65 : 35.',
      'Bagi keduanya dengan 5 -> (65 ÷ 5) : (35 ÷ 5) = 13 : 7.',
    ],
  },
  {
    id: 'FE_04',
    levelId: 'final_eval',
    subTopic: 'laju_perubahan_satuan',
    bloom: 'C2',
    sourceTag: 'konteks_kuliner',
    sourceNote: 'Membuat Salah Satu Besaran Bernilai 1',
    prompt:
      'Ibu menuangkan 600 ml adonan santan secara merata ke dalam 3 loyang Kue Lumpur Sidoarjo. Berapakah laju volume adonan per 1 loyang?',
    options: [
      { id: 'A', label: '150 ml/loyang' },
      { id: 'B', label: '200 ml/loyang' },
      { id: 'C', label: '300 ml/loyang' },
      { id: 'D', label: '1.800 ml/loyang' },
    ],
    correctOptionId: 'B',
    hint: 'Buat jumlah loyangnya bernilai 1 satuan dengan membagi total volume adonan oleh banyak loyang yang tersedia.',
    stepByStepSolution: [
      'Volume per 1 loyang = 600 ml ÷ 3 loyang = 200 ml/loyang.',
    ],
  },
  {
    id: 'FE_05',
    levelId: 'final_eval',
    subTopic: 'skala',
    bloom: 'C2',
    sourceTag: 'adaptasi_buku',
    sourceNote: 'Rasio Ekuivalen & Gambar Proporsional',
    prompt:
      'Stiker kemasan Ledre berukuran 6 cm × 9 cm akan diperbesar menjadi spanduk yang proporsional. Ukuran spanduk mana yang sebangun/proporsional dengan stiker awal?',
    options: [
      { id: 'A', label: '10 cm × 15 cm' },
      { id: 'B', label: '12 cm × 15 cm' },
      { id: 'C', label: '8 cm × 14 cm' },
      { id: 'D', label: '18 cm × 24 cm' },
    ],
    correctOptionId: 'A',
    hint: 'Sederhanakan rasio lebar dan panjang ukuran awal ke bentuk terkecil, lalu periksa pilihan yang menghasilkan rasio sederhana yang sama!',
    stepByStepSolution: [
      'Rasio awal = 6 : 9 = 2 : 3.',
      'Pada opsi A, 10 : 15 dibagi 5 = 2 : 3 (ekuivalen).',
    ],
  },
  {
    id: 'FE_06',
    levelId: 'final_eval',
    subTopic: 'konsep_rasio',
    bloom: 'C3',
    sourceTag: 'konteks_kuliner',
    sourceNote: 'Penyamaan Satuan pada Rasio',
    prompt:
      'Untuk kuah semur pelengkap Nasi Krawu Gresik dipakai 1,5 liter kaldu dan 300 ml kecap manis. Berapakah rasio paling sederhana kaldu terhadap kecap manis?',
    options: [
      { id: 'A', label: '1 : 200' },
      { id: 'B', label: '5 : 1' },
      { id: 'C', label: '1 : 5' },
      { id: 'D', label: '15 : 30' },
    ],
    correctOptionId: 'B',
    hint: 'Samakan satuan kedua cairan ke mililiter terlebih dahulu sebelum menulis dan menyederhanakan perbandingannya!',
    stepByStepSolution: [
      '1,5 liter = 1.500 ml.',
      'Rasio = 1.500 : 300 = 5 : 1 (dibagi 300).',
    ],
  },
  {
    id: 'FE_07',
    levelId: 'final_eval',
    subTopic: 'skala',
    bloom: 'C3',
    sourceTag: 'konteks_kuliner',
    sourceNote: 'Menghitung Jarak Peta dari Jarak Sebenarnya',
    prompt:
      'Jarak sebenarnya dari Kab. Bojonegoro menuju Kota Madiun adalah 86 km. Jika digambar pada peta ber-skala 1 : 500.000, berapa cm jarak kedua kota di peta?',
    options: [
      { id: 'A', label: '16,2 cm' },
      { id: 'B', label: '17,2 cm' },
      { id: 'C', label: '18,2 cm' },
      { id: 'D', label: '43 cm' },
    ],
    correctOptionId: 'B',
    hint: 'Tentukan dulu berapa kilometer jarak sebenarnya untuk setiap 1 cm pada peta sesuai skala, lalu bagi jarak sebenarnya dengan nilai tersebut!',
    stepByStepSolution: [
      '1 cm di peta mewakili 500.000 cm = 5 km.',
      'Jarak peta = 86 ÷ 5 = 17,2 cm.',
    ],
  },
  {
    id: 'FE_08',
    levelId: 'final_eval',
    subTopic: 'skala',
    bloom: 'C3',
    sourceTag: 'adaptasi_buku',
    sourceNote: 'Penyelesaian Proporsi Resep (Cara 1 / Cara 2)',
    prompt:
      'Untuk membuat 5 porsi Bakso Malang dibutuhkan 350 gram daging sapi giling. Berapa gram daging sapi giling yang dibutuhkan untuk membuat 18 porsi?',
    options: [
      { id: 'A', label: '1.050 gram' },
      { id: 'B', label: '1.260 gram' },
      { id: 'C', label: '1.400 gram' },
      { id: 'D', label: '1.500 gram' },
    ],
    correctOptionId: 'B',
    hint: 'Hitung kebutuhan bahan untuk 1 porsi terlebih dahulu (atau gunakan faktor pengali porsi), lalu kalikan dengan jumlah porsi yang dipesan!',
    stepByStepSolution: [
      'Cara Kedua ("di dalam"): 5 : 350 = 1 : 70 (artinya 70 gram per porsi).',
      'Untuk 18 porsi = 18 × 70 = 1.260 gram.',
    ],
  },
  {
    id: 'FE_09',
    levelId: 'final_eval',
    subTopic: 'laju_perubahan_satuan',
    bloom: 'C3',
    sourceTag: 'konteks_kuliner',
    sourceNote: 'Efisiensi BBM Mobil Pengantar',
    prompt:
      'Mobil boks pengiriman kue menempuh 288 km dengan 24 liter BBM. Jika jarak pulang-pergi Bojonegoro–Malang adalah 324 km, berapa liter BBM yang dibutuhkan?',
    options: [
      { id: 'A', label: '24 liter' },
      { id: 'B', label: '27 liter' },
      { id: 'C', label: '30 liter' },
      { id: 'D', label: '32 liter' },
    ],
    correctOptionId: 'B',
    hint: 'Cari laju efisiensi BBM kendaraan per 1 liter terlebih dahulu, lalu bagi total jarak perjalanan dengan efisiensi tersebut!',
    stepByStepSolution: [
      'Efisiensi mobil = 288 km ÷ 24 liter = 12 km/liter.',
      'BBM untuk 324 km = 324 km ÷ 12 km/liter = 27 liter.',
    ],
  },
  {
    id: 'FE_10',
    levelId: 'final_eval',
    subTopic: 'konsep_rasio',
    bloom: 'C4',
    sourceTag: 'adaptasi_buku',
    sourceNote: 'Adaptasi Uji Kompetensi No. 1c: Perubahan Rasio Setelah Pengurangan & Penambahan',
    prompt:
      'Tersedia 600 ml campuran Dawet Jabung Ponorogo dengan rasio santan : sirup gula merah = 2 : 1 (400 ml santan dan 200 ml sirup). Setelah 100 ml santan dipakai dan ditambah 50 ml sirup baru, berapakah rasio santan terhadap sirup sekarang?',
    options: [
      { id: 'A', label: '2 : 1' },
      { id: 'B', label: '6 : 5' },
      { id: 'C', label: '3 : 2' },
      { id: 'D', label: '4 : 3' },
    ],
    correctOptionId: 'B',
    hint: 'Hitung sisa volume bahan pertama setelah dikurangi dan jumlah baru bahan kedua setelah ditambah, lalu sederhanakan rasio keduanya!',
    stepByStepSolution: [
      'Santan tersisa = 400 - 100 = 300 ml.',
      'Sirup gula merah baru = 200 + 50 = 250 ml.',
      'Rasio baru = 300 : 250, dibagi 50 menjadi 6 : 5.',
    ],
  },
  {
    id: 'FE_11',
    levelId: 'final_eval',
    subTopic: 'konsep_rasio',
    bloom: 'C4',
    sourceTag: 'adaptasi_buku',
    sourceNote: 'Adaptasi Uji Kompetensi No. 5: Membandingkan Dua Rasio Berselisih Sama',
    prompt:
      'Dua resep bumbu Rujak Cingur Surabaya membandingkan sendok petis terhadap sendok air asam: Resep I = 3 : 4 dan Resep II = 4 : 5. Meski selisih angkanya sama-sama 1, resep manakah yang rasa petisnya lebih kuat (pekat)?',
    options: [
      { id: 'A', label: 'Sama kuatnya karena selisihnya sama-sama 1.' },
      { id: 'B', label: 'Resep I lebih kuat karena 3 : 4 angkanya lebih kecil.' },
      {
        id: 'C',
        label: 'Resep II lebih kuat karena 4 : 5 = 16 : 20, lebih besar daripada 3 : 4 = 15 : 20.',
      },
      { id: 'D', label: 'Tidak dapat dibandingkan.' },
    ],
    correctOptionId: 'C',
    hint: 'Gunakan rasio ekuivalen untuk menyamakan jumlah air asam pada kedua resep ke kelipatan persekutuan yang sama, lalu bandingkan banyaknya petis!',
    stepByStepSolution: [
      'Samakan suku air asam menjadi 20: Resep I (3 : 4) × 5 = 15 : 20.',
      'Resep II (4 : 5) × 4 = 16 : 20.',
      'Untuk 20 sendok air asam, Resep II memakai 16 sendok petis (> 15), sehingga Resep II lebih pekat.',
    ],
  },
  {
    id: 'FE_12',
    levelId: 'final_eval',
    subTopic: 'skala',
    bloom: 'C4',
    sourceTag: 'adaptasi_buku',
    sourceNote: 'Proporsi Resep dengan Bahan Pembatas',
    prompt:
      'Satu porsi Tahu Tek Surabaya memakai 150 gram tahu goreng dan 45 gram bumbu kacang-petis. Di dapur tersedia 1,8 kg tahu dan 450 gram bumbu. Berapa porsi maksimal yang bisa disajikan dan berapa sisa bahan yang ada?',
    options: [
      { id: 'A', label: '12 porsi maksimal, tidak ada sisa.' },
      { id: 'B', label: '10 porsi maksimal, tersisa 300 gram tahu.' },
      { id: 'C', label: '10 porsi maksimal, tersisa 150 gram bumbu.' },
      { id: 'D', label: '11 porsi maksimal, tersisa 150 gram tahu.' },
    ],
    correctOptionId: 'B',
    hint: 'Samakan satuan berat menjadi gram terlebih dahulu, lalu hitung berapa porsi yang bisa dibuat dari masing-masing bahan untuk menentukan bahan pembatas!',
    stepByStepSolution: [
      '1,8 kg = 1.800 gram tahu -> cukup untuk 1.800 ÷ 150 = 12 porsi.',
      '450 gram bumbu -> cukup untuk 450 ÷ 45 = 10 porsi.',
      'Batas maksimal adalah 10 porsi. Tahu terpakai = 10 × 150 = 1.500 g, tersisa 1.800 - 1.500 = 300 gram.',
    ],
  },
  {
    id: 'FE_13',
    levelId: 'final_eval',
    subTopic: 'laju_perubahan_satuan',
    bloom: 'C4',
    sourceTag: 'adaptasi_buku',
    sourceNote: 'Laju Satuan: Membandingkan Massa Jenis Bahan',
    prompt:
      'Botol Sirup Apel Batu bermassa 600 gram mengisi penuh botol 500 cm³. Sementara botol Madu Hutan Banyuwangi bermassa 700 gram juga mengisi penuh botol 500 cm³. Berapa selisih massa jenis kedua cairan tersebut?',
    options: [
      { id: 'A', label: 'Madu lebih besar 0,2 gram/cm³ daripada Sirup Apel' },
      { id: 'B', label: 'Sirup Apel lebih besar 0,2 gram/cm³ daripada Madu' },
      { id: 'C', label: 'Madu lebih besar 100 gram/cm³ daripada Sirup Apel' },
      { id: 'D', label: 'Keduanya sama karena volumenya sama-sama 500 cm³' },
    ],
    correctOptionId: 'A',
    hint: 'Hitung massa jenis (gram ÷ cm³) masing-masing, lalu cari selisihnya!',
    stepByStepSolution: [
      'Massa jenis Sirup Apel = 600 ÷ 500 = 1,2 gram/cm³.',
      'Massa jenis Madu Hutan = 700 ÷ 500 = 1,4 gram/cm³.',
      'Selisih = 1,4 - 1,2 = 0,2 gram/cm³ (Madu lebih besar).',
    ],
  },
  {
    id: 'FE_14',
    levelId: 'final_eval',
    subTopic: 'laju_perubahan_satuan',
    bloom: 'C5',
    sourceTag: 'konteks_kuliner',
    sourceNote: 'Evaluasi Keputusan Belanja Pemasok (C5)',
    prompt:
      'Untuk produksi Wingko Babat sebanyak tepat 40 kg tepung ketan, kamu menilai dua pemasok:\n• Pemasok P menjual karung 10 kg seharga Rp145.000/karung.\n• Pemasok Q menjual karung 8 kg seharga Rp112.000/karung.\nManakah keputusan terbaik beserta alasan matematisnya?',
    options: [
      {
        id: 'A',
        label: 'Pilih Pemasok P karena hanya perlu membeli 4 karung, lebih sedikit jumlah karungnya.',
      },
      {
        id: 'B',
        label:
          'Pilih Pemasok Q (5 karung) karena laju harganya Rp14.000/kg (lebih murah Rp500/kg dibanding Pemasok P Rp14.500/kg), menghemat Rp20.000.',
      },
      {
        id: 'C',
        label:
          'Pilih Pemasok P karena Rp145.000 untuk 10 kg sama dengan Rp14.000/kg.',
      },
      {
        id: 'D',
        label: 'Kedua pemasok menghasilkan total biaya yang sama untuk 40 kg.',
      },
    ],
    correctOptionId: 'B',
    hint: 'Bandingkan harga per 1 kg kedua pemasok, lalu hitung total biaya untuk 40 kg!',
    stepByStepSolution: [
      'Pemasok P: Rp145.000 ÷ 10 kg = Rp14.500/kg. Total 40 kg (4 karung) = Rp580.000.',
      'Pemasok Q: Rp112.000 ÷ 8 kg = Rp14.000/kg. Total 40 kg (5 karung) = Rp560.000.',
      'Jadi Pemasok Q lebih hemat Rp500/kg dan menghemat Rp20.000 total biaya.',
    ],
  },
  {
    id: 'FE_15',
    levelId: 'final_eval',
    subTopic: 'integrasi',
    bloom: 'C5',
    sourceTag: 'konteks_kuliner',
    sourceNote: 'Evaluasi Kelayakan Rencana Terpadu Festival (C5)',
    prompt:
      'Tim kuliner harus mengirim 150 kotak Ledre ke acara festival di Kota Malang pukul 14.00. Laju produksi dapur adalah 30 kotak/jam. Jarak Bojonegoro–Malang di peta berskala 1 : 500.000 adalah 31,6 cm, dan mobil melaju rata-rata 50 km/jam. Jika tim baru mulai memasak pukul 07.00, apakah jadwal tersebut layak?',
    options: [
      {
        id: 'A',
        label: 'Layak, karena memasak selesai pukul 11.00 dan perjalanan hanya 2 jam.',
      },
      {
        id: 'B',
        label:
          'Tidak layak! Memasak butuh 5 jam (selesai 12.00), jarak sebenarnya 158 km butuh ~3 jam 10 menit perjalanan sehingga tiba pukul 15.10 (terlambat 1 jam 10 menit).',
      },
      {
        id: 'C',
        label:
          'Layak, karena jarak sebenarnya hanya 31,6 km sehingga bisa tiba sebelum pukul 13.00.',
      },
      {
        id: 'D',
        label:
          'Tidak layak karena jarak Bojonegoro–Malang lebih dari 300 km.',
      },
    ],
    correctOptionId: 'B',
    hint: 'Hitung lama waktu memasak dari laju produksi dapur, ubah jarak peta ke jarak sebenarnya menggunakan skala, lalu hitung lama perjalanan dari kecepatan rata-rata mobil untuk mengecek jam tiba!',
    stepByStepSolution: [
      'Waktu produksi = 150 kotak ÷ 30 kotak/jam = 5 jam -> selesai pukul 07.00 + 5 jam = 12.00.',
      'Jarak sebenarnya = 31,6 cm × 5 km/cm = 158 km.',
      'Waktu tempuh = 158 km ÷ 50 km/jam = 3,16 jam (sekitar 3 jam 10 menit).',
      'Waktu tiba = 12.00 + 3 jam 10 menit = 15.10 -> terlambat 1 jam 10 menit dari pukul 14.00, sehingga rencana TIDAK layak dan harus dimajukan.',
    ],
  },
];
