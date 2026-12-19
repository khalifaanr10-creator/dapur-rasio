import { LevelId, SubTopic } from '../types/game';

export interface WarmupIncomingMessage {
  id: string;
  senderName: string;
  senderRole: string;
  avatarEmoji: string;
  timeLabel: string;
  message: string;
}

export interface DialogueTurn {
  id: string;
  customerMessages: string[];
  replyOptions: string[];
  allowCustomInput?: boolean;
}

export interface CustomerMessage {
  senderName: string;
  senderCity: string;
  senderRole: string;
  avatarEmoji: string;
  orderTitle: string;
  shortOrderNote: string;
  warmupMessages?: WarmupIncomingMessage[];
  dialogueTurns?: DialogueTurn[];
  replyOptions: string[];
  messages: string[];
  correctFeedback: string;
  errorFeedbackByType: {
    ratioError: string;
    scaleError: string;
    unitRateError: string;
    generalError: string;
  };
}

export interface LevelConfig {
  id: LevelId;
  numberLabel: string;
  title: string;
  subtitle: string;
  subTopic: SubTopic;
  subTopicLabel: string;
  textbookRef: string;
  dishName: string;
  cityOrigin: string;
  imageUrl: string;
  diaryUnlockIds: string[];
  regionUnlockIds: string[];
  description: string;
  customerOrder: CustomerMessage;
}

export interface PrologueSlide {
  id: number;
  title: string;
  subtitle: string;
  sceneBadge: string;
  imageUrl: string;
  javaneseQuote: string;
  indonesianTranslation: string;
  storyText: string;
  actionLabel: string;
}

export const PROLOGUE_SLIDES: PrologueSlide[] = [
  {
    id: 0,
    title: 'Warung Mbah Joyo di Bojonegoro',
    subtitle: 'Langkah Awal Mengenal Peninggalan Keluarga',
    sceneBadge: 'Babak 1 — Warung Mbah Joyo',
    imageUrl: '/dapur-rasio/src/assets/images/hero_warung_bojonegoro_hidup_1796874327105.jpg',
    javaneseQuote:
      '“Sugeng rawuh ing pawon kulawarga, Putuku. Ing kene Mbah Joyo ngukir rasa lan crita wiwit enom.”',
    indonesianTranslation:
      '“Selamat datang di dapur keluarga, Cucuku. Di sini Mbah Joyo mengukir rasa dan cerita sejak muda.”',
    storyText:
      'Pagi ini kamu melangkah masuk ke Warung Mbah Joyo, usaha kuliner tradisional milik mendiang kakekmu (Mbah Joyo) di Bojonegoro. Aroma kayu manis, daun pisang, dan wajan besi tua masih terasa hangat di sudut dapur. Di atas meja kayu, Mbah Joyo meninggalkan sepucuk surat bersegel rapi khusus untukmu.',
    actionLabel: 'Buka Surat Terakhir Mbah Joyo',
  },
  {
    id: 1,
    title: 'Surat Terakhir dari Mbah Joyo',
    subtitle: 'Amanah Melanjutkan Warung Mbah Joyo',
    sceneBadge: 'Babak 2 — Surat Wasiat Mbah Joyo',
    imageUrl: '/dapur-rasio/src/assets/images/surat_wasiat_mbah_1797407451296.jpg',
    javaneseQuote:
      '“Putuku sing pinter, aja wedi nyoba. Resep kulawarga iki titipane Mbah supaya terus urip nganti tekan kutha-kutha liya ing Jawa Timur.”',
    indonesianTranslation:
      '“Cucuku yang pintar, jangan takut mencoba. Resep keluarga ini titipan Mbah Joyo agar terus hidup hingga ke kota-kota lain di Jawa Timur.”',
    storyText:
      'Dalam suratnya, Mbah Joyo memintamu melanjutkan Warung Mbah Joyo. Namun agar rasa masakan tetap konsisten dan perjalanan pengantaran ke berbagai kabupaten/kota di Jawa Timur berjalan lancar, kamu perlu menguasai catatan rahasia matematika yang Mbah Joyo tulis di Buku Harian.',
    actionLabel: 'Baca Buku Harian Mbah Joyo',
  },
  {
    id: 2,
    title: 'Buku Harian Mbah Joyo, Resep & Peta Jawa Timur',
    subtitle: 'Bekal Ilmu Rasio untuk Berkeliling Jawa Timur',
    sceneBadge: 'Babak 3 — Resep & Peta Perjalanan',
    imageUrl: '/dapur-rasio/src/assets/images/kuliner_ledre_bojonegoro_1796872325139.jpg',
    javaneseQuote:
      '“Kabeh cathetan wis tak tulis nganggo basa sing gampang. Yen bingung, bukaken maneh Buku Harian lan Peta Jawa Timur iki.”',
    indonesianTranslation:
      '“Semua catatan sudah kutulis dengan bahasa yang mudah. Jika bingung, bukalah kembali Buku Harian dan Peta Jawa Timur ini.”',
    storyText:
      'Bersama Buku Harian Mbah Joyo, kamu menemukan gulungan resep keluarga dan Peta Perjalanan Kuliner Jawa Timur! Semua catatan penting tentang racikan resep Warung Mbah Joyo dan cara menghitung takaran sudah tertulis lengkap di dalam buku harian tersebut.',
    actionLabel: 'Baca Penutup Surat Mbah Joyo',
  },
  {
    id: 3,
    title: 'Semua Catatan Sudah Lengkap di Buku Harian',
    subtitle: 'Bekal Ilmu Sudah Siap di Catatan Mbah Joyo',
    sceneBadge: 'Babak 4 — Siap Berangkat!',
    imageUrl: '/dapur-rasio/src/assets/images/kuliner_ledre_bojonegoro_1796872325139.jpg',
    javaneseQuote:
      '“Ayo diwiwiti kanthi bismillah lan rasa seneng. Kabeh cathetan wis cukup ing buku harian, Bojonegoro dadi titik kawitanmu!”',
    indonesianTranslation:
      '“Ayo dimulai dengan niat baik dan hati gembira. Semua catatan sudah cukup di buku harian, Bojonegoro menjadi titik awalmu!”',
    storyText:
      'Semua catatan resep keluarga dan rahasia matematika sudah ditulis Mbah Joyo dengan rapi di dalam Buku Harian. Kamu kini siap membuka Warung Mbah Joyo di Bojonegoro dan memulai petualangan kuliner Jawa Timur!',
    actionLabel: 'Masuk ke Warung Mbah Joyo (Beranda)',
  },
];

export const CURRICULUM_MAPPING = [
  {
    levelName: 'Level 1 — Rahasia Resep Mbah Joyo',
    subbab: 'A. Konsep Rasio (Hal. 87–99)',
    cakupanBuku:
      'Perbedaan pecahan (bagian dari keseluruhan) dan rasio (perbandingan dua besaran a : b bukan pembagian), bentuk sederhana & makna rasio, persentase ke rasio, perbandingan multiplikatif vs aditif (kepekatan), diagram kotak, serta penyamaan satuan.',
    konteksKuliner: 'Meracik adonan & membandingkan kemanisan Ledre khas Bojonegoro.',
  },
  {
    levelName: 'Level 2 — Menjelajahi Peta Kuliner Jawa Timur',
    subbab: 'B. Skala (Hal. 99–112)',
    cakupanBuku:
      'Faktor skala perbesaran/pengecilan proporsional, rasio ekuivalen & proporsi (a/b = c/d) dengan Cara 1 ("di antara") & Cara 2 ("di dalam"), skala denah & peta (skala rasio/garis), serta pembesaran resep dengan stok bahan pembatas.',
    konteksKuliner:
      'Membaca peta Jawa Timur (Bojonegoro–Lamongan–Tuban–Gresik) & menyesuaikan porsi Soto Lamongan.',
  },
  {
    levelName: 'Level 3 — Cerdas Mengelola Usaha Kuliner',
    subbab: 'C. Laju Perubahan Satuan (Hal. 112–117)',
    cakupanBuku:
      'Rasio dua besaran dengan satuan berbeda, metode membuat salah satu besaran bernilai 1, membandingkan harga per gram/kg, massa jenis (gram/cm³), efisiensi BBM (km/liter), dan laju produksi dapur per jam.',
    konteksKuliner:
      'Belanja bahan Rawon Jawa Timur paling hemat, memilih kendaraan kurir irit, dan menjadwalkan produksi dapur.',
  },
  {
    levelName: 'Level Akhir — Sang Ahli Kuliner',
    subbab: 'Integrasi & Uji Kompetensi Bab 3 (Hal. 118–122)',
    cakupanBuku:
      'Penerapan terpadu Konsep Rasio, Skala & Proporsi, dan Laju Perubahan Satuan, Evaluasi Akhir 15 soal (C1–C5), serta Proyek Kreasi C6 merancang usaha & resep kuliner khas Jawa Timur.',
    konteksKuliner:
      'Misi besar Festival Kuliner Jawa Timur lintas kota (Bojonegoro–Madiun–Surabaya–Malang).',
  },
];

export const LEVELS_CONFIG: Record<LevelId, LevelConfig> = {
  level1: {
    id: 'level1',
    numberLabel: 'Level 1',
    title: 'Rahasia Resep Mbah Joyo',
    subtitle: 'Memahami Konsep Rasio pada Resep Ledre Bojonegoro',
    subTopic: 'konsep_rasio',
    subTopicLabel: 'Konsep Rasio',
    textbookRef: 'Membandingkan dua besaran dan menyederhanakan takaran resep',
    dishName: 'Ledre Pisang Raja',
    cityOrigin: 'Kab. Bojonegoro',
    imageUrl: '/dapur-rasio/src/assets/images/kuliner_ledre_bojonegoro_1796872325139.jpg',
    diaryUnlockIds: ['catatan_01', 'resep_keluarga'],
    regionUnlockIds: ['bojonegoro'],
    description:
      'Pelajari cara membedakan pecahan dan rasio, menyederhanakan perbandingan bahan, mengubah persentase, serta menjaga keseimbangan rasa Ledre khas Bojonegoro.',
    customerOrder: {
      senderName: 'Bu Ratna Wulandari',
      senderCity: 'Kab. Bojonegoro',
      senderRole: 'Pelanggan Pertama & Tetangga Mbah Joyo',
      avatarEmoji: '👩🏽‍🍳',
      orderTitle: 'Pesanan Ledre Bojonegoro untuk Syukuran Keluarga',
      shortOrderNote: 'Pesanan Bu Ratna Wulandari: 30 gulung Ledre Pisang Raja (Kab. Bojonegoro)',
      dialogueTurns: [
        {
          id: 'l1_turn_1',
          customerMessages: [
            'Halo {{name}}, selamat pagi! Saya Bu Ratna Wulandari, tetangga sekaligus pelanggan lama Warung Mbah Joyo di Bojonegoro. Senang sekali mendengar warung ini kembali buka dan dilanjutkan oleh cucunya.',
          ],
          replyOptions: [
            'Halo Bu Ratna! Terima kasih banyak, iya benar saya cucu penerus Warung Mbah Joyo. Ada yang bisa saya bantu, Bu?',
            'Selamat pagi Bu Ratna! Senang sekali berkenalan dengan Ibu. Warung Mbah Joyo sudah siap melayani, ada yang ingin Ibu pesan?',
          ],
          allowCustomInput: true,
        },
        {
          id: 'l1_turn_2',
          customerMessages: [
            'Alhamdulillah, {{name}}. Kebetulan di rumah Ibu akan mengadakan acara syukuran keluarga, jadi Ibu ingin memesan Ledre Pisang Raja khas Warung Mbah Joyo.',
          ],
          replyOptions: [
            'Dengan senang hati, Bu Ratna! Kalau boleh tahu, Ibu ingin memesan berapa gulung Ledre Pisang Raja untuk acaranya?',
            'Siap, Bu Ratna! Boleh saya tahu jumlah gulung Ledre yang Ibu butuhkan untuk syukuran keluarga nanti?',
          ],
          allowCustomInput: false,
        },
        {
          id: 'l1_turn_3',
          customerMessages: [
            'Ibu mau pesan 30 gulung Ledre Pisang Raja ya, {{name}}. Tolong buat yang renyah dan rasa manis pisang rajanya pas seperti racikan almarhum Mbah Joyo dulu, ya!',
          ],
          replyOptions: [
            'Baik Bu Ratna, 30 gulung Ledre Pisang Raja kami catat! Kami akan menjaga perbandingan bahannya agar rasanya tetap pas seperti resep Mbah Joyo.',
            'Siap Bu Ratna! Pesanan 30 gulung segera kami siapkan dengan rasio bahan yang tepat supaya renyah dan manisnya pas. Ada tambahan lain, Bu?',
          ],
          allowCustomInput: false,
        },
        {
          id: 'l1_turn_4',
          customerMessages: [
            'Sudah cukup itu saja, {{name}}. Ibu percaya sama kamu, semoga usahamu meneruskan warisan resep Mbah Joyo lancar terus ya. Ibu tunggu pesanannya!',
          ],
          replyOptions: [
            'Terima kasih kepercayaannya, Bu Ratna! Sekarang saya cek Catatan 01 di Buku Harian Mbah Joyo lalu langsung meracik 30 gulung Ledre di dapur!',
            'Aamiin, terima kasih doanya, Bu Ratna! Mohon ditunggu ya, saya segera menuju dapur untuk menghitung takaran dan membuatkan 30 gulung Ledre.',
          ],
          allowCustomInput: false,
        },
      ],
      replyOptions: [
        'Siap Bu Ratna! Pesanan 30 gulung Ledre segera kami catat dan buatkan sesuai resep Warung Mbah Joyo!',
        'Terima kasih Bu Ratna, kami pelajari catatan Buku Harian Mbah Joyo dulu lalu langsung kami buatkan 30 gulung!',
        'Baik Bu Ratna, mohon ditunggu ya! Kami akan meracik 30 gulung Ledre dengan takaran paling pas.',
      ],
      messages: [
        'Halo {{name}}! Senang sekali Warung Mbah Joyo kembali buka dan dilanjutkan oleh cucunya.',
        'Ibu ingin pesan 30 gulung Ledre Pisang Raja yang renyah dan manisnya pas seperti racikan Mbah Joyo dulu.',
      ],
      correctFeedback:
        'Alhamdulillah, terima kasih {{name}}! Ledre-nya renyah sekali dan rasa manis pisang rajanya persis buatan Mbah Joyo! Perbandingan bahanmu sangat tepat!',
      errorFeedbackByType: {
        ratioError:
          'Hmm, rasa ledre ini agak berbeda dari racikan Mbah Joyo. Coba cek lagi rasio tepung dan gulanya—jangan hanya menambah dengan selisih yang sama, pastikan perbandingannya disederhanakan dulu ya!',
        scaleError:
          'Jumlah gulungannya masih kurang pas dengan pesanan. Periksa kembali perbandingannya!',
        unitRateError: 'Coba periksa kembali satuan gram pada takaran bahannya ya!',
        generalError:
          'Masih ada takaran yang kurang pas, {{name}}. Buka lagi Catatan 01 di Buku Harian Mbah Joyo yuk!',
      },
    },
  },
  level2: {
    id: 'level2',
    numberLabel: 'Level 2',
    title: 'Menjelajahi Peta Kuliner Jawa Timur',
    subtitle: 'Skala Peta & Proporsi Resep Soto Lamongan',
    subTopic: 'skala',
    subTopicLabel: 'Skala & Proporsi',
    textbookRef: 'Menghitung jarak peta Bojonegoro–Lamongan, ongkir, dan proporsi masakan',
    dishName: 'Soto Ayam Lamongan',
    cityOrigin: 'Kab. Lamongan',
    imageUrl: '/dapur-rasio/src/assets/images/kuliner_soto_lamongan_1796872324475.jpg',
    diaryUnlockIds: ['catatan_02', 'peta_perjalanan'],
    regionUnlockIds: ['lamongan'],
    description:
      'Gunakan skala peta Jawa Timur untuk mengukur jarak pengiriman dari Bojonegoro ke Lamongan, menghitung ongkos kirim per km, dan memperbesar proporsi resep Soto Lamongan.',
    customerOrder: {
      senderName: 'Pak Hendro Prasetyo',
      senderCity: 'Kab. Lamongan',
      senderRole: 'Panitia Jamuan Keluarga di Lamongan',
      avatarEmoji: '👨🏽‍🌾',
      orderTitle: 'Pesanan Soto Lamongan & Ongkos Kirim ke Lamongan',
      shortOrderNote:
        'Pesanan Pak Hendro (Kab. Lamongan): 24 Porsi Soto Lamongan (Rp15.000/porsi = Rp360.000) + Hitung Jarak Peta ke Lamongan (13 cm) & Ongkir Rp1.000/km.',
      dialogueTurns: [
        {
          id: 'l2_turn_1',
          customerMessages: [
            'Halo {{name}}, selamat siang dari Lamongan! Kami mendengar kelezatan Warung Mbah Joyo dari Bojonegoro.',
          ],
          replyOptions: [
            'Iya benar Pak Hendro! Kami cucu penerus Warung Mbah Joyo di Bojonegoro. Ada yang bisa kami bantu?',
            'Selamat siang Pak! Benar sekali, Warung Mbah Joyo kini buka kembali dan siap melayani pesanan.',
          ],
          allowCustomInput: true,
        },
        {
          id: 'l2_turn_2',
          customerMessages: [
            'Kami ingin memesan Soto Ayam Lamongan lengkap dengan taburan koya gurih khas racikan Mbah Joyo, {{name}}.',
          ],
          replyOptions: [
            'Dengan senang hati Pak! Kalau boleh tahu, Bapak ingin memesan berapa porsi Soto Lamongan?',
            'Siap Pak Hendro! Boleh kami tahu jumlah porsi yang Bapak butuhkan untuk acara di Lamongan?',
          ],
          allowCustomInput: false,
        },
        {
          id: 'l2_turn_3',
          customerMessages: [
            'Kami butuh 24 porsi Soto Ayam Lamongan untuk acara jamuan keluarga di Lamongan.',
          ],
          replyOptions: [
            'Baik Pak, 24 porsi siap kami buatkan! Harga satu porsinya Rp15.000 ya Pak (jadi 24 porsi = Rp360.000).',
            'Siap Pak Hendro! Pesanan 24 porsi kami catat, harga per porsinya Rp15.000 ya Pak.',
          ],
          allowCustomInput: false,
        },
        {
          id: 'l2_turn_4',
          customerMessages: [
            'Oke cocok, {{name}}! Kalau ongkos kirim dari Bojonegoro ke Lamongan berapa ya?',
          ],
          replyOptions: [
            'Untuk ongkos kirim tergantung jarak aslinya Pak, tarifnya Rp1.000 per 1 km. Sebentar saya ukur dulu jarak Bojonegoro–Lamongan di peta ya Pak!',
            'Ongkos kirimnya Rp1.000 tiap 1 km jarak sebenarnya, Pak. Kami hitung jarak ke Lamongan memakai skala peta dulu lalu kirim totalnya ke Bapak!',
          ],
          allowCustomInput: false,
        },
      ],
      replyOptions: [
        'Siap Pak Hendro! Kami ukur jarak Bojonegoro ke Lamongan dan segera buatkan 24 porsi Soto Lamongan!',
      ],
      messages: [
        'Halo {{name}}, selamat siang dari Lamongan! Kami butuh 24 porsi Soto Ayam Lamongan lengkap dengan koya gurih.',
        'Bantu hitung jarak tempuh dari Bojonegoro ke Lamongan dengan skala 1 : 500.000 dan ongkos kirimnya (Rp1.000/km) ya!',
      ],
      correctFeedback:
        'Luar biasa, {{name}}! Kuah soto dan taburan koyanya sangat pas untuk 24 porsi, dan pengiriman dari Bojonegoro ke Lamongan tiba tepat waktu sesuai perhitungan jarak peta!',
      errorFeedbackByType: {
        ratioError:
          'Perbandingan antar bumbunya perlu disamakan lagi agar proporsional!',
        scaleError:
          'Sepertinya perhitungan skala peta atau faktor pengali porsinya meleset! Ingat: pada skala 1 : 500.000, setiap 1 cm di peta mewakili 5 km jarak sebenarnya.',
        unitRateError: 'Periksa kembali konversi cm ke km sebelum menghitung!',
        generalError:
          'Perhitungan skala atau proporsimu masih perlu dicek ulang, {{name}}. Lihat kembali Cara 1 dan Cara 2 di Catatan 02!',
      },
    },
  },
  level3: {
    id: 'level3',
    numberLabel: 'Level 3',
    title: 'Cerdas Mengelola Usaha Kuliner',
    subtitle: 'Laju Perubahan Satuan pada Usaha Rawon Jawa Timur',
    subTopic: 'laju_perubahan_satuan',
    subTopicLabel: 'Laju Perubahan Satuan',
    textbookRef: 'Membandingkan harga bahan, efisiensi BBM, dan laju produksi per jam',
    dishName: 'Rawon Daging Khas Jawa Timur',
    cityOrigin: 'Kota Surabaya & Pasuruan',
    imageUrl: '/dapur-rasio/src/assets/images/kuliner_rawon_jatim_1796872325508.jpg',
    diaryUnlockIds: ['catatan_03', 'tips_usaha'],
    regionUnlockIds: ['surabaya', 'sidoarjo', 'pasuruan_kab'],
    description:
      'Bandingkan harga bahan per gram/kg, cek massa jenis bahan cair, pilih kendaraan kurir paling hemat BBM (km/liter), dan atur laju produksi dapur per jam!',
    customerOrder: {
      senderName: 'Mbak Sari Kusuma',
      senderCity: 'Kota Surabaya',
      senderRole: 'Pengelola Kafe Kuliner Nusantara Surabaya',
      avatarEmoji: '👩🏽‍💼',
      orderTitle: 'Pesanan Katering Rawon & Efisiensi Logistik Surabaya',
      shortOrderNote:
        'Pesanan Mbak Sari Kusuma (Surabaya): 60 porsi Rawon Daging — Pilih pemasok daging & kluwek termurah per satuan, atur 3 jam masak (20 porsi/jam), & pilih kurir paling irit BBM.',
      dialogueTurns: [
        {
          id: 'l3_turn_1',
          customerMessages: [
            'Halo {{name}}, pengelola Warung Mbah Joyo yang legendaris di Bojonegoro! Saya Mbak Sari dari Kafe Kuliner Nusantara di Surabaya.',
          ],
          replyOptions: [
            'Halo Mbak Sari! Selamat datang di Warung Mbah Joyo Bojonegoro. Ada acara atau pesanan khusus di Surabaya?',
            'Siap Mbak Sari! Warung Mbah Joyo siap menerima pesanan katering dari Surabaya. Mbak Sari ingin pesan hidangan apa?',
          ],
          allowCustomInput: true,
        },
        {
          id: 'l3_turn_2',
          customerMessages: [
            'Kafe kami ingin memesan 60 porsi Rawon Daging khas Jawa Timur! Kebetulan budget kafe kami terbatas, tolong usahakan harganya semurah dan sehemat mungkin ya, {{name}}.',
          ],
          replyOptions: [
            'Baik Mbak Sari! Nanti kami akan mencari pemasok daging dan kluwek yang paling hemat harganya supaya harga rawonnya juga lebih murah dan hemat!',
            'Siap Mbak Sari, 60 porsi Rawon kami catat! Kami akan cari harga bahan paling hemat per satuan dan ongkir teririt agar biayanya ramah di kantong.',
          ],
          allowCustomInput: false,
        },
        {
          id: 'l3_turn_3',
          customerMessages: [
            'Baik {{name}}, mantap! Selain itu, pastikan atur waktu masaknya (dapur 20 porsi/jam) dan pilih motor kurir yang paling irit bensin agar cepat sampai Surabaya ya!',
          ],
          replyOptions: [
            'Siap dilaksanakan Mbak Sari! Sekarang kami menuju dapur Warung Mbah Joyo untuk belanja hemat, masak Rawon, dan kirim ke Surabaya!',
            'Beresss Mbak Sari! Kami cek Catatan 03 dan langsung selesaikan tantangan pesanan 60 porsi Rawon ini.',
          ],
          allowCustomInput: false,
        },
      ],
      replyOptions: [
        'Siap Mbak Sari! Pesanan 60 porsi Rawon segera kami siapkan dengan belanja bahan paling hemat!',
        'Baik Mbak Sari, kami carikan pemasok daging & kluwek paling hemat serta kurir teririt agar harganya terjangkau.',
        'Terima kasih kepercayaannya, Mbak Sari! Kami cek Catatan 03 dan segera mulai produksi Rawon.',
      ],
      messages: [
        'Halo {{name}}, pengelola Warung Mbah Joyo Bojonegoro! Kafe kami di Surabaya memesan 60 porsi Rawon Daging khas Jawa Timur.',
        'Kebetulan budget kafe kami terbatas, jadi tolong usahakan biaya bahan dan pengirimannya sehemat mungkin serta atur jadwal masak agar Rawon tiba tepat waktu!',
        'Buka Catatan 03 dan Tips Usaha di Buku Harian Mbah Joyo untuk panduan menghitung harga dan keiritan per 1 satuan!',
      ],
      correctFeedback:
        'Hebat sekali, {{name}}! Biaya bahan lebih hemat karena kamu membandingkan harga per 1 satuan, kurir sampai cepat dengan BBM irit, dan Rawon tiba masih hangat!',
      errorFeedbackByType: {
        ratioError: 'Cek lagi perbandingan bahan pelengkap Rawonnya ya!',
        scaleError: 'Pastikan perkalian jarak tempuh dan volume bensin sudah tepat!',
        unitRateError:
          'Hati-hati! Jangan hanya melihat harga total atau jumlah bensin saja. Jadikan salah satu besarannya bernilai 1 (misalnya Rp per 1 gram atau km per 1 liter) agar perbandingannya adil!',
        generalError:
          'Coba hitung ulang dengan membagi ke nilai 1 satuan (Laju Perubahan Satuan) sesuai Catatan 03 ya, {{name}}!',
      },
    },
  },
  level4: {
    id: 'level4',
    numberLabel: 'Level Akhir',
    title: 'Sang Ahli Kuliner Jawa Timur',
    subtitle: 'Integrasi Rasio, Skala, dan Laju Perubahan Satuan',
    subTopic: 'integrasi',
    subTopicLabel: 'Integrasi Rasio, Skala & Laju Satuan',
    textbookRef: 'Penerapan terpadu untuk Festival Kuliner Jawa Timur',
    dishName: 'Paket Festival Kuliner Jawa Timur',
    cityOrigin: 'Madiun — Surabaya — Malang',
    imageUrl: '/dapur-rasio/src/assets/images/hero_warung_bojonegoro_hidup_1796874327105.jpg',
    diaryUnlockIds: ['koleksi_pengetahuan'],
    regionUnlockIds: ['madiun_kota', 'malang_kota', 'malang_kab'],
    description:
      'Selesaikan misi akbar Festival Kuliner Jawa Timur yang menggabungkan racikan resep (Rasio), rute pengantaran lintas kota (Skala), dan pengelolaan belanja-produksi (Laju Perubahan Satuan), lalu hadapi Evaluasi Akhir & Proyek C6!',
    customerOrder: {
      senderName: 'Bapak Bupati & Panitia Festival Kuliner Jatim',
      senderCity: 'Kota Malang',
      senderRole: 'Penyelenggara Festival Kuliner Jawa Timur',
      avatarEmoji: '🏆',
      orderTitle: 'Undangan Resmi: Pesanan Akbar Festival Kuliner Jawa Timur',
      shortOrderNote:
        'Pesanan Bapak Bupati (150 Paket ke Malang): (1) Es Sinom 2/3 air kunyit & Pecel Madiun 60%:25%:15%, (2) Rute peta 1:500.000 (17,2 cm + 24,8 cm) & BBM 14 km/L, (3) Produksi 30 paket/jam.',
      dialogueTurns: [
        {
          id: 'l4_turn_1',
          customerMessages: [
            'Assalamualaikum dan salam hangat dari Pendopo Kabupaten Malang, {{name}}! Saya Bapak Bupati bersama Panitia Festival Kuliner Jawa Timur mendengar kabar Warung Mbah Joyo di Bojonegoro kini kembali aktif dan semakin digemari.',
          ],
          replyOptions: [
            'Waalaikumsalam, halo Bapak Bupati! Suatu kehormatan disapa langsung oleh Bapak. Betul Pak, Warung Mbah Joyo kini kami teruskan kembali.',
            'Salam hangat kembali Bapak Bupati & Panitia! Terima kasih banyak atas apresiasinya, ada kabar baik apa dari Malang Pak?',
          ],
          allowCustomInput: true,
        },
        {
          id: 'l4_turn_2',
          customerMessages: [
            'Sebentar lagi Pemerintah Kabupaten Malang akan menggelar acara pembukaan Festival Kuliner Jawa Timur. Kami ingin menggandeng Warung Mbah Joyo sebagai penyaji hidangan pembuka. Apakah dapurmu siap menerima pesanan akbar kali ini, {{name}}?',
          ],
          replyOptions: [
            'Siap sekali, Bapak Bupati! Menu apa saja dan berapa banyak paket yang perlu Warung Mbah Joyo siapkan?',
            'Dengan senang hati, Pak! Kami siap menyukseskan Festival Kuliner Jawa Timur. Boleh diinfokan rincian pesanannya?',
          ],
          allowCustomInput: false,
        },
        {
          id: 'l4_turn_3',
          customerMessages: [
            'Luar biasa semangatnya, {{name}}! Kami memesan 150 paket sajian khas untuk tamu pembukaan: Es Sinom Segar (2/3 bagian air kunyit, sisanya air asam gula) dan Pecel Madiun (60% kacang, 25% gula merah, dan 15% rempah).\n\nOh iya, untuk waktu produksinya, bisa enggak ya kalau dimasaknya 30 paket per jam supaya rasanya lebih enak dan lebih matang?',
          ],
          replyOptions: [
            'Bisa sekali, Bapak Bupati! Dimasak 30 paket per jam memang pas supaya rasanya lebih enak dan lebih matang merata. Kalau untuk pengirimannya ke Pendopo Malang, ada permintaan khusus atau pertimbangan biaya Pak?',
            'Siap Pak Bupati! 150 paket dengan proses masak 30 paket per jam agar lebih enak dan lebih matang kami sanggupi. Lalu bagaimana rencana pengantaran dan ongkos kirim ke Malang Pak?',
          ],
          allowCustomInput: false,
        },
        {
          id: 'l4_turn_4',
          customerMessages: [
            'Baik {{name}}, kebetulan anggaran pengiriman panitia festival terbatas nih, jadi tolong usahakan ongkosnya semurah mungkin ya.\n\nSekalian mau tanya, semisal 150 paket itu dijadikan dalam satu truk saja supaya lebih hemat, kira-kira bisa enggak ya? Nanti rutenya dari Bojonegoro lewat Madiun lalu ke Malang.',
          ],
          replyOptions: [
            'Bisa banget, Pak Bupati! Seluruh 150 paket akan kami muat dalam satu truk (efisiensi 14 km/liter) agar paling hemat. Kami ukur dulu rute Bojonegoro → Madiun → Malang di peta (1 : 500.000) serta lama masaknya di dapur ya Pak!',
            'Siap Pak Bupati & Panitia! Supaya ongkosnya semurah mungkin, 150 paket kami satukan dalam satu truk dan langsung kami hitung jarak peta, kebutuhan BBM, serta jadwal produksinya!',
          ],
          allowCustomInput: false,
        },
      ],
      replyOptions: [
        'Bisa sekali Pak Bupati! 150 paket kami masak 30 paket/jam supaya lebih enak dan lebih matang, dimuat dalam satu truk (14 km/L), dan segera kami ukur rute petanya ke Malang agar hemat!',
        'Siap Pak Bupati & Panitia! Kami pastikan ongkos kirimnya sehemat mungkin dalam satu truk dan masakannya lebih enak serta matang sempurna!',
        'Terima kasih atas kepercayaannya, Bapak Bupati! Kami rujuk Koleksi Pengetahuan Warung Mbah Joyo untuk menyukseskan festival!',
      ],
      messages: [
        'Salam hangat dari Panitia Festival Kuliner Jawa Timur di Malang, {{name}}! Kami memesan 150 paket Es Sinom Segar (2/3 bagian air kunyit, sisanya asam gula) dan Pecel Madiun (60% kacang, 25% gula merah, 15% rempah).',
        'Untuk waktu produksinya, bisa enggak ya kalau dimasak 30 paket per jam supaya rasanya lebih enak dan lebih matang? Kebetulan anggaran pengiriman panitia juga terbatas, jadi tolong usahakan ongkosnya semurah mungkin dan kalau bisa seluruh 150 paket dijadikan dalam satu truk saja melewati rute Bojonegoro → Madiun → Malang agar lebih hemat ya!',
        'Catatan Dapur Warung Mbah Joyo: Peta skala 1 : 500.000 (Bojonegoro → Madiun 17,2 cm → Malang 24,8 cm) dan efisiensi truk pengantar 14 km/liter.',
      ],
      correctFeedback:
        'Luar biasa, {{name}}! Kamu membuktikan diri bukan sekadar penerus Warung Mbah Joyo, tetapi ahli strategi kuliner Jawa Timur yang menguasai Rasio, Skala, dan Laju Perubahan Satuan dengan sempurna!',
      errorFeedbackByType: {
        ratioError:
          'Pada tahap racikan menu festival, cek kembali penyederhanaan rasio dan persentase bahannya!',
        scaleError:
          'Pada tahap rute atau proporsi paket festival, periksa lagi konversi skala petanya (1 cm = 5 km)!',
        unitRateError:
          'Pada tahap pengadaan dan waktu produksi, pastikan kamu menghitung nilai per 1 satuan!',
        generalError:
          'Periksa kembali langkah racikan, rute skala, dan laju satuan di Koleksi Pengetahuan ya, {{name}}!',
      },
    },
  },
};
