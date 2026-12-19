export interface DiaryParagraph {
  javanese: string;
  indonesian: string;
}

export interface DiaryMathBlock {
  title: string;
  subTopicLabel: string;
  body: string[];
  formulaBox?: string;
  textbookExample?: {
    label: string;
    problem: string;
    solutionSteps: string[];
  };
  culinaryExample: {
    label: string;
    problem: string;
    solutionSteps: string[];
    simulationNote?: string;
  };
}

export interface DiarySection {
  id: string;
  tabTitle: string;
  fullTitle: string;
  unlockRequirement: string;
  kakekGreeting: DiaryParagraph[];
  mathContent?: DiaryMathBlock;
  recipeCards?: {
    dishName: string;
    origin: string;
    simulationNote: string;
    ingredients: { name: string; amount: string }[];
    ratioSummary: string;
  }[];
  travelRoutes?: {
    from: string;
    to: string;
    realDistanceKm: number;
    mapScale: string;
    mapDistanceCm: string;
    culinaryPurpose: string;
  }[];
  businessTips?: {
    title: string;
    javaneseAdvice: string;
    indonesianAdvice: string;
    mathRule: string;
  }[];
  knowledgeCollection?: {
    term: string;
    definition: string;
    example: string;
  }[];
}

export const DIARY_SECTIONS: DiarySection[] = [
  {
    id: 'catatan_01',
    tabTitle: 'Catatan 01',
    fullTitle: 'Catatan 01 — Rahasia Resep Keluarga',
    unlockRequirement: 'Terbuka sejak awal perjalanan di Bojonegoro (Level 1)',
    kakekGreeting: [
      {
        javanese:
          'Putuku sing tak tresnani, yen kowe wis mbukak buku iki, tegese kowe wis siap nerusake pawon cilik ing Bojonegoro iki. Rahasia panganan sing enak kuwi dudu mung saka larange bahan, nanging saka pas lan seimbange takaran.',
        indonesian:
          'Cucuku tersayang, jika kamu sudah membuka buku ini, berarti kamu sudah siap meneruskan dapur kecil di Bojonegoro ini. Rahasia makanan yang lezat bukan hanya dari mahalnya bahan, melainkan dari pas dan seimbangnya takaran.',
      },
      {
        javanese:
          'Ojo kesusu nambah utawa ngurangi sak karepe dhewe, nak. Sinau dhisik babagan rasio supaya rasa ledre kita ajeg legi lan renyah saben dina.',
        indonesian:
          'Jangan terburu-buru menambah atau mengurangi sesukanya, Nak. Pelajari dahulu tentang rasio agar rasa ledre kita tetap manis dan renyah setiap hari.',
      },
    ],
    mathContent: {
      title: 'Konsep Rasio',
      subTopicLabel: 'Konsep Rasio',
      body: [
        '1. Perbedaan Pecahan dan Rasio: Pecahan menyatakan berapa banyak bagian dari keseluruhan (misalnya 3/10 bagian adonan). Sedangkan rasio merupakan perbandingan dua besaran (ukuran atau jumlah benda), ditulis a : b. Ingat: tanda titik dua (:) pada rasio BUKAN berarti pembagian!',
        '2. Bentuk Sederhana & Makna Rasio: Rasio sebaiknya ditulis dalam bentuk paling sederhana (bilangan bulat terkecil yang masih sebanding). Misalnya rasio 6 : 18 disederhanakan menjadi 1 : 3, artinya "untuk setiap 1 satuan bahan A terdapat 3 satuan bahan B".',
        '3. Persentase ke Rasio: Persen adalah salah satu bentuk pecahan per seratus. Jika adonan terdiri atas 60% tepung beras dan 40% tepung ketan, rasionya adalah 60 : 40 = 3 : 2.',
        '4. Perbandingan Multiplikatif (Rasio) vs Aditif (Selisih): Menambah jumlah yang sama pada kedua bahan akan MENGUBAH rasio! Kepekatan rasa manis atau gurih ditentukan oleh rasio (perkalian/pembagian), bukan selisihnya.',
        '5. Samakan Satuan Terlebih Dahulu: Sebelum membandingkan dua besaran dalam rasio, pastikan satuannya sama (misalnya sama-sama gram atau sama-sama mililiter).',
      ],
      formulaBox: 'Rasio dua besaran A dan B ditulis  a : b   (tanda : bukan pembagian)',
      textbookExample: {
        label: 'Contoh Dasar: Perbandingan Kepekatan Minuman Cokelat',
        problem:
          'Bandingkan kepekatan dua campuran berikut: 2 sendok cokelat berbanding 1 gelas susu (2 : 1) dengan 5 sendok cokelat berbanding 4 gelas susu (5 : 4). Walaupun selisihnya sama-sama 1, manakah yang lebih pekat?',
        solutionSteps: [
          'Samakan salah satu besaran menggunakan perkalian rasio: 2 : 1 ekuivalen dengan (2 × 4) : (1 × 4) = 8 : 4.',
          'Bandingkan 8 : 4 dengan 5 : 4. Untuk 4 gelas yang sama, 8 sendok lebih banyak daripada 5 sendok.',
          'Jadi rasio 2 : 1 lebih pekat daripada 5 : 4. Kepekatan ditentukan oleh rasio (multiplikatif), bukan selisih (aditif).',
        ],
      },
      culinaryExample: {
        label: 'Penerapan Kuliner Bojonegoro: Adonan Ledre Warung Mbah Joyo',
        problem:
          'Untuk 1 loyang kecil simulasi belajar Ledre Bojonegoro, Mbah Joyo memakai 120 gram tepung beras dan 80 gram gula pasir. Nyatakan rasio tepung beras terhadap gula pasir dalam bentuk paling sederhana serta maknanya!',
        simulationNote:
          'Catatan: Takaran gram pada contoh ini merupakan takaran simulasi pembelajaran matematika untuk memudahkan pemahaman rasio.',
        solutionSteps: [
          'Satuan kedua bahan sudah sama, yaitu gram: 120 : 80.',
          'Bagi kedua bilangan dengan FPB dari 120 dan 80, yaitu 40: (120 ÷ 40) : (80 ÷ 40) = 3 : 2.',
          'Artinya: Untuk setiap 3 gram tepung beras terdapat 2 gram gula pasir.',
        ],
      },
    },
  },
  {
    id: 'catatan_02',
    tabTitle: 'Catatan 02',
    fullTitle: 'Catatan 02 — Peta Perjalanan Kuliner',
    unlockRequirement: 'Terbuka saat memasuki Level 2 (Skala)',
    kakekGreeting: [
      {
        javanese:
          'Putuku, sawisé Ledre Bojonegoro dadi kondhang lan disenengi tangga teparo, akèh sedulur saka pesisir lor Jawa Timur sing mampir lan takon resep masakan kuah anget kanggo acara gedhé. Mbah Joyo banjur kelingan wektu enom biyèn tau sinau masak Soto Ayam Lamongan sing gurih karo kanca raket ing Lamongan.',
        indonesian:
          'Cucuku, setelah Ledre Bojonegoro semakin dikenal dan disukai banyak orang, banyak kerabat dari pesisir utara Jawa Timur singgah dan menanyakan hidangan berkuah hangat untuk jamuan besar. Mbah Joyo pun teringat masa muda dahulu saat belajar meracik Soto Ayam Lamongan yang gurih bersama sahabat karib Mbah Joyo di Lamongan.',
      },
      {
        javanese:
          'Amarga pesenan saiki ora mung ing Bojonegoro nanging uga tekan Lamongan, Tuban, lan Gresik, Mbah tansah nyiapake peta Jawa Timur lan ngitung ukuran porsi soto kanthi tliti supaya rasané tetep ajeg sedhep sanajan masak puluhan mangkok.',
        indonesian:
          'Karena pesanan kini datang tidak hanya dari Bojonegoro tetapi juga dari Lamongan, Tuban, dan Gresik, Mbah Joyo selalu menyiapkan peta Jawa Timur untuk mengukur jarak jalan dan menghitung perbandingan porsi soto dengan teliti agar rasanya tetap sedap meskipun memasak puluhan mangkuk.',
      },
    ],
    mathContent: {
      title: 'Skala Peta & Proporsi Resep',
      subTopicLabel: 'Skala & Proporsi',
      body: [
        '1. Trik Cepat Membaca Skala Peta: Skala 1 : 500.000 artinya 1 cm di peta = 500.000 cm jalan asli. Karena 1 km = 100.000 cm, cukup coret 5 angka nol (÷ 100.000) → jadi 1 cm di peta = 5 km sebenarnya!',
        '2. Memperbesar Foto atau Resep Secara Adil (Proporsi): Agar rasa Soto tidak berubah saat pesanan bertambah (misal dari 4 porsi jadi 12 porsi), kalikan SEMUA bahan dengan faktor pengali yang sama (12 ÷ 4 = 3 kali lipat).',
        '3. Dua Cara Mudah Menghitung Proporsi: Cara 1 (Kali Lipat Porsi): cari kelipatan porsinya lalu kalikan ke tiap bahan. Cara 2 (Cari 1 Porsi Dulu): bagi takaran resep untuk tahu kebutuhan 1 porsi, lalu kalikan ke jumlah pesanan.',
        '4. Bahan Pembatas Dapur: Jika ayam cukup untuk 8 porsi tapi kaldu hanya cukup untuk 6 porsi, maka porsi maksimal yang bisa dibuat adalah angka yang PALING KECIL (6 porsi), karena kuah kaldu habis duluan!',
      ],
      formulaBox: 'Skala 1 : 500.000  ➔  1 cm = 5 km   |   Jarak Asli = Jarak Peta (cm) × 5 km',
      textbookExample: {
        label: 'Contoh Sederhana: Memperbesar Kartu Menu',
        problem:
          'Kartu menu Soto berukuran lebar 12 cm dan tinggi 16 cm diperbesar agar tingginya menjadi 32 cm. Berapa lebarnya supaya gambar tidak gepeng?',
        solutionSteps: [
          'Cara 1 (Cari Kelipatan): Tinggi naik dari 16 cm menjadi 32 cm (dikali 2). Lebar ikut dikali 2 → 12 × 2 = 24 cm.',
          'Cara 2 (Sederhanakan): 12 : 16 = 3 : 4. Maka untuk tinggi 32 cm (4 × 8), lebarnya = 3 × 8 = 24 cm.',
        ],
      },
      culinaryExample: {
        label: 'Contoh Kuliner: Rute ke Gresik & Memperbesar Kuah Soto',
        problem:
          'Di peta berskala 1 : 500.000, jarak Bojonegoro–Gresik adalah 19 cm. Berapa km jarak aslinya? Lalu, jika 4 porsi soto memakai 1.200 ml kaldu, berapa ml untuk 12 porsi?',
        solutionSteps: [
          'Jarak sebenarnya = 19 cm × 5 km/cm = 95 km.',
          'Faktor pengali resep = 12 porsi ÷ 4 porsi = 3 kali lipat.',
          'Kaldu untuk 12 porsi = 1.200 ml × 3 = 3.600 ml (atau 1 porsi = 300 ml, sehingga 12 × 300 = 3.600 ml).',
        ],
      },
    },
  },
  {
    id: 'catatan_03',
    tabTitle: 'Catatan 03',
    fullTitle: 'Catatan 03 — Mengelola Usaha Kuliner',
    unlockRequirement: 'Terbuka saat memasuki Level 3 (Laju Perubahan Satuan)',
    kakekGreeting: [
      {
        javanese:
          'Nak, dodolan kuwi kudu pinter nimbang rega lan wektu. Ojo mung ndelok rega sak bungkus sing katon murah, nanging itungen regane saben sak gram utawa sak kilogram.',
        indonesian:
          'Nak, berjualan itu harus pintar menimbang harga dan waktu. Jangan hanya melihat harga satu bungkus yang tampak murah, tetapi hitunglah harganya untuk setiap satu gram atau satu kilogram.',
      },
      {
        javanese:
          'Mbah uga ngelingake: saben kirim pesenan menyang Surabaya utawa Pasuruan, pilihen kendaraan sing paling irit bensine lan itungen suwene masak ing pawon supaya pelanggan ora kecewa.',
        indonesian:
          'Mbah Joyo juga mengingatkan: setiap mengirim pesanan ke Surabaya atau Pasuruan, pilihlah kendaraan yang paling hemat bensinnya dan hitunglah lama memasak di dapur supaya pelanggan tidak kecewa.',
      },
    ],
    mathContent: {
      title: 'Laju Perubahan Satuan',
      subTopicLabel: 'Laju Perubahan Satuan',
      body: [
        '1. Pengertian Laju Perubahan Satuan: Rasio yang membandingkan dua besaran dengan SATUAN BERBEDA (misalnya rupiah per gram, kilometer per liter, gram per cm³, atau porsi per jam).',
        '2. Cara Membandingkan Laju Perubahan Satuan: Dengan membuat salah satu besaran bernilai 1, kedua rasio yang satuannya berbeda dapat dibandingkan secara adil.',
        '3. Penerapan dalam Usaha Sehari-hari: (a) Membandingkan harga per satuan berat; (b) Menghitung massa jenis (massa ÷ volume dalam g/cm³); (c) Kepadatan per luas wilayah; (d) Efisiensi bahan bakar kurir (km per 1 liter); (e) Kecepatan atau laju produksi dapur dalam satuan waktu (kg/jam atau porsi/jam).',
      ],
      formulaBox:
        'Buat salah satu besaran = 1   (contoh: Harga ÷ Berat = Rp/gram,  Jarak ÷ BBM = km/liter)',
      textbookExample: {
        label: 'Contoh Dasar: Membandingkan Harga Kemasan Berbeda',
        problem:
          'Kemasan A berisi 250 gram bubuk seharga Rp15.000, sedangkan kemasan B berisi 400 gram seharga Rp22.000. Mana yang lebih hemat?',
        solutionSteps: [
          'Buat berat bernilai 1 gram (atau 100 gram) agar adil dibandingkan.',
          'Kemasan A: Rp15.000 ÷ 250 g = Rp60 per gram (atau Rp6.000 per 100 g).',
          'Kemasan B: Rp22.000 ÷ 400 g = Rp55 per gram (atau Rp5.500 per 100 g).',
          'Karena Rp55 < Rp60, Kemasan B lebih hemat per satuannya!',
        ],
      },
      culinaryExample: {
        label: 'Penerapan Kuliner: Belanja Kluwek Rawon & Efisiensi Kurir',
        problem:
          'Toko Tani Pasuruan menjual kluwek 500 g seharga Rp24.000, sedangkan Pasar Gresik menjual 300 g seharga Rp15.600. Lalu motor kurir menempuh 120 km dengan 3 liter bensin. Mana kluwek lebih murah dan berapa efisiensi motor?',
        solutionSteps: [
          'Kluwek Toko Tani: Rp24.000 ÷ 500 g = Rp48 per gram (Rp4.800 per 100 g).',
          'Kluwek Pasar Gresik: Rp15.600 ÷ 300 g = Rp52 per gram (Rp5.200 per 100 g). Jadi Toko Tani lebih murah.',
          'Efisiensi motor (km per 1 liter): 120 km ÷ 3 liter = 40 km/liter.',
        ],
      },
    },
  },
  {
    id: 'resep_keluarga',
    tabTitle: 'Resep Keluarga',
    fullTitle: 'Resep Keluarga Warung Mbah Joyo',
    unlockRequirement: 'Terbuka setelah membaca surat terakhir Mbah Joyo',
    kakekGreeting: [
      {
        javanese:
          'Iki cathetan resep kulawarga sing wis diwarisake turun-temurun. Saben daerah ing Jawa Timur duwe ciri khas dhewe-dhewe. Jaganen keasliane lan itungen kanthi cermat.',
        indonesian:
          'Ini catatan resep keluarga yang sudah diwariskan turun-temurun. Setiap daerah di Jawa Timur memiliki ciri khas masing-masing. Jagalah keasliannya dan hitunglah dengan cermat.',
      },
    ],
    recipeCards: [
      {
        dishName: 'Ledre Pisang Raja (Simulasi 10 Gulung)',
        origin: 'Kab. Bojonegoro — Level 1',
        simulationNote:
          'Takaran simulasi pembelajaran untuk latihan Konsep Rasio (menggunakan bahan autentik Ledre Bojonegoro).',
        ingredients: [
          { name: 'Tepung beras', amount: '150 gram' },
          { name: 'Tepung tapioka', amount: '50 gram' },
          { name: 'Gula pasir', amount: '100 gram' },
          { name: 'Santan encer', amount: '250 ml' },
          { name: 'Pisang raja matang', amount: '200 gram' },
        ],
        ratioSummary:
          'Rasio tepung beras : tepung tapioka = 150 : 50 = 3 : 1. Rasio tepung beras : gula pasir = 150 : 100 = 3 : 2.',
      },
      {
        dishName: 'Soto Ayam Lamongan (Simulasi 4 Porsi)',
        origin: 'Kab. Lamongan — Level 2',
        simulationNote:
          'Takaran simulasi pembelajaran untuk latihan Skala & Proporsi Resep.',
        ingredients: [
          { name: 'Ayam kampung suwir', amount: '400 gram' },
          { name: 'Kaldu kuning rempah', amount: '1.200 ml' },
          { name: 'Bubuk koya udang-kerupuk', amount: '60 gram' },
          { name: 'Soun & kol iris', amount: '160 gram' },
        ],
        ratioSummary:
          'Per 1 porsi membutuhkan 100 g ayam, 300 ml kaldu, 15 g koya, dan 40 g soun-kol (faktor skala fleksibel sesuai pesanan).',
      },
      {
        dishName: 'Rawon Daging Khas Jawa Timur (Simulasi 6 Porsi)',
        origin: 'Surabaya / Pasuruan — Level 3',
        simulationNote:
          'Takaran simulasi pembelajaran untuk latihan Laju Perubahan Satuan & Pengadaan.',
        ingredients: [
          { name: 'Daging sapi sandung lamur', amount: '600 gram' },
          { name: 'Daging buah kluwek', amount: '90 gram' },
          { name: 'Kuah kaldu sapi', amount: '1.500 ml' },
          { name: 'Tauge pendek & telur asin', amount: '180 gram tauge + 3 butir telur' },
        ],
        ratioSummary:
          'Laju bahan per porsi: 100 g daging sapi, 15 g kluwek, 250 ml kuah kaldu, dan 30 g tauge pendek.',
      },
    ],
  },
  {
    id: 'peta_perjalanan',
    tabTitle: 'Peta Perjalanan',
    fullTitle: 'Catatan Rute & Peta Perjalanan Warung Mbah Joyo',
    unlockRequirement: 'Terbuka saat memasuki Level 2 (Skala)',
    kakekGreeting: [
      {
        javanese:
          'Saka Bojonegoro, Mbah Joyo wis tau ngubengi tlatah Jawa Timur wiwit Tuban nganti Banyuwangi, uga nyabrang menyang Madura. Kabeh jarak ing peta iki nganggo skala 1 : 500.000.',
        indonesian:
          'Dari Bojonegoro, Mbah Joyo pernah berkeliling wilayah Jawa Timur mulai Tuban hingga Banyuwangi, juga menyeberang ke Madura. Semua jarak pada peta ini memakai skala 1 : 500.000.',
      },
    ],
    travelRoutes: [
      {
        from: 'Kab. Bojonegoro (Warung Mbah Joyo)',
        to: 'Kab. Gresik',
        realDistanceKm: 95,
        mapScale: '1 : 500.000 (1 cm = 5 km)',
        mapDistanceCm: '19 cm',
        culinaryPurpose: 'Mengirim contoh kiriman bandeng & bumbu soto pesisir timur',
      },
      {
        from: 'Kab. Bojonegoro (Warung Mbah Joyo)',
        to: 'Kab. Tuban',
        realDistanceKm: 42,
        mapScale: '1 : 500.000 (1 cm = 5 km)',
        mapDistanceCm: '8,4 cm',
        culinaryPurpose: 'Mengambil jeruk nipis segar & hasil laut pesisir utara',
      },
      {
        from: 'Kab. Bojonegoro (Warung Mbah Joyo)',
        to: 'Kota Surabaya',
        realDistanceKm: 110,
        mapScale: '1 : 500.000 (1 cm = 5 km)',
        mapDistanceCm: '22 cm',
        culinaryPurpose: 'Mengirim pesanan besar Rawon & Rujak Cingur',
      },
      {
        from: 'Kab. Bojonegoro (Warung Mbah Joyo)',
        to: 'Kota Madiun',
        realDistanceKm: 86,
        mapScale: '1 : 500.000 (1 cm = 5 km)',
        mapDistanceCm: '17,2 cm',
        culinaryPurpose: 'Kolaborasi festival Nasi Pecel & Bluder',
      },
      {
        from: 'Kab. Bojonegoro (Warung Mbah Joyo)',
        to: 'Kota Malang',
        realDistanceKm: 158,
        mapScale: '1 : 500.000 (1 cm = 5 km)',
        mapDistanceCm: '31,6 cm',
        culinaryPurpose: 'Distribusi akbar Festival Kuliner Jawa Timur',
      },
    ],
  },
  {
    id: 'tips_usaha',
    tabTitle: 'Tips Usaha',
    fullTitle: 'Tips Cerdas Mengelola Usaha Kuliner',
    unlockRequirement: 'Terbuka saat memasuki Level 3 (Laju Perubahan Satuan)',
    kakekGreeting: [
      {
        javanese:
          'Dadi juragan kuliner kuwi ora mung kudu pinter masak, nanging uga kudu adil, jujur, lan ngerti itungan. Iki piwelinge Mbah Joyo supaya usahamu tansah berkah lan maju.',
        indonesian:
          'Menjadi pengusaha kuliner itu tidak hanya harus pintar memasak, tetapi juga harus adil, jujur, dan menguasai perhitungan. Ini nasihat Mbah Joyo agar usahamu selalu berkah dan maju.',
      },
    ],
    businessTips: [
      {
        title: '1. Bandingkan Harga per 1 Satuan Berat',
        javaneseAdvice:
          'Yen tuku bahan mentah, aja mung delok regane sak bungkus, bandhingna rega saben 100 gram utawa 1 kilogram.',
        indonesianAdvice:
          'Saat membeli bahan mentah, jangan hanya lihat harga satu bungkus, bandingkan harga setiap 100 gram atau 1 kilogram.',
        mathRule: 'Harga Satuan = Total Harga (Rp) ÷ Berat Kemasan (gram atau kg)',
      },
      {
        title: '2. Cek Efisiensi Kendaraan Pengantar',
        javaneseAdvice:
          'Pilih motor utawa mobil sing jarak tempuhe paling adoh kanggo saben 1 liter bensin.',
        indonesianAdvice:
          'Pilih motor atau mobil yang jarak tempuhnya paling jauh untuk setiap 1 liter bensin.',
        mathRule: 'Efisiensi BBM = Jarak Tempuh (km) ÷ Volume Bensin (liter)',
      },
      {
        title: '3. Hitung Laju Produksi Dapur',
        javaneseAdvice:
          'Cathet pira porsi sing bisa rampung ing sak jam supaya kowe isa njanjekake wektu kirim sing pas marang pelanggan.',
        indonesianAdvice:
          'Catat berapa porsi yang dapat selesai dalam satu jam agar kamu bisa menjanjikan waktu kirim yang tepat kepada pelanggan.',
        mathRule: 'Laju Produksi = Jumlah Porsi atau Massa ÷ Waktu Pengerjaan (jam)',
      },
    ],
  },
  {
    id: 'koleksi_pengetahuan',
    tabTitle: 'Koleksi Pengetahuan',
    fullTitle: 'Koleksi Pengetahuan Lengkap Bab 3: Rasio',
    unlockRequirement: 'Terbuka saat mencapai Level Akhir (Sang Ahli Kuliner)',
    kakekGreeting: [
      {
        javanese:
          'Sugeng, nak! Kowe wis ngliwati telung tataran utama. Saiki kabeh ngelmu babagan rasio, skala, lan laju perubahan satuan wis kumpul dadi siji ing kene kanggo sangumu ing tantangan pungkasan.',
        indonesian:
          'Selamat, Nak! Kamu sudah melewati tiga tahapan utama. Kini seluruh ilmu tentang rasio, skala, dan laju perubahan satuan telah terkumpul menjadi satu di sini sebagai bekalmu di tantangan terakhir.',
      },
    ],
    knowledgeCollection: [
      {
        term: 'Rasio (a : b)',
        definition:
          'Perbandingan dua besaran dengan satuan sejenis. Tanda titik dua (:) berarti berbanding, bukan pembagian.',
        example: '150 g tepung beras : 50 g tapioka = 3 : 1.',
      },
      {
        term: 'Pecahan vs Rasio',
        definition:
          'Pecahan membandingkan bagian terhadap keseluruhan (part-to-whole), sedangkan rasio membandingkan dua besaran atau dua bagian (part-to-part).',
        example: 'Dari 10 adonan (7 beras, 3 ketan): pecahannya 7/10; rasionya 7 : 3.',
      },
      {
        term: 'Perbandingan Multiplikatif vs Aditif',
        definition:
          'Rasio bekerja secara perkalian/pembagian (multiplikatif). Menambah bilangan yang sama pada kedua suku rasio (aditif) akan mengubah nilai rasio.',
        example: 'Rasio 2 : 1 lebih manis/pekat daripada 5 : 4 meskipun selisihnya sama-sama 1.',
      },
      {
        term: 'Rasio Ekuivalen & Proporsi',
        definition:
          'Dua rasio yang memiliki nilai perbandingan sama (a : b = c : d). Diselesaikan dengan Cara 1 ("di antara") atau Cara 2 ("di dalam"/penyederhanaan).',
        example: '2 porsi : 300 ml kaldu = 6 porsi : 900 ml kaldu (sama-sama 1 : 150).',
      },
      {
        term: 'Skala Peta & Faktor Skala',
        definition:
          'Perbandingan ukuran pada gambar/peta terhadap ukuran sebenarnya. 1 : 500.000 artinya 1 cm di peta = 500.000 cm = 5 km sebenarnya.',
        example: 'Jarak 13 cm pada peta berskala 1 : 500.000 = 13 × 5 km = 65 km.',
      },
      {
        term: 'Laju Perubahan Satuan',
        definition:
          'Rasio yang melibatkan dua besaran dengan satuan berbeda. Dibandingkan dengan membuat salah satu besaran bernilai 1.',
        example: 'Rp24.000 untuk 500 g = Rp48/gram; 120 km dengan 3 liter = 40 km/liter.',
      },
    ],
  },
];
