import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  ChefHat,
  Clock,
  Compass,
  Flame,
  Fuel,
  Lightbulb,
  PackageCheck,
  Receipt,
  RotateCcw,
  Scale,
  Send,
  Sparkles,
  Truck,
} from 'lucide-react';
import { LevelId } from '../types/game';
import {
  playBoilingSotoSound,
  playIncomingMessageChime,
  playSimmeringRawonSound,
  playSoftBellSound,
  playTruckMovingSound,
  startLedreGrillLoop,
  startRawonSimmerLoop,
  startSotoBoilLoop,
  stopAllCookingLoops,
} from '../utils/soundEngine';
import { InteractiveMapRuler } from './InteractiveMapRuler';
import { InteractiveMixingBowl } from './InteractiveMixingBowl';
import { InteractiveSotoPot } from './InteractiveSotoPot';

interface LevelChallengeProps {
  levelId: LevelId;
  isAlreadyCompleted: boolean;
  studentName?: string;
  gender?: 'cewek' | 'cowok';
  onSuccess: (score: number) => void;
  onErrorFeedback: (type: 'ratioError' | 'scaleError' | 'unitRateError' | 'generalError') => void;
}

type L1Phase = 'mix' | 'grill' | 'wrap_pack' | 'chat_receipt';
type L2Phase = 'map_ongkir' | 'cook_soto' | 'boil_pack_deliver' | 'chat_receipt';
type L3Phase = 'procure_rate' | 'cook_rawon' | 'simmer_pack_deliver' | 'chat_receipt';
type L4Phase = 'menu_mix' | 'route_logistics' | 'pack_dispatch' | 'chat_receipt';

const BU_RATNA_MESSAGE_BOXES = [
  'Selamat Bu Ratna! Pesanan 30 gulung Ledre Pisang Raja sudah matang renyah, terbungkus rapi, dan kurir kami sedang mengantarnya ke rumah Ibu!',
  'Halo Bu Ratna, 30 gulung Ledre resep Warung Mbah Joyo (rasio 3 : 1 : 2) baru saja selesai kami kemas cantik dan segera tiba di alamat Ibu ya!',
  'Permisi Bu Ratna, paket 30 gulung Ledre Bojonegoro sudah dalam perjalanan pengiriman. Terima kasih banyak sudah memesan!',
];

const PAK_HENDRO_MESSAGE_BOXES = [
  'Halo Pak Hendro! Kurir kami sedang meluncur menempuh 65 km ke Lamongan membawa 24 porsi Soto Ayam hangat beserta bubuk koya spesialnya!',
  'Selamat siang Pak Hendro, 24 porsi Soto Lamongan (6× lipat resep 4 porsi) sudah dikemas rapi dan segera tiba. Total Rp360.000 + ongkir Rp65.000 = Rp425.000 ya Pak!',
  'Permisi Pak Hendro, pesanan 24 porsi Soto Ayam Lamongan sudah siap disantap dan dalam perjalanan menuju rumah Bapak di Lamongan!',
];

const MBAK_SARI_MESSAGE_BOXES = [
  'Halo Mbak Sari! 60 porsi Rawon Daging khas Jawa Timur sudah matang setelah 3 jam dimasak dan kurir Motor B paling hemat BBM sedang meluncur ke Surabaya!',
  'Selamat siang Mbak Sari, berkat belanja bahan paling hemat per satuan dan kurir 48 km/liter, 60 porsi Rawon hangat segera tiba di kafe Surabaya!',
  'Permisi Mbak Sari, pesanan 60 porsi Rawon Daging (Rp1.320.000 + ongkir Rp80.000 = Rp1.400.000) sudah dalam perjalanan menuju Surabaya!',
];

const BAPAK_BUPATI_MESSAGE_BOXES = [
  'Lapor Bapak Bupati & Panitia Festival! 150 paket Es Sinom & Pecel Madiun sudah diracik pas, menempuh rute 210 km dengan BBM hemat 15 liter, dan truk katering sedang menuju Pendopo Malang!',
  'Selamat siang Bapak Bupati! Pesanan akbar 150 paket Festival Kuliner Jatim (5 jam produksi dapur) telah dimuat rapi ke truk dan segera tiba di lokasi acara Malang.',
  'Permisi Bapak Bupati & Panitia, rombongan pengantaran Warung Mbah Joyo Bojonegoro membawa 150 paket Festival Kuliner Jawa Timur segera tiba di Pendopo Kabupaten Malang!',
];

export const LevelChallenge: React.FC<LevelChallengeProps> = ({
  levelId,
  isAlreadyCompleted,
  studentName = 'Siswa',
  gender = 'cewek',
  onSuccess,
  onErrorFeedback,
}) => {
  // === STATE LEVEL 1: Ledre Bojonegoro (Mix -> Grill -> Wrap & Pack -> Chat & Transfer Receipt) ===
  const [l1Phase, setL1Phase] = useState<L1Phase>('mix');
  const [l1TepungBeras, setL1TepungBeras] = useState(0);
  const [l1Tapioka, setL1Tapioka] = useState(0);
  const [l1Gula, setL1Gula] = useState(0);
  const [l1Santan, setL1Santan] = useState(0);
  const [l1GlazeChoice, setL1GlazeChoice] = useState<'none' | '300:150' | '150:150' | '150:300'>('none');
  const [l1MixClicks, setL1MixClicks] = useState(0);
  const [l1Mixed, setL1Mixed] = useState(false);
  const [l1PourDrop, setL1PourDrop] = useState<{ img: string; label: string } | null>(null);
  const REQUIRED_L1_MIX_CLICKS = 5;

  // Grill gauge state (0 -> 100 across Red 0-35, Yellow 36-74, Green 75-100)
  const [grillGauge, setGrillGauge] = useState(0);
  const [isGrillingRunning, setIsGrillingRunning] = useState(false);
  const grillIntervalRef = useRef<number | null>(null);

  // Wrapping & Packaging interactive state
  const [rollProgress, setRollProgress] = useState(0);
  const [isWrapped, setIsWrapped] = useState(false);
  const [l1BoxCount, setL1BoxCount] = useState(0);
  const [wrapStep, setWrapStep] = useState<'open' | 'lined' | 'closed' | 'sealed'>('open');
  const [sealSlide, setSealSlide] = useState(0);
  const [isPackagedShipped, setIsPackagedShipped] = useState(false);

  // Chat & Transfer receipt state
  const [sentMessageToBuRatna, setSentMessageToBuRatna] = useState('');
  const [receiptReceived, setReceiptReceived] = useState(false);

  // === STATE LEVEL 2: Soto Lamongan & Peta Skala (Bojonegoro -> Lamongan) ===
  const [l2Phase, setL2Phase] = useState<L2Phase>('map_ongkir');
  const [l2DistLamongan, setL2DistLamongan] = useState('');
  const [l2OngkirLamongan, setL2OngkirLamongan] = useState('');
  const [l2MapChatSent, setL2MapChatSent] = useState(false);
  const [l2ShowHint, setL2ShowHint] = useState(false);

  // Level 2 cooking pot state (4 porsi -> 24 porsi: Ayam 2400g, Kaldu 7200ml, Koya 360g)
  const [l2Ayam, setL2Ayam] = useState(0);
  const [l2Kaldu, setL2Kaldu] = useState(0);
  const [l2Koya, setL2Koya] = useState(0);
  const [l2SotoMixClicks, setL2SotoMixClicks] = useState(0);
  const [l2SotoMixed, setL2SotoMixed] = useState(false);
  const [l2SotoPourDrop, setL2SotoPourDrop] = useState<{ emoji: string; label: string } | null>(null);
  const [isSotoPotInView, setIsSotoPotInView] = useState(false);
  const REQUIRED_L2_MIX_CLICKS = 5;

  // Level 2 simmer gauge & 24-bowl packing + Lamongan courier
  const [l2BoilGauge, setL2BoilGauge] = useState(0);
  const [l2IsBoiling, setL2IsBoiling] = useState(false);
  const l2BoilIntervalRef = useRef<number | null>(null);
  const [l2PackProgress, setL2PackProgress] = useState(0);
  const [l2IsPacked, setL2IsPacked] = useState(false);
  const [l2CourierShipped, setL2CourierShipped] = useState(false);

  // Level 2 final chat & transfer receipt
  const [l2SentFinalMsg, setL2SentFinalMsg] = useState('');
  const [l2ReceiptReceived, setL2ReceiptReceived] = useState(false);

  // === STATE LEVEL 3: Rawon Jatim (Laju Perubahan Satuan) ===
  const [l3Phase, setL3Phase] = useState<L3Phase>('procure_rate');
  const [l3BeefSupplier, setL3BeefSupplier] = useState('');
  const [l3KluwekSupplier, setL3KluwekSupplier] = useState('');
  const [l3ProcureConfirmed, setL3ProcureConfirmed] = useState(false);

  // Level 3 Rawon interactive pot state (1-tap tactile pour + smooth unbroken stir + timer)
  const [l3HasBeef, setL3HasBeef] = useState(false);
  const [l3HasKluwek, setL3HasKluwek] = useState(false);
  const [l3HasKaldu, setL3HasKaldu] = useState(false);
  const [l3RawonMixClicks, setL3RawonMixClicks] = useState(0);
  const [l3RawonMixed, setL3RawonMixed] = useState(false);
  const [l3RawonPourDrop, setL3RawonPourDrop] = useState<{ emoji: string; label: string } | null>(
    null
  );
  const REQUIRED_L3_MIX_CLICKS = 5;

  // Level 3 production timer (stepper hours), fuel-efficient courier, 60-bowl packing & Surabaya receipt
  const [l3CookHours, setL3CookHours] = useState(0);
  const [l3CookGauge, setL3CookGauge] = useState(0);
  const [l3IsSimmering, setL3IsSimmering] = useState(false);
  const l3SimmerIntervalRef = useRef<number | null>(null);
  const [l3Vehicle, setL3Vehicle] = useState('');
  const [l3PackProgress, setL3PackProgress] = useState(0);
  const [l3IsPacked, setL3IsPacked] = useState(false);
  const [l3CourierShipped, setL3CourierShipped] = useState(false);
  const [l3SentFinalMsg, setL3SentFinalMsg] = useState('');
  const [l3ReceiptReceived, setL3ReceiptReceived] = useState(false);

  // === STATE LEVEL 4: Festival Kuliner Jatim (Integrasi Interaktif) ===
  const [l4Phase, setL4Phase] = useState<L4Phase>('menu_mix');
  const [l4SinomRatio, setL4SinomRatio] = useState('');
  const [l4PecelRatio, setL4PecelRatio] = useState('');
  const [l4MixClicks, setL4MixClicks] = useState(0);
  const [l4Mixed, setL4Mixed] = useState(false);
  const [l4RouteMeasured, setL4RouteMeasured] = useState(false);
  const [l4TotalKm, setL4TotalKm] = useState('');
  const [l4FuelLiters, setL4FuelLiters] = useState('');
  const [l4CookHours, setL4CookHours] = useState(0);
  const [l4LoadedPackages, setL4LoadedPackages] = useState(0);
  const [l4TruckShipped, setL4TruckShipped] = useState(false);
  const [l4SentFinalMsg, setL4SentFinalMsg] = useState('');
  const [l4ReceiptReceived, setL4ReceiptReceived] = useState(false);

  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [isBowlInView, setIsBowlInView] = useState(false);
  const missionCardRef = useRef<HTMLDivElement | null>(null);
  const mixingBowlSectionRef = useRef<HTMLDivElement | null>(null);
  const goToGrillBtnRef = useRef<HTMLButtonElement | null>(null);
  const grillSectionRef = useRef<HTMLDivElement | null>(null);
  const takeOutGrillBtnRef = useRef<HTMLButtonElement | null>(null);
  const wrapPackSectionRef = useRef<HTMLDivElement | null>(null);
  const packCardRef = useRef<HTMLDivElement | null>(null);
  const goToChatBtnRef = useRef<HTMLButtonElement | null>(null);
  const chatReceiptSectionRef = useRef<HTMLDivElement | null>(null);
  const buRatnaReplyAndReceiptRef = useRef<HTMLDivElement | null>(null);
  const prevGrillReadyRef = useRef<boolean>(false);

  // Level 2 section refs for smooth guided scroll
  const l2MapReplyRef = useRef<HTMLDivElement | null>(null);
  const l2CookSectionRef = useRef<HTMLDivElement | null>(null);
  const l2PotSectionRef = useRef<HTMLDivElement | null>(null);
  const l2GoToBoilBtnRef = useRef<HTMLButtonElement | null>(null);
  const l2BoilSectionRef = useRef<HTMLDivElement | null>(null);
  const l2PackCardRef = useRef<HTMLDivElement | null>(null);
  const l2GoToChatBtnRef = useRef<HTMLButtonElement | null>(null);
  const l2ChatSectionRef = useRef<HTMLDivElement | null>(null);
  const l2ReplyAndReceiptRef = useRef<HTMLDivElement | null>(null);

  // Level 3 section refs for smooth guided scroll
  const l3ProcureSummaryRef = useRef<HTMLDivElement | null>(null);
  const l3CookSectionRef = useRef<HTMLDivElement | null>(null);
  const l3TimerCardRef = useRef<HTMLDivElement | null>(null);
  const l3GoToCourierBtnRef = useRef<HTMLButtonElement | null>(null);
  const l3CourierCardRef = useRef<HTMLDivElement | null>(null);
  const l3GoToChatBtnRef = useRef<HTMLButtonElement | null>(null);
  const l3ChatSectionRef = useRef<HTMLDivElement | null>(null);
  const l3ReplyAndReceiptRef = useRef<HTMLDivElement | null>(null);

  // Level 4 section refs for smooth guided scroll
  const l4MenuSectionRef = useRef<HTMLDivElement | null>(null);
  const l4RouteSectionRef = useRef<HTMLDivElement | null>(null);
  const l4PackSectionRef = useRef<HTMLDivElement | null>(null);
  const l4GoToChatBtnRef = useRef<HTMLButtonElement | null>(null);
  const l4ChatSectionRef = useRef<HTMLDivElement | null>(null);
  const l4ReplyAndReceiptRef = useRef<HTMLDivElement | null>(null);

  const studentImg =
    gender === 'cowok'
      ? '/dapur-rasio/src/assets/images/karakter_cucu_cowok_1797407447597.jpg'
      : '/dapur-rasio/src/assets/images/karakter_cucu_cewek_1797407448725.jpg';

  useEffect(() => {
    return () => {
      if (grillIntervalRef.current) window.clearInterval(grillIntervalRef.current);
      if (l2BoilIntervalRef.current) window.clearInterval(l2BoilIntervalRef.current);
      if (l3SimmerIntervalRef.current) window.clearInterval(l3SimmerIntervalRef.current);
      stopAllCookingLoops();
    };
  }, []);

  useEffect(() => {
    if (l1Phase !== 'mix') {
      setIsBowlInView(false);
      return;
    }
    const el = mixingBowlSectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsBowlInView(entry.isIntersecting && entry.intersectionRatio >= 0.35);
        }
      },
      { threshold: [0, 0.35, 0.6] }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [l1Phase]);

  useEffect(() => {
    if (levelId !== 'level2' || l2Phase !== 'cook_soto') {
      setIsSotoPotInView(false);
      return;
    }
    const el = l2PotSectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsSotoPotInView(entry.isIntersecting && entry.intersectionRatio >= 0.35);
        }
      },
      { threshold: [0, 0.35, 0.6] }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [levelId, l2Phase]);

  useEffect(() => {
    if (l1Phase === 'grill' && grillGauge >= 75 && !prevGrillReadyRef.current) {
      prevGrillReadyRef.current = true;
      window.setTimeout(() => {
        takeOutGrillBtnRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 150);
    }
    if (l1Phase !== 'grill') {
      prevGrillReadyRef.current = false;
    }
  }, [l1Phase, grillGauge]);

  useEffect(() => {
    if (!receiptReceived) return;
    const timer = window.setTimeout(() => {
      buRatnaReplyAndReceiptRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
    return () => window.clearTimeout(timer);
  }, [receiptReceived]);

  useEffect(() => {
    if (!l2ReceiptReceived) return;
    const timer = window.setTimeout(() => {
      l2ReplyAndReceiptRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
    return () => window.clearTimeout(timer);
  }, [l2ReceiptReceived]);

  useEffect(() => {
    if (!l3ReceiptReceived) return;
    const timer = window.setTimeout(() => {
      l3ReplyAndReceiptRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
    return () => window.clearTimeout(timer);
  }, [l3ReceiptReceived]);

  useEffect(() => {
    if (!l4ReceiptReceived) return;
    const timer = window.setTimeout(() => {
      l4ReplyAndReceiptRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 150);
    return () => window.clearTimeout(timer);
  }, [l4ReceiptReceived]);

  const scrollToMissionTop = () => {
    missionCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const computeScoreFromAttempts = (fails: number) => Math.max(70, 100 - fails * 8);

  const triggerL1Pour = (img: string, label: string) => {
    setL1PourDrop({ img, label });
    setL1MixClicks(0);
    setL1Mixed(false);
    setTimeout(() => setL1PourDrop(null), 640);
  };

  const handleL1MixClick = () => {
    if (l1TepungBeras + l1Tapioka + l1Gula + l1Santan === 0) {
      setStatusMsg({
        type: 'err',
        text: 'Tuang dulu bahan-bahannya ke mangkuk sebelum mengaduk ya!',
      });
      return;
    }
    if (l1Mixed) return;
    setStatusMsg(null);
    const next = Math.min(REQUIRED_L1_MIX_CLICKS, l1MixClicks + 1);
    setL1MixClicks(next);
    if (next >= REQUIRED_L1_MIX_CLICKS) {
      setL1Mixed(true);
      playSoftBellSound();
      window.setTimeout(() => {
        goToGrillBtnRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 150);
    }
  };

  const handleGoToGrillPhase = () => {
    if (!l1Mixed) {
      setStatusMsg({
        type: 'err',
        text: 'Aduk adonan beberapa kali hingga muncul tanda "Kling! Adonan sudah tercampur!" terlebih dahulu!',
      });
      return;
    }

    if (l1GlazeChoice === 'none') {
      setStatusMsg({
        type: 'err',
        text: 'Pilih dulu takaran Olesan Pisang Raja & Gula Pasir sebelum memanggang adonan Ledre!',
      });
      return;
    }

    const isIngredientsOk =
      l1TepungBeras === 450 && l1Tapioka === 150 && l1Gula === 300 && l1Santan === 750;
    const isGlazeOk = l1GlazeChoice === '300:150';

    if (!isIngredientsOk) {
      setWrongAttempts((w) => w + 1);
      setStatusMsg({
        type: 'err',
        text: 'Takaran bahan adonan untuk pesanan ini masih belum pas! Bandingkan jumlah pesanan dengan jumlah porsi pada resep dasar untuk mencari faktor pengalinya, lalu kalikan setiap bahan dengan faktor pengali yang sama dan aduk adonan kembali.',
      });
      onErrorFeedback('ratioError');
      return;
    }

    if (!isGlazeOk) {
      setWrongAttempts((w) => w + 1);
      setStatusMsg({
        type: 'err',
        text: 'Takaran Olesan Pisang Raja & Gula Pasir belum tepat! Kalikan resep olesan 10 gulung (100 g Pisang Raja & 50 g Gula Pasir, rasio 2 : 1) dengan faktor pengali untuk 30 gulung.',
      });
      onErrorFeedback('ratioError');
      return;
    }

    // Valid ratio! Proceed to grilling stage with Red -> Yellow -> Green gauge
    setStatusMsg(null);
    setL1Phase('grill');
    setGrillGauge(8);
    setIsGrillingRunning(true);
    startLedreGrillLoop();
    window.setTimeout(() => {
      grillSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);

    if (grillIntervalRef.current) window.clearInterval(grillIntervalRef.current);
    grillIntervalRef.current = window.setInterval(() => {
      setGrillGauge((prev) => {
        const next = Math.min(94, prev + 4);
        if (next >= 86) {
          if (grillIntervalRef.current) {
            window.clearInterval(grillIntervalRef.current);
            grillIntervalRef.current = null;
          }
          setIsGrillingRunning(false);
          stopAllCookingLoops();
          playSoftBellSound();
        }
        return next;
      });
    }, 180);
  };

  const handleTakeOutFromGrill = () => {
    if (grillGauge < 75) {
      setStatusMsg({
        type: 'err',
        text: 'Adonan masih belum matang sempurna! Tunggu indikator skala sampai masuk zona HIJAU dulu ya.',
      });
      return;
    }
    stopAllCookingLoops();
    setStatusMsg(null);
    setL1Phase('wrap_pack');
    window.setTimeout(() => {
      wrapPackSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  const handleL1RollBatch = () => {
    if (isWrapped) return;
    const next = Math.min(100, rollProgress + 34);
    if (next >= 100) {
      setRollProgress(100);
      setIsWrapped(true);
      playSoftBellSound();
      window.setTimeout(() => {
        packCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 220);
    } else {
      setRollProgress(next);
    }
  };

  const handleL1DropRollsToBox = () => {
    if (!isWrapped || wrapStep !== 'open') return;
    const next = Math.min(30, l1BoxCount + 10);
    setL1BoxCount(next);
    if (next >= 30) {
      setWrapStep('lined');
      playSoftBellSound();
    }
  };

  const handleL1SealBox = () => {
    if (wrapStep !== 'closed') return;
    setSealSlide(100);
    setWrapStep('sealed');
    playSoftBellSound();
  };

  const handleSendMessageToBuRatna = (msgText: string) => {
    setSentMessageToBuRatna(msgText);
    setReceiptReceived(true);
    playIncomingMessageChime();
    const score = computeScoreFromAttempts(wrongAttempts);
    setStatusMsg({
      type: 'ok',
      text: `Selesai! Bu Ratna telah mengirim bukti transfer Rp150.000 untuk 30 gulung Ledre Pisang Raja (Rasio 3 : 1 : 2)! Skor Misi: ${score}.`,
    });
    onSuccess(score);
    window.setTimeout(() => {
      buRatnaReplyAndReceiptRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const parseNumericInput = (raw: string) => {
    const cleaned = raw.replace(/[^0-9]/g, '');
    return cleaned ? Number(cleaned) : NaN;
  };

  const handleL2SubmitMapAndOngkir = () => {
    const dLam = parseNumericInput(l2DistLamongan);
    const ongkir = parseNumericInput(l2OngkirLamongan);

    const isDistOk = dLam === 65;
    const isOngkirOk = ongkir === 65000;

    if (!isDistOk || !isOngkirOk) {
      setWrongAttempts((w) => w + 1);
      setStatusMsg({
        type: 'err',
        text: !isDistOk
          ? 'Jarak Bojonegoro → Lamongan masih belum tepat. Ukur rute Lamongan pada peta (13 cm) lalu kalikan dengan 5 km per cm!'
          : 'Biaya ongkos kirim belum sesuai. Kalikan jarak sebenarnya (km) dengan tarif ongkir Rp1.000 per km!',
      });
      onErrorFeedback('scaleError');
      return;
    }

    setStatusMsg(null);
    setL2MapChatSent(true);
    playIncomingMessageChime();
    window.setTimeout(() => {
      l2MapReplyRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  const handleL2GoToCookPhase = () => {
    setStatusMsg(null);
    setL2Phase('cook_soto');
    window.setTimeout(() => {
      l2CookSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  const triggerL2Pour = (emoji: string, label: string) => {
    setL2SotoPourDrop({ emoji, label });
    setL2SotoMixClicks(0);
    setL2SotoMixed(false);
    window.setTimeout(() => setL2SotoPourDrop(null), 640);
  };

  const handleL2ResetCook = () => {
    setL2Ayam(0);
    setL2Kaldu(0);
    setL2Koya(0);
    setL2SotoMixClicks(0);
    setL2SotoMixed(false);
    setL2SotoPourDrop(null);
    setWrongAttempts(0);
    setStatusMsg(null);
  };

  const handleL2SotoMixClick = () => {
    if (l2Ayam + l2Kaldu + l2Koya === 0) {
      setStatusMsg({
        type: 'err',
        text: 'Masukkan dulu bahan Ayam Suwir, Kuah Kaldu, dan Bubuk Koya ke dalam panci Soto ya!',
      });
      return;
    }
    if (l2SotoMixed) return;
    setStatusMsg(null);
    playBoilingSotoSound();
    const next = Math.min(REQUIRED_L2_MIX_CLICKS, l2SotoMixClicks + 1);
    setL2SotoMixClicks(next);
    if (next >= REQUIRED_L2_MIX_CLICKS) {
      setL2SotoMixed(true);
      playSoftBellSound();
      window.setTimeout(() => {
        l2GoToBoilBtnRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 150);
    }
  };

  const handleL2StartBoiling = () => {
    if (!l2SotoMixed) {
      setStatusMsg({
        type: 'err',
        text: 'Aduk kuah Soto di panci beberapa kali hingga muncul tanda "Kling! Kuah Soto sudah harum & merata!" terlebih dahulu!',
      });
      return;
    }

    const isRecipeOk = l2Ayam === 2400 && l2Kaldu === 7200 && l2Koya === 360;
    if (!isRecipeOk) {
      setWrongAttempts((w) => w + 1);
      setStatusMsg({
        type: 'err',
        text: 'Takaran bahan Soto Lamongan untuk 24 porsi belum tepat! Bandingkan 24 porsi dengan resep dasar 4 porsi untuk mencari faktor pengalinya, lalu periksa kembali setiap bahan dan aduk ulang.',
      });
      onErrorFeedback('scaleError');
      return;
    }

    setStatusMsg(null);
    setL2Phase('boil_pack_deliver');
    setL2BoilGauge(10);
    setL2IsBoiling(true);
    startSotoBoilLoop();
    window.setTimeout(() => {
      l2BoilSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);

    if (l2BoilIntervalRef.current) window.clearInterval(l2BoilIntervalRef.current);
    l2BoilIntervalRef.current = window.setInterval(() => {
      setL2BoilGauge((prev) => {
        const next = Math.min(96, prev + 4);
        if (next >= 88) {
          if (l2BoilIntervalRef.current) {
            window.clearInterval(l2BoilIntervalRef.current);
            l2BoilIntervalRef.current = null;
          }
          setL2IsBoiling(false);
          stopAllCookingLoops();
          playSoftBellSound();
          window.setTimeout(() => {
            l2PackCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 220);
        }
        return next;
      });
    }, 160);
  };

  const handleL2PackBatch = () => {
    if (l2BoilGauge < 75 || l2IsPacked) return;
    const next = Math.min(100, l2PackProgress + 25);
    setL2PackProgress(next);
    if (next >= 100) {
      setL2IsPacked(true);
      playSoftBellSound();
    }
  };

  const handleL2SendFinalMsg = (msgText: string) => {
    setL2SentFinalMsg(msgText);
    setL2ReceiptReceived(true);
    playIncomingMessageChime();
    const score = computeScoreFromAttempts(wrongAttempts);
    setStatusMsg({
      type: 'ok',
      text: `Luar biasa! Pesanan 24 Porsi Soto Lamongan (Rp360.000) & Ongkos Kirim 65 km (Rp65.000) telah dilunasi Pak Hendro sejumlah Rp425.000! Skor Misi: ${score}.`,
    });
    onSuccess(score);
    window.setTimeout(() => {
      l2ReplyAndReceiptRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 90);
  };

  // === LEVEL 3 INTERACTIVE HANDLERS (Rawon Daging Surabaya - 60 Porsi) ===
  const handleL3ConfirmSuppliers = () => {
    if (!l3BeefSupplier || !l3KluwekSupplier) {
      setStatusMsg({
        type: 'err',
        text: 'Pilih dulu pemasok Daging Sapi dan pemasok Kluwek yang paling hemat per 1 satuan ya!',
      });
      return;
    }

    const isBeefOk = l3BeefSupplier === 'B';
    const isKluwekOk = l3KluwekSupplier === 'P2';

    if (!isBeefOk || !isKluwekOk) {
      setWrongAttempts((w) => w + 1);
      setStatusMsg({
        type: 'err',
        text: !isBeefOk
          ? 'Harga Daging Sapi per 1 kg belum yang paling murah! Bagi harga total setiap toko dengan berat kg-nya dulu ya.'
          : 'Harga Kluwek per 1 gram belum yang paling hemat! Bagi harga total tiap pemasok dengan berat gram-nya untuk membandingkan adil.',
      });
      onErrorFeedback('unitRateError');
      return;
    }

    setStatusMsg(null);
    setL3ProcureConfirmed(true);
    playSoftBellSound();
    window.setTimeout(() => {
      l3ProcureSummaryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 110);
  };

  const handleL3GoToCookPhase = () => {
    setStatusMsg(null);
    setL3Phase('cook_rawon');
    window.setTimeout(() => {
      l3CookSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  const handleL3PourIngredient = (
    type: 'beef' | 'kluwek' | 'kaldu',
    emoji: string,
    label: string
  ) => {
    if (type === 'beef') setL3HasBeef(true);
    if (type === 'kluwek') setL3HasKluwek(true);
    if (type === 'kaldu') setL3HasKaldu(true);
    setL3RawonPourDrop({ emoji, label });
    setL3RawonMixClicks(0);
    setL3RawonMixed(false);
    setStatusMsg(null);
    window.setTimeout(() => setL3RawonPourDrop(null), 640);
  };

  const handleL3ResetCook = () => {
    if (l3SimmerIntervalRef.current) {
      window.clearInterval(l3SimmerIntervalRef.current);
      l3SimmerIntervalRef.current = null;
    }
    stopAllCookingLoops();
    setL3HasBeef(false);
    setL3HasKluwek(false);
    setL3HasKaldu(false);
    setL3RawonMixClicks(0);
    setL3RawonMixed(false);
    setL3RawonPourDrop(null);
    setL3CookHours(0);
    setL3CookGauge(0);
    setL3IsSimmering(false);
    setWrongAttempts(0);
    setStatusMsg(null);
  };

  const handleL3RawonMixClick = () => {
    if (!l3HasBeef || !l3HasKluwek || !l3HasKaldu) {
      setStatusMsg({
        type: 'err',
        text: 'Masukkan dulu ketiga bahan (Daging Sapi, Kluwek Hitam, dan Kaldu Sapi) ke dalam panci sebelum mengaduk ya!',
      });
      return;
    }
    if (l3RawonMixed) return;
    setStatusMsg(null);
    playSimmeringRawonSound();
    const next = Math.min(REQUIRED_L3_MIX_CLICKS, l3RawonMixClicks + 1);
    setL3RawonMixClicks(next);
    if (next >= REQUIRED_L3_MIX_CLICKS) {
      setL3RawonMixed(true);
      playSoftBellSound();
      window.setTimeout(() => {
        l3TimerCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 150);
    }
  };

  const handleL3StartSimmerTimer = () => {
    if (!l3RawonMixed) {
      setStatusMsg({
        type: 'err',
        text: 'Aduk kuah Rawon 5× hingga muncul tanda harum dulu sebelum menyalakan kompor!',
      });
      return;
    }
    if (l3CookHours !== 3) {
      setWrongAttempts((w) => w + 1);
      setStatusMsg({
        type: 'err',
        text: 'Lama waktu memasak belum tepat! Jika 1 jam dapur menghasilkan 20 porsi, bagi 60 porsi dengan 20 porsi/jam untuk tahu berapa jam yang diperlukan.',
      });
      onErrorFeedback('unitRateError');
      return;
    }

    setStatusMsg(null);
    setL3CookGauge(10);
    setL3IsSimmering(true);
    startRawonSimmerLoop();
    if (l3SimmerIntervalRef.current) window.clearInterval(l3SimmerIntervalRef.current);
    l3SimmerIntervalRef.current = window.setInterval(() => {
      setL3CookGauge((prev) => {
        const next = Math.min(96, prev + 4);
        if (next >= 88) {
          if (l3SimmerIntervalRef.current) {
            window.clearInterval(l3SimmerIntervalRef.current);
            l3SimmerIntervalRef.current = null;
          }
          setL3IsSimmering(false);
          stopAllCookingLoops();
          playSoftBellSound();
          window.setTimeout(() => {
            l3GoToCourierBtnRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 220);
        }
        return next;
      });
    }, 145);
  };

  const handleL3GoToCourierPhase = () => {
    setStatusMsg(null);
    setL3Phase('simmer_pack_deliver');
    window.setTimeout(() => {
      l3CourierCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  const handleL3PackBatch = () => {
    if (l3IsPacked) return;
    const next = Math.min(100, l3PackProgress + 25);
    setL3PackProgress(next);
    if (next >= 100) {
      setL3IsPacked(true);
      playSoftBellSound();
    }
  };

  const handleL3DispatchCourier = () => {
    if (!l3Vehicle) {
      setStatusMsg({
        type: 'err',
        text: 'Pilih dulu kendaraan kurir yang paling hemat bensin (km per 1 liter)!',
      });
      return;
    }
    if (l3Vehicle !== 'MB') {
      setWrongAttempts((w) => w + 1);
      setStatusMsg({
        type: 'err',
        text: 'Kurir yang kamu pilih belum paling irit bensin! Hitung jarak tempuh dibagi liter bensin pada tiap kendaraan untuk tahu berapa km per 1 liter.',
      });
      onErrorFeedback('unitRateError');
      return;
    }
    if (!l3IsPacked) {
      setStatusMsg({
        type: 'err',
        text: 'Masukkan dulu seluruh 60 mangkuk Rawon & tauge segar ke dalam boks pengantaran sebelum kurir berangkat!',
      });
      return;
    }

    setStatusMsg(null);
    setL3CourierShipped(true);
    playSoftBellSound();
    window.setTimeout(() => {
      l3GoToChatBtnRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 160);
  };

  const handleL3SendFinalMsg = (msgText: string) => {
    setL3SentFinalMsg(msgText);
    setL3ReceiptReceived(true);
    playIncomingMessageChime();
    const score = computeScoreFromAttempts(wrongAttempts);
    setStatusMsg({
      type: 'ok',
      text: `Luar biasa! Pemasok daging Rp120.000/kg, kluwek Rp45/g, 3 jam masak, & kurir 48 km/liter tuntas! Mbak Sari melunasi Rp1.400.000. Skor Misi: ${score}.`,
    });
    onSuccess(score);
    window.setTimeout(() => {
      l3ReplyAndReceiptRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 90);
  };

  // === LEVEL 4 INTERACTIVE HANDLERS (Festival Kuliner Jatim - 150 Paket) ===
  const handleL4MixClick = () => {
    if (!l4SinomRatio || !l4PecelRatio) {
      setStatusMsg({
        type: 'err',
        text: 'Pilih dulu takaran rasio Es Sinom dan Bumbu Pecel Madiun sebelum mengaduk racikan festival ya!',
      });
      return;
    }
    if (l4Mixed) return;
    setStatusMsg(null);
    const next = Math.min(5, l4MixClicks + 1);
    setL4MixClicks(next);
    if (next >= 5) {
      setL4Mixed(true);
      playSoftBellSound();
    }
  };

  const handleL4GoToRoutePhase = () => {
    const okSinom = l4SinomRatio === '2:1';
    const okPecel = l4PecelRatio === '12:5:3';
    if (!okSinom || !okPecel) {
      setWrongAttempts((w) => w + 1);
      setStatusMsg({
        type: 'err',
        text: !okSinom
          ? 'Rasio Es Sinom belum tepat! Jika 2/3 bagian adalah air kunyit, maka 1/3 sisanya adalah air asam gula — bandingkan keduanya!'
          : 'Rasio Bumbu Pecel Madiun belum paling sederhana! Bagi 60% : 25% : 15% dengan FPB yang sama.',
      });
      onErrorFeedback('ratioError');
      return;
    }
    if (!l4Mixed) {
      setStatusMsg({
        type: 'err',
        text: 'Ketuk tombol "Aduk & Tumbuk Racikan Festival" hingga 5× agar bumbu dan Es Sinom tercampur merata!',
      });
      return;
    }
    setStatusMsg(null);
    setL4Phase('route_logistics');
    window.setTimeout(() => {
      l4RouteSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 140);
  };

  const handleL4GoToPackPhase = () => {
    const kmVal = parseNumericInput(l4TotalKm);
    const fuelVal = parseNumericInput(l4FuelLiters);

    if (kmVal !== 210) {
      setWrongAttempts((w) => w + 1);
      setStatusMsg({
        type: 'err',
        text: 'Jarak rute festival belum tepat! Jumlahkan 17,2 cm + 24,8 cm di peta lalu kalikan dengan skala 5 km per 1 cm.',
      });
      onErrorFeedback('scaleError');
      return;
    }
    if (fuelVal !== 15) {
      setWrongAttempts((w) => w + 1);
      setStatusMsg({
        type: 'err',
        text: 'Kebutuhan BBM mobil masih belum tepat! Bagi jarak tempuh 210 km dengan efisiensi 14 km/liter.',
      });
      onErrorFeedback('unitRateError');
      return;
    }
    if (l4CookHours !== 5) {
      setWrongAttempts((w) => w + 1);
      setStatusMsg({
        type: 'err',
        text: 'Pengaturan jam dapur belum tepat! Untuk 150 paket dengan kecepatan 30 paket/jam, bagi 150 ÷ 30.',
      });
      onErrorFeedback('unitRateError');
      return;
    }

    setStatusMsg(null);
    setL4Phase('pack_dispatch');
    window.setTimeout(() => {
      l4PackSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  const handleL4LoadTruckBatch = () => {
    if (l4LoadedPackages >= 150) return;
    const next = Math.min(150, l4LoadedPackages + 30);
    setL4LoadedPackages(next);
    if (next >= 150) {
      playSoftBellSound();
    }
  };

  const handleL4DispatchTruck = () => {
    if (l4LoadedPackages < 150) {
      setStatusMsg({
        type: 'err',
        text: 'Muat dulu seluruh 150 paket Festival ke dalam truk katering sebelum berangkat ke Malang!',
      });
      return;
    }
    setStatusMsg(null);
    setL4TruckShipped(true);
    playTruckMovingSound();
    playSoftBellSound();
    window.setTimeout(() => {
      l4GoToChatBtnRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 180);
  };

  const handleL4SendFinalMsg = (msgText: string) => {
    setL4SentFinalMsg(msgText);
    setL4ReceiptReceived(true);
    playIncomingMessageChime();
    const score = computeScoreFromAttempts(wrongAttempts);
    setStatusMsg({
      type: 'ok',
      text: `Luar biasa! Seluruh misi akbar Festival Kuliner Jawa Timur (Rasio 2:1 & 12:5:3, Rute 210 km, BBM 15 liter, 5 jam produksi, & 150 paket ke Malang) tuntas! Skor Misi: ${score}.`,
    });
    onSuccess(score);
    window.setTimeout(() => {
      l4ReplyAndReceiptRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 90);
  };

  const l1TotalFill = Math.min(
    100,
    Math.round(((l1TepungBeras + l1Tapioka + l1Gula + l1Santan) / 1650) * 100)
  );

  const l1Ingredients = [
    {
      label: 'Tepung Beras',
      unit: 'gram',
      img: '/dapur-rasio/src/assets/images/bahan_tepung_beras_1796876806009.jpg',
      val: l1TepungBeras,
      set: setL1TepungBeras,
      step: 150,
      smallStep: 50,
    },
    {
      label: 'Tepung Tapioka',
      unit: 'gram',
      img: '/dapur-rasio/src/assets/images/bahan_tepung_tapioka_1796876805400.jpg',
      val: l1Tapioka,
      set: setL1Tapioka,
      step: 50,
      smallStep: 25,
    },
    {
      label: 'Gula Pasir',
      unit: 'gram',
      img: '/dapur-rasio/src/assets/images/bahan_gula_pasir_1796876806436.jpg',
      val: l1Gula,
      set: setL1Gula,
      step: 100,
      smallStep: 50,
    },
    {
      label: 'Santan Cair',
      unit: 'ml',
      img: '/dapur-rasio/src/assets/images/bahan_santan_cair_1796876806676.jpg',
      val: l1Santan,
      set: setL1Santan,
      step: 250,
      smallStep: 50,
    },
  ];

  const grillZoneLabel =
    grillGauge < 36
      ? 'Zona Merah (Belum Matang)'
      : grillGauge < 75
        ? 'Zona Kuning (Hampir Matang)'
        : 'Zona Hijau (Matang Sempurna!)';

  const l2BoilZoneLabel =
    l2BoilGauge < 36
      ? 'Zona Merah (Kuah Masih Hangat)'
      : l2BoilGauge < 75
        ? 'Zona Kuning (Mulai Mendidih)'
        : 'Zona Hijau (Kuah Soto Matang & Harum!)';

  const l2TotalFill = Math.min(
    100,
    Math.round(((l2Ayam + l2Kaldu + l2Koya) / 9960) * 100)
  );

  const l2Ingredients = [
    {
      label: 'Ayam Suwir Segar',
      emoji: '🍗',
      unit: 'gram',
      baseDesc: 'Resep 4 porsi: 400 g',
      val: l2Ayam,
      set: setL2Ayam,
      step: 400,
      smallStep: 200,
    },
    {
      label: 'Kuah Kaldu Kunyit',
      emoji: '🍲',
      unit: 'ml',
      baseDesc: 'Resep 4 porsi: 1.200 ml',
      val: l2Kaldu,
      set: setL2Kaldu,
      step: 1200,
      smallStep: 600,
    },
    {
      label: 'Bubuk Koya Gurih',
      emoji: '🍤',
      unit: 'gram',
      baseDesc: 'Resep 4 porsi: 60 g',
      val: l2Koya,
      set: setL2Koya,
      step: 60,
      smallStep: 30,
    },
  ];

  const l3SimmerZoneLabel =
    l3CookGauge < 36
      ? 'Zona Merah (Jam ke-1 · 20 Porsi)'
      : l3CookGauge < 75
        ? 'Zona Kuning (Jam ke-2 · 40 Porsi)'
        : 'Zona Hijau (Jam ke-3 · 60 Porsi Rawon Siap!)';

  const l3TotalFill =
    (l3HasBeef ? 30 : 0) + (l3HasKluwek ? 25 : 0) + (l3HasKaldu ? 35 : 0);

  return (
    <div ref={missionCardRef} className="kawaii-card bg-white p-5 sm:p-7">
      {levelId === 'level1' && (
        <div className="space-y-5">
          {/* === PHASE 1: INGREDIENT PREP (WITH STICKY SOAL) -> THEN MIXING BOWL (SOAL HIDDEN!) === */}
          {l1Phase === 'mix' ? (
            <div className="space-y-5">
              {/* Ingredient Prep Container: Sticky Soal stays visible ONLY here, and hides once mixing starts or bowl is in view! */}
              <div className="space-y-5">
                {!(l1MixClicks > 0 || isBowlInView) ? (
                  <div className="sticky top-3 z-20 rounded-2xl border-2 border-[#F5C57A] bg-white/98 p-3.5 shadow-md backdrop-blur-xs sm:p-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex min-w-0 flex-1 items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#FFE7B8] text-[#6B4A14] sm:h-11 sm:w-11">
                          <ChefHat className="h-5 w-5 sm:h-6 sm:w-6" />
                        </div>
                        <div className="min-w-0 flex-1 space-y-2.5">
                          <h3 className="font-display text-base font-extrabold text-[#4A354A] sm:text-lg">
                            Tantangan Misi Level 1 — Produksi & Kirim 30 Gulung Ledre
                          </h3>

                          <div className="grid gap-2 sm:grid-cols-2">
                            <div className="rounded-xl border border-[#F5C57A] bg-[#FFF9EC] px-3 py-2">
                              <p className="text-[11px] font-extrabold tracking-wide text-[#8A5A10] uppercase">
                                1. Pesanan Pelanggan
                              </p>
                              <p className="mt-0.5 text-xs font-bold text-[#4A354A]">
                                Bu Ratna memesan <strong className="text-[#872924]">30 gulung Ledre Pisang Raja</strong>.
                              </p>
                              <p className="mt-0.5 text-[11px] font-medium text-[#6B526B]">
                                Siapkan adonan beserta takaran olesan untuk 30 gulung, lalu aduk merata!
                              </p>
                            </div>

                            <div className="rounded-xl border border-[#EFE2D3] bg-[#FFFDF8] px-3 py-2">
                              <p className="text-[11px] font-extrabold tracking-wide text-[#4A354A] uppercase">
                                2. Resep Dasar (10 Gulung)
                              </p>
                              <div className="mt-1 flex flex-wrap gap-1.5 text-[11px] font-bold text-[#4A354A]">
                                <span className="rounded-md bg-[#FFF9EC] px-2 py-0.5">150 g Tepung Beras</span>
                                <span className="rounded-md bg-[#FFF9EC] px-2 py-0.5">50 g Tapioka</span>
                                <span className="rounded-md bg-[#FFF9EC] px-2 py-0.5">100 g Gula Pasir</span>
                                <span className="rounded-md bg-[#FFF9EC] px-2 py-0.5">250 ml Santan</span>
                                <span className="rounded-md bg-[#FFE7B8]/70 px-2 py-0.5 text-[#6B4A14]">
                                  Olesan: 100 g Pisang Raja & 50 g Gula
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#F6C8CF] bg-[#FFF5F7] px-3 py-1.5 text-[11px] font-bold text-[#872924] tabular-nums">
                            <span>Isi Mangkuk Saat Ini:</span>
                            <span>Beras {l1TepungBeras} g</span>
                            <span>·</span>
                            <span>Tapioka {l1Tapioka} g</span>
                            <span>·</span>
                            <span>Gula {l1Gula} g</span>
                            <span>·</span>
                            <span>Santan {l1Santan} ml</span>
                            <span>·</span>
                            <span>
                              Olesan:{' '}
                              {l1GlazeChoice === 'none'
                                ? 'Belum dipilih'
                                : `${l1GlazeChoice.replace(':', ' g Pisang + ')} g Gula`}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1 text-[11px] font-extrabold">
                        {[
                          { id: 'mix', label: '1. Tuang & Aduk' },
                          { id: 'grill', label: '2. Panggangan' },
                          { id: 'wrap_pack', label: '3. Bungkus & Kemas' },
                          { id: 'chat_receipt', label: '4. Chat & Bukti Transfer' },
                        ].map((s) => (
                          <span
                            key={s.id}
                            className={`rounded-full px-2.5 py-1 ${
                              l1Phase === s.id
                                ? 'bg-[#F28B82] text-white'
                                : 'bg-[#FFF9EC] text-[#7A617A]'
                            }`}
                          >
                            {s.label}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-[#EFE2D3] bg-[#FFFDF8] px-4 py-2.5">
                    <span className="font-display text-sm font-extrabold text-[#4A354A]">
                      🥣 Tahap Mengaduk Adonan Ledre (Soal selesai disiapkan)
                    </span>
                    <span className="text-xs font-bold text-[#872924] tabular-nums">
                      Beras {l1TepungBeras} g · Tapioka {l1Tapioka} g · Gula {l1Gula} g · Santan{' '}
                      {l1Santan} ml · Olesan{' '}
                      {l1GlazeChoice === 'none'
                        ? '-'
                        : `${l1GlazeChoice.replace(':', ' g + ')} g`}
                    </span>
                  </div>
                )}

                {/* General non-spoiler thinking guide */}
                <div className="flex items-start gap-3 rounded-2xl border-2 border-[#C7DFF8] bg-[#F5F9FF] p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#DCEBFF] text-[#2C4770]">
                    <Lightbulb className="h-5 w-5" />
                  </div>
                  <div className="text-xs leading-relaxed text-[#2C4770]">
                    <p className="font-display text-sm font-extrabold">
                      Petunjuk Umum Mengerjakan Misi
                    </p>
                    <p className="mt-1 font-medium">
                      Bandingkan jumlah pesanan pelanggan dengan jumlah porsi pada resep dasar untuk
                      menentukan faktor pengalinya, lalu kalikan setiap takaran bahan dan olesan
                      dengan faktor pengali yang sama agar perbandingan rasionya tetap seimbang.
                      Setelah semua bahan & olesan dipilih, lanjut gulir ke mangkuk di bawah lalu
                      ketuk <strong>Aduk Adonan</strong> hingga muncul tanda{' '}
                      <em>“Kling! Adonan sudah tercampur!”</em>.
                    </p>
                  </div>
                </div>

                {/* Ingredient Pouring Cards */}
                <div className="grid gap-3 md:grid-cols-2">
                  {l1Ingredients.map((item) => (
                    <div
                      key={item.label}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-[#EFE2D3] bg-[#FFF9EC] px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={item.img}
                          alt={item.label}
                          referrerPolicy="no-referrer"
                          className="h-12 w-12 rounded-xl border-2 border-white object-cover shadow-2xs"
                        />
                        <div>
                          <p className="text-sm font-bold text-[#4A354A]">{item.label}</p>
                          <p className="math-expr text-xs font-extrabold text-[#D96860] tabular-nums">
                            {item.val} {item.unit}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            item.set(Math.max(0, item.val - item.smallStep));
                            setL1MixClicks(0);
                            setL1Mixed(false);
                          }}
                          className="rounded-full border border-[#DFC9D4] bg-white px-2.5 py-1 text-xs font-bold text-[#4A354A]"
                        >
                          -{item.smallStep}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            item.set(item.val + item.step);
                            triggerL1Pour(item.img, item.label);
                          }}
                          className="rounded-full bg-[#F28B82] px-3 py-1.5 text-xs font-bold text-white active:scale-95"
                        >
                          + Tuang {item.step} {item.unit}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Student-selected Pisang Raja & Gula Pasir Olesan + Jump to Bowl Helper */}
                <div className="space-y-3 rounded-2xl border-2 border-[#F5C57A] bg-[#FFE7B8]/45 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src="/dapur-rasio/src/assets/images/bahan_pisang_raja_1796876806283.jpg"
                        alt="Olesan Pisang Raja dan Gula"
                        referrerPolicy="no-referrer"
                        className="h-12 w-12 rounded-xl border-2 border-white object-cover shadow-2xs"
                      />
                      <div>
                        <p className="font-display text-sm font-extrabold text-[#6B4A14]">
                          Pilih Takaran Olesan Pisang Raja & Gula Pasir (Untuk 30 Gulung)
                        </p>
                        <p className="text-xs font-semibold text-[#7A571A]">
                          Resep dasar 10 gulung memakai 100 g Pisang Raja & 50 g Gula Pasir (rasio 2 : 1). Pilih takaran yang pas:
                        </p>
                      </div>
                    </div>
                    {(l1TepungBeras + l1Tapioka + l1Gula + l1Santan > 0 || l1GlazeChoice !== 'none') && (
                      <button
                        type="button"
                        onClick={() =>
                          mixingBowlSectionRef.current?.scrollIntoView({
                            behavior: 'smooth',
                            block: 'center',
                          })
                        }
                        className="kawaii-btn bg-[#1D5B47] px-4 py-2 text-xs text-white"
                      >
                        Selesai Menyiapkan? Lanjut Mengaduk ↓
                      </button>
                    )}
                  </div>

                  <div className="grid gap-2 sm:grid-cols-3">
                    {(
                      [
                        { id: '150:150', label: '150 g Pisang Raja + 150 g Gula' },
                        { id: '300:150', label: '300 g Pisang Raja + 150 g Gula' },
                        { id: '150:300', label: '150 g Pisang Raja + 300 g Gula' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setL1GlazeChoice(opt.id);
                          setStatusMsg(null);
                          triggerL1Pour(
                            '/dapur-rasio/src/assets/images/bahan_pisang_raja_1796876806283.jpg',
                            'Olesan Pisang Raja & Gula'
                          );
                        }}
                        className={`rounded-xl border-2 px-3 py-2.5 text-left text-xs font-extrabold transition-all ${
                          l1GlazeChoice === opt.id
                            ? 'scale-[1.02] border-[#D96860] bg-[#D96860] text-white shadow-xs'
                            : 'border-[#F5C57A] bg-white text-[#6B4A14] hover:bg-[#FFF9EC]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mixing Bowl Section OUTSIDE Ingredient Prep Wrapper so Soal leaves view cleanly */}
              <div ref={mixingBowlSectionRef} className="scroll-mt-6 space-y-4">
                <InteractiveMixingBowl
                  fillPercent={l1TotalFill}
                  hasFlour={l1TepungBeras > 0 || l1Tapioka > 0}
                  hasSugar={l1Gula > 0}
                  hasLiquid={l1Santan > 0}
                  hasBanana={l1GlazeChoice !== 'none'}
                  mixClicks={l1MixClicks}
                  requiredClicks={REQUIRED_L1_MIX_CLICKS}
                  isMixed={l1Mixed}
                  hasIngredients={
                    l1TepungBeras + l1Tapioka + l1Gula + l1Santan > 0 || l1GlazeChoice !== 'none'
                  }
                  studentName={studentName}
                  studentImg={studentImg}
                  pouringItem={l1PourDrop}
                  onMixClick={handleL1MixClick}
                  buttonTextIdle="Aduk Adonan (Ketuk Beberapa Kali)"
                />

                <button
                  ref={goToGrillBtnRef}
                  type="button"
                  onClick={handleGoToGrillPhase}
                  className={`kawaii-btn w-full scroll-mt-24 py-3.5 text-base text-white ${
                    l1Mixed
                      ? 'btn-cta-beacon bg-[#F28B82] hover:bg-[#E7776D]'
                      : 'bg-[#DFB1AE] hover:bg-[#D49B97]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Flame className="h-5 w-5" />
                    {isAlreadyCompleted
                      ? 'Masukkan Adonan ke Panggangan (Main Ulang)'
                      : 'Masukkan Adonan ke Panggangan'}
                  </span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#EFE2D3] bg-[#FFFDF8] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFE7B8] text-[#6B4A14]">
                  <ChefHat className="h-5 w-5" />
                </div>
                <p className="font-display text-sm font-extrabold text-[#4A354A] sm:text-base">
                  Proses Pembuatan & Pengiriman Pesanan Ledre
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 text-[11px] font-extrabold">
                {[
                  { id: 'mix', label: '1. Tuang & Aduk' },
                  { id: 'grill', label: '2. Panggangan' },
                  { id: 'wrap_pack', label: '3. Bungkus & Kemas' },
                  { id: 'chat_receipt', label: '4. Chat & Bukti Transfer' },
                ].map((s) => (
                  <span
                    key={s.id}
                    className={`rounded-full px-3 py-1 ${
                      l1Phase === s.id
                        ? 'bg-[#F28B82] text-white'
                        : 'bg-[#FFF9EC] text-[#7A617A]'
                    }`}
                  >
                    {s.label}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* === PHASE 2: GRILL ANIMATION + RED-YELLOW-GREEN SCALE INDICATOR === */}
          {l1Phase === 'grill' && (
            <div
              ref={grillSectionRef}
              className="scroll-mt-24 space-y-5 rounded-[24px] border-2 border-[#F5C57A] bg-[#FFF9EC] p-5 sm:p-6"
            >
              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE7B8] px-3.5 py-1 text-xs font-extrabold text-[#6B4A14]">
                  <Flame className="h-4 w-4 text-[#D96860]" /> Tahap Panggangan Ledre
                </span>
                <h4 className="mt-2 font-display text-xl font-extrabold text-[#4A354A]">
                  Memanggang Adonan Ledre di Wajan Besi Bojonegoro
                </h4>
                <p className="text-xs text-[#6B526B]">
                  Perhatikan indikator skala warna <strong>Merah → Kuning → Hijau</strong>. Setelah
                  masuk zona <strong>Hijau</strong>, keluarkan adonan!
                </p>
              </div>

              {/* Animated Pan + Golden Ledre Batter */}
              <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-[#EFE2D3] bg-white p-5">
                <div className="relative flex h-44 w-full max-w-sm items-center justify-center">
                  {/* Steam wisps */}
                  <motion.div
                    animate={{ y: [-4, -18, -4], opacity: [0.35, 0.85, 0.35] }}
                    transition={{ duration: 1.6, repeat: Infinity }}
                    className="absolute top-2 flex gap-6 text-xl text-[#D96860]/60"
                  >
                    <span>☁️</span>
                    <span>♨️</span>
                    <span>☁️</span>
                  </motion.div>

                  {/* Sizzling Griddle & Ledre Sheet */}
                  <svg viewBox="0 0 280 150" className="h-40 w-full">
                    {/* Stove flame */}
                    <motion.ellipse
                      cx="140"
                      cy="128"
                      rx="55"
                      ry="10"
                      animate={{ opacity: [0.6, 1, 0.6], scaleX: [0.95, 1.05, 0.95] }}
                      transition={{ duration: 0.7, repeat: Infinity }}
                      fill="#FF8A4C"
                    />
                    {/* Griddle Pan */}
                    <rect x="40" y="96" width="200" height="22" rx="10" fill="#5A4A5A" />
                    <rect x="235" y="102" width="38" height="10" rx="5" fill="#8E593B" />
                    {/* Ledre Batter Circle cooking from pale cream -> warm yellow -> golden crisp */}
                    <motion.ellipse
                      cx="140"
                      cy="94"
                      rx="74"
                      ry="12"
                      animate={{
                        fill:
                          grillGauge < 36
                            ? '#FFF1C9'
                            : grillGauge < 75
                              ? '#F9D67A'
                              : '#E6A23C',
                      }}
                      transition={{ duration: 0.4 }}
                      stroke="#C67E1E"
                      strokeWidth="2.5"
                    />
                  </svg>
                </div>

                {/* Red - Yellow - Green Scale Indicator */}
                <div className="mt-2 w-full max-w-lg space-y-2">
                  <div className="flex items-center justify-between text-xs font-extrabold">
                    <span className="text-[#872924]">Indikator Tingkat Kematangan:</span>
                    <span
                      className={`rounded-full px-3 py-0.5 ${
                        grillGauge < 36
                          ? 'bg-[#FAD7D4] text-[#872924]'
                          : grillGauge < 75
                            ? 'bg-[#FFE7B8] text-[#6B4A14]'
                            : 'bg-[#CDEFE3] text-[#1D5B47]'
                      }`}
                    >
                      {grillZoneLabel} ({grillGauge}%)
                    </span>
                  </div>

                  {/* Tri-color bar: Red | Yellow | Green */}
                  <div className="relative h-7 w-full overflow-hidden rounded-full border-2 border-[#EFE2D3] flex">
                    <div className="flex w-[36%] items-center justify-center bg-[#F28B82] text-[10px] font-extrabold text-white">
                      MERAH (Mentah)
                    </div>
                    <div className="flex w-[39%] items-center justify-center bg-[#FFD166] text-[10px] font-extrabold text-[#6B4A14]">
                      KUNING (Hampir)
                    </div>
                    <div className="flex w-[25%] items-center justify-center bg-[#5BA88E] text-[10px] font-extrabold text-white">
                      HIJAU (Matang!)
                    </div>
                  </div>

                  {/* Moving pointer track */}
                  <div className="relative h-5 w-full">
                    <motion.div
                      animate={{ left: `calc(${Math.min(96, grillGauge)}% - 10px)` }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-0 flex flex-col items-center"
                    >
                      <div className="h-0 w-0 border-x-8 border-b-8 border-x-transparent border-b-[#4A354A]" />
                      <span className="text-[10px] font-extrabold text-[#4A354A]">▲</span>
                    </motion.div>
                  </div>
                </div>
              </div>

              <button
                ref={takeOutGrillBtnRef}
                type="button"
                onClick={handleTakeOutFromGrill}
                className={`kawaii-btn w-full scroll-mt-24 py-3.5 text-base ${
                  grillGauge >= 75
                    ? 'btn-cta-beacon bg-[#1D5B47] text-white hover:bg-[#164737]'
                    : 'bg-[#E6D4C3] text-[#7A617A]'
                }`}
              >
                {grillGauge >= 75
                  ? '✨ Keluarkan Adonan dari Panggangan Sekarang!'
                  : isGrillingRunning
                    ? 'Menunggu Indikator Hijau...'
                    : 'Keluarkan Adonan'}
              </button>
            </div>
          )}

          {/* === PHASE 3: INTERACTIVE ROLLING + WRAPPING & PACKAGING + SHIPPING === */}
          {l1Phase === 'wrap_pack' && (
            <div
              ref={wrapPackSectionRef}
              className="scroll-mt-24 space-y-5 rounded-[24px] border-2 border-[#BBE7D8] bg-[#F2FBF7] p-5 sm:p-6"
            >
              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-extrabold text-[#1D5B47]">
                  <PackageCheck className="h-4 w-4" /> Tahap Menggulung, Memasukkan ke Kotak & Mengirim
                </span>
                <h4 className="mt-2 font-display text-xl font-extrabold text-[#4A354A]">
                  Gulung & Masukkan 30 Ledre ke Kotak untuk Bu Ratna
                </h4>
                <p className="text-xs text-[#355A4D]">
                  Ketuk tombol untuk menggulung lembaran Ledre, lalu masukkan satu per satu ke dalam kotak oleh-oleh dan segel!
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {/* Step 3A: Interactive Click-to-Roll Ledre Animation */}
                <div className="flex flex-col justify-between rounded-2xl border-2 border-[#EFE2D3] bg-white p-5 text-center">
                  <div>
                    <p className="font-display text-base font-extrabold text-[#4A354A]">
                      1. Gulung 30 Lembar Ledre
                    </p>
                    <p className="mt-0.5 text-xs text-[#7A617A]">
                      Ketuk untuk menggulung lembaran Ledre hangat hingga selesai (
                      <span className="tabular-nums font-extrabold text-[#D96860]">
                        {Math.round((rollProgress / 100) * 30)} / 30 gulung
                      </span>
                      )
                    </p>

                    {/* Dynamic SVG Curling Ledre Sheet -> Rolled Ledre Cylinder */}
                    <div className="my-4 flex h-40 flex-col items-center justify-center rounded-2xl bg-[#FFF9EC] p-3">
                      <AnimatePresence mode="wait">
                        {!isWrapped ? (
                          <motion.div
                            key="rolling-svg"
                            className="flex w-full flex-col items-center"
                          >
                            <svg viewBox="0 0 240 110" className="h-28 w-full max-w-[230px]">
                              {/* Bamboo Tray */}
                              <ellipse cx="120" cy="86" rx="96" ry="16" fill="#F2D7A8" stroke="#C89B54" strokeWidth="2.5" />
                              {(() => {
                                const t = rollProgress / 100;
                                const flatWidth = Math.max(28, 150 * (1 - t * 0.72));
                                const rollWidth = 34 + t * 110;
                                return (
                                  <g>
                                    {t < 0.92 && (
                                      <ellipse
                                        cx={120 + t * 24}
                                        cy="68"
                                        rx={flatWidth / 2}
                                        ry={24 - t * 8}
                                        fill="#F4C15D"
                                        stroke="#C67E1E"
                                        strokeWidth="2.5"
                                      />
                                    )}
                                    <rect
                                      x={120 - rollWidth / 2}
                                      y="48"
                                      width={rollWidth}
                                      height="26"
                                      rx="12"
                                      fill="#E89D38"
                                      stroke="#A65E12"
                                      strokeWidth="2.5"
                                    />
                                    <ellipse
                                      cx={120 - rollWidth / 2 + 6}
                                      cy="61"
                                      rx="7"
                                      ry="12"
                                      fill="#FFF0B8"
                                      stroke="#A65E12"
                                      strokeWidth="2"
                                    />
                                    <circle
                                      cx={120 - rollWidth / 2 + 6}
                                      cy="61"
                                      r="3"
                                      fill="#B86B1A"
                                    />
                                  </g>
                                );
                              })()}
                            </svg>
                            <p className="text-xs font-bold text-[#7A617A]">
                              {rollProgress === 0
                                ? 'Lembaran Ledre Hangat Siap Digulung'
                                : `Menggulung... ${Math.round((rollProgress / 100) * 30)} / 30 gulung`}
                            </p>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="wrapped"
                            initial={{ scale: 0.75, rotate: -6, opacity: 0 }}
                            animate={{ scale: 1, rotate: 0, opacity: 1 }}
                            transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                            className="flex flex-col items-center"
                          >
                            <img
                              src="/dapur-rasio/src/assets/images/kuliner_ledre_bojonegoro_1796872325139.jpg"
                              alt="30 Gulung Ledre Selesai Digulung"
                              referrerPolicy="no-referrer"
                              className="h-24 w-36 rounded-xl border-2 border-[#80C8AE] object-cover shadow-sm"
                            />
                            <p className="mt-2 text-xs font-extrabold text-[#1D5B47]">
                              ✓ 30 Gulung Ledre Selesai Digulung Rapi!
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Interactive Click-to-Roll Button */}
                  <div className="space-y-2">
                    <button
                      type="button"
                      disabled={isWrapped}
                      onClick={handleL1RollBatch}
                      className={`kawaii-btn w-full py-3 text-xs ${
                        isWrapped
                          ? 'cursor-default bg-[#CDEFE3] text-[#1D5B47] shadow-none'
                          : 'btn-cta-beacon bg-[#D96860] text-white hover:bg-[#C2534B]'
                      }`}
                    >
                      {isWrapped
                        ? '✓ 30 Gulung Ledre Siap Masuk Kotak'
                        : `🍌 Gulung Ledre! (+10 Gulung · ${Math.round((rollProgress / 100) * 30)}/30)`}
                    </button>
                  </div>
                </div>

                {/* Step 3B: Interactive Box Dropping, Folding, Ribbon Stamp & Delivery */}
                <div
                  ref={packCardRef}
                  className="flex scroll-mt-24 flex-col justify-between rounded-2xl border-2 border-[#EFE2D3] bg-white p-5 text-center"
                >
                  <div>
                    <p className="font-display text-base font-extrabold text-[#4A354A]">
                      2. Masukkan ke Kotak, Segel & Kirim
                    </p>
                    <p className="mt-0.5 text-xs text-[#7A617A]">
                      {!isWrapped
                        ? 'Selesaikan menggulung 30 Ledre di sebelah kiri terlebih dahulu'
                        : wrapStep === 'open'
                          ? `Langkah 1: Masukkan gulungan Ledre ke dalam kotak (${l1BoxCount}/30 gulung)`
                          : wrapStep === 'lined'
                            ? 'Langkah 2: Kotak penuh! Lipat tutup kotak oleh-oleh'
                            : wrapStep === 'closed'
                              ? 'Langkah 3: Pasang & tekan segel pita Mbah Joyo'
                              : !isPackagedShipped
                                ? 'Langkah 4: Paket tersegel! Kirim ke Bu Ratna'
                                : 'Paket sedang diantar kurir ke Bu Ratna!'}
                    </p>

                    <div className="my-4 flex h-40 flex-col items-center justify-center overflow-hidden rounded-2xl bg-[#F5F9FF] px-4">
                      {!isPackagedShipped ? (
                        <svg viewBox="0 0 240 125" className="h-32 w-full max-w-[235px]">
                          {/* Open Box Back Flap */}
                          {(wrapStep === 'open' || wrapStep === 'lined') && (
                            <polygon
                              points="55,50 185,50 175,32 65,32"
                              fill="#DFB07C"
                              stroke="#8E593B"
                              strokeWidth="2"
                            />
                          )}
                          {/* Box Base */}
                          <rect
                            x="55"
                            y="50"
                            width="130"
                            height="56"
                            rx="10"
                            fill="#F2D7A8"
                            stroke="#A66E4E"
                            strokeWidth="2.5"
                          />
                          {/* Dropping Ledre rolls inside the open box (10, 20, 30) */}
                          {(wrapStep === 'open' || wrapStep === 'lined') && (
                            <g>
                              <polygon
                                points="62,52 178,52 172,41 68,41"
                                fill="#FFFDF8"
                                stroke="#D4E9E1"
                                strokeWidth="1.5"
                              />
                              {[10, 20, 30].map((threshold, batchIdx) =>
                                l1BoxCount >= threshold ? (
                                  <motion.g
                                    key={threshold}
                                    initial={{ y: -28, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                                  >
                                    <rect
                                      x={66 + batchIdx * 38}
                                      y="43"
                                      width="32"
                                      height="15"
                                      rx="5"
                                      fill="#E89D38"
                                      stroke="#A65E12"
                                      strokeWidth="1.5"
                                    />
                                    <text
                                      x={82 + batchIdx * 38}
                                      y="54"
                                      textAnchor="middle"
                                      fontSize="7"
                                      fontWeight="800"
                                      fill="#FFFFFF"
                                    >
                                      10
                                    </text>
                                  </motion.g>
                                ) : null
                              )}
                              <text
                                x="120"
                                y="84"
                                textAnchor="middle"
                                fontSize="9.5"
                                fontWeight="800"
                                fill="#6B4A14"
                              >
                                {l1BoxCount} / 30 GULUNG DI KOTAK
                              </text>
                            </g>
                          )}
                          {/* Step 2 & 3: Closed Lid */}
                          {(wrapStep === 'closed' || wrapStep === 'sealed') && (
                            <motion.g
                              initial={{ y: -10, opacity: 0.7 }}
                              animate={{ y: 0, opacity: 1 }}
                              transition={{ duration: 0.25 }}
                            >
                              <rect
                                x="50"
                                y="38"
                                width="140"
                                height="22"
                                rx="7"
                                fill="#DFB07C"
                                stroke="#8E593B"
                                strokeWidth="2.5"
                              />
                              <text
                                x="120"
                                y="86"
                                textAnchor="middle"
                                fontSize="9.5"
                                fontWeight="800"
                                fill="#6B4A14"
                              >
                                LEDRE MBAH JOYO (30)
                              </text>
                            </motion.g>
                          )}
                          {/* Step 3: Interactive Ribbon + Seal Stamp */}
                          {(wrapStep === 'closed' || wrapStep === 'sealed') && sealSlide > 0 && (
                            <motion.g
                              initial={{ scale: 0.85, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                            >
                              <rect
                                x="112"
                                y="38"
                                width="16"
                                height="68"
                                rx="3"
                                fill="#D96860"
                              />
                              <rect
                                x="50"
                                y="66"
                                width="140"
                                height="12"
                                rx="3"
                                fill="#D96860"
                              />
                              <g transform="translate(120, 72)">
                                <circle cx="0" cy="0" r="14" fill="#1D5B47" stroke="#FFFFFF" strokeWidth="2" />
                                <text
                                  x="0"
                                  y="4"
                                  textAnchor="middle"
                                  fontSize="11"
                                  fontWeight="800"
                                  fill="#FFFFFF"
                                >
                                  ✓
                                </text>
                              </g>
                            </motion.g>
                          )}
                        </svg>
                      ) : (
                        <div className="w-full space-y-2">
                          <div className="relative flex h-12 w-full items-center overflow-hidden rounded-xl bg-white px-3">
                            <motion.div
                              initial={{ x: 0 }}
                              animate={{ x: 165 }}
                              transition={{ duration: 1.8, repeat: Infinity, repeatType: 'loop' }}
                              className="flex items-center gap-1 text-2xl"
                            >
                              <span className="text-base">📦</span>
                              <span style={{ display: 'inline-block', transform: 'scaleX(-1)' }}>🛵</span>
                            </motion.div>
                            <span className="ml-auto text-xs font-extrabold text-[#1D5B47]">
                              🏠 Rumah Bu Ratna
                            </span>
                          </div>
                          <p className="text-xs font-extrabold text-[#1D5B47]">
                            ✓ Paket 30 Ledre Terbungkus Rapi & Meluncur ke Bu Ratna!
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Interactive Click-to-Pack Controls */}
                  <div className="space-y-2">
                    {wrapStep === 'open' && (
                      <button
                        type="button"
                        disabled={!isWrapped}
                        onClick={handleL1DropRollsToBox}
                        className={`kawaii-btn w-full py-2.5 text-xs ${
                          isWrapped
                            ? 'btn-cta-beacon bg-[#2C4770] text-white'
                            : 'cursor-not-allowed bg-[#E0D6CC] text-[#8A7A8A] shadow-none'
                        }`}
                      >
                        {`📦 + Masukkan 10 Gulung Ledre ke Kotak (${l1BoxCount}/30)`}
                      </button>
                    )}

                    {wrapStep === 'lined' && (
                      <button
                        type="button"
                        onClick={() => {
                          setWrapStep('closed');
                          playSoftBellSound();
                        }}
                        className="kawaii-btn btn-cta-beacon w-full bg-[#2C4770] py-2.5 text-xs text-white"
                      >
                        📦 2. Lipat & Tutup Kotak Oleh-Oleh
                      </button>
                    )}

                    {wrapStep === 'closed' && (
                      <button
                        type="button"
                        onClick={handleL1SealBox}
                        className="kawaii-btn btn-cta-beacon w-full bg-[#D96860] py-2.5 text-xs text-white hover:bg-[#C2534B]"
                      >
                        🎀 3. Pasang Pita & Tekan Segel Kotak!
                      </button>
                    )}

                    {wrapStep === 'sealed' && (
                      <button
                        type="button"
                        disabled={isPackagedShipped}
                        onClick={() => {
                          setIsPackagedShipped(true);
                          playSoftBellSound();
                          window.setTimeout(() => {
                            goToChatBtnRef.current?.scrollIntoView({
                              behavior: 'smooth',
                              block: 'center',
                            });
                          }, 220);
                        }}
                        className={`kawaii-btn w-full py-2.5 text-xs ${
                          !isPackagedShipped
                            ? 'btn-cta-beacon bg-[#1D5B47] text-white'
                            : 'bg-[#CDEFE3] text-[#1D5B47]'
                        }`}
                      >
                        {isPackagedShipped
                          ? '✓ Paket Sedang Dikirim ke Bu Ratna'
                          : '🛵 4. Kirim Paket ke Rumah Bu Ratna'}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {isPackagedShipped && (
                <button
                  ref={goToChatBtnRef}
                  type="button"
                  onClick={() => {
                    setL1Phase('chat_receipt');
                    window.setTimeout(() => {
                      chatReceiptSectionRef.current?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                      });
                    }, 120);
                  }}
                  className="kawaii-btn btn-cta-beacon w-full scroll-mt-24 bg-[#1D5B47] py-3.5 text-sm text-white hover:bg-[#164737]"
                >
                  💬 Hubungi Bu Ratna untuk Konfirmasi Pengiriman & Pembayaran →
                </button>
              )}
            </div>
          )}

          {/* === PHASE 4: MESSAGE BOXES TO BU RATNA + TRANSFER RECEIPT === */}
          {l1Phase === 'chat_receipt' && (
            <div
              ref={chatReceiptSectionRef}
              className="scroll-mt-24 space-y-4 rounded-[24px] border-2 border-[#F6C8CF] bg-[#FFF0F3] p-5 sm:p-6"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-extrabold text-[#872924]">
                  <Send className="h-3.5 w-3.5" /> Hubungi Bu Ratna Wulandari
                </span>
                <h4 className="mt-2 font-display text-xl font-extrabold text-[#4A354A]">
                  Pilih Kotak Pesan untuk Dikirimkan ke Bu Ratna
                </h4>
                <p className="text-xs text-[#6B526B]">
                  Paket 30 gulung Ledre sedang menuju rumah Bu Ratna. Pilih pesan konfirmasi yang
                  ingin kamu kirimkan!
                </p>
              </div>

              {!sentMessageToBuRatna ? (
                <div className="space-y-2.5">
                  {BU_RATNA_MESSAGE_BOXES.map((box, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSendMessageToBuRatna(box)}
                      className="btn-cta-beacon flex w-full items-center justify-between gap-3 rounded-2xl border-2 border-[#F28B82] bg-white px-4 py-3 text-left text-xs font-bold text-[#4A354A] hover:bg-[#FFF9EC] sm:text-sm"
                    >
                      <span>{box}</span>
                      <Send className="h-4 w-4 shrink-0 text-[#D96860]" />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  {/* Sent student message */}
                  <div className="ml-auto max-w-xl rounded-2xl rounded-tr-xs border-2 border-[#9AD8C2] bg-[#F2FBF7] px-4 py-3 text-sm font-semibold text-[#1D5B47]">
                    <p className="text-[11px] font-extrabold text-[#2B6E58]">
                      Pesan Terkirim ke Bu Ratna ({studentName}):
                    </p>
                    <p className="mt-0.5">{sentMessageToBuRatna}</p>
                  </div>

                  {/* Bu Ratna's reply & Transfer Receipt (Immediately shown and scrolled into focus!) */}
                  {receiptReceived && (
                    <motion.div
                      ref={buRatnaReplyAndReceiptRef}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="scroll-mt-8 space-y-3"
                    >
                      <div className="max-w-xl rounded-2xl rounded-tl-xs border-2 border-[#EFE2D3] bg-white px-4 py-3 text-sm font-semibold text-[#4A354A]">
                        <p className="text-[11px] font-extrabold text-[#D96860]">
                          👩🏽‍🍳 Balasan Bu Ratna Wulandari:
                        </p>
                        <p className="mt-0.5">
                          “Alhamdulillah, paket 30 gulung Ledre sudah Ibu terima dalam kondisi hangat
                          dan harum sekali! Ini Ibu kirimkan bukti transfer pembayarannya ya,{' '}
                          {studentName}!”
                        </p>
                      </div>

                      {/* Digital Transfer Receipt Card */}
                      <div className="w-full max-w-md overflow-hidden rounded-2xl border-2 border-[#5BA88E] bg-white p-4 shadow-md sm:p-5">
                        <div className="flex items-start justify-between gap-2 border-b-2 border-dashed border-[#D4E9E1] pb-3">
                          <div className="flex min-w-0 flex-1 items-center gap-2 text-[#1D5B47]">
                            <Receipt className="h-5 w-5 shrink-0" />
                            <span className="font-display text-sm font-extrabold sm:text-base">
                              Bukti Transfer Pembayaran
                            </span>
                          </div>
                          <span className="shrink-0 rounded-full bg-[#CDEFE3] px-3 py-0.5 text-xs font-extrabold text-[#1D5B47]">
                            LUNAS ✓
                          </span>
                        </div>

                        <div className="mt-3 space-y-2 text-xs text-[#4A354A]">
                          <div className="flex items-start justify-between gap-3">
                            <span className="min-w-0 flex-1 text-[#7A617A]">Status Transaksi:</span>
                            <span className="shrink-0 text-right font-extrabold text-[#1D5B47]">
                              Pembayaran Diterima
                            </span>
                          </div>
                          <div className="flex items-start justify-between gap-3">
                            <span className="min-w-0 flex-1 text-[#7A617A]">Pengirim:</span>
                            <span className="shrink-0 text-right font-bold">
                              Bu Ratna Wulandari
                            </span>
                          </div>
                          <div className="flex items-start justify-between gap-3">
                            <span className="min-w-0 flex-1 text-[#7A617A]">Penerima:</span>
                            <span className="max-w-[60%] break-words text-right font-bold text-[#4A354A]">
                              {studentName}
                            </span>
                          </div>
                          <div className="flex items-start justify-between gap-3">
                            <span className="min-w-0 flex-1 text-[#7A617A]">Pesanan:</span>
                            <span className="shrink-0 text-right font-bold">
                              30 Gulung Ledre Pisang Raja
                            </span>
                          </div>
                          <div className="flex items-start justify-between gap-3 border-t border-[#EFE2D3] pt-2 text-sm">
                            <span className="min-w-0 flex-1 font-extrabold text-[#4A354A]">
                              Total Diterima:
                            </span>
                            <span className="math-expr shrink-0 text-right font-extrabold text-[#1D5B47] tabular-nums">
                              Rp150.000
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {levelId === 'level2' && (
        <div className="space-y-5">
          {/* === PHASE 1: UKUR JARAK LAMONGAN + ONGKOS KIRIM + CHAT PAK HENDRO === */}
          {l2Phase === 'map_ongkir' && (
            <div className="space-y-5">
              {/* Sticky Mission Banner for Phase 1 */}
              <div className="sticky top-3 z-20 rounded-2xl border-2 border-[#9AD8C2] bg-white/98 p-3.5 shadow-md backdrop-blur-xs sm:p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#CDEFE3] text-[#1D5B47] sm:h-11 sm:w-11">
                      <Compass className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display text-base font-extrabold text-[#4A354A] sm:text-lg">
                        Tantangan Misi Level 2 — Rute & Ongkir ke Lamongan
                      </h3>
                      <p className="text-xs leading-relaxed font-semibold text-[#4A354A] sm:text-sm">
                        <strong>Pak Hendro</strong> di <strong>Lamongan</strong> memesan{' '}
                        <strong>24 porsi Soto Ayam Lamongan</strong> (Rp15.000/porsi) dan ingin
                        tahu jarak serta biaya ongkos kirim dari Bojonegoro. Skala peta{' '}
                        <strong>1 : 500.000 (1 cm = 5 km)</strong>, dan tarif ongkos kirim adalah{' '}
                        <strong>Rp1.000 per 1 km</strong>.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setL2ShowHint((v) => !v)}
                      className="inline-flex items-center gap-1 rounded-full border-2 border-[#C7DFF8] bg-[#F5F9FF] px-3 py-1 text-[11px] font-extrabold text-[#2C4770] hover:bg-[#DCEBFF]"
                    >
                      <Lightbulb className="h-3.5 w-3.5" />
                      {l2ShowHint ? 'Tutup Petunjuk' : 'Petunjuk Umum'}
                    </button>
                  </div>
                </div>

                {/* Phase Progress Pills */}
                <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px] font-extrabold">
                  {[
                    { id: 'map_ongkir', label: '1. Peta & Ongkir Lamongan' },
                    { id: 'cook_soto', label: '2. Masak 24 Porsi Soto' },
                    { id: 'boil_pack_deliver', label: '3. Rebus, Kemas & Antar' },
                    { id: 'chat_receipt', label: '4. Chat & Bukti Transfer' },
                  ].map((s) => (
                    <span
                      key={s.id}
                      className={`rounded-full px-2.5 py-0.5 ${
                        l2Phase === s.id
                          ? 'bg-[#1D5B47] text-white'
                          : 'bg-[#F2FBF7] text-[#7A617A]'
                      }`}
                    >
                      {s.label}
                    </span>
                  ))}
                </div>

                {l2ShowHint && (
                  <div className="mt-2.5 rounded-xl border border-[#C7DFF8] bg-[#F5F9FF] px-3.5 py-2.5 text-xs leading-relaxed text-[#2C4770]">
                    <p>
                      Klik tombol <strong>Ukur ke Lamongan (13 cm)</strong> pada penggaris peta di
                      bawah. Kalikan panjang cm di peta dengan <strong>5 km/cm</strong> untuk
                      mendapat jarak tempuh (km), lalu kalikan jarak km tersebut dengan tarif ongkir{' '}
                      <strong>Rp1.000/km</strong>!
                    </p>
                  </div>
                )}
              </div>

              {/* Unified Interactive Lamongan Map & Ruler */}
              <InteractiveMapRuler mode="challenge" maxCm={13} lamonganOnly={true} />

              {/* Input Distance & Shipping Fee */}
              <div className="space-y-4 rounded-2xl border-2 border-[#C7DFF8] bg-[#F5F9FF] p-4 sm:p-5">
                <div>
                  <p className="font-display text-base font-extrabold text-[#2C4770]">
                    Hitung Jarak & Ongkos Kirim Bojonegoro → Lamongan
                  </p>
                  <p className="text-xs font-semibold text-[#3B5984]">
                    Masukkan jarak tempuh sebenarnya dan total ongkos kirim (Rp1.000 per km) untuk
                    dikirim ke Pak Hendro:
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#C7DFF8] bg-white p-3.5">
                    <label
                      htmlFor="l2-dist-lamongan"
                      className="block text-xs font-extrabold text-[#2C4770]"
                    >
                      1. Jarak Bojonegoro → Lamongan
                    </label>
                    <p className="mt-0.5 text-[11px] font-semibold text-[#6B526B]">
                      Panjang peta 13 cm · Skala 1 cm = 5 km
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <input
                        id="l2-dist-lamongan"
                        type="text"
                        inputMode="numeric"
                        value={l2DistLamongan}
                        disabled={l2MapChatSent}
                        onChange={(e) => setL2DistLamongan(e.target.value)}
                        placeholder="Isi jarak..."
                        className="w-full rounded-xl border-2 border-[#C7DFF8] bg-[#FFFDF8] px-3.5 py-2 text-sm font-bold text-[#4A354A] tabular-nums disabled:bg-[#F2FBF7]"
                      />
                      <span className="shrink-0 text-xs font-extrabold text-[#2C4770]">km</span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#C7DFF8] bg-white p-3.5">
                    <label
                      htmlFor="l2-ongkir-lamongan"
                      className="block text-xs font-extrabold text-[#2C4770]"
                    >
                      2. Ongkos Kirim ke Lamongan
                    </label>
                    <p className="mt-0.5 text-[11px] font-semibold text-[#6B526B]">
                      Tarif kirim: Rp1.000 untuk setiap 1 km
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="shrink-0 text-xs font-extrabold text-[#2C4770]">Rp</span>
                      <input
                        id="l2-ongkir-lamongan"
                        type="text"
                        inputMode="numeric"
                        value={l2OngkirLamongan}
                        disabled={l2MapChatSent}
                        onChange={(e) => setL2OngkirLamongan(e.target.value)}
                        placeholder="Isi total ongkir..."
                        className="min-w-0 flex-1 rounded-xl border-2 border-[#C7DFF8] bg-[#FFFDF8] px-3.5 py-2 text-sm font-bold text-[#4A354A] tabular-nums disabled:bg-[#F2FBF7]"
                      />
                    </div>
                  </div>
                </div>

                {!l2MapChatSent ? (
                  <button
                    type="button"
                    onClick={handleL2SubmitMapAndOngkir}
                    className="kawaii-btn btn-cta-beacon w-full bg-[#2C4770] py-3 text-sm text-white hover:bg-[#1E3354]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Send className="h-4 w-4" />
                      Kirim Hasil Jarak & Ongkir ke Pak Hendro
                    </span>
                  </button>
                ) : (
                  <motion.div
                    ref={l2MapReplyRef}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="scroll-mt-24 space-y-3 rounded-2xl border-2 border-[#80C8AE] bg-white p-4 shadow-sm"
                  >
                    <div className="ml-auto max-w-xl rounded-2xl rounded-tr-xs border border-[#9AD8C2] bg-[#F2FBF7] px-3.5 py-2.5 text-xs font-semibold text-[#1D5B47]">
                      <p className="font-extrabold">📤 {studentName}:</p>
                      <p className="mt-0.5">
                        “Halo Pak Hendro, jarak Bojonegoro–Lamongan adalah{' '}
                        <strong>65 km</strong>, jadi ongkos kirimnya <strong>Rp65.000</strong> ya
                        Pak!”
                      </p>
                    </div>

                    <div className="max-w-xl rounded-2xl rounded-tl-xs border border-[#C7DFF8] bg-[#F5F9FF] px-3.5 py-2.5 text-xs font-semibold text-[#2C4770]">
                      <p className="font-extrabold">👨‍💼 Balasan Pak Hendro:</p>
                      <p className="mt-0.5">
                        “Cocok sekali, {studentName}! 24 porsi Soto (Rp360.000) + ongkir 65 km
                        (Rp65.000) ={' '}
                        <strong>Rp425.000</strong>. Bapak setuju, silakan langsung dimasak ya!”
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleL2GoToCookPhase}
                      className="kawaii-btn btn-cta-beacon w-full bg-[#1D5B47] py-3.5 text-sm text-white hover:bg-[#164737]"
                    >
                      🍲 Lanjut ke Dapur: Siapkan & Masak 24 Porsi Soto Lamongan →
                    </button>
                  </motion.div>
                )}
              </div>
            </div>
          )}

          {/* === PHASE 2: TUANG BAHAN 24 PORSI KE PANCI SOTO & ADUK === */}
          {l2Phase === 'cook_soto' && (
            <div ref={l2CookSectionRef} className="scroll-mt-6 space-y-5">
              {/* Phase Progress Strip outside sticky card so sticky Soal Resep never becomes too tall or clipped */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-[#BBE7D8] bg-[#F2FBF7] px-4 py-2.5">
                <span className="font-display text-xs font-extrabold text-[#1D5B47] sm:text-sm">
                  🍲 Tahap 2 · Masak 24 Porsi Soto Ayam Lamongan
                </span>
                <div className="flex flex-wrap gap-1 text-[11px] font-extrabold">
                  {[
                    { id: 'map_ongkir', label: '1. Peta & Ongkir' },
                    { id: 'cook_soto', label: '2. Masak Soto' },
                    { id: 'boil_pack_deliver', label: '3. Rebus & Antar' },
                    { id: 'chat_receipt', label: '4. Bukti Transfer' },
                  ].map((s) => (
                    <span
                      key={s.id}
                      className={`rounded-full px-2.5 py-0.5 ${
                        l2Phase === s.id
                          ? 'bg-[#1D5B47] text-white'
                          : 'bg-white text-[#7A617A]'
                      }`}
                    >
                      {s.label}
                    </span>
                  ))}
                </div>
              </div>

              {/* Ingredient Prep Container: Sticky Soal Resep stays 100% readable while pouring, and collapses only after stirring starts */}
              <div className="space-y-4">
                {l2SotoMixClicks === 0 ? (
                  <div className="sticky top-2 z-20 rounded-2xl border-2 border-[#9AD8C2] bg-white/98 p-3.5 shadow-md backdrop-blur-xs sm:p-4">
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="flex min-w-0 flex-1 items-start gap-2.5 sm:gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFE7B8] text-[#6B4A14] sm:h-10 sm:w-10">
                          <ChefHat className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1 space-y-1">
                          <p className="text-xs leading-relaxed font-semibold text-[#4A354A] sm:text-sm">
                            <strong>Soal Resep:</strong> Resep dasar <strong>4 porsi</strong> Soto
                            memakai <strong>400 g Ayam Suwir</strong>, <strong>1.200 ml Kaldu</strong>
                            , dan <strong>60 g Bubuk Koya</strong>. Perbesar takaran untuk{' '}
                            <strong>24 porsi</strong> pesanan Pak Hendro, tuang ke panci, lalu
                            aduk hingga merata!
                          </p>
                          <p className="text-[11px] font-bold text-[#1D5B47] tabular-nums">
                            Isi Panci Saat Ini: Ayam {l2Ayam.toLocaleString('id-ID')} g · Kaldu{' '}
                            {l2Kaldu.toLocaleString('id-ID')} ml · Koya {l2Koya} g
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleL2ResetCook}
                        className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#F28B82] bg-[#FFF0F3] px-3 py-1.5 text-xs font-extrabold text-[#872924] hover:bg-[#FFE0E6]"
                        title="Reset semua takaran bahan dan riwayat percobaan salah"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Ulangi
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-[#BBE7D8] bg-[#F2FBF7] px-4 py-2.5">
                    <span className="font-display text-sm font-extrabold text-[#1D5B47]">
                      🍲 Tahap Mengaduk Kuah Soto Lamongan
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-[#1D5B47] tabular-nums">
                        Ayam {l2Ayam.toLocaleString('id-ID')} g · Kaldu{' '}
                        {l2Kaldu.toLocaleString('id-ID')} ml · Koya {l2Koya} g
                      </span>
                      <button
                        type="button"
                        onClick={handleL2ResetCook}
                        className="inline-flex items-center gap-1 rounded-full border border-[#F28B82] bg-white px-2.5 py-1 text-[11px] font-extrabold text-[#872924] hover:bg-[#FFF0F3]"
                      >
                        <RotateCcw className="h-3 w-3" />
                        Ulangi
                      </button>
                    </div>
                  </div>
                )}

                {/* Non-spoiler thinking guide */}
                <div className="flex items-start gap-3 rounded-2xl border-2 border-[#C7DFF8] bg-[#F5F9FF] p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#DCEBFF] text-[#2C4770]">
                    <Lightbulb className="h-5 w-5" />
                  </div>
                  <div className="text-xs leading-relaxed text-[#2C4770]">
                    <p className="font-display text-sm font-extrabold">
                      Petunjuk Umum Menghitung Bahan 24 Porsi
                    </p>
                    <p className="mt-1 font-medium">
                      Bandingkan <strong>24 porsi pesanan</strong> dengan{' '}
                      <strong>4 porsi resep dasar</strong> untuk mengetahui berapa kali lipat semua
                      bahan harus diperbesar, lalu tuang ketiga bahan ke panci dan ketuk{' '}
                      <strong>Aduk Kuah Soto</strong> sebanyak 5 kali!
                    </p>
                  </div>
                </div>

                {/* 3 Ingredient Pour Cards */}
                <div className="grid gap-3 md:grid-cols-3">
                  {l2Ingredients.map((item) => (
                    <div
                      key={item.label}
                      className="flex flex-col justify-between gap-3 rounded-2xl border-2 border-[#EFE2D3] bg-[#FFF9EC] p-4"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-white bg-white text-2xl shadow-2xs">
                          {item.emoji}
                        </span>
                        <div>
                          <p className="text-sm font-bold text-[#4A354A]">{item.label}</p>
                          <p className="text-[11px] font-semibold text-[#7A617A]">{item.baseDesc}</p>
                          <p className="math-expr mt-0.5 text-xs font-extrabold text-[#1D5B47] tabular-nums">
                            {item.val.toLocaleString('id-ID')} {item.unit}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            item.set(Math.max(0, item.val - item.smallStep));
                            setL2SotoMixClicks(0);
                            setL2SotoMixed(false);
                          }}
                          className="rounded-full border border-[#DFC9D4] bg-white px-2.5 py-1 text-xs font-bold text-[#4A354A]"
                        >
                          -{item.smallStep}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            item.set(item.val + item.step);
                            triggerL2Pour(item.emoji, item.label);
                          }}
                          className="rounded-full bg-[#1D5B47] px-3 py-1.5 text-xs font-bold text-white active:scale-95"
                        >
                          + Tuang {item.step.toLocaleString('id-ID')} {item.unit}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={handleL2ResetCook}
                    className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#F28B82] bg-[#FFF0F3] px-4 py-2 text-xs font-extrabold text-[#872924] hover:bg-[#FFE0E6]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Ulangi & Reset Takaran Bahan
                  </button>

                  {l2Ayam + l2Kaldu + l2Koya > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        l2PotSectionRef.current?.scrollIntoView({
                          behavior: 'smooth',
                          block: 'center',
                        })
                      }
                      className="kawaii-btn bg-[#2C4770] px-4 py-2 text-xs text-white"
                    >
                      Selesai Menyiapkan Bahan? Lanjut Mengaduk ke Panci ↓
                    </button>
                  )}
                </div>
              </div>

              {/* Interactive Animated Soto Pot (Outside Prep Wrapper so Sticky Soal releases naturally above pot) */}
              <div ref={l2PotSectionRef} className="scroll-mt-6 space-y-4">
                <InteractiveSotoPot
                  fillPercent={l2TotalFill}
                  hasAyam={l2Ayam > 0}
                  hasKaldu={l2Kaldu > 0}
                  hasKoya={l2Koya > 0}
                  mixClicks={l2SotoMixClicks}
                  requiredClicks={REQUIRED_L2_MIX_CLICKS}
                  isMixed={l2SotoMixed}
                  hasIngredients={l2Ayam + l2Kaldu + l2Koya > 0}
                  studentName={studentName}
                  studentImg={studentImg}
                  pouringItem={l2SotoPourDrop}
                  onMixClick={handleL2SotoMixClick}
                  buttonTextIdle="Aduk Kuah Soto 24 Porsi (Ketuk 5×)"
                />

                <button
                  ref={l2GoToBoilBtnRef}
                  type="button"
                  onClick={handleL2StartBoiling}
                  className={`kawaii-btn w-full scroll-mt-24 py-3.5 text-base text-white ${
                    l2SotoMixed
                      ? 'btn-cta-beacon bg-[#F28B82] hover:bg-[#E7776D]'
                      : 'bg-[#DFB1AE] hover:bg-[#D49B97]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Flame className="h-5 w-5" />
                    Rebus Kuah Soto Hingga Matang & Siap Kemas →
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* === PHASE 3: REBUS HINGGA HIJAU + KEMAS 24 MANGKUK + KIRIM KURIR LAMONGAN === */}
          {l2Phase === 'boil_pack_deliver' && (
            <div ref={l2BoilSectionRef} className="scroll-mt-24 space-y-5">
              {/* Compact Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-[#BBE7D8] bg-[#FFFDF8] px-4 py-3">
                <span className="font-display text-sm font-extrabold text-[#1D5B47]">
                  🔥 Tahap 3 · Merebus Kuah, Mengemas 24 Mangkuk & Mengirim ke Lamongan
                </span>
                <div className="flex flex-wrap gap-1 text-[11px] font-extrabold">
                  <span className="rounded-full bg-[#CDEFE3] px-2.5 py-0.5 text-[#1D5B47]">
                    ✓ Peta 65 km
                  </span>
                  <span className="rounded-full bg-[#CDEFE3] px-2.5 py-0.5 text-[#1D5B47]">
                    ✓ 24 Porsi Teraduk
                  </span>
                  <span className="rounded-full bg-[#1D5B47] px-2.5 py-0.5 text-white">
                    3. Rebus & Antar
                  </span>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {/* 3A: Red -> Yellow -> Green Simmering Gauge */}
                <div className="flex flex-col justify-between rounded-2xl border-2 border-[#F5C57A] bg-[#FFF9EC] p-5">
                  <div className="text-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE7B8] px-3 py-1 text-xs font-extrabold text-[#6B4A14]">
                      <Flame className="h-3.5 w-3.5 text-[#D96860]" /> Merebus Kuah Soto Lamongan
                    </span>
                    <h4 className="mt-2 font-display text-lg font-extrabold text-[#4A354A]">
                      Menunggu Kuah Mendidih Sempurna
                    </h4>
                  </div>

                  {/* Animated Simmering Soto Pot (Panci) with Mie & Bihun SVG */}
                  <div className="my-3 flex flex-col items-center justify-center rounded-2xl border-2 border-[#EFE2D3] bg-white p-4">
                    <svg
                      viewBox="0 0 280 175"
                      className="h-44 w-full max-w-[270px]"
                      role="img"
                      aria-label="Panci kuah Soto Lamongan berisi mie kuning, bihun, ayam suwir, dan daun bawang sedang direbus di atas kompor"
                    >
                      <defs>
                        <clipPath id="l2SotoBrothClip">
                          <ellipse cx="140" cy="64" rx="70" ry="20" />
                        </clipPath>
                        <linearGradient id="l2PotMetal" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#D7DEE6" />
                          <stop offset="35%" stopColor="#F8FAFC" />
                          <stop offset="75%" stopColor="#E2E8F0" />
                          <stop offset="100%" stopColor="#BAC5D1" />
                        </linearGradient>
                      </defs>

                      {/* Stove Stand & Burner */}
                      <rect x="72" y="150" width="136" height="12" rx="5" fill="#4A354A" />
                      <rect x="92" y="143" width="96" height="8" rx="3" fill="#6D5A6D" />
                      {/* Animated Gas Flame underneath Panci */}
                      <motion.ellipse
                        cx="140"
                        cy="139"
                        rx="48"
                        ry="7"
                        animate={{ opacity: [0.55, 1, 0.55], scaleX: [0.94, 1.07, 0.94] }}
                        transition={{ duration: 0.65, repeat: Infinity }}
                        fill="#FF8A4C"
                      />
                      <motion.path
                        d="M 108 142 Q 116 128 124 142 Q 132 126 140 142 Q 148 126 156 142 Q 164 128 172 142 Z"
                        animate={{ scaleY: [0.88, 1.14, 0.88] }}
                        transition={{ duration: 0.45, repeat: Infinity }}
                        style={{ transformOrigin: '140px 142px' }}
                        fill="#4DA3FF"
                        opacity="0.85"
                      />

                      {/* Left & Right Pot Handles (Kuping Panci) */}
                      <path
                        d="M 60 72 C 40 72, 40 94, 64 94"
                        fill="none"
                        stroke="#5A4A5A"
                        strokeWidth="6"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 220 72 C 240 72, 240 94, 216 94"
                        fill="none"
                        stroke="#5A4A5A"
                        strokeWidth="6"
                        strokeLinecap="round"
                      />

                      {/* Cooking Pot Body (Panci melengkung, bukan kotak) */}
                      <path
                        d="M 62 64 L 74 122 Q 78 136 140 136 Q 202 136 206 122 L 218 64 Z"
                        fill="url(#l2PotMetal)"
                        stroke="#5A4A5A"
                        strokeWidth="3.5"
                        strokeLinejoin="round"
                      />
                      {/* Metallic Rim Highlight */}
                      <ellipse
                        cx="140"
                        cy="64"
                        rx="78"
                        ry="23"
                        fill="#EDF2F7"
                        stroke="#5A4A5A"
                        strokeWidth="3.5"
                      />

                      {/* Golden Soto Broth Surface */}
                      <motion.ellipse
                        cx="140"
                        cy="64"
                        rx="70"
                        ry="20"
                        animate={{
                          fill:
                            l2BoilGauge < 36
                              ? '#FFF1C9'
                              : l2BoilGauge < 75
                                ? '#F9D67A'
                                : '#F3B429',
                        }}
                        transition={{ duration: 0.35 }}
                      />

                      {/* Inside Pot: Mie Kuning, Bihun Putih, Ayam Suwir & Daun Bawang */}
                      <g clipPath="url(#l2SotoBrothClip)">
                        {/* Curly Yellow Egg Noodles (Mie Kuning) */}
                        <path
                          d="M 86 64 Q 96 54 106 64 T 126 64 T 146 64 T 166 64"
                          fill="none"
                          stroke="#E59819"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                        />
                        <path
                          d="M 96 72 Q 108 62 120 72 T 144 72 T 168 72 T 188 72"
                          fill="none"
                          stroke="#D98212"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                        {/* Thin White Rice Vermicelli (Bihun Halus) */}
                        <path
                          d="M 104 58 Q 116 66 128 57 T 152 59 T 176 57 T 196 63"
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          opacity="0.95"
                        />
                        <path
                          d="M 88 68 Q 102 76 116 67 T 142 69 T 168 68 T 192 74"
                          fill="none"
                          stroke="#FFFDF6"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          opacity="0.9"
                        />
                        {/* Shredded Chicken (Ayam Suwir) */}
                        <rect x="115" y="58" width="14" height="4.5" rx="2" fill="#FFF7DF" transform="rotate(-12 122 60)" />
                        <rect x="150" y="66" width="15" height="4.5" rx="2" fill="#FDEAC2" transform="rotate(14 157 68)" />
                        <rect x="132" y="69" width="12" height="4" rx="2" fill="#FFF7DF" transform="rotate(-6 138 71)" />
                        {/* Green Scallion Rings (Daun Bawang) */}
                        <circle cx="110" cy="63" r="3" fill="#419D6A" />
                        <circle cx="145" cy="59" r="2.8" fill="#2E8555" />
                        <circle cx="172" cy="64" r="3" fill="#419D6A" />
                        <circle cx="128" cy="74" r="2.6" fill="#2E8555" />

                        {/* Boiling Bubbles inside the broth */}
                        {[0, 1, 2, 3].map((b) => (
                          <motion.circle
                            key={b}
                            cx={96 + b * 29}
                            r={l2BoilGauge >= 75 ? 4.2 : 2.8}
                            fill="#FFFDF8"
                            animate={{ cy: [74, 54, 74], opacity: [0.25, 0.95, 0.2] }}
                            transition={{
                              duration: l2BoilGauge >= 75 ? 0.7 : 1.25,
                              delay: b * 0.18,
                              repeat: Infinity,
                            }}
                          />
                        ))}
                      </g>

                      {/* Steam Wisps */}
                      <motion.path
                        d="M 108 38 Q 100 22 112 10 M 140 34 Q 148 18 138 6 M 172 38 Q 164 22 176 10"
                        fill="none"
                        stroke="#80C8AE"
                        strokeWidth="3"
                        strokeLinecap="round"
                        animate={{ y: [0, -7, 0], opacity: [0.35, 0.95, 0.35] }}
                        transition={{ duration: 1.4, repeat: Infinity }}
                      />
                    </svg>

                    {/* Gauge Bar */}
                    <div className="mt-2 w-full space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-extrabold">
                        <span className="text-[#872924]">Tingkat Kematangan Kuah:</span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 ${
                            l2BoilGauge < 36
                              ? 'bg-[#FAD7D4] text-[#872924]'
                              : l2BoilGauge < 75
                                ? 'bg-[#FFE7B8] text-[#6B4A14]'
                                : 'bg-[#CDEFE3] text-[#1D5B47]'
                          }`}
                        >
                          {l2BoilZoneLabel} ({l2BoilGauge}%)
                        </span>
                      </div>
                      <div className="flex h-6 w-full overflow-hidden rounded-full border-2 border-[#EFE2D3]">
                        <div className="flex w-[36%] items-center justify-center bg-[#F28B82] text-[9px] font-extrabold text-white">
                          MERAH
                        </div>
                        <div className="flex w-[39%] items-center justify-center bg-[#FFD166] text-[9px] font-extrabold text-[#6B4A14]">
                          KUNING
                        </div>
                        <div className="flex w-[25%] items-center justify-center bg-[#5BA88E] text-[9px] font-extrabold text-white">
                          HIJAU
                        </div>
                      </div>
                      <div className="relative h-4 w-full">
                        <motion.div
                          animate={{ left: `calc(${Math.min(95, l2BoilGauge)}% - 8px)` }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-0 text-[10px] font-extrabold text-[#4A354A]"
                        >
                          ▲
                        </motion.div>
                      </div>
                    </div>
                  </div>

                  <p className="text-center text-xs font-extrabold text-[#1D5B47]">
                    {l2BoilGauge >= 75
                      ? '✓ Kuah Soto sudah matang harum! Lanjut kemas 24 mangkuk di sebelah →'
                      : l2IsBoiling
                        ? 'Sedang merebus kuah kunyit hingga zona Hijau...'
                        : 'Siap dikemas!'}
                  </p>
                </div>

                {/* 3B: Click-to-Pack 24 Bowls into Delivery Box + Scooter Launch to Lamongan */}
                <div
                  ref={l2PackCardRef}
                  className="flex scroll-mt-24 flex-col justify-between rounded-2xl border-2 border-[#BBE7D8] bg-[#F2FBF7] p-5 text-center"
                >
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#1D5B47]">
                      <PackageCheck className="h-3.5 w-3.5" /> Masukkan ke Boks & Antar 24 Mangkuk Soto
                    </span>
                    <h4 className="mt-2 font-display text-lg font-extrabold text-[#4A354A]">
                      Masukkan 24 Porsi + Koya ke Boks Lamongan
                    </h4>
                    <p className="mt-0.5 text-xs text-[#355A4D]">
                      {l2BoilGauge < 75
                        ? 'Tunggu kuah Soto mendidih ke zona Hijau terlebih dahulu'
                        : !l2IsPacked
                          ? `Ketuk tombol di bawah untuk memasukkan mangkuk ke boks (${Math.round((l2PackProgress / 100) * 24)} / 24)`
                          : !l2CourierShipped
                            ? '24 mangkuk hangat tersusun rapi di boks! Klik kirim ke Lamongan'
                            : 'Kurir sedang meluncur 65 km menuju Lamongan!'}
                    </p>

                    <div className="my-3 flex h-40 flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-[#D4E9E1] bg-white px-4">
                      {!l2CourierShipped ? (
                        <div className="w-full space-y-1.5">
                          <svg viewBox="0 0 240 105" className="mx-auto h-24 w-full max-w-[225px]">
                            {/* Thermal Delivery Box Back Flap */}
                            {!l2IsPacked && (
                              <polygon
                                points="48,40 192,40 182,22 58,22"
                                fill="#9AD8C2"
                                stroke="#1D5B47"
                                strokeWidth="2"
                              />
                            )}
                            {/* Box Body */}
                            <rect
                              x="48"
                              y="40"
                              width="144"
                              height="54"
                              rx="10"
                              fill="#D4E9E1"
                              stroke="#1D5B47"
                              strokeWidth="2.5"
                            />
                            {/* Animated 4 Batches of 6 Bowls Dropping Inside Box */}
                            {[25, 50, 75, 100].map((threshold, idx) =>
                              l2PackProgress >= threshold ? (
                                <motion.g
                                  key={threshold}
                                  initial={{ y: -26, opacity: 0 }}
                                  animate={{ y: 0, opacity: 1 }}
                                  transition={{ type: 'spring', stiffness: 250, damping: 18 }}
                                >
                                  <rect
                                    x={58 + idx * 32}
                                    y="32"
                                    width="28"
                                    height="20"
                                    rx="6"
                                    fill="#FFF9EC"
                                    stroke="#D96860"
                                    strokeWidth="1.5"
                                  />
                                  <text
                                    x={72 + idx * 32}
                                    y="45"
                                    textAnchor="middle"
                                    fontSize="11"
                                  >
                                    🍜
                                  </text>
                                </motion.g>
                              ) : null
                            )}
                            {l2IsPacked && (
                              <motion.rect
                                initial={{ y: -12, opacity: 0.6 }}
                                animate={{ y: 0, opacity: 1 }}
                                x="44"
                                y="30"
                                width="152"
                                height="18"
                                rx="6"
                                fill="#5BA88E"
                                stroke="#1D5B47"
                                strokeWidth="2"
                              />
                            )}
                            <text
                              x="120"
                              y="74"
                              textAnchor="middle"
                              fontSize="9.5"
                              fontWeight="800"
                              fill="#1D5B47"
                            >
                              BOKS SOTO LAMONGAN ({Math.round((l2PackProgress / 100) * 24)}/24)
                            </text>
                          </svg>
                          <p className="text-xs font-extrabold text-[#1D5B47] tabular-nums">
                            {l2IsPacked
                              ? '✓ 24 Porsi Soto + Bubuk Koya & Sambal Masuk Boks Rapi!'
                              : `Tersusun ${Math.round((l2PackProgress / 100) * 24)} / 24 mangkuk di dalam boks`}
                          </p>
                        </div>
                      ) : (
                        <div className="w-full space-y-2.5">
                          <div className="flex items-center justify-between text-[11px] font-extrabold text-[#2C4770]">
                            <span>📍 Bojonegoro</span>
                            <span>65 km</span>
                            <span>🏁 Lamongan</span>
                          </div>
                          <div className="relative flex h-12 w-full items-center overflow-hidden rounded-xl bg-[#F5F9FF] px-3">
                            <motion.div
                              initial={{ x: 0 }}
                              animate={{ x: 175 }}
                              transition={{ duration: 1.8, repeat: Infinity, repeatType: 'loop' }}
                              className="flex items-center gap-1 text-2xl"
                            >
                              <span className="text-base">📦</span>
                              <span style={{ display: 'inline-block', transform: 'scaleX(-1)' }}>🛵</span>
                            </motion.div>
                          </div>
                          <p className="text-xs font-extrabold text-[#1D5B47]">
                            ✓ 24 Porsi Soto Hangat Sedang Diantar 65 km ke Lamongan!
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {!l2IsPacked ? (
                      <button
                        type="button"
                        disabled={l2BoilGauge < 75}
                        onClick={handleL2PackBatch}
                        className={`kawaii-btn w-full py-3 text-xs ${
                          l2BoilGauge >= 75
                            ? 'btn-cta-beacon bg-[#2C4770] text-white hover:bg-[#1E3354]'
                            : 'cursor-not-allowed bg-[#E0D6CC] text-[#8A7A8A] shadow-none'
                        }`}
                      >
                        {`📦 + Masukkan 6 Mangkuk Soto & Koya ke Boks (${Math.round((l2PackProgress / 100) * 24)}/24)`}
                      </button>
                    ) : !l2CourierShipped ? (
                      <button
                        type="button"
                        onClick={() => {
                          setL2CourierShipped(true);
                          playSoftBellSound();
                          window.setTimeout(() => {
                            l2GoToChatBtnRef.current?.scrollIntoView({
                              behavior: 'smooth',
                              block: 'center',
                            });
                          }, 220);
                        }}
                        className="kawaii-btn btn-cta-beacon w-full bg-[#1D5B47] py-3 text-xs text-white"
                      >
                        🛵 Kirim 24 Porsi Soto ke Lamongan (65 km)
                      </button>
                    ) : null}
                  </div>
                </div>
              </div>

              {l2CourierShipped && (
                <button
                  ref={l2GoToChatBtnRef}
                  type="button"
                  onClick={() => {
                    setL2Phase('chat_receipt');
                    window.setTimeout(() => {
                      l2ChatSectionRef.current?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                      });
                    }, 120);
                  }}
                  className="kawaii-btn btn-cta-beacon w-full scroll-mt-24 bg-[#1D5B47] py-3.5 text-sm text-white hover:bg-[#164737]"
                >
                  💬 Hubungi Pak Hendro untuk Konfirmasi Pengiriman & Pembayaran →
                </button>
              )}
            </div>
          )}

          {/* === PHASE 4: CHAT PAK HENDRO + BUKTI TRANSFER LUNAS RP425.000 === */}
          {l2Phase === 'chat_receipt' && (
            <div
              ref={l2ChatSectionRef}
              className="scroll-mt-24 space-y-4 rounded-[24px] border-2 border-[#BBE7D8] bg-[#F2FBF7] p-5 sm:p-6"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-extrabold text-[#1D5B47]">
                  <Send className="h-3.5 w-3.5" /> Hubungi Pak Hendro Prasetyo (Lamongan)
                </span>
                <h4 className="mt-2 font-display text-xl font-extrabold text-[#4A354A]">
                  Pilih Pesan Konfirmasi Pengiriman ke Pak Hendro
                </h4>
                <p className="text-xs text-[#355A4D]">
                  24 porsi Soto Ayam Lamongan sedang diantar menempuh jarak 65 km. Pilih pesan di
                  bawah untuk mengirim kabar kepada Pak Hendro!
                </p>
              </div>

              {!l2SentFinalMsg ? (
                <div className="space-y-2.5">
                  {PAK_HENDRO_MESSAGE_BOXES.map((box, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleL2SendFinalMsg(box)}
                      className="btn-cta-beacon flex w-full items-center justify-between gap-3 rounded-2xl border-2 border-[#80C8AE] bg-white px-4 py-3 text-left text-xs font-bold text-[#4A354A] hover:bg-[#FFF9EC] sm:text-sm"
                    >
                      <span>{box}</span>
                      <Send className="h-4 w-4 shrink-0 text-[#1D5B47]" />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  {/* Sent student message */}
                  <div className="ml-auto max-w-xl rounded-2xl rounded-tr-xs border-2 border-[#9AD8C2] bg-white px-4 py-3 text-sm font-semibold text-[#1D5B47]">
                    <p className="text-[11px] font-extrabold text-[#2B6E58]">
                      Pesan Terkirim ke Pak Hendro ({studentName}):
                    </p>
                    <p className="mt-0.5">{l2SentFinalMsg}</p>
                  </div>

                  {l2ReceiptReceived && (
                    <motion.div
                      ref={l2ReplyAndReceiptRef}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="scroll-mt-8 space-y-3"
                    >
                      <div className="max-w-xl rounded-2xl rounded-tl-xs border-2 border-[#C7DFF8] bg-white px-4 py-3 text-sm font-semibold text-[#4A354A]">
                        <p className="text-[11px] font-extrabold text-[#2C4770]">
                          👨‍💼 Balasan Pak Hendro Prasetyo:
                        </p>
                        <p className="mt-0.5">
                          “Mantap sekali, 24 porsi Soto Lamongan sudah Bapak terima dalam keadaan
                          masih mengepul hangat dan koya-nya gurih luar biasa! Ini Bapak transfer
                          pembayaran beserta ongkirnya ya, {studentName}!”
                        </p>
                      </div>

                      {/* Digital Transfer Receipt Card */}
                      <div className="w-full max-w-md overflow-hidden rounded-2xl border-2 border-[#5BA88E] bg-white p-4 shadow-md sm:p-5">
                        <div className="flex items-start justify-between gap-2 border-b-2 border-dashed border-[#D4E9E1] pb-3">
                          <div className="flex min-w-0 flex-1 items-center gap-2 text-[#1D5B47]">
                            <Receipt className="h-5 w-5 shrink-0" />
                            <span className="font-display text-sm font-extrabold sm:text-base">
                              Bukti Transfer Pembayaran
                            </span>
                          </div>
                          <span className="shrink-0 rounded-full bg-[#CDEFE3] px-3 py-0.5 text-xs font-extrabold text-[#1D5B47]">
                            LUNAS ✓
                          </span>
                        </div>

                        <div className="mt-3 space-y-2 text-xs text-[#4A354A]">
                          <div className="flex items-start justify-between gap-3">
                            <span className="min-w-0 flex-1 text-[#7A617A]">Status Transaksi:</span>
                            <span className="shrink-0 text-right font-extrabold text-[#1D5B47]">
                              Pembayaran Diterima
                            </span>
                          </div>
                          <div className="flex items-start justify-between gap-3">
                            <span className="min-w-0 flex-1 text-[#7A617A]">Pengirim:</span>
                            <span className="max-w-[62%] break-words text-right font-bold">
                              Pak Hendro Prasetyo (Lamongan)
                            </span>
                          </div>
                          <div className="flex items-start justify-between gap-3">
                            <span className="min-w-0 flex-1 text-[#7A617A]">Penerima:</span>
                            <span className="max-w-[62%] break-words text-right font-bold text-[#4A354A]">
                              {studentName}
                            </span>
                          </div>
                          <div className="flex items-start justify-between gap-3">
                            <span className="min-w-0 flex-1 text-[#7A617A]">
                              Pesanan (24 × Rp15.000):
                            </span>
                            <span className="shrink-0 text-right font-bold tabular-nums">
                              Rp360.000
                            </span>
                          </div>
                          <div className="flex items-start justify-between gap-3">
                            <span className="min-w-0 flex-1 text-[#7A617A]">
                              Ongkos Kirim (65 km × Rp1.000):
                            </span>
                            <span className="shrink-0 text-right font-bold tabular-nums">
                              Rp65.000
                            </span>
                          </div>
                          <div className="flex items-start justify-between gap-3 border-t border-[#EFE2D3] pt-2 text-sm">
                            <span className="min-w-0 flex-1 font-extrabold text-[#4A354A]">
                              Total Diterima:
                            </span>
                            <span className="math-expr shrink-0 text-right font-extrabold text-[#1D5B47] tabular-nums">
                              Rp425.000
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {levelId === 'level3' && (
        <div className="space-y-5">
          {/* === PHASE 1: BELANJA PEMASOK PALING HEMAT PER 1 SATUAN === */}
          {l3Phase === 'procure_rate' && (
            <div className="space-y-5">
              {/* Phase Progress Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-[#D5C3F3] bg-[#F7F3FD] px-4 py-2.5">
                <span className="font-display text-xs font-extrabold text-[#4D3B73] sm:text-sm">
                  🛒 Langkah 1 · Pilih Pemasok Paling Hemat (Per 1 Satuan)
                </span>
                <div className="flex flex-wrap gap-1 text-[11px] font-extrabold">
                  {[
                    { id: 'procure_rate', label: '1. Belanja Hemat' },
                    { id: 'cook_rawon', label: '2. Masak & Timer' },
                    { id: 'simmer_pack_deliver', label: '3. Kurir & Kemas' },
                    { id: 'chat_receipt', label: '4. Bukti Transfer' },
                  ].map((s) => (
                    <span
                      key={s.id}
                      className={`rounded-full px-2.5 py-0.5 ${
                        l3Phase === s.id
                          ? 'bg-[#4D3B73] text-white'
                          : 'bg-white text-[#7A617A]'
                      }`}
                    >
                      {s.label}
                    </span>
                  ))}
                </div>
              </div>

              {/* Sticky Mission Card */}
              <div className="sticky top-2 z-20 rounded-2xl border-2 border-[#D5C3F3] bg-white/98 p-3.5 shadow-md backdrop-blur-xs sm:p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#E9DDFB] text-[#4D3B73]">
                    <Scale className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <h3 className="font-display text-sm font-extrabold text-[#4A354A] sm:text-base">
                      Misi 1 · Belanja Bahan Paling Hemat (60 Porsi Rawon)
                    </h3>
                    <p className="text-xs leading-relaxed font-semibold text-[#4A354A] sm:text-sm">
                      Mbak Sari memesan <strong>60 porsi Rawon</strong> ke Surabaya. Bandingkan
                      harga tiap kemasan, lalu pilih toko Daging Sapi dan pemasok Kluwek yang
                      paling hemat per <strong>1 satuan</strong> (per 1 kg dan per 1 gram)!
                    </p>
                  </div>
                </div>
              </div>

              {/* Interactive Supplier Scales */}
              <div className="space-y-4 rounded-2xl border-2 border-[#EFE2D3] bg-[#FFF9EC] p-4 sm:p-5">
                <div>
                  <p className="font-display text-sm font-extrabold text-[#4A354A]">
                    1. Pilih Toko Daging Sapi Paling Murah per 1 kg:
                  </p>
                  <div className="mt-2.5 grid gap-3 sm:grid-cols-3">
                    {[
                      {
                        id: 'A',
                        name: 'Toko A',
                        qty: '2 kg',
                        total: 'Rp250.000',
                        emoji: '🥩',
                      },
                      {
                        id: 'B',
                        name: 'Toko B',
                        qty: '3 kg',
                        total: 'Rp360.000',
                        emoji: '🥩',
                      },
                      {
                        id: 'C',
                        name: 'Toko C',
                        qty: '5 kg',
                        total: 'Rp615.000',
                        emoji: '🥩',
                      },
                    ].map((opt) => {
                      const selected = l3BeefSupplier === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={l3ProcureConfirmed}
                          onClick={() => {
                            setL3BeefSupplier(opt.id);
                            setStatusMsg(null);
                          }}
                          className={`flex flex-col gap-1.5 rounded-2xl border-2 p-3.5 text-left transition-all ${
                            selected
                              ? 'scale-[1.01] border-[#4D3B73] bg-[#F3ECFD] text-[#4D3B73] shadow-xs'
                              : 'border-[#E6D4C3] bg-white text-[#4A354A] hover:border-[#F5C57A]'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-display text-sm font-extrabold">{opt.name}</span>
                            <span className="text-xl">{opt.emoji}</span>
                          </div>
                          <p className="text-xs font-bold text-[#6B526B]">Berat: {opt.qty}</p>
                          <p className="math-expr text-sm font-extrabold text-[#1D5B47]">
                            {opt.total}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-[#EFE2D3] pt-4">
                  <p className="font-display text-sm font-extrabold text-[#4A354A]">
                    2. Pilih Pemasok Kluwek Paling Murah per 1 gram:
                  </p>
                  <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                    {[
                      {
                        id: 'P1',
                        name: 'Pemasok 1',
                        qty: '250 gram',
                        total: 'Rp12.500',
                        emoji: '🌰',
                      },
                      {
                        id: 'P2',
                        name: 'Pemasok 2',
                        qty: '400 gram',
                        total: 'Rp18.000',
                        emoji: '🌰',
                      },
                    ].map((opt) => {
                      const selected = l3KluwekSupplier === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={l3ProcureConfirmed}
                          onClick={() => {
                            setL3KluwekSupplier(opt.id);
                            setStatusMsg(null);
                          }}
                          className={`flex items-center justify-between gap-3 rounded-2xl border-2 p-3.5 text-left transition-all ${
                            selected
                              ? 'scale-[1.01] border-[#4D3B73] bg-[#F3ECFD] text-[#4D3B73] shadow-xs'
                              : 'border-[#E6D4C3] bg-white text-[#4A354A] hover:border-[#F5C57A]'
                          }`}
                        >
                          <div className="space-y-0.5">
                            <p className="font-display text-sm font-extrabold">{opt.name}</p>
                            <p className="text-xs font-bold text-[#6B526B]">
                              {opt.qty} · <span className="text-[#1D5B47]">{opt.total}</span>
                            </p>
                          </div>
                          <span className="text-2xl">{opt.emoji}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {!l3ProcureConfirmed ? (
                  <button
                    type="button"
                    onClick={handleL3ConfirmSuppliers}
                    className="kawaii-btn btn-cta-beacon w-full bg-[#4D3B73] py-3 text-sm text-white hover:bg-[#3A2B5A]"
                  >
                    ⚖️ Cek Pemasok Terhemat
                  </button>
                ) : (
                  <motion.div
                    ref={l3ProcureSummaryRef}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="scroll-mt-24 space-y-3 rounded-2xl border-2 border-[#80C8AE] bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-center gap-2 text-[#1D5B47]">
                      <CheckCircle2 className="h-5 w-5 shrink-0" />
                      <p className="font-display text-sm font-extrabold">
                        Tepat Sekali! Ini Pemasok Paling Hemat:
                      </p>
                    </div>
                    <div className="grid gap-2 text-xs sm:grid-cols-2">
                      <div className="rounded-xl border border-[#D4E9E1] bg-[#F2FBF7] p-3 text-[#1D5B47]">
                        <p className="font-extrabold">🥩 Toko B (Daging Sapi):</p>
                        <p className="mt-0.5 font-semibold">
                          Rp360.000 ÷ 3 kg = <strong>Rp120.000 / kg</strong>
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#D4E9E1] bg-[#F2FBF7] p-3 text-[#1D5B47]">
                        <p className="font-extrabold">🌰 Pemasok 2 (Kluwek):</p>
                        <p className="mt-0.5 font-semibold">
                          Rp18.000 ÷ 400 g = <strong>Rp45 / gram</strong>
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleL3GoToCookPhase}
                      className="kawaii-btn btn-cta-beacon w-full bg-[#1D5B47] py-3.5 text-sm text-white hover:bg-[#164737]"
                    >
                      🍲 Lanjut Masak Rawon & Atur Timer →
                    </button>
                  </motion.div>
                )}
              </div>
            </div>
          )}

          {/* === PHASE 2: TUANG BAHAN, ADUK PANCI RAWON & ATUR TIMER KOMPOR === */}
          {l3Phase === 'cook_rawon' && (
            <div ref={l3CookSectionRef} className="scroll-mt-6 space-y-5">
              {/* Phase Progress Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-[#D5C3F3] bg-[#F7F3FD] px-4 py-2.5">
                <span className="font-display text-xs font-extrabold text-[#4D3B73] sm:text-sm">
                  🍲 Langkah 2 · Masak 60 Porsi Rawon & Hitung Jam Kompor
                </span>
                <div className="flex flex-wrap gap-1 text-[11px] font-extrabold">
                  {[
                    { id: 'procure_rate', label: '1. Belanja Hemat' },
                    { id: 'cook_rawon', label: '2. Masak & Timer' },
                    { id: 'simmer_pack_deliver', label: '3. Kurir & Kemas' },
                    { id: 'chat_receipt', label: '4. Bukti Transfer' },
                  ].map((s) => (
                    <span
                      key={s.id}
                      className={`rounded-full px-2.5 py-0.5 ${
                        l3Phase === s.id
                          ? 'bg-[#4D3B73] text-white'
                          : 'bg-white text-[#7A617A]'
                      }`}
                    >
                      {s.label}
                    </span>
                  ))}
                </div>
              </div>

              {/* Simple 1-2 Step Guide Card */}
              <div className="rounded-2xl border-2 border-[#D5C3F3] bg-white p-4 shadow-xs">
                <div className="flex flex-wrap items-start justify-between gap-2.5">
                  <div className="flex min-w-0 flex-1 items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFE7B8] text-[#6B4A14]">
                      <ChefHat className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-display text-sm font-extrabold text-[#4A354A] sm:text-base">
                        Ayo Masak Rawon Belanjaanmu!
                      </p>
                      <p className="text-xs font-semibold text-[#6B526B] sm:text-sm">
                        {!l3HasBeef || !l3HasKluwek || !l3HasKaldu
                          ? '1️⃣ Ketuk 3 tombol bahan di bawah untuk memasukkan semua bahan ke panci.'
                          : !l3RawonMixed
                            ? '2️⃣ Ketuk panci Rawon 5× untuk mengaduk kuah kluwek hingga harum!'
                            : '3️⃣ Kuah siap! Atur berapa jam kompor harus menyala untuk 60 porsi (laju 20 porsi/jam).'}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleL3ResetCook}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#F28B82] bg-[#FFF0F3] px-3 py-1.5 text-xs font-extrabold text-[#872924] hover:bg-[#FFE0E6]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Ulangi
                  </button>
                </div>
              </div>

              {/* 1-Tap Ingredient Buttons */}
              <div className="grid gap-3 sm:grid-cols-3">
                <button
                  type="button"
                  disabled={l3HasBeef}
                  onClick={() => handleL3PourIngredient('beef', '🥩', 'Daging Sapi (Toko B)')}
                  className={`flex items-center gap-3 rounded-2xl border-2 p-3.5 text-left transition-all ${
                    l3HasBeef
                      ? 'border-[#80C8AE] bg-[#F2FBF7] text-[#1D5B47]'
                      : 'border-[#E6D4C3] bg-[#FFF9EC] text-[#4A354A] hover:border-[#4D3B73]'
                  }`}
                >
                  <span className="text-2xl">🥩</span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-xs font-extrabold sm:text-sm">
                      {l3HasBeef ? 'Daging Sapi Masuk ✓' : '+ Masukkan Daging Sapi'}
                    </p>
                    <p className="text-[11px] font-semibold text-[#6B526B]">Dari Toko B</p>
                  </div>
                </button>

                <button
                  type="button"
                  disabled={l3HasKluwek}
                  onClick={() => handleL3PourIngredient('kluwek', '🌰', 'Kluwek Hitam (Pemasok 2)')}
                  className={`flex items-center gap-3 rounded-2xl border-2 p-3.5 text-left transition-all ${
                    l3HasKluwek
                      ? 'border-[#80C8AE] bg-[#F2FBF7] text-[#1D5B47]'
                      : 'border-[#E6D4C3] bg-[#FFF9EC] text-[#4A354A] hover:border-[#4D3B73]'
                  }`}
                >
                  <span className="text-2xl">🌰</span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-xs font-extrabold sm:text-sm">
                      {l3HasKluwek ? 'Kluwek Masuk ✓' : '+ Masukkan Kluwek Hitam'}
                    </p>
                    <p className="text-[11px] font-semibold text-[#6B526B]">Dari Pemasok 2</p>
                  </div>
                </button>

                <button
                  type="button"
                  disabled={l3HasKaldu}
                  onClick={() => handleL3PourIngredient('kaldu', '🍲', 'Kaldu Sapi Gurih')}
                  className={`flex items-center gap-3 rounded-2xl border-2 p-3.5 text-left transition-all ${
                    l3HasKaldu
                      ? 'border-[#80C8AE] bg-[#F2FBF7] text-[#1D5B47]'
                      : 'border-[#E6D4C3] bg-[#FFF9EC] text-[#4A354A] hover:border-[#4D3B73]'
                  }`}
                >
                  <span className="text-2xl">🍲</span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-xs font-extrabold sm:text-sm">
                      {l3HasKaldu ? 'Kaldu Sapi Masuk ✓' : '+ Tuang Kaldu Sapi'}
                    </p>
                    <p className="text-[11px] font-semibold text-[#6B526B]">Kuah gurih siap rebus</p>
                  </div>
                </button>
              </div>

              {/* Interactive Simmering Rawon Pot */}
              <InteractiveSotoPot
                variant="rawon"
                fillPercent={l3TotalFill}
                hasAyam={l3HasBeef}
                hasKaldu={l3HasKaldu}
                hasKoya={l3HasKluwek}
                mixClicks={l3RawonMixClicks}
                requiredClicks={REQUIRED_L3_MIX_CLICKS}
                isMixed={l3RawonMixed}
                hasIngredients={l3HasBeef && l3HasKluwek && l3HasKaldu}
                studentName={studentName}
                studentImg={studentImg}
                pouringItem={l3RawonPourDrop}
                onMixClick={handleL3RawonMixClick}
              />

              {/* Production Rate Interactive Animated Clock Timer Card */}
              <div
                ref={l3TimerCardRef}
                className={`scroll-mt-24 space-y-4 rounded-3xl border-2 p-5 transition-all ${
                  l3RawonMixed
                    ? 'border-[#D5C3F3] bg-[#F9F6FE]'
                    : 'border-[#EFE2D3] bg-[#FAF7F2] opacity-80'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E9DDFB] text-[#4D3B73]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-base font-extrabold text-[#4A354A]">
                      Atur Timer Kompor (Kecepatan Dapur: 20 Porsi / Jam)
                    </h4>
                    <p className="mt-0.5 text-xs font-semibold text-[#6B526B]">
                      Pesanan Mbak Sari adalah <strong>60 porsi</strong>. Ketuk jam pada timer di
                      bawah untuk menyetel berapa jam kompor menyala, lalu nyalakan kompornya!
                    </p>
                  </div>
                </div>

                <div className="grid items-center gap-4 rounded-2xl border border-[#E5D8FA] bg-white p-4 sm:grid-cols-12">
                  {/* Animated Analog Kitchen Clock Dial */}
                  <div className="flex flex-col items-center justify-center sm:col-span-4">
                    <svg viewBox="0 0 120 120" className="h-28 w-28">
                      <circle cx="60" cy="60" r="52" fill="#F9F6FE" stroke="#4D3B73" strokeWidth="4" />
                      <circle cx="60" cy="60" r="44" fill="#FFFFFF" stroke="#D5C3F3" strokeWidth="2" />
                      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((tick) => {
                        const rad = ((tick * 30 - 90) * Math.PI) / 180;
                        const x1 = 60 + Math.cos(rad) * 36;
                        const y1 = 60 + Math.sin(rad) * 36;
                        const x2 = 60 + Math.cos(rad) * 42;
                        const y2 = 60 + Math.sin(rad) * 42;
                        return (
                          <line
                            key={tick}
                            x1={x1}
                            y1={y1}
                            x2={x2}
                            y2={y2}
                            stroke={tick <= l3CookHours ? '#D96860' : '#B7A7D6'}
                            strokeWidth={tick % 3 === 0 ? '2.5' : '1.5'}
                            strokeLinecap="round"
                          />
                        );
                      })}
                      {/* Animated Clock Hand rotating per selected hour or ticking while simmering */}
                      <motion.line
                        x1="60"
                        y1="60"
                        x2="60"
                        y2="24"
                        stroke="#4D3B73"
                        strokeWidth="4"
                        strokeLinecap="round"
                        animate={{
                          rotate: l3IsSimmering
                            ? Math.max(0, l3CookHours * 30 - (l3CookGauge / 88) * l3CookHours * 30)
                            : l3CookHours * 30,
                        }}
                        transition={{ type: 'spring', stiffness: 180, damping: 16 }}
                        style={{ originX: '60px', originY: '60px' }}
                      />
                      <circle cx="60" cy="60" r="5" fill="#D96860" />
                    </svg>
                    <span className="mt-1 text-xs font-extrabold text-[#4D3B73] tabular-nums">
                      {l3CookHours} Jam = {l3CookHours * 20} Porsi
                    </span>
                  </div>

                  {/* Interactive Hour Tap Buttons + Animated Batch Preview */}
                  <div className="space-y-3 sm:col-span-8">
                    <div className="flex flex-wrap gap-2">
                      {[1, 2, 3, 4, 5].map((hr) => {
                        const active = l3CookHours === hr;
                        return (
                          <button
                            key={hr}
                            type="button"
                            disabled={l3IsSimmering || l3CookGauge >= 75}
                            onClick={() => {
                              setL3CookHours(hr);
                              setStatusMsg(null);
                              playSoftBellSound();
                            }}
                            className={`rounded-xl border-2 px-3 py-2 text-xs font-extrabold transition-all disabled:opacity-50 ${
                              active
                                ? 'scale-105 border-[#4D3B73] bg-[#4D3B73] text-white shadow-xs'
                                : 'border-[#D5C3F3] bg-[#F9F6FE] text-[#4D3B73] hover:bg-[#E9DDFB]'
                            }`}
                          >
                            ⏱️ {hr} Jam
                          </button>
                        );
                      })}
                    </div>

                    {/* Visual Stacked Porsi Bars per Jam */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {Array.from({ length: Math.max(0, l3CookHours) }).map((_, idx) => (
                        <motion.span
                          key={idx}
                          initial={{ scale: 0.7, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="rounded-lg border border-[#D5C3F3] bg-[#F7F3FD] px-2 py-1 text-[11px] font-extrabold text-[#4D3B73]"
                        >
                          Jam ke-{idx + 1}: +20 porsi 🍲
                        </motion.span>
                      ))}
                      {l3CookHours === 0 && (
                        <span className="text-xs font-semibold text-[#7A617A]">
                          Ketuk salah satu tombol jam di atas untuk menyetel timer kompor!
                        </span>
                      )}
                    </div>

                    {l3CookGauge < 75 && (
                      <button
                        type="button"
                        disabled={l3IsSimmering}
                        onClick={handleL3StartSimmerTimer}
                        className={`kawaii-btn inline-flex items-center gap-1.5 px-5 py-2.5 text-xs text-white disabled:opacity-60 ${
                          l3RawonMixed
                            ? 'btn-cta-beacon bg-[#4D3B73] hover:bg-[#3A2B5A]'
                            : 'bg-[#A699BD]'
                        }`}
                      >
                        <Flame className="h-4 w-4" />
                        {l3IsSimmering ? 'Kompor Menyala & Timer Berputar...' : '🔥 Nyalakan Kompor Produksi!'}
                      </button>
                    )}
                  </div>
                </div>

                {(l3CookHours > 0 || l3IsSimmering || l3CookGauge > 0) && (
                  <div className="space-y-3 rounded-2xl border border-[#D5C3F3] bg-white p-4">
                    {/* Animated Rawon in Pot on Gas Stove */}
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-[#EFE2D3] bg-[#FFFDF8] p-3">
                      <svg
                        viewBox="0 0 280 175"
                        className="h-40 w-full max-w-[260px]"
                        role="img"
                        aria-label="Animasi panci berisi kuah Rawon hitam kluwek dan daging sapi sedang dimasak di atas kompor gas"
                      >
                        <defs>
                          <clipPath id="l3RawonBrothClip">
                            <ellipse cx="140" cy="60" rx="68" ry="19" />
                          </clipPath>
                          <linearGradient id="l3RawonPotMetal" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#6D5E75" />
                            <stop offset="32%" stopColor="#9E8FA8" />
                            <stop offset="72%" stopColor="#7C6D85" />
                            <stop offset="100%" stopColor="#56495E" />
                          </linearGradient>
                        </defs>

                        {/* Gas Stove Body (Kompor Gas) */}
                        <rect
                          x="56"
                          y="142"
                          width="168"
                          height="24"
                          rx="7"
                          fill="#4A354A"
                          stroke="#352435"
                          strokeWidth="2.5"
                        />
                        {/* Stove Knob */}
                        <circle
                          cx="202"
                          cy="154"
                          r="5.5"
                          fill={l3IsSimmering || l3CookGauge > 0 ? '#F28B82' : '#B8A9B8'}
                          stroke="#FFFFFF"
                          strokeWidth="1.4"
                        />
                        {/* Stove Grate / Tatakan */}
                        <path
                          d="M 80 142 L 90 133 L 190 133 L 200 142"
                          fill="none"
                          stroke="#2F232F"
                          strokeWidth="4"
                          strokeLinecap="round"
                        />

                        {/* Gas Flame when stove is on or cooking */}
                        {(l3IsSimmering || l3CookGauge > 0) && (
                          <g>
                            <motion.ellipse
                              cx="140"
                              cy="135"
                              rx="44"
                              ry="6.5"
                              animate={{ opacity: [0.6, 1, 0.6], scaleX: [0.92, 1.08, 0.92] }}
                              transition={{ duration: 0.55, repeat: Infinity }}
                              fill="#FF8A4C"
                            />
                            <motion.path
                              d="M 106 138 Q 115 123 123 138 Q 131 121 140 138 Q 149 121 157 138 Q 165 123 174 138 Z"
                              animate={{ scaleY: [0.85, 1.15, 0.85] }}
                              transition={{ duration: 0.42, repeat: Infinity }}
                              style={{ transformOrigin: '140px 138px' }}
                              fill="#4DA3FF"
                              opacity="0.9"
                            />
                          </g>
                        )}

                        {/* Pot Handles (Kuping Panci) */}
                        <path
                          d="M 62 68 C 42 68, 42 90, 66 90"
                          fill="none"
                          stroke="#4A354A"
                          strokeWidth="6"
                          strokeLinecap="round"
                        />
                        <path
                          d="M 218 68 C 238 68, 238 90, 214 90"
                          fill="none"
                          stroke="#4A354A"
                          strokeWidth="6"
                          strokeLinecap="round"
                        />

                        {/* Rawon Pot Body (Panci) */}
                        <path
                          d="M 64 60 L 76 118 Q 80 132 140 132 Q 200 132 204 118 L 216 60 Z"
                          fill="url(#l3RawonPotMetal)"
                          stroke="#4A354A"
                          strokeWidth="3.5"
                          strokeLinejoin="round"
                        />
                        {/* Open Rim */}
                        <ellipse
                          cx="140"
                          cy="60"
                          rx="76"
                          ry="22"
                          fill="#E6DFEA"
                          stroke="#4A354A"
                          strokeWidth="3.5"
                        />

                        {/* Dark Kluwek Rawon Broth */}
                        <motion.ellipse
                          cx="140"
                          cy="60"
                          rx="68"
                          ry="19"
                          animate={{
                            fill:
                              l3CookGauge < 35
                                ? '#7A5443'
                                : l3CookGauge < 75
                                  ? '#4C2D1F'
                                  : '#2E170F',
                          }}
                          transition={{ duration: 0.35 }}
                        />

                        {/* Rawon Contents: Beef Cubes, Salted Egg Accent & Scallions */}
                        <g clipPath="url(#l3RawonBrothClip)">
                          {/* Beef Chunks */}
                          <rect x="102" y="54" width="16" height="11" rx="4" fill="#6F3E2D" stroke="#452216" strokeWidth="1" />
                          <rect x="148" y="56" width="17" height="11" rx="4" fill="#7D4633" stroke="#452216" strokeWidth="1" />
                          <rect x="126" y="64" width="15" height="10" rx="4" fill="#683828" stroke="#452216" strokeWidth="1" />
                          {/* Boiled Egg Half */}
                          <ellipse cx="174" cy="59" rx="8" ry="5.5" fill="#FFFDF6" />
                          <circle cx="174" cy="59" r="3" fill="#F2B830" />
                          {/* Green Scallions & Sprouts */}
                          <circle cx="122" cy="54" r="2.8" fill="#5BA88E" />
                          <circle cx="142" cy="52" r="2.5" fill="#419D6A" />
                          <circle cx="160" cy="67" r="2.8" fill="#5BA88E" />

                          {/* Simmering Bubbles */}
                          {(l3IsSimmering || l3CookGauge > 0) &&
                            [0, 1, 2, 3].map((b) => (
                              <motion.circle
                                key={b}
                                cx={98 + b * 27}
                                r={l3CookGauge >= 75 ? 3.8 : 2.5}
                                fill="#F5D7B8"
                                animate={{ cy: [70, 52, 70], opacity: [0.2, 0.85, 0.2] }}
                                transition={{
                                  duration: l3CookGauge >= 75 ? 0.7 : 1.25,
                                  delay: b * 0.2,
                                  repeat: Infinity,
                                }}
                              />
                            ))}
                        </g>

                        {/* Rising Steam */}
                        {(l3IsSimmering || l3CookGauge > 0) && (
                          <motion.path
                            d="M 108 35 Q 102 20 112 9 M 140 31 Q 148 16 138 5 M 172 35 Q 166 20 176 9"
                            fill="none"
                            stroke="#B8A3D8"
                            strokeWidth="3"
                            strokeLinecap="round"
                            animate={{ y: [0, -7, 0], opacity: [0.35, 0.95, 0.35] }}
                            transition={{ duration: 1.4, repeat: Infinity }}
                          />
                        )}
                      </svg>
                    </div>

                    <div className="flex items-center justify-between text-xs font-extrabold">
                      <span className="text-[#4D3B73]">
                        ⏳ {l3CookGauge === 0 && !l3IsSimmering ? 'Kompor Siap Dinyalakan' : l3SimmerZoneLabel}
                      </span>
                      <span className="tabular-nums text-[#1D5B47]">
                        {Math.min(60, Math.round((l3CookGauge / 88) * 60))} / 60 Porsi
                      </span>
                    </div>
                    <div className="relative h-7 w-full overflow-hidden rounded-full border-2 border-[#5A4A5A] bg-white p-0.5">
                      <div className="flex h-full w-full overflow-hidden rounded-full">
                        <div className="h-full w-[35%] bg-[#F28B82]/35" />
                        <div className="h-full w-[40%] bg-[#FFE082]/45" />
                        <div className="h-full w-[25%] bg-[#80C8AE]/45" />
                      </div>
                      <motion.div
                        animate={{ width: `${l3CookGauge}%` }}
                        transition={{ duration: 0.14 }}
                        className="absolute top-0.5 left-0.5 bottom-0.5 rounded-full bg-gradient-to-r from-[#E6514A] via-[#F2B830] to-[#1D5B47]"
                      />
                    </div>
                  </div>
                )}

                {l3CookGauge >= 75 && (
                  <button
                    ref={l3GoToCourierBtnRef}
                    type="button"
                    onClick={handleL3GoToCourierPhase}
                    className="kawaii-btn btn-cta-beacon w-full scroll-mt-24 bg-[#1D5B47] py-3.5 text-sm text-white hover:bg-[#164737]"
                  >
                    🏍️ 60 Porsi Rawon Matang! Lanjut Pilih Kurir Surabaya →
                  </button>
                )}
              </div>
            </div>
          )}

          {/* === PHASE 3: PILIH KURIR IRIT BBM & KEMAS 60 MANGKUK === */}
          {l3Phase === 'simmer_pack_deliver' && (
            <div ref={l3CourierCardRef} className="scroll-mt-6 space-y-5">
              {/* Phase Progress Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-[#D5C3F3] bg-[#F7F3FD] px-4 py-2.5">
                <span className="font-display text-xs font-extrabold text-[#4D3B73] sm:text-sm">
                  🏍️ Langkah 3 · Pilih Kurir Hemat BBM & Kemas 60 Mangkuk
                </span>
                <div className="flex flex-wrap gap-1 text-[11px] font-extrabold">
                  {[
                    { id: 'procure_rate', label: '1. Belanja Hemat' },
                    { id: 'cook_rawon', label: '2. Masak & Timer' },
                    { id: 'simmer_pack_deliver', label: '3. Kurir & Kemas' },
                    { id: 'chat_receipt', label: '4. Bukti Transfer' },
                  ].map((s) => (
                    <span
                      key={s.id}
                      className={`rounded-full px-2.5 py-0.5 ${
                        l3Phase === s.id
                          ? 'bg-[#4D3B73] text-white'
                          : 'bg-white text-[#7A617A]'
                      }`}
                    >
                      {s.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-4 rounded-3xl border-2 border-[#C7DFF8] bg-[#F5F9FF] p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DCEBFF] text-[#2C4770]">
                    <Fuel className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-base font-extrabold text-[#2C4770]">
                      1. Pilih Kurir Paling Irit Bensin (km per 1 Liter)
                    </h4>
                    <p className="mt-0.5 text-xs font-semibold text-[#3B5984]">
                      Pilih kendaraan yang dapat menempuh jarak paling jauh untuk setiap{' '}
                      <strong>1 liter bensin</strong> menuju Surabaya!
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    {
                      id: 'MA',
                      name: 'Motor A',
                      stats: '135 km / 3 liter',
                      icon: '🛵',
                    },
                    {
                      id: 'MB',
                      name: 'Motor B',
                      stats: '192 km / 4 liter',
                      icon: '🏍️',
                    },
                    {
                      id: 'MC',
                      name: 'Mobil C',
                      stats: '140 km / 10 liter',
                      icon: '🚐',
                    },
                  ].map((opt) => {
                    const active = l3Vehicle === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={l3CourierShipped}
                        onClick={() => {
                          setL3Vehicle(opt.id);
                          setStatusMsg(null);
                        }}
                        className={`flex items-center justify-between gap-2 rounded-2xl border-2 p-3.5 text-left transition-all ${
                          active
                            ? 'scale-[1.01] border-[#2C4770] bg-[#DCEBFF] text-[#2C4770] shadow-xs'
                            : 'border-[#C7DFF8] bg-white text-[#4A354A] hover:border-[#2C4770]/50'
                        }`}
                      >
                        <div>
                          <p className="font-display text-sm font-extrabold">{opt.name}</p>
                          <p className="text-xs font-bold text-[#3B5984]">{opt.stats}</p>
                        </div>
                        <span className="text-2xl">{opt.icon}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Packaging Visual Showcase + Interactive Click-to-Pack Box */}
                <div className="space-y-3 rounded-2xl border-2 border-[#BBE7D8] bg-white p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-[#1D5B47]">
                    <span>📦 2. Masukkan 60 Mangkuk Rawon & Tauge Segar ke Boks</span>
                    <span className="rounded-full bg-[#CDEFE3] px-3 py-0.5 tabular-nums">
                      {Math.round((l3PackProgress / 100) * 60)} / 60 mangkuk
                    </span>
                  </div>

                  <div className="grid items-center gap-4 rounded-2xl border border-[#E2F3EC] bg-[#F7FCFA] p-3 sm:grid-cols-12">
                    <div className="relative overflow-hidden rounded-xl border-2 border-[#D4E9E1] bg-white sm:col-span-5">
                      <img
                        src="/dapur-rasio/src/assets/images/kemas_rawon_tauge_1797240906809.jpg"
                        alt="Kemasan mangkuk Rawon Daging dengan tauge segar, telur asin, dan jeruk nipis"
                        referrerPolicy="no-referrer"
                        className={`aspect-4/3 w-full object-cover transition-all duration-300 ${
                          l3IsPacked ? 'scale-[1.03]' : 'scale-100'
                        }`}
                      />
                      <span
                        className={`absolute right-2 bottom-2 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold shadow-xs ${
                          l3IsPacked
                            ? 'bg-[#1D5B47] text-white'
                            : 'bg-white/95 text-[#4A354A]'
                        }`}
                      >
                        {l3IsPacked ? 'Terkemas Rapi ✓' : 'Siap Dimasukkan'}
                      </span>
                    </div>

                    <div className="space-y-2.5 sm:col-span-7">
                      <p className="text-xs font-bold text-[#355A4D]">
                        Ketuk tombol di bawah untuk memasukkan 60 mangkuk Rawon hangat, cup tauge
                        segar, dan telur asin ke dalam boks pengantaran:
                      </p>

                      <svg viewBox="0 0 260 88" className="mx-auto h-24 w-full max-w-[260px]">
                        {!l3IsPacked && (
                          <polygon
                            points="35,34 225,34 214,18 46,18"
                            fill="#9AD8C2"
                            stroke="#1D5B47"
                            strokeWidth="2"
                          />
                        )}
                        <rect
                          x="35"
                          y="34"
                          width="190"
                          height="46"
                          rx="10"
                          fill="#D4E9E1"
                          stroke="#1D5B47"
                          strokeWidth="2.5"
                        />
                        {[25, 50, 75, 100].map((threshold, idx) =>
                          l3PackProgress >= threshold ? (
                            <motion.g
                              key={threshold}
                              initial={{ y: -24, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                            >
                              <rect
                                x={46 + idx * 43}
                                y="24"
                                width="36"
                                height="22"
                                rx="6"
                                fill="#FFF9EC"
                                stroke="#4D3B73"
                                strokeWidth="1.5"
                              />
                              <text x={64 + idx * 43} y="39" textAnchor="middle" fontSize="11">
                                🍲🌱
                              </text>
                            </motion.g>
                          ) : null
                        )}
                        {l3IsPacked && (
                          <motion.rect
                            initial={{ y: -10, opacity: 0.7 }}
                            animate={{ y: 0, opacity: 1 }}
                            x="30"
                            y="24"
                            width="200"
                            height="16"
                            rx="6"
                            fill="#5BA88E"
                            stroke="#1D5B47"
                            strokeWidth="2"
                          />
                        )}
                        <text
                          x="130"
                          y="66"
                          textAnchor="middle"
                          fontSize="9.5"
                          fontWeight="800"
                          fill="#1D5B47"
                        >
                          BOKS RAWON MBAH JOYO ({Math.round((l3PackProgress / 100) * 60)}/60)
                        </text>
                      </svg>

                      <p className="text-[11px] font-extrabold text-[#1D5B47]">
                        {l3IsPacked
                          ? '✓ Mantap! 60 mangkuk Rawon + tauge segar sudah masuk boks dan tertutup rapat!'
                          : 'Belum penuh — masukkan seluruh 60 mangkuk Rawon & tauge ke dalam boks!'}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={l3IsPacked}
                    onClick={handleL3PackBatch}
                    className={`kawaii-btn w-full py-3 text-xs ${
                      l3IsPacked
                        ? 'cursor-default bg-[#CDEFE3] text-[#1D5B47] shadow-none'
                        : 'btn-cta-beacon bg-[#1D5B47] text-white hover:bg-[#164737]'
                    }`}
                  >
                    {l3IsPacked
                      ? '✓ 60 / 60 Mangkuk Rawon & Tauge Sudah Masuk Boks Rapi'
                      : `📦 + Masukkan 15 Mangkuk Rawon & Tauge ke Boks (${Math.round((l3PackProgress / 100) * 60)}/60)`}
                  </button>
                </div>

                {!l3CourierShipped ? (
                  <button
                    type="button"
                    onClick={handleL3DispatchCourier}
                    className="kawaii-btn btn-cta-beacon inline-flex w-full items-center justify-center gap-2 bg-[#2C4770] py-3.5 text-sm text-white hover:bg-[#1E3354]"
                  >
                    <Truck className="h-4 w-4" />
                    Berangkatkan Kurir Hemat BBM ke Surabaya!
                  </button>
                ) : (
                  <div className="space-y-3 rounded-2xl border-2 border-[#80C8AE] bg-[#F2FBF7] p-4">
                    <div className="flex items-center gap-3 text-xs font-extrabold text-[#1D5B47]">
                      <motion.span
                        animate={{ x: [0, 12, 0] }}
                        transition={{ duration: 1.4, repeat: Infinity }}
                        className="text-2xl"
                        style={{ display: 'inline-block', transform: 'scaleX(-1)' }}
                      >
                        🏍️
                      </motion.span>
                      <span>
                        Motor B melaju hemat (192 ÷ 4 = <strong>48 km/liter</strong>) mengantar 60
                        porsi Rawon hangat menuju Kafe Mbak Sari di Surabaya!
                      </span>
                    </div>

                    <button
                      ref={l3GoToChatBtnRef}
                      type="button"
                      onClick={() => {
                        setL3Phase('chat_receipt');
                        window.setTimeout(() => {
                          l3ChatSectionRef.current?.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start',
                          });
                        }, 120);
                      }}
                      className="kawaii-btn btn-cta-beacon w-full bg-[#1D5B47] py-3.5 text-sm text-white hover:bg-[#164737]"
                    >
                      💬 Kabari Mbak Sari & Terima Bukti Transfer →
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* === PHASE 4: CHAT MBAK SARI & BUKTI TRANSFER LUNAS === */}
          {l3Phase === 'chat_receipt' && (
            <div ref={l3ChatSectionRef} className="scroll-mt-6 space-y-4">
              <div className="flex items-center gap-3 rounded-2xl border-2 border-[#9AD8C2] bg-[#F2FBF7] p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-white bg-[#FFE7B8] text-2xl shadow-xs">
                  👩🏽‍💼
                </div>
                <div>
                  <h4 className="font-display text-base font-extrabold text-[#1D5B47]">
                    Kirim Kabar Pengiriman ke Mbak Sari Kusuma (Surabaya)
                  </h4>
                  <p className="text-xs font-semibold text-[#2B6E58]">
                    Ketuk salah satu kotak pesan di bawah untuk mengabari Mbak Sari bahwa 60 porsi
                    Rawon sedang dikirim!
                  </p>
                </div>
              </div>

              {!l3SentFinalMsg ? (
                <div className="space-y-2.5">
                  {MBAK_SARI_MESSAGE_BOXES.map((boxText, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleL3SendFinalMsg(boxText)}
                      className="btn-cta-beacon flex w-full items-center justify-between gap-3 rounded-2xl border-2 border-[#80C8AE] bg-white px-4 py-3 text-left text-xs font-bold text-[#4A354A] hover:bg-[#CDEFE3]/40 sm:text-sm"
                    >
                      <span>“{boxText}”</span>
                      <Send className="h-4 w-4 shrink-0 text-[#1D5B47]" />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="ml-auto max-w-xl rounded-2xl rounded-tr-xs border-2 border-[#9AD8C2] bg-white px-4 py-3 text-sm font-semibold text-[#1D5B47]">
                    <p className="text-[11px] font-extrabold text-[#2B6E58]">
                      Pesan Terkirim ke Mbak Sari ({studentName}):
                    </p>
                    <p className="mt-0.5">{l3SentFinalMsg}</p>
                  </div>

                  {l3ReceiptReceived && (
                    <motion.div
                      ref={l3ReplyAndReceiptRef}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="scroll-mt-8 space-y-3"
                    >
                      <div className="max-w-xl rounded-2xl rounded-tl-xs border-2 border-[#D5C3F3] bg-white px-4 py-3 text-sm font-semibold text-[#4A354A]">
                        <p className="text-[11px] font-extrabold text-[#4D3B73]">
                          👩🏽‍💼 Balasan Mbak Sari Kusuma:
                        </p>
                        <p className="mt-0.5">
                          “Sedap sekali aromanya! 60 porsi Rawon Daging khas Jawa Timur sudah tiba
                          hangat dan tepat waktu di kafe kami di Surabaya. Ini langsung saya
                          transfer pembayarannya ya, {studentName}!”
                        </p>
                      </div>

                      {/* Digital Transfer Receipt Card */}
                      <div className="w-full max-w-md overflow-hidden rounded-2xl border-2 border-[#5BA88E] bg-white p-4 shadow-md sm:p-5">
                        <div className="flex items-start justify-between gap-2 border-b-2 border-dashed border-[#D4E9E1] pb-3">
                          <div className="flex min-w-0 flex-1 items-center gap-2 text-[#1D5B47]">
                            <Receipt className="h-5 w-5 shrink-0" />
                            <span className="font-display text-sm font-extrabold sm:text-base">
                              Bukti Transfer Pembayaran
                            </span>
                          </div>
                          <span className="shrink-0 rounded-full bg-[#CDEFE3] px-3 py-0.5 text-xs font-extrabold text-[#1D5B47]">
                            LUNAS ✓
                          </span>
                        </div>

                        <div className="mt-3 space-y-2 text-xs text-[#4A354A]">
                          <div className="flex items-start justify-between gap-3">
                            <span className="min-w-0 flex-1 text-[#7A617A]">Status Transaksi:</span>
                            <span className="shrink-0 text-right font-extrabold text-[#1D5B47]">
                              Pembayaran Diterima
                            </span>
                          </div>
                          <div className="flex items-start justify-between gap-3">
                            <span className="min-w-0 flex-1 text-[#7A617A]">Pengirim:</span>
                            <span className="max-w-[62%] break-words text-right font-bold">
                              Mbak Sari Kusuma (Surabaya)
                            </span>
                          </div>
                          <div className="flex items-start justify-between gap-3">
                            <span className="min-w-0 flex-1 text-[#7A617A]">Penerima:</span>
                            <span className="max-w-[62%] break-words text-right font-bold text-[#4A354A]">
                              {studentName}
                            </span>
                          </div>
                          <div className="flex items-start justify-between gap-3">
                            <span className="min-w-0 flex-1 text-[#7A617A]">
                              Pesanan (60 × Rp22.000):
                            </span>
                            <span className="shrink-0 text-right font-bold tabular-nums">
                              Rp1.320.000
                            </span>
                          </div>
                          <div className="flex items-start justify-between gap-3">
                            <span className="min-w-0 flex-1 text-[#7A617A]">
                              Ongkos Kirim Hemat (Motor B):
                            </span>
                            <span className="shrink-0 text-right font-bold tabular-nums">
                              Rp80.000
                            </span>
                          </div>
                          <div className="flex items-start justify-between gap-3 border-t border-[#EFE2D3] pt-2 text-sm">
                            <span className="min-w-0 flex-1 font-extrabold text-[#4A354A]">
                              Total Diterima:
                            </span>
                            <span className="math-expr shrink-0 text-right font-extrabold text-[#1D5B47] tabular-nums">
                              Rp1.400.000
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {levelId === 'level4' && (
        <div className="space-y-5">
          {/* Sticky Misi Header */}
          <div className="sticky top-3 z-20 rounded-2xl border-2 border-[#F6C8CF] bg-white/98 p-3.5 shadow-md backdrop-blur-xs sm:p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0F3] text-[#872924] sm:h-11 sm:w-11">
                <Sparkles className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
              <div className="min-w-0 flex-1 space-y-2">
                <h3 className="font-display text-base font-extrabold text-[#4A354A] sm:text-lg">
                  Pesanan Akbar Bapak Bupati — 150 Paket Festival Kuliner Malang
                </h3>
                <div className="grid gap-2 text-xs text-[#4A354A] sm:grid-cols-3">
                  <div className="rounded-xl border border-[#FFE082] bg-[#FFFDF4] px-3 py-2">
                    <p className="font-extrabold text-[#6B4A14]">1. Racik Menu (150 Paket)</p>
                    <p className="mt-0.5 leading-snug">
                      • <strong>Es Sinom:</strong> 2/3 bagian air kunyit, sisanya asam gula.
                      <br />• <strong>Pecel Madiun:</strong> 60% kacang, 25% gula, 15% rempah.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#C7DFF8] bg-[#F5F9FF] px-3 py-2">
                    <p className="font-extrabold text-[#2C4770]">2. Ukur Rute & BBM</p>
                    <p className="mt-0.5 leading-snug">
                      • <strong>Peta 1 : 500.000:</strong> Bojonegoro → Madiun (17,2 cm) → Malang (24,8 cm).
                      <br />• <strong>BBM Truk:</strong> 14 km per 1 liter.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#9AD8C2] bg-[#F2FBF7] px-3 py-2">
                    <p className="font-extrabold text-[#1D5B47]">3. Produksi & Pengiriman</p>
                    <p className="mt-0.5 leading-snug">
                      • <strong>Kecepatan Masak:</strong> 30 paket/jam.
                      <br />• <strong>Kirim:</strong> Muat 150 paket ke truk & kabari Bapak Bupati.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Phase Stepper Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-[#F6C8CF] bg-[#FFF9EC] px-4 py-2.5">
            <span className="font-display text-xs font-extrabold text-[#872924] sm:text-sm">
              🏆 Progres Persiapan Festival Jawa Timur
            </span>
            <div className="flex flex-wrap gap-1 text-[11px] font-extrabold">
              {[
                { id: 'menu_mix', label: '1. Racik Menu' },
                { id: 'route_logistics', label: '2. Rute & Timer' },
                { id: 'pack_dispatch', label: '3. Muat Truk' },
                { id: 'chat_receipt', label: '4. Lapor Bupati' },
              ].map((step) => (
                <span
                  key={step.id}
                  className={`rounded-full px-2.5 py-0.5 ${
                    l4Phase === step.id
                      ? 'bg-[#D96860] text-white'
                      : 'bg-white text-[#7A617A]'
                  }`}
                >
                  {step.label}
                </span>
              ))}
            </div>
          </div>

          {/* === PHASE 1: RACIK MENU FESTIVAL (ES SINOM & PECEL MADIUN) === */}
          {l4Phase === 'menu_mix' && (
            <div ref={l4MenuSectionRef} className="scroll-mt-6 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                {/* 1A: Es Sinom Ratio Picker */}
                <div className="space-y-3 rounded-2xl border-2 border-[#FFE082] bg-[#FFFDF4] p-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🍹</span>
                    <div>
                      <p className="font-display text-sm font-extrabold text-[#6B4A14]">
                        1. Rasio Es Sinom Segar
                      </p>
                      <p className="text-xs font-semibold text-[#7A617A]">
                        2/3 bagian air kunyit, sisanya air asam gula. Rasio kunyit : asam gula?
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {['2:3', '2:1', '3:2'].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setL4SinomRatio(opt);
                          setStatusMsg(null);
                        }}
                        className={`rounded-xl border-2 py-2.5 text-sm font-extrabold transition-all ${
                          l4SinomRatio === opt
                            ? 'scale-105 border-[#D96860] bg-[#D96860] text-white shadow-xs'
                            : 'border-[#F2D7A8] bg-white text-[#6B4A14] hover:bg-[#FFF9EC]'
                        }`}
                      >
                        {opt.replace(':', ' : ')}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 1B: Pecel Madiun Ratio Picker */}
                <div className="space-y-3 rounded-2xl border-2 border-[#E6D4C3] bg-[#FFF9EC] p-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🥜</span>
                    <div>
                      <p className="font-display text-sm font-extrabold text-[#4A354A]">
                        2. Rasio Bumbu Pecel Madiun
                      </p>
                      <p className="text-xs font-semibold text-[#7A617A]">
                        60% kacang : 25% gula merah : 15% rempah. Bentuk paling sederhananya?
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {['6:2:1', '12:5:3', '15:5:3'].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setL4PecelRatio(opt);
                          setStatusMsg(null);
                        }}
                        className={`rounded-xl border-2 py-2.5 text-sm font-extrabold transition-all ${
                          l4PecelRatio === opt
                            ? 'scale-105 border-[#4D3B73] bg-[#4D3B73] text-white shadow-xs'
                            : 'border-[#E6D4C3] bg-white text-[#4A354A] hover:bg-[#F7F3FD]'
                        }`}
                      >
                        {opt.replace(/:/g, ' : ')}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interactive Animated Mixing Pitcher & Mortar */}
              <div className="rounded-3xl border-2 border-[#F5C57A] bg-[#FFFDF8] p-5 text-center">
                <p className="font-display text-base font-extrabold text-[#4A354A]">
                  3. Aduk Es Sinom & Tumbuk Bumbu Pecel Festival!
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#6B526B]">
                  Ketuk untuk mengaduk & meracik 150 paket minuman + bumbu festival ({l4MixClicks} / 5)
                </p>

                <div className="my-4 flex flex-wrap items-center justify-center gap-8">
                  {/* Animated Es Sinom Pitcher SVG with Stirring Spoon */}
                  <motion.div
                    animate={
                      l4MixClicks > 0 && !l4Mixed
                        ? { rotate: [0, -3, 3, 0], scale: [1, 1.03, 1] }
                        : { rotate: 0, scale: 1 }
                    }
                    transition={{ duration: 0.35 }}
                    className="flex flex-col items-center"
                  >
                    <svg viewBox="0 0 130 120" className="h-32 w-32">
                      {/* Stirring Spoon inside Pitcher */}
                      <motion.g
                        animate={
                          l4MixClicks > 0 && !l4Mixed
                            ? {
                                rotate: [16, -20, 14, -8],
                                x: [3, -4, 3, 0],
                              }
                            : { rotate: 12, x: 0 }
                        }
                        transition={{ duration: 0.45, ease: 'easeInOut' }}
                        style={{ originX: '60px', originY: '30px' }}
                      >
                        <rect x="57" y="6" width="6" height="72" rx="3" fill="#C49A6C" stroke="#5A3928" strokeWidth="1.8" />
                        <ellipse cx="60" cy="80" rx="8" ry="11" fill="#E8D8C3" stroke="#5A3928" strokeWidth="1.8" />
                      </motion.g>

                      {/* Glass Pitcher Body */}
                      <path
                        d="M28,28 L34,98 C34,104 86,104 86,98 L92,28 Z"
                        fill="#FFFDF8"
                        fillOpacity="0.82"
                        stroke="#6B4A14"
                        strokeWidth="3"
                        strokeLinejoin="round"
                      />
                      {/* Pitcher Pour Spout & Rim */}
                      <path d="M24,28 Q60,22 94,28" fill="none" stroke="#6B4A14" strokeWidth="3.5" strokeLinecap="round" />
                      <path d="M90,38 C108,38 108,76 88,76" fill="none" stroke="#6B4A14" strokeWidth="4" strokeLinecap="round" />

                      {/* Es Sinom Liquid (Turmeric Tamarind) */}
                      <motion.rect
                        x="33"
                        rx="8"
                        width="54"
                        fill="#F2B830"
                        fillOpacity="0.88"
                        animate={{
                          y: 98 - Math.max(22, (l4MixClicks / 5) * 58),
                          height: Math.max(22, (l4MixClicks / 5) * 58),
                        }}
                        transition={{ duration: 0.35 }}
                      />
                      {/* Ice cube & Turmeric/Tamarind garnish inside Es Sinom */}
                      <rect x="42" y="72" width="11" height="11" rx="2.5" fill="#FFFDF8" fillOpacity="0.72" transform="rotate(14 47 77)" />
                      <circle cx="72" cy="78" r="5" fill="#D97706" fillOpacity="0.8" />
                      <ellipse cx="59" cy="36" rx="26" ry="3.5" fill="#FFFFFF" fillOpacity="0.45" />

                      {l4MixClicks > 0 && (
                        <motion.text
                          key={l4MixClicks}
                          initial={{ y: 6, opacity: 0 }}
                          animate={{ y: -6, opacity: 1 }}
                          x="60"
                          y="56"
                          textAnchor="middle"
                          fontSize="14"
                        >
                          ✨
                        </motion.text>
                      )}
                    </svg>
                    <span className="text-xs font-extrabold text-[#8A5A10]">
                      Pitcher Es Sinom ({l4SinomRatio ? l4SinomRatio.replace(':', ' : ') : '?'})
                    </span>
                  </motion.div>

                  {/* Animated Curved Stone Cobek Bumbu Pecel SVG */}
                  <motion.div
                    animate={
                      l4MixClicks > 0 && !l4Mixed
                        ? { y: [0, -4, 0], scale: [1, 1.03, 1] }
                        : { y: 0, scale: 1 }
                    }
                    transition={{ duration: 0.35 }}
                    className="flex flex-col items-center"
                  >
                    <svg viewBox="0 0 140 120" className="h-32 w-36">
                      <defs>
                        <radialGradient id="cobekHollow" cx="50%" cy="48%" r="52%">
                          <stop offset="0%" stopColor="#4F4A47" />
                          <stop offset="65%" stopColor="#6E6762" />
                          <stop offset="100%" stopColor="#9B938D" />
                        </radialGradient>
                      </defs>

                      {/* Outer Curved Stone Cobek Bowl */}
                      <path
                        d="M14,68 C14,98 36,108 70,108 C104,108 126,98 126,68 Z"
                        fill="#706964"
                        stroke="#443F3C"
                        strokeWidth="2.8"
                      />
                      {/* Stone Rim */}
                      <ellipse cx="70" cy="68" rx="56" ry="20" fill="#9E9690" stroke="#443F3C" strokeWidth="2.5" />
                      {/* Inner Deep Concave Bowl Hollow (Cekungan Tengah) */}
                      <ellipse cx="70" cy="70" rx="46" ry="15" fill="url(#cobekHollow)" />

                      {/* Whole Pecel Ingredients before & during grinding */}
                      <g opacity={Math.max(0.28, 1 - l4MixClicks * 0.14)}>
                        <ellipse cx="46" cy="70" rx="5" ry="3.2" fill="#D9A05B" stroke="#7A4E1D" strokeWidth="1" />
                        <ellipse cx="56" cy="74" rx="4.5" ry="3" fill="#C98A42" stroke="#7A4E1D" strokeWidth="1" />
                        <ellipse cx="92" cy="70" rx="5" ry="3.2" fill="#D9A05B" stroke="#7A4E1D" strokeWidth="1" />
                        {/* Gula merah & Cabai */}
                        <rect x="78" y="65" width="9" height="6" rx="2" fill="#7D3E16" />
                        <ellipse cx="62" cy="64" rx="5" ry="2.2" fill="#D9483B" transform="rotate(-15 62 64)" />
                        <ellipse cx="83" cy="75" rx="4.5" ry="2.2" fill="#3B8754" transform="rotate(20 83 75)" />
                      </g>

                      {/* Expanding Ground Pecel Peanut Paste inside the center hollow */}
                      <motion.ellipse
                        cx="70"
                        cy="72"
                        animate={{
                          rx: 12 + l4MixClicks * 5.2,
                          ry: 4.5 + l4MixClicks * 1.4,
                        }}
                        transition={{ duration: 0.3 }}
                        fill="#A95B1C"
                        stroke="#7A3D10"
                        strokeWidth="1.2"
                      />

                      {/* Curved Stone Ulekan / Munthu grinding inside hollow */}
                      <motion.g
                        animate={
                          l4MixClicks > 0 && !l4Mixed
                            ? {
                                rotate: [-14, 16, -10, 0],
                                x: [-5, 6, -3, 0],
                                y: [0, 3, -2, 0],
                              }
                            : { rotate: 0, x: 0, y: 0 }
                        }
                        transition={{ duration: 0.4 }}
                        style={{ originX: '72px', originY: '69px' }}
                      >
                        <path
                          d="M78,26 C83,24 89,29 86,36 L77,63 C75,70 67,75 61,72 C56,69 59,61 65,57 L74,31 C75,28 76,27 78,26 Z"
                          fill="#8C847E"
                          stroke="#443F3C"
                          strokeWidth="2.2"
                        />
                        <circle cx="63" cy="67" r="4" fill="#6E6762" opacity="0.6" />
                      </motion.g>
                    </svg>
                    <span className="text-xs font-extrabold text-[#6B4A14]">
                      Cobek Pecel ({l4PecelRatio ? l4PecelRatio.replace(/:/g, ' : ') : '?'})
                    </span>
                  </motion.div>
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    disabled={l4Mixed}
                    onClick={handleL4MixClick}
                    className={`kawaii-btn px-6 py-3 text-xs ${
                      l4Mixed
                        ? 'cursor-default bg-[#CDEFE3] text-[#1D5B47] shadow-none'
                        : 'btn-cta-beacon bg-[#D96860] text-white hover:bg-[#C2534B]'
                    }`}
                  >
                    {l4Mixed
                      ? '✓ Kling! Racikan Es Sinom & Pecel Madiun Siap!'
                      : `🥄 Aduk & Tumbuk Racikan Festival (${l4MixClicks}/5)`}
                  </button>

                  {l4Mixed && (
                    <button
                      type="button"
                      onClick={handleL4GoToRoutePhase}
                      className="kawaii-btn btn-cta-beacon bg-[#1D5B47] px-6 py-3 text-xs text-white hover:bg-[#164737]"
                    >
                      🗺️ Lanjut Ukur Rute Peta & Logistik →
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* === PHASE 2: RUTE PETA SKALA, BBM & TIMER PRODUKSI === */}
          {l4Phase === 'route_logistics' && (
            <div className="space-y-5">
              {/* Interactive East Java Festival Route Map */}
              <div
                ref={l4RouteSectionRef}
                className="scroll-mt-44 space-y-3 rounded-3xl border-2 border-[#C7DFF8] bg-[#F5F9FF] p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-base font-extrabold text-[#2C4770]">
                      🗺️ Peta Rute Festival (Skala 1 : 500.000 · 1 cm = 5 km)
                    </p>
                    <p className="text-xs font-semibold text-[#3B5984]">
                      Ketuk tombol ukur untuk melihat rute perjalanan Bojonegoro → Madiun → Malang!
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setL4RouteMeasured(true);
                      playTruckMovingSound();
                      playSoftBellSound();
                    }}
                    className={`kawaii-btn px-4 py-2 text-xs ${
                      l4RouteMeasured
                        ? 'bg-[#CDEFE3] text-[#1D5B47]'
                        : 'btn-cta-beacon bg-[#2C4770] text-white'
                    }`}
                  >
                    {l4RouteMeasured
                      ? '✓ Total Rute Terukur: 42 cm'
                      : '👆 Klik di sini · Ukur Total Rute di Peta'}
                  </button>
                </div>

                <div className="rounded-2xl border-2 border-[#DCEBFF] bg-white p-3">
                  <svg viewBox="0 0 420 115" className="w-full max-w-xl mx-auto">
                    <path
                      d="M 45 55 Q 130 22 210 62 T 375 55"
                      fill="none"
                      stroke="#DCEBFF"
                      strokeWidth="8"
                      strokeLinecap="round"
                    />
                    <motion.path
                      d="M 45 55 Q 130 22 210 62 T 375 55"
                      fill="none"
                      stroke="#2C4770"
                      strokeWidth="4"
                      strokeDasharray="7 6"
                      initial={{ pathLength: 0.12 }}
                      animate={{ pathLength: l4RouteMeasured ? 1 : 0.12 }}
                      transition={{ duration: 1.3, ease: 'easeInOut' }}
                    />
                    {/* City Nodes */}
                    <circle cx="45" cy="55" r="10" fill="#D96860" stroke="#FFFFFF" strokeWidth="2.5" />
                    <text x="45" y="84" textAnchor="middle" fontSize="10" fontWeight="800" fill="#4A354A">
                      Bojonegoro
                    </text>

                    <circle cx="210" cy="62" r="10" fill="#F2B830" stroke="#FFFFFF" strokeWidth="2.5" />
                    <text x="210" y="90" textAnchor="middle" fontSize="10" fontWeight="800" fill="#4A354A">
                      Madiun
                    </text>

                    <circle cx="375" cy="55" r="10" fill="#1D5B47" stroke="#FFFFFF" strokeWidth="2.5" />
                    <text x="375" y="84" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1D5B47">
                      Malang 🏁
                    </text>

                    {/* Segment Measurements */}
                    <rect x="92" y="18" width="66" height="20" rx="8" fill="#FFF9EC" stroke="#F5C57A" strokeWidth="1.5" />
                    <text x="125" y="31" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#6B4A14">
                      17,2 cm
                    </text>

                    <rect x="260" y="18" width="66" height="20" rx="8" fill="#FFF9EC" stroke="#F5C57A" strokeWidth="1.5" />
                    <text x="293" y="31" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#6B4A14">
                      24,8 cm
                    </text>

                    {l4RouteMeasured && (
                      <motion.g
                        initial={{ x: 45, y: 40 }}
                        animate={{ x: 358, y: 38 }}
                        transition={{ duration: 1.4, ease: 'easeInOut' }}
                      >
                        <g transform="scale(-1, 1)">
                          <text x="0" y="6" textAnchor="middle" fontSize="18">
                            🚚
                          </text>
                        </g>
                      </motion.g>
                    )}
                  </svg>
                </div>

                {/* Logistics Inputs & Animated Clock Timer */}
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border-2 border-[#DCEBFF] bg-white p-4">
                    <label className="block text-xs font-extrabold text-[#2C4770]">
                      1. Total Jarak Sebenarnya (km)
                    </label>
                    <p className="mt-0.5 text-[11px] font-semibold text-[#5A6D8A]">
                      Total peta 42 cm × 5 km/cm = ?
                    </p>
                    <input
                      type="number"
                      value={l4TotalKm}
                      onChange={(e) => {
                        setL4TotalKm(e.target.value);
                        setStatusMsg(null);
                      }}
                      placeholder="Contoh: ... km"
                      className="mt-2 w-full rounded-xl border-2 border-[#C7DFF8] bg-[#F5F9FF] px-3 py-2 text-sm font-extrabold text-[#2C4770]"
                    />
                  </div>

                  <div className="rounded-2xl border-2 border-[#D4E9E1] bg-white p-4">
                    <label className="block text-xs font-extrabold text-[#1D5B47]">
                      2. Kebutuhan BBM Mobil (liter)
                    </label>
                    <p className="mt-0.5 text-[11px] font-semibold text-[#355A4D]">
                      Efisiensi 14 km/liter untuk rute tersebut:
                    </p>
                    <input
                      type="number"
                      value={l4FuelLiters}
                      onChange={(e) => {
                        setL4FuelLiters(e.target.value);
                        setStatusMsg(null);
                      }}
                      placeholder="Contoh: ... liter"
                      className="mt-2 w-full rounded-xl border-2 border-[#9AD8C2] bg-[#F2FBF7] px-3 py-2 text-sm font-extrabold text-[#1D5B47]"
                    />
                  </div>

                  <div className="rounded-2xl border-2 border-[#E9DDFB] bg-white p-4">
                    <p className="text-xs font-extrabold text-[#4D3B73]">
                      3. Timer Produksi (30 paket/jam)
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold text-[#6B526B]">
                      Ketuk jam untuk 150 paket:
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-2 rounded-xl border-2 border-[#D5C3F3] bg-[#F9F6FE] px-2.5 py-1.5">
                      <button
                        type="button"
                        onClick={() => setL4CookHours((h) => Math.max(0, h - 1))}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-white font-extrabold text-[#4D3B73]"
                      >
                        -
                      </button>
                      <span className="text-sm font-extrabold text-[#4D3B73] tabular-nums">
                        ⏱️ {l4CookHours} jam ({l4CookHours * 30} pkt)
                      </span>
                      <button
                        type="button"
                        onClick={() => setL4CookHours((h) => Math.min(8, h + 1))}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-[#4D3B73] font-extrabold text-white"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleL4GoToPackPhase}
                  className="kawaii-btn btn-cta-beacon w-full bg-[#1D5B47] py-3.5 text-sm text-white hover:bg-[#164737]"
                >
                  📦 Rute & Jadwal Pas! Lanjut Muat 150 Paket ke Truk →
                </button>
              </div>
            </div>
          )}

          {/* === PHASE 3: MUAT 150 PAKET FESTIVAL KE TRUK & BERANGKAT === */}
          {l4Phase === 'pack_dispatch' && (
            <div ref={l4PackSectionRef} className="scroll-mt-6 space-y-5">
              <div className="space-y-4 rounded-3xl border-2 border-[#BBE7D8] bg-[#F2FBF7] p-5 text-center">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-extrabold text-[#1D5B47]">
                    <Truck className="h-4 w-4" /> Muat 150 Paket Festival ke Truk Katering
                  </span>
                  <h4 className="mt-2 font-display text-lg font-extrabold text-[#4A354A]">
                    Masukkan 150 Paket Es Sinom & Pecel Madiun ke Truk Malang
                  </h4>
                  <p className="text-xs font-semibold text-[#355A4D]">
                    {l4LoadedPackages < 150
                      ? `Ketuk tombol muat boks di bawah (setiap klik +30 paket festival · ${l4LoadedPackages}/150)`
                      : !l4TruckShipped
                        ? '150 paket Festival tersusun rapi di bak truk! Berangkatkan ke Pendopo Malang!'
                        : 'Truk Festival melaju 210 km menuju Pendopo Kabupaten Malang!'}
                  </p>
                </div>

                <div className="mx-auto max-w-lg rounded-2xl border-2 border-[#D4E9E1] bg-white p-4">
                  {!l4TruckShipped ? (
                    <svg viewBox="0 0 320 120" className="mx-auto h-32 w-full">
                      {/* Catering Truck Bed & Cabin */}
                      <rect x="26" y="34" width="196" height="58" rx="8" fill="#FFF9EC" stroke="#A66E4E" strokeWidth="3" />
                      <path d="M 222 50 L 268 50 L 284 70 L 284 92 L 222 92 Z" fill="#D96860" stroke="#872924" strokeWidth="2.5" />
                      <polygon points="232,56 263,56 274,70 232,70" fill="#DCEBFF" stroke="#2C4770" strokeWidth="1.5" />
                      <circle cx="72" cy="96" r="12" fill="#4A354A" />
                      <circle cx="72" cy="96" r="5" fill="#EFE2D3" />
                      <circle cx="252" cy="96" r="12" fill="#4A354A" />
                      <circle cx="252" cy="96" r="5" fill="#EFE2D3" />

                      {/* 5 Animated Festival Crate Drops (30 paket each = 150) */}
                      {[30, 60, 90, 120, 150].map((threshold, idx) =>
                        l4LoadedPackages >= threshold ? (
                          <motion.g
                            key={threshold}
                            initial={{ y: -32, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                          >
                            <rect
                              x={34 + idx * 36}
                              y="44"
                              width="32"
                              height="40"
                              rx="6"
                              fill="#5BA88E"
                              stroke="#1D5B47"
                              strokeWidth="2"
                            />
                            <text
                              x={50 + idx * 36}
                              y="68"
                              textAnchor="middle"
                              fontSize="9.5"
                              fontWeight="800"
                              fill="#FFFFFF"
                            >
                              30
                            </text>
                          </motion.g>
                        ) : null
                      )}
                    </svg>
                  ) : (
                    <div className="space-y-2 py-2">
                      <div className="flex items-center justify-between text-xs font-extrabold text-[#2C4770]">
                        <span>📍 Bojonegoro</span>
                        <span>210 km (15 L BBM)</span>
                        <span>🏆 Pendopo Malang</span>
                      </div>
                      <div className="relative flex h-14 items-center overflow-hidden rounded-xl bg-[#F5F9FF] px-3">
                        <motion.div
                          initial={{ x: 0 }}
                          animate={{ x: 260 }}
                          transition={{ duration: 2, repeat: Infinity, repeatType: 'loop' }}
                          className="text-3xl"
                        >
                          <span style={{ display: 'inline-block', transform: 'scaleX(-1)' }}>🚚</span>
                        </motion.div>
                      </div>
                      <p className="text-xs font-extrabold text-[#1D5B47]">
                        ✓ 150 Paket Festival Kuliner Jatim Menuju Pendopo Malang!
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                  {l4LoadedPackages < 150 ? (
                    <button
                      type="button"
                      onClick={handleL4LoadTruckBatch}
                      className="kawaii-btn btn-cta-beacon bg-[#2C4770] px-6 py-3 text-sm text-white hover:bg-[#1E3354]"
                    >
                      {`👆 Klik di sini · + Muat 30 Paket ke Truk (${l4LoadedPackages}/150)`}
                    </button>
                  ) : !l4TruckShipped ? (
                    <button
                      type="button"
                      onClick={handleL4DispatchTruck}
                      className="kawaii-btn btn-cta-beacon bg-[#D96860] px-6 py-3 text-sm text-white hover:bg-[#C2534B]"
                    >
                      🚚 Berangkatkan Truk Festival ke Pendopo Malang!
                    </button>
                  ) : (
                    <button
                      ref={l4GoToChatBtnRef}
                      type="button"
                      onClick={() => {
                        setL4Phase('chat_receipt');
                        window.setTimeout(() => {
                          l4ChatSectionRef.current?.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start',
                          });
                        }, 120);
                      }}
                      className="kawaii-btn btn-cta-beacon bg-[#1D5B47] px-6 py-3.5 text-sm text-white hover:bg-[#164737]"
                    >
                      💬 Kabari Bapak Bupati & Terima Bukti Transfer Festival →
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* === PHASE 4: CHAT BAPAK BUPATI & BUKTI TRANSFER FESTIVAL === */}
          {l4Phase === 'chat_receipt' && (
            <div ref={l4ChatSectionRef} className="scroll-mt-6 space-y-4">
              <div className="flex items-center gap-3 rounded-2xl border-2 border-[#F5C57A] bg-[#FFF9EC] p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-white bg-[#FFE7B8] text-2xl shadow-xs">
                  🏆
                </div>
                <div>
                  <h4 className="font-display text-base font-extrabold text-[#6B4A14]">
                    Kirim Laporan Pengiriman ke Bapak Bupati & Panitia Festival (Malang)
                  </h4>
                  <p className="text-xs font-semibold text-[#7A617A]">
                    Ketuk salah satu kotak pesan di bawah untuk mengabari bahwa 150 paket Festival
                    sedang menuju Pendopo Malang!
                  </p>
                </div>
              </div>

              {!l4SentFinalMsg ? (
                <div className="space-y-2.5">
                  {BAPAK_BUPATI_MESSAGE_BOXES.map((boxText, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleL4SendFinalMsg(boxText)}
                      className="btn-cta-beacon flex w-full items-center justify-between gap-3 rounded-2xl border-2 border-[#F5C57A] bg-white px-4 py-3 text-left text-xs font-bold text-[#4A354A] hover:bg-[#FFF9EC] sm:text-sm"
                    >
                      <span>“{boxText}”</span>
                      <Send className="h-4 w-4 shrink-0 text-[#D96860]" />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="ml-auto max-w-xl rounded-2xl rounded-tr-xs border-2 border-[#F5C57A] bg-white px-4 py-3 text-sm font-semibold text-[#6B4A14]">
                    <p className="text-[11px] font-extrabold text-[#8A5A10]">
                      Laporan Terkirim ke Bapak Bupati ({studentName}):
                    </p>
                    <p className="mt-0.5">{l4SentFinalMsg}</p>
                  </div>

                  {l4ReceiptReceived && (
                    <motion.div
                      ref={l4ReplyAndReceiptRef}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="scroll-mt-52 space-y-3 sm:scroll-mt-44"
                    >
                      <div className="max-w-xl rounded-2xl rounded-tl-xs border-2 border-[#80C8AE] bg-white px-4 py-3 text-sm font-semibold text-[#4A354A]">
                        <p className="text-[11px] font-extrabold text-[#1D5B47]">
                          🏆 Balasan Bapak Bupati & Panitia Festival:
                        </p>
                        <p className="mt-0.5">
                          “Luar biasa sekali, {studentName} & Warung Mbah Joyo! 150 paket Es Sinom &
                          Pecel Madiun
                          sudah tiba segar di Pendopo Malang tepat waktu. Tamu undangan festival
                          sangat memuji kelezatannya. Pembayaran resmi sudah kami transfer lunas!”
                        </p>
                      </div>

                      <div className="w-full max-w-md overflow-hidden rounded-2xl border-2 border-[#5BA88E] bg-white p-4 shadow-md sm:p-5">
                        <div className="flex items-start justify-between gap-2 border-b-2 border-dashed border-[#D4E9E1] pb-3">
                          <div className="flex min-w-0 flex-1 items-center gap-2 text-[#1D5B47]">
                            <Receipt className="h-5 w-5 shrink-0" />
                            <span className="font-display text-sm font-extrabold sm:text-base">
                              Bukti Transfer Festival Jatim
                            </span>
                          </div>
                          <span className="shrink-0 rounded-full bg-[#CDEFE3] px-3 py-0.5 text-xs font-extrabold text-[#1D5B47]">
                            LUNAS ✓
                          </span>
                        </div>

                        <div className="mt-3 space-y-2 text-xs text-[#4A354A]">
                          <div className="flex items-start justify-between gap-3">
                            <span className="min-w-0 flex-1 text-[#7A617A]">Pengirim:</span>
                            <span className="max-w-[62%] break-words text-right font-bold">
                              Bapak Bupati & Panitia Festival
                            </span>
                          </div>
                          <div className="flex items-start justify-between gap-3">
                            <span className="min-w-0 flex-1 text-[#7A617A]">Penerima:</span>
                            <span className="max-w-[62%] break-words text-right font-bold">
                              {studentName} (Warung Mbah Joyo)
                            </span>
                          </div>
                          <div className="flex items-start justify-between gap-3">
                            <span className="min-w-0 flex-1 text-[#7A617A]">
                              150 Paket Festival (× Rp35.000):
                            </span>
                            <span className="shrink-0 text-right font-bold tabular-nums">
                              Rp5.250.000
                            </span>
                          </div>
                          <div className="flex items-start justify-between gap-3">
                            <span className="min-w-0 flex-1 text-[#7A617A]">
                              Logistik Malang (210 km / 15 L):
                            </span>
                            <span className="shrink-0 text-right font-bold tabular-nums">
                              Rp250.000
                            </span>
                          </div>
                          <div className="flex items-start justify-between gap-3 border-t border-[#EFE2D3] pt-2 text-sm">
                            <span className="min-w-0 flex-1 font-extrabold text-[#4A354A]">
                              Total Diterima:
                            </span>
                            <span className="math-expr shrink-0 text-right font-extrabold text-[#1D5B47] tabular-nums">
                              Rp5.500.000
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {statusMsg && (
        <div
          className={`mt-5 flex flex-wrap items-start justify-between gap-2.5 rounded-2xl border-2 p-4 text-sm font-bold ${
            statusMsg.type === 'ok'
              ? 'border-[#80C8AE] bg-[#CDEFE3] text-[#1D5B47]'
              : 'border-[#F28B82] bg-[#FFF0F3] text-[#872924]'
          }`}
        >
          <div className="flex min-w-0 flex-1 items-start gap-2.5">
            {statusMsg.type === 'ok' && <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />}
            <p>{statusMsg.text}</p>
          </div>
          {statusMsg.type === 'err' && levelId === 'level2' && l2Phase === 'cook_soto' && (
            <button
              type="button"
              onClick={handleL2ResetCook}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 border-[#F28B82] bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#872924] hover:bg-[#FFF9EC]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Ulangi dari Awal
            </button>
          )}
          {statusMsg.type === 'err' && levelId === 'level3' && l3Phase === 'cook_rawon' && (
            <button
              type="button"
              onClick={handleL3ResetCook}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 border-[#F28B82] bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#872924] hover:bg-[#FFF9EC]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Ulangi dari Awal
            </button>
          )}
        </div>
      )}
    </div>
  );
};
