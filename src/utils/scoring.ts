import { FINAL_EVAL_QUESTIONS, LEVEL_QUESTIONS } from '../data/questions';
import {
  BloomLevel,
  C6ProjectSubmission,
  GameProgress,
  LevelId,
  Question,
  SubTopic,
} from '../types/game';

export interface PredicateInfo {
  label: 'Sangat Baik' | 'Baik' | 'Berkembang' | 'Perlu Bimbingan';
  indicator: 'Hijau' | 'Kuning' | 'Merah';
  description: string;
  badgeBg: string;
  badgeText: string;
}

export function getPredicate(score: number): PredicateInfo {
  if (score >= 85) {
    return {
      label: 'Sangat Baik',
      indicator: 'Hijau',
      description: 'Penguasaan konsep sangat kuat dan siap menerapkan di berbagai situasi.',
      badgeBg: 'bg-[#CDEFE3]',
      badgeText: 'text-[#1D5B47]',
    };
  }
  if (score >= 75) {
    return {
      label: 'Baik',
      indicator: 'Hijau',
      description: 'Sudah memahami konsep inti dengan baik; terus pertahankan ketelitian!',
      badgeBg: 'bg-[#CDEFE3]',
      badgeText: 'text-[#1D5B47]',
    };
  }
  if (score >= 60) {
    return {
      label: 'Berkembang',
      indicator: 'Kuning',
      description: 'Pemahaman mulai terbentuk, namun masih perlu latihan berulang agar konsisten.',
      badgeBg: 'bg-[#FFE7B8]',
      badgeText: 'text-[#734A12]',
    };
  }
  return {
    label: 'Perlu Bimbingan',
    indicator: 'Merah',
    description: 'Disarankan membaca kembali Buku Harian Mbah Joyo dan mengulang latihan bertahap.',
    badgeBg: 'bg-[#FAD7D4]',
    badgeText: 'text-[#872924]',
  };
}

export function computeLevelScore(
  latihanAnswers: GameProgress['levels']['level1']['latihanAnswers'],
  totalQuestions: number,
  tantanganDone: boolean,
  tantanganScore: number
): number {
  if (totalQuestions === 0) return 0;
  let earnedPoints = 0;
  Object.values(latihanAnswers).forEach((ans) => {
    if (ans.isCorrect) {
      if (ans.firstTryCorrect) {
        earnedPoints += 1;
      } else if (ans.attempts === 2) {
        earnedPoints += 0.8;
      } else {
        earnedPoints += 0.65;
      }
    }
  });
  const latihanPercent = (earnedPoints / totalQuestions) * 100;
  if (!tantanganDone) {
    return Math.round(latihanPercent * 0.6);
  }
  return Math.round(latihanPercent * 0.6 + tantanganScore * 0.4);
}

export function computeFinalQuizScore(
  answers: GameProgress['finalEvaluation']['answers']
): number {
  const total = FINAL_EVAL_QUESTIONS.length;
  if (total === 0) return 0;
  let earned = 0;
  FINAL_EVAL_QUESTIONS.forEach((q) => {
    const rec = answers[q.id];
    if (rec?.isCorrect) {
      earned += rec.firstTryCorrect ? 1 : 0.75;
    }
  });
  return Math.round((earned / total) * 100);
}

export function gradeC6Project(input: Omit<C6ProjectSubmission, 'submitted' | 'score' | 'feedback'>): {
  score: number;
  feedback: string[];
} {
  let score = 0;
  const feedback: string[] = [];

  if (input.dishName.trim().length >= 3 && input.originCity.trim().length >= 3) {
    score += 15;
    feedback.push('Identitas kuliner daerah Jawa Timur terdefinisi dengan jelas (+15 poin).');
  } else {
    feedback.push('Lengkapi nama hidangan dan asal kota/kabupaten di Jawa Timur.');
  }

  if (
    input.basePortions > 0 &&
    input.targetPortions > 0 &&
    input.ingredientAAmount > 0 &&
    input.ingredientBAmount > 0 &&
    input.ingredientAName.trim() &&
    input.ingredientBName.trim()
  ) {
    score += 25;
    const scaleFactor = +(input.targetPortions / input.basePortions).toFixed(2);
    feedback.push(
      `Komposisi rasio ${input.ingredientAName} : ${input.ingredientBName} = ${input.ingredientAAmount} : ${input.ingredientBAmount} valid dengan faktor skala porsi ${scaleFactor}× (+25 poin).`
    );
  } else {
    feedback.push('Pastikan jumlah porsi dan takaran kedua bahan bernilai positif.');
  }

  if (input.mapScaleDenominator >= 1000 && input.mapDistanceCm > 0) {
    score += 20;
    const realKm = +(
      (input.mapDistanceCm * input.mapScaleDenominator) /
      100000
    ).toFixed(2);
    feedback.push(
      `Perhitungan skala peta 1 : ${input.mapScaleDenominator.toLocaleString('id-ID')} untuk ${input.mapDistanceCm} cm = ${realKm} km valid (+20 poin).`
    );
  } else {
    feedback.push('Isi penyebut skala peta (minimal 1.000) dan jarak peta (> 0 cm).');
  }

  if (input.packWeightGram > 0 && input.packPriceRp > 0 && input.supplierName.trim()) {
    score += 20;
    const pricePerGram = +(input.packPriceRp / input.packWeightGram).toFixed(2);
    feedback.push(
      `Laju perubahan satuan pemasok "${input.supplierName}" tercatat sebesar Rp${pricePerGram.toLocaleString('id-ID')}/gram (+20 poin).`
    );
  } else {
    feedback.push('Isi nama pemasok, berat kemasan, dan harga total yang valid.');
  }

  const lowerExp = input.explanation.toLowerCase();
  const hasMathKeywords =
    lowerExp.includes('rasio') ||
    lowerExp.includes('skala') ||
    lowerExp.includes('satuan') ||
    lowerExp.includes('perbandingan') ||
    lowerExp.includes('porsi');
  if (input.explanation.trim().length >= 30 && hasMathKeywords) {
    score += 20;
    feedback.push('Penjelasan alasan matematis (C6) terhubung baik dengan konsep Bab 3 (+20 poin).');
  } else if (input.explanation.trim().length >= 15) {
    score += 10;
    feedback.push('Penjelasan cukup baik (+10 poin); sertakan istilah rasio, skala, dan laju satuan agar maksimal.');
  } else {
    feedback.push('Tambahkan uraian alasan matematis minimal 30 karakter.');
  }

  return { score: Math.min(100, score), feedback };
}

export interface SubTopicStat {
  subTopic: SubTopic;
  label: string;
  shortLabel: string;
  answeredCount: number;
  correctCount: number;
  firstTryCount: number;
  mistakeCount: number;
  wrongQuestionsCount: number;
  accuracyPercent: number;
  status: PredicateInfo;
  needsImprovement: boolean;
  recommendation: string;
}

export interface BloomStat {
  bloom: BloomLevel;
  label: string;
  totalAttempted: number;
  correctCount: number;
  percent: number;
}

export interface OverallReportData {
  overallScore: number;
  predicate: PredicateInfo;
  completedLevelsCount: number;
  totalCorrectQuestions: number;
  totalAnsweredQuestions: number;
  subTopicStats: SubTopicStat[];
  bloomStats: BloomStat[];
  isCertificateUnlocked: boolean;
}

const BLOOM_LABELS: Record<BloomLevel, string> = {
  C1: 'C1 — Mengingat',
  C2: 'C2 — Memahami',
  C3: 'C3 — Menerapkan',
  C4: 'C4 — Menganalisis',
  C5: 'C5 — Mengevaluasi',
  C6: 'C6 — Mencipta',
};

const SUBTOPIC_NAMES: Record<SubTopic, string> = {
  konsep_rasio: 'Subbab A: Konsep Rasio',
  skala: 'Subbab B: Skala & Proporsi',
  laju_perubahan_satuan: 'Subbab C: Laju Perubahan Satuan',
  integrasi: 'Integrasi Seluruh Bab 3',
};

const SUBTOPIC_SHORT_NAMES: Record<SubTopic, string> = {
  konsep_rasio: 'Konsep Rasio',
  skala: 'Skala & Proporsi',
  laju_perubahan_satuan: 'Laju Satuan',
  integrasi: 'Integrasi Bab 3',
};

export function computeOverallReport(progress: GameProgress): OverallReportData {
  const allLevelIds: LevelId[] = ['level1', 'level2', 'level3', 'level4'];
  const completedLevelsCount = allLevelIds.filter((id) => progress.levels[id].completed).length;

  // Gather all answered question records paired with question metadata
  const questionMap = new Map<string, Question>();
  allLevelIds.forEach((lvl) => {
    LEVEL_QUESTIONS[lvl].forEach((q) => questionMap.set(q.id, q));
  });
  FINAL_EVAL_QUESTIONS.forEach((q) => questionMap.set(q.id, q));

  const subBuckets: Record<
    SubTopic,
    {
      answered: number;
      correct: number;
      firstTry: number;
      mistakes: number;
      wrongQuestions: number;
      missedConcepts: string[];
    }
  > = {
    konsep_rasio: { answered: 0, correct: 0, firstTry: 0, mistakes: 0, wrongQuestions: 0, missedConcepts: [] },
    skala: { answered: 0, correct: 0, firstTry: 0, mistakes: 0, wrongQuestions: 0, missedConcepts: [] },
    laju_perubahan_satuan: {
      answered: 0,
      correct: 0,
      firstTry: 0,
      mistakes: 0,
      wrongQuestions: 0,
      missedConcepts: [],
    },
    integrasi: { answered: 0, correct: 0, firstTry: 0, mistakes: 0, wrongQuestions: 0, missedConcepts: [] },
  };

  const bloomBuckets: Record<BloomLevel, { attempted: number; correct: number }> = {
    C1: { attempted: 0, correct: 0 },
    C2: { attempted: 0, correct: 0 },
    C3: { attempted: 0, correct: 0 },
    C4: { attempted: 0, correct: 0 },
    C5: { attempted: 0, correct: 0 },
    C6: { attempted: 0, correct: 0 },
  };

  let totalAnsweredQuestions = 0;
  let totalCorrectQuestions = 0;

  const recordAnswerIntoBuckets = (qId: string, ans: { isCorrect: boolean; attempts: number; firstTryCorrect: boolean }) => {
    const q = questionMap.get(qId);
    if (!q) return;
    totalAnsweredQuestions += 1;
    if (ans.isCorrect) totalCorrectQuestions += 1;

    const bucket = subBuckets[q.subTopic];
    bucket.answered += 1;
    if (ans.isCorrect) bucket.correct += 1;
    if (ans.firstTryCorrect) bucket.firstTry += 1;

    const wrongAttemptsForQ = Math.max(0, (ans.attempts || 1) - (ans.isCorrect ? 1 : 0));
    if (wrongAttemptsForQ > 0 || !ans.firstTryCorrect || !ans.isCorrect) {
      bucket.mistakes += Math.max(1, wrongAttemptsForQ);
      bucket.wrongQuestions += 1;
      if (bucket.missedConcepts.length < 3) {
        const snippet = q.prompt.length > 48 ? `${q.prompt.slice(0, 48).trim()}...` : q.prompt;
        bucket.missedConcepts.push(`${q.bloom}: ${snippet}`);
      }
    }

    bloomBuckets[q.bloom].attempted += 1;
    if (ans.isCorrect && ans.firstTryCorrect) {
      bloomBuckets[q.bloom].correct += 1;
    } else if (ans.isCorrect) {
      // Count correctly completed, while keeping track of mastery
      bloomBuckets[q.bloom].correct += 1;
    }
  };

  allLevelIds.forEach((lvl) => {
    Object.entries(progress.levels[lvl].latihanAnswers).forEach(([qId, ans]) => {
      recordAnswerIntoBuckets(qId, ans);
    });
  });

  Object.entries(progress.finalEvaluation.answers).forEach(([qId, ans]) => {
    recordAnswerIntoBuckets(qId, ans);
  });

  if (progress.finalEvaluation.c6Project?.submitted) {
    bloomBuckets.C6.attempted = 1;
    bloomBuckets.C6.correct = progress.finalEvaluation.c6Project.score >= 60 ? 1 : 0;
  }

  const subTopicsOrder: SubTopic[] = [
    'konsep_rasio',
    'skala',
    'laju_perubahan_satuan',
    'integrasi',
  ];

  const subTopicStats: SubTopicStat[] = subTopicsOrder.map((st) => {
    const b = subBuckets[st];
    // Measure genuine first-try mastery accuracy so mistakes are truthfully reflected
    const acc = b.answered > 0 ? Math.round((b.firstTry / b.answered) * 100) : 0;
    const hasErrors = b.answered > 0 && b.mistakes > 0;
    const needsImprovement = hasErrors && acc < 85;

    let status: PredicateInfo;
    if (b.answered === 0) {
      status = getPredicate(0);
    } else if (needsImprovement) {
      status = {
        label: 'Perlu Bimbingan',
        indicator: 'Merah',
        description: `Terdapat ${b.mistakes} kesalahan pada ${b.wrongQuestions} soal di bagian ini.`,
        badgeBg: 'bg-[#FAD7D4]',
        badgeText: 'text-[#872924]',
      };
    } else {
      status = getPredicate(acc);
    }

    let recommendation = 'Belum ada soal yang dikerjakan pada bagian ini.';
    if (b.answered > 0) {
      if (!hasErrors) {
        recommendation = `Sangat baik! Penguasaan ${SUBTOPIC_NAMES[st]} sudah mantap tanpa kesalahan.`;
      } else if (needsImprovement) {
        const conceptHint =
          b.missedConcepts.length > 0 ? ` Fokus ulang pada: ${b.missedConcepts[0]}` : '';
        recommendation = `Kurang menguasai (${b.mistakes}× salah pada ${b.wrongQuestions} soal). Pelajari kembali langkah penyelesaian ${SUBTOPIC_NAMES[st]} di Buku Harian Mbah Joyo.${conceptHint}`;
      } else {
        recommendation = `Sudah baik (${b.firstTry}/${b.answered} tepat di percobaan pertama, ${b.mistakes}× salah). Periksa hitungan lebih teliti.`;
      }
    }
    return {
      subTopic: st,
      label: SUBTOPIC_NAMES[st],
      shortLabel: SUBTOPIC_SHORT_NAMES[st],
      answeredCount: b.answered,
      correctCount: b.correct,
      firstTryCount: b.firstTry,
      mistakeCount: b.mistakes,
      wrongQuestionsCount: b.wrongQuestions,
      accuracyPercent: acc,
      status,
      needsImprovement,
      recommendation,
    };
  });

  const bloomOrder: BloomLevel[] = ['C1', 'C2', 'C3', 'C4', 'C5', 'C6'];
  const bloomStats: BloomStat[] = bloomOrder.map((bl) => {
    const b = bloomBuckets[bl];
    let percent = b.attempted > 0 ? Math.round((b.correct / b.attempted) * 100) : 0;
    if (bl === 'C6' && progress.finalEvaluation.c6Project?.submitted) {
      percent = progress.finalEvaluation.c6Project.score;
    }
    return {
      bloom: bl,
      label: BLOOM_LABELS[bl],
      totalAttempted: b.attempted,
      correctCount: b.correct,
      percent,
    };
  });

  // Compute overall score across completed/active stages
  const scoreParts: number[] = [];
  allLevelIds.forEach((lvl) => {
    if (progress.levels[lvl].completed || progress.levels[lvl].score > 0) {
      scoreParts.push(progress.levels[lvl].score);
    }
  });
  if (progress.finalEvaluation.completed) {
    scoreParts.push(progress.finalEvaluation.score);
  }
  if (progress.finalEvaluation.c6Project?.submitted) {
    scoreParts.push(progress.finalEvaluation.c6Project.score);
  }

  const overallScore =
    scoreParts.length > 0
      ? Math.round(scoreParts.reduce((a, b) => a + b, 0) / scoreParts.length)
      : 0;

  const isCertificateUnlocked =
    completedLevelsCount === 4 &&
    progress.finalEvaluation.completed &&
    Boolean(progress.finalEvaluation.c6Project?.submitted);

  return {
    overallScore,
    predicate: getPredicate(overallScore),
    completedLevelsCount,
    totalCorrectQuestions,
    totalAnsweredQuestions,
    subTopicStats,
    bloomStats,
    isCertificateUnlocked,
  };
}
