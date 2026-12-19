import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Lightbulb,
  Minus,
  RotateCcw,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { LevelId } from '../types/game';
import {
  playBoilingSotoSound,
  playSimmeringRawonSound,
  playSoftBellSound,
} from '../utils/soundEngine';
import { InteractiveMapRuler } from './InteractiveMapRuler';
import { InteractiveMixingBowl } from './InteractiveMixingBowl';
import { InteractiveSotoPot } from './InteractiveSotoPot';

interface PraktikNenekViewProps {
  levelId: LevelId;
  isAlreadyDone: boolean;
  studentName?: string;
  gender?: 'cewek' | 'cowok';
  nextStageLabel?: string;
  onMarkPraktikDone?: () => void;
  onCompletePraktik: () => void;
}

export const PraktikNenekView: React.FC<PraktikNenekViewProps> = ({
  levelId,
  isAlreadyDone,
  studentName = 'Siswa',
  gender = 'cewek',
  nextStageLabel = 'Lanjut ke Pesan Masuk Pelanggan',
  onMarkPraktikDone,
  onCompletePraktik,
}) => {
  // === LEVEL 1: Adonan Ledre Bojonegoro (Konsep Rasio) ===
  const [riceScoops, setRiceScoops] = useState(0);
  const [tapiocaScoops, setTapiocaScoops] = useState(0);
  const [sugarScoops, setSugarScoops] = useState(0);
  const [coconutCups, setCoconutCups] = useState(0);
  const [bananaSlices, setBananaSlices] = useState(0);

  const [mixClicks, setMixClicks] = useState(0);
  const [batterMixed, setBatterMixed] = useState(false);
  const [pouringItem, setPouringItem] = useState<{ img: string; label: string } | null>(null);
  const REQUIRED_MIX_CLICKS = 5;

  // === LEVEL 2: Simulasi Perjalanan Contoh (Gresik 19 cm = 95 km) & Masak Soto ===
  const [confirmedCities, setConfirmedCities] = useState<Array<'tuban' | 'lamongan' | 'gresik'>>(
    isAlreadyDone ? ['gresik'] : []
  );
  const [travelScale, setTravelScale] = useState<2 | 3>(2);
  const [sotoAyamSteps, setSotoAyamSteps] = useState<number>(isAlreadyDone ? 2 : 0);
  const [sotoKalduSteps, setSotoKalduSteps] = useState<number>(isAlreadyDone ? 2 : 0);
  const [sotoKoyaSteps, setSotoKoyaSteps] = useState<number>(isAlreadyDone ? 2 : 0);
  const [sotoMixClicks, setSotoMixClicks] = useState<number>(isAlreadyDone ? 5 : 0);
  const [sotoMixed, setSotoMixed] = useState<boolean>(isAlreadyDone);
  const [sotoPourDrop, setSotoPourDrop] = useState<{ emoji: string; label: string } | null>(null);

  // === LEVEL 3: Rawon & Belanja Hemat (Laju Perubahan Satuan) ===
  const [scaleLeftChecked, setScaleLeftChecked] = useState(isAlreadyDone);
  const [scaleRightChecked, setScaleRightChecked] = useState(isAlreadyDone);
  const [pickedCheaperExample, setPickedCheaperExample] = useState<'red' | 'green' | null>(
    isAlreadyDone ? 'green' : null
  );
  const [stoveHours, setStoveHours] = useState(isAlreadyDone ? 2 : 0);
  const [rawonPracticeHasMeat, setRawonPracticeHasMeat] = useState(isAlreadyDone);
  const [rawonPracticeHasBroth, setRawonPracticeHasBroth] = useState(isAlreadyDone);
  const [rawonPracticeClicks, setRawonPracticeClicks] = useState(isAlreadyDone ? 5 : 0);
  const [rawonPracticeMixed, setRawonPracticeMixed] = useState(isAlreadyDone);
  const [rawonPracticePour, setRawonPracticePour] = useState<{ emoji: string; label: string } | null>(
    null
  );

  // === LEVEL 4: Festival Kuliner Jatim (Integrasi) ===
  const [sinomKunyit, setSinomKunyit] = useState(0);
  const [sinomAsam, setSinomAsam] = useState(0);
  const [festivalRouteStep, setFestivalRouteStep] = useState(0);
  const [loadedBoxes, setLoadedBoxes] = useState(0);
  const [showL4Hints, setShowL4Hints] = useState<{
    sinom: boolean;
    route: boolean;
    boxes: boolean;
  }>({ sinom: false, route: false, boxes: false });

  const [nenekFeedback, setNenekFeedback] = useState<string>(
    isAlreadyDone
      ? levelId === 'level2'
        ? 'Rute contoh Bojonegoro ke Gresik dan masakan Sotomu sudah tepat! Kamu siap menerima pesan masuk Pak Hendro.'
        : levelId === 'level3'
          ? 'Hebat! Kamu sudah paham cara membandingkan harga per 1 gram dan mengatur jam kompor Rawon. Sekarang kamu siap menerima pesanan!'
          : 'Rasanya sudah enak. Kamu pantas untuk meneruskan Warung Mbah Joyo ini. Kamu bisa langsung menerima pesanan.'
      : levelId === 'level2'
        ? 'Yuk latihan 2 langkah Level 2: (1) Ukur rute contoh Bojonegoro → Gresik di penggaris peta (1 cm = 5 km), lalu (2) Racik & aduk Soto di panci sesuai skala!'
        : levelId === 'level3'
          ? 'Yuk latihan 2 langkah mudah bersama Nenek: (1) Ketuk dua kantong kluwek contoh untuk cek harga per gram lalu pilih yang termurah, (2) Atur jam kompor untuk 20 porsi & aduk panci Rawon!'
          : 'Ikuti 3 soal latihan bersama Nenek di bawah: hitung dulu perbandingannya, jarak skalanya, dan jumlah paketnya, lalu tekan tombol sesuai hasil hitunganmu!'
  );
  const [practiceCompleted, setPracticeCompleted] = useState<boolean>(isAlreadyDone);
  const nenekHeaderRef = useRef<HTMLDivElement | null>(null);
  const bakeBtnRef = useRef<HTMLButtonElement | null>(null);
  const travelPackRef = useRef<HTMLDivElement | null>(null);

  const triggerTakeoverSequence = () => {
    setPracticeCompleted(true);
    onMarkPraktikDone?.();
    playSoftBellSound();
    setNenekFeedback(
      levelId === 'level2'
        ? 'Rute perjalanan dan skala petamu sudah tepat! Kamu siap menerima pesanan pengiriman luar kota.'
        : levelId === 'level3'
          ? 'Pintar sekali! Kamu sudah mahir menghitung harga per 1 satuan dan mengatur jam masak. Sekarang buka pesan masuk pelanggan yuk!'
          : 'Rasanya sudah enak. Kamu pantas untuk meneruskan Warung Mbah Joyo ini. Kamu bisa langsung menerima pesanan.'
    );
    window.setTimeout(() => {
      nenekHeaderRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 120);
  };

  const studentImg =
    gender === 'cowok'
      ? '/dapur-rasio/src/assets/images/karakter_cucu_cowok_1797407447597.jpg'
      : '/dapur-rasio/src/assets/images/karakter_cucu_cewek_1797407448725.jpg';

  const triggerPourEffect = (img: string, label: string) => {
    setPouringItem({ img, label });
    setMixClicks(0);
    setBatterMixed(false);
    setTimeout(() => setPouringItem(null), 640);
  };

  // Level 1 helpers
  const totalScoops = riceScoops + tapiocaScoops + sugarScoops + coconutCups + bananaSlices;
  const fillPercent = Math.min(100, Math.round((totalScoops / 8) * 100));
  const isMainRatioBalanced =
    riceScoops > 0 &&
    tapiocaScoops > 0 &&
    sugarScoops > 0 &&
    riceScoops === 3 * tapiocaScoops &&
    sugarScoops === 2 * tapiocaScoops;

  const handleMixClick = () => {
    if (totalScoops === 0) {
      setNenekFeedback('Mangkuknya masih kosong, Nak! Pencet tombol + Tuang di sebelah kiri dulu ya.');
      return;
    }
    if (batterMixed) return;

    const next = Math.min(REQUIRED_MIX_CLICKS, mixClicks + 1);
    setMixClicks(next);

    if (next < REQUIRED_MIX_CLICKS) {
      setNenekFeedback(
        `${studentName} mengaduk adonan bersama Nenek... (${next} / ${REQUIRED_MIX_CLICKS} kali ketuk)`
      );
    } else {
      setBatterMixed(true);
      playSoftBellSound();
      setNenekFeedback(
        'Kling! Adonan sudah tercampur merata! Sekarang tekan tombol "Sekarang Panggang & Cek Rasio Ledre".'
      );
      window.setTimeout(() => {
        bakeBtnRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 160);
    }
  };

  const handleBakeLedre = () => {
    if (!batterMixed) {
      setNenekFeedback(
        'Aduk dulu adonannya 5 kali sampai muncul tulisan "Kling! Adonan sudah tercampur!" ya, Nak!'
      );
      return;
    }
    const isExactRatio = isMainRatioBalanced && coconutCups >= 1 && bananaSlices >= 1;

    if (isExactRatio) {
      triggerTakeoverSequence();
    } else if (!isMainRatioBalanced) {
      setNenekFeedback(
        'Takaran tepung & gula belum pas! Coba buat Tepung Beras 3×, Tapioka 1×, dan Gula 2× (atau kelipatannya seperti 6 : 2 : 4 dengan semua dikali 2).'
      );
    } else {
      setNenekFeedback(
        'Rasio tepung & gulanya sudah pas! Tinggal tambahkan minimal 1× Santan Cair dan 1× Pisang Raja ya, Nak.'
      );
    }
  };

  const resetLevel1 = () => {
    setRiceScoops(0);
    setTapiocaScoops(0);
    setSugarScoops(0);
    setCoconutCups(0);
    setBananaSlices(0);
    setMixClicks(0);
    setBatterMixed(false);
    setNenekFeedback(
      'Mangkuk sudah dibersihkan! Ikuti panduan: tuang 3× Tepung Beras, 1× Tapioka, 2× Gula, ditambah Santan & Pisang.'
    );
  };

  // Level 2 travel & Soto cooking check (focused strictly on Lamongan)
  const triggerSotoPour = (emoji: string, label: string) => {
    setSotoPourDrop({ emoji, label });
    setSotoMixClicks(0);
    setSotoMixed(false);
    window.setTimeout(() => setSotoPourDrop(null), 620);
  };

  const handleSotoMixClick = () => {
    if (sotoAyamSteps + sotoKalduSteps + sotoKoyaSteps === 0) {
      setNenekFeedback('Panci sotonya masih kosong! Masukkan Ayam, Kaldu, atau Koya di sebelah kiri dulu ya.');
      return;
    }
    if (sotoMixed) return;
    playBoilingSotoSound();
    const next = Math.min(REQUIRED_MIX_CLICKS, sotoMixClicks + 1);
    setSotoMixClicks(next);
    if (next >= REQUIRED_MIX_CLICKS) {
      setSotoMixed(true);
      playSoftBellSound();
      setNenekFeedback(
        'Kling! Kuah Soto Lamongan sudah harum & merata! Sekarang tekan tombol selesai di bawah.'
      );
    } else {
      setNenekFeedback(
        `${studentName} mengaduk kuah Soto Lamongan... (${next} / ${REQUIRED_MIX_CLICKS} kali aduk)`
      );
    }
  };

  const handleConfirmCityPin = (cityId: 'tuban' | 'lamongan' | 'gresik') => {
    setConfirmedCities((prev) => (prev.includes(cityId) ? prev : [...prev, cityId]));
    playSoftBellSound();
    setNenekFeedback(
      'Mantap! Contoh rute Bojonegoro → Gresik (19 cm = 95 km) dicatat. Sekarang lanjut memperbesar resep & memasak Soto di bawah!'
    );
    window.setTimeout(() => {
      travelPackRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 180);
  };

  const handleCheckTravelPractice = () => {
    const hasGresik = confirmedCities.includes('gresik');
    const sotoOk =
      sotoAyamSteps === travelScale &&
      sotoKalduSteps === travelScale &&
      sotoKoyaSteps === travelScale;

    if (!hasGresik) {
      setNenekFeedback(
        'Langkah 1 belum selesai: ketuk "Ukur ke Gresik (19 cm)" di peta lalu tekan "Catat Rute Gresik" dulu ya!'
      );
      return;
    }
    if (!sotoOk) {
      setNenekFeedback(
        `Langkah 2 belum pas: karena kamu memilih ${4 * travelScale} porsi (Skala ${travelScale}× dari 4 porsi), masukkan setiap bahan sebanyak ${travelScale}× agar semua dikali ${travelScale}!`
      );
      return;
    }
    if (!sotoMixed) {
      setNenekFeedback(
        'Aduk dulu kuah sotonya di panci 5 kali sampai muncul tanda "Kling! Kuah Soto sudah harum & merata!" ya!'
      );
      return;
    }
    triggerTakeoverSequence();
  };

  // Level 3 check & Rawon pot helpers
  const triggerRawonPracticePour = (emoji: string, label: string) => {
    setRawonPracticePour({ emoji, label });
    setRawonPracticeClicks(0);
    setRawonPracticeMixed(false);
    window.setTimeout(() => setRawonPracticePour(null), 600);
  };

  const handleRawonPracticeMixClick = () => {
    if (!rawonPracticeHasMeat && !rawonPracticeHasBroth) {
      setNenekFeedback('Masukkan dulu Daging & Kluwek serta Kaldu Sapi ke panci Rawon di kanan ya!');
      return;
    }
    if (rawonPracticeMixed) return;
    playSimmeringRawonSound();
    const next = Math.min(REQUIRED_MIX_CLICKS, rawonPracticeClicks + 1);
    setRawonPracticeClicks(next);
    if (next >= REQUIRED_MIX_CLICKS) {
      setRawonPracticeMixed(true);
      playSoftBellSound();
      setNenekFeedback(
        'Kling! Kuah Rawon contoh sudah harum! Sekarang tekan tombol "Selesaikan Praktik Rawon Bersama Nenek".'
      );
    } else {
      setNenekFeedback(
        `${studentName} mengaduk kuah Rawon bersama Nenek... (${next} / ${REQUIRED_MIX_CLICKS})`
      );
    }
  };

  const handleCheckRawonPractice = () => {
    if (!scaleLeftChecked || !scaleRightChecked || pickedCheaperExample !== 'green') {
      setNenekFeedback(
        'Langkah 1 belum selesai: ketuk kedua kantong contoh untuk cek harga per gramnya, lalu pilih yang paling murah (Rp45/gram)!'
      );
      return;
    }
    if (stoveHours !== 2) {
      setNenekFeedback(
        'Langkah 2 belum pas: jika 1 jam bisa memasak 10 porsi, maka untuk 20 porsi butuh 20 ÷ 10 = 2 jam!'
      );
      return;
    }
    if (!rawonPracticeHasMeat || !rawonPracticeHasBroth || !rawonPracticeMixed) {
      setNenekFeedback(
        'Masukkan bahan Rawon contoh ke panci lalu ketuk panci 5× sampai muncul "Kling!" ya, Nak!'
      );
      return;
    }
    triggerTakeoverSequence();
  };

  // Level 4 check
  const handleCheckFestivalPractice = () => {
    const okSinom = sinomKunyit > 0 && sinomAsam > 0 && sinomKunyit === 2 * sinomAsam;
    if (okSinom && festivalRouteStep === 2 && loadedBoxes === 5) {
      triggerTakeoverSequence();
    } else if (!okSinom) {
      setNenekFeedback(
        'Langkah 1 belum pas: coba hitung lagi perbandingan Kunyit : Asam jika resep memakai 2/3 bagian air kunyit dan 1/3 bagian air asam!'
      );
    } else if (festivalRouteStep !== 2) {
      setNenekFeedback(
        'Langkah 2 belum selesai: ketuk tombol rute sampai tiba di kota tujuan akhir!'
      );
    } else {
      setNenekFeedback(
        'Langkah 3 belum selesai: hitung total kotak untuk 5 jam (30 kotak/jam), lalu ketuk tombol muat sampai seluruh kotak masuk!'
      );
    }
  };

  const level1Ingredients = [
    {
      name: 'Tepung Beras',
      targetHint: 'Contoh dasar: 3×',
      img: '/dapur-rasio/src/assets/images/bahan_tepung_beras_1796876806009.jpg',
      unit: '50 g / takar',
      count: riceScoops,
      color: 'bg-[#FFF9EC] border-[#F2C97D]',
      onAdd: () => {
        setRiceScoops((v) => v + 1);
        triggerPourEffect('/dapur-rasio/src/assets/images/bahan_tepung_beras_1796876806009.jpg', 'Tepung Beras');
        setNenekFeedback('Tuang 1 takar tepung beras! Teruskan sesuai rasio 3 : 1 : 2 ya, Nak.');
      },
      onRemove: () => {
        setRiceScoops((v) => Math.max(0, v - 1));
        setMixClicks(0);
        setBatterMixed(false);
      },
    },
    {
      name: 'Tepung Tapioka',
      targetHint: 'Contoh dasar: 1×',
      img: '/dapur-rasio/src/assets/images/bahan_tepung_tapioka_1796876805400.jpg',
      unit: '50 g / takar',
      count: tapiocaScoops,
      color: 'bg-[#F5F9FF] border-[#C7DFF8]',
      onAdd: () => {
        setTapiocaScoops((v) => v + 1);
        triggerPourEffect(
          '/dapur-rasio/src/assets/images/bahan_tepung_tapioka_1796876805400.jpg',
          'Tepung Tapioka'
        );
        setNenekFeedback('Tepung tapioka dituang! Ini yang bikin kulit Ledre renyah.');
      },
      onRemove: () => {
        setTapiocaScoops((v) => Math.max(0, v - 1));
        setMixClicks(0);
        setBatterMixed(false);
      },
    },
    {
      name: 'Gula Pasir',
      targetHint: 'Contoh dasar: 2×',
      img: '/dapur-rasio/src/assets/images/bahan_gula_pasir_1796876806436.jpg',
      unit: '50 g / takar',
      count: sugarScoops,
      color: 'bg-[#FFF0F3] border-[#F6C8CF]',
      onAdd: () => {
        setSugarScoops((v) => v + 1);
        triggerPourEffect('/dapur-rasio/src/assets/images/bahan_gula_pasir_1796876806436.jpg', 'Gula Pasir');
        setNenekFeedback('Gula pasir masuk! Jaga rasionya supaya manisnya pas.');
      },
      onRemove: () => {
        setSugarScoops((v) => Math.max(0, v - 1));
        setMixClicks(0);
        setBatterMixed(false);
      },
    },
    {
      name: 'Santan Cair',
      targetHint: 'Minimal 1×',
      img: '/dapur-rasio/src/assets/images/bahan_santan_cair_1796876806676.jpg',
      unit: '250 ml / gelas',
      count: coconutCups,
      color: 'bg-[#F2FBF7] border-[#9AD8C2]',
      onAdd: () => {
        setCoconutCups((v) => v + 1);
        triggerPourEffect('/dapur-rasio/src/assets/images/bahan_santan_cair_1796876806676.jpg', 'Santan Cair');
        setNenekFeedback('Santan cair dituang lembut ke dalam mangkuk!');
      },
      onRemove: () => {
        setCoconutCups((v) => Math.max(0, v - 1));
        setMixClicks(0);
        setBatterMixed(false);
      },
    },
    {
      name: 'Pisang Raja Halus',
      targetHint: 'Minimal 1×',
      img: '/dapur-rasio/src/assets/images/bahan_pisang_raja_1796876806283.jpg',
      unit: '100 g / potong',
      count: bananaSlices,
      color: 'bg-[#FFE7B8]/55 border-[#F5C57A]',
      onAdd: () => {
        setBananaSlices((v) => v + 1);
        triggerPourEffect('/dapur-rasio/src/assets/images/bahan_pisang_raja_1796876806283.jpg', 'Pisang Raja');
        setNenekFeedback('Harumnya pisang raja asli Bojonegoro!');
      },
      onRemove: () => {
        setBananaSlices((v) => Math.max(0, v - 1));
        setMixClicks(0);
        setBatterMixed(false);
      },
    },
  ];

  return (
    <div className="space-y-5">
      {/* Header: Travel Expedition for Level 2, Nenek Kitchen for Level 1/3/4 */}
      <div
        ref={nenekHeaderRef}
        className={`kawaii-card scroll-mt-24 overflow-hidden p-5 ${
          levelId === 'level2'
            ? 'bg-gradient-to-r from-[#DCEBFF] via-[#FFFDF6] to-[#CDEFE3]'
            : 'bg-gradient-to-r from-[#FFF9EC] via-[#FFF0F3] to-[#F2FBF7]'
        }`}
      >
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <div className="relative shrink-0">
            <img
              src={
                levelId === 'level2'
                  ? studentImg
                  : '/dapur-rasio/src/assets/images/karakter_nenek_dapur_1796874327918.jpg'
              }
              alt={levelId === 'level2' ? `${studentName} Siap Perjalanan Peta` : 'Nenek di Dapur Bojonegoro'}
              referrerPolicy="no-referrer"
              className="h-28 w-28 rounded-[22px] border-4 border-white object-cover shadow-md"
            />
            <span className="absolute -right-2 -bottom-2 rounded-full bg-[#FFE7B8] px-2.5 py-0.5 text-[11px] font-extrabold text-[#6B4A14] shadow-xs">
              {levelId === 'level2' ? 'Kurir Peta' : 'Nenek'}
            </span>
          </div>

          <div className="flex-1 space-y-2 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#1D5B47] px-3 py-1 text-xs font-extrabold text-white">
                {levelId === 'level2' ? (
                  <>
                    <Compass className="h-3.5 w-3.5" /> Simulasi Perjalanan & Skala Peta
                  </>
                ) : (
                  <>
                    <Utensils className="h-3.5 w-3.5" /> Praktik Bersama Nenek
                  </>
                )}
              </span>
              {practiceCompleted && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#CDEFE3] px-3 py-1 text-xs font-extrabold text-[#1D5B47]">
                  <CheckCircle2 className="h-3.5 w-3.5" />{' '}
                  {levelId === 'level2' ? 'Rute Siap & Bisa Terima Pesanan!' : 'Enak & Siap Terima Pesanan!'}
                </span>
              )}
            </div>

            <div className="rounded-2xl border-2 border-white bg-white/95 px-4 py-3 shadow-2xs">
              <p className="font-display text-sm font-bold text-[#4A354A] sm:text-base">
                “{nenekFeedback}”
              </p>
            </div>

            <AnimatePresence>
              {practiceCompleted && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#80C8AE] bg-[#CDEFE3] px-4 py-2.5 text-xs font-extrabold text-[#1D5B47] shadow-sm"
                >
                  <span>
                    ✨ Kamu sudah siap membuka kotak pesan masuk untuk menerima pesanan pelanggan!
                  </span>
                  <button
                    type="button"
                    onClick={onCompletePraktik}
                    className="kawaii-btn btn-cta-beacon inline-flex items-center gap-1.5 bg-[#1D5B47] px-4 py-2 text-xs text-white"
                  >
                    {nextStageLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Clear & Simple Practice Guide */}
      <div className="kawaii-card border-[#F5C57A] bg-[#FFFDF8] p-4 sm:p-5">
        <p className="font-display text-base font-extrabold text-[#D96860]">
          {levelId === 'level2'
            ? '🗺️ Panduan Singkat Simulasi Perjalanan & Skala'
            : '📋 Panduan Singkat Praktik Bersama Nenek'}
        </p>

        {levelId === 'level1' && (
          <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#EFE2D3] bg-[#FFF9EC] p-3 text-xs leading-relaxed text-[#4A354A]">
              <p className="font-display font-extrabold text-[#872924]">Langkah 1 · Tuang Bahan</p>
              <p className="mt-1 font-semibold">
                Pencet <strong>3× Tepung Beras</strong>, <strong>1× Tapioka</strong>, dan{' '}
                <strong>2× Gula Pasir</strong> (atau kelipatannya seperti{' '}
                <span className="math-expr font-bold">6 : 2 : 4</span> saat semua dikali 2).
                Tambahkan minimal <strong>1× Santan</strong> & <strong>1× Pisang Raja</strong>.
              </p>
            </div>
            <div className="rounded-2xl border border-[#EFE2D3] bg-[#FFF9EC] p-3 text-xs leading-relaxed text-[#4A354A]">
              <p className="font-display font-extrabold text-[#1D5B47]">Langkah 2 · Aduk 5× </p>
              <p className="mt-1 font-semibold">
                Ketuk mangkuk atau tombol <strong>Aduk Adonan</strong> sebanyak{' '}
                <strong>5 kali</strong> hingga muncul tanda{' '}
                <em>“Kling! Adonan sudah tercampur!”</em>.
              </p>
            </div>
            <div className="rounded-2xl border border-[#EFE2D3] bg-[#FFF9EC] p-3 text-xs leading-relaxed text-[#4A354A]">
              <p className="font-display font-extrabold text-[#2C4770]">Langkah 3 · Panggang</p>
              <p className="mt-1 font-semibold">
                Tekan tombol <strong>Sekarang Panggang & Cek Rasio Ledre</strong> agar Nenek
                mencicipinya.
              </p>
            </div>
          </div>
        )}

        {levelId === 'level2' && (
          <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#EFE2D3] bg-[#FFF9EC] p-3 text-xs leading-relaxed text-[#4A354A]">
              <p className="font-display font-extrabold text-[#2C4770]">
                Langkah 1 · Ukur Contoh Rute ke Gresik
              </p>
              <p className="mt-1 font-semibold">
                Ketuk <strong>Ukur ke Gresik (19 cm)</strong> di peta, lihat hitungan{' '}
                <span className="math-expr">1 cm = 5 km</span> di bawahnya, lalu ketuk{' '}
                <strong>Catat Rute Gresik</strong>.
              </p>
            </div>
            <div className="rounded-2xl border border-[#EFE2D3] bg-[#FFF9EC] p-3 text-xs leading-relaxed text-[#4A354A]">
              <p className="font-display font-extrabold text-[#1D5B47]">
                Langkah 2 · Masak & Perbesar Resep Soto
              </p>
              <p className="mt-1 font-semibold">
                Pilih <strong>8 Porsi (2×)</strong> atau <strong>12 Porsi (3×)</strong>, tuang
                bahan ke <strong>Panci Soto</strong>, lalu ketuk panci <strong>5×</strong> untuk
                mengaduknya hingga harum!
              </p>
            </div>
          </div>
        )}

        {levelId === 'level3' && (
          <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#EFE2D3] bg-[#FFF9EC] p-3 text-xs leading-relaxed text-[#4A354A]">
              <p className="font-display font-extrabold text-[#872924]">
                Langkah 1 · Cek Harga per 1 Gram
              </p>
              <p className="mt-1 font-semibold">
                Ketuk kedua kantong contoh untuk melihat harga per gramnya, lalu pilih kantong yang
                paling hemat!
              </p>
            </div>
            <div className="rounded-2xl border border-[#EFE2D3] bg-[#FFF9EC] p-3 text-xs leading-relaxed text-[#4A354A]">
              <p className="font-display font-extrabold text-[#4D3B73]">
                Langkah 2 · Atur Jam Masak & Aduk Rawon
              </p>
              <p className="mt-1 font-semibold">
                Atur jam kompor untuk <strong>20 porsi</strong> (kecepatan 10 porsi/jam), masukkan
                bahan ke panci, lalu aduk <strong>5×</strong>!
              </p>
            </div>
          </div>
        )}

        {levelId === 'level4' && (
          <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#EFE2D3] bg-[#FFF9EC] p-3 text-xs leading-relaxed text-[#4A354A]">
              <p className="font-display font-extrabold text-[#872924]">Langkah 1 · Soal Es Sinom</p>
              <p className="mt-1 font-semibold">
                Hitung dulu perbandingan Kunyit : Asam pada kartu 1 di Meja Persiapan Festival,
                lalu tuang takarannya.
              </p>
            </div>
            <div className="rounded-2xl border border-[#EFE2D3] bg-[#FFF9EC] p-3 text-xs leading-relaxed text-[#4A354A]">
              <p className="font-display font-extrabold text-[#2C4770]">Langkah 2 · Soal Rute Kota</p>
              <p className="mt-1 font-semibold">
                Hitung jarak sebenarnya pada peta skala 1 cm = 5 km, lalu telusuri rutenya hingga
                kota tujuan akhir.
              </p>
            </div>
            <div className="rounded-2xl border border-[#EFE2D3] bg-[#FFF9EC] p-3 text-xs leading-relaxed text-[#4A354A]">
              <p className="font-display font-extrabold text-[#1D5B47]">Langkah 3 · Soal Muat Paket</p>
              <p className="mt-1 font-semibold">
                Hitung total kotak pesanan selama 5 jam produksi, lalu muat ke truk. Klik tombol{' '}
                <em>Petunjuk</em> pada kartu jika butuh bantuan!
              </p>
            </div>
          </div>
        )}
      </div>

      {/* === LEVEL 1 INTERACTIVE KITCHEN: ADONAN LEDRE === */}
      {levelId === 'level1' && (
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left: Clickable Ingredient Pictures */}
          <div className="kawaii-card space-y-3 bg-white p-5 lg:col-span-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-extrabold text-[#4A354A]">
                1. Pencet Bahan untuk Menuang
              </h3>
              <button
                type="button"
                onClick={resetLevel1}
                className="inline-flex items-center gap-1 rounded-full bg-[#FFF0F3] px-3 py-1 text-xs font-bold text-[#872924] hover:bg-[#FFE0E6]"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Ulangi
              </button>
            </div>
            <p className="text-xs text-[#6B526B]">
              <strong>👆 Klik di sini pada kartu bahan</strong> untuk menuang ke mangkuk (patokan
              dasar: <strong>3 Beras : 1 Tapioka : 2 Gula</strong> atau dikali 2 menjadi 6 : 2 : 4).
            </p>

            <div className="grid gap-2.5">
              {level1Ingredients.map((ing) => (
                <div
                  key={ing.name}
                  className={`flex items-center justify-between gap-2 rounded-2xl border-2 px-3 py-2.5 ${ing.color}`}
                >
                  <button
                    type="button"
                    onClick={ing.onAdd}
                    className="flex flex-1 items-center gap-3 text-left transition-transform active:scale-95"
                  >
                    <img
                      src={ing.img}
                      alt={ing.name}
                      referrerPolicy="no-referrer"
                      className="h-12 w-12 shrink-0 rounded-xl border-2 border-white object-cover shadow-2xs"
                    />
                    <div>
                      <p className="font-display text-sm font-extrabold text-[#4A354A]">
                        + {ing.name}
                      </p>
                      <p className="text-[11px] font-semibold text-[#6B526B]">
                        {ing.unit} · <span className="text-[#872924]">{ing.targetHint}</span>
                      </p>
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5">
                    {ing.count > 0 && (
                      <button
                        type="button"
                        onClick={ing.onRemove}
                        aria-label={`Kurangi 1 takar ${ing.name}`}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-[#DFC9D4] bg-white text-[#872924] hover:bg-[#FFF0F3]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                    )}
                    <span className="min-w-[40px] rounded-full bg-white px-2.5 py-1 text-center font-display text-sm font-extrabold text-[#D96860] shadow-2xs tabular-nums">
                      {ing.count}×
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Center & Right: Visible Layered Dough + Manual Multi-Click Mixing Bowl + Bake */}
          <div className="kawaii-card flex flex-col justify-between bg-[#FFFDF9] p-5 lg:col-span-7">
            <div className="space-y-3">
              <h3 className="font-display text-lg font-extrabold text-[#4A354A]">
                2. Mangkuk Adonan Ledre Interaktif
              </h3>

              <InteractiveMixingBowl
                fillPercent={fillPercent}
                hasFlour={riceScoops > 0 || tapiocaScoops > 0}
                hasSugar={sugarScoops > 0}
                hasLiquid={coconutCups > 0}
                hasBanana={bananaSlices > 0}
                mixClicks={mixClicks}
                requiredClicks={REQUIRED_MIX_CLICKS}
                isMixed={batterMixed}
                hasIngredients={totalScoops > 0}
                studentName={studentName}
                studentImg={studentImg}
                pouringItem={pouringItem}
                onMixClick={handleMixClick}
                buttonTextIdle="Aduk Adonan (Ketuk Mangkuk / Tombol Ini)"
              />

              {/* Live Ratio Display with Simple Status */}
              <div className="w-full rounded-2xl border border-[#EFE2D3] bg-white p-3">
                <div className="flex flex-wrap items-center justify-center gap-2 text-center text-xs font-extrabold text-[#4A354A]">
                  <span>
                    Takaran di Mangkuk:{' '}
                    <span className="math-expr text-[#D96860]">
                      {riceScoops} : {tapiocaScoops} : {sugarScoops}
                    </span>{' '}
                    (Tepung Beras : Tapioka : Gula)
                  </span>
                  {isMainRatioBalanced && (
                    <span className="rounded-full bg-[#CDEFE3] px-2.5 py-0.5 text-[11px] font-extrabold text-[#1D5B47]">
                      ✓ Rasio Utama Sudah Pas!
                    </span>
                  )}
                </div>
                <div className="mt-2 flex flex-wrap justify-center gap-2 text-xs font-bold">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#FFE7B8] px-2.5 py-1 text-[#6B4A14] tabular-nums">
                    <img
                      src="/dapur-rasio/src/assets/images/bahan_tepung_beras_1796876806009.jpg"
                      alt=""
                      className="h-4 w-4 rounded-xs object-cover"
                    />
                    {riceScoops * 50} g
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#DCEBFF] px-2.5 py-1 text-[#2C4770] tabular-nums">
                    <img
                      src="/dapur-rasio/src/assets/images/bahan_tepung_tapioka_1796876805400.jpg"
                      alt=""
                      className="h-4 w-4 rounded-xs object-cover"
                    />
                    {tapiocaScoops * 50} g
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#FFF0F3] px-2.5 py-1 text-[#872924] tabular-nums">
                    <img
                      src="/dapur-rasio/src/assets/images/bahan_gula_pasir_1796876806436.jpg"
                      alt=""
                      className="h-4 w-4 rounded-xs object-cover"
                    />
                    {sugarScoops * 50} g
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#CDEFE3] px-2.5 py-1 text-[#1D5B47] tabular-nums">
                    <img
                      src="/dapur-rasio/src/assets/images/bahan_santan_cair_1796876806676.jpg"
                      alt=""
                      className="h-4 w-4 rounded-xs object-cover"
                    />
                    {coconutCups * 250} ml
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#FFF9EC] px-2.5 py-1 text-[#6B526B] tabular-nums">
                    <img
                      src="/dapur-rasio/src/assets/images/bahan_pisang_raja_1796876806283.jpg"
                      alt=""
                      className="h-4 w-4 rounded-xs object-cover"
                    />
                    {bananaSlices * 100} g
                  </span>
                </div>
              </div>
            </div>

            <button
              ref={bakeBtnRef}
              type="button"
              onClick={handleBakeLedre}
              className={`kawaii-btn mt-4 w-full scroll-mt-24 px-4 py-3 text-xs text-white ${
                batterMixed && !practiceCompleted
                  ? 'btn-cta-beacon bg-[#F28B82] hover:bg-[#E7776D]'
                  : batterMixed
                    ? 'bg-[#F28B82] hover:bg-[#E7776D]'
                    : 'bg-[#DFB1AE] hover:bg-[#D49B97]'
              }`}
            >
              🥞 Sekarang Panggang & Cek Rasio Ledre
            </button>
          </div>
        </div>
      )}

      {/* === LEVEL 2 INTERACTIVE TRAVEL SIMULATION (LAMONGAN ONLY) + SOTO POT ANIMATION === */}
      {levelId === 'level2' && (() => {
        const sotoStepsSum = sotoAyamSteps + sotoKalduSteps + sotoKoyaSteps;
        const sotoFillPercent = Math.min(100, Math.round((sotoStepsSum / (travelScale * 3)) * 100));
        return (
        <div className="space-y-5">
          {/* Step 1: Gresik Practice Route Map Ruler */}
          <div className="kawaii-card bg-white p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-extrabold text-[#4A354A]">
                  1. Contoh Latihan: Ukur Rute Bojonegoro → Gresik di Penggaris Peta
                </h3>
                <p className="text-xs text-[#6B526B]">
                  Berlatihlah mengukur rute menuju <strong>Kab. Gresik</strong> dengan skala{' '}
                  <span className="math-expr font-bold">1 cm = 5 km</span> sebelum menerima
                  pesanan pelanggan.
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                  confirmedCities.includes('gresik')
                    ? 'bg-[#CDEFE3] text-[#1D5B47]'
                    : 'bg-[#FFF0F3] text-[#872924]'
                }`}
              >
                {confirmedCities.includes('gresik')
                  ? '✓ Rute Gresik (95 km) Tercatat'
                  : '○ Belum Dicatat'}
              </span>
            </div>

            <InteractiveMapRuler
              mode="travel_practice"
              maxCm={19}
              routeFocus="gresik"
              checkedCities={confirmedCities}
              nextCityId={confirmedCities.includes('gresik') ? null : 'gresik'}
              onConfirmCity={handleConfirmCityPin}
              onScrollToStep2={() =>
                travelPackRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
            />
          </div>

          {/* Step 2: Proportional Soto Lamongan Recipe + Interactive Animated Pot */}
          <div ref={travelPackRef} className="kawaii-card scroll-mt-6 space-y-4 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-extrabold text-[#4A354A]">
                  2. Perbesar Resep & Masak Soto Lamongan di Panci
                </h3>
                <p className="text-xs text-[#6B526B]">
                  Resep dasar <strong>4 porsi</strong>: <strong>400 g Ayam</strong>,{' '}
                  <strong>1.200 ml Kaldu</strong>, dan <strong>60 g Koya</strong>. Pilih target
                  porsi, masukkan semua bahan sesuai kelipatannya, lalu aduk kuah di panci!
                </p>
              </div>

              <div className="flex items-center gap-2">
                {([2, 3] as const).map((scale) => (
                  <button
                    key={scale}
                    type="button"
                    onClick={() => {
                      setTravelScale(scale);
                      setSotoAyamSteps(0);
                      setSotoKalduSteps(0);
                      setSotoKoyaSteps(0);
                      setSotoMixClicks(0);
                      setSotoMixed(false);
                    }}
                    className={`rounded-full border-2 px-4 py-1.5 text-xs font-extrabold transition-all ${
                      travelScale === scale
                        ? 'border-[#1D5B47] bg-[#1D5B47] text-white'
                        : 'border-[#9AD8C2] bg-[#F2FBF7] text-[#1D5B47]'
                    }`}
                  >
                    {4 * scale} Porsi (Skala {scale}×)
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 rounded-2xl border-2 border-[#EFE2D3] bg-[#FFF9EC] px-4 py-3 text-xs text-[#4A354A]">
              <div className="flex flex-wrap items-center justify-center gap-2 font-extrabold text-[#6B4A14]">
                <span>Resep Dasar: 4 Porsi</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#D96860]" />
                <span className="rounded-lg bg-white px-2.5 py-0.5 text-[#D96860]">
                  Skala {travelScale}× ({4 * travelScale} ÷ 4 = {travelScale})
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-[#D96860]" />
                <span className="text-[#1D5B47]">
                  Target: {4 * travelScale} Porsi (Klik tiap bahan {travelScale}×)
                </span>
              </div>
              <p className="rounded-xl bg-white/90 px-3 py-2 text-center leading-relaxed font-semibold text-[#5D455D]">
                <strong className="text-[#872924]">
                  Kenapa Skala {travelScale}× & Harus Diklik {travelScale} Kali?
                </strong>{' '}
                Karena 1 resep dasar hanya untuk <strong>4 porsi</strong>, sedangkan kita mau
                membuat <strong>{4 * travelScale} porsi</strong>. Hitungannya:{' '}
                <strong className="text-[#1D5B47]">
                  {4 * travelScale} ÷ 4 = {travelScale} kali lipat
                </strong>
                . Karena <strong>1× klik = takaran 4 porsi</strong>, kamu harus mengeklik setiap
                tombol bahan sebanyak <strong>{travelScale} kali ({travelScale}×)</strong> agar
                semua bahan membesar adil dan rasa Sotonya tetap pas!
              </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-12">
              {/* Left: Ingredient Pour Buttons */}
              <div className="space-y-2.5 lg:col-span-5">
                {[
                  {
                    emoji: '🍗',
                    label: 'Ayam Suwir',
                    baseAmt: 400,
                    unit: 'g',
                    sub: 'Dasar 4 porsi: 400 g',
                    steps: sotoAyamSteps,
                    onAdd: () => {
                      setSotoAyamSteps((v) => v + 1);
                      triggerSotoPour('🍗', 'Ayam Suwir');
                    },
                    onSub: () => {
                      setSotoAyamSteps((v) => Math.max(0, v - 1));
                      setSotoMixClicks(0);
                      setSotoMixed(false);
                    },
                    cls: 'border-[#F2C97D] bg-[#FFF9EC]',
                    numCls: 'text-[#D96860]',
                  },
                  {
                    emoji: '🍲',
                    label: 'Kaldu Kuning',
                    baseAmt: 1200,
                    unit: 'ml',
                    sub: 'Dasar 4 porsi: 1.200 ml',
                    steps: sotoKalduSteps,
                    onAdd: () => {
                      setSotoKalduSteps((v) => v + 1);
                      triggerSotoPour('🍲', 'Kaldu Kuning');
                    },
                    onSub: () => {
                      setSotoKalduSteps((v) => Math.max(0, v - 1));
                      setSotoMixClicks(0);
                      setSotoMixed(false);
                    },
                    cls: 'border-[#C7DFF8] bg-[#F5F9FF]',
                    numCls: 'text-[#2C4770]',
                  },
                  {
                    emoji: '🍤',
                    label: 'Bubuk Koya',
                    baseAmt: 60,
                    unit: 'g',
                    sub: 'Dasar 4 porsi: 60 g',
                    steps: sotoKoyaSteps,
                    onAdd: () => {
                      setSotoKoyaSteps((v) => v + 1);
                      triggerSotoPour('🍤', 'Bubuk Koya');
                    },
                    onSub: () => {
                      setSotoKoyaSteps((v) => Math.max(0, v - 1));
                      setSotoMixClicks(0);
                      setSotoMixed(false);
                    },
                    cls: 'border-[#9AD8C2] bg-[#F2FBF7]',
                    numCls: 'text-[#1D5B47]',
                  },
                ].map((item) => {
                  const targetTotal = item.baseAmt * travelScale;
                  const currentTotal = item.baseAmt * item.steps;
                  const isDone = item.steps === travelScale;
                  return (
                    <div
                      key={item.label}
                      className={`flex flex-col justify-between gap-2 rounded-2xl border-2 p-3.5 ${item.cls}`}
                    >
                      <button
                        type="button"
                        onClick={item.onAdd}
                        className="flex items-center gap-3 text-left transition-transform active:scale-95"
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-2xl shadow-2xs">
                          {item.emoji}
                        </span>
                        <div>
                          <p className="font-display text-sm font-extrabold text-[#4A354A]">
                            + {item.label}
                          </p>
                          <p className="text-[11px] font-semibold text-[#6B526B]">
                            1× klik = +{item.baseAmt.toLocaleString('id-ID')} {item.unit} (4 porsi) ·
                            Butuh <strong>{travelScale}× klik</strong>
                          </p>
                        </div>
                      </button>

                      <div className="flex items-center justify-between gap-2 border-t border-black/5 pt-2">
                        <span
                          className={`font-display text-xs font-extrabold tabular-nums ${item.numCls}`}
                        >
                          {currentTotal.toLocaleString('id-ID')} /{' '}
                          {targetTotal.toLocaleString('id-ID')} {item.unit}
                        </span>
                        <div className="flex items-center gap-1">
                          {item.steps > 0 && (
                            <button
                              type="button"
                              onClick={item.onSub}
                              className="rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-[#872924] shadow-2xs"
                            >
                              -1×
                            </button>
                          )}
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold tabular-nums ${
                              isDone ? 'bg-[#1D5B47] text-white' : 'bg-white text-[#4A354A]'
                            }`}
                          >
                            {item.steps} / {travelScale}×
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right: Animated Soto Cooking Pot */}
              <div className="flex flex-col justify-between gap-3 lg:col-span-7">
                <InteractiveSotoPot
                  fillPercent={sotoFillPercent}
                  hasAyam={sotoAyamSteps > 0}
                  hasKaldu={sotoKalduSteps > 0}
                  hasKoya={sotoKoyaSteps > 0}
                  mixClicks={sotoMixClicks}
                  requiredClicks={REQUIRED_MIX_CLICKS}
                  isMixed={sotoMixed}
                  hasIngredients={sotoStepsSum > 0}
                  studentName={studentName}
                  studentImg={studentImg}
                  pouringItem={sotoPourDrop}
                  onMixClick={handleSotoMixClick}
                  buttonTextIdle="Aduk Kuah Soto (Ketuk Panci 5×)"
                />

                <button
                  type="button"
                  onClick={handleCheckTravelPractice}
                  className={`kawaii-btn w-full bg-[#1D5B47] py-3.5 text-sm text-white hover:bg-[#164737] ${
                    !practiceCompleted && sotoMixed ? 'btn-cta-beacon' : ''
                  }`}
                >
                  🍲 Siap! Uji Pengiriman {4 * travelScale} Porsi Soto ke Gresik
                </button>
              </div>
            </div>
          </div>
        </div>
        );
      })()}

      {/* === LEVEL 3 INTERACTIVE SCALE, STOVE TIMER & RAWON POT === */}
      {levelId === 'level3' && (
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left: 2 Clear Interactive Practice Steps */}
          <div className="space-y-4 lg:col-span-5">
            {/* Step 1: Compare Unit Price */}
            <div className="kawaii-card space-y-3 bg-white p-5">
              <h3 className="font-display text-base font-extrabold text-[#4A354A]">
                1. Ketuk Kedua Kantong & Pilih yang Termurah
              </h3>
              <p className="text-xs text-[#6B526B]">
                <strong>👆 Klik di sini</strong> pada kedua kantong untuk membagi{' '}
                <strong>Harga ÷ Berat</strong>:
              </p>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setScaleLeftChecked(true);
                    setNenekFeedback('Kantong Merah: Rp10.000 ÷ 200 g = Rp50 per 1 gram.');
                  }}
                  className={`rounded-2xl border-2 p-3 text-center transition-all ${
                    scaleLeftChecked
                      ? 'border-[#C7DFF8] bg-[#F5F9FF]'
                      : 'border-[#EFE2D3] bg-[#FFF9EC] hover:border-[#F5C57A]'
                  }`}
                >
                  <span className="text-2xl">🛍️</span>
                  <p className="mt-1 text-xs font-extrabold text-[#4A354A]">Kantong Merah</p>
                  <p className="text-[11px] font-bold text-[#6B526B]">200 g = Rp10.000</p>
                  {scaleLeftChecked ? (
                    <p className="math-expr mt-1.5 rounded-lg bg-white px-2 py-0.5 text-[11px] font-extrabold text-[#2C4770]">
                      Rp50 / gram
                    </p>
                  ) : (
                    <p className="mt-1.5 text-[10px] font-extrabold text-[#D96860]">
                      👆 Klik di sini
                    </p>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setScaleRightChecked(true);
                    setNenekFeedback(
                      'Kantong Hijau: Rp22.500 ÷ 500 g = Rp45 per 1 gram.'
                    );
                  }}
                  className={`rounded-2xl border-2 p-3 text-center transition-all ${
                    scaleRightChecked
                      ? 'border-[#C7DFF8] bg-[#F5F9FF]'
                      : 'border-[#EFE2D3] bg-[#FFF9EC] hover:border-[#F5C57A]'
                  }`}
                >
                  <span className="text-2xl">🛍️</span>
                  <p className="mt-1 text-xs font-extrabold text-[#4A354A]">Kantong Hijau</p>
                  <p className="text-[11px] font-bold text-[#6B526B]">500 g = Rp22.500</p>
                  {scaleRightChecked ? (
                    <p className="math-expr mt-1.5 rounded-lg bg-white px-2 py-0.5 text-[11px] font-extrabold text-[#2C4770]">
                      Rp45 / gram
                    </p>
                  ) : (
                    <p className="mt-1.5 text-[10px] font-extrabold text-[#D96860]">
                      👆 Klik di sini
                    </p>
                  )}
                </button>
              </div>

              {scaleLeftChecked && scaleRightChecked && (
                <div className="rounded-xl border border-[#EFE2D3] bg-[#FFFDF9] p-3">
                  <p className="text-xs font-extrabold text-[#4A354A]">
                    👆 Klik pilihanmu: Mana yang lebih murah harga per 1 gramnya?
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setPickedCheaperExample('red');
                        setNenekFeedback('Ups, Rp50/gram lebih mahal daripada Rp45/gram!');
                      }}
                      className={`rounded-xl border-2 py-1.5 text-xs font-extrabold transition-colors ${
                        pickedCheaperExample === 'red'
                          ? 'border-[#D96860] bg-[#FAD7D4] text-[#872924]'
                          : 'border-[#EFE2D3] bg-white text-[#4A354A] hover:border-[#D5C3B3]'
                      }`}
                    >
                      Kantong Merah
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPickedCheaperExample('green');
                        playSoftBellSound();
                        setNenekFeedback(
                          'Benar! Kantong Hijau hanya Rp45/gram, lebih hemat daripada Rp50/gram!'
                        );
                      }}
                      className={`rounded-xl border-2 py-1.5 text-xs font-extrabold transition-colors ${
                        pickedCheaperExample === 'green'
                          ? 'border-[#1D5B47] bg-[#CDEFE3] text-[#1D5B47]'
                          : 'border-[#EFE2D3] bg-white text-[#4A354A] hover:border-[#D5C3B3]'
                      }`}
                    >
                      {pickedCheaperExample === 'green' ? '✓ Kantong Hijau' : 'Kantong Hijau'}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Step 2: Stove Hours + Pour Rawon */}
            <div className="kawaii-card space-y-3 bg-white p-5">
              <h3 className="font-display text-base font-extrabold text-[#4A354A]">
                2. Atur Jam Masak & Masukkan Bahan Rawon
              </h3>
              <p className="text-xs text-[#6B526B]">
                Contoh latihan: Dapur memasak <strong>10 porsi per jam</strong>. Untuk{' '}
                <strong>20 porsi Rawon</strong>, butuh berapa jam?
              </p>

              <div className="flex items-center justify-between rounded-2xl border border-[#D5C3F3] bg-[#F7F3FD] px-4 py-2.5">
                <span className="text-xs font-extrabold text-[#4D3B73]">Jam Kompor:</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setStoveHours((h) => Math.max(0, h - 1))}
                    className="rounded-full border border-[#D5C3F3] bg-white px-3 py-1 text-xs font-extrabold text-[#4D3B73]"
                  >
                    -1
                  </button>
                  <span className="math-expr min-w-[54px] text-center text-sm font-extrabold text-[#4D3B73] tabular-nums">
                    {stoveHours} jam
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const next = Math.min(5, stoveHours + 1);
                      setStoveHours(next);
                      if (next === 2) {
                        playSoftBellSound();
                        setNenekFeedback(
                          'Tepat! 2 jam × 10 porsi/jam = 20 porsi. Sekarang masukkan bahan ke panci & aduk 5×!'
                        );
                      }
                    }}
                    className="rounded-full border border-[#D5C3F3] bg-white px-3 py-1 text-xs font-extrabold text-[#4D3B73]"
                  >
                    +1
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setRawonPracticeHasMeat(true);
                    triggerRawonPracticePour('🥩', 'Daging & Kluwek');
                  }}
                  className={`rounded-xl border-2 px-3 py-2 text-xs font-extrabold transition-all ${
                    rawonPracticeHasMeat
                      ? 'border-[#80C8AE] bg-[#CDEFE3] text-[#1D5B47]'
                      : 'border-[#F2C97D] bg-[#FFF9EC] text-[#6B4A14]'
                  }`}
                >
                  {rawonPracticeHasMeat ? '✓ Daging & Kluwek Masuk' : '+ Masukkan Daging & Kluwek'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRawonPracticeHasBroth(true);
                    triggerRawonPracticePour('🍲', 'Kaldu Sapi');
                  }}
                  className={`rounded-xl border-2 px-3 py-2 text-xs font-extrabold transition-all ${
                    rawonPracticeHasBroth
                      ? 'border-[#80C8AE] bg-[#CDEFE3] text-[#1D5B47]'
                      : 'border-[#C7DFF8] bg-[#F5F9FF] text-[#2C4770]'
                  }`}
                >
                  {rawonPracticeHasBroth ? '✓ Kaldu Sapi Masuk' : '+ Tuang Kaldu Sapi'}
                </button>
              </div>
            </div>
          </div>

          {/* Right: Interactive Rawon Pot */}
          <div className="kawaii-card flex flex-col justify-between gap-3 bg-[#FFFDF9] p-5 lg:col-span-7">
            <InteractiveSotoPot
              variant="rawon"
              fillPercent={(rawonPracticeHasMeat ? 45 : 0) + (rawonPracticeHasBroth ? 45 : 0)}
              hasAyam={rawonPracticeHasMeat}
              hasKaldu={rawonPracticeHasBroth}
              hasKoya={rawonPracticeHasMeat}
              mixClicks={rawonPracticeClicks}
              requiredClicks={REQUIRED_MIX_CLICKS}
              isMixed={rawonPracticeMixed}
              hasIngredients={rawonPracticeHasMeat || rawonPracticeHasBroth}
              studentName={studentName}
              studentImg={studentImg}
              pouringItem={rawonPracticePour}
              onMixClick={handleRawonPracticeMixClick}
            />

            <button
              type="button"
              onClick={handleCheckRawonPractice}
              className={`kawaii-btn w-full bg-[#4D3B73] py-3.5 text-sm text-white hover:bg-[#3A2B5A] ${
                !practiceCompleted && rawonPracticeMixed ? 'btn-cta-beacon' : ''
              }`}
            >
              🍲 Selesaikan Praktik Rawon Bersama Nenek
            </button>
          </div>
        </div>
      )}

      {/* === LEVEL 4 INTERACTIVE FESTIVAL PRACTICE === */}
      {levelId === 'level4' && (
        <div className="kawaii-card space-y-4 bg-white p-5">
          <h3 className="font-display text-lg font-extrabold text-[#4A354A]">
            Meja Persiapan Festival Kuliner Jawa Timur
          </h3>
          <div className="grid gap-4 md:grid-cols-3">
            {/* Card 1: Es Sinom */}
            <div className="flex flex-col justify-between rounded-2xl border-2 border-[#F2C97D] bg-[#FFF9EC] p-4">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-extrabold text-[#4A354A]">
                    1. Racik Es Sinom (2/3 Kunyit, Sisanya Asam)
                  </p>
                  {(sinomKunyit > 0 || sinomAsam > 0) && (
                    <button
                      type="button"
                      onClick={() => {
                        setSinomKunyit(0);
                        setSinomAsam(0);
                      }}
                      className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#872924] hover:bg-[#FFF0F3]"
                    >
                      <RotateCcw className="h-2.5 w-2.5" /> Ulangi
                    </button>
                  )}
                </div>
                <p className="mt-1 text-[11px] font-semibold leading-snug text-[#6B526B]">
                  <strong>Soal:</strong> Resep memakai 2/3 bagian air kunyit dan sisanya air asam.
                  Berapa perbandingan Kunyit : Asam yang benar?
                </p>

                <button
                  type="button"
                  onClick={() =>
                    setShowL4Hints((prev) => ({ ...prev, sinom: !prev.sinom }))
                  }
                  className="mt-2 inline-flex items-center gap-1 rounded-full border border-[#F2C97D] bg-white px-2.5 py-1 text-[10px] font-extrabold text-[#6B4A14] hover:bg-[#FFE7B8]/50"
                >
                  <Lightbulb className="h-3 w-3 text-[#D96860]" />
                  {showL4Hints.sinom ? 'Tutup Petunjuk' : 'Lihat Petunjuk'}
                </button>

                {showL4Hints.sinom && (
                  <p className="mt-1.5 rounded-xl border border-[#F2C97D] bg-white/90 px-2.5 py-1.5 text-[11px] font-semibold text-[#6B4A14]">
                    <strong>Aturan Umum:</strong> Anggap seluruh minuman adalah 1 bagian utuh
                    (penyebut/penyebut), lalu kurangi dengan pecahan bahan pertama untuk mendapat
                    sisa bahan kedua, kemudian bandingkan pembilangnya.{' '}
                    <em>
                      Contoh lain: jika 3/4 bagian sirup, sisanya 4/4 − 3/4 = 1/4 air, sehingga
                      rasionya 3 : 1.
                    </em>{' '}
                    Ketuk tombol <em>+ Kunyit</em> dan <em>+ Asam</em> sesuai hasilmu!
                  </p>
                )}
              </div>

              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => setSinomKunyit((v) => v + 1)}
                  className="flex-1 rounded-xl border border-[#F2C97D] bg-white py-2 text-xs font-bold text-[#6B4A14] hover:bg-[#FFE7B8]/40"
                >
                  + Kunyit ({sinomKunyit})
                </button>
                <button
                  type="button"
                  onClick={() => setSinomAsam((v) => v + 1)}
                  className="flex-1 rounded-xl border border-[#F2C97D] bg-white py-2 text-xs font-bold text-[#6B4A14] hover:bg-[#FFE7B8]/40"
                >
                  + Asam ({sinomAsam})
                </button>
              </div>
            </div>

            {/* Card 2: Rute Skala */}
            <div className="flex flex-col justify-between rounded-2xl border-2 border-[#C7DFF8] bg-[#F5F9FF] p-4">
              <div>
                <p className="text-xs font-extrabold text-[#2C4770]">
                  2. Rute Skala Peta (1 cm = 5 km)
                </p>
                <p className="mt-1 text-[11px] font-semibold leading-snug text-[#3B5984]">
                  <strong>Soal:</strong> Bojonegoro → Madiun (17,2 cm) → Malang (24,8 cm). Hitung
                  total jarak sebenarnya dari awal sampai akhir!
                </p>

                <button
                  type="button"
                  onClick={() =>
                    setShowL4Hints((prev) => ({ ...prev, route: !prev.route }))
                  }
                  className="mt-2 inline-flex items-center gap-1 rounded-full border border-[#C7DFF8] bg-white px-2.5 py-1 text-[10px] font-extrabold text-[#2C4770] hover:bg-[#DCEBFF]/60"
                >
                  <Lightbulb className="h-3 w-3 text-[#2C4770]" />
                  {showL4Hints.route ? 'Tutup Petunjuk' : 'Lihat Petunjuk'}
                </button>

                {showL4Hints.route && (
                  <p className="mt-1.5 rounded-xl border border-[#C7DFF8] bg-white/90 px-2.5 py-1.5 text-[11px] font-semibold text-[#2C4770]">
                    <strong>Aturan Umum:</strong> Jika perjalanan melewati dua ruas rute, jumlahkan
                    dulu panjang kedua ruas di peta, lalu kalikan totalnya dengan jarak sebenarnya
                    per 1 cm.{' '}
                    <em>
                      Contoh lain: jarak peta 10 cm + 15 cm = 25 cm dengan skala 1 cm = 2 km
                      menghasilkan 25 × 2 = 50 km.
                    </em>{' '}
                    Ketuk tombol di bawah hingga kota tujuan akhir!
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setFestivalRouteStep((s) => Math.min(2, s + 1))}
                className="mt-3 w-full rounded-xl border border-[#C7DFF8] bg-white py-2 px-2 text-xs font-bold text-[#2C4770] hover:bg-[#DCEBFF]/50"
              >
                {festivalRouteStep === 0
                  ? '👆 Klik di sini · Mulai dari Bojonegoro'
                  : festivalRouteStep === 1
                    ? '📍 Tiba di Madiun (17,2 cm = 86 km) · Klik Lagi!'
                    : '🏁 Tiba di Malang (Total 42 cm = 210 km) ✓'}
              </button>
            </div>

            {/* Card 3: Muat Paket */}
            <div className="flex flex-col justify-between rounded-2xl border-2 border-[#9AD8C2] bg-[#F2FBF7] p-4">
              <div>
                <p className="text-xs font-extrabold text-[#1D5B47]">
                  3. Muat Paket Festival (5 Jam × 30 Kotak/Jam)
                </p>
                <p className="mt-1 text-[11px] font-semibold leading-snug text-[#355A4D]">
                  <strong>Soal:</strong> Berapa total kotak yang harus dimuat untuk 5 jam produksi
                  dapur?
                </p>

                <button
                  type="button"
                  onClick={() =>
                    setShowL4Hints((prev) => ({ ...prev, boxes: !prev.boxes }))
                  }
                  className="mt-2 inline-flex items-center gap-1 rounded-full border border-[#9AD8C2] bg-white px-2.5 py-1 text-[10px] font-extrabold text-[#1D5B47] hover:bg-[#CDEFE3]/60"
                >
                  <Lightbulb className="h-3 w-3 text-[#1D5B47]" />
                  {showL4Hints.boxes ? 'Tutup Petunjuk' : 'Lihat Petunjuk'}
                </button>

                {showL4Hints.boxes && (
                  <p className="mt-1.5 rounded-xl border border-[#9AD8C2] bg-white/90 px-2.5 py-1.5 text-[11px] font-semibold text-[#1D5B47]">
                    <strong>Aturan Umum:</strong> Total produksi = lama waktu kerja (jam) ×
                    kecepatan produksi per jam.{' '}
                    <em>
                      Contoh lain: jika bekerja 3 jam dengan laju 20 kotak/jam, totalnya 3 × 20 = 60
                      kotak.
                    </em>{' '}
                    Setiap ketukan tombol di bawah memuat +30 kotak; ketuk sesuai hasil
                    perhitunganmu!
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setLoadedBoxes((b) => Math.min(5, b + 1))}
                className="mt-3 w-full rounded-xl border border-[#9AD8C2] bg-white py-2 px-2 text-xs font-bold text-[#1D5B47] hover:bg-[#CDEFE3]/50"
              >
                {loadedBoxes < 5
                  ? `👆 Klik di sini · Muat +30 Kotak (Terisi: ${loadedBoxes * 30})`
                  : `✓ Penuh ${loadedBoxes * 30} Kotak (5 Jam Produksi)`}
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCheckFestivalPractice}
            className={`kawaii-btn w-full bg-[#F28B82] py-3 text-sm text-white ${
              !practiceCompleted ? 'btn-cta-beacon' : ''
            }`}
          >
            Selesaikan Praktik Festival Bersama Nenek
          </button>
        </div>
      )}

      {practiceCompleted && (
        <div className="kawaii-card flex flex-wrap items-center justify-between gap-4 border-[#80C8AE] bg-[#CDEFE3] p-4">
          <div className="flex items-center gap-2.5 text-[#1D5B47]">
            <Sparkles className="h-6 w-6 shrink-0" />
            <p className="font-display text-sm font-extrabold sm:text-base">
              {levelId === 'level2'
                ? 'Simulasi perjalanan & skala peta selesai! Sekarang buka pesan masuk pelanggan untuk menerima pesanan.'
                : 'Praktik bersama Nenek selesai! Sekarang buka pesan masuk pelanggan untuk menerima pesanan.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onCompletePraktik}
            className="kawaii-btn btn-cta-beacon inline-flex items-center gap-1.5 bg-[#1D5B47] px-5 py-2.5 text-xs text-white"
          >
            {nextStageLabel}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};
