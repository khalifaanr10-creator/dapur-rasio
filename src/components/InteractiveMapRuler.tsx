import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowRight, CheckCircle2, Compass, MapPin, Play, RotateCcw, Ruler } from 'lucide-react';
import { playSoftBellSound } from '../utils/soundEngine';

export interface MapCityStop {
  id: 'bojonegoro' | 'tuban' | 'lamongan' | 'gresik';
  name: string;
  cm: number;
  km: number;
  x: number;
  y: number;
  note: string;
}

const ALL_CITY_STOPS: MapCityStop[] = [
  {
    id: 'bojonegoro',
    name: 'Bojonegoro',
    cm: 0,
    km: 0,
    x: 90,
    y: 138,
    note: 'Titik Awal (Warung Mbah Joyo)',
  },
  {
    id: 'tuban',
    name: 'Tuban',
    cm: 8.4,
    km: 42,
    x: 278,
    y: 66,
    note: 'Rute Utara · 8,4 cm di peta',
  },
  {
    id: 'lamongan',
    name: 'Lamongan',
    cm: 13,
    km: 65,
    x: 428,
    y: 108,
    note: 'Tujuan Pak Hendro · 13 cm di peta',
  },
  {
    id: 'gresik',
    name: 'Gresik',
    cm: 19,
    km: 95,
    x: 590,
    y: 132,
    note: 'Pesisir Timur · 19 cm di peta',
  },
];

const LAMONGAN_ONLY_STOPS: MapCityStop[] = [
  {
    id: 'bojonegoro',
    name: 'Bojonegoro',
    cm: 0,
    km: 0,
    x: 110,
    y: 122,
    note: 'Titik Awal (Warung Mbah Joyo)',
  },
  {
    id: 'lamongan',
    name: 'Lamongan',
    cm: 13,
    km: 65,
    x: 530,
    y: 104,
    note: 'Tujuan Pak Hendro · 13 cm di peta',
  },
];

const GRESIK_ONLY_STOPS: MapCityStop[] = [
  {
    id: 'bojonegoro',
    name: 'Bojonegoro',
    cm: 0,
    km: 0,
    x: 110,
    y: 122,
    note: 'Titik Awal (Warung Mbah Joyo)',
  },
  {
    id: 'gresik',
    name: 'Gresik',
    cm: 19,
    km: 95,
    x: 530,
    y: 108,
    note: 'Contoh Pesisir Timur · 19 cm di peta',
  },
];

const TUBAN_ONLY_STOPS: MapCityStop[] = [
  {
    id: 'bojonegoro',
    name: 'Bojonegoro',
    cm: 0,
    km: 0,
    x: 110,
    y: 122,
    note: 'Titik Awal (Warung Mbah Joyo)',
  },
  {
    id: 'tuban',
    name: 'Tuban',
    cm: 8.4,
    km: 42,
    x: 530,
    y: 92,
    note: 'Contoh Rute Utara · 8,4 cm di peta',
  },
];

function formatIndoNum(num: number): string {
  const rounded = Math.round(num * 10) / 10;
  return Number.isInteger(rounded)
    ? String(rounded)
    : rounded.toFixed(1).replace('.', ',');
}

interface InteractiveMapRulerProps {
  mode?: 'diary' | 'travel_practice' | 'challenge';
  maxCm?: number;
  lamonganOnly?: boolean;
  routeFocus?: 'lamongan' | 'gresik' | 'tuban' | 'all';
  checkedCities?: string[];
  nextCityId?: 'tuban' | 'lamongan' | 'gresik' | null;
  onConfirmCity?: (cityId: 'tuban' | 'lamongan' | 'gresik') => void;
  onScrollToStep2?: () => void;
}

export const InteractiveMapRuler: React.FC<InteractiveMapRulerProps> = ({
  mode = 'travel_practice',
  maxCm = 13,
  lamonganOnly = true,
  routeFocus,
  checkedCities = [],
  nextCityId = null,
  onConfirmCity,
  onScrollToStep2,
}) => {
  const activeRouteFocus: 'lamongan' | 'gresik' | 'tuban' | 'all' =
    routeFocus ?? (lamonganOnly ? 'lamongan' : 'all');

  const isSingleRoute = activeRouteFocus !== 'all';
  const effectiveMaxCm =
    activeRouteFocus === 'lamongan'
      ? 13
      : activeRouteFocus === 'gresik'
        ? 19
        : activeRouteFocus === 'tuban'
          ? 10
          : maxCm;

  const baseStops =
    activeRouteFocus === 'gresik'
      ? GRESIK_ONLY_STOPS
      : activeRouteFocus === 'tuban'
        ? TUBAN_ONLY_STOPS
        : activeRouteFocus === 'lamongan'
          ? LAMONGAN_ONLY_STOPS
          : ALL_CITY_STOPS;

  const availableStops = baseStops.filter((s) => s.cm <= effectiveMaxCm);
  const targetStop =
    availableStops.find((s) => s.cm > 0) ?? availableStops[availableStops.length - 1];

  const [rulerCm, setRulerCm] = useState<number>(mode === 'diary' ? targetStop.cm : 0);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const animTimerRef = useRef<number | null>(null);
  const mapTopRef = useRef<HTMLDivElement | null>(null);
  const calcResultRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return () => {
      if (animTimerRef.current) window.clearInterval(animTimerRef.current);
    };
  }, []);

  const wholeCm = Math.floor(rulerCm + 0.0001);
  const fracCm = Math.round((rulerCm - wholeCm) * 10) / 10;
  const wholeKm = wholeCm * 5;
  const fracKm = Math.round(fracCm * 5 * 10) / 10;
  const totalKm = Math.round(rulerCm * 5 * 10) / 10;

  const matchedStop = availableStops.find(
    (s) => s.cm > 0 && Math.abs(s.cm - rulerCm) < 0.06
  );

  const progressRatio = Math.max(0, Math.min(1, rulerCm / effectiveMaxCm));

  const getScooterCoord = (cmVal: number) => {
    if (isSingleRoute) {
      const targetCm = targetStop.cm || 13;
      const t = Math.max(0, Math.min(1, cmVal / targetCm));
      const mt = 1 - t;
      // Smooth arc M 110 122 Q 320 68 targetStop.x targetStop.y
      return {
        x: mt * mt * 110 + 2 * mt * t * 320 + t * t * targetStop.x,
        y: mt * mt * 122 + 2 * mt * t * 68 + t * t * targetStop.y,
      };
    }
    if (cmVal <= 8.4) {
      const t = cmVal / 8.4;
      const mt = 1 - t;
      return {
        x: mt * mt * 90 + 2 * mt * t * 180 + t * t * 278,
        y: mt * mt * 138 + 2 * mt * t * 92 + t * t * 66,
      };
    }
    if (cmVal <= 13) {
      const t = (cmVal - 8.4) / (13 - 8.4);
      const mt = 1 - t;
      return {
        x: mt * mt * 278 + 2 * mt * t * 355 + t * t * 428,
        y: mt * mt * 66 + 2 * mt * t * 76 + t * t * 108,
      };
    }
    const t = Math.min(1, (cmVal - 13) / (19 - 13));
    const mt = 1 - t;
    return {
      x: mt * mt * 428 + 2 * mt * t * 510 + t * t * 590,
      y: mt * mt * 108 + 2 * mt * t * 116 + t * t * 132,
    };
  };

  const scooterPos = getScooterCoord(rulerCm);
  const seg1T = Math.max(0, Math.min(1, rulerCm / 8.4));
  const seg2T = Math.max(0, Math.min(1, (rulerCm - 8.4) / (13 - 8.4)));
  const seg3T = Math.max(0, Math.min(1, (rulerCm - 13) / (19 - 13)));

  const handleAnimateTo = (targetCm: number) => {
    if (animTimerRef.current) {
      window.clearInterval(animTimerRef.current);
      animTimerRef.current = null;
    }
    // Keep the unified map + ruler card nicely framed in viewport on mobile & desktop so BOTH map and calculation below stay visible!
    mapTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    setIsAnimating(true);
    setRulerCm(0);
    let current = 0;
    animTimerRef.current = window.setInterval(() => {
      current = Math.min(targetCm, Math.round((current + 0.5) * 10) / 10);
      setRulerCm(current);
      if (current >= targetCm) {
        if (animTimerRef.current) {
          window.clearInterval(animTimerRef.current);
          animTimerRef.current = null;
        }
        setRulerCm(targetCm);
        setIsAnimating(false);
        playSoftBellSound();
        window.setTimeout(() => {
          calcResultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 90);
      }
    }, 55);
  };

  const handleStepCm = (delta: number) => {
    if (animTimerRef.current) {
      window.clearInterval(animTimerRef.current);
      animTimerRef.current = null;
    }
    setIsAnimating(false);
    setRulerCm((prev) =>
      Math.max(0, Math.min(effectiveMaxCm, Math.round((prev + delta) * 10) / 10))
    );
  };

  const nextStopMeta = nextCityId ? availableStops.find((s) => s.id === nextCityId) : null;
  const allTravelConfirmed =
    mode === 'travel_practice' &&
    (isSingleRoute
      ? checkedCities.includes(targetStop.id)
      : checkedCities.includes('tuban') &&
        checkedCities.includes('lamongan') &&
        checkedCities.includes('gresik'));

  const hideKmSpoilers = mode === 'challenge';

  return (
    <div
      ref={mapTopRef}
      className="scroll-mt-4 space-y-3 rounded-[22px] border-2 border-[#9AD8C2] bg-[#F2FBF7] p-3.5 sm:p-4"
    >
      {/* Compact Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#1D5B47] text-white">
            <Ruler className="h-4 w-4" />
          </div>
          <div>
            <h4 className="font-display text-sm font-extrabold text-[#1D5B47] sm:text-base">
              {isSingleRoute
                ? `Peta & Penggaris Bojonegoro → ${targetStop.name} (Skala 1 : 500.000)`
                : 'Peta & Penggaris Jawa Timur (Skala 1 : 500.000)'}
            </h4>
            <p className="text-[11px] font-semibold text-[#355A4D]">
              Skala 1 : 500.000 → coret 5 nol → <strong>1 cm di peta = 5 km</strong> jarak asli.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            handleAnimateTo(nextStopMeta ? nextStopMeta.cm : targetStop.cm)
          }
          className="kawaii-btn btn-cta-beacon inline-flex items-center gap-1.5 bg-[#1D5B47] px-3.5 py-2 text-xs text-white hover:bg-[#164737]"
        >
          <Play className="h-3.5 w-3.5" />
          {isAnimating
            ? 'Sedang Mengukur...'
            : nextStopMeta
              ? `👆 Klik di sini: Ukur ke ${nextStopMeta.name} (${formatIndoNum(nextStopMeta.cm)} cm)`
              : `👆 Klik di sini: Ukur ke ${targetStop.name} (${formatIndoNum(targetStop.cm)} cm)`}
        </button>
      </div>

      {/* Clear Guided Prompt for travel_practice mode */}
      {mode === 'travel_practice' && (
        <div
          className={`flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 px-3 py-2 text-xs font-extrabold ${
            allTravelConfirmed
              ? 'border-[#80C8AE] bg-[#CDEFE3] text-[#1D5B47]'
              : 'border-[#F5C57A] bg-[#FFF9EC] text-[#6B4A14]'
          }`}
        >
          {allTravelConfirmed ? (
            <>
              <span>
                🎉 Jarak Bojonegoro → {targetStop.name} ({formatIndoNum(targetStop.cm)} cm ={' '}
                {targetStop.km} km) sudah tercatat! Sekarang lanjut memasak Soto di bawah.
              </span>
              {onScrollToStep2 && (
                <button
                  type="button"
                  onClick={onScrollToStep2}
                  className="kawaii-btn btn-cta-beacon inline-flex items-center gap-1 bg-[#1D5B47] px-3.5 py-1.5 text-xs text-white"
                >
                  <span>Lanjut Masak Soto Lamongan</span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              )}
            </>
          ) : nextStopMeta ? (
            <span>
              👉 Ketuk tombol{' '}
              <strong>
                “👆 Klik di sini: Ukur ke {nextStopMeta.name} ({formatIndoNum(nextStopMeta.cm)} cm)”
              </strong>{' '}
              lalu perhatikan peta & hitungan penggaris di bawahnya secara bersamaan!
            </span>
          ) : null}
        </div>
      )}

      {/* UNIFIED COMPACT MAP + RULER BLOCK (So on mobile BOTH Map AND Live Calculation fit together on screen!) */}
      <div className="overflow-hidden rounded-2xl border-2 border-[#C7DFF8] bg-white">
        {/* Compact Interactive Map Canvas */}
        <div className="relative bg-gradient-to-b from-[#DCEBFF] via-[#EEF7FF] to-[#FFFDF6] px-2 pt-2 pb-1.5">
          <svg
            viewBox="0 0 640 165"
            className="mx-auto h-auto max-h-[170px] w-full select-none sm:max-h-[195px]"
            role="img"
            aria-label="Peta interaktif rute Bojonegoro menuju Lamongan dengan skala 1 cm sama dengan 5 km"
          >
            {/* Northern Java Sea Coastline */}
            <path
              d="M 0 0 L 640 0 L 640 52 Q 530 64 430 48 Q 320 34 210 46 Q 100 62 0 72 Z"
              fill="#BCE0FF"
              opacity="0.72"
            />
            <path
              d="M 65 24 Q 85 18 105 24 T 145 24 M 290 20 Q 310 14 330 20 T 370 20 M 490 26 Q 510 20 530 26 T 570 26"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.75"
            />

            {/* Landmass */}
            <path
              d="M 0 72 Q 100 62 210 46 Q 320 34 430 48 Q 530 64 640 52 L 640 165 L 0 165 Z"
              fill="#FFF7E2"
            />

            {/* Compass Badge */}
            <g transform="translate(604, 28)">
              <circle cx="0" cy="0" r="15" fill="#FFFFFF" stroke="#9AD8C2" strokeWidth="1.8" />
              <polygon points="0,-9 3,-2 -3,-2" fill="#D96860" />
              <polygon points="0,9 3,2 -3,2" fill="#7A617A" />
              <text x="0" y="-10" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#1D5B47">
                U
              </text>
            </g>

            {/* Animated Flowing Dashed Route Path */}
            <path
              d={
                isSingleRoute
                  ? `M 110 122 Q 320 68 ${targetStop.x} ${targetStop.y}`
                  : effectiveMaxCm >= 19
                    ? 'M 90 138 Q 180 92 278 66 Q 355 76 428 108 Q 510 116 590 132'
                    : 'M 90 138 Q 180 92 278 66 Q 355 76 428 108'
              }
              fill="none"
              stroke="#DFC9B4"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray="10 8"
              className="map-route-flow"
            />

            {/* Curved Active Route Trail Following Scooter */}
            {isSingleRoute ? (
              rulerCm > 0 && (
                <path
                  d={`M 110 122 Q 320 68 ${targetStop.x} ${targetStop.y}`}
                  fill="none"
                  stroke="#1D5B47"
                  strokeWidth="5"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray={`${Math.min(1, rulerCm / (targetStop.cm || 13))} 1`}
                  opacity="0.9"
                />
              )
            ) : (
              <>
                {seg1T > 0 && (
                  <path
                    d="M 90 138 Q 180 92 278 66"
                    fill="none"
                    stroke="#1D5B47"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray={`${seg1T} 1`}
                    opacity="0.85"
                  />
                )}
                {seg2T > 0 && (
                  <path
                    d="M 278 66 Q 355 76 428 108"
                    fill="none"
                    stroke="#1D5B47"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray={`${seg2T} 1`}
                    opacity="0.85"
                  />
                )}
                {effectiveMaxCm >= 19 && seg3T > 0 && (
                  <path
                    d="M 428 108 Q 510 116 590 132"
                    fill="none"
                    stroke="#1D5B47"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray={`${seg3T} 1`}
                    opacity="0.85"
                  />
                )}
              </>
            )}

            {/* City Pins */}
            {availableStops.map((stop) => {
              const isReached = rulerCm + 0.05 >= stop.cm;
              const isSelected = matchedStop?.id === stop.id;
              const isConfirmed = checkedCities.includes(stop.id);
              const isNextTarget = nextCityId === stop.id;
              const labelBelow = stop.y > 110;

              return (
                <g
                  key={stop.id}
                  transform={`translate(${stop.x}, ${stop.y})`}
                  onClick={() => {
                    if (stop.cm === 0) setRulerCm(0);
                    else handleAnimateTo(stop.cm);
                  }}
                  className="cursor-pointer"
                >
                  {(isSelected || isNextTarget) && (
                    <circle cx="0" cy="0" r="20" fill="#F28B82" opacity="0.28">
                      <animate
                        attributeName="r"
                        values="15;23;15"
                        dur="1.7s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}
                  <circle
                    cx="0"
                    cy="0"
                    r={stop.cm === 0 ? 12 : 11}
                    fill={
                      isConfirmed
                        ? '#1D5B47'
                        : isSelected
                          ? '#D96860'
                          : isReached
                            ? '#5BA88E'
                            : '#FFFFFF'
                    }
                    stroke={isReached ? '#1D5B47' : '#8E738E'}
                    strokeWidth="2.8"
                  />
                  <text x="0" y="4" textAnchor="middle" fontSize="11">
                    {stop.cm === 0 ? '🏠' : isConfirmed ? '✓' : '📍'}
                  </text>
                  <g transform={`translate(0, ${labelBelow ? 23 : -22})`}>
                    <rect
                      x="-52"
                      y="-10"
                      width="104"
                      height="20"
                      rx="8"
                      fill={isSelected ? '#D96860' : '#FFFFFF'}
                      stroke={isSelected ? '#D96860' : '#DFC9B4'}
                      strokeWidth="1.4"
                    />
                    <text
                      x="0"
                      y="3"
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="800"
                      fill={isSelected ? '#FFFFFF' : '#4A354A'}
                    >
                      {stop.name} ({formatIndoNum(stop.cm)} cm)
                    </text>
                  </g>
                </g>
              );
            })}

            {/* Right-Facing Delivery Scooter traveling along route */}
            <motion.g
              animate={{ x: scooterPos.x, y: scooterPos.y }}
              transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            >
              <g transform="translate(0, -14)">
                <rect x="-14" y="-10" width="9" height="8" rx="2" fill="#FFE7B8" stroke="#A66E4E" strokeWidth="1.3" />
                <path d="M -11 -2 L 3 -2 L 7 -9 L 11 -9 L 13 2 L -11 2 Z" fill="#F28B82" stroke="#872924" strokeWidth="1.3" strokeLinejoin="round" />
                <circle cx="-1" cy="-11" r="3.8" fill="#FFFDF8" stroke="#2C4770" strokeWidth="1.3" />
                <path d="M -3 -7 L 3 -7 L 4.5 -2 L -3.5 -2 Z" fill="#1D5B47" />
                <circle cx="12" cy="-5.5" r="2" fill="#FFD04D" />
                <circle cx="-7" cy="4" r="3.4" fill="#4A354A" stroke="#FFFFFF" strokeWidth="1" />
                <circle cx="9" cy="4" r="3.4" fill="#4A354A" stroke="#FFFFFF" strokeWidth="1" />
              </g>
            </motion.g>
          </svg>

          {/* Pin Buttons attached right at bottom of map */}
          <div className="mt-1.5 flex flex-wrap items-center justify-center gap-2 border-t border-[#DCEBFF] pt-2">
            {availableStops
              .filter((s) => s.cm > 0)
              .map((stop) => {
                const active = matchedStop?.id === stop.id;
                const isChecked = checkedCities.includes(stop.id);
                const isNextTarget = nextCityId === stop.id && !isChecked;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => handleAnimateTo(stop.cm)}
                    className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3.5 py-1.5 text-xs font-extrabold transition-all ${
                      isNextTarget ? 'btn-cta-beacon ' : ''
                    }${
                      active
                        ? 'border-[#D96860] bg-[#F28B82] text-white shadow-xs'
                        : isChecked
                          ? 'border-[#80C8AE] bg-[#CDEFE3] text-[#1D5B47]'
                          : 'border-[#C7DFF8] bg-white text-[#2C4770] hover:bg-[#DCEBFF]/60'
                    }`}
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    <span>
                      {isChecked
                        ? `Ukur Ulang ke ${stop.name} (${formatIndoNum(stop.cm)} cm)`
                        : `👆 Klik di sini · Ukur ke ${stop.name} (${formatIndoNum(stop.cm)} cm)`}
                    </span>
                    {isChecked && <CheckCircle2 className="h-3.5 w-3.5" />}
                  </button>
                );
              })}
          </div>
        </div>

        {/* Directly Attached Graduated Ruler & Live Animated Calculation Below Map */}
        <div className="border-t-2 border-[#E6C594] bg-[#FFFDF6] p-3 sm:p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-display text-xs font-extrabold text-[#6B4A14] sm:text-sm">
              📏 Penggaris Peta:{' '}
              <strong className="text-[#1D5B47] tabular-nums">
                {formatIndoNum(rulerCm)} cm
              </strong>
              {!hideKmSpoilers && rulerCm > 0 && (
                <span className="ml-1.5 text-[#D96860] tabular-nums">
                  = {formatIndoNum(totalKm)} km asli
                </span>
              )}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => handleStepCm(-1)}
                className="rounded-full border border-[#DFC9B4] bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#6B4A14] hover:bg-[#FFF9EC]"
              >
                -1 cm
              </button>
              <button
                type="button"
                onClick={() => handleStepCm(1)}
                className="rounded-full border border-[#DFC9B4] bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#6B4A14] hover:bg-[#FFF9EC]"
              >
                +1 cm
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsAnimating(false);
                  setRulerCm(0);
                }}
                className="inline-flex items-center gap-1 rounded-full bg-[#FFF0F3] px-2.5 py-0.5 text-[11px] font-bold text-[#872924]"
              >
                <RotateCcw className="h-3 w-3" /> 0
              </button>
            </div>
          </div>

          {/* Visual Ruler Bar + Slider */}
          <div className="mt-2 rounded-xl border border-[#D9B67A] bg-[#FFEAA7]/50 p-2">
            <div className="relative h-5 w-full overflow-hidden rounded-md border border-[#C69C53] bg-white">
              <div
                className="h-full bg-gradient-to-r from-[#5BA88E] to-[#1D5B47] transition-all duration-100"
                style={{ width: `${progressRatio * 100}%` }}
              />
              <div className="pointer-events-none absolute inset-0 flex">
                {Array.from({ length: effectiveMaxCm }).map((_, idx) => (
                  <div
                    key={idx}
                    className="flex-1 border-r border-[#8E593B]/35 text-center text-[9px] font-extrabold leading-5 text-[#4A354A]/80"
                  >
                    {idx + 1}
                  </div>
                ))}
              </div>
            </div>

            <input
              aria-label="Geser jarak penggaris peta dalam sentimeter"
              type="range"
              min={0}
              max={effectiveMaxCm}
              step={0.5}
              value={rulerCm}
              onChange={(e) => {
                setIsAnimating(false);
                setRulerCm(Number(e.target.value));
              }}
              className="mt-1.5 h-2.5 w-full cursor-pointer accent-[#1D5B47]"
            />
          </div>

          {/* Compact Live Animated Calculation Strip (Always visible right below the ruler!) */}
          <div
            ref={calcResultRef}
            className="mt-2.5 scroll-mt-24 rounded-xl border border-[#D4E9E1] bg-white px-3 py-2.5"
          >
            {rulerCm === 0 ? (
              <p className="text-center text-xs font-semibold text-[#7A617A]">
                Ketuk tombol{' '}
                <strong>
                  Ukur ke {targetStop.name} ({formatIndoNum(targetStop.cm)} cm)
                </strong>{' '}
                di atas untuk melihat skuter berjalan sekaligus animasi hitungan jaraknya di sini!
              </p>
            ) : hideKmSpoilers ? (
              <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-extrabold text-[#4A354A] tabular-nums">
                <span className="rounded-lg bg-[#FFF9EC] px-2.5 py-1 border border-[#EFE2D3]">
                  Peta: {formatIndoNum(rulerCm)} cm
                </span>
                <span>×</span>
                <span className="rounded-lg bg-[#F2FBF7] px-2.5 py-1 border border-[#BBE7D8] text-[#1D5B47]">
                  5 km per 1 cm
                </span>
                <span>=</span>
                <span className="rounded-lg bg-[#FFF0F3] px-2.5 py-1 text-[#872924] border border-[#F28B82]">
                  ? km (Hitung & ketik di bawah!)
                </span>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-center gap-2 text-center text-xs font-extrabold tabular-nums">
                <span className="rounded-lg bg-[#F5F9FF] px-2.5 py-1 text-[#2C4770]">
                  1 cm = 5 km
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-[#7A617A]" />
                <span className="rounded-lg bg-[#FFF9EC] px-2.5 py-1 text-[#6B4A14]">
                  {wholeCm} cm × 5 km = {wholeKm} km
                  {fracCm > 0 ? ` + (${formatIndoNum(fracCm)}×5 = ${formatIndoNum(fracKm)} km)` : ''}
                </span>
                <span className="text-[#7A617A]">=</span>
                <span className="rounded-lg bg-[#CDEFE3] px-3 py-1 text-[#1D5B47]">
                  {formatIndoNum(totalKm)} km
                </span>
              </div>
            )}

            {/* Confirm Checkpoint Button in travel_practice mode */}
            {mode === 'travel_practice' &&
              onConfirmCity &&
              matchedStop &&
              matchedStop.id !== 'bojonegoro' && (
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2.5 rounded-xl border-2 border-[#80C8AE] bg-[#F2FBF7] px-3.5 py-2.5">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-[#1D5B47]">
                    <Compass className="h-4 w-4 shrink-0" />
                    <span>
                      {checkedCities.includes(matchedStop.id)
                        ? `✓ Jarak ke ${matchedStop.name} (${formatIndoNum(matchedStop.cm)} cm = ${matchedStop.km} km) sudah tercatat!`
                        : `📍 Jarak ke ${matchedStop.name} sudah muncul (${formatIndoNum(matchedStop.cm)} cm = ${matchedStop.km} km)! Sekarang klik tombol hijau di samping untuk memulai simulasi masak Soto:`}
                    </span>
                  </div>
                  <button
                    type="button"
                    disabled={checkedCities.includes(matchedStop.id)}
                    onClick={() =>
                      onConfirmCity(matchedStop.id as 'tuban' | 'lamongan' | 'gresik')
                    }
                    className={`kawaii-btn px-4 py-2 text-xs ${
                      checkedCities.includes(matchedStop.id)
                        ? 'bg-[#CDEFE3] text-[#1D5B47]'
                        : 'btn-cta-beacon bg-[#1D5B47] text-white hover:bg-[#164737]'
                    }`}
                  >
                    {checkedCities.includes(matchedStop.id)
                      ? `✓ Rute ${matchedStop.name} Tercatat`
                      : `Catat Rute & Mulai Simulasi Soto (${matchedStop.km} km) →`}
                  </button>
                </div>
              )}
          </div>
        </div>
      </div>
    </div>
  );
};
