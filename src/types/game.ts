export type BloomLevel = 'C1' | 'C2' | 'C3' | 'C4' | 'C5' | 'C6';

export type SubTopic =
  | 'konsep_rasio'
  | 'skala'
  | 'laju_perubahan_satuan'
  | 'integrasi';

export type LevelId = 'level1' | 'level2' | 'level3' | 'level4';

export type StageId = 'penemuan' | 'praktik' | 'latihan' | 'tantangan';

export interface StudentProfile {
  fullName: string;
  className: string;
  schoolName: string;
  gender: 'cewek' | 'cowok';
  createdAt: string;
}

export interface QuestionOption {
  id: string;
  label: string;
}

export interface Question {
  id: string;
  levelId: LevelId | 'final_eval';
  subTopic: SubTopic;
  bloom: BloomLevel;
  sourceTag: 'adaptasi_buku' | 'konteks_kuliner';
  sourceNote: string;
  prompt: string;
  visualAid?: {
    type: 'ratio_boxes' | 'table' | 'scale_map' | 'unit_comparison';
    title: string;
    rows?: string[][];
    headers?: string[];
    leftCount?: number;
    rightCount?: number;
    leftLabel?: string;
    rightLabel?: string;
    scaleText?: string;
  };
  options: QuestionOption[];
  correctOptionId: string;
  hint: string;
  stepByStepSolution: string[];
  errorFeedbackMap?: Record<string, string>;
}

export interface AnswerRecord {
  selectedOptionId: string;
  isCorrect: boolean;
  attempts: number;
  firstTryCorrect: boolean;
}

export interface LevelProgress {
  unlocked: boolean;
  completed: boolean;
  diaryOpened: boolean;
  penemuanDone: boolean;
  praktikDone: boolean;
  warmupReplies?: Record<string, string>;
  orderReplyText?: string;
  latihanAnswers: Record<string, AnswerRecord>;
  tantanganDone: boolean;
  tantanganScore: number;
  score: number;
}

export interface C6ProjectSubmission {
  dishName: string;
  originCity: string;
  basePortions: number;
  targetPortions: number;
  ingredientAName: string;
  ingredientAAmount: number;
  ingredientAUnit: string;
  ingredientBName: string;
  ingredientBAmount: number;
  ingredientBUnit: string;
  mapScaleDenominator: number;
  mapDistanceCm: number;
  supplierName: string;
  packWeightGram: number;
  packPriceRp: number;
  shopName?: string;
  sellingPriceRp?: number;
  explanation: string;
  submitted: boolean;
  score: number;
  feedback: string[];
}

export interface FinalEvaluationState {
  unlocked: boolean;
  completed: boolean;
  answers: Record<string, AnswerRecord>;
  score: number;
  c6Project: C6ProjectSubmission | null;
}

export interface GameProgress {
  profile: StudentProfile | null;
  prologueDone: boolean;
  prologueStep: number;
  visitedRegions: string[];
  unlockedDiaryIds: string[];
  readDiaryIds: string[];
  levels: Record<LevelId, LevelProgress>;
  finalEvaluation: FinalEvaluationState;
  lastPlayedAt: string;
}

export type AppView =
  | 'landing'
  | 'orientation'
  | 'prologue'
  | 'hub'
  | 'level'
  | 'diary'
  | 'final_eval'
  | 'report';
