import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Lock,
  Palette,
} from 'lucide-react';
import { FINAL_EVAL_QUESTIONS } from '../data/questions';
import { C6ProjectSubmission, FinalEvaluationState } from '../types/game';
import { C6ProjectStudio } from './C6ProjectStudio';
import { QuestionPractice } from './QuestionPractice';

interface FinalEvaluationViewProps {
  finalEvaluation: FinalEvaluationState;
  studentName?: string;
  gender?: 'cewek' | 'cowok';
  onRecordEvalAnswer: (
    questionId: string,
    selectedOptionId: string,
    isCorrect: boolean,
    attempts: number,
    firstTryCorrect: boolean
  ) => void;
  onCompleteQuiz: () => void;
  onSubmitC6Project: (submission: C6ProjectSubmission) => void;
  onOpenReport: () => void;
  onBackToHub: () => void;
}

export const FinalEvaluationView: React.FC<FinalEvaluationViewProps> = ({
  finalEvaluation,
  studentName = 'Siswa',
  gender = 'cewek',
  onRecordEvalAnswer,
  onCompleteQuiz,
  onSubmitC6Project,
  onOpenReport,
  onBackToHub,
}) => {
  const existing = finalEvaluation.c6Project;
  const [activeTab, setActiveTab] = useState<'quiz' | 'c6'>(
    finalEvaluation.completed ? 'c6' : 'quiz'
  );
  const [c6ScrollTrigger, setC6ScrollTrigger] = useState(0);



  if (!finalEvaluation.unlocked) {
    return (
      <div className="kawaii-card bg-white p-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFE7B8] text-[#6B4A14]">
          <Lock className="h-8 w-8" />
        </div>
        <h2 className="mt-4 font-display text-2xl font-extrabold text-[#4A354A]">
          Evaluasi Akhir & Proyek C6 Masih Terkunci
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#6B526B]">
          Selesaikan Level 1 hingga Level Akhir (Sang Ahli Kuliner) terlebih dahulu untuk membuka
          Evaluasi Akhir 15 Soal dan Proyek Kreasi Kuliner C6.
        </p>
        <button
          type="button"
          onClick={onBackToHub}
          className="kawaii-btn mt-5 bg-[#F28B82] px-6 py-2.5 text-sm text-white"
        >
          Kembali ke Warung Mbah Joyo
        </button>
      </div>
    );
  }



  return (
    <div className="space-y-5">
      {/* Banner */}
      <div className="kawaii-card flex flex-wrap items-center justify-between gap-4 bg-[#FFF0F3] p-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#872924]">
            <Award className="h-3.5 w-3.5" /> Tahap Akhir Menuju Gelar Sang Ahli Kuliner
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-[#4A354A]">
            Evaluasi Akhir (15 Soal C1–C5) & Proyek Kreasi Kuliner (C6)
          </h2>
          <p className="text-xs text-[#6B526B] sm:text-sm">
            Tuntaskan kedua bagian ini untuk membuka Sertifikat Penyelesaian resmi milikmu!
          </p>
        </div>

        <button
          type="button"
          onClick={onBackToHub}
          className="kawaii-btn border-2 border-[#E6D4C3] bg-white px-4 py-2 text-xs text-[#4A354A]"
        >
          Kembali ke Beranda
        </button>
      </div>

      {/* Tab Switcher */}
      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => setActiveTab('quiz')}
          className={`kawaii-btn inline-flex items-center gap-2 px-5 py-2.5 text-sm ${
            activeTab === 'quiz'
              ? 'bg-[#F28B82] text-white'
              : 'border-2 border-[#EFE2D3] bg-white text-[#4A354A]'
          }`}
        >
          <ClipboardCheck className="h-4 w-4" />
          Evaluasi Akhir (15 Soal C1–C5)
          {finalEvaluation.completed && <CheckCircle2 className="h-4 w-4" />}
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab('c6');
            setC6ScrollTrigger((n) => n + 1);
          }}
          className={`kawaii-btn inline-flex items-center gap-2 px-5 py-2.5 text-sm ${
            activeTab === 'c6'
              ? 'bg-[#1D5B47] text-white'
              : `${finalEvaluation.completed && !finalEvaluation.c6Project?.submitted ? 'btn-cta-beacon ' : ''}border-2 border-[#EFE2D3] bg-white text-[#4A354A]`
          }`}
        >
          <Palette className="h-4 w-4" />
          Proyek Kreasi Kuliner C6
          {finalEvaluation.c6Project?.submitted && <CheckCircle2 className="h-4 w-4" />}
        </button>
      </div>

      {/* Part 1: 15-Question Quiz */}
      {activeTab === 'quiz' && (
        <QuestionPractice
          questions={FINAL_EVAL_QUESTIONS}
          answers={finalEvaluation.answers}
          title="Evaluasi Akhir Bab 3: Rasio (15 Soal C1–C5)"
          subtitle="Menguji Konsep Rasio, Skala & Proporsi, serta Laju Perubahan Satuan secara menyeluruh."
          onRecordAnswer={onRecordEvalAnswer}
          onAllCompleted={() => {
            onCompleteQuiz();
            setActiveTab('c6');
            setC6ScrollTrigger((n) => n + 1);
          }}
          completeTitle="Semua Soal Evaluasi Akhir Tuntas!"
          completeSubtitle="Sekarang kamu siap merancang Proyek Kreasi Kuliner C6 untuk memperoleh Sertifikat!"
          completeButtonLabel="Lanjut ke Proyek Kreasi Kuliner C6"
        />
      )}

      {/* Part 2: Interactive Visual C6 Project Builder */}
      {activeTab === 'c6' && (
        <C6ProjectStudio
          existing={existing}
          studentName={studentName}
          gender={gender}
          scrollTrigger={c6ScrollTrigger}
          onSubmitC6Project={onSubmitC6Project}
          onOpenReport={onOpenReport}
        />
      )}
    </div>
  );
};
