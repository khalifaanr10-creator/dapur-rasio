import React, { useMemo, useState } from 'react';
import {
  Info,
  Play,
  RotateCcw,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { GameProgress, StudentProfile } from '../types/game';
import { findStudentProgressByName, getResumeLevelTarget } from '../utils/storage';

interface LandingScreenProps {
  progress: GameProgress;
  onStartOrContinue: (profile: StudentProfile) => void;
  onResetAll: () => void;
}

export const LandingScreen: React.FC<LandingScreenProps> = ({
  progress,
  onStartOrContinue,
  onResetAll,
}) => {
  const [showIdentityModal, setShowIdentityModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);

  const [fullName, setFullName] = useState(progress.profile?.fullName || '');
  const [className, setClassName] = useState(progress.profile?.className || 'VII-A');
  const [schoolName, setSchoolName] = useState(progress.profile?.schoolName || '');
  const [gender, setGender] = useState<'cewek' | 'cowok'>(progress.profile?.gender || 'cewek');
  const [formError, setFormError] = useState('');

  const hasSavedProgress = Boolean(progress.profile && progress.prologueDone);

  const matchedStudentProgress = useMemo(
    () => findStudentProgressByName(fullName),
    [fullName]
  );

  const matchedResumeInfo = useMemo(() => {
    if (!matchedStudentProgress) return null;
    return getResumeLevelTarget(matchedStudentProgress);
  }, [matchedStudentProgress]);

  const handleNameChange = (val: string) => {
    setFullName(val);
    const existing = findStudentProgressByName(val);
    if (existing?.profile) {
      setClassName(existing.profile.className);
      setSchoolName(existing.profile.schoolName);
      setGender(existing.profile.gender);
    }
  };

  const handleSubmitProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !className.trim() || !schoolName.trim()) {
      setFormError('Mohon lengkapi nama lengkap, kelas, dan asal sekolah sebelum memulai.');
      return;
    }
    setFormError('');
    onStartOrContinue({
      fullName: fullName.trim(),
      className: className.trim(),
      schoolName: schoolName.trim(),
      gender,
      createdAt:
        matchedStudentProgress?.profile?.createdAt ||
        progress.profile?.createdAt ||
        new Date().toISOString(),
    });
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#FFF9EC] px-4 py-6 sm:px-6 lg:px-8">
      {/* Real ambient sunlight orbs in background (no emoticons) */}
      <div
        className="real-light-orb pointer-events-none fixed -top-20 -left-20 h-72 w-72 rounded-full"
        aria-hidden="true"
      />
      <div
        className="real-light-orb-mint pointer-events-none fixed top-1/3 -right-24 h-80 w-80 rounded-full"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl space-y-6">
        {/* Compact Top Brand Strip */}
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-[24px] border-2 border-[#EFE2D3] bg-white/95 px-5 py-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-[#F5C57A] bg-[#FFE7B8] text-2xl shadow-inner">
              🍲
            </div>
            <div>
              <p className="font-display text-lg font-extrabold leading-tight text-[#4A354A]">
                Dapur Rasio
              </p>
              <p className="text-xs font-semibold text-[#7A617A]">
                Etnomatematika Kuliner Tradisional • SMP/MTs Kelas VII
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowAboutModal(true)}
            className="kawaii-btn inline-flex items-center gap-1.5 border-2 border-[#D4E6DF] bg-[#CDEFE3] px-4 py-2 text-sm text-[#1D5B47] hover:bg-[#BBE7D8]"
          >
            <Info className="h-4 w-4" />
            Tentang Permainan
          </button>
        </header>

        {/* Main Centered Storybook Hero */}
        <main className="space-y-6">
          {/* 1. Animated Traveling-Color Frame for "Dapur Rasio" */}
          <div className="animated-traveling-frame relative rounded-[32px] p-1.5 shadow-lg">
            <div className="relative overflow-hidden rounded-[27px] bg-white px-6 py-7 text-center sm:px-10 sm:py-8">
              {/* Real soft light beams (no emoticons) */}
              <div
                className="real-light-orb pointer-events-none absolute -top-10 left-8 h-36 w-36 rounded-full"
                aria-hidden="true"
              />
              <div
                className="real-light-orb-mint pointer-events-none absolute -bottom-10 right-10 h-40 w-40 rounded-full"
                aria-hidden="true"
              />
              <svg
                className="pointer-events-none absolute top-4 right-6 h-12 w-12 opacity-65"
                viewBox="0 0 64 64"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="sunFlare" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFF7D6" stopOpacity="1" />
                    <stop offset="45%" stopColor="#FFD166" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#FFD166" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="32" cy="32" r="28" fill="url(#sunFlare)" />
                <path
                  d="M32 6 L34.5 29.5 L58 32 L34.5 34.5 L32 58 L29.5 34.5 L6 32 L29.5 29.5 Z"
                  fill="#FFF8DF"
                />
              </svg>

              <span className="relative inline-block rounded-full border border-[#F5CA7B] bg-[#FFE7B8] px-4 py-1 text-xs font-extrabold text-[#6B4A14]">
                Game Edukasi Matematika SMP/MTs Kelas VII
              </span>

              <h1 className="relative mt-3 font-display text-4xl font-extrabold leading-tight text-[#4A354A] sm:text-6xl">
                Dapur <span className="text-[#D96860]">Rasio</span>
              </h1>
              <p className="relative mx-auto mt-2 max-w-2xl text-sm font-semibold text-[#7A617A]">
                Belajar Konsep Rasio, Skala, dan Laju Perubahan Satuan melalui warisan kuliner
                tradisional dari Bojonegoro ke seluruh Jawa Timur.
              </p>
              <div className="relative mx-auto mt-4 max-w-xl border-t border-[#EFE2D3] pt-3">
                <p className="text-xs font-semibold text-[#7A617A] sm:text-sm">
                  Pengembang:{' '}
                  <span className="font-extrabold text-[#4A354A]">Khalifah Nur Romlah</span>
                  <span className="mx-1.5 text-[#C9B39C]" aria-hidden="true">
                    •
                  </span>
                  <span className="font-bold text-[#6B4A14]">IKIP PGRI Bojonegoro</span>
                </p>
              </div>
            </div>
          </div>

          {/* 2. Warung Mbah Joyo di Bojonegoro Placed Right Below the Title Frame */}
          <section className="kawaii-card overflow-hidden bg-white p-5 sm:p-6">
            <div className="relative mx-auto max-w-3xl overflow-hidden rounded-[22px] border-2 border-[#EFE2D3]">
              <img
                src="/dapur-rasio/src/assets/images/hero_warung_bojonegoro_hidup_1796874327105.jpg"
                alt="Warung Mbah Joyo di Bojonegoro"
                referrerPolicy="no-referrer"
                className="aspect-video w-full object-cover"
              />
              {/* Real warm sunlight glow overlay */}
              <div
                className="real-light-orb pointer-events-none absolute top-0 left-1/4 h-44 w-64 rounded-full opacity-55"
                aria-hidden="true"
              />
              <div className="absolute bottom-3 left-3 rounded-full border border-[#F5C57A] bg-white/95 px-4 py-1.5 text-xs font-extrabold text-[#4A354A] shadow-sm">
                Warung Mbah Joyo · Bojonegoro
              </div>
            </div>

            <div className="mt-5 text-center">
              <h2 className="font-display text-2xl font-extrabold text-[#4A354A]">
                Warung Mbah Joyo di Bojonegoro
              </h2>
              <p className="mx-auto mt-2 max-w-3xl text-sm leading-relaxed text-[#5D455D] sm:text-base">
                Ikuti jejak resep keluarga di Warung Mbah Joyo, Bojonegoro. Baca catatan di Buku
                Harian Mbah Joyo, praktik menakar adonan bersama Nenek, dan antarkan cita rasa
                kuliner tradisional ke seluruh Jawa Timur!
              </p>
            </div>

            {/* 3 Culinary Visual Cards ONLY (Konsep Rasio, Skala, Laju Perubahan Satuan) */}
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="kawaii-soft-card overflow-hidden bg-[#FFF9EC] p-3 text-center">
                <img
                  src="/dapur-rasio/src/assets/images/kuliner_ledre_bojonegoro_1796872325139.jpg"
                  alt="Ledre Bojonegoro untuk materi Konsep Rasio"
                  referrerPolicy="no-referrer"
                  className="h-36 w-full rounded-2xl object-cover"
                />
                <p className="mt-2.5 font-display text-base font-extrabold text-[#4A354A]">
                  Ledre Bojonegoro
                </p>
                <span className="mt-1 inline-block rounded-full bg-[#FFE7B8] px-3 py-0.5 text-xs font-extrabold text-[#6B4A14]">
                  Konsep Rasio
                </span>
              </div>

              <div className="kawaii-soft-card overflow-hidden bg-[#F2FBF7] p-3 text-center">
                <img
                  src="/dapur-rasio/src/assets/images/kuliner_soto_lamongan_1796872324475.jpg"
                  alt="Soto Lamongan untuk materi Skala"
                  referrerPolicy="no-referrer"
                  className="h-36 w-full rounded-2xl object-cover"
                />
                <p className="mt-2.5 font-display text-base font-extrabold text-[#4A354A]">
                  Soto Lamongan
                </p>
                <span className="mt-1 inline-block rounded-full bg-[#CDEFE3] px-3 py-0.5 text-xs font-extrabold text-[#1D5B47]">
                  Skala
                </span>
              </div>

              <div className="kawaii-soft-card overflow-hidden bg-[#FFF0F3] p-3 text-center">
                <img
                  src="/dapur-rasio/src/assets/images/kuliner_rawon_jatim_1796872325508.jpg"
                  alt="Rawon Jawa Timur untuk materi Laju Perubahan Satuan"
                  referrerPolicy="no-referrer"
                  className="h-36 w-full rounded-2xl object-cover"
                />
                <p className="mt-2.5 font-display text-base font-extrabold text-[#4A354A]">
                  Rawon Jawa Timur
                </p>
                <span className="mt-1 inline-block rounded-full bg-[#FAD7D4] px-3 py-0.5 text-xs font-extrabold text-[#872924]">
                  Laju Perubahan Satuan
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setShowIdentityModal(true)}
                className="kawaii-btn btn-cta-beacon inline-flex w-full items-center justify-center gap-2 bg-[#F28B82] px-8 py-4 text-lg text-white hover:bg-[#E7776D] sm:w-auto sm:min-w-[300px]"
              >
                <Play className="h-5 w-5 fill-current" />
                {hasSavedProgress ? 'Lanjutkan Petualangan' : 'Mulai Permainan'}
              </button>

              {hasSavedProgress && (
                <button
                  type="button"
                  onClick={() => {
                    onResetAll();
                    setFullName('');
                    setSchoolName('');
                  }}
                  className="kawaii-btn inline-flex items-center justify-center gap-2 border-2 border-[#E6D4C3] bg-white px-5 py-4 text-sm text-[#6B526B] hover:bg-[#FFF0F3]"
                >
                  <RotateCcw className="h-4 w-4" />
                  Mulai Ulang
                </button>
              )}
            </div>

            {hasSavedProgress && progress.profile && (
              <div className="mx-auto mt-4 flex max-w-xl items-center justify-center gap-2 rounded-2xl bg-[#CDEFE3]/75 px-4 py-2.5 text-xs font-semibold text-[#1D5B47]">
                <UserCheck className="h-4 w-4 shrink-0" />
                <span>
                  Progres tersimpan untuk <strong>{progress.profile.fullName}</strong> (
                  {progress.profile.className} — {progress.profile.schoolName})
                </span>
              </div>
            )}
          </section>
        </main>
      </div>

      {/* Modal Identitas + Pilih Karakter Cewek atau Cowok */}
      {showIdentityModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#4A354A]/45 p-4 backdrop-blur-xs">
          <div className="kawaii-card my-auto w-full max-w-lg bg-[#FFF9EC] p-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFE7B8] text-xl">
                  🎒
                </span>
                <div>
                  <h2 className="font-display text-xl font-extrabold text-[#4A354A]">
                    Identitas & Pilih Karakter
                  </h2>
                  <p className="text-xs text-[#6B526B]">
                    Isi datamu dan pilih karakter petualangmu
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowIdentityModal(false)}
                className="rounded-full p-1.5 text-[#6B526B] hover:bg-white"
                aria-label="Tutup formulir identitas"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitProfile} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-bold text-[#4A354A]">
                  Nama Lengkap (Riwayat otomatis tersimpan per nama)
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="Contoh: Nadia Putri atau M"
                  className="w-full rounded-2xl border-2 border-[#E7D8C8] bg-white px-4 py-2.5 text-sm font-semibold text-[#4A354A] focus:border-[#F28B82] focus:outline-none"
                />
                {fullName.trim().length > 0 && (
                  <div
                    className={`mt-2 flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold ${
                      matchedStudentProgress
                        ? 'border border-[#80C8AE] bg-[#CDEFE3] text-[#1D5B47]'
                        : 'border border-[#EFE2D3] bg-white text-[#6B526B]'
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5 shrink-0" />
                    {matchedStudentProgress && matchedResumeInfo ? (
                      <span>
                        Riwayat atas nama <strong>{fullName.trim()}</strong> ditemukan!{' '}
                        {matchedStudentProgress.prologueDone
                          ? matchedResumeInfo.allLevelsDone
                            ? 'Riwayat latihan & evaluasi tersimpan! Praktik, pesan pelanggan, tantangan misi & Proyek C6 dimulai dari awal.'
                            : `Otomatis melanjutkan ke Level ${matchedResumeInfo.highestLevelNumber}.`
                          : 'Melanjutkan kisah awal dari awal.'}
                      </span>
                    ) : (
                      <span>
                        Nama baru: <strong>{fullName.trim()}</strong> akan memulai permainan dari
                        awal.
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-bold text-[#4A354A]">Kelas</label>
                  <input
                    type="text"
                    value={className}
                    onChange={(e) => setClassName(e.target.value)}
                    placeholder="Contoh: VII-A"
                    className="w-full rounded-2xl border-2 border-[#E7D8C8] bg-white px-4 py-2.5 text-sm font-semibold text-[#4A354A] focus:border-[#F28B82] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-bold text-[#4A354A]">
                    Asal Sekolah
                  </label>
                  <input
                    type="text"
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    placeholder="Contoh: SMPN 1 Bojonegoro"
                    className="w-full rounded-2xl border-2 border-[#E7D8C8] bg-white px-4 py-2.5 text-sm font-semibold text-[#4A354A] focus:border-[#F28B82] focus:outline-none"
                  />
                </div>
              </div>

              {/* Character Picker: Cewek vs Cowok */}
              <div>
                <p className="mb-2 text-sm font-bold text-[#4A354A]">Pilih Karakter Kamu:</p>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setGender('cewek')}
                    className={`flex flex-col items-center rounded-2xl border-2 p-3 transition-all ${
                      gender === 'cewek'
                        ? 'border-[#D96860] bg-[#FFF0F3] shadow-sm'
                        : 'border-[#E7D8C8] bg-white hover:bg-[#FFF9EC]'
                    }`}
                  >
                    <img
                      src="/dapur-rasio/src/assets/images/karakter_cucu_cewek_1797407448725.jpg"
                      alt="Karakter Cewek di Dapur"
                      referrerPolicy="no-referrer"
                      className="h-28 w-28 rounded-xl bg-[#FFF9EC] object-cover"
                    />
                    <span className="mt-2 font-display text-sm font-extrabold text-[#4A354A]">
                      Karakter Cewek
                    </span>
                    <span className="text-[11px] font-semibold text-[#872924]">
                      {gender === 'cewek' ? '✓ Dipilih' : 'Pilih Cewek'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setGender('cowok')}
                    className={`flex flex-col items-center rounded-2xl border-2 p-3 transition-all ${
                      gender === 'cowok'
                        ? 'border-[#1D5B47] bg-[#CDEFE3]/70 shadow-sm'
                        : 'border-[#E7D8C8] bg-white hover:bg-[#FFF9EC]'
                    }`}
                  >
                    <img
                      src="/dapur-rasio/src/assets/images/karakter_cucu_cowok_1797407447597.jpg"
                      alt="Karakter Cowok di Dapur"
                      referrerPolicy="no-referrer"
                      className="h-28 w-28 rounded-xl bg-[#FFF9EC] object-cover"
                    />
                    <span className="mt-2 font-display text-sm font-extrabold text-[#4A354A]">
                      Karakter Cowok
                    </span>
                    <span className="text-[11px] font-semibold text-[#1D5B47]">
                      {gender === 'cowok' ? '✓ Dipilih' : 'Pilih Cowok'}
                    </span>
                  </button>
                </div>
              </div>

              {formError && (
                <p className="rounded-xl bg-[#FAD7D4] px-3 py-2 text-xs font-bold text-[#872924]">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="kawaii-btn btn-cta-beacon w-full bg-[#F28B82] py-3.5 text-base text-white hover:bg-[#E7776D]"
              >
                {matchedStudentProgress?.prologueDone
                  ? matchedResumeInfo?.allLevelsDone
                    ? 'Masuk & Ulangi Misi →'
                    : `Lanjutkan Petualangan (Level ${matchedResumeInfo?.highestLevelNumber || 1}) →`
                  : 'Lanjutkan Petualangan →'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal Tentang Permainan Ringkas */}
      {showAboutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A354A]/45 p-4 backdrop-blur-xs">
          <div className="kawaii-card w-full max-w-xl bg-white p-6">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-2xl font-extrabold text-[#4A354A]">
                Tentang Permainan
              </h2>
              <button
                type="button"
                onClick={() => setShowAboutModal(false)}
                className="rounded-full p-1.5 text-[#6B526B] hover:bg-[#FFF0F3]"
                aria-label="Tutup informasi"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-sm leading-relaxed text-[#5D455D]">
              <strong>Dapur Rasio</strong> adalah media pembelajaran
              etnomatematika untuk siswa SMP/MTs Kelas VII. Kamu akan diajak meneruskan{' '}
              <strong>Warung Mbah Joyo</strong> di Bojonegoro, membaca Buku Harian Mbah Joyo,
              praktik memasak bersama Nenek, dan menjelajahi Jawa Timur.
            </p>
            <p className="mt-3 text-xs text-[#7A617A]">
              Catatan: Setelah menekan tombol Mulai Permainan dan memilih karakter, kamu akan masuk
              ke ruangan khusus berisi CP, TP, ATP, dan Petunjuk Penggunaan lengkap.
            </p>
            <div className="mt-5 text-right">
              <button
                type="button"
                onClick={() => setShowAboutModal(false)}
                className="kawaii-btn bg-[#CDEFE3] px-6 py-2.5 text-sm text-[#1D5B47]"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
