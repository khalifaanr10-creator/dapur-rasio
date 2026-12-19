import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChefHat,
  ClipboardCheck,
  Sparkles,
} from 'lucide-react';
import { LEVELS_CONFIG } from '../data/curriculum';
import { DIARY_SECTIONS } from '../data/diary';
import { LEVEL_QUESTIONS } from '../data/questions';
import { LevelId, LevelProgress, StageId } from '../types/game';
import { CustomerMessenger } from './CustomerMessenger';
import { LevelChallenge } from './LevelChallenge';
import { PraktikNenekView } from './PraktikNenekView';
import { QuestionPractice } from './QuestionPractice';

interface LevelPlayViewProps {
  levelId: LevelId;
  levelProgress: LevelProgress;
  studentName: string;
  gender: 'cewek' | 'cowok';
  requestedStage?: StageId | null;
  onClearRequestedStage?: () => void;
  autoOpenOrderPopup?: boolean;
  onClearAutoOpenPopup?: () => void;
  onRequestAutoOpenOrderPopup?: () => void;
  onSendWarmupReply: (levelId: LevelId, msgId: string, replyText: string) => void;
  onSelectOrderReply: (levelId: LevelId, replyText: string) => void;
  onCompletePenemuan: (levelId: LevelId) => void;
  onCompletePraktik: (levelId: LevelId) => void;
  onRecordAnswer: (
    levelId: LevelId,
    questionId: string,
    selectedOptionId: string,
    isCorrect: boolean,
    attempts: number,
    firstTryCorrect: boolean
  ) => void;
  onCompleteChallenge: (levelId: LevelId, score: number) => void;
  onOpenDiary: (tabId: string) => void;
  onBackToHub: () => void;
  onGoNextLevel: () => void;
}

export const LevelPlayView: React.FC<LevelPlayViewProps> = ({
  levelId,
  levelProgress,
  studentName,
  gender,
  requestedStage,
  onClearRequestedStage,
  autoOpenOrderPopup = false,
  onClearAutoOpenPopup,
  onSendWarmupReply,
  onSelectOrderReply,
  onCompletePenemuan,
  onCompletePraktik,
  onRecordAnswer,
  onCompleteChallenge,
  onOpenDiary,
  onBackToHub,
  onGoNextLevel,
}) => {
  const cfg = LEVELS_CONFIG[levelId];
  const questions = LEVEL_QUESTIONS[levelId];
  const primaryDiaryId = cfg.diaryUnlockIds[0] || 'catatan_01';
  const diaryExcerpt = DIARY_SECTIONS.find((d) => d.id === primaryDiaryId);

  const [stage, setStage] = useState<StageId>(() => {
    if (requestedStage) return requestedStage;
    if (!levelProgress.praktikDone) return 'praktik';
    if (!levelProgress.orderReplyText) return 'penemuan';
    if (!levelProgress.tantanganDone) return 'tantangan';
    return 'latihan';
  });

  const praktikSectionRef = useRef<HTMLDivElement | null>(null);
  const messengerSectionRef = useRef<HTMLDivElement | null>(null);
  const challengeSectionRef = useRef<HTMLDivElement | null>(null);
  const tantanganDoneBannerRef = useRef<HTMLDivElement | null>(null);
  const latihanSectionRef = useRef<HTMLDivElement | null>(null);
  const prevTantanganDoneRef = useRef<boolean>(levelProgress.tantanganDone);

  useEffect(() => {
    if (requestedStage) {
      setStage(requestedStage);
      onClearRequestedStage?.();
    }
  }, [requestedStage, onClearRequestedStage]);

  useEffect(() => {
    if (stage === 'penemuan' && autoOpenOrderPopup) return;
    const timer = window.setTimeout(() => {
      const targetRef =
        stage === 'praktik'
          ? praktikSectionRef
          : stage === 'penemuan'
            ? messengerSectionRef
            : stage === 'tantangan'
              ? challengeSectionRef
              : latihanSectionRef;
      if (targetRef.current) {
        targetRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [stage, autoOpenOrderPopup]);

  useEffect(() => {
    prevTantanganDoneRef.current = levelProgress.tantanganDone;
  }, [levelId, levelProgress.tantanganDone, stage]);

  const [messengerState, setMessengerState] = useState<
    'idle' | 'success' | 'ratioError' | 'scaleError' | 'unitRateError' | 'generalError'
  >(levelProgress.tantanganDone ? 'success' : 'idle');

  const diaryStepDone = levelProgress.diaryOpened || levelProgress.penemuanDone;
  const orderReplied = Boolean(levelProgress.orderReplyText);
  const allLatihanSolved = questions.every((q) => levelProgress.latihanAnswers[q.id]?.isCorrect);

  return (
    <div className="space-y-5">
      {/* Level Top Bar */}
      <div className="kawaii-card flex flex-wrap items-center justify-between gap-4 bg-white p-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#FFE7B8] px-3 py-0.5 text-xs font-bold text-[#6B4A14]">
              {cfg.numberLabel}
            </span>
            <span className="rounded-full bg-[#CDEFE3] px-3 py-0.5 text-xs font-bold text-[#1D5B47]">
              {cfg.subTopicLabel}
            </span>
            <span className="rounded-full bg-[#FFF0F3] px-3 py-0.5 text-xs font-bold text-[#872924]">
              {cfg.dishName}
            </span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-[#4A354A]">{cfg.title}</h2>
          <p className="text-xs text-[#7A617A]">{cfg.textbookRef}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              onCompletePenemuan(levelId);
              onOpenDiary(primaryDiaryId);
            }}
            className="kawaii-btn inline-flex items-center gap-1.5 border-2 border-[#E6D4C3] bg-[#FFF9EC] px-4 py-2 text-xs text-[#4A354A]"
          >
            <BookOpen className="h-4 w-4 text-[#D96860]" />
            Buka Buku Harian Mbah Joyo
          </button>
          <button
            type="button"
            onClick={onBackToHub}
            className="kawaii-btn inline-flex items-center gap-1.5 border-2 border-[#E6D4C3] bg-white px-4 py-2 text-xs text-[#6B526B]"
          >
            <ArrowLeft className="h-4 w-4" />
            Warung Mbah Joyo
          </button>
        </div>
      </div>

      {/* 4-Stage Ordered Stepper */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            id: 'praktik' as StageId,
            num: 'Tahap 1',
            title: levelId === 'level2' ? 'Simulasi Perjalanan' : 'Praktik Bersama Nenek',
            done: levelProgress.praktikDone,
            unlocked: true,
          },
          {
            id: 'penemuan' as StageId,
            num: 'Tahap 2',
            title: 'Pesan Masuk Pelanggan',
            done: diaryStepDone && orderReplied,
            unlocked: levelProgress.praktikDone,
          },
          {
            id: 'tantangan' as StageId,
            num: 'Tahap 3',
            title: 'Tantangan Misi',
            done: levelProgress.tantanganDone,
            unlocked: levelProgress.praktikDone && orderReplied,
          },
          {
            id: 'latihan' as StageId,
            num: 'Tahap 4',
            title: `Latihan (${questions.length} Soal)`,
            done: allLatihanSolved,
            unlocked:
              (levelProgress.praktikDone && orderReplied && levelProgress.tantanganDone) ||
              allLatihanSolved,
          },
        ].map((st) => {
          const isActive = stage === st.id;
          return (
            <button
              key={st.id}
              type="button"
              disabled={!st.unlocked}
              onClick={() => setStage(st.id)}
              className={`flex items-center justify-between rounded-[18px] border-2 px-4 py-3 text-left transition-all ${
                isActive
                  ? 'border-[#D96860] bg-[#FFF0F3]'
                  : st.unlocked
                    ? 'border-[#EFE2D3] bg-white hover:bg-[#FFF9EC]'
                    : 'cursor-not-allowed border-[#ECE4DC] bg-[#F5EFE9] opacity-70'
              }`}
            >
              <div>
                <p className="text-[11px] font-bold text-[#8A6D8A]">{st.num}</p>
                <p className="font-display text-sm font-extrabold text-[#4A354A]">{st.title}</p>
              </div>
              {st.done && <CheckCircle2 className="h-5 w-5 shrink-0 text-[#1D5B47]" />}
            </button>
          );
        })}
      </div>

      {/* STAGE 1: PRAKTIK BERSAMA NENEK / SIMULASI PERJALANAN (LEVEL 2) */}
      {stage === 'praktik' && (
        <div ref={praktikSectionRef} className="scroll-mt-24">
          <PraktikNenekView
            levelId={levelId}
            isAlreadyDone={levelProgress.praktikDone}
            studentName={studentName}
            gender={gender}
            nextStageLabel="Lanjut ke Pesan Masuk Pelanggan"
            onMarkPraktikDone={() => {
              onCompletePenemuan(levelId);
              onCompletePraktik(levelId);
            }}
            onCompletePraktik={() => {
              onCompletePenemuan(levelId);
              onCompletePraktik(levelId);
              setStage('penemuan');
            }}
          />
        </div>
      )}

      {/* STAGE 2: PESAN MASUK PELANGGAN & RINGKASAN DIARY */}
      {stage === 'penemuan' && (
        <div ref={messengerSectionRef} className="scroll-mt-24 space-y-5">
          <CustomerMessenger
            order={cfg.customerOrder}
            dishName={cfg.dishName}
            dishImage={cfg.imageUrl}
            studentName={studentName}
            warmupReplies={levelProgress.warmupReplies || {}}
            onSendWarmupReply={(msgId, replyText) => onSendWarmupReply(levelId, msgId, replyText)}
            showWarmupInbox={true}
            selectedReply={levelProgress.orderReplyText}
            onSelectReply={(replyText) => {
              onSelectOrderReply(levelId, replyText);
              onCompletePenemuan(levelId);
            }}
            onProceedToChallenge={() => {
              onCompletePenemuan(levelId);
              setStage('tantangan');
            }}
            proceedButtonLabel="Lanjut ke Tantangan Misi"
            feedbackState={messengerState}
            autoOpenPopup={autoOpenOrderPopup}
            onClearAutoOpenPopup={onClearAutoOpenPopup}
          />

          {diaryExcerpt && (
            <div className="kawaii-card bg-[#FFF9EC] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFE7B8] px-3 py-1 text-xs font-bold text-[#6B4A14]">
                    <BookOpen className="h-3.5 w-3.5" /> Petunjuk Mbah Joyo: {diaryExcerpt.tabTitle}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-extrabold text-[#4A354A]">
                    {diaryExcerpt.fullTitle}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onCompletePenemuan(levelId);
                    onOpenDiary(primaryDiaryId);
                  }}
                  className="kawaii-btn inline-flex items-center gap-2 border-2 border-[#B97B56] bg-white px-4 py-2.5 text-xs text-[#4A354A] hover:bg-[#FFF0F3]"
                >
                  <BookOpen className="h-4 w-4 text-[#D96860]" />
                  Baca Ulang Buku Harian Mbah Joyo
                </button>
              </div>

              <div className="mt-3 rounded-2xl border-2 border-[#F5C57A] bg-white px-4 py-3 text-xs font-bold leading-relaxed text-[#6B4A14] sm:text-sm">
                {levelId === 'level1'
                  ? '💡 Jangan lupa cek Catatan 01 di Buku Harian Mbah Joyo agar perbandingan tepung beras, tepung tapioka, dan gulanya tepat ya!'
                  : levelId === 'level2'
                    ? '💡 Jangan lupa cek Catatan 02 di Buku Harian Mbah Joyo agar perhitungan skala peta dan proporsi porsi Soto Lamongan tepat ya!'
                    : levelId === 'level3'
                      ? '💡 Jangan lupa cek Catatan 03 di Buku Harian Mbah Joyo untuk menghitung harga per gram, efisiensi BBM, dan laju memasak!'
                      : '💡 Jangan lupa cek Koleksi Pengetahuan di Buku Harian Mbah Joyo untuk memadukan Rasio, Skala, dan Laju Satuan!'}
              </div>

              {diaryExcerpt.mathContent && (
                <div className="mt-4 rounded-2xl border-2 border-[#D4E9E1] bg-[#F2FBF7] p-4">
                  <p className="font-display text-base font-extrabold text-[#1D5B47]">
                    {diaryExcerpt.mathContent.title}
                  </p>
                  {diaryExcerpt.mathContent.formulaBox && (
                    <p className="math-expr mt-2 rounded-xl bg-white px-3 py-2 text-center text-xs text-[#1D5B47] sm:text-sm">
                      {diaryExcerpt.mathContent.formulaBox}
                    </p>
                  )}
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#F0E2D6] pt-4">
                <p className="text-xs font-semibold text-[#7A617A]">
                  {orderReplied
                    ? 'Pesanan sudah kamu baca, balas & catat! Sekarang lanjut ke Tantangan Misi!'
                    : 'Balas pesan masuk di atas lalu buka dan balas pesan pesanan pelanggan terlebih dahulu.'}
                </p>

                {orderReplied && (
                  <button
                    type="button"
                    onClick={() => {
                      onCompletePenemuan(levelId);
                      setStage('tantangan');
                    }}
                    className="kawaii-btn btn-cta-beacon inline-flex items-center gap-2 bg-[#1D5B47] px-6 py-3 text-sm text-white hover:bg-[#164737]"
                  >
                    <ChefHat className="h-4 w-4" />
                    Lanjut ke Tantangan Misi
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* STAGE 3: TANTANGAN MISI */}
      {stage === 'tantangan' && (
        <div className="space-y-5">
          <CustomerMessenger
            order={cfg.customerOrder}
            dishName={cfg.dishName}
            dishImage={cfg.imageUrl}
            studentName={studentName}
            showWarmupInbox={false}
            selectedReply={levelProgress.orderReplyText}
            onSelectReply={(replyText) => onSelectOrderReply(levelId, replyText)}
            feedbackState={messengerState}
          />

          <div ref={challengeSectionRef} className="scroll-mt-24">
            <LevelChallenge
              levelId={levelId}
              isAlreadyCompleted={levelProgress.tantanganDone}
              studentName={studentName}
              gender={gender}
              onSuccess={(score) => {
                setMessengerState('success');
                onCompleteChallenge(levelId, score);
              }}
              onErrorFeedback={(errType) => setMessengerState(errType)}
            />
          </div>

          {levelProgress.tantanganDone && !allLatihanSolved && (
            <div
              ref={tantanganDoneBannerRef}
              className="kawaii-card scroll-mt-24 flex flex-wrap items-center justify-between gap-4 border-[#80C8AE] bg-[#CDEFE3] p-5"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#1D5B47]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <div>
                  <p className="font-display text-xl font-extrabold text-[#1D5B47]">
                    Tantangan Misi Tuntas! Skor Misi: {levelProgress.tantanganScore} / 100
                  </p>
                  <p className="text-xs font-semibold text-[#2B6E58]">
                    Sekarang lanjutkan ke Tahap 4: Latihan Soal untuk menuntaskan {cfg.numberLabel}!
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStage('latihan')}
                className="kawaii-btn btn-cta-beacon inline-flex items-center gap-2 bg-[#1D5B47] px-6 py-3 text-sm text-white hover:bg-[#164737]"
              >
                Lanjut ke Latihan Soal
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {levelProgress.tantanganDone && (levelProgress.completed || allLatihanSolved) && (
            <div
              ref={tantanganDoneBannerRef}
              className="kawaii-card scroll-mt-24 flex flex-wrap items-center justify-between gap-4 border-[#80C8AE] bg-[#CDEFE3] p-5"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#1D5B47]">
                  <Award className="h-7 w-7" />
                </div>
                <div>
                  <p className="font-display text-xl font-extrabold text-[#1D5B47]">
                    {cfg.numberLabel} Selesai! Skor Level: {levelProgress.score} / 100
                  </p>
                  <p className="text-xs font-semibold text-[#2B6E58]">
                    {levelId === 'level4'
                      ? 'Evaluasi Akhir & Proyek Kreasi C6 kini telah terbuka!'
                      : 'Level berikutnya beserta catatan baru Buku Harian Mbah Joyo telah terbuka!'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onGoNextLevel}
                className="kawaii-btn btn-cta-beacon inline-flex items-center gap-2 bg-[#1D5B47] px-6 py-3 text-sm text-white hover:bg-[#164737]"
              >
                {levelId === 'level4' ? (
                  <>
                    <ClipboardCheck className="h-4 w-4" />
                    Buka Buku Petunjuk & Evaluasi Akhir
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Lanjut ke Level Berikutnya
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      )}

      {/* STAGE 4: LATIHAN SOAL (PALING AKHIR) */}
      {stage === 'latihan' && (
        <div ref={latihanSectionRef} className="scroll-mt-24">
          <QuestionPractice
            questions={questions}
            answers={levelProgress.latihanAnswers}
            title={`Tahap Latihan ${cfg.numberLabel} — ${cfg.subTopicLabel}`}
            subtitle="Selesaikan seluruh soal bertahap di tahap akhir ini untuk menuntaskan level dan membuka tahap berikutnya."
            onRecordAnswer={(qId, sel, ok, att, firstTry) =>
              onRecordAnswer(levelId, qId, sel, ok, att, firstTry)
            }
            onAllCompleted={() => {
              if (levelProgress.tantanganDone) {
                onGoNextLevel();
              } else {
                setStage('tantangan');
              }
            }}
            completeTitle={
              levelProgress.completed
                ? `${cfg.numberLabel} Selesai! Skor Level: ${levelProgress.score} / 100`
                : 'Semua Soal Tahap Latihan Tuntas!'
            }
            completeSubtitle={
              levelProgress.completed
                ? levelId === 'level4'
                  ? 'Evaluasi Akhir & Proyek Kreasi C6 kini telah terbuka!'
                  : 'Level berikutnya beserta catatan baru Buku Harian Mbah Joyo telah terbuka!'
                : 'Lanjutkan ke Tantangan Misi untuk menyelesaikan level ini.'
            }
            completeButtonLabel={
              levelProgress.tantanganDone
                ? levelId === 'level4'
                  ? 'Buka Buku Petunjuk & Evaluasi Akhir'
                  : 'Lanjut ke Level Berikutnya'
                : 'Lanjut ke Tantangan Misi'
            }
          />
        </div>
      )}
    </div>
  );
};
