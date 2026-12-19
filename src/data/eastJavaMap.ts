export interface EastJavaRegion {
  id: string;
  name: string;
  type: 'kabupaten' | 'kota';
  specialtyFood: string;
  culinaryStory: string;
  distanceFromBojonegoroKm: number;
  /** SVG polygon path or circle coordinates in 960x540 viewBox */
  path: string;
  labelX: number;
  labelY: number;
  fillColor: string;
  isStartPoint?: boolean;
  featuredInLevel?: 'level1' | 'level2' | 'level3' | 'level4';
}

export const EAST_JAVA_REGIONS: EastJavaRegion[] = [
  // === WILAYAH BARAT & PANTURA BARAT ===
  {
    id: 'tuban',
    name: 'Kab. Tuban',
    type: 'kabupaten',
    specialtyFood: 'Kare Rajungan & Dumbek',
    culinaryStory:
      'Daerah pesisir utara yang terkenal dengan olahan rajungan pedas gurih serta jajanan legen dan dumbek terbungkus daun lontar.',
    distanceFromBojonegoroKm: 42,
    path: 'M 175 135 L 245 122 L 295 142 L 285 188 L 195 190 L 170 165 Z',
    labelX: 232,
    labelY: 158,
    fillColor: '#DCEBFF',
    featuredInLevel: 'level2',
  },
  {
    id: 'bojonegoro',
    name: 'Kab. Bojonegoro',
    type: 'kabupaten',
    specialtyFood: 'Ledre Pisang Raja',
    culinaryStory:
      'Kampung halaman Kakek dan rumah usaha kuliner keluarga! Terkenal dengan Ledre renyah beraroma pisang raja serta sego buwuhan.',
    distanceFromBojonegoroKm: 0,
    path: 'M 170 188 L 285 188 L 302 225 L 285 262 L 188 260 L 165 225 Z',
    labelX: 232,
    labelY: 224,
    fillColor: '#FFE7B8',
    isStartPoint: true,
    featuredInLevel: 'level1',
  },
  {
    id: 'ngawi',
    name: 'Kab. Ngawi',
    type: 'kabupaten',
    specialtyFood: 'Tepo Tahu & Keripik Tempe',
    culinaryStory:
      'Gerbang barat Jawa Timur dengan sajian tepo tahu berkuah kacang kecap manis dan sentra keripik tempe renyah.',
    distanceFromBojonegoroKm: 64,
    path: 'M 72 195 L 168 188 L 178 258 L 135 265 L 70 245 Z',
    labelX: 122,
    labelY: 226,
    fillColor: '#CDEFE3',
  },
  {
    id: 'magetan',
    name: 'Kab. Magetan',
    type: 'kabupaten',
    specialtyFood: 'Ayam Panggang Gandu & Jeruk Pamelo',
    culinaryStory:
      'Berada di lereng Gunung Lawu, terkenal dengan ayam panggang berbumbu santan rempah dan jeruk pamelo segar.',
    distanceFromBojonegoroKm: 96,
    path: 'M 64 246 L 138 262 L 142 322 L 72 318 Z',
    labelX: 102,
    labelY: 288,
    fillColor: '#E9DDFB',
  },
  {
    id: 'madiun_kab',
    name: 'Kab. Madiun',
    type: 'kabupaten',
    specialtyFood: 'Brem Madiun & Nasi Pecel',
    culinaryStory:
      'Sentra produksi brem dari sari tape ketan dan sambal pecel kacang berbumbu daun jeruk purut.',
    distanceFromBojonegoroKm: 84,
    path: 'M 138 260 L 235 260 L 238 332 L 142 325 Z',
    labelX: 192,
    labelY: 282,
    fillColor: '#FFF0F3',
    featuredInLevel: 'level4',
  },
  {
    id: 'madiun_kota',
    name: 'Kota Madiun',
    type: 'kota',
    specialtyFood: 'Nasi Pecel Madiun & Bluder Cokro',
    culinaryStory:
      'Kota pendekar yang menjadi ikon kuliner Nasi Pecel Jawa Timur dengan rempeyek renyah dan roti bluder lembut.',
    distanceFromBojonegoroKm: 86,
    path: 'M 176 296 A 12 12 0 1 0 200 296 A 12 12 0 1 0 176 296 Z',
    labelX: 188,
    labelY: 318,
    fillColor: '#F28B82',
    featuredInLevel: 'level4',
  },
  {
    id: 'ponorogo',
    name: 'Kab. Ponorogo',
    type: 'kabupaten',
    specialtyFood: 'Sate Ayam Ponorogo & Dawet Jabung',
    culinaryStory:
      'Terkenal dengan irisan daging ayam sate memanjang berbumbu kacang halus serta segarnya dawet jabung.',
    distanceFromBojonegoroKm: 118,
    path: 'M 72 320 L 175 326 L 170 404 L 82 396 Z',
    labelX: 124,
    labelY: 364,
    fillColor: '#FFE7B8',
  },
  {
    id: 'pacitan',
    name: 'Kab. Pacitan',
    type: 'kabupaten',
    specialtyFood: 'Nasi Tiwul & Tahu Tuna',
    culinaryStory:
      'Daerah pesisir selatan dengan olahan tuna laut segar menjadi tahu tuna serta nasi tiwul tradisional.',
    distanceFromBojonegoroKm: 175,
    path: 'M 46 396 L 146 402 L 138 474 L 48 465 Z',
    labelX: 95,
    labelY: 438,
    fillColor: '#DCEBFF',
  },

  // === WILAYAH TENGAH & PANTURA TENGAH ===
  {
    id: 'nganjuk',
    name: 'Kab. Nganjuk',
    type: 'kabupaten',
    specialtyFood: 'Nasi Becek & Krupuk Pecel',
    culinaryStory:
      'Kota Angin penghasil bawang merah berkualitas tinggi dengan hidangan khas nasi becek gulai kambing.',
    distanceFromBojonegoroKm: 68,
    path: 'M 235 260 L 328 258 L 332 330 L 238 332 Z',
    labelX: 282,
    labelY: 295,
    fillColor: '#CDEFE3',
  },
  {
    id: 'trenggalek',
    name: 'Kab. Trenggalek',
    type: 'kabupaten',
    specialtyFood: 'Nasi Gegok & Alen-Alen',
    culinaryStory:
      'Wilayah pegunungan selatan yang populer dengan nasi gegok teri pedas terbungkus daun pisang dan camilan alen-alen.',
    distanceFromBojonegoroKm: 148,
    path: 'M 146 402 L 235 404 L 230 476 L 138 474 Z',
    labelX: 186,
    labelY: 440,
    fillColor: '#E9DDFB',
  },
  {
    id: 'tulungagung',
    name: 'Kab. Tulungagung',
    type: 'kabupaten',
    specialtyFood: 'Ayam Lodho & Kopi Cethe',
    culinaryStory:
      'Terkenal dengan ayam kampung bakar yang dimasak kuah santan pedas gurih bernama Ayam Lodho.',
    distanceFromBojonegoroKm: 135,
    path: 'M 235 404 L 315 402 L 310 476 L 230 476 Z',
    labelX: 272,
    labelY: 440,
    fillColor: '#FFF0F3',
  },
  {
    id: 'kediri_kab',
    name: 'Kab. Kediri',
    type: 'kabupaten',
    specialtyFood: 'Tahu Kuning & Sate Bekicot',
    culinaryStory:
      'Daerah subur di lembah Sungai Brantas dengan sentra tahu takwa kuning dan getuk pisang manis.',
    distanceFromBojonegoroKm: 105,
    path: 'M 238 332 L 348 330 L 352 402 L 235 404 Z',
    labelX: 286,
    labelY: 356,
    fillColor: '#FFE7B8',
  },
  {
    id: 'kediri_kota',
    name: 'Kota Kediri',
    type: 'kota',
    specialtyFood: 'Tahu Takwa & Getuk Pisang',
    culinaryStory:
      'Pusat oleh-oleh Tahu Takwa kuning kenyal yang diberi warna kunyit alami dan getuk pisang khas.',
    distanceFromBojonegoroKm: 102,
    path: 'M 284 374 A 12 12 0 1 0 308 374 A 12 12 0 1 0 284 374 Z',
    labelX: 296,
    labelY: 394,
    fillColor: '#F28B82',
  },
  {
    id: 'blitar_kab',
    name: 'Kab. Blitar',
    type: 'kabupaten',
    specialtyFood: 'Pecel Punten & Wajik Kletik',
    culinaryStory:
      'Daerah selatan penghasil telur dan cokelat rakyat, dengan sajian pecel punten serta jajanan wajik kletik.',
    distanceFromBojonegoroKm: 152,
    path: 'M 315 402 L 408 400 L 402 476 L 310 476 Z',
    labelX: 356,
    labelY: 452,
    fillColor: '#CDEFE3',
  },
  {
    id: 'blitar_kota',
    name: 'Kota Blitar',
    type: 'kota',
    specialtyFood: 'Nasi Ampok & Es Pleret',
    culinaryStory:
      'Kota Proklamator yang kaya jajanan tradisional seperti es pleret segar berkuah santan gula merah.',
    distanceFromBojonegoroKm: 150,
    path: 'M 346 420 A 11 11 0 1 0 368 420 A 11 11 0 1 0 346 420 Z',
    labelX: 357,
    labelY: 438,
    fillColor: '#F28B82',
  },
  {
    id: 'lamongan',
    name: 'Kab. Lamongan',
    type: 'kabupaten',
    specialtyFood: 'Soto Lamongan & Wingko Babat',
    culinaryStory:
      'Rumah bagi Soto Lamongan berkuah kuning gurih dengan taburan koya udang dan kerupuk serta Wingko Babat.',
    distanceFromBojonegoroKm: 65,
    path: 'M 285 142 L 392 138 L 395 232 L 302 225 L 285 188 Z',
    labelX: 342,
    labelY: 186,
    fillColor: '#CDEFE3',
    featuredInLevel: 'level2',
  },
  {
    id: 'jombang',
    name: 'Kab. Jombang',
    type: 'kabupaten',
    specialtyFood: 'Onde-Onde Kacang Hijau & Nasi Kikil',
    culinaryStory:
      'Kota Santri di persimpangan utama Jawa Timur, terkenal dengan nasi kikil lembut dan jenang ketan.',
    distanceFromBojonegoroKm: 78,
    path: 'M 302 225 L 395 232 L 402 325 L 332 330 L 328 258 Z',
    labelX: 362,
    labelY: 280,
    fillColor: '#E9DDFB',
  },
  {
    id: 'gresik',
    name: 'Kab. Gresik',
    type: 'kabupaten',
    specialtyFood: 'Nasi Krawu & Pudak',
    culinaryStory:
      'Kota pelabuhan bersejarah yang terkenal dengan Nasi Krawu berbungkus daun pisang dan kue Pudak berbungkus pelepah pinang.',
    distanceFromBojonegoroKm: 95,
    path: 'M 392 138 L 462 152 L 456 232 L 395 232 Z',
    labelX: 426,
    labelY: 190,
    fillColor: '#FFE7B8',
    featuredInLevel: 'level2',
  },
  {
    id: 'mojokerto_kab',
    name: 'Kab. Mojokerto',
    type: 'kabupaten',
    specialtyFood: 'Sambel Wader & Onde-Onde',
    culinaryStory:
      'Wilayah bersejarah bekas pusat Majapahit dengan kuliner sambel wader crispy dari kawasan Trowulan.',
    distanceFromBojonegoroKm: 92,
    path: 'M 395 232 L 458 232 L 474 330 L 402 325 Z',
    labelX: 432,
    labelY: 302,
    fillColor: '#FFF0F3',
  },
  {
    id: 'mojokerto_kota',
    name: 'Kota Mojokerto',
    type: 'kota',
    specialtyFood: 'Onde-Onde Wijen Bo Liem',
    culinaryStory:
      'Kota Onde-Onde yang terkenal sejak dulu dengan isian kacang hijau lembut dan baluran wijen melimpah.',
    distanceFromBojonegoroKm: 90,
    path: 'M 420 264 A 11 11 0 1 0 442 264 A 11 11 0 1 0 420 264 Z',
    labelX: 431,
    labelY: 282,
    fillColor: '#F28B82',
  },

  // === SURABAYA, SIDOARJO, MALANG RAYA ===
  {
    id: 'surabaya',
    name: 'Kota Surabaya',
    type: 'kota',
    specialtyFood: 'Rawon Setan & Rujak Cingur',
    culinaryStory:
      'Ibu kota Provinsi Jawa Timur sekaligus pusat niaga kuliner: Rawon kluwek pekat, Rujak Cingur, dan Lontong Balap.',
    distanceFromBojonegoroKm: 110,
    path: 'M 456 178 L 512 186 L 516 232 L 456 232 Z',
    labelX: 485,
    labelY: 208,
    fillColor: '#F28B82',
    featuredInLevel: 'level3',
  },
  {
    id: 'sidoarjo',
    name: 'Kab. Sidoarjo',
    type: 'kabupaten',
    specialtyFood: 'Lontong Kupang & Bandeng Asap',
    culinaryStory:
      'Kota Delta penghasil udang dan bandeng terbaik, terkenal dengan kerupuk udang, bandeng asap, dan lontong kupang.',
    distanceFromBojonegoroKm: 128,
    path: 'M 458 232 L 526 232 L 522 278 L 464 276 Z',
    labelX: 492,
    labelY: 256,
    fillColor: '#DCEBFF',
    featuredInLevel: 'level3',
  },
  {
    id: 'batu',
    name: 'Kota Batu',
    type: 'kota',
    specialtyFood: 'Sari Apel & Pos Ketan Legenda',
    culinaryStory:
      'Kota wisata pegunungan berhawa sejuk penghasil apel segar dan jajanan ketan aneka taburan.',
    distanceFromBojonegoroKm: 145,
    path: 'M 398 332 L 438 330 L 438 366 L 398 366 Z',
    labelX: 418,
    labelY: 350,
    fillColor: '#F28B82',
  },
  {
    id: 'malang_kab',
    name: 'Kab. Malang',
    type: 'kabupaten',
    specialtyFood: 'Bakso Malang & Orem-Orem',
    culinaryStory:
      'Wilayah luas dari pegunungan hingga pantai selatan, pusat sajian orem-orem tempe kuah santan dan bakso komplet.',
    distanceFromBojonegoroKm: 162,
    path: 'M 402 366 L 474 330 L 526 355 L 522 474 L 402 476 Z',
    labelX: 465,
    labelY: 438,
    fillColor: '#CDEFE3',
    featuredInLevel: 'level4',
  },
  {
    id: 'malang_kota',
    name: 'Kota Malang',
    type: 'kota',
    specialtyFood: 'Bakso President & Rawon Nguling',
    culinaryStory:
      'Kota Apel yang legendaris dengan semangkuk Bakso Malang hangat serta keripik tempe Sanan.',
    distanceFromBojonegoroKm: 158,
    path: 'M 448 386 A 14 14 0 1 0 476 386 A 14 14 0 1 0 448 386 Z',
    labelX: 462,
    labelY: 408,
    fillColor: '#F28B82',
    featuredInLevel: 'level4',
  },

  // === PASURUAN, PROBOLINGGO & TAPAL KUDA ===
  {
    id: 'pasuruan_kab',
    name: 'Kab. Pasuruan',
    type: 'kabupaten',
    specialtyFood: 'Rawon Sate Komoh & Klepon Gempol',
    culinaryStory:
      'Jalur strategis menuju Bromo yang terkenal dengan klepon berisi gula merah cair dan rawon berpotongan daging komoh.',
    distanceFromBojonegoroKm: 160,
    path: 'M 464 276 L 578 278 L 578 355 L 474 330 Z',
    labelX: 522,
    labelY: 318,
    fillColor: '#E9DDFB',
    featuredInLevel: 'level3',
  },
  {
    id: 'pasuruan_kota',
    name: 'Kota Pasuruan',
    type: 'kota',
    specialtyFood: 'Kupang Kraton & Bipang Jangkar',
    culinaryStory:
      'Kota pelabuhan bersejarah di pesisir utara timur yang terkenal dengan bipang beras manis renyah.',
    distanceFromBojonegoroKm: 164,
    path: 'M 532 288 A 11 11 0 1 0 554 288 A 11 11 0 1 0 532 288 Z',
    labelX: 543,
    labelY: 306,
    fillColor: '#F28B82',
  },
  {
    id: 'probolinggo_kab',
    name: 'Kab. Probolinggo',
    type: 'kabupaten',
    specialtyFood: 'Soto Kraksaan & Mangga Manalagi',
    culinaryStory:
      'Penghasil mangga dan bawang merah dengan kuliner khas Soto Kraksaan yang menggunakan daging ayam dan santan.',
    distanceFromBojonegoroKm: 205,
    path: 'M 578 278 L 682 282 L 680 364 L 578 355 Z',
    labelX: 628,
    labelY: 334,
    fillColor: '#FFE7B8',
  },
  {
    id: 'probolinggo_kota',
    name: 'Kota Probolinggo',
    type: 'kota',
    specialtyFood: 'Kepiting Olok & Ketan Kratok',
    culinaryStory:
      'Kota pesisir utara dengan jajanan tradisional ketan kratok bertabur kelapa parut dan juruh gula merah.',
    distanceFromBojonegoroKm: 202,
    path: 'M 614 294 A 11 11 0 1 0 636 294 A 11 11 0 1 0 614 294 Z',
    labelX: 625,
    labelY: 312,
    fillColor: '#F28B82',
  },
  {
    id: 'lumajang',
    name: 'Kab. Lumajang',
    type: 'kabupaten',
    specialtyFood: 'Keripik Pisang Agung & Kue Latok',
    culinaryStory:
      'Berada di kaki Gunung Semeru, terkenal sebagai Kota Pisang penghasil pisang agung berukuran besar.',
    distanceFromBojonegoroKm: 242,
    path: 'M 526 355 L 626 360 L 622 468 L 522 474 Z',
    labelX: 574,
    labelY: 416,
    fillColor: '#FFF0F3',
  },
  {
    id: 'jember',
    name: 'Kab. Jember',
    type: 'kabupaten',
    specialtyFood: 'Suwar-Suwir & Prol Tape',
    culinaryStory:
      'Penghasil olahan tape singkong kreatif seperti prol tape lembut dan permen tradisional suwar-suwir.',
    distanceFromBojonegoroKm: 288,
    path: 'M 626 360 L 748 368 L 742 470 L 622 468 Z',
    labelX: 685,
    labelY: 418,
    fillColor: '#DCEBFF',
  },
  {
    id: 'bondowoso',
    name: 'Kab. Bondowoso',
    type: 'kabupaten',
    specialtyFood: 'Tape Manis Bondowoso',
    culinaryStory:
      'Dijuluki Kota Tape karena tape singkong manis lembutnya yang dikemas dalam besek bambu tradisional.',
    distanceFromBojonegoroKm: 278,
    path: 'M 682 298 L 768 308 L 752 368 L 680 364 Z',
    labelX: 724,
    labelY: 336,
    fillColor: '#CDEFE3',
  },
  {
    id: 'situbondo',
    name: 'Kab. Situbondo',
    type: 'kabupaten',
    specialtyFood: 'Nasi Sodu & Tajin Palappa',
    culinaryStory:
      'Wilayah pesisir utara ujung timur yang terkenal dengan bubur gurih berbumbu kacang bernama Tajin Palappa.',
    distanceFromBojonegoroKm: 282,
    path: 'M 682 252 L 832 255 L 828 310 L 682 298 Z',
    labelX: 758,
    labelY: 280,
    fillColor: '#E9DDFB',
  },
  {
    id: 'banyuwangi',
    name: 'Kab. Banyuwangi',
    type: 'kabupaten',
    specialtyFood: 'Sego Tempong & Rujak Soto',
    culinaryStory:
      'Ujung timur Pulau Jawa dengan kuliner unik Rujak Soto—perpaduan rujak sayur petis dan kuah soto hangat!',
    distanceFromBojonegoroKm: 372,
    path: 'M 768 308 L 892 315 L 882 470 L 742 470 L 748 368 Z',
    labelX: 822,
    labelY: 394,
    fillColor: '#FFE7B8',
  },

  // === PULAU MADURA ===
  {
    id: 'bangkalan',
    name: 'Kab. Bangkalan',
    type: 'kabupaten',
    specialtyFood: 'Bebek Sinjay & Nasi Serpang',
    culinaryStory:
      'Gerbang Pulau Madura yang populer dengan Bebek Sinjay renyah beserta sambal pencit mangga muda segar.',
    distanceFromBojonegoroKm: 138,
    path: 'M 505 112 L 588 106 L 588 172 L 508 168 Z',
    labelX: 546,
    labelY: 140,
    fillColor: '#FFE7B8',
  },
  {
    id: 'sampang',
    name: 'Kab. Sampang',
    type: 'kabupaten',
    specialtyFood: 'Kaldu Kokot & Bebek Songkem',
    culinaryStory:
      'Daerah tengah Madura dengan sajian kaldu kacang hijau berbumbu rempah bersama kikil gurih.',
    distanceFromBojonegoroKm: 192,
    path: 'M 588 106 L 664 104 L 664 172 L 588 172 Z',
    labelX: 626,
    labelY: 140,
    fillColor: '#CDEFE3',
  },
  {
    id: 'pamekasan',
    name: 'Kab. Pamekasan',
    type: 'kabupaten',
    specialtyFood: 'Sate Lalat & Campor Lorjuk',
    culinaryStory:
      'Terkenal dengan Sate Lalat—sate daging cincang berukuran kecil berbumbu kacang kecap khas Madura.',
    distanceFromBojonegoroKm: 224,
    path: 'M 664 104 L 740 100 L 740 168 L 664 172 Z',
    labelX: 702,
    labelY: 138,
    fillColor: '#FFF0F3',
  },
  {
    id: 'sumenep',
    name: 'Kab. Sumenep',
    type: 'kabupaten',
    specialtyFood: 'Kaldu Sumenep & Apen Manis',
    culinaryStory:
      'Ujung timur Madura dengan warisan keraton dan kuliner kaldu sumenep serta kue apen kelapa gula aren.',
    distanceFromBojonegoroKm: 274,
    path: 'M 740 100 L 856 96 L 848 162 L 740 168 Z',
    labelX: 796,
    labelY: 132,
    fillColor: '#DCEBFF',
  },
];

export const MAP_SCALE_INFO = {
  scaleText: '1 : 500.000',
  cmToKm: 5, // 1 cm = 500.000 cm = 5 km
};
