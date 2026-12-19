import { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  ClipboardCheck,
  GraduationCap,
  Home,
  LogOut,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  isSoundMuted,
  setupGlobalSoundListeners,
  toggleSoundMuted,
} from './utils/soundEngine';
import { LEVELS_CONFIG } from './data/curriculum';
import { FINAL_EVAL_QUESTIONS, LEVEL_QUESTIONS } from './data/questions';
import {
  AppView,
  C6ProjectSubmission,
  GameProgress,
  LevelId,
  StageId,
  StudentProfile,
} from './types/game';
import { computeFinalQuizScore, computeLevelScore } from './utils/scoring';
import {
  createInitialProgress,
  findStudentProgressByName,
  getNextLevelId,
  getResumeLevelTarget,
  loadProgress,
  prepareReturningReplayProgress,
  resetProgress,
  saveProgress,
} from './utils/storage';
import { LandingScreen } from './components/LandingScreen';
import { PrologueView } from './components/PrologueView';
import { WorkshopHub } from './components/WorkshopHub';
import { LevelPlayView } from './components/LevelPlayView';
import { DiaryReaderView } from './components/DiaryReaderView';
import { FinalEvaluationView } from './components/FinalEvaluationView';
import { ReportDashboardView } from './components/ReportDashboardView';
import { OrientationRoomView } from './components/OrientationRoomView';

function getDiaryTabForLevel(levelId: LevelId): string {
  if (levelId === 'level1') return 'catatan_01';
  if (levelId === 'level2') return 'catatan_02';
  if (levelId === 'level3') return 'catatan_03';
  return 'koleksi_pengetahuan';
}

export default function App() {
  const [progress, setProgress] = useState<GameProgress>(() => loadProgress());
  const [view, setView] = useState<AppView>(() => {
    const initial = loadProgress();
    if (!initial.profile) return 'landing';
    if (!initial.prologueDone) return 'prologue';
    return 'hub';
  });
  const [activeLevelId, setActiveLevelId] = useState<LevelId>('level1');
  const [diaryInitialTab, setDiaryInitialTab] = useState<string>('catatan_01');
  const [diaryReturnTarget, setDiaryReturnTarget] = useState<LevelId | 'final_eval' | null>(null);
  const [requestedStage, setRequestedStage] = useState<StageId | null>(null);
  const [autoOpenOrderPopup, setAutoOpenOrderPopup] = useState<boolean>(false);
  const [soundMuted, setSoundMuted] = useState<boolean>(() => isSoundMuted());

  useEffect(() => {
    return setupGlobalSoundListeners();
  }, []);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Automatic smooth scroll to top whenever view, level, or prologue step changes
  useEffect(() => {
    if (view === 'level' && autoOpenOrderPopup) return;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view, activeLevelId, progress.prologueStep, autoOpenOrderPopup]);

  const openLevelWithDiary = (levelId: LevelId, currentProgressState?: GameProgress) => {
    const stateToCheck = currentProgressState || progress;
    if (!stateToCheck.levels[levelId].unlocked) return;

    const cfg = LEVELS_CONFIG[levelId];
    const diaryTab = getDiaryTabForLevel(levelId);

    setProgress((prev) => {
      const currentLvl = prev.levels[levelId];
      const allLatihanDone = LEVEL_QUESTIONS[levelId].every(
        (q) => currentLvl.latihanAnswers[q.id]?.isCorrect
      );
      const shouldResetInteractiveStages = currentLvl.completed || allLatihanDone;

      return {
        ...prev,
        unlockedDiaryIds: Array.from(
          new Set([...prev.unlockedDiaryIds, ...cfg.diaryUnlockIds, diaryTab])
        ),
        visitedRegions: Array.from(new Set([...prev.visitedRegions, ...cfg.regionUnlockIds])),
        levels: {
          ...prev.levels,
          [levelId]: {
            ...currentLvl,
            diaryOpened: true,
            penemuanDone: true,
            ...(shouldResetInteractiveStages
              ? {
                  praktikDone: false,
                  warmupReplies: {},
                  orderReplyText: '',
                  tantanganDone: false,
                }
              : {}),
          },
        },
      };
    });

    setActiveLevelId(levelId);
    setDiaryInitialTab(diaryTab);
    setDiaryReturnTarget(levelId);
    setView('diary');
  };

  const openFinalEvalWithDiary = () => {
    setProgress((prev) => ({
      ...prev,
      unlockedDiaryIds: Array.from(new Set([...prev.unlockedDiaryIds, 'koleksi_pengetahuan'])),
    }));
    setDiaryInitialTab('koleksi_pengetahuan');
    setDiaryReturnTarget('final_eval');
    setView('diary');
  };

  const handleStartOrContinue = (profile: StudentProfile) => {
    const existing = findStudentProgressByName(profile.fullName);

    if (existing) {
      const prepared = prepareReturningReplayProgress(existing);
      const updatedExisting: GameProgress = {
        ...prepared,
        profile: {
          ...profile,
          createdAt: existing.profile?.createdAt || profile.createdAt,
        },
      };
      setProgress(updatedExisting);

      if (!updatedExisting.prologueDone) {
        setView('orientation');
        return;
      }

      const resume = getResumeLevelTarget(updatedExisting);
      if (resume.allLevelsDone) {
        if (updatedExisting.finalEvaluation.unlocked && !updatedExisting.finalEvaluation.completed) {
          openFinalEvalWithDiary();
        } else {
          setView('hub');
        }
      } else {
        // Automatically take student straight to their saved highest unlocked level & open its Diary!
        openLevelWithDiary(resume.highestLevelId, updatedExisting);
      }
    } else {
      // Brand new student starts from the very beginning
      const fresh = createInitialProgress();
      fresh.profile = profile;
      setProgress(fresh);
      setActiveLevelId('level1');
      setView('orientation');
    }
  };

  const handleResetAll = () => {
    const fresh = resetProgress(false);
    setProgress(fresh);
    setView('landing');
  };

  const handlePrologueComplete = () => {
    setProgress((prev) => ({
      ...prev,
      prologueDone: true,
      prologueStep: 3,
      unlockedDiaryIds: Array.from(
        new Set([...prev.unlockedDiaryIds, 'catatan_01', 'resep_keluarga'])
      ),
    }));
    setView('hub');
  };

  const handleSendWarmupReply = (levelId: LevelId, msgId: string, replyText: string) => {
    setProgress((prev) => ({
      ...prev,
      levels: {
        ...prev.levels,
        [levelId]: {
          ...prev.levels[levelId],
          warmupReplies: {
            ...(prev.levels[levelId].warmupReplies || {}),
            [msgId]: replyText,
          },
        },
      },
    }));
  };

  const handleSelectOrderReply = (levelId: LevelId, replyText: string) => {
    setProgress((prev) => ({
      ...prev,
      levels: {
        ...prev.levels,
        [levelId]: {
          ...prev.levels[levelId],
          orderReplyText: replyText,
          diaryOpened: true,
          penemuanDone: true,
        },
      },
    }));
  };

  const handleCompletePenemuan = (levelId: LevelId) => {
    setProgress((prev) => ({
      ...prev,
      levels: {
        ...prev.levels,
        [levelId]: {
          ...prev.levels[levelId],
          diaryOpened: true,
          penemuanDone: true,
        },
      },
    }));
  };

  const handleCompletePraktik = (levelId: LevelId) => {
    setProgress((prev) => ({
      ...prev,
      levels: {
        ...prev.levels,
        [levelId]: {
          ...prev.levels[levelId],
          praktikDone: true,
        },
      },
    }));
  };

  const handleContinueFromDiary = (diaryId?: string) => {
    if (diaryReturnTarget === 'final_eval') {
      setDiaryReturnTarget(null);
      setView('final_eval');
      return;
    }

    let targetLevel: LevelId = diaryReturnTarget || activeLevelId;
    if (!diaryReturnTarget) {
      if (diaryId === 'catatan_01' && progress.levels.level1.unlocked) targetLevel = 'level1';
      else if (diaryId === 'catatan_02' && progress.levels.level2.unlocked) targetLevel = 'level2';
      else if (diaryId === 'catatan_03' && progress.levels.level3.unlocked) targetLevel = 'level3';
      else if (diaryId === 'koleksi_pengetahuan' && progress.levels.level4.unlocked) {
        targetLevel = 'level4';
      }
    }

    const lvlProgress = progress.levels[targetLevel];
    setActiveLevelId(targetLevel);
    setProgress((prev) => ({
      ...prev,
      levels: {
        ...prev.levels,
        [targetLevel]: {
          ...prev.levels[targetLevel],
          diaryOpened: true,
          penemuanDone: true,
        },
      },
    }));

    // Flow: Diary Kakek -> 1. Praktik Bersama Nenek -> 2. Pesan Masuk Pelanggan -> 3. Tantangan Misi -> 4. Latihan Soal
    const allLatihanDone = LEVEL_QUESTIONS[targetLevel].every(
      (q) => lvlProgress.latihanAnswers[q.id]?.isCorrect
    );
    if (!lvlProgress.praktikDone) {
      setRequestedStage('praktik');
      setAutoOpenOrderPopup(false);
    } else if (!lvlProgress.orderReplyText) {
      setRequestedStage('penemuan');
      setAutoOpenOrderPopup(false);
    } else if (!lvlProgress.tantanganDone) {
      setRequestedStage('tantangan');
      setAutoOpenOrderPopup(false);
    } else if (!allLatihanDone) {
      setRequestedStage('latihan');
      setAutoOpenOrderPopup(false);
    } else {
      setRequestedStage('praktik');
      setAutoOpenOrderPopup(false);
    }
    setDiaryReturnTarget(null);
    setView('level');
  };

  const handleRecordLevelAnswer = (
    levelId: LevelId,
    questionId: string,
    selectedOptionId: string,
    isCorrect: boolean,
    attempts: number,
    firstTryCorrect: boolean
  ) => {
    setProgress((prev) => {
      const currentLevel = prev.levels[levelId];
      const existingAns = currentLevel.latihanAnswers[questionId];
      const mergedRecord = existingAns?.isCorrect
        ? existingAns
        : { selectedOptionId, isCorrect, attempts, firstTryCorrect };

      const updatedAnswers = {
        ...currentLevel.latihanAnswers,
        [questionId]: mergedRecord,
      };
      const allLatihanDone = LEVEL_QUESTIONS[levelId].every(
        (q) => updatedAnswers[q.id]?.isCorrect
      );
      const levelNowCompleted =
        currentLevel.completed || (currentLevel.tantanganDone && allLatihanDone);
      const newScore = computeLevelScore(
        updatedAnswers,
        LEVEL_QUESTIONS[levelId].length,
        currentLevel.tantanganDone,
        currentLevel.tantanganScore
      );

      const nextLvl = getNextLevelId(levelId);
      const nextLevelsState = {
        ...prev.levels,
        [levelId]: {
          ...currentLevel,
          latihanAnswers: updatedAnswers,
          completed: levelNowCompleted,
          score: newScore,
        },
      };

      const extraDiaryIds: string[] = [];
      const extraRegions: string[] = [];

      if (levelNowCompleted && nextLvl) {
        nextLevelsState[nextLvl] = {
          ...nextLevelsState[nextLvl],
          unlocked: true,
        };
        extraDiaryIds.push(...LEVELS_CONFIG[nextLvl].diaryUnlockIds);
        extraRegions.push(...LEVELS_CONFIG[nextLvl].regionUnlockIds);
      }

      const unlockFinalEval =
        prev.finalEvaluation.unlocked || (levelNowCompleted && levelId === 'level4');

      return {
        ...prev,
        levels: nextLevelsState,
        unlockedDiaryIds: Array.from(new Set([...prev.unlockedDiaryIds, ...extraDiaryIds])),
        visitedRegions: Array.from(new Set([...prev.visitedRegions, ...extraRegions])),
        finalEvaluation: {
          ...prev.finalEvaluation,
          unlocked: unlockFinalEval,
        },
      };
    });
  };

  const handleCompleteChallenge = (levelId: LevelId, tantanganScore: number) => {
    setProgress((prev) => {
      const currentLevel = prev.levels[levelId];
      const bestChallengeScore = Math.max(currentLevel.tantanganScore, tantanganScore);
      const allLatihanDone = LEVEL_QUESTIONS[levelId].every(
        (q) => currentLevel.latihanAnswers[q.id]?.isCorrect
      );
      const levelNowCompleted = currentLevel.completed || allLatihanDone;
      const newScore = computeLevelScore(
        currentLevel.latihanAnswers,
        LEVEL_QUESTIONS[levelId].length,
        true,
        bestChallengeScore
      );

      const nextLvl = getNextLevelId(levelId);
      const nextLevelsState = {
        ...prev.levels,
        [levelId]: {
          ...currentLevel,
          tantanganDone: true,
          tantanganScore: bestChallengeScore,
          completed: levelNowCompleted,
          score: newScore,
        },
      };

      const extraDiaryIds: string[] = [];
      const extraRegions: string[] = [];

      if (levelNowCompleted && nextLvl) {
        nextLevelsState[nextLvl] = {
          ...nextLevelsState[nextLvl],
          unlocked: true,
        };
        extraDiaryIds.push(...LEVELS_CONFIG[nextLvl].diaryUnlockIds);
        extraRegions.push(...LEVELS_CONFIG[nextLvl].regionUnlockIds);
      }

      const unlockFinalEval =
        prev.finalEvaluation.unlocked || (levelNowCompleted && levelId === 'level4');

      return {
        ...prev,
        levels: nextLevelsState,
        unlockedDiaryIds: Array.from(new Set([...prev.unlockedDiaryIds, ...extraDiaryIds])),
        visitedRegions: Array.from(new Set([...prev.visitedRegions, ...extraRegions])),
        finalEvaluation: {
          ...prev.finalEvaluation,
          unlocked: unlockFinalEval,
        },
      };
    });
  };

  const handleGoNextFromLevel = () => {
    const next = getNextLevelId(activeLevelId);
    if (next && progress.levels[next].unlocked) {
      openLevelWithDiary(next);
    } else {
      openFinalEvalWithDiary();
    }
  };

  const handleRecordEvalAnswer = (
    questionId: string,
    selectedOptionId: string,
    isCorrect: boolean,
    attempts: number,
    firstTryCorrect: boolean
  ) => {
    setProgress((prev) => {
      const existing = prev.finalEvaluation.answers[questionId];
      const merged = existing?.isCorrect
        ? existing
        : { selectedOptionId, isCorrect, attempts, firstTryCorrect };
      const updatedAnswers = {
        ...prev.finalEvaluation.answers,
        [questionId]: merged,
      };
      const quizScore = computeFinalQuizScore(updatedAnswers);
      const allEvalDone = FINAL_EVAL_QUESTIONS.every((q) => updatedAnswers[q.id]?.isCorrect);
      return {
        ...prev,
        finalEvaluation: {
          ...prev.finalEvaluation,
          answers: updatedAnswers,
          score: quizScore,
          completed: prev.finalEvaluation.completed || allEvalDone,
        },
      };
    });
  };

  const handleCompleteQuiz = () => {
    setProgress((prev) => ({
      ...prev,
      finalEvaluation: {
        ...prev.finalEvaluation,
        completed: true,
        score: computeFinalQuizScore(prev.finalEvaluation.answers),
      },
    }));
  };

  const handleSubmitC6Project = (submission: C6ProjectSubmission) => {
    setProgress((prev) => ({
      ...prev,
      finalEvaluation: {
        ...prev.finalEvaluation,
        c6Project: submission,
      },
    }));
  };

  const handleMarkDiaryRead = (diaryId: string) => {
    setProgress((prev) => ({
      ...prev,
      readDiaryIds: prev.readDiaryIds.includes(diaryId)
        ? prev.readDiaryIds
        : [...prev.readDiaryIds, diaryId],
    }));
  };

  if (view === 'landing') {
    return (
      <LandingScreen
        progress={progress}
        onStartOrContinue={handleStartOrContinue}
        onResetAll={handleResetAll}
      />
    );
  }

  if (view === 'orientation' && progress.profile) {
    return (
      <OrientationRoomView
        profile={progress.profile}
        alreadyDonePrologue={progress.prologueDone}
        onContinue={() => {
          if (progress.prologueDone) {
            setView('hub');
          } else {
            setView('prologue');
          }
        }}
      />
    );
  }

  if (view === 'prologue') {
    return (
      <PrologueView
        currentStep={progress.prologueStep}
        studentName={progress.profile?.fullName || 'Petualang'}
        gender={progress.profile?.gender || 'cewek'}
        onStepChange={(step) => setProgress((prev) => ({ ...prev, prologueStep: step }))}
        onComplete={handlePrologueComplete}
      />
    );
  }

  const diaryButtonLabel =
    diaryReturnTarget === 'final_eval'
      ? 'Mulai Evaluasi Akhir (Level 5) →'
      : diaryReturnTarget
        ? !progress.levels[diaryReturnTarget].praktikDone
          ? diaryReturnTarget === 'level2'
            ? 'Mulai Simulasi Perjalanan & Peta →'
            : 'Mulai Praktik Bersama Nenek →'
          : !progress.levels[diaryReturnTarget].orderReplyText
            ? 'Lihat Pesan Masuk Pelanggan →'
            : !progress.levels[diaryReturnTarget].tantanganDone
              ? 'Lanjutkan Tantangan Misi →'
              : !LEVEL_QUESTIONS[diaryReturnTarget].every(
                    (q) => progress.levels[diaryReturnTarget].latihanAnswers[q.id]?.isCorrect
                  )
                ? 'Lanjutkan Latihan Soal →'
                : 'Masuk ke Level Ini →'
        : 'Mulai Praktik Bersama Nenek →';

  return (
    <div className="min-h-screen bg-[#FFF9EC] pb-12">
      {/* Top Game Navigation Bar (normal flow so sticky soal & misi never get covered or clipped) */}
      <header className="relative z-30 border-b-2 border-[#EFE2D3] bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setView('hub')}
              className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFE7B8] text-xl transition-transform hover:scale-105"
              aria-label="Kembali ke Warung Mbah Joyo"
            >
              🍲
            </button>
            <div>
              <p className="font-display text-base font-extrabold leading-tight text-[#4A354A]">
                Dapur Rasio
              </p>
              <p className="text-[11px] font-bold text-[#7A617A]">
                {progress.profile?.fullName} • {progress.profile?.className}
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'hub' as AppView, label: 'Warung Mbah Joyo', icon: Home },
              { id: 'orientation' as AppView, label: 'CP, TP & Alur', icon: GraduationCap },
              { id: 'diary' as AppView, label: 'Buku Harian', icon: BookOpen },
              { id: 'final_eval' as AppView, label: 'Evaluasi & C6', icon: ClipboardCheck },
              { id: 'report' as AppView, label: 'Rapor & Sertifikat', icon: Award },
            ].map((nav) => {
              const Icon = nav.icon;
              const isActive = view === nav.id;
              return (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => {
                    if (nav.id === 'final_eval' && progress.finalEvaluation.unlocked) {
                      openFinalEvalWithDiary();
                    } else {
                      setDiaryReturnTarget(null);
                      setView(nav.id);
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-display text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-[#F28B82] text-white shadow-xs'
                      : 'bg-[#FFF9EC] text-[#5D455D] hover:bg-[#FFE7B8]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {nav.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setSoundMuted(toggleSoundMuted())}
              className={`inline-flex items-center gap-1 rounded-full border px-3 py-2 text-xs font-bold transition-all ${
                soundMuted
                  ? 'border-[#E6D4C3] bg-[#F5EFE9] text-[#8A7A8A]'
                  : 'border-[#9AD8C2] bg-[#F2FBF7] text-[#1D5B47]'
              }`}
              title={soundMuted ? 'Aktifkan Suara & Backsound' : 'Matikan Suara & Backsound'}
            >
              {soundMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              {soundMuted ? 'Senyap' : 'Suara'}
            </button>

            <button
              type="button"
              onClick={() => setView('landing')}
              className="inline-flex items-center gap-1 rounded-full border border-[#EFE2D3] bg-white px-3 py-2 text-xs font-bold text-[#7A617A] hover:bg-[#FFF0F3]"
              title="Kembali ke Halaman Depan / Ganti Siswa"
            >
              <LogOut className="h-3.5 w-3.5" />
              Beranda Awal
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        {view === 'hub' && (
          <WorkshopHub
            progress={progress}
            onSelectLevel={(lvlId) => openLevelWithDiary(lvlId)}
            onOpenFinalEval={openFinalEvalWithDiary}
            onOpenReport={() => setView('report')}
            onReplayPrologue={() => {
              setProgress((prev) => ({ ...prev, prologueStep: 0 }));
              setView('prologue');
            }}
          />
        )}

        {view === 'level' && (
          <LevelPlayView
            key={activeLevelId}
            levelId={activeLevelId}
            levelProgress={progress.levels[activeLevelId]}
            studentName={progress.profile?.fullName || 'Siswa'}
            gender={progress.profile?.gender || 'cewek'}
            requestedStage={requestedStage}
            onClearRequestedStage={() => setRequestedStage(null)}
            autoOpenOrderPopup={autoOpenOrderPopup}
            onClearAutoOpenPopup={() => setAutoOpenOrderPopup(false)}
            onRequestAutoOpenOrderPopup={() => setAutoOpenOrderPopup(true)}
            onSendWarmupReply={handleSendWarmupReply}
            onSelectOrderReply={handleSelectOrderReply}
            onCompletePenemuan={handleCompletePenemuan}
            onCompletePraktik={handleCompletePraktik}
            onRecordAnswer={handleRecordLevelAnswer}
            onCompleteChallenge={handleCompleteChallenge}
            onOpenDiary={(tabId) => {
              setDiaryInitialTab(tabId);
              setDiaryReturnTarget(activeLevelId);
              setView('diary');
            }}
            onBackToHub={() => setView('hub')}
            onGoNextLevel={handleGoNextFromLevel}
          />
        )}

        {view === 'diary' && (
          <DiaryReaderView
            unlockedDiaryIds={progress.unlockedDiaryIds}
            readDiaryIds={progress.readDiaryIds}
            initialTabId={diaryInitialTab}
            ctaLabel={diaryButtonLabel}
            onMarkRead={handleMarkDiaryRead}
            onStartPraktikNenek={handleContinueFromDiary}
          />
        )}

        {view === 'final_eval' && (
          <FinalEvaluationView
            finalEvaluation={progress.finalEvaluation}
            studentName={progress.profile?.fullName || 'Siswa'}
            gender={progress.profile?.gender || 'cewek'}
            onRecordEvalAnswer={handleRecordEvalAnswer}
            onCompleteQuiz={handleCompleteQuiz}
            onSubmitC6Project={handleSubmitC6Project}
            onOpenReport={() => setView('report')}
            onBackToHub={() => setView('hub')}
          />
        )}

        {view === 'report' && (
          <ReportDashboardView progress={progress} onBackToHub={() => setView('hub')} />
        )}
      </main>
    </div>
  );
}
