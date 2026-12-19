import { GameProgress, LevelId } from '../types/game';

const STORAGE_KEY = 'pk_matematika_jatim_v1';
const STUDENTS_REGISTRY_KEY = 'pk_matematika_jatim_students_v1';

export function normalizeStudentKey(fullName: string): string {
  return fullName.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function createInitialProgress(): GameProgress {
  return {
    profile: null,
    prologueDone: false,
    prologueStep: 0,
    visitedRegions: ['bojonegoro'],
    unlockedDiaryIds: ['catatan_01', 'resep_keluarga'],
    readDiaryIds: [],
    levels: {
      level1: {
        unlocked: true,
        completed: false,
        diaryOpened: false,
        penemuanDone: false,
        praktikDone: false,
        warmupReplies: {},
        orderReplyText: '',
        latihanAnswers: {},
        tantanganDone: false,
        tantanganScore: 0,
        score: 0,
      },
      level2: {
        unlocked: false,
        completed: false,
        diaryOpened: false,
        penemuanDone: false,
        praktikDone: false,
        warmupReplies: {},
        orderReplyText: '',
        latihanAnswers: {},
        tantanganDone: false,
        tantanganScore: 0,
        score: 0,
      },
      level3: {
        unlocked: false,
        completed: false,
        diaryOpened: false,
        penemuanDone: false,
        praktikDone: false,
        warmupReplies: {},
        orderReplyText: '',
        latihanAnswers: {},
        tantanganDone: false,
        tantanganScore: 0,
        score: 0,
      },
      level4: {
        unlocked: false,
        completed: false,
        diaryOpened: false,
        penemuanDone: false,
        praktikDone: false,
        warmupReplies: {},
        orderReplyText: '',
        latihanAnswers: {},
        tantanganDone: false,
        tantanganScore: 0,
        score: 0,
      },
    },
    finalEvaluation: {
      unlocked: false,
      completed: false,
      answers: {},
      score: 0,
      c6Project: null,
    },
    lastPlayedAt: new Date().toISOString(),
  };
}

function hydrateProgress(parsed: Partial<GameProgress> | null | undefined): GameProgress {
  const base = createInitialProgress();
  if (!parsed) return base;
  return {
    ...base,
    ...parsed,
    profile: parsed.profile
      ? {
          ...parsed.profile,
          gender: parsed.profile.gender === 'cowok' ? 'cowok' : 'cewek',
        }
      : null,
    levels: {
      level1: { ...base.levels.level1, ...(parsed.levels?.level1 || {}) },
      level2: { ...base.levels.level2, ...(parsed.levels?.level2 || {}) },
      level3: { ...base.levels.level3, ...(parsed.levels?.level3 || {}) },
      level4: { ...base.levels.level4, ...(parsed.levels?.level4 || {}) },
    },
    finalEvaluation: {
      ...base.finalEvaluation,
      ...(parsed.finalEvaluation || {}),
    },
  };
}

function readStudentsRegistry(): Record<string, GameProgress> {
  try {
    const raw = localStorage.getItem(STUDENTS_REGISTRY_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, GameProgress>;
  } catch {
    return {};
  }
}

export function findStudentProgressByName(fullName: string): GameProgress | null {
  const key = normalizeStudentKey(fullName);
  if (!key) return null;

  const registry = readStudentsRegistry();
  if (registry[key]) {
    return hydrateProgress(registry[key]);
  }

  // Fallback check against active single storage key for backwards compatibility
  try {
    const rawActive = localStorage.getItem(STORAGE_KEY);
    if (rawActive) {
      const parsedActive = JSON.parse(rawActive) as GameProgress;
      if (parsedActive?.profile && normalizeStudentKey(parsedActive.profile.fullName) === key) {
        return hydrateProgress(parsedActive);
      }
    }
  } catch {
    // ignore
  }

  return null;
}

export function getResumeLevelTarget(progress: GameProgress): {
  highestLevelId: LevelId;
  highestLevelNumber: number;
  allLevelsDone: boolean;
} {
  const order: LevelId[] = ['level4', 'level3', 'level2', 'level1'];
  for (let i = 0; i < order.length; i++) {
    const id = order[i];
    if (progress.levels[id].unlocked && !progress.levels[id].completed) {
      const num = id === 'level4' ? 4 : id === 'level3' ? 3 : id === 'level2' ? 2 : 1;
      return { highestLevelId: id, highestLevelNumber: num, allLevelsDone: false };
    }
  }
  const allCompleted = (['level1', 'level2', 'level3', 'level4'] as LevelId[]).every(
    (id) => progress.levels[id].completed
  );
  if (allCompleted) {
    return { highestLevelId: 'level4', highestLevelNumber: 4, allLevelsDone: true };
  }
  return { highestLevelId: 'level1', highestLevelNumber: 1, allLevelsDone: false };
}

/**
 * When a returning student logs back into an account that already finished
 * levels/quizzes, keep all saved Latihan Soal & Evaluasi Akhir (15 soal & scores)
 * intact while resetting Praktik Bersama Nenek, Pesan Masuk Pelanggan,
 * Tantangan Misi, and Proyek Kreasi Kuliner C6 so those interactive stages
 * start fresh from the beginning.
 */
export function prepareReturningReplayProgress(existing: GameProgress): GameProgress {
  const levelIds: LevelId[] = ['level1', 'level2', 'level3', 'level4'];
  const nextLevels = { ...existing.levels };

  levelIds.forEach((id) => {
    const lvl = existing.levels[id];
    nextLevels[id] = {
      ...lvl,
      praktikDone: false,
      warmupReplies: {},
      orderReplyText: '',
      tantanganDone: false,
    };
  });

  return {
    ...existing,
    levels: nextLevels,
    finalEvaluation: {
      ...existing.finalEvaluation,
      c6Project: null,
    },
  };
}

export function loadProgress(): GameProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as GameProgress;
    return hydrateProgress(parsed);
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: GameProgress): void {
  try {
    const updated: GameProgress = {
      ...progress,
      lastPlayedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

    if (updated.profile?.fullName) {
      const key = normalizeStudentKey(updated.profile.fullName);
      if (key) {
        const registry = readStudentsRegistry();
        registry[key] = updated;
        localStorage.setItem(STUDENTS_REGISTRY_KEY, JSON.stringify(registry));
      }
    }
  } catch {
    // Ignore storage quota issues safely
  }
}

export function resetProgress(keepProfile: boolean = false): GameProgress {
  const current = loadProgress();
  const fresh = createInitialProgress();
  if (keepProfile && current.profile) {
    fresh.profile = current.profile;
  }
  saveProgress(fresh);
  return fresh;
}

export function getNextLevelId(current: LevelId): LevelId | null {
  if (current === 'level1') return 'level2';
  if (current === 'level2') return 'level3';
  if (current === 'level3') return 'level4';
  return null;
}
