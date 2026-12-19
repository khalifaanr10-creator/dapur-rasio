import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { AnswerRecord, Question } from '../types/game';
import { playCorrectSound } from '../utils/soundEngine';

function getRatioBoxIngredientImage(label?: string): string | null {
  const lower = (label || '').toLowerCase();
  if (lower.includes('tepung beras')) return '/dapur-rasio/src/assets/images/bahan_tepung_beras_1796876806009.jpg';
  if (lower.includes('tapioka')) return '/dapur-rasio/src/assets/images/bahan_tepung_tapioka_1796876805400.jpg';
  if (lower.includes('gula')) return '/dapur-rasio/src/assets/images/bahan_gula_pasir_1796876806436.jpg';
  if (lower.includes('santan')) return '/dapur-rasio/src/assets/images/bahan_santan_cair_1796876806676.jpg';
  if (lower.includes('air matang') || lower.includes('air')) {
    return '/dapur-rasio/src/assets/images/bahan_air_matang_1796881338455.jpg';
  }
  if (lower.includes('pisang')) return '/dapur-rasio/src/assets/images/bahan_pisang_raja_1796876806283.jpg';
  return null;
}

interface QuestionPracticeProps {
  questions: Question[];
  answers: Record<string, AnswerRecord>;
  title: string;
  subtitle: string;
  onRecordAnswer: (
    questionId: string,
    selectedOptionId: string,
    isCorrect: boolean,
    attempts: number,
    firstTryCorrect: boolean
  ) => void;
  onAllCompleted: () => void;
  completeButtonLabel?: string;
  completeTitle?: string;
  completeSubtitle?: string;
}

export const QuestionPractice: React.FC<QuestionPracticeProps> = ({
  questions,
  answers,
  title,
  subtitle,
  onRecordAnswer,
  onAllCompleted,
  completeButtonLabel = 'Lanjut ke Tahap Berikutnya',
  completeTitle = 'Semua Soal Latihan Tuntas!',
  completeSubtitle = 'Hebat! Kamu telah menyelesaikan seluruh soal pada bagian ini.',
}) => {
  const firstUnansweredIndex = questions.findIndex((q) => !answers[q.id]?.isCorrect);
  const [currentIndex, setCurrentIndex] = useState<number>(
    firstUnansweredIndex >= 0 ? firstUnansweredIndex : 0
  );
  const [selectedId, setSelectedId] = useState<string>('');
  const [showHint, setShowHint] = useState<boolean>(false);
  const [localErrorMsg, setLocalErrorMsg] = useState<string>('');
  const [attemptTracker, setAttemptTracker] = useState<Record<string, number>>({});
  const questionCardRef = useRef<HTMLDivElement | null>(null);
  const solutionRef = useRef<HTMLDivElement | null>(null);
  const completeBannerRef = useRef<HTMLDivElement | null>(null);

  const currentQuestion = questions[currentIndex] || questions[0];
  const savedRecord = answers[currentQuestion.id];
  const isSolved = Boolean(savedRecord?.isCorrect);

  const solvedCount = questions.filter((q) => answers[q.id]?.isCorrect).length;
  const allSolved = solvedCount === questions.length;
  const prevAllSolvedRef = useRef<boolean>(allSolved);

  useEffect(() => {
    if (!prevAllSolvedRef.current && allSolved) {
      const timer = window.setTimeout(() => {
        completeBannerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 220);
      return () => window.clearTimeout(timer);
    }
    prevAllSolvedRef.current = allSolved;
  }, [allSolved]);

  const handleSelectQuestion = (idx: number) => {
    setCurrentIndex(idx);
    setSelectedId('');
    setShowHint(false);
    setLocalErrorMsg('');
  };

  const handleCheckAnswer = () => {
    if (!selectedId) {
      setLocalErrorMsg('Pilih salah satu jawaban terlebih dahulu ya!');
      return;
    }

    const prevAttempts = attemptTracker[currentQuestion.id] ?? savedRecord?.attempts ?? 0;
    const nextAttempts = prevAttempts + 1;
    setAttemptTracker((prev) => ({ ...prev, [currentQuestion.id]: nextAttempts }));

    const isCorrect = selectedId === currentQuestion.correctOptionId;
    if (isCorrect) {
      setLocalErrorMsg('');
      playCorrectSound();
      const firstTry = nextAttempts === 1 && !savedRecord;
      onRecordAnswer(currentQuestion.id, selectedId, true, nextAttempts, firstTry);
      window.setTimeout(() => {
        solutionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 150);
    } else {
      setShowHint(true);
      setLocalErrorMsg(
        'Jawabanmu belum tepat, Nak. Baca petunjuk Mbah Joyo di bawah ini dan coba hitung kembali ya!'
      );
      onRecordAnswer(currentQuestion.id, selectedId, false, nextAttempts, false);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      handleSelectQuestion(currentIndex + 1);
      questionCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeVisualAid = currentQuestion.visualAid;

  return (
    <div className="space-y-5">
      {/* Header & Progress Dots */}
      <div className="kawaii-card bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-extrabold text-[#4A354A]">{title}</h3>
            <p className="text-xs text-[#6B526B] sm:text-sm">{subtitle}</p>
          </div>
          <div className="rounded-full bg-[#CDEFE3] px-4 py-1.5 text-xs font-bold text-[#1D5B47]">
            Terselesaikan: {solvedCount} / {questions.length} Soal
          </div>
        </div>

        {/* Numbered Question Navigator */}
        <div className="mt-4 flex flex-wrap gap-2">
          {questions.map((q, idx) => {
            const solved = answers[q.id]?.isCorrect;
            const active = idx === currentIndex;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => handleSelectQuestion(idx)}
                className={`flex h-9 w-9 items-center justify-center rounded-full border-2 font-display text-sm font-bold transition-all ${
                  active
                    ? 'scale-105 border-[#D96860] bg-[#F28B82] text-white'
                    : solved
                      ? 'border-[#80C8AE] bg-[#CDEFE3] text-[#1D5B47]'
                      : 'border-[#EFE2D3] bg-[#FFF9EC] text-[#6B526B] hover:border-[#FFE7B8]'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Question Card (no overflow-hidden or parent transform so sticky question follows scroll cleanly!) */}
      <div ref={questionCardRef} className="kawaii-card bg-white p-5 sm:p-7">
        {/* Sticky Question Prompt Box: follows scroll cleanly without clipping */}
        <div className="sticky top-3 z-20 rounded-2xl border-2 border-[#F5C57A] bg-[#FFFDF9]/98 px-4 py-3.5 shadow-md backdrop-blur-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#FFE7B8] px-3 py-0.5 text-xs font-bold text-[#6B4A14]">
                Soal {currentIndex + 1} dari {questions.length}
              </span>
              <span className="rounded-full bg-[#E9DDFB] px-3 py-0.5 text-xs font-bold text-[#4D3B73]">
                Tingkat Kognitif: {currentQuestion.bloom}
              </span>
            </div>
            {isSolved && (
              <span className="rounded-full bg-[#CDEFE3] px-3 py-0.5 text-xs font-extrabold text-[#1D5B47]">
                ✓ Jawaban Benar! Baca pembahasan di bawah
              </span>
            )}
          </div>

          <p className="mt-2.5 whitespace-pre-line text-sm font-bold leading-relaxed text-[#4A354A] sm:text-base lg:text-lg">
            {currentQuestion.prompt}
          </p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -36 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
          >
            {/* Optional Visual Aid */}
            {activeVisualAid && (
              <div className="mt-4 rounded-2xl border-2 border-[#EFE2D3] bg-[#FFF9EC] p-4">
                <p className="font-display text-sm font-bold text-[#6B526B]">
                  {activeVisualAid.title}
                </p>

                {activeVisualAid.type === 'ratio_boxes' && (() => {
                  const leftImg = getRatioBoxIngredientImage(activeVisualAid.leftLabel);
                  const rightImg = getRatioBoxIngredientImage(activeVisualAid.rightLabel);
                  return (
                    <div className="mt-3 space-y-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="min-w-[140px] text-xs font-bold text-[#4A354A]">
                          {activeVisualAid.leftLabel}:
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {Array.from({ length: activeVisualAid.leftCount || 0 }).map((_, i) =>
                            leftImg ? (
                              <div
                                key={i}
                                className="relative h-12 w-12 overflow-hidden rounded-xl border-2 border-[#D96860] bg-white shadow-2xs"
                                title={`${activeVisualAid.leftLabel} (1 takaran)`}
                              >
                                <img
                                  src={leftImg}
                                  alt={activeVisualAid.leftLabel || 'Bahan'}
                                  referrerPolicy="no-referrer"
                                  className="h-full w-full object-cover"
                                />
                                <span className="absolute right-0.5 bottom-0.5 flex h-5 w-5 items-center justify-center rounded-md bg-[#D96860] text-[11px] font-extrabold text-white shadow-xs">
                                  1
                                </span>
                              </div>
                            ) : (
                              <span
                                key={i}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[#D96860] bg-[#FAD7D4] text-xs font-bold text-[#872924]"
                              >
                                1
                              </span>
                            )
                          )}
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="min-w-[140px] text-xs font-bold text-[#4A354A]">
                          {activeVisualAid.rightLabel}:
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {Array.from({ length: activeVisualAid.rightCount || 0 }).map((_, i) =>
                            rightImg ? (
                              <div
                                key={i}
                                className="relative h-12 w-12 overflow-hidden rounded-xl border-2 border-[#5BA88E] bg-white shadow-2xs"
                                title={`${activeVisualAid.rightLabel} (1 takaran)`}
                              >
                                <img
                                  src={rightImg}
                                  alt={activeVisualAid.rightLabel || 'Bahan'}
                                  referrerPolicy="no-referrer"
                                  className="h-full w-full object-cover"
                                />
                                <span className="absolute right-0.5 bottom-0.5 flex h-5 w-5 items-center justify-center rounded-md bg-[#1D5B47] text-[11px] font-extrabold text-white shadow-xs">
                                  1
                                </span>
                              </div>
                            ) : (
                              <span
                                key={i}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[#5BA88E] bg-[#CDEFE3] text-xs font-bold text-[#1D5B47]"
                              >
                                1
                              </span>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {activeVisualAid.type === 'scale_map' && (
                  <div className="mt-2 flex items-center gap-3 rounded-xl bg-[#DCEBFF] px-4 py-2.5 text-sm font-bold text-[#2C4770]">
                    <span>🗺️</span>
                    <span className="math-expr">{activeVisualAid.scaleText}</span>
                  </div>
                )}

                {(activeVisualAid.type === 'table' ||
                  activeVisualAid.type === 'unit_comparison') &&
                  activeVisualAid.headers &&
                  activeVisualAid.rows && (
                    <div className="mt-3 overflow-x-auto rounded-xl border border-[#E6D4C3] bg-white">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-[#FFE7B8]/70 text-[#4A354A]">
                          <tr>
                            {activeVisualAid.headers.map((h) => (
                              <th key={h} className="px-3.5 py-2 font-display font-bold">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F4E6D8]">
                          {activeVisualAid.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className="px-3.5 py-2 font-semibold text-[#4A354A]">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
              </div>
            )}

            {/* Options */}
            <div className="mt-5 space-y-2.5">
              {currentQuestion.options.map((opt) => {
                const chosenValue = isSolved ? currentQuestion.correctOptionId : selectedId;
                const isSelected = chosenValue === opt.id;
                const isCorrectOpt = opt.id === currentQuestion.correctOptionId;

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={isSolved}
                    onClick={() => {
                      setSelectedId(opt.id);
                      setLocalErrorMsg('');
                    }}
                    className={`flex w-full items-start gap-3 rounded-2xl border-2 px-4 py-3 text-left text-sm transition-all ${
                      isSolved && isCorrectOpt
                        ? 'border-[#5BA88E] bg-[#CDEFE3]/70 font-bold text-[#1D5B47]'
                        : isSelected
                          ? 'border-[#D96860] bg-[#FFF0F3] font-bold text-[#4A354A]'
                          : 'border-[#EFE2D3] bg-[#FFFDF9] text-[#5D455D] hover:border-[#FFE7B8] hover:bg-[#FFF9EC]'
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-display text-xs font-extrabold ${
                        isSolved && isCorrectOpt
                          ? 'bg-[#1D5B47] text-white'
                          : isSelected
                            ? 'bg-[#F28B82] text-white'
                            : 'bg-[#FFE7B8] text-[#6B4A14]'
                      }`}
                    >
                      {opt.id}
                    </span>
                    <span className="pt-0.5 leading-relaxed">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Action Bar */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#E9DDFB] bg-[#F7F3FD] px-4 py-2 text-xs font-bold text-[#4D3B73] hover:bg-[#EDE3FC]"
              >
                <HelpCircle className="h-4 w-4" />
                {showHint ? 'Tutup Petunjuk' : 'Buka Petunjuk'}
              </button>

              {!isSolved ? (
                <button
                  type="button"
                  onClick={handleCheckAnswer}
                  className="kawaii-btn btn-cta-beacon inline-flex items-center gap-2 bg-[#F28B82] px-6 py-2.5 text-sm text-white hover:bg-[#E7776D]"
                >
                  Periksa Jawaban
                </button>
              ) : currentIndex < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="kawaii-btn btn-cta-beacon inline-flex items-center gap-2 bg-[#CDEFE3] px-6 py-2.5 text-sm text-[#1D5B47] hover:bg-[#B8E7D7]"
                >
                  Soal Berikutnya
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : null}
            </div>

            {/* Hint Box */}
            {showHint && !isSolved && (
              <div className="mt-4 flex items-start gap-2.5 rounded-2xl border-2 border-[#E9DDFB] bg-[#F7F3FD] p-4 text-xs leading-relaxed text-[#4D3B73] sm:text-sm">
                <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-[#7A57B8]" />
                <div>
                  <p className="font-display font-bold">Petunjuk dari Buku Harian Mbah Joyo:</p>
                  <p className="mt-0.5">{currentQuestion.hint}</p>
                </div>
              </div>
            )}

            {/* Error Alert */}
            {localErrorMsg && !isSolved && (
              <div className="mt-4 flex items-start gap-2.5 rounded-2xl border-2 border-[#F28B82] bg-[#FFF0F3] p-4 text-xs font-semibold text-[#872924] sm:text-sm">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
                <p>{localErrorMsg}</p>
              </div>
            )}

            {/* Step-by-step Solution after solving */}
            {isSolved && (
              <div
                ref={solutionRef}
                className="mt-5 scroll-mt-24 rounded-2xl border-2 border-[#80C8AE] bg-[#F2FBF7] p-4 sm:p-5"
              >
                <div className="flex items-center gap-2 text-[#1D5B47]">
                  <CheckCircle2 className="h-5 w-5" />
                  <p className="font-display text-base font-extrabold">
                    Benar! Pembahasan Langkah demi Langkah
                  </p>
                </div>
                <ol className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#2D5547] sm:text-sm">
                  {currentQuestion.stepByStepSolution.map((step, i) => (
                    <li key={i}>
                      <strong>Langkah {i + 1}:</strong> {step}
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Complete Stage CTA */}
      {allSolved && (
        <div
          ref={completeBannerRef}
          className="kawaii-card scroll-mt-24 flex flex-wrap items-center justify-between gap-4 border-[#80C8AE] bg-[#CDEFE3] p-5"
        >
          <div className="flex items-center gap-3">
            <Sparkles className="h-7 w-7 text-[#1D5B47]" />
            <div>
              <p className="font-display text-lg font-extrabold text-[#1D5B47]">
                {completeTitle}
              </p>
              <p className="text-xs font-semibold text-[#2B6E58]">{completeSubtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onAllCompleted}
            className="kawaii-btn btn-cta-beacon inline-flex items-center gap-2 bg-[#1D5B47] px-6 py-3 text-sm text-white hover:bg-[#164737]"
          >
            {completeButtonLabel}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};
