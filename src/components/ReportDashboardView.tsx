import React from 'react';
import {
  Award,
  BarChart3,
  CheckCircle2,
  Download,
  FileText,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { LEVELS_CONFIG } from '../data/curriculum';
import { GameProgress, LevelId } from '../types/game';
import { downloadCertificatePDF, downloadLearningReportPDF } from '../utils/pdfGenerator';
import { computeOverallReport } from '../utils/scoring';

interface ReportDashboardViewProps {
  progress: GameProgress;
  onBackToHub: () => void;
}

export const ReportDashboardView: React.FC<ReportDashboardViewProps> = ({
  progress,
  onBackToHub,
}) => {
  const report = computeOverallReport(progress);
  const levelIds: LevelId[] = ['level1', 'level2', 'level3', 'level4'];

  return (
    <div className="space-y-5">
      {/* Header & Download Actions */}
      <div className="kawaii-card flex flex-wrap items-center justify-between gap-4 bg-white p-5 sm:p-6">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-[#D96860]" />
            <h2 className="font-display text-2xl font-extrabold text-[#4A354A]">
              Rapor Hasil Belajar & Sertifikat
            </h2>
          </div>
          <p className="mt-1 text-sm text-[#6B526B]">
            Siswa: <strong>{progress.profile?.fullName || '-'}</strong> • Kelas{' '}
            <strong>{progress.profile?.className || '-'}</strong> •{' '}
            {progress.profile?.schoolName || '-'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => downloadLearningReportPDF(progress)}
            className="kawaii-btn inline-flex items-center gap-2 bg-[#F28B82] px-5 py-2.5 text-xs text-white hover:bg-[#E7776D] sm:text-sm"
          >
            <FileText className="h-4 w-4" />
            Unduh Laporan Hasil Belajar (PDF)
          </button>

          <button
            type="button"
            disabled={!report.isCertificateUnlocked}
            onClick={() => downloadCertificatePDF(progress)}
            className={`kawaii-btn inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm ${
              report.isCertificateUnlocked
                ? 'bg-[#1D5B47] text-white hover:bg-[#164737]'
                : 'cursor-not-allowed bg-[#E6DDD4] text-[#8A7A8A]'
            }`}
          >
            {report.isCertificateUnlocked ? (
              <Download className="h-4 w-4" />
            ) : (
              <Lock className="h-4 w-4" />
            )}
            Unduh Sertifikat “Sang Ahli Kuliner” (PDF)
          </button>

          <button
            type="button"
            onClick={onBackToHub}
            className="kawaii-btn border-2 border-[#E6D4C3] bg-[#FFF9EC] px-4 py-2.5 text-xs text-[#4A354A]"
          >
            Kembali
          </button>
        </div>
      </div>

      {/* Certificate unlock notice */}
      {!report.isCertificateUnlocked && (
        <div className="rounded-2xl border-2 border-[#FFE7B8] bg-[#FFFDF5] px-5 py-3.5 text-xs font-semibold text-[#6B4A14] sm:text-sm">
          Sertifikat <strong>“Sang Ahli Kuliner”</strong> terbuka otomatis setelah seluruh 4 level,
          Evaluasi Akhir (15 soal), dan Proyek Kreasi C6 selesai dikerjakan.
        </div>
      )}

      {/* Overall Score Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="kawaii-card bg-[#FFF0F3] p-5">
          <p className="text-xs font-bold text-[#872924]">Nilai Keseluruhan</p>
          <p className="mt-1 font-display text-4xl font-extrabold text-[#4A354A]">
            {report.overallScore}
            <span className="text-lg font-bold text-[#8A6D8A]"> / 100</span>
          </p>
          <span
            className={`mt-2 inline-block rounded-full px-3 py-0.5 text-xs font-bold ${report.predicate.badgeBg} ${report.predicate.badgeText}`}
          >
            {report.predicate.label} ({report.predicate.indicator})
          </span>
        </div>

        <div className="kawaii-card bg-[#F2FBF7] p-5">
          <p className="text-xs font-bold text-[#1D5B47]">Level Diselesaikan</p>
          <p className="mt-1 font-display text-4xl font-extrabold text-[#1D5B47]">
            {report.completedLevelsCount}
            <span className="text-lg font-bold text-[#4B8A75]"> / 4</span>
          </p>
          <p className="mt-2 text-xs text-[#355A4D]">
            Evaluasi Akhir: {progress.finalEvaluation.completed ? `${progress.finalEvaluation.score}/100` : 'Belum selesai'}
          </p>
        </div>

        <div className="kawaii-card bg-[#F5F9FF] p-5">
          <p className="text-xs font-bold text-[#2C4770]">Ketepatan Jawaban Soal</p>
          <p className="mt-1 font-display text-4xl font-extrabold text-[#2C4770]">
            {report.totalCorrectQuestions}
            <span className="text-lg font-bold text-[#5E7BA6]">
              {' '}
              / {report.totalAnsweredQuestions}
            </span>
          </p>
          <p className="mt-2 text-xs text-[#43618C]">
            Proyek C6:{' '}
            {progress.finalEvaluation.c6Project?.submitted
              ? `${progress.finalEvaluation.c6Project.score}/100`
              : 'Belum dikumpulkan'}
          </p>
        </div>

      </div>

      {/* Subtopic Mastery Cards (Hijau / Kuning / Merah) */}
      <div className="kawaii-card bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-xl font-extrabold text-[#4A354A]">
            Penguasaan Submateri Bab 3 & Diagnosis Kesalahan
          </h3>
          <span className="text-xs font-bold text-[#872924]">
            Label merah menandakan materi yang perlu latihan ulang
          </span>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {report.subTopicStats.map((st) => {
            const isRed = st.needsImprovement || st.status.indicator === 'Merah';
            return (
              <div
                key={st.subTopic}
                className={`rounded-2xl border-2 p-4 ${
                  isRed
                    ? 'border-[#F28B82] bg-[#FFF5F4]'
                    : 'border-[#EFE2D3] bg-[#FFFDF9]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-display text-base font-extrabold text-[#4A354A]">{st.label}</p>
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-bold ${st.status.badgeBg} ${st.status.badgeText}`}
                  >
                    {isRed
                      ? `Label Merah: Kurang Menguasai (${st.mistakeCount}× salah)`
                      : `Indikator ${st.status.indicator}: ${st.status.label} (${st.accuracyPercent}%)`}
                  </span>
                </div>
                <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#EFE2D3]">
                  <div
                    className={`h-full rounded-full transition-all ${
                      isRed ? 'bg-[#D96860]' : 'bg-[#5BA88E]'
                    }`}
                    style={{ width: `${st.accuracyPercent}%` }}
                  />
                </div>
                <p className="mt-2 text-[11px] font-bold text-[#6B526B]">
                  Tepat di percobaan pertama: {st.firstTryCount} / {st.answeredCount} soal · Total
                  kesalahan: {st.mistakeCount}×
                </p>
                <p
                  className={`mt-1.5 text-xs leading-relaxed ${
                    isRed ? 'font-bold text-[#872924]' : 'text-[#5D455D]'
                  }`}
                >
                  {st.recommendation}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bloom C1-C6 Breakdown & Level Scores */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="kawaii-card bg-white p-5 lg:col-span-6">
          <h3 className="font-display text-xl font-extrabold text-[#4A354A]">
            Pemetaan Taksonomi Bloom (C1–C6)
          </h3>
          <div className="mt-4 space-y-3">
            {report.bloomStats.map((bl) => (
              <div key={bl.bloom}>
                <div className="flex items-center justify-between text-xs font-bold text-[#4A354A]">
                  <span>{bl.label}</span>
                  <span className="math-expr">
                    {bl.bloom === 'C6'
                      ? progress.finalEvaluation.c6Project?.submitted
                        ? `${bl.percent}/100`
                        : 'Belum dinilai'
                      : `${bl.correctCount}/${bl.totalAttempted} (${bl.percent}%)`}
                  </span>
                </div>
                <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-[#F3EAE0]">
                  <div
                    className="h-full rounded-full bg-[#7A57B8] transition-all"
                    style={{ width: `${bl.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="kawaii-card bg-white p-5 lg:col-span-6">
          <h3 className="font-display text-xl font-extrabold text-[#4A354A]">
            Rekap Nilai Per Level
          </h3>
          <div className="mt-4 space-y-2.5">
            {levelIds.map((id) => {
              const cfg = LEVELS_CONFIG[id];
              const lp = progress.levels[id];
              return (
                <div
                  key={id}
                  className="flex items-center justify-between rounded-2xl border-2 border-[#F0E2D6] bg-[#FFF9EC] px-4 py-3"
                >
                  <div>
                    <p className="font-display text-sm font-extrabold text-[#4A354A]">
                      {cfg.numberLabel}: {cfg.title}
                    </p>
                    <p className="text-xs text-[#7A617A]">{cfg.subTopicLabel}</p>
                  </div>
                  <div className="text-right">
                    {lp.completed ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#CDEFE3] px-3 py-1 text-xs font-bold text-[#1D5B47]">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Skor {lp.score}
                      </span>
                    ) : (
                      <span className="rounded-full bg-[#EFE2D3] px-3 py-1 text-xs font-bold text-[#6B526B]">
                        {lp.unlocked ? `Berjalan (${lp.score})` : 'Terkunci'}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Certificate Preview Banner if Unlocked */}
      {report.isCertificateUnlocked && (
        <div className="kawaii-card flex flex-wrap items-center justify-between gap-4 border-[#80C8AE] bg-[#CDEFE3] p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#1D5B47]">
              <Award className="h-8 w-8" />
            </div>
            <div>
              <h3 className="font-display text-xl font-extrabold text-[#1D5B47]">
                Selamat, {progress.profile?.fullName}! Gelar “Sang Ahli Kuliner” Telah Diraih!
              </h3>
              <p className="text-xs font-semibold text-[#2B6E58] sm:text-sm">
                Klik tombol Unduh Sertifikat di kanan untuk menyimpan sertifikat penyelesaian berformat PDF.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => downloadCertificatePDF(progress)}
            className="kawaii-btn inline-flex items-center gap-2 bg-[#1D5B47] px-6 py-3 text-sm text-white"
          >
            <Download className="h-4 w-4" />
            Unduh Sertifikat Sekarang
          </button>
        </div>
      )}

      {/* Honest localStorage storage notice */}
      <div className="flex items-start gap-2.5 rounded-2xl border border-[#DCEBFF] bg-[#F5F9FF] px-4 py-3 text-xs text-[#2C4770]">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          <strong>Catatan Penyimpanan Data:</strong> Seluruh progres permainan, nilai kuis,
          proyek C6, dan laporan hasil belajar disimpan secara lokal pada perangkat dan peramban
          yang kamu gunakan saat ini (<em>localStorage</em>), dan siap diunduh kapan saja sebagai
          berkas PDF.
        </p>
      </div>
    </div>
  );
};
