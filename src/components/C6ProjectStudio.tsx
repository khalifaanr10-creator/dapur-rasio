import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BellRing,
  CheckCircle2,
  Coins,
  Flame,
  MapPin,
  Minus,
  Package,
  Play,
  Plus,
  RotateCcw,
  Ruler,
  Scale,
  ShoppingBag,
  Sparkles,
  Star,
  Store,
  TrendingUp,
  Truck,
  Utensils,
} from 'lucide-react';
import { EAST_JAVA_REGIONS } from '../data/eastJavaMap';
import { C6ProjectSubmission } from '../types/game';
import { gradeC6Project } from '../utils/scoring';
import {
  playCashRegisterSound,
  playCorrectSound,
  playPourSound,
  playRulerTickSound,
  playSoftBellSound,
  playTruckMovingSound,
} from '../utils/soundEngine';

interface C6ProjectStudioProps {
  existing: C6ProjectSubmission | null;
  studentName: string;
  gender: 'cewek' | 'cowok';
  scrollTrigger?: number;
  onSubmitC6Project: (submission: C6ProjectSubmission) => void;
  onOpenReport: () => void;
}

interface C6Preset {
  id: string;
  label: string;
  dishName: string;
  originCity: string;
  imageUrl: string;
  basePortions: number;
  targetPortions: number;
  ingredientAName: string;
  ingredientAAmount: number;
  ingredientAUnit: string;
  ingredientAColor: string;
  ingredientBName: string;
  ingredientBAmount: number;
  ingredientBUnit: string;
  ingredientBColor: string;
  mapScaleDenominator: number;
  mapDistanceCm: number;
  supplierName: string;
  packWeightGram: number;
  packPriceRp: number;
  sellingPriceRp: number;
}

interface IncomingOrderToast {
  id: number;
  buyerName: string;
  city: string;
  distanceKm: number;
  qty: number;
  shippingRp: number;
  subtotalRp: number;
  isFreeShip: boolean;
}

type StudioStep = 1 | 2 | 3 | 4;

const C6_PRESETS: C6Preset[] = [
  {
    id: 'lontong_surabaya',
    label: 'Kreasi Surabaya',
    dishName: 'Lontong Balap Spesial Warung Mbah Joyo',
    originCity: 'Kota Surabaya',
    imageUrl: '/dapur-rasio/src/assets/images/kemas_rawon_tauge_1797240906809.jpg',
    basePortions: 5,
    targetPortions: 25,
    ingredientAName: 'Tauge segar',
    ingredientAAmount: 300,
    ingredientAUnit: 'gram',
    ingredientAColor: '#FFF3C4',
    ingredientBName: 'Petis udang',
    ingredientBAmount: 100,
    ingredientBUnit: 'gram',
    ingredientBColor: '#5C3A28',
    mapScaleDenominator: 500000,
    mapDistanceCm: 22,
    supplierName: 'Pasar Turi Surabaya',
    packWeightGram: 500,
    packPriceRp: 22500,
    sellingPriceRp: 18000,
  },
  {
    id: 'ledre_bojonegoro',
    label: 'Ledre Pisang',
    dishName: 'Ledre Pisang Raja Cokelat Mbah Joyo',
    originCity: 'Kab. Gresik',
    imageUrl: '/dapur-rasio/src/assets/images/kuliner_ledre_bojonegoro_1796872325139.jpg',
    basePortions: 10,
    targetPortions: 40,
    ingredientAName: 'Tepung beras',
    ingredientAAmount: 300,
    ingredientAUnit: 'gram',
    ingredientAColor: '#FFFFFF',
    ingredientBName: 'Gula pasir',
    ingredientBAmount: 200,
    ingredientBUnit: 'gram',
    ingredientBColor: '#FFE59E',
    mapScaleDenominator: 500000,
    mapDistanceCm: 19,
    supplierName: 'Pasar Kota Bojonegoro',
    packWeightGram: 1000,
    packPriceRp: 18000,
    sellingPriceRp: 15000,
  },
  {
    id: 'soto_lamongan',
    label: 'Soto Koya',
    dishName: 'Soto Ayam Koya Udang Gurih',
    originCity: 'Kab. Lamongan',
    imageUrl: '/dapur-rasio/src/assets/images/kuliner_soto_lamongan_1796872324475.jpg',
    basePortions: 4,
    targetPortions: 24,
    ingredientAName: 'Ayam suwir',
    ingredientAAmount: 400,
    ingredientAUnit: 'gram',
    ingredientAColor: '#F7D29C',
    ingredientBName: 'Bubuk koya',
    ingredientBAmount: 60,
    ingredientBUnit: 'gram',
    ingredientBColor: '#E8A849',
    mapScaleDenominator: 500000,
    mapDistanceCm: 13,
    supplierName: 'Pasar Babat Lamongan',
    packWeightGram: 250,
    packPriceRp: 11250,
    sellingPriceRp: 20000,
  },
  {
    id: 'rawon_malang',
    label: 'Rawon Iga',
    dishName: 'Rawon Iga Kluwek Spesial Nusantara',
    originCity: 'Kota Malang',
    imageUrl: '/dapur-rasio/src/assets/images/kuliner_rawon_jatim_1796872325508.jpg',
    basePortions: 10,
    targetPortions: 50,
    ingredientAName: 'Daging sapi',
    ingredientAAmount: 500,
    ingredientAUnit: 'gram',
    ingredientAColor: '#B9534B',
    ingredientBName: 'Kluwek hitam',
    ingredientBAmount: 150,
    ingredientBUnit: 'gram',
    ingredientBColor: '#3B2820',
    mapScaleDenominator: 500000,
    mapDistanceCm: 31.6,
    supplierName: 'Pasar Induk Gadang Malang',
    packWeightGram: 500,
    packPriceRp: 22500,
    sellingPriceRp: 26000,
  },
];

const QUICK_INGREDIENT_CHIPS = [
  {
    name: 'Tepung beras',
    color: '#FFFFFF',
    img: '/dapur-rasio/src/assets/images/bahan_tepung_beras_1796876806009.jpg',
  },
  {
    name: 'Tepung tapioka',
    color: '#FAF3E3',
    img: '/dapur-rasio/src/assets/images/bahan_tepung_tapioka_1796876805400.jpg',
  },
  {
    name: 'Gula pasir',
    color: '#FFE59E',
    img: '/dapur-rasio/src/assets/images/bahan_gula_pasir_1796876806436.jpg',
  },
  {
    name: 'Santan cair',
    color: '#FFFDF6',
    img: '/dapur-rasio/src/assets/images/bahan_santan_cair_1796876806676.jpg',
  },
  {
    name: 'Pisang raja',
    color: '#F5B841',
    img: '/dapur-rasio/src/assets/images/bahan_pisang_raja_1796876806283.jpg',
  },
];

const SCALE_PRESETS = [
  { label: '1 : 250.000', value: 250000, note: '1 cm = 2,5 km' },
  { label: '1 : 500.000', value: 500000, note: '1 cm = 5 km' },
  { label: '1 : 1.000.000', value: 1000000, note: '1 cm = 10 km' },
];

const BUYER_POOL = [
  'Nadia P.',
  'Raka A.',
  'Bu Dewi S.',
  'Bagas W.',
  'Alya K.',
  'Pak Arif',
  'Sinta M.',
  'Dimas R.',
];

const EXTRA_BUYER_CITIES = [
  { city: 'Surabaya', km: 110 },
  { city: 'Lamongan', km: 65 },
  { city: 'Gresik', km: 95 },
  { city: 'Malang', km: 158 },
  { city: 'Tuban', km: 42 },
  { city: 'Sidoarjo', km: 122 },
  { city: 'Kediri', km: 98 },
  { city: 'Madiun', km: 86 },
];

const CONFETTI_BURST = [
  { x: -135, y: -110, rot: -35, icon: '🛒', delay: 0 },
  { x: -85, y: -145, rot: 20, icon: '🪙', delay: 0.05 },
  { x: -20, y: -160, rot: -15, icon: '⭐', delay: 0.1 },
  { x: 45, y: -155, rot: 30, icon: '🔥', delay: 0.04 },
  { x: 105, y: -135, rot: -25, icon: '🛍️', delay: 0.08 },
  { x: 145, y: -95, rot: 40, icon: '🪙', delay: 0.12 },
  { x: -120, y: -55, rot: 18, icon: '❤️', delay: 0.14 },
  { x: 128, y: -45, rot: -22, icon: '⭐', delay: 0.16 },
];

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function shortCityName(name: string): string {
  return name.replace('Kab. ', '').replace('Kota ', '').trim();
}

function calcShippingRp(km: number, tier: 'hemat' | 'reguler' | 'instan'): number {
  const safeKm = Math.max(5, km);
  if (tier === 'hemat') return Math.max(6000, Math.round((safeKm * 150) / 500) * 500);
  if (tier === 'reguler') return Math.max(9000, Math.round((safeKm * 240) / 500) * 500);
  return Math.max(14000, Math.round((safeKm * 380) / 500) * 500);
}

function sanitizePositiveDigits(raw: string): string {
  const cleaned = raw.replace(/[^0-9]/g, '');
  return cleaned.replace(/^0+/, '');
}

function parsePositiveInt(raw: string): number {
  const trimmed = raw.trim();
  if (!trimmed) return 0;
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : 0;
}

export const C6ProjectStudio: React.FC<C6ProjectStudioProps> = ({
  existing,
  studentName,
  gender,
  scrollTrigger = 0,
  onSubmitC6Project,
  onOpenReport,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const displayName = studentName.trim() || 'Siswa';
  const firstName = displayName.split(/\s+/)[0] || 'Siswa';
  const studentImg =
    gender === 'cowok'
      ? '/dapur-rasio/src/assets/images/karakter_cucu_cowok_1797407447597.jpg'
      : '/dapur-rasio/src/assets/images/karakter_cucu_cewek_1797407448725.jpg';

  const initialPreset =
    C6_PRESETS.find((p) => p.dishName === existing?.dishName) ||
    C6_PRESETS.find((p) => p.originCity === existing?.originCity) ||
    C6_PRESETS[0];

  const [step, setStep] = useState<StudioStep>(existing?.submitted ? 4 : 1);
  const [selectedPresetId, setSelectedPresetId] = useState<string>(initialPreset.id);
  const [previewImg, setPreviewImg] = useState<string>(initialPreset.imageUrl);
  const [ingredientAColor, setIngredientAColor] = useState<string>(initialPreset.ingredientAColor);
  const [ingredientBColor, setIngredientBColor] = useState<string>(initialPreset.ingredientBColor);

  // Core C6 project fields
  const [shopName, setShopName] = useState(
    existing?.shopName || `Dapur ${firstName} Official`
  );
  const [dishName, setDishName] = useState(existing?.dishName || C6_PRESETS[0].dishName);
  const [originCity, setOriginCity] = useState(existing?.originCity || C6_PRESETS[0].originCity);
  const [basePortionsInput, setBasePortionsInput] = useState<string>(
    existing?.submitted && existing.basePortions > 0 ? String(existing.basePortions) : ''
  );
  const [targetPortionsInput, setTargetPortionsInput] = useState<string>(
    existing?.submitted && existing.targetPortions > 0 ? String(existing.targetPortions) : ''
  );
  const [ingredientAName, setIngredientAName] = useState(
    existing?.ingredientAName || C6_PRESETS[0].ingredientAName
  );
  const [ingredientAAmountInput, setIngredientAAmountInput] = useState<string>(
    existing?.submitted && existing.ingredientAAmount > 0 ? String(existing.ingredientAAmount) : ''
  );
  const [ingredientAUnit, setIngredientAUnit] = useState(existing?.ingredientAUnit || 'gram');
  const [ingredientBName, setIngredientBName] = useState(
    existing?.ingredientBName || C6_PRESETS[0].ingredientBName
  );
  const [ingredientBAmountInput, setIngredientBAmountInput] = useState<string>(
    existing?.submitted && existing.ingredientBAmount > 0 ? String(existing.ingredientBAmount) : ''
  );
  const [ingredientBUnit, setIngredientBUnit] = useState(existing?.ingredientBUnit || 'gram');
  const [mapScaleDenominator, setMapScaleDenominator] = useState(
    existing?.mapScaleDenominator || 500000
  );
  const [mapDistanceCm, setMapDistanceCm] = useState(
    existing?.mapDistanceCm || C6_PRESETS[0].mapDistanceCm
  );
  const [supplierName, setSupplierName] = useState(
    existing?.supplierName || C6_PRESETS[0].supplierName
  );
  const [packWeightGram, setPackWeightGram] = useState(
    existing?.packWeightGram || C6_PRESETS[0].packWeightGram
  );
  const [packPriceRp, setPackPriceRp] = useState(
    existing?.packPriceRp || C6_PRESETS[0].packPriceRp
  );
  const [sellingPriceRp, setSellingPriceRp] = useState(
    existing?.sellingPriceRp || C6_PRESETS[0].sellingPriceRp
  );
  const [explanation, setExplanation] = useState(existing?.explanation || '');
  const [formError, setFormError] = useState<string | null>(null);

  // Interactive Kitchen Pouring & Stirring State (Step 2)
  const [pouredA, setPouredA] = useState<number>(existing?.submitted ? (existing.ingredientAAmount * (existing.targetPortions / Math.max(1, existing.basePortions))) : 0);
  const [pouredB, setPouredB] = useState<number>(existing?.submitted ? (existing.ingredientBAmount * (existing.targetPortions / Math.max(1, existing.basePortions))) : 0);
  const [activePour, setActivePour] = useState<{
    which: 'A' | 'B';
    label: string;
    delta: number;
    unit: string;
    color: string;
    key: number;
  } | null>(null);
  const [stirCount, setStirCount] = useState<number>(existing?.submitted ? 4 : 0);
  const [isAutoPouring, setIsAutoPouring] = useState<boolean>(false);

  // Interactive Map Ruler & Shipping State (Step 3)
  const [rulerCm, setRulerCm] = useState<number>(
    existing?.submitted ? existing.mapDistanceCm : 0
  );
  const [isMeasuringRuler, setIsMeasuringRuler] = useState<boolean>(false);
  const [rulerMeasured, setRulerMeasured] = useState<boolean>(Boolean(existing?.submitted));
  const [selectedTier, setSelectedTier] = useState<'hemat' | 'reguler' | 'instan'>('reguler');

  // Viral Online Store Launch State (Step 4)
  const [launchPhase, setLaunchPhase] = useState<'idle' | 'exploding' | 'soldout'>(
    existing?.submitted ? 'soldout' : 'idle'
  );
  const [soldCount, setSoldCount] = useState<number>(
    existing?.submitted ? existing.targetPortions : 0
  );
  const [followersCount, setFollowersCount] = useState<number>(existing?.submitted ? 186 : 12);
  const [orderToasts, setOrderToasts] = useState<IncomingOrderToast[]>([]);
  const [burstKey, setBurstKey] = useState<number>(0);

  const timersRef = useRef<number[]>([]);
  const studioTopRef = useRef<HTMLDivElement | null>(null);
  const resultRef = useRef<HTMLDivElement | null>(null);
  const shopFrameRef = useRef<HTMLDivElement | null>(null);

  const clearScheduledTimers = () => {
    timersRef.current.forEach((id) => {
      window.clearTimeout(id);
      window.clearInterval(id);
    });
    timersRef.current = [];
  };

  const scrollToElement = (el: HTMLElement | null) => {
    if (!el) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  useEffect(() => {
    const id = window.setTimeout(() => {
      scrollToElement(studioTopRef.current);
    }, 180);
    return () => window.clearTimeout(id);
  }, [scrollTrigger]);

  useEffect(() => {
    return () => clearScheduledTimers();
  }, []);

  const selectedRegionMeta = useMemo(
    () => EAST_JAVA_REGIONS.find((r) => r.name === originCity) || EAST_JAVA_REGIONS[0],
    [originCity]
  );

  // Parsed numeric recipe inputs (0 when blank)
  const basePortions = parsePositiveInt(basePortionsInput);
  const targetPortions = parsePositiveInt(targetPortionsInput);
  const ingredientAAmount = parsePositiveInt(ingredientAAmountInput);
  const ingredientBAmount = parsePositiveInt(ingredientBAmountInput);
  const hasPortionScale = basePortions > 0 && targetPortions > 0;
  const hasBothAmounts = ingredientAAmount > 0 && ingredientBAmount > 0;
  const isRecipeNumbersComplete = hasPortionScale && hasBothAmounts;

  // Live mathematical calculations
  const scaleFactor = hasPortionScale ? +(targetPortions / basePortions).toFixed(2) : 0;
  const scaledA =
    hasPortionScale && ingredientAAmount > 0 ? Math.round(ingredientAAmount * scaleFactor) : 0;
  const scaledB =
    hasPortionScale && ingredientBAmount > 0 ? Math.round(ingredientBAmount * scaleFactor) : 0;
  const ratioGcd = hasBothAmounts ? gcd(ingredientAAmount, ingredientBAmount) : 1;
  const simpleA = hasBothAmounts ? Math.max(1, Math.round(ingredientAAmount / ratioGcd)) : 0;
  const simpleB = hasBothAmounts ? Math.max(1, Math.round(ingredientBAmount / ratioGcd)) : 0;
  const rawSumBase = ingredientAAmount + ingredientBAmount;
  const ratioAPercent = rawSumBase > 0 ? Math.round((ingredientAAmount / rawSumBase) * 100) : 0;
  const ratioBPercent = rawSumBase > 0 ? 100 - ratioAPercent : 0;

  const scoopA =
    scaledA > 0
      ? Math.max(1, Math.min(scaledA, Math.round(scaledA / 5 / 25) * 25 || Math.ceil(scaledA / 5)))
      : 0;
  const scoopB =
    scaledB > 0
      ? Math.max(1, Math.min(scaledB, Math.round(scaledB / 4 / 10) * 10 || Math.ceil(scaledB / 4)))
      : 0;
  const totalPoured = pouredA + pouredB;
  const totalTarget = scaledA + scaledB;
  const fillPercent =
    totalTarget > 0 ? Math.min(100, Math.round((totalPoured / totalTarget) * 100)) : 0;
  const aReady = scaledA > 0 && pouredA >= scaledA * 0.9 && pouredA <= scaledA * 1.15;
  const bReady = scaledB > 0 && pouredB >= scaledB * 0.9 && pouredB <= scaledB * 1.15;
  const isMixed = stirCount >= 4;
  const kitchenReady = isRecipeNumbersComplete && pouredA > 0 && pouredB > 0 && isMixed;

  const displayedCm = isMeasuringRuler ? rulerCm : rulerMeasured ? mapDistanceCm : rulerCm;
  const realKm =
    mapScaleDenominator > 0 ? +((mapDistanceCm * mapScaleDenominator) / 100000).toFixed(1) : 0;
  const liveMeasuredKm =
    mapScaleDenominator > 0 ? +((displayedCm * mapScaleDenominator) / 100000).toFixed(1) : 0;
  const kmPerCm = +(mapScaleDenominator / 100000).toFixed(2);
  const maxRulerCm = Math.max(35, Math.ceil(mapDistanceCm / 5) * 5 + 5);

  const shipHemat = calcShippingRp(realKm, 'hemat');
  const shipReguler = calcShippingRp(realKm, 'reguler');
  const shipInstan = calcShippingRp(realKm, 'instan');
  const activeShipRp =
    selectedTier === 'hemat' ? shipHemat : selectedTier === 'reguler' ? shipReguler : shipInstan;
  const qualifiesFreeShip = realKm <= 100;

  const unitPriceRpPerGram =
    packWeightGram > 0 ? +(packPriceRp / packWeightGram).toFixed(1) : 0;
  const competitorRpPerGram = 60;
  const isCheaperThanMarket = unitPriceRpPerGram > 0 && unitPriceRpPerGram <= competitorRpPerGram;
  const estimatedCostPerPortion = Math.max(
    3000,
    Math.min(
      sellingPriceRp - 2000,
      Math.round((unitPriceRpPerGram * Math.max(60, rawSumBase / Math.max(1, basePortions))) / 500) * 500
    )
  );
  const profitPerPortion = Math.max(1000, sellingPriceRp - estimatedCostPerPortion);
  const totalRevenue = soldCount * sellingPriceRp;
  const totalProfit = soldCount * profitPerPortion;

  const buildDraftExplanation = () =>
    `Di toko ${shopName}, kreasi "${dishName}" memakai rasio ${ingredientAName} : ${ingredientBName} = ${ingredientAAmount} : ${ingredientBAmount} (${simpleA} : ${simpleB}). Untuk ${targetPortions} porsi (faktor skala ${scaleFactor}× dari ${basePortions} porsi), total bahan ditakar menjadi ${scaledA} ${ingredientAUnit} ${ingredientAName} dan ${scaledB} ${ingredientBUnit} ${ingredientBName}. Pengiriman dari Bojonegoro ke ${originCity} diukur pada peta skala 1 : ${mapScaleDenominator.toLocaleString('id-ID')} sepanjang ${mapDistanceCm} cm = ${realKm} km sehingga ongkir regulernya Rp${shipReguler.toLocaleString('id-ID')}. Laju harga satuan bahan dari ${supplierName} adalah Rp${unitPriceRpPerGram.toLocaleString('id-ID')}/gram.`;

  const goToStep = (next: StudioStep) => {
    setStep(next);
    setFormError(null);
    if (next === 4 && !explanation.trim() && isRecipeNumbersComplete) {
      setExplanation(buildDraftExplanation());
    }
    window.setTimeout(() => {
      if (next === 4 && shopFrameRef.current) {
        scrollToElement(shopFrameRef.current);
      } else {
        scrollToElement(studioTopRef.current);
      }
    }, 120);
  };

  const applyPreset = (preset: C6Preset) => {
    clearScheduledTimers();
    setIsAutoPouring(false);
    setIsMeasuringRuler(false);
    setSelectedPresetId(preset.id);
    setPreviewImg(preset.imageUrl);
    setIngredientAColor(preset.ingredientAColor);
    setIngredientBColor(preset.ingredientBColor);
    setDishName(preset.dishName);
    setOriginCity(preset.originCity);
    setBasePortionsInput('');
    setTargetPortionsInput('');
    setIngredientAName(preset.ingredientAName);
    setIngredientAAmountInput('');
    setIngredientAUnit(preset.ingredientAUnit);
    setIngredientBName(preset.ingredientBName);
    setIngredientBAmountInput('');
    setIngredientBUnit(preset.ingredientBUnit);
    setMapScaleDenominator(preset.mapScaleDenominator);
    setMapDistanceCm(preset.mapDistanceCm);
    setSupplierName(preset.supplierName);
    setPackWeightGram(preset.packWeightGram);
    setPackPriceRp(preset.packPriceRp);
    setSellingPriceRp(preset.sellingPriceRp);
    setPouredA(0);
    setPouredB(0);
    setStirCount(0);
    setRulerCm(0);
    setRulerMeasured(false);
    setLaunchPhase('idle');
    setSoldCount(0);
    setOrderToasts([]);
    setExplanation('');
    setFormError(null);
    playSoftBellSound();
  };

  const triggerPour = (which: 'A' | 'B', customDelta?: number) => {
    const isA = which === 'A';
    const current = isA ? pouredA : pouredB;
    const target = isA ? scaledA : scaledB;
    const defaultScoop = isA ? scoopA : scoopB;
    const delta = customDelta ?? (current < target && target - current < defaultScoop ? target - current : defaultScoop);
    if (target <= 0 || delta <= 0) return;

    const label = isA ? ingredientAName : ingredientBName;
    const unit = isA ? ingredientAUnit : ingredientBUnit;
    const color = isA ? ingredientAColor : ingredientBColor;
    const isLiquid =
      label.toLowerCase().includes('santan') ||
      label.toLowerCase().includes('air') ||
      unit.toLowerCase() === 'ml';

    if (isA) {
      setPouredA((prev) => Math.min(scaledA * 2, prev + delta));
    } else {
      setPouredB((prev) => Math.min(scaledB * 2, prev + delta));
    }
    const pourKey = Date.now() + Math.random();
    setStirCount(0);
    setActivePour({ which, label, delta, unit, color, key: pourKey });
    playPourSound(isLiquid);

    const clearId = window.setTimeout(() => {
      setActivePour((curr) => (curr && curr.key === pourKey ? null : curr));
    }, 520);
    timersRef.current.push(clearId);
  };

  const handleAutoPourToTarget = () => {
    if (!isRecipeNumbersComplete) return;
    clearScheduledTimers();
    setIsAutoPouring(true);
    setPouredA(0);
    setPouredB(0);
    setStirCount(0);

    const aSteps = 4;
    const bSteps = 3;
    const stepDelay = prefersReducedMotion ? 80 : 280;

    for (let i = 1; i <= aSteps; i++) {
      const id = window.setTimeout(() => {
        const nextVal = i === aSteps ? scaledA : Math.round((scaledA / aSteps) * i);
        const delta = Math.round(scaledA / aSteps);
        setPouredA(nextVal);
        setActivePour({
          which: 'A',
          label: ingredientAName,
          delta,
          unit: ingredientAUnit,
          color: ingredientAColor,
          key: Date.now() + i,
        });
        playPourSound(ingredientAName.toLowerCase().includes('santan'));
      }, i * stepDelay);
      timersRef.current.push(id);
    }

    for (let j = 1; j <= bSteps; j++) {
      const id = window.setTimeout(() => {
        const nextVal = j === bSteps ? scaledB : Math.round((scaledB / bSteps) * j);
        const delta = Math.round(scaledB / bSteps);
        setPouredB(nextVal);
        setActivePour({
          which: 'B',
          label: ingredientBName,
          delta,
          unit: ingredientBUnit,
          color: ingredientBColor,
          key: Date.now() + 10 + j,
        });
        playPourSound(ingredientBName.toLowerCase().includes('santan'));
      }, (aSteps + j) * stepDelay);
      timersRef.current.push(id);
    }

    const doneId = window.setTimeout(() => {
      setActivePour(null);
      setIsAutoPouring(false);
      playSoftBellSound();
    }, (aSteps + bSteps + 1) * stepDelay);
    timersRef.current.push(doneId);
  };

  const handleStir = () => {
    if (pouredA <= 0 && pouredB <= 0) return;
    setStirCount((prev) => {
      const next = Math.min(4, prev + 1);
      if (next === 4 && prev < 4) {
        playCorrectSound();
      } else {
        playSoftBellSound();
      }
      return next;
    });
  };

  const handleCityChange = (cityName: string) => {
    setOriginCity(cityName);
    const region = EAST_JAVA_REGIONS.find((r) => r.name === cityName);
    if (region && mapScaleDenominator > 0) {
      const km = Math.max(5, region.distanceFromBojonegoroKm);
      const suggestedCm = Math.max(1, +((km * 100000) / mapScaleDenominator).toFixed(1));
      setMapDistanceCm(suggestedCm);
      setRulerCm(0);
      setRulerMeasured(false);
    }
  };

  const handleScaleChange = (newDenom: number) => {
    const safeDenom = Math.max(1000, newDenom);
    setMapScaleDenominator(safeDenom);
    const km = Math.max(5, selectedRegionMeta.distanceFromBojonegoroKm || realKm || 50);
    const updatedCm = Math.max(1, +((km * 100000) / safeDenom).toFixed(1));
    setMapDistanceCm(updatedCm);
    setRulerCm(updatedCm);
    setRulerMeasured(true);
    playRulerTickSound();
  };

  const handleAnimateRulerMeasure = () => {
    clearScheduledTimers();
    setIsMeasuringRuler(true);
    setRulerMeasured(false);
    setRulerCm(0);

    const target = Math.max(1, mapDistanceCm);
    const totalTicks = prefersReducedMotion ? 2 : 16;
    const intervalMs = prefersReducedMotion ? 60 : 55;
    let tick = 0;

    const intId = window.setInterval(() => {
      tick += 1;
      const val = tick >= totalTicks ? target : +((target / totalTicks) * tick).toFixed(1);
      setRulerCm(val);
      if (tick % 3 === 0 || tick === totalTicks) {
        playRulerTickSound();
      }
      if (tick >= totalTicks) {
        window.clearInterval(intId);
        setIsMeasuringRuler(false);
        setRulerMeasured(true);
        playTruckMovingSound();
      }
    }, intervalMs);
    timersRef.current.push(intId);
  };

  const runViralSalesAnimation = () => {
    if (!isRecipeNumbersComplete) return;
    clearScheduledTimers();
    setLaunchPhase('exploding');
    setSoldCount(0);
    setFollowersCount(18);
    setOrderToasts([]);
    setBurstKey((k) => k + 1);

    const total = Math.max(1, targetPortions);
    const waveCount = 6;
    const waveQtys: number[] = [];
    let remaining = total;
    for (let i = 0; i < waveCount; i++) {
      if (i === waveCount - 1) {
        waveQtys.push(Math.max(1, remaining));
      } else {
        const share = Math.max(1, Math.round(total * (i < 2 ? 0.14 : i < 4 ? 0.18 : 0.19)));
        const actual = Math.min(remaining - (waveCount - 1 - i), share);
        waveQtys.push(Math.max(0, actual));
        remaining -= Math.max(0, actual);
      }
    }

    const waveDelay = prefersReducedMotion ? 160 : 480;
    let cumulative = 0;

    waveQtys.forEach((qty, idx) => {
      if (qty <= 0) return;
      const id = window.setTimeout(() => {
        cumulative = Math.min(total, cumulative + qty);
        const isPrimaryCity = idx === 0 || idx === 3;
        const extra = EXTRA_BUYER_CITIES[idx % EXTRA_BUYER_CITIES.length];
        const city = isPrimaryCity ? shortCityName(originCity) : extra.city;
        const km = isPrimaryCity ? Math.max(5, realKm) : extra.km;
        const isFree = km <= 100 || qty >= 5;
        const shippingRp = isFree ? 0 : calcShippingRp(km, selectedTier);

        const toast: IncomingOrderToast = {
          id: Date.now() + idx,
          buyerName: BUYER_POOL[idx % BUYER_POOL.length],
          city,
          distanceKm: km,
          qty,
          shippingRp,
          subtotalRp: qty * sellingPriceRp + shippingRp,
          isFreeShip: isFree,
        };

        setSoldCount(cumulative);
        setFollowersCount((f) => f + 24 + idx * 9);
        setOrderToasts((prev) => [toast, ...prev].slice(0, 4));
        if (idx % 2 === 0 || idx === waveQtys.length - 1) {
          playCashRegisterSound();
        }
        if (idx === 0 || idx === 2 || idx === 4) {
          setBurstKey((k) => k + 1);
        }
      }, (idx + 1) * waveDelay);
      timersRef.current.push(id);
    });

    const finishId = window.setTimeout(() => {
      setSoldCount(total);
      setLaunchPhase('soldout');
      playCorrectSound();
      window.setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 220);
    }, (waveCount + 1) * waveDelay + 120);
    timersRef.current.push(finishId);
  };

  const handleLaunchAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isRecipeNumbersComplete) {
      setFormError(
        'Lengkapi Porsi Dasar, Target Pesanan, serta jumlah Bahan A dan Bahan B di Langkah 2 terlebih dahulu.'
      );
      return;
    }
    setFormError(null);
    const finalExplanation = explanation.trim() ? explanation.trim() : buildDraftExplanation();
    if (!explanation.trim()) {
      setExplanation(finalExplanation);
    }
    const payload = {
      dishName,
      originCity,
      basePortions,
      targetPortions,
      ingredientAName,
      ingredientAAmount,
      ingredientAUnit,
      ingredientBName,
      ingredientBAmount,
      ingredientBUnit,
      mapScaleDenominator,
      mapDistanceCm,
      supplierName,
      packWeightGram,
      packPriceRp,
      shopName,
      sellingPriceRp,
      explanation: finalExplanation,
    };
    const graded = gradeC6Project(payload);
    onSubmitC6Project({
      ...payload,
      submitted: true,
      score: graded.score,
      feedback: graded.feedback,
    });
    scrollToElement(shopFrameRef.current);
    runViralSalesAnimation();
  };

  const batterTopY = 176 - Math.round((Math.max(totalPoured > 0 ? 22 : 0, fillPercent) / 100) * 68);
  const rulerFillRatio = Math.min(1, displayedCm / Math.max(1, mapDistanceCm));
  const truckX = 48 + rulerFillRatio * 294;
  const truckY = 92 - Math.sin(rulerFillRatio * Math.PI) * 34;

  const stepsMeta: { id: StudioStep; title: string; subtitle: string; done: boolean }[] = [
    { id: 1, title: '1. Menu & Toko', subtitle: 'Pilih kreasi', done: Boolean(dishName.trim()) },
    { id: 2, title: '2. Tuang & Aduk', subtitle: 'Rasio bahan', done: kitchenReady },
    { id: 3, title: '3. Ukur & Ongkir', subtitle: 'Skala peta', done: rulerMeasured },
    {
      id: 4,
      title: '4. Jualan Online',
      subtitle: 'RasioShop',
      done: Boolean(existing?.submitted),
    },
  ];

  return (
    <div ref={studioTopRef} className="kawaii-card scroll-mt-4 space-y-6 bg-white p-5 sm:p-8">
      {/* Studio Heading */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-[#F5E8DC] pb-4">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold tracking-wide text-[#4D3B73]">
            Taksonomi Bloom C6 · Mencipta Usaha Kuliner Online
          </p>
          <h3 className="mt-1 font-display text-2xl font-extrabold text-[#4A354A] sm:text-3xl [text-wrap:balance]">
            Studio Dapur & Toko Online Karyamu
          </h3>
          <p className="mt-1 text-sm text-[#6B526B]">
            Racik langsung resep di dapur, ukur jarak pengiriman memakai skala peta untuk menentukan
            ongkir, lalu luncurkan jualanmu di <strong>RasioShop</strong> sampai laris manis!
          </p>
        </div>

        <div className="flex items-center gap-2.5 rounded-2xl border-2 border-[#FFE7B8] bg-[#FFF9EC] px-3.5 py-2">
          <img
            src={studentImg}
            alt={`Karakter ${displayName}`}
            referrerPolicy="no-referrer"
            className="h-11 w-11 rounded-xl border border-[#F5C57A] object-cover"
          />
          <div className="text-left">
            <p className="font-display text-sm font-extrabold text-[#4A354A]">Chef {firstName}</p>
            <p className="max-w-[160px] truncate text-[11px] font-bold text-[#6B4A14]">{shopName}</p>
          </div>
        </div>
      </div>

      {/* 4-Step Interactive Studio Stepper */}
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {stepsMeta.map((s) => {
          const active = step === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => goToStep(s.id)}
              className={`flex items-center justify-between gap-2 rounded-2xl border-2 px-3.5 py-3 text-left transition-colors ${
                active
                  ? s.id === 4
                    ? 'border-[#C9361A] bg-[#FFF2EF] text-[#9A2510]'
                    : 'border-[#1D5B47] bg-[#F2FBF7] text-[#1D5B47]'
                  : s.done
                    ? 'border-[#9AD8C2] bg-white text-[#1D5B47] hover:bg-[#F2FBF7]'
                    : 'border-[#EFE2D3] bg-[#FFFDF9] text-[#5D455D] hover:bg-[#FFF9EC]'
              }`}
            >
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-extrabold">{s.title}</p>
                <p className="truncate text-[11px] font-semibold opacity-80">{s.subtitle}</p>
              </div>
              {s.done && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1D5B47]" />}
            </button>
          );
        })}
      </div>

      {/* ================================================================= */}
      {/* STEP 1: CHOOSE & DESIGN MENU + SHOP                               */}
      {/* ================================================================= */}
      {step === 1 && (
        <div className="space-y-5">
          <div className="space-y-2.5">
            <p className="font-display text-base font-extrabold text-[#4A354A]">
              Pilih Inspirasi Menu Awal (atau Ubah Sendiri)
            </p>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {C6_PRESETS.map((preset) => {
                const isSelected = selectedPresetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyPreset(preset)}
                    className={`group overflow-hidden rounded-2xl border-2 text-left transition-colors ${
                      isSelected
                        ? 'border-[#1D5B47] bg-[#F2FBF7]'
                        : 'border-[#EFE2D3] bg-[#FFFDF9] hover:border-[#F28B82]'
                    }`}
                  >
                    <div className="relative h-28 w-full overflow-hidden bg-[#FFF9EC]">
                      <img
                        src={preset.imageUrl}
                        alt={preset.dishName}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-3">
                      <p className="text-[11px] font-extrabold text-[#1D5B47]">{preset.label}</p>
                      <p className="mt-0.5 truncate font-display text-sm font-extrabold text-[#4A354A]">
                        {preset.dishName}
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold text-[#6B526B] tabular-nums">
                        {shortCityName(preset.originCity)} · Rp
                        {preset.sellingPriceRp.toLocaleString('id-ID')}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid items-stretch gap-5 rounded-2xl border-2 border-[#EFE2D3] bg-[#FFF9EC] p-4 sm:p-5 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="relative h-full min-h-[190px] overflow-hidden rounded-2xl border-2 border-white bg-white">
                <img
                  src={previewImg}
                  alt={dishName}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-3 text-white">
                  <p className="truncate font-display text-sm font-extrabold">{dishName}</p>
                  <p className="text-[11px] font-semibold tabular-nums">
                    {targetPortions > 0
                      ? `Target jual: ${targetPortions} porsi`
                      : 'Target jual diisi di Langkah 2'}{' '}
                    · Rp{sellingPriceRp.toLocaleString('id-ID')}/porsi
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-8">
              <div>
                <label className="block text-xs font-extrabold text-[#4A354A]">
                  Nama Toko Online-mu (RasioShop)
                </label>
                <input
                  type="text"
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  className="mt-1 w-full rounded-xl border-2 border-[#E6D4C3] bg-white px-3.5 py-2.5 text-sm font-bold text-[#4A354A] focus:border-[#D96860] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-[#4A354A]">
                  Nama Kreasi Kuliner
                </label>
                <input
                  type="text"
                  value={dishName}
                  onChange={(e) => setDishName(e.target.value)}
                  className="mt-1 w-full rounded-xl border-2 border-[#E6D4C3] bg-white px-3.5 py-2.5 text-sm font-bold text-[#4A354A] focus:border-[#D96860] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-[#4A354A]">
                  Kota Pembeli Utama (Tujuan Pengiriman)
                </label>
                <select
                  value={originCity}
                  onChange={(e) => handleCityChange(e.target.value)}
                  className="mt-1 w-full rounded-xl border-2 border-[#E6D4C3] bg-white px-3.5 py-2.5 text-sm font-bold text-[#4A354A] focus:border-[#D96860] focus:outline-none"
                >
                  {EAST_JAVA_REGIONS.map((r) => (
                    <option key={r.id} value={r.name}>
                      {r.name} ({r.specialtyFood})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-[#4A354A]">
                  Harga Jual per Porsi (Rp)
                </label>
                <input
                  type="number"
                  step={1000}
                  min={5000}
                  value={sellingPriceRp}
                  onChange={(e) => setSellingPriceRp(Math.max(5000, Number(e.target.value)))}
                  className="mt-1 w-full rounded-xl border-2 border-[#E6D4C3] bg-white px-3.5 py-2.5 text-sm font-bold text-[#4A354A] tabular-nums focus:border-[#D96860] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EBD8C5] pt-2.5 text-xs font-bold text-[#5D455D] sm:col-span-2">
                <span className="inline-flex items-center gap-1.5">
                  <Store className="h-4 w-4 text-[#D96860]" />
                  Asal dapur: <strong>Kab. Bojonegoro</strong> → Tujuan:{' '}
                  <strong>{originCity}</strong>
                </span>
                <span className="math-expr text-[#1D5B47]">
                  Khas: {selectedRegionMeta.specialtyFood}
                </span>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => goToStep(2)}
              className="kawaii-btn btn-cta-beacon inline-flex items-center gap-2 bg-[#1D5B47] px-6 py-3 text-sm text-white hover:bg-[#164737]"
            >
              Masuk ke Dapur: Tuang & Takar Bahan
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* STEP 2: INTERACTIVE KITCHEN — POUR, WEIGH & STIR                  */}
      {/* ================================================================= */}
      {step === 2 && (
        <div className="space-y-5">
          <div className="grid items-start gap-5 lg:grid-cols-12">
            {/* LEFT (top on mobile): Recipe Ratio & Portion Control Deck */}
            <div className="space-y-4 rounded-2xl border-2 border-[#EFE2D3] bg-[#FFFDF9] p-4 sm:p-5 lg:col-span-5">
              <p className="font-display text-base font-extrabold text-[#4A354A]">
                Atur Takaran & Skala Porsi
              </p>

              {/* Quick Ingredient A chips */}
              <div>
                <p className="mb-1.5 text-[11px] font-bold text-[#6B526B]">Pilih cepat Bahan A:</p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_INGREDIENT_CHIPS.map((chip) => (
                    <button
                      key={chip.name}
                      type="button"
                      onClick={() => {
                        setIngredientAName(chip.name);
                        setIngredientAColor(chip.color);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] font-bold transition-colors ${
                        ingredientAName.toLowerCase() === chip.name.toLowerCase()
                          ? 'border-[#D96860] bg-[#FFF0F3] text-[#872924]'
                          : 'border-[#E6D4C3] bg-white text-[#4A354A] hover:bg-[#FFF9EC]'
                      }`}
                    >
                      <img
                        src={chip.img}
                        alt={chip.name}
                        referrerPolicy="no-referrer"
                        className="h-4 w-4 rounded-sm object-cover"
                      />
                      {chip.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#6B526B]">Porsi Dasar</label>
                  <div className="mt-1 flex items-center gap-1">
                    <button
                      type="button"
                      disabled={basePortions <= 0}
                      onClick={() => {
                        const next = basePortions - 1;
                        setBasePortionsInput(next > 0 ? String(next) : '');
                        setPouredA(0);
                        setPouredB(0);
                        setStirCount(0);
                        setFormError(null);
                      }}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E6D4C3] bg-white text-[#4A354A] disabled:opacity-40"
                      aria-label="Kurangi porsi dasar"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <input
                      type="number"
                      inputMode="numeric"
                      min={1}
                      placeholder="Isi"
                      value={basePortionsInput}
                      onChange={(e) => {
                        setBasePortionsInput(sanitizePositiveDigits(e.target.value));
                        setPouredA(0);
                        setPouredB(0);
                        setStirCount(0);
                        setFormError(null);
                      }}
                      className="w-full rounded-lg border border-[#E6D4C3] bg-white py-1.5 text-center text-sm font-extrabold tabular-nums placeholder:font-semibold placeholder:text-[#A898A8]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setBasePortionsInput(String(basePortions > 0 ? basePortions + 1 : 1));
                        setPouredA(0);
                        setPouredB(0);
                        setStirCount(0);
                        setFormError(null);
                      }}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFE7B8] text-[#6B4A14]"
                      aria-label="Tambah porsi dasar"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#6B526B]">Target Pesanan</label>
                  <div className="mt-1 flex items-center gap-1">
                    <button
                      type="button"
                      disabled={targetPortions <= 0}
                      onClick={() => {
                        const next = targetPortions - 5;
                        setTargetPortionsInput(next > 0 ? String(next) : '');
                        setPouredA(0);
                        setPouredB(0);
                        setStirCount(0);
                        setFormError(null);
                      }}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E6D4C3] bg-white text-[#4A354A] disabled:opacity-40"
                      aria-label="Kurangi target pesanan"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <input
                      type="number"
                      inputMode="numeric"
                      min={1}
                      placeholder="Isi"
                      value={targetPortionsInput}
                      onChange={(e) => {
                        setTargetPortionsInput(sanitizePositiveDigits(e.target.value));
                        setPouredA(0);
                        setPouredB(0);
                        setStirCount(0);
                        setFormError(null);
                      }}
                      className="w-full rounded-lg border border-[#E6D4C3] bg-white py-1.5 text-center text-sm font-extrabold tabular-nums placeholder:font-semibold placeholder:text-[#A898A8]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setTargetPortionsInput(String(targetPortions > 0 ? targetPortions + 5 : 5));
                        setPouredA(0);
                        setPouredB(0);
                        setStirCount(0);
                        setFormError(null);
                      }}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1D5B47] text-white"
                      aria-label="Tambah target pesanan"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-[#872924]">
                    Bahan A {basePortions > 0 ? `(per ${basePortions} porsi)` : '(per porsi dasar)'}
                  </label>
                  <div className="mt-1 flex gap-2">
                    <input
                      type="text"
                      value={ingredientAName}
                      onChange={(e) => setIngredientAName(e.target.value)}
                      className="w-3/5 rounded-xl border border-[#E6D4C3] bg-white px-3 py-2 text-xs font-bold"
                    />
                    <input
                      type="number"
                      inputMode="numeric"
                      min={1}
                      placeholder={`Isi ${ingredientAUnit}`}
                      value={ingredientAAmountInput}
                      onChange={(e) => {
                        setIngredientAAmountInput(sanitizePositiveDigits(e.target.value));
                        setPouredA(0);
                        setStirCount(0);
                        setFormError(null);
                      }}
                      className="w-2/5 rounded-xl border border-[#E6D4C3] bg-white px-2 py-2 text-center text-xs font-extrabold tabular-nums placeholder:font-semibold placeholder:text-[#A898A8]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#6B4A14]">
                    Bahan B {basePortions > 0 ? `(per ${basePortions} porsi)` : '(per porsi dasar)'}
                  </label>
                  <div className="mt-1 flex gap-2">
                    <input
                      type="text"
                      value={ingredientBName}
                      onChange={(e) => setIngredientBName(e.target.value)}
                      className="w-3/5 rounded-xl border border-[#E6D4C3] bg-white px-3 py-2 text-xs font-bold"
                    />
                    <input
                      type="number"
                      inputMode="numeric"
                      min={1}
                      placeholder={`Isi ${ingredientBUnit}`}
                      value={ingredientBAmountInput}
                      onChange={(e) => {
                        setIngredientBAmountInput(sanitizePositiveDigits(e.target.value));
                        setPouredB(0);
                        setStirCount(0);
                        setFormError(null);
                      }}
                      className="w-2/5 rounded-xl border border-[#E6D4C3] bg-white px-2 py-2 text-center text-xs font-extrabold tabular-nums placeholder:font-semibold placeholder:text-[#A898A8]"
                    />
                  </div>
                </div>
              </div>

              {/* Proportion bar & formula readout */}
              <div className="space-y-2 border-t border-[#EFE2D3] pt-3">
                <div className="flex justify-between text-[11px] font-extrabold tabular-nums">
                  <span className="text-[#872924]">
                    {ingredientAName}: {hasBothAmounts ? `${ratioAPercent}%` : '—'}
                  </span>
                  <span className="text-[#6B4A14]">
                    {ingredientBName}: {hasBothAmounts ? `${ratioBPercent}%` : '—'}
                  </span>
                </div>
                <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#EFE2D3]">
                  <motion.div
                    animate={{ width: `${ratioAPercent}%` }}
                    className="h-full bg-[#F28B82]"
                  />
                  <motion.div
                    animate={{ width: `${ratioBPercent}%` }}
                    className="h-full bg-[#E5A93B]"
                  />
                </div>
                {isRecipeNumbersComplete ? (
                  <p className="text-xs leading-relaxed font-semibold text-[#4A354A] tabular-nums">
                    Rasio dasar <span className="math-expr">{ingredientAAmount}:{ingredientBAmount}</span>{' '}
                    (sederhana <span className="math-expr">{simpleA}:{simpleB}</span>). Karena target{' '}
                    <strong>{targetPortions}</strong> ÷ <strong>{basePortions}</strong> ={' '}
                    <span className="math-expr text-[#1D5B47]">{scaleFactor}×</span>, tuang{' '}
                    <strong>
                      {scaledA} {ingredientAUnit}
                    </strong>{' '}
                    {ingredientAName} &{' '}
                    <strong>
                      {scaledB} {ingredientBUnit}
                    </strong>{' '}
                    {ingredientBName}.
                  </p>
                ) : (
                  <p className="text-xs leading-relaxed font-semibold text-[#6B526B]">
                    Isi sendiri angka <strong>Porsi Dasar</strong>, <strong>Target Pesanan</strong>,{' '}
                    <strong>{ingredientAName || 'Bahan A'}</strong>, dan{' '}
                    <strong>{ingredientBName || 'Bahan B'}</strong> di atas untuk melihat rasio dan
                    target takarannya.
                  </p>
                )}
              </div>
            </div>

            {/* RIGHT (bottom on mobile): Animated Student Pouring & Digital Scale Stage */}
            <div className="space-y-4 rounded-2xl border-2 border-[#F5C57A] bg-[#FFF9EC] p-4 sm:p-5 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="flex items-center gap-2 font-display text-base font-extrabold text-[#4A354A]">
                  <Utensils className="h-4 w-4 text-[#D96860]" />
                  Meja Racikan & Timbangan Digital
                </p>
                <span className="math-expr text-xs text-[#6B4A14] tabular-nums">
                  {isRecipeNumbersComplete
                    ? `Rasio ${simpleA} : ${simpleB} · Skala ${scaleFactor}×`
                    : 'Isi takaran terlebih dahulu'}
                </span>
              </div>

              {/* Interactive Stage */}
              <div className="relative overflow-hidden rounded-2xl border-2 border-[#EFE2D3] bg-white px-3 pt-4 pb-3">
                {/* Floating "+delta" burst */}
                <AnimatePresence>
                  {activePour && (
                    <motion.div
                      key={activePour.key}
                      initial={{ opacity: 0, y: 8, scale: 0.75 }}
                      animate={{ opacity: 1, y: -12, scale: 1.05 }}
                      exit={{ opacity: 0, y: -28, scale: 0.9 }}
                      transition={{ duration: 0.45 }}
                      className="pointer-events-none absolute top-3 left-1/2 z-20 -translate-x-1/2 rounded-full border-2 border-[#F5C57A] bg-[#FFF9EC] px-3.5 py-1 text-xs font-extrabold text-[#6B4A14] shadow-sm tabular-nums"
                    >
                      +{activePour.delta} {activePour.unit} {activePour.label}!
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="grid items-end gap-2 sm:grid-cols-12">
                  {/* Student Character Avatar Leaning & Pouring */}
                  <div className="flex flex-col items-center sm:col-span-4">
                    <motion.div
                      animate={
                        activePour
                          ? { rotate: [0, 14, 18, 0], x: [0, 10, 12, 0], y: [0, -6, -4, 0] }
                          : stirCount > 0 && !isMixed
                            ? { rotate: [-6, 6, 0] }
                            : { rotate: 0, x: 0, y: 0 }
                      }
                      transition={{ duration: 0.42, ease: 'easeOut' }}
                      className="relative"
                    >
                      <img
                        src={studentImg}
                        alt={`${displayName} menuang bahan di dapur`}
                        referrerPolicy="no-referrer"
                        className="h-32 w-32 rounded-2xl border-2 border-[#FFE7B8] bg-[#FFF9EC] object-cover shadow-xs sm:h-36 sm:w-36"
                      />
                      {activePour && (
                        <motion.span
                          initial={{ scale: 0, rotate: -25 }}
                          animate={{ scale: 1.15, rotate: 35 }}
                          className="absolute -top-2 -right-3 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#D96860] bg-[#FFE7B8] text-lg shadow-sm"
                          aria-hidden="true"
                        >
                          🥣
                        </motion.span>
                      )}
                    </motion.div>
                    <p className="mt-1.5 text-center text-xs font-extrabold text-[#4A354A]">
                      {activePour
                        ? `${firstName} menuang ${activePour.label}...`
                        : isMixed
                          ? `${firstName}: Adonan siap!`
                          : stirCount > 0
                            ? `${firstName} mengaduk (${stirCount}/4)...`
                            : !isRecipeNumbersComplete
                              ? 'Isi angka takaran & porsi dulu'
                              : 'Ketuk tombol untuk menuang'}
                    </p>
                  </div>

                  {/* Center SVG Bowl + Pouring Stream + Digital Scale */}
                  <div className="sm:col-span-6">
                    <svg
                      viewBox="0 0 280 230"
                      className="mx-auto h-52 w-full max-w-[270px]"
                      role="img"
                      aria-label="Mangkuk adonan di atas timbangan digital"
                    >
                      {/* Pouring Scoop & Particles */}
                      {activePour && (
                        <g>
                          <motion.g
                            initial={{ rotate: -20, x: -24, y: -10 }}
                            animate={{ rotate: 38, x: 0, y: 4 }}
                            transition={{ duration: 0.36 }}
                            style={{ originX: '108px', originY: '36px' }}
                          >
                            <rect
                              x="78"
                              y="18"
                              width="38"
                              height="24"
                              rx="6"
                              fill="#FFE7B8"
                              stroke="#9C6644"
                              strokeWidth="2.5"
                            />
                            <line
                              x1="56"
                              y1="30"
                              x2="78"
                              y2="30"
                              stroke="#9C6644"
                              strokeWidth="5"
                              strokeLinecap="round"
                            />
                          </motion.g>
                          {[0, 1, 2, 3, 4, 5].map((idx) => (
                            <motion.circle
                              key={`${activePour.key}-${idx}`}
                              cx={118 + (idx % 3) * 11}
                              initial={{ cy: 38 + idx * 3, opacity: 1, r: 4.5 }}
                              animate={{
                                cy: batterTopY + 10,
                                opacity: [1, 1, 0.15],
                                r: [4.5, 5.5, 3],
                              }}
                              transition={{ duration: 0.38, delay: idx * 0.03 }}
                              fill={activePour.color}
                              stroke="#B89B82"
                              strokeWidth="0.9"
                            />
                          ))}
                          <motion.ellipse
                            cx="134"
                            cy={batterTopY + 8}
                            initial={{ rx: 6, ry: 3, opacity: 0.85 }}
                            animate={{ rx: 28, ry: 10, opacity: 0 }}
                            transition={{ duration: 0.42 }}
                            fill={activePour.color}
                          />
                        </g>
                      )}

                      <defs>
                        <clipPath id="c6BowlClip">
                          <path d="M 60 98 L 220 98 C 216 158 182 178 140 178 C 98 178 64 158 60 98 Z" />
                        </clipPath>
                      </defs>

                      {/* Bowl Interior & Dual-Layer Ratio Fill */}
                      <g clipPath="url(#c6BowlClip)">
                        <rect x="55" y="92" width="170" height="90" fill="#FFFDF8" />
                        {totalPoured > 0 && (
                          <motion.g
                            key={`c6-fill-${totalPoured}-${stirCount}`}
                            animate={{
                              scaleX: activePour || (stirCount > 0 && !isMixed) ? [1, 1.04, 0.97, 1] : 1,
                              scaleY: activePour || (stirCount > 0 && !isMixed) ? [1, 0.95, 1.03, 1] : 1,
                            }}
                            transition={{ duration: 0.28 }}
                            style={{ originX: '140px', originY: '150px' }}
                          >
                            {isMixed ? (
                              <path
                                d={`M 55 ${batterTopY + 10} Q 100 ${batterTopY} 140 ${batterTopY + 8} T 225 ${batterTopY + 10} L 225 186 L 55 186 Z`}
                                fill="#F4C765"
                              />
                            ) : (
                              <>
                                {/* Base layer: Ingredient A */}
                                {pouredA > 0 && (
                                  <rect
                                    x="55"
                                    y={batterTopY + Math.round((pouredB / Math.max(1, totalPoured)) * (182 - batterTopY))}
                                    width="170"
                                    height="100"
                                    fill={ingredientAColor === '#FFFFFF' ? '#F6EFE2' : ingredientAColor}
                                  />
                                )}
                                {/* Top layer: Ingredient B */}
                                {pouredB > 0 && (
                                  <path
                                    d={`M 55 ${batterTopY + 10} Q 100 ${batterTopY} 140 ${batterTopY + 8} T 225 ${batterTopY + 10} L 225 ${
                                      batterTopY + Math.round((pouredB / Math.max(1, totalPoured)) * (182 - batterTopY)) + 2
                                    } L 55 ${
                                      batterTopY + Math.round((pouredB / Math.max(1, totalPoured)) * (182 - batterTopY)) + 2
                                    } Z`}
                                    fill={ingredientBColor}
                                  />
                                )}
                              </>
                            )}
                            {stirCount > 0 && (
                              <path
                                d={`M 88 ${batterTopY + 24} Q 140 ${batterTopY + 38} 192 ${batterTopY + 24}`}
                                fill="none"
                                stroke={isMixed ? '#FFF4CC' : '#D98E32'}
                                strokeWidth="3"
                                strokeLinecap="round"
                              />
                            )}
                          </motion.g>
                        )}
                      </g>

                      {/* Whisk / Spatula */}
                      <motion.g
                        key={`c6-whisk-${stirCount}`}
                        animate={
                          stirCount > 0 && !isMixed
                            ? { rotate: stirCount % 2 === 1 ? [-12, 14, 0] : [12, -14, 0] }
                            : { rotate: 0 }
                        }
                        transition={{ duration: 0.38 }}
                        style={{ originX: '148px', originY: '42px' }}
                      >
                        <line
                          x1="152"
                          y1="38"
                          x2="140"
                          y2="128"
                          stroke="#8E593B"
                          strokeWidth="7"
                          strokeLinecap="round"
                        />
                        <ellipse
                          cx="140"
                          cy="132"
                          rx="11"
                          ry="6"
                          fill="#F3D6B3"
                          fillOpacity="0.7"
                          stroke="#8E593B"
                          strokeWidth="2.5"
                        />
                      </motion.g>

                      {/* Bowl Outline */}
                      <path
                        d="M 56 98 L 224 98 C 220 162 186 182 140 182 C 94 182 60 162 56 98 Z"
                        fill="none"
                        stroke="#6B526B"
                        strokeWidth="4"
                      />
                      <ellipse
                        cx="140"
                        cy="98"
                        rx="84"
                        ry="10"
                        fill="#FFE7B8"
                        fillOpacity="0.25"
                        stroke="#6B526B"
                        strokeWidth="3.5"
                      />

                      {/* Digital Kitchen Scale Under Bowl */}
                      <rect x="68" y="182" width="144" height="8" rx="4" fill="#D5C8BC" />
                      <rect
                        x="54"
                        y="190"
                        width="172"
                        height="32"
                        rx="10"
                        fill="#4A354A"
                      />
                      <rect x="86" y="196" width="108" height="20" rx="5" fill="#1D3B32" />
                      <text
                        x="140"
                        y="210"
                        textAnchor="middle"
                        fontSize="12"
                        fontWeight="800"
                        fontFamily="IBM Plex Mono, monospace"
                        fill={aReady && bReady ? '#86EFAC' : '#FDE68A'}
                      >
                        {totalPoured} {ingredientAUnit}
                      </text>
                    </svg>
                  </div>

                  {/* Right Graduated Measuring Beaker */}
                  <div className="flex flex-col items-center sm:col-span-2">
                    <div className="relative h-36 w-12 overflow-hidden rounded-b-xl border-2 border-[#6B526B] bg-[#FFFDF9]">
                      {/* Target line */}
                      <div
                        className="absolute inset-x-0 z-10 border-t-2 border-dashed border-[#1D5B47]"
                        style={{ bottom: '85%' }}
                        title="Garis target takaran"
                      />
                      <motion.div
                        animate={{ scaleY: Math.min(1, fillPercent / 100) }}
                        transition={{ type: 'spring', stiffness: 210, damping: 24 }}
                        style={{ originY: 1 }}
                        className="absolute inset-x-0 bottom-0 h-[85%] bg-[#F4C765]"
                      />
                      <div className="pointer-events-none absolute inset-y-2 left-0 flex flex-col justify-between">
                        {[0, 1, 2, 3, 4].map((t) => (
                          <span key={t} className="block h-0.5 w-3 bg-[#6B526B]/60" />
                        ))}
                      </div>
                    </div>
                    <p className="mt-1.5 text-center font-mono text-[11px] font-bold text-[#4A354A] tabular-nums">
                      {fillPercent}%
                    </p>
                  </div>
                </div>

                {/* Live Pour Progress Gauges for A & B */}
                <div className="mt-3 grid gap-2.5 border-t border-[#F0E2D6] pt-3 sm:grid-cols-2">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-extrabold">
                      <span className="truncate text-[#872924]">{ingredientAName}</span>
                      <span className="math-expr text-[#4A354A] tabular-nums">
                        {scaledA > 0
                          ? `${pouredA} / ${scaledA} ${ingredientAUnit}${aReady ? ' ✓' : ''}`
                          : 'Belum diatur'}
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F5E6E4]">
                      <motion.div
                        animate={{ scaleX: scaledA > 0 ? Math.min(1, pouredA / scaledA) : 0 }}
                        style={{ originX: 0 }}
                        className={`h-full w-full ${aReady ? 'bg-[#1D5B47]' : 'bg-[#F28B82]'}`}
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-extrabold">
                      <span className="truncate text-[#6B4A14]">{ingredientBName}</span>
                      <span className="math-expr text-[#4A354A] tabular-nums">
                        {scaledB > 0
                          ? `${pouredB} / ${scaledB} ${ingredientBUnit}${bReady ? ' ✓' : ''}`
                          : 'Belum diatur'}
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F5EEDB]">
                      <motion.div
                        animate={{ scaleX: scaledB > 0 ? Math.min(1, pouredB / scaledB) : 0 }}
                        style={{ originX: 0 }}
                        className={`h-full w-full ${bReady ? 'bg-[#1D5B47]' : 'bg-[#E5A93B]'}`}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Pour & Stir Action Buttons */}
              <div className="grid gap-2.5 sm:grid-cols-3">
                <button
                  type="button"
                  disabled={isAutoPouring || scaledA <= 0}
                  onClick={() => triggerPour('A')}
                  className={`kawaii-btn px-3.5 py-3 text-xs text-white disabled:opacity-50 ${
                    scaledA > 0 && pouredA < scaledA
                      ? 'btn-cta-beacon bg-[#D96860] hover:bg-[#C4554D]'
                      : 'bg-[#D96860]/85'
                  }`}
                >
                  {scaledA > 0
                    ? `+ Tuang ${ingredientAName} (+${scoopA} ${ingredientAUnit})`
                    : `+ Tuang ${ingredientAName}`}
                </button>
                <button
                  type="button"
                  disabled={isAutoPouring || scaledB <= 0}
                  onClick={() => triggerPour('B')}
                  className={`kawaii-btn px-3.5 py-3 text-xs text-[#4A354A] disabled:opacity-50 ${
                    scaledB > 0 && pouredA >= scaledA && pouredB < scaledB
                      ? 'btn-cta-beacon bg-[#FFD166] hover:bg-[#F5C142]'
                      : 'bg-[#FFE7B8] hover:bg-[#FFD98A]'
                  }`}
                >
                  {scaledB > 0
                    ? `+ Tuang ${ingredientBName} (+${scoopB} ${ingredientBUnit})`
                    : `+ Tuang ${ingredientBName}`}
                </button>
                <button
                  type="button"
                  disabled={totalPoured === 0 || isAutoPouring}
                  onClick={handleStir}
                  className={`kawaii-btn px-3.5 py-3 text-xs disabled:opacity-45 ${
                    isMixed
                      ? 'bg-[#CDEFE3] text-[#1D5B47]'
                      : aReady && bReady
                        ? 'btn-cta-beacon bg-[#1D5B47] text-white'
                        : 'bg-[#1D5B47]/85 text-white'
                  }`}
                >
                  {isMixed ? '✓ Kling! Sudah Tercampur' : `Aduk Adonan (${stirCount}/4)`}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <button
                  type="button"
                  disabled={isAutoPouring || !isRecipeNumbersComplete}
                  onClick={handleAutoPourToTarget}
                  className="inline-flex items-center gap-1.5 font-extrabold text-[#1D5B47] underline-offset-2 hover:underline disabled:opacity-50"
                >
                  <Play className="h-3.5 w-3.5" />
                  Simulasi Tuang Pas Sesuai Target
                </button>
                <button
                  type="button"
                  disabled={isAutoPouring}
                  onClick={() => {
                    clearScheduledTimers();
                    setPouredA(0);
                    setPouredB(0);
                    setStirCount(0);
                    setActivePour(null);
                  }}
                  className="inline-flex items-center gap-1 font-bold text-[#7A617A] hover:text-[#4A354A]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Kosongkan Mangkuk
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => goToStep(1)}
              className="kawaii-btn inline-flex items-center gap-1.5 border-2 border-[#E6D4C3] bg-white px-5 py-2.5 text-sm text-[#4A354A]"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali
            </button>
            <button
              type="button"
              onClick={() => goToStep(3)}
              className={`kawaii-btn inline-flex items-center gap-2 bg-[#1D5B47] px-6 py-3 text-sm text-white hover:bg-[#164737] ${
                kitchenReady ? 'btn-cta-beacon' : ''
              }`}
            >
              Lanjut: Ukur Skala Peta & Ongkir
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* STEP 3: INTERACTIVE MAP RULER (SCALE -> ONLINE SHIPPING) + COST   */}
      {/* ================================================================= */}
      {step === 3 && (
        <div className="space-y-5">
          <div className="grid gap-5 lg:grid-cols-12">
            {/* LEFT: Interactive Map Scale Ruler connected to RasioShop Shipping */}
            <div className="space-y-4 rounded-2xl border-2 border-[#DCEBFF] bg-[#F5F9FF] p-4 sm:p-5 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 font-display text-base font-extrabold text-[#2C4770]">
                  <Ruler className="h-4 w-4" />
                  Ukur Jarak Peta untuk Ongkir Toko Online
                </p>
                <span className="math-expr text-xs text-[#2C4770]">
                  Skala 1 : {mapScaleDenominator.toLocaleString('id-ID')}
                </span>
              </div>

              <p className="text-xs font-semibold text-[#3C5882]">
                Sebelum buka toko di <strong>RasioShop</strong>, ukur jarak dari gudangmu di{' '}
                <strong>Bojonegoro</strong> ke kota pembeli (
                <strong>{shortCityName(originCity)}</strong>) agar ongkos kirim otomatis akurat!
              </p>

              {/* Animated Map + Physical Extending Ruler */}
              <div className="relative overflow-hidden rounded-2xl border-2 border-[#C7DFF8] bg-white">
                <img
                  src="/dapur-rasio/src/assets/images/peta_kuliner_jatim_banner_1796876807773.jpg"
                  alt="Latar peta perjalanan Jawa Timur"
                  referrerPolicy="no-referrer"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
                />
                <div className="relative p-3">
                  <svg
                    viewBox="0 0 390 155"
                    className="w-full"
                    role="img"
                    aria-label="Penggaris interaktif mengukur jarak dari Bojonegoro ke kota pembeli"
                  >
                    {/* Base curved route */}
                    <path
                      d="M 48 92 Q 195 24 342 92"
                      fill="none"
                      stroke="#CBDFF7"
                      strokeWidth="7"
                      strokeLinecap="round"
                    />
                    {/* Active measured route */}
                    <motion.path
                      d="M 48 92 Q 195 24 342 92"
                      fill="none"
                      stroke="#2C4770"
                      strokeWidth="4"
                      strokeDasharray="7 5"
                      animate={{ pathLength: Math.max(0.02, rulerFillRatio) }}
                      transition={{ duration: 0.2 }}
                    />

                    {/* Origin Pin: Bojonegoro */}
                    <circle cx="48" cy="92" r="10" fill="#D96860" stroke="#FFFFFF" strokeWidth="3" />
                    <text
                      x="48"
                      y="74"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="800"
                      fill="#4A354A"
                    >
                      Toko: Bojonegoro
                    </text>

                    {/* Destination Pin */}
                    <circle cx="342" cy="92" r="10" fill="#1D5B47" stroke="#FFFFFF" strokeWidth="3" />
                    <text
                      x="342"
                      y="74"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="800"
                      fill="#1D5B47"
                    >
                      Pembeli: {shortCityName(originCity)}
                    </text>

                    {/* Moving Courier Truck */}
                    <motion.g
                      animate={{ x: truckX, y: truckY }}
                      transition={{ type: 'spring', stiffness: 160, damping: 20 }}
                    >
                      <g transform="translate(-14, -22)">
                        <rect x="0" y="6" width="22" height="13" rx="3" fill="#C9361A" />
                        <path d="M 22 9 L 29 9 L 32 14 L 32 19 L 22 19 Z" fill="#F28B82" />
                        <circle cx="7" cy="20" r="3" fill="#4A354A" />
                        <circle cx="25" cy="20" r="3" fill="#4A354A" />
                        <text x="11" y="15.5" textAnchor="middle" fontSize="7" fontWeight="800" fill="#FFFFFF">
                          RS
                        </text>
                      </g>
                    </motion.g>

                    {/* Physical Yellow Wooden Ruler Bar */}
                    <g transform="translate(48, 112)">
                      <rect
                        x="0"
                        y="0"
                        width="294"
                        height="26"
                        rx="5"
                        fill="#FFF4D2"
                        stroke="#D4A146"
                        strokeWidth="2"
                      />
                      {/* Highlighted measured portion */}
                      <motion.rect
                        x="0"
                        y="0"
                        width="294"
                        height="26"
                        rx="5"
                        fill="#FFD166"
                        animate={{ scaleX: Math.max(0.02, rulerFillRatio) }}
                        transition={{ duration: 0.16 }}
                        style={{ originX: 0 }}
                      />
                      {/* Ruler Tick Marks */}
                      {Array.from({ length: 11 }).map((_, idx) => {
                        const tx = (idx / 10) * 294;
                        const isMajor = idx % 2 === 0;
                        const labelVal = +((mapDistanceCm * idx) / 10).toFixed(0);
                        return (
                          <g key={idx}>
                            <line
                              x1={tx}
                              y1="0"
                              x2={tx}
                              y2={isMajor ? 11 : 6}
                              stroke="#6B4A14"
                              strokeWidth={isMajor ? 1.5 : 1}
                            />
                            {isMajor && (
                              <text
                                x={tx}
                                y="21"
                                textAnchor="middle"
                                fontSize="8"
                                fontWeight="800"
                                fill="#6B4A14"
                              >
                                {labelVal}
                              </text>
                            )}
                          </g>
                        );
                      })}
                    </g>

                    {/* Magnifier Readout Pill */}
                    <rect
                      x="118"
                      y="10"
                      width="154"
                      height="24"
                      rx="12"
                      fill="#2C4770"
                    />
                    <text
                      x="195"
                      y="25.5"
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="800"
                      fontFamily="IBM Plex Mono, monospace"
                      fill="#FFFFFF"
                    >
                      {displayedCm.toFixed(1)} cm = {liveMeasuredKm} km
                    </text>
                  </svg>
                </div>
              </div>

              {/* Interactive Ruler Slider & Measure CTA */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-[#2C4770]">
                  <label htmlFor="c6-ruler-slider">
                    Geser penggaris: <span className="math-expr tabular-nums">{displayedCm.toFixed(1)} cm</span>
                  </label>
                  <button
                    type="button"
                    disabled={isMeasuringRuler}
                    onClick={handleAnimateRulerMeasure}
                    className={`kawaii-btn inline-flex items-center gap-1.5 bg-[#2C4770] px-4 py-2 text-xs text-white hover:bg-[#1E3354] disabled:opacity-50 ${
                      !rulerMeasured ? 'btn-cta-beacon' : ''
                    }`}
                  >
                    <Ruler className="h-3.5 w-3.5" />
                    {isMeasuringRuler ? 'Mengukur...' : 'Tarik Penggaris & Ukur'}
                  </button>
                </div>
                <input
                  id="c6-ruler-slider"
                  type="range"
                  min={1}
                  max={maxRulerCm}
                  step={0.1}
                  value={displayedCm || 1}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setMapDistanceCm(val);
                    setRulerCm(val);
                    setRulerMeasured(true);
                  }}
                  className="h-2.5 w-full cursor-pointer accent-[#2C4770]"
                />
              </div>

              {/* Scale Preset Switcher + Numeric Inputs */}
              <div className="flex flex-wrap gap-1.5">
                {SCALE_PRESETS.map((sp) => (
                  <button
                    key={sp.value}
                    type="button"
                    onClick={() => handleScaleChange(sp.value)}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors ${
                      mapScaleDenominator === sp.value
                        ? 'border-[#2C4770] bg-[#2C4770] text-white'
                        : 'border-[#C7DFF8] bg-white text-[#2C4770] hover:bg-[#E8F1FC]'
                    }`}
                  >
                    {sp.label} ({sp.note})
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#2C4770]">
                    Penyebut Skala (1 : ...)
                  </label>
                  <input
                    type="number"
                    min={1000}
                    value={mapScaleDenominator}
                    onChange={(e) => setMapScaleDenominator(Math.max(1000, Number(e.target.value)))}
                    className="mt-1 w-full rounded-xl border-2 border-[#C7DFF8] bg-white px-3 py-2 text-sm font-bold tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#2C4770]">
                    Jarak di Peta (cm)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min={0.5}
                    value={mapDistanceCm}
                    onChange={(e) => {
                      const val = Math.max(0.5, Number(e.target.value));
                      setMapDistanceCm(val);
                      setRulerCm(val);
                      setRulerMeasured(true);
                    }}
                    className="mt-1 w-full rounded-xl border-2 border-[#C7DFF8] bg-white px-3 py-2 text-sm font-bold tabular-nums"
                  />
                </div>
              </div>

              {/* Conversion formula & Shipping Tier Selector */}
              <div className="space-y-2.5 rounded-xl bg-white p-3.5 text-xs">
                <p className="font-bold text-[#2C4770] tabular-nums">
                  Konversi: <span className="math-expr">{mapDistanceCm} cm × {kmPerCm} km/cm</span>{' '}
                  = <strong className="text-sm text-[#1D5B47]">{realKm} km</strong>{' '}
                  {qualifiesFreeShip && (
                    <span className="font-extrabold text-[#1D5B47]">· Masuk Zona Gratis Ongkir!</span>
                  )}
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'hemat', label: 'Hemat', eta: '2–3 hari', rp: shipHemat },
                      { id: 'reguler', label: 'Reguler', eta: '1–2 hari', rp: shipReguler },
                      { id: 'instan', label: 'Instan', eta: 'Besok', rp: shipInstan },
                    ] as const
                  ).map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTier(tier.id)}
                      className={`rounded-xl border-2 p-2 text-left transition-colors ${
                        selectedTier === tier.id
                          ? 'border-[#C9361A] bg-[#FFF2EF] text-[#9A2510]'
                          : 'border-[#E6D4C3] bg-[#FFFDF9] text-[#4A354A]'
                      }`}
                    >
                      <p className="font-display text-xs font-extrabold">{tier.label}</p>
                      <p className="font-mono text-xs font-bold tabular-nums">
                        Rp{tier.rp.toLocaleString('id-ID')}
                      </p>
                      <p className="text-[10px] font-semibold opacity-75">{tier.eta}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT: Supplier Unit Rate & Online Profit Margin */}
            <div className="space-y-4 rounded-2xl border-2 border-[#D4E9E1] bg-[#F2FBF7] p-4 sm:p-5 lg:col-span-5">
              <p className="flex items-center gap-1.5 font-display text-base font-extrabold text-[#1D5B47]">
                <Scale className="h-4 w-4" />
                Laju Satuan Pemasok & Untung Jualan
              </p>
              <p className="text-xs font-semibold text-[#2B5A49]">
                Makin murah harga per 1 gram dari pemasok, makin besar keuntungan setiap porsi yang
                laku di toko online-mu!
              </p>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-[#1D5B47]">Nama Pemasok</label>
                  <input
                    type="text"
                    value={supplierName}
                    onChange={(e) => setSupplierName(e.target.value)}
                    className="mt-1 w-full rounded-xl border-2 border-[#9AD8C2] bg-white px-3 py-2 text-sm font-bold"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#1D5B47]">Berat (gram)</label>
                    <input
                      type="number"
                      min={1}
                      value={packWeightGram}
                      onChange={(e) => setPackWeightGram(Math.max(1, Number(e.target.value)))}
                      className="mt-1 w-full rounded-xl border-2 border-[#9AD8C2] bg-white px-3 py-2 text-sm font-bold tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#1D5B47]">Harga (Rp)</label>
                    <input
                      type="number"
                      min={100}
                      step={500}
                      value={packPriceRp}
                      onChange={(e) => setPackPriceRp(Math.max(100, Number(e.target.value)))}
                      className="mt-1 w-full rounded-xl border-2 border-[#9AD8C2] bg-white px-3 py-2 text-sm font-bold tabular-nums"
                    />
                  </div>
                </div>
              </div>

              {/* Unit Rate Comparison Gauge */}
              <div className="space-y-2 rounded-xl bg-white p-3.5">
                <div className="flex items-center justify-between text-xs font-extrabold">
                  <span className="truncate text-[#1D5B47]">{supplierName || 'Pemasokmu'}</span>
                  <span className="math-expr text-[#1D5B47] tabular-nums">
                    Rp{unitPriceRpPerGram.toLocaleString('id-ID')} / gram
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-[#E8F4EF]">
                  <motion.div
                    animate={{
                      scaleX: Math.min(1, unitPriceRpPerGram / 80),
                    }}
                    style={{ originX: 0 }}
                    className={`h-full w-full ${
                      isCheaperThanMarket ? 'bg-[#1D5B47]' : 'bg-[#D96860]'
                    }`}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] font-bold text-[#6B526B]">
                  <span>Rata-rata pasar: Rp60/g</span>
                  <span className={isCheaperThanMarket ? 'text-[#1D5B47]' : 'text-[#872924]'}>
                    {isCheaperThanMarket
                      ? `Hemat Rp${(competitorRpPerGram - unitPriceRpPerGram).toFixed(0)}/g ✓`
                      : 'Cari < Rp60/g agar lebih hemat'}
                  </span>
                </div>
              </div>

              {/* Profit Estimator linked to Online Shop */}
              <div className="space-y-2 rounded-xl border border-[#BBE7D8] bg-white p-3.5 text-xs">
                <div className="flex items-center justify-between font-bold text-[#4A354A]">
                  <span>Harga jual di RasioShop</span>
                  <span className="math-expr tabular-nums">
                    Rp{sellingPriceRp.toLocaleString('id-ID')} / porsi
                  </span>
                </div>
                <div className="flex items-center justify-between font-semibold text-[#6B526B]">
                  <span>Perkiraan modal bahan</span>
                  <span className="math-expr tabular-nums">
                    Rp{estimatedCostPerPortion.toLocaleString('id-ID')} / porsi
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-[#E8F4EF] pt-2 font-extrabold text-[#1D5B47]">
                  <span>Estimasi untung bersih</span>
                  <span className="math-expr text-sm tabular-nums">
                    +Rp{profitPerPortion.toLocaleString('id-ID')} / porsi
                  </span>
                </div>
                <p className="text-[11px] font-semibold text-[#2B5A49] tabular-nums">
                  {targetPortions > 0 ? (
                    <>
                      Jika seluruh <strong>{targetPortions} porsi</strong> habis terjual, potensi
                      untungmu mencapai{' '}
                      <strong>Rp{(targetPortions * profitPerPortion).toLocaleString('id-ID')}</strong>!
                    </>
                  ) : (
                    <>
                      Isi <strong>Target Pesanan</strong> di Langkah 2 untuk melihat potensi total
                      untungmu.
                    </>
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => goToStep(2)}
              className="kawaii-btn inline-flex items-center gap-1.5 border-2 border-[#E6D4C3] bg-white px-5 py-2.5 text-sm text-[#4A354A]"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Dapur
            </button>
            <button
              type="button"
              onClick={() => goToStep(4)}
              className={`kawaii-btn inline-flex items-center gap-2 bg-[#C9361A] px-6 py-3 text-sm text-white hover:bg-[#A82A12] ${
                rulerMeasured ? 'btn-cta-beacon' : ''
              }`}
            >
              Lanjut: Pasarkan di RasioShop
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* STEP 4: MATHEMATICAL REASONING & VIRAL RASIOSHOP LAUNCH           */}
      {/* ================================================================= */}
      {step === 4 && (
        <form onSubmit={handleLaunchAndSubmit} className="space-y-6">
          <div className="grid items-start gap-6 lg:grid-cols-12">
            {/* LEFT: Live RasioShop Storefront Mockup (Shopee-inspired) */}
            <div ref={shopFrameRef} className="relative scroll-mt-4 lg:col-span-7">
              {/* Confetti / Order Explosion Burst */}
              <div className="pointer-events-none absolute top-28 left-1/2 z-30">
                <AnimatePresence>
                  {(launchPhase === 'exploding' || launchPhase === 'soldout') &&
                    !prefersReducedMotion &&
                    CONFETTI_BURST.map((item, idx) => (
                      <motion.span
                        key={`${burstKey}-${idx}`}
                        initial={{ x: 0, y: 0, opacity: 1, scale: 0.4, rotate: 0 }}
                        animate={{
                          x: item.x,
                          y: item.y,
                          opacity: [1, 1, 0],
                          scale: [0.5, 1.35, 0.9],
                          rotate: item.rot,
                        }}
                        transition={{ duration: 0.95, delay: item.delay, ease: 'easeOut' }}
                        className="absolute text-2xl"
                        aria-hidden="true"
                      >
                        {item.icon}
                      </motion.span>
                    ))}
                </AnimatePresence>
              </div>

              <div className="overflow-hidden rounded-[26px] border-2 border-[#C9361A]/35 bg-[#FFFDFB] shadow-md">
                {/* Marketplace Top App Bar */}
                <div className="flex items-center justify-between gap-2 bg-[#C9361A] px-4 py-3 text-white">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="h-5 w-5 shrink-0" />
                    <span className="font-display text-base font-extrabold tracking-tight">
                      RasioShop
                    </span>
                    <span className="text-xs font-semibold text-white/85">· Toko Online</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-extrabold tabular-nums">
                    {launchPhase === 'exploding' ? (
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#FFD166] px-2 py-0.5 text-[#4A354A]">
                        <Flame className="h-3.5 w-3.5 text-[#C9361A]" />
                        ORDER MELEDAK!
                      </span>
                    ) : launchPhase === 'soldout' ? (
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#CDEFE3] px-2 py-0.5 text-[#1D5B47]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        LARIS LUDES!
                      </span>
                    ) : (
                      <span>Siap Tayang</span>
                    )}
                  </div>
                </div>

                {/* Seller Profile Strip */}
                <div className="flex items-center justify-between gap-3 border-b border-[#F2E4DC] bg-white px-4 py-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <motion.img
                      animate={
                        launchPhase === 'exploding'
                          ? { scale: [1, 1.12, 1], rotate: [-4, 4, 0] }
                          : { scale: 1 }
                      }
                      transition={{ duration: 0.4 }}
                      key={`seller-${soldCount}`}
                      src={studentImg}
                      alt={shopName}
                      referrerPolicy="no-referrer"
                      className="h-12 w-12 shrink-0 rounded-full border-2 border-[#C9361A] object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-extrabold text-[#4A354A]">
                        {shopName}
                      </p>
                      <p className="text-[11px] font-semibold text-[#7A617A] tabular-nums">
                        Kab. Bojonegoro · Star+ · {followersCount} Pengikut
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="inline-flex items-center gap-0.5 text-xs font-extrabold text-[#B97B16]">
                      <Star className="h-3.5 w-3.5 fill-[#F5B841] text-[#F5B841]" />
                      5.0
                    </p>
                    <p className="text-[10px] font-bold text-[#7A617A]">
                      {launchPhase === 'idle' ? 'Baru buka' : 'Terlaris #1'}
                    </p>
                  </div>
                </div>

                {/* Product Showcase */}
                <div className="grid gap-4 p-4 sm:grid-cols-12">
                  <div className="relative overflow-hidden rounded-2xl bg-[#FFF9EC] sm:col-span-5">
                    <img
                      src={previewImg}
                      alt={dishName}
                      referrerPolicy="no-referrer"
                      className="h-44 w-full object-cover"
                    />
                    {launchPhase === 'soldout' && (
                      <motion.div
                        initial={{ scale: 1.5, opacity: 0, rotate: -12 }}
                        animate={{ scale: 1, opacity: 1, rotate: -10 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                        className="absolute inset-0 flex items-center justify-center bg-black/45"
                      >
                        <span className="rounded-xl border-2 border-white bg-[#C9361A] px-4 py-1.5 font-display text-lg font-extrabold tracking-wide text-white shadow-lg">
                          HABIS TERJUAL!
                        </span>
                      </motion.div>
                    )}
                  </div>

                  <div className="flex flex-col justify-between space-y-2.5 sm:col-span-7">
                    <div>
                      <p className="text-[11px] font-extrabold text-[#C9361A]">
                        Promo Launching ·{' '}
                        {hasBothAmounts ? `Rasio ${simpleA}:${simpleB}` : 'Rasio belum diisi'}
                        {qualifiesFreeShip ? ' · Gratis Ongkir' : ''}
                      </p>
                      <h4 className="mt-0.5 font-display text-lg font-extrabold leading-snug text-[#4A354A]">
                        {dishName}
                      </h4>
                      <p className="mt-1 font-display text-2xl font-extrabold text-[#C9361A] tabular-nums">
                        Rp{sellingPriceRp.toLocaleString('id-ID')}
                        <span className="text-xs font-bold text-[#7A617A]"> / porsi</span>
                      </p>
                    </div>

                    {/* Shipping info powered by the student's map scale measurement */}
                    <div className="flex items-start gap-2 rounded-xl bg-[#F5F9FF] px-3 py-2 text-[11px] font-semibold text-[#2C4770]">
                      <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#2C4770]" />
                      <div className="tabular-nums">
                        <p className="font-extrabold">
                          Kirim ke {shortCityName(originCity)} ({realKm} km · skala peta)
                        </p>
                        <p>
                          {qualifiesFreeShip ? (
                            <>
                              Ongkir {selectedTier}:{' '}
                              <span className="line-through opacity-60">
                                Rp{activeShipRp.toLocaleString('id-ID')}
                              </span>{' '}
                              <strong className="text-[#1D5B47]">Rp0 (Gratis!)</strong>
                            </>
                          ) : (
                            <>
                              Ongkir {selectedTier}:{' '}
                              <strong>Rp{activeShipRp.toLocaleString('id-ID')}</strong> (gratis min.
                              5 porsi)
                            </>
                          )}
                        </p>
                      </div>
                    </div>

                    {/* Live Stock & Sold Bar */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-extrabold tabular-nums">
                        <span className="text-[#C9361A]">
                          {targetPortions > 0
                            ? `Terjual ${soldCount} / ${targetPortions} porsi`
                            : 'Target porsi belum diisi'}
                        </span>
                        <span className="text-[#6B526B]">
                          Stok: {targetPortions > 0 ? Math.max(0, targetPortions - soldCount) : '—'}
                        </span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full bg-[#FDE4DF]">
                        <motion.div
                          animate={{
                            scaleX: targetPortions > 0 ? Math.min(1, soldCount / targetPortions) : 0,
                          }}
                          transition={{ type: 'spring', stiffness: 180, damping: 22 }}
                          style={{ originX: 0 }}
                          className="h-full w-full bg-[#C9361A]"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Live Seller Revenue Strip */}
                <div className="grid grid-cols-3 divide-x divide-[#F2E4DC] border-t border-[#F2E4DC] bg-[#FFF8F6] text-center">
                  <div className="p-3">
                    <p className="text-[10px] font-bold text-[#7A617A]">Terjual</p>
                    <motion.p
                      key={`kpi-sold-${soldCount}`}
                      initial={{ scale: 1.18 }}
                      animate={{ scale: 1 }}
                      className="font-display text-lg font-extrabold text-[#C9361A] tabular-nums"
                    >
                      {soldCount}
                    </motion.p>
                  </div>
                  <div className="p-3">
                    <p className="text-[10px] font-bold text-[#7A617A]">Total Omzet</p>
                    <motion.p
                      key={`kpi-rev-${totalRevenue}`}
                      initial={{ scale: 1.12 }}
                      animate={{ scale: 1 }}
                      className="font-display text-sm font-extrabold text-[#4A354A] tabular-nums sm:text-base"
                    >
                      Rp{totalRevenue.toLocaleString('id-ID')}
                    </motion.p>
                  </div>
                  <div className="p-3">
                    <p className="text-[10px] font-bold text-[#7A617A]">Estimasi Untung</p>
                    <motion.p
                      key={`kpi-prof-${totalProfit}`}
                      initial={{ scale: 1.12 }}
                      animate={{ scale: 1 }}
                      className="font-display text-sm font-extrabold text-[#1D5B47] tabular-nums sm:text-base"
                    >
                      +Rp{totalProfit.toLocaleString('id-ID')}
                    </motion.p>
                  </div>
                </div>

                {/* Live Incoming Order Notifications Feed */}
                <div className="space-y-2 border-t border-[#F2E4DC] bg-white p-4">
                  <div className="flex items-center justify-between">
                    <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#4A354A]">
                      <BellRing className="h-3.5 w-3.5 text-[#C9361A]" />
                      Notifikasi Pesanan Masuk
                    </p>
                    {launchPhase === 'soldout' && (
                      <button
                        type="button"
                        onClick={runViralSalesAnimation}
                        className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#C9361A] hover:underline"
                      >
                        <RotateCcw className="h-3 w-3" />
                        Putar Ulang
                      </button>
                    )}
                  </div>

                  {orderToasts.length === 0 ? (
                    <p className="py-3 text-center text-xs font-semibold text-[#8A7A8A]">
                      {launchPhase === 'soldout'
                        ? `Semua ${targetPortions} porsi sudah terjual habis ke pembeli Jawa Timur!`
                        : 'Tekan tombol "Posting & Mulai Jualan" di samping untuk melihat pesanan masuk!'}
                    </p>
                  ) : (
                    <div className="space-y-1.5">
                      <AnimatePresence initial={false}>
                        {orderToasts.map((o) => (
                          <motion.div
                            key={o.id}
                            initial={{ opacity: 0, x: -18, scale: 0.96 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: 18 }}
                            transition={{ duration: 0.24 }}
                            className="flex items-center justify-between gap-2 rounded-xl border border-[#F6D6CE] bg-[#FFF8F6] px-3 py-2 text-xs"
                          >
                            <div className="flex min-w-0 items-center gap-2">
                              <Package className="h-4 w-4 shrink-0 text-[#C9361A]" />
                              <div className="min-w-0">
                                <p className="truncate font-extrabold text-[#4A354A]">
                                  {o.buyerName} beli {o.qty} porsi
                                </p>
                                <p className="flex items-center gap-1 text-[10px] font-semibold text-[#6B526B] tabular-nums">
                                  <MapPin className="h-3 w-3 text-[#1D5B47]" />
                                  {o.city} ({o.distanceKm} km) ·{' '}
                                  {o.isFreeShip
                                    ? 'Gratis Ongkir'
                                    : `Ongkir Rp${o.shippingRp.toLocaleString('id-ID')}`}
                                </p>
                              </div>
                            </div>
                            <span className="shrink-0 font-mono text-xs font-extrabold text-[#1D5B47] tabular-nums">
                              +Rp{o.subtotalRp.toLocaleString('id-ID')}
                            </span>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  )}

                  {launchPhase === 'soldout' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-2 rounded-xl border border-[#9AD8C2] bg-[#F2FBF7] px-3.5 py-2.5 text-xs font-semibold text-[#1D5B47]"
                    >
                      <p className="font-extrabold">★★★★★ Ulasan Pembeli ({shortCityName(originCity)})</p>
                      <p className="mt-0.5">
                        “Enak banget {dishName} buatan {shopName}! Rasanya pas banget karena rasio{' '}
                        {simpleA}:{simpleB}-nya terjaga, pengiriman {realKm} km sampai dengan cepat
                        dan aman!”
                      </p>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT: Recap, Reasoning & Launch CTA */}
            <div className="space-y-4 lg:col-span-5">
              {/* Compact Math Recap */}
              <div className="space-y-2 rounded-2xl border-2 border-[#EFE2D3] bg-[#FFF9EC] p-4 text-xs">
                <p className="font-display text-sm font-extrabold text-[#4A354A]">
                  Ringkasan Hitungan Proyekmu
                </p>
                <div className="flex items-center justify-between font-semibold text-[#5D455D]">
                  <span>Rasio & Skala Porsi</span>
                  <span className="math-expr font-bold text-[#4A354A] tabular-nums">
                    {isRecipeNumbersComplete ? `${simpleA}:${simpleB} (${scaleFactor}×)` : 'Belum diisi'}
                  </span>
                </div>
                <div className="flex items-center justify-between font-semibold text-[#5D455D]">
                  <span>Total Takaran</span>
                  <span className="math-expr font-bold text-[#4A354A] tabular-nums">
                    {isRecipeNumbersComplete ? `${scaledA} + ${scaledB} ${ingredientAUnit}` : '—'}
                  </span>
                </div>
                <div className="flex items-center justify-between font-semibold text-[#5D455D]">
                  <span>Jarak Peta & Asli</span>
                  <span className="math-expr font-bold text-[#2C4770] tabular-nums">
                    {mapDistanceCm} cm = {realKm} km
                  </span>
                </div>
                <div className="flex items-center justify-between font-semibold text-[#5D455D]">
                  <span>Laju Harga Pemasok</span>
                  <span className="math-expr font-bold text-[#1D5B47] tabular-nums">
                    Rp{unitPriceRpPerGram.toLocaleString('id-ID')}/g
                  </span>
                </div>
              </div>

              {/* Reasoning Textarea */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="block text-sm font-extrabold text-[#4A354A]">
                    Alasan Matematis Rancanganmu
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      if (!isRecipeNumbersComplete) {
                        setFormError(
                          'Lengkapi Porsi Dasar, Target Pesanan, serta jumlah Bahan A dan Bahan B di Langkah 2 terlebih dahulu.'
                        );
                        return;
                      }
                      setFormError(null);
                      setExplanation(buildDraftExplanation());
                    }}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-[#4D3B73] hover:underline"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Susun Draf Otomatis
                  </button>
                </div>
                <textarea
                  rows={5}
                  value={explanation}
                  onChange={(e) => setExplanation(e.target.value)}
                  placeholder="Jelaskan rasio bahan, skala porsi, skala peta untuk ongkir, dan harga satuan pemasokmu..."
                  className="w-full rounded-2xl border-2 border-[#EFE2D3] bg-[#FFFDF9] p-3.5 text-xs leading-relaxed font-semibold text-[#4A354A] focus:border-[#C9361A] focus:outline-none sm:text-sm"
                />
              </div>

              {formError && (
                <div className="space-y-2 rounded-2xl border-2 border-[#F28B82] bg-[#FFF0F3] p-3.5 text-xs font-bold text-[#872924]">
                  <p>{formError}</p>
                  <button
                    type="button"
                    onClick={() => goToStep(2)}
                    className="inline-flex items-center gap-1 font-extrabold text-[#872924] underline underline-offset-2 hover:text-[#5E1A16]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Isi Takaran di Langkah 2
                  </button>
                </div>
              )}

              <button
                type="submit"
                disabled={launchPhase === 'exploding'}
                className="kawaii-btn btn-cta-beacon flex w-full items-center justify-center gap-2 bg-[#C9361A] px-5 py-4 text-base text-white hover:bg-[#A82A12] disabled:opacity-60"
              >
                {launchPhase === 'exploding' ? (
                  <>
                    <TrendingUp className="h-5 w-5" />
                    Pesanan Sedang Meledak...
                  </>
                ) : existing?.submitted ? (
                  <>
                    <Coins className="h-5 w-5" />
                    Perbarui & Posting Ulang di RasioShop
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-5 w-5" />
                    Posting ke RasioShop & Nilai Proyek C6
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => goToStep(3)}
                className="kawaii-btn inline-flex w-full items-center justify-center gap-1.5 border-2 border-[#E6D4C3] bg-white px-4 py-2.5 text-xs text-[#4A354A]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Kembali Ukur Peta & Pemasok
              </button>
            </div>
          </div>

          {/* Graded Result Card */}
          {existing?.submitted && (
            <div
              ref={resultRef}
              className="scroll-mt-10 rounded-2xl border-2 border-[#80C8AE] bg-[#CDEFE3] p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-[#1D5B47]">
                  <Sparkles className="h-6 w-6" />
                  <h4 className="font-display text-xl font-extrabold tabular-nums">
                    Hasil Penilaian Proyek C6: {existing.score} / 100
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={onOpenReport}
                  className="kawaii-btn btn-cta-beacon bg-[#1D5B47] px-5 py-2.5 text-xs text-white"
                >
                  Lihat Rapor & Unduh Sertifikat PDF
                </button>
              </div>
              <ul className="mt-3 space-y-1 text-xs font-semibold text-[#1D5B47] sm:text-sm">
                {existing.feedback.map((fb, idx) => (
                  <li key={idx}>• {fb}</li>
                ))}
              </ul>
            </div>
          )}
        </form>
      )}
    </div>
  );
};
