import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChefHat,
  Lock,
  Sparkles,
} from 'lucide-react';
import { DIARY_SECTIONS, DiarySection } from '../data/diary';
import { InteractiveMapRuler } from './InteractiveMapRuler';

interface DiaryReaderViewProps {
  unlockedDiaryIds: string[];
  readDiaryIds: string[];
  initialTabId?: string;
  ctaLabel?: string;
  onMarkRead: (diaryId: string) => void;
  onStartPraktikNenek: (diaryId: string) => void;
}

function getChapterPhoto(sectionId: string): { img: string; caption: string } {
  if (sectionId === 'catatan_01' || sectionId === 'resep_keluarga') {
    return {
      img: '/dapur-rasio/src/assets/images/kuliner_ledre_bojonegoro_1796872325139.jpg',
      caption: 'Ledre Pisang Raja — Warisan Dapur Warung Mbah Joyo',
    };
  }
  if (sectionId === 'catatan_02' || sectionId === 'peta_perjalanan') {
    return {
      img: '/dapur-rasio/src/assets/images/kuliner_soto_lamongan_1796872324475.jpg',
      caption: 'Soto Ayam Lamongan — Perjalanan Pesisir Utara Jawa Timur',
    };
  }
  if (sectionId === 'catatan_03' || sectionId === 'tips_usaha') {
    return {
      img: '/dapur-rasio/src/assets/images/kuliner_rawon_jatim_1796872325508.jpg',
      caption: 'Rawon Jawa Timur — Mengelola Bahan & Pengiriman Hemat',
    };
  }
  return {
    img: '/dapur-rasio/src/assets/images/hero_warung_bojonegoro_hidup_1796874327105.jpg',
    caption: 'Warung Mbah Joyo di Bojonegoro — Pusat Kuliner Jawa Timur',
  };
}

export const DiaryReaderView: React.FC<DiaryReaderViewProps> = ({
  unlockedDiaryIds,
  readDiaryIds,
  initialTabId,
  ctaLabel = 'Lanjut ke Dapur & Pesanan Level Ini',
  onMarkRead,
  onStartPraktikNenek,
}) => {
  const initialIndex = Math.max(
    0,
    DIARY_SECTIONS.findIndex((s) => s.id === (initialTabId || 'catatan_01'))
  );
  const [pageIndex, setPageIndex] = useState<number>(initialIndex);
  const [flipDirection, setFlipDirection] = useState<1 | -1>(1);
  const [ratioAnimMode, setRatioAnimMode] = useState<'ledre' | 'kepekatan'>('ledre');
  const [scaleAnimMode, setScaleAnimMode] = useState<'peta' | 'proporsi'>('peta');
  const [proporsiClicked, setProporsiClicked] = useState<boolean>(false);
  const [sotoMultiplier, setSotoMultiplier] = useState<1 | 2 | 3 | 4>(2);

  useEffect(() => {
    const idx = DIARY_SECTIONS.findIndex((s) => s.id === (initialTabId || 'catatan_01'));
    if (idx >= 0) {
      setPageIndex(idx);
    }
  }, [initialTabId]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pageIndex]);

  const activeSection: DiarySection = DIARY_SECTIONS[pageIndex] || DIARY_SECTIONS[0];
  const isUnlocked = unlockedDiaryIds.includes(activeSection.id);
  const isRead = readDiaryIds.includes(activeSection.id);
  const chapterPhoto = getChapterPhoto(activeSection.id);

  const goToPage = (targetIdx: number) => {
    if (targetIdx < 0 || targetIdx >= DIARY_SECTIONS.length) return;
    setFlipDirection(targetIdx >= pageIndex ? 1 : -1);
    setPageIndex(targetIdx);
    const sec = DIARY_SECTIONS[targetIdx];
    if (sec && unlockedDiaryIds.includes(sec.id)) {
      onMarkRead(sec.id);
    }
  };

  const leftPageNum = pageIndex * 2 + 1;
  const rightPageNum = pageIndex * 2 + 2;

  return (
    <div className="space-y-4">
      {/* Clean Diary Header Strip (no cluttered top ribbon tabs) */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[22px] border-2 border-[#E6CBB3] bg-[#FFFDF8] px-5 py-3.5 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0F3] text-[#B5594C]">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-extrabold text-[#4A354A]">
              Catatan Mbah Joyo
            </h2>
            <p className="text-xs text-[#7A617A]">
              {activeSection.tabTitle} · Bab {pageIndex + 1} dari {DIARY_SECTIONS.length} (
              {unlockedDiaryIds.length} bab terbuka)
            </p>
          </div>
        </div>
        <p className="text-xs font-semibold text-[#8A6D5C]">
          Gunakan tombol balik halaman di bawah buku untuk membaca bab lainnya
        </p>
      </div>

      {/* Physical Open Hardcover Diary Book Frame */}
      <div
        className="rounded-[28px] border-4 border-[#A66E4E] bg-[#C88E6B] p-2.5 shadow-xl sm:p-4"
        style={{ perspective: '1600px' }}
      >
        <div className="overflow-hidden rounded-[20px] border-2 border-[#8E593B] bg-[#FFFDF6] shadow-inner">
          {/* Pages area ONLY so binding rings never cross the bottom buttons */}
          <div className="relative overflow-hidden">
            {/* Center book spine binding rings on desktop */}
            <div
              className="pointer-events-none absolute inset-y-0 left-1/2 z-10 hidden w-8 -translate-x-1/2 flex-col items-center justify-evenly bg-gradient-to-r from-[#E6D3BE]/60 via-[#C7AA8D]/40 to-[#E6D3BE]/60 lg:flex"
              aria-hidden="true"
            >
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="h-3 w-6 rounded-full border-2 border-[#9B6D52] bg-[#FFF9EC] shadow-2xs"
                />
              ))}
            </div>

          <AnimatePresence mode="wait" custom={flipDirection}>
            <motion.div
              key={activeSection.id}
              custom={flipDirection}
              initial={{
                opacity: 0,
                rotateY: flipDirection > 0 ? 18 : -18,
                x: flipDirection > 0 ? 36 : -36,
              }}
              animate={{ opacity: 1, rotateY: 0, x: 0 }}
              exit={{
                opacity: 0,
                rotateY: flipDirection > 0 ? -18 : 18,
                x: flipDirection > 0 ? -36 : 36,
              }}
              transition={{ duration: 0.34, ease: 'easeOut' }}
              className="min-h-[520px] bg-[#FFFDF6]"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(transparent, transparent 31px, #F2E7D8 32px)',
              }}
            >
              {!isUnlocked ? (
                <div className="flex min-h-[520px] flex-col items-center justify-center p-8 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#E6C594] bg-[#FFE7B8] text-[#6B4A14]">
                    <Lock className="h-10 w-10" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-extrabold text-[#4A354A]">
                    {activeSection.fullTitle}
                  </h3>
                  <p className="mt-2 max-w-md rounded-2xl bg-white/90 px-5 py-3 text-sm text-[#6B526B]">
                    Halaman catatan ini masih tersegel rapi.{' '}
                    <strong>{activeSection.unlockRequirement}</strong>.
                  </p>
                </div>
              ) : (
                <div className="grid min-h-[520px] lg:grid-cols-2">
                  {/* LEFT DIARY PAGE: Kakek's Story & Greeting */}
                  <div className="flex flex-col justify-between border-b-2 border-[#EBDDD0] p-6 sm:p-8 lg:border-r-2 lg:border-b-0 lg:pr-10">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-xs font-bold text-[#9A7E6E]">
                        <span className="inline-flex items-center gap-1.5 text-[#872924]">
                          <Sparkles className="h-3.5 w-3.5" /> Catatan Mbah Joyo · {activeSection.tabTitle}
                          {isRead ? ' (Dibaca)' : ''}
                        </span>
                        <span>Hal. {leftPageNum}</span>
                      </div>

                      <h3 className="font-display text-2xl font-extrabold text-[#4A354A]">
                        {activeSection.fullTitle}
                      </h3>

                      {/* Kakek's East Javanese Quotes + Indonesian Translation */}
                      <div className="space-y-3">
                        {activeSection.kakekGreeting.map((para, idx) => (
                          <div
                            key={idx}
                            className="rounded-2xl border border-[#ECDCC9] bg-white/95 p-4 shadow-2xs"
                          >
                            <p className="text-sm font-bold italic leading-relaxed text-[#4A354A]">
                              “{para.javanese}”
                            </p>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#7A617A]">
                              Terjemahan: {para.indonesian}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Warm Culinary Photo Frame on Left Diary Page */}
                      <div className="overflow-hidden rounded-2xl border border-[#ECDCC9] bg-white/95 p-3 shadow-2xs">
                        <img
                          src={chapterPhoto.img}
                          alt={chapterPhoto.caption}
                          referrerPolicy="no-referrer"
                          className="h-44 w-full rounded-xl object-cover"
                        />
                        <p className="mt-2 text-center text-xs font-bold text-[#6B526B]">
                          {chapterPhoto.caption}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT DIARY PAGE: Math Concept FIRST, then Interactive Animation BELOW */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:pl-10">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-xs font-bold text-[#9A7E6E]">
                        <span className="text-[#1D5B47]">
                          {activeSection.mathContent?.subTopicLabel || activeSection.tabTitle}
                        </span>
                        <span>Hal. {rightPageNum}</span>
                      </div>

                      {/* 1. Math Concept Content FIRST (for Catatan 01, 02, 03) */}
                      {activeSection.mathContent && (
                        <div className="space-y-3.5">
                          <h4 className="font-display text-xl font-extrabold text-[#1D5B47]">
                            {activeSection.mathContent.title}
                          </h4>

                          <ul className="space-y-2 text-xs leading-relaxed text-[#355A4D] sm:text-sm">
                            {activeSection.mathContent.body.map((item, i) => (
                              <li
                                key={i}
                                className="rounded-xl border border-[#D4E9E1] bg-white/95 px-3.5 py-2"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>

                          {activeSection.mathContent.formulaBox && (
                            <div className="rounded-2xl border-2 border-dashed border-[#80C8AE] bg-[#F2FBF7] px-3.5 py-2.5 text-center">
                              <p className="math-expr text-xs text-[#1D5B47] sm:text-sm">
                                {activeSection.mathContent.formulaBox}
                              </p>
                            </div>
                          )}

                          <div className="rounded-2xl border-2 border-[#FFE7B8] bg-white/95 p-3.5">
                            <p className="text-xs font-extrabold text-[#D96860]">
                              {activeSection.mathContent.culinaryExample.label}
                            </p>
                            <p className="mt-1 text-xs font-semibold text-[#4A354A]">
                              {activeSection.mathContent.culinaryExample.problem}
                            </p>
                            {activeSection.mathContent.culinaryExample.simulationNote && (
                              <p className="mt-1.5 rounded-lg bg-[#FFF0F3] px-2.5 py-1 text-[11px] font-semibold text-[#872924]">
                                {activeSection.mathContent.culinaryExample.simulationNote}
                              </p>
                            )}
                            <div className="mt-2 space-y-1 border-t border-[#F4E6D8] pt-2 text-xs text-[#5D455D]">
                              <p className="font-bold text-[#2C4770]">Langkah Penyelesaian:</p>
                              {activeSection.mathContent.culinaryExample.solutionSteps.map(
                                (step, i) => (
                                  <p key={i}>
                                    {i + 1}. {step}
                                  </p>
                                )
                              )}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* 2. Animation AFTER Concept (so students understand the concept first!) */}
                      {activeSection.id === 'catatan_01' && (
                        <div className="rounded-[20px] border-2 border-[#F5C57A] bg-[#FFF9EC]/95 p-4 shadow-xs">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-display text-sm font-extrabold text-[#D96860]">
                              Animasi Konsep Rasio
                            </span>
                            <div className="flex gap-1">
                              <button
                                type="button"
                                onClick={() => setRatioAnimMode('ledre')}
                                className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                                  ratioAnimMode === 'ledre'
                                    ? 'bg-[#F28B82] text-white'
                                    : 'bg-white text-[#6B526B]'
                                }`}
                              >
                                Takaran 3 : 2
                              </button>
                              <button
                                type="button"
                                onClick={() => setRatioAnimMode('kepekatan')}
                                className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                                  ratioAnimMode === 'kepekatan'
                                    ? 'bg-[#1D5B47] text-white'
                                    : 'bg-white text-[#6B526B]'
                                }`}
                              >
                                Kepekatan 2 : 1 vs 5 : 4
                              </button>
                            </div>
                          </div>

                          {ratioAnimMode === 'ledre' ? (
                            <div className="mt-3 space-y-2.5">
                              <p className="text-xs font-semibold text-[#5D455D]">
                                Setiap <strong>3 takar tepung beras</strong> selalu dipasangkan dengan{' '}
                                <strong>2 takar gula pasir</strong>:
                              </p>
                              <div className="flex flex-wrap items-center justify-around gap-3 rounded-2xl bg-white p-3">
                                <div className="text-center">
                                  <div className="flex justify-center gap-1.5">
                                    {[0, 1, 2].map((i) => (
                                      <motion.div
                                        key={i}
                                        animate={{ y: [0, -6, 0] }}
                                        transition={{
                                          duration: 1.8,
                                          delay: i * 0.25,
                                          repeat: Infinity,
                                          ease: 'easeInOut',
                                        }}
                                        className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#D96860] bg-[#FAD7D4] text-base shadow-2xs"
                                      >
                                        🌾
                                      </motion.div>
                                    ))}
                                  </div>
                                  <p className="mt-1.5 text-xs font-extrabold text-[#872924]">
                                    3 Takar Tepung
                                  </p>
                                </div>

                                <motion.span
                                  animate={{ scale: [1, 1.2, 1] }}
                                  transition={{ duration: 1.6, repeat: Infinity }}
                                  className="font-display text-2xl font-extrabold text-[#4A354A]"
                                >
                                  :
                                </motion.span>

                                <div className="text-center">
                                  <div className="flex justify-center gap-1.5">
                                    {[0, 1].map((i) => (
                                      <motion.div
                                        key={i}
                                        animate={{ y: [0, -6, 0] }}
                                        transition={{
                                          duration: 1.8,
                                          delay: 0.4 + i * 0.25,
                                          repeat: Infinity,
                                          ease: 'easeInOut',
                                        }}
                                        className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#5BA88E] bg-[#CDEFE3] text-base shadow-2xs"
                                      >
                                        🍯
                                      </motion.div>
                                    ))}
                                  </div>
                                  <p className="mt-1.5 text-xs font-extrabold text-[#1D5B47]">
                                    2 Takar Gula
                                  </p>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="mt-3 space-y-2">
                              <p className="text-xs font-semibold text-[#5D455D]">
                                Bandingkan kepekatan dengan menyamakan jumlah santan menjadi 4 gelas:
                              </p>
                              <div className="grid grid-cols-2 gap-2.5 rounded-2xl bg-white p-3 text-center text-xs">
                                <div className="rounded-xl bg-[#FFF0F3] p-2.5">
                                  <p className="font-extrabold text-[#872924]">
                                    2 : 1 = 8 : 4
                                  </p>
                                  <motion.div
                                    animate={{ scale: [1, 1.05, 1] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="mt-1.5 flex flex-wrap justify-center gap-1"
                                  >
                                    {Array.from({ length: 8 }).map((_, i) => (
                                      <span
                                        key={i}
                                        className="inline-block h-3.5 w-3.5 rounded-sm bg-[#F28B82]"
                                      />
                                    ))}
                                  </motion.div>
                                  <p className="mt-1 text-[11px] font-bold text-[#872924]">
                                    8 sendok gula / 4 santan (Lebih Pekat!)
                                  </p>
                                </div>
                                <div className="rounded-xl bg-[#F2FBF7] p-2.5">
                                  <p className="font-extrabold text-[#1D5B47]">5 : 4</p>
                                  <div className="mt-1.5 flex flex-wrap justify-center gap-1">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                      <span
                                        key={i}
                                        className="inline-block h-3.5 w-3.5 rounded-sm bg-[#5BA88E]"
                                      />
                                    ))}
                                  </div>
                                  <p className="mt-1 text-[11px] font-bold text-[#1D5B47]">
                                    5 sendok gula / 4 santan
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {activeSection.id === 'catatan_02' && (
                        <div className="space-y-3 rounded-[20px] border-2 border-[#9AD8C2] bg-[#F2FBF7]/90 p-3.5 shadow-xs">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-display text-sm font-extrabold text-[#1D5B47]">
                              Simulasi Konsep Level 2
                            </span>
                            <div className="flex gap-1.5">
                              <button
                                type="button"
                                onClick={() => setScaleAnimMode('peta')}
                                className={`rounded-full px-3 py-1 text-[11px] font-bold transition-colors ${
                                  scaleAnimMode === 'peta'
                                    ? 'bg-[#1D5B47] text-white'
                                    : 'bg-white text-[#355A4D]'
                                }`}
                              >
                                1. Skala Peta (1 cm = 5 km)
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setScaleAnimMode('proporsi');
                                  setProporsiClicked(true);
                                }}
                                className={`inline-flex items-center gap-1 rounded-full border-2 px-3 py-1 text-[11px] font-extrabold transition-all ${
                                  scaleAnimMode === 'proporsi'
                                    ? 'border-[#D96860] bg-[#D96860] text-white shadow-xs'
                                    : !proporsiClicked
                                      ? 'btn-sparkle-cta border-[#F5C57A] bg-gradient-to-r from-[#FFF0F3] via-[#FFE7B8] to-[#FFF0F3] text-[#872924]'
                                      : 'border-[#F2C97D] bg-white text-[#872924] hover:bg-[#FFF9EC]'
                                }`}
                              >
                                <Sparkles className="h-3 w-3 shrink-0 text-[#D96860]" />
                                <span>2. Proporsi Resep & Pembatas</span>
                                {scaleAnimMode !== 'proporsi' && !proporsiClicked && (
                                  <span className="rounded-full bg-[#D96860] px-1.5 py-0.2 text-[9px] font-extrabold text-white">
                                    Klik!
                                  </span>
                                )}
                              </button>
                            </div>
                          </div>

                          {scaleAnimMode === 'peta' ? (
                            <InteractiveMapRuler mode="diary" routeFocus="gresik" maxCm={19} />
                          ) : (
                            <div className="space-y-3 rounded-2xl border-2 border-[#EFE2D3] bg-white p-4">
                              <div>
                                <p className="font-display text-sm font-extrabold text-[#4A354A]">
                                  A. Memperbesar Resep Soto Secara Adil (Proporsi)
                                </p>
                                <p className="mt-0.5 text-xs text-[#6B526B]">
                                  Pilih kelipatan pesanan di bawah dan lihat semua bahan ikut dikali
                                  dengan angka yang sama:
                                </p>
                                <div className="mt-2 flex flex-wrap gap-1.5">
                                  {([1, 2, 3, 4] as const).map((mult) => (
                                    <button
                                      key={mult}
                                      type="button"
                                      onClick={() => setSotoMultiplier(mult)}
                                      className={`rounded-full border-2 px-3 py-1 text-xs font-extrabold transition-all ${
                                        sotoMultiplier === mult
                                          ? 'border-[#D96860] bg-[#F28B82] text-white'
                                          : 'border-[#EFE2D3] bg-[#FFF9EC] text-[#6B4A14]'
                                      }`}
                                    >
                                      {mult === 1
                                        ? 'Dasar (4 Porsi)'
                                        : `×${mult} (${4 * mult} Porsi)`}
                                    </button>
                                  ))}
                                </div>

                                <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                                  <div className="rounded-xl border border-[#F2C97D] bg-[#FFF9EC] p-2.5">
                                    <p className="font-bold text-[#6B4A14]">🍗 Ayam Suwir</p>
                                    <p className="math-expr mt-1 text-sm font-extrabold text-[#D96860] tabular-nums">
                                      {(400 * sotoMultiplier).toLocaleString('id-ID')} g
                                    </p>
                                    <p className="mt-0.5 text-[10px] text-[#7A617A] tabular-nums">
                                      400 g × {sotoMultiplier}
                                    </p>
                                  </div>
                                  <div className="rounded-xl border border-[#C7DFF8] bg-[#F5F9FF] p-2.5">
                                    <p className="font-bold text-[#2C4770]">🍲 Kuah Kaldu</p>
                                    <p className="math-expr mt-1 text-sm font-extrabold text-[#2C4770] tabular-nums">
                                      {(1200 * sotoMultiplier).toLocaleString('id-ID')} ml
                                    </p>
                                    <p className="mt-0.5 text-[10px] text-[#7A617A] tabular-nums">
                                      1.200 ml × {sotoMultiplier}
                                    </p>
                                  </div>
                                  <div className="rounded-xl border border-[#9AD8C2] bg-[#F2FBF7] p-2.5">
                                    <p className="font-bold text-[#1D5B47]">🍤 Bubuk Koya</p>
                                    <p className="math-expr mt-1 text-sm font-extrabold text-[#1D5B47] tabular-nums">
                                      {(60 * sotoMultiplier).toLocaleString('id-ID')} g
                                    </p>
                                    <p className="mt-0.5 text-[10px] text-[#7A617A] tabular-nums">
                                      60 g × {sotoMultiplier}
                                    </p>
                                  </div>
                                </div>
                              </div>

                              <div className="border-t-2 border-[#F4E6D8] pt-3">
                                <p className="font-display text-sm font-extrabold text-[#1D5B47]">
                                  B. Cara Mengetahui Bahan Pembatas Dapur
                                </p>
                                <p className="mt-0.5 text-xs text-[#355A4D]">
                                  Misalkan 1 porsi butuh <strong>100 g ayam</strong> dan{' '}
                                  <strong>300 ml kaldu</strong>:
                                </p>
                                <div className="mt-2 grid gap-2 sm:grid-cols-2 text-xs">
                                  <div className="rounded-xl bg-[#FFF9EC] p-2.5">
                                    <p className="font-bold text-[#6B4A14]">
                                      🍗 Stok Ayam 800 g → cukup <strong>8 porsi</strong>
                                    </p>
                                    <div className="mt-1.5 flex gap-1">
                                      {Array.from({ length: 8 }).map((_, i) => (
                                        <span
                                          key={i}
                                          className={`h-3 flex-1 rounded-xs ${
                                            i < 6 ? 'bg-[#F5C57A]' : 'bg-[#FAD7D4]'
                                          }`}
                                        />
                                      ))}
                                    </div>
                                    <p className="mt-1 text-[10px] font-semibold text-[#872924]">
                                      2 kotak sisa tidak punya kuah (sisa 200 g)
                                    </p>
                                  </div>
                                  <div className="rounded-xl bg-[#F2FBF7] p-2.5">
                                    <p className="font-bold text-[#1D5B47]">
                                      🍲 Stok Kaldu 1.800 ml → cukup <strong>6 porsi</strong>
                                    </p>
                                    <div className="mt-1.5 flex gap-1">
                                      {Array.from({ length: 6 }).map((_, i) => (
                                        <span
                                          key={i}
                                          className="h-3 flex-1 rounded-xs bg-[#1D5B47]"
                                        />
                                      ))}
                                    </div>
                                    <p className="mt-1 text-[10px] font-semibold text-[#1D5B47]">
                                      Kaldu habis duluan → Maksimal hanya 6 porsi!
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {activeSection.id === 'catatan_03' && (
                        <div className="rounded-[20px] border-2 border-[#D7C6F4] bg-[#F7F3FD] p-4">
                          <p className="font-display text-sm font-extrabold text-[#4D3B73]">
                            Ilustrasi Laju Perubahan Satuan (Buat = 1)
                          </p>
                          <div className="mt-2 grid grid-cols-2 gap-2 rounded-2xl bg-white p-3 text-center text-xs font-bold">
                            <div className="rounded-xl bg-[#FFF0F3] p-2 text-[#872924]">
                              250 g = Rp12.500
                              <br />
                              <span className="math-expr">→ Rp50 / 1 g</span>
                            </div>
                            <motion.div
                              animate={{ scale: [1, 1.04, 1] }}
                              transition={{ duration: 2, repeat: Infinity }}
                              className="rounded-xl border-2 border-[#80C8AE] bg-[#CDEFE3] p-2 text-[#1D5B47]"
                            >
                              400 g = Rp18.000
                              <br />
                              <span className="math-expr">→ Rp45 / 1 g (Hemat!)</span>
                            </motion.div>
                          </div>
                        </div>
                      )}

                      {/* Recipe Cards */}
                      {activeSection.recipeCards && (
                        <div className="space-y-3">
                          {activeSection.recipeCards.map((rec) => (
                            <div
                              key={rec.dishName}
                              className="rounded-2xl border-2 border-[#EFE2D3] bg-white/95 p-3.5"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-1">
                                <h4 className="font-display text-base font-extrabold text-[#4A354A]">
                                  {rec.dishName}
                                </h4>
                                <span className="text-[11px] font-bold text-[#6B4A14]">
                                  {rec.origin}
                                </span>
                              </div>
                              <p className="mt-1 text-[11px] font-semibold text-[#872924]">
                                {rec.simulationNote}
                              </p>
                              <div className="mt-2 grid grid-cols-2 gap-1.5 text-xs">
                                {rec.ingredients.map((ing) => (
                                  <div
                                    key={ing.name}
                                    className="flex justify-between rounded-lg bg-[#FFF9EC] px-2.5 py-1"
                                  >
                                    <span>{ing.name}</span>
                                    <span className="math-expr text-[#D96860]">{ing.amount}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Travel Routes */}
                      {activeSection.travelRoutes && (
                        <div className="space-y-2">
                          {activeSection.travelRoutes.map((route) => (
                            <div
                              key={route.to}
                              className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#C7DFF8] bg-white/95 px-3.5 py-2.5 text-xs"
                            >
                              <div>
                                <p className="font-bold text-[#4A354A]">
                                  {route.from} → {route.to}
                                </p>
                                <p className="text-[11px] text-[#6B526B]">
                                  {route.culinaryPurpose}
                                </p>
                              </div>
                              <span className="math-expr rounded-full bg-[#DCEBFF] px-3 py-1 text-[#2C4770]">
                                {route.mapDistanceCm} ({route.realDistanceKm} km)
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Business Tips */}
                      {activeSection.businessTips && (
                        <div className="space-y-2.5">
                          {activeSection.businessTips.map((tip) => (
                            <div
                              key={tip.title}
                              className="rounded-2xl border border-[#D7C6F4] bg-white/95 p-3.5 text-xs"
                            >
                              <p className="font-display text-sm font-extrabold text-[#4D3B73]">
                                {tip.title}
                              </p>
                              <p className="mt-1 italic text-[#4A354A]">“{tip.javaneseAdvice}”</p>
                              <p className="mt-0.5 text-[11px] text-[#7A617A]">
                                Terjemahan: {tip.indonesianAdvice}
                              </p>
                              <p className="math-expr mt-1.5 rounded-lg bg-[#F7F3FD] px-2.5 py-1 text-[#4D3B73]">
                                {tip.mathRule}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Knowledge Collection */}
                      {activeSection.knowledgeCollection && (
                        <div className="space-y-2">
                          {activeSection.knowledgeCollection.map((item) => (
                            <div
                              key={item.term}
                              className="rounded-2xl border border-[#EFE2D3] bg-white/95 p-3 text-xs"
                            >
                              <p className="font-display text-sm font-extrabold text-[#D96860]">
                                {item.term}
                              </p>
                              <p className="mt-0.5 text-[#4A354A]">{item.definition}</p>
                              <p className="math-expr mt-1 text-[#6B526B]">Contoh: {item.example}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
          </div>

          {/* Primary CTA placed cleanly ABOVE the bottom book line (no ring overlap) */}
          <div className="relative z-20 flex justify-center border-t-2 border-[#E6D3BE] bg-[#FFF8EA] px-4 py-4 sm:px-6">
            <button
              type="button"
              onClick={() => onStartPraktikNenek(activeSection.id)}
              className="kawaii-btn btn-cta-beacon inline-flex items-center gap-2 bg-[#1D5B47] px-6 py-3 text-xs text-white hover:bg-[#164737] sm:text-sm"
            >
              <ChefHat className="h-4 w-4" />
              {ctaLabel}
            </button>
          </div>

          {/* Bottom Page Navigation */}
          <div className="relative z-20 border-t border-[#E6D3BE] bg-[#FFF4DC] px-4 py-3.5 sm:px-6">
            <div className="flex items-center justify-between gap-2 sm:gap-4">
              <button
                type="button"
                disabled={pageIndex === 0}
                onClick={() => goToPage(pageIndex - 1)}
                className="kawaii-btn inline-flex items-center gap-1.5 border border-[#DFC9B4] bg-white px-3.5 py-2 text-xs text-[#4A354A] disabled:opacity-40 sm:px-4"
              >
                <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                <span>Balik Halaman Sebelumnya</span>
              </button>

              <span className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#8A6D5C] shadow-2xs tabular-nums">
                Bab {pageIndex + 1} / {DIARY_SECTIONS.length}
              </span>

              <button
                type="button"
                disabled={pageIndex >= DIARY_SECTIONS.length - 1}
                onClick={() => goToPage(pageIndex + 1)}
                className="kawaii-btn inline-flex items-center gap-1.5 bg-[#F28B82] px-3.5 py-2 text-xs text-white disabled:opacity-40 sm:px-4"
              >
                <span>Balik Halaman Berikutnya</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
