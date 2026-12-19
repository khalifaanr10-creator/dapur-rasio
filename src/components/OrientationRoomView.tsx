import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  GraduationCap,
  ListOrdered,
  Target,
} from 'lucide-react';
import { StudentProfile } from '../types/game';

interface OrientationRoomViewProps {
  profile: StudentProfile;
  alreadyDonePrologue: boolean;
  onContinue: () => void;
}

const CAPAIAN_PEMBELAJARAN =
  'Pada akhir Fase D (SMP/MTs Kelas VII), peserta didik dapat membaca, menulis, dan membandingkan bilangan rasional serta menggunakan pengertian rasio, rasio ekuivalen, proporsi, skala, dan laju perubahan satuan untuk menyelesaikan masalah kontekstual sehari-hari.';

const TUJUAN_PEMBELAJARAN = [
  {
    code: 'TP 1 — Konsep Rasio',
    desc: 'Memahami arti rasio, membedakannya dengan pecahan, menyederhanakan rasio, mengubah persentase ke rasio, serta membedakan perbandingan multiplikatif dan aditif.',
  },
  {
    code: 'TP 2 — Skala & Proporsi',
    desc: 'Menentukan faktor skala dan menyelesaikan masalah proporsi gambar, resep masakan, serta membaca jarak sebenarnya pada peta Jawa Timur.',
  },
  {
    code: 'TP 3 — Laju Perubahan Satuan',
    desc: 'Membandingkan dua besaran berbeda satuan dengan membuat salah satu besaran bernilai 1 (harga per satuan berat, massa jenis, efisiensi BBM, dan laju produksi).',
  },
];

const ALUR_TUJUAN_PEMBELAJARAN = [
  {
    tahap: 'Tahap 1 (Level 1 — Bojonegoro)',
    judul: 'Konsep Rasio pada Resep Ledre',
    detail:
      'Siswa membaca Catatan 01 di Buku Harian Mbah Joyo, praktik menuang dan mengaduk adonan Ledre bersama Nenek, membalas pesan masuk pelanggan, menuntaskan tantangan misi, lalu mengerjakan latihan soal.',
  },
  {
    tahap: 'Tahap 2 (Level 2 — Lamongan, Tuban & Gresik)',
    judul: 'Skala Peta & Proporsi Perjalanan Kuliner',
    detail:
      'Siswa membaca Catatan 02 di Buku Harian Mbah Joyo, melakukan simulasi perjalanan dengan penggaris peta Jawa Timur (1 cm = 5 km) dan skala bekal, menerima pesanan pelanggan, menuntaskan tantangan misi, lalu mengerjakan latihan soal.',
  },
  {
    tahap: 'Tahap 3 (Level 3 — Surabaya & Pasuruan)',
    judul: 'Laju Perubahan Satuan pada Pengelolaan Usaha Rawon',
    detail:
      'Siswa membaca Catatan 03 di Buku Harian Mbah Joyo, praktik menimbang harga kemasan & mengatur jam kompor bersama Nenek, membalas pesanan pelanggan, menuntaskan tantangan misi, lalu mengerjakan latihan soal.',
  },
  {
    tahap: 'Tahap 4 (Level Akhir, Evaluasi & C6)',
    judul: 'Integrasi Konsep Rasio, Skala & Laju Satuan',
    detail:
      'Siswa menuntaskan Misi Festival Kuliner Jawa Timur, Evaluasi Akhir 15 soal (C1–C5), dan Proyek Kreasi C6 untuk meraih Sertifikat “Sang Ahli Kuliner”.',
  },
];

const PETUNJUK_URUTAN = [
  '1. Di setiap level, setelah membaca Buku Harian Mbah Joyo, ikuti 4 tahapan berurutan: (1) Praktik / Simulasi Awal → (2) Pesan Masuk Pelanggan → (3) Tantangan Misi → (4) Latihan Soal.',
  '2. Saat membaca Buku Harian Mbah Joyo, kamu dapat membalik halaman kiri–kanan, melihat ilustrasi konsep dan animasi interaktif, lalu masuk ke tahap praktik atau simulasi.',
  '3. Pada Level 1 (Konsep Rasio), kamu praktik meracik & mengaduk adonan Ledre bersama Nenek; pada Level 2 (Skala), kamu melakukan simulasi perjalanan & penggaris peta Jawa Timur.',
  '4. Setelah seluruh 4 level dan Evaluasi + Proyek C6 selesai, buka menu Rapor & Sertifikat untuk mengunduh Laporan Hasil Belajar dan Sertifikat PDF.',
];

export const OrientationRoomView: React.FC<OrientationRoomViewProps> = ({
  profile,
  alreadyDonePrologue,
  onContinue,
}) => {
  const [activeTab, setActiveTab] = useState<'cptp' | 'atp' | 'petunjuk'>('cptp');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const charImg =
    profile.gender === 'cowok'
      ? '/dapur-rasio/src/assets/images/karakter_cucu_cowok_1797407447597.jpg'
      : '/dapur-rasio/src/assets/images/karakter_cucu_cewek_1797407448725.jpg';

  return (
    <div className="min-h-screen bg-[#FFF9EC] px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Header Ruang Orientasi */}
        <div className="kawaii-card flex flex-wrap items-center justify-between gap-4 bg-white p-5">
          <div className="flex items-center gap-4">
            <img
              src={charImg}
              alt={`Karakter ${profile.fullName}`}
              referrerPolicy="no-referrer"
              className="h-16 w-16 rounded-2xl border-2 border-[#EFE2D3] object-cover"
            />
            <div>
              <span className="inline-block rounded-full bg-[#FFE7B8] px-3 py-0.5 text-xs font-bold text-[#6B4A14]">
                Ruang Pengenalan & Panduan Belajar
              </span>
              <h1 className="mt-1 font-display text-2xl font-extrabold text-[#4A354A]">
                Halo, {profile.fullName}! ({profile.className} — {profile.schoolName})
              </h1>
              <p className="text-xs text-[#6B526B]">
                Simak CP, TP, ATP, dan Petunjuk Penggunaan sebelum memasuki dapur Warung Mbah Joyo di
                Bojonegoro.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onContinue}
            className="kawaii-btn btn-cta-beacon inline-flex items-center gap-2 bg-[#F28B82] px-6 py-3 text-sm text-white hover:bg-[#E7776D]"
          >
            {alreadyDonePrologue ? 'Masuk ke Warung Mbah Joyo' : 'Mulai Kisah Awal di Bojonegoro'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Tab Selector for CP/TP, ATP, and Petunjuk Penggunaan */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('cptp')}
            className={`kawaii-btn inline-flex items-center gap-1.5 px-5 py-2.5 text-xs sm:text-sm ${
              activeTab === 'cptp'
                ? 'bg-[#F28B82] text-white'
                : 'border-2 border-[#EFE2D3] bg-white text-[#4A354A]'
            }`}
          >
            <GraduationCap className="h-4 w-4" />
            CP & TP
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('atp')}
            className={`kawaii-btn inline-flex items-center gap-1.5 px-5 py-2.5 text-xs sm:text-sm ${
              activeTab === 'atp'
                ? 'bg-[#1D5B47] text-white'
                : 'border-2 border-[#EFE2D3] bg-white text-[#4A354A]'
            }`}
          >
            <ListOrdered className="h-4 w-4" />
            Alur Tujuan Pembelajaran (ATP)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('petunjuk')}
            className={`kawaii-btn inline-flex items-center gap-1.5 px-5 py-2.5 text-xs sm:text-sm ${
              activeTab === 'petunjuk'
                ? 'bg-[#6B526B] text-white'
                : 'border-2 border-[#EFE2D3] bg-white text-[#4A354A]'
            }`}
          >
            <Compass className="h-4 w-4" />
            Petunjuk Penggunaan & Alur Main
          </button>
        </div>

        {/* Content Card */}
        <div className="kawaii-card bg-white p-6 sm:p-7">
          {activeTab === 'cptp' && (
            <div className="grid gap-5 lg:grid-cols-12">
              <div className="rounded-[20px] border-2 border-[#FAD7D4] bg-[#FFF0F3] p-5 lg:col-span-5">
                <div className="flex items-center gap-2 text-[#872924]">
                  <GraduationCap className="h-5 w-5" />
                  <h2 className="font-display text-lg font-extrabold">
                    Capaian Pembelajaran (CP)
                  </h2>
                </div>
                <p className="mt-1 text-xs font-bold text-[#A14540]">Fase D — Kelas VII SMP/MTs</p>
                <p className="mt-3 rounded-2xl bg-white p-4 text-sm leading-relaxed text-[#4A354A]">
                  {CAPAIAN_PEMBELAJARAN}
                </p>
              </div>

              <div className="rounded-[20px] border-2 border-[#BBE7D8] bg-[#F2FBF7] p-5 lg:col-span-7">
                <div className="flex items-center gap-2 text-[#1D5B47]">
                  <Target className="h-5 w-5" />
                  <h2 className="font-display text-lg font-extrabold">
                    Tujuan Pembelajaran (TP)
                  </h2>
                </div>
                <div className="mt-3 space-y-2.5">
                  {TUJUAN_PEMBELAJARAN.map((tp) => (
                    <div
                      key={tp.code}
                      className="flex items-start gap-2.5 rounded-2xl bg-white p-3.5"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D5B47]" />
                      <div>
                        <p className="font-display text-sm font-extrabold text-[#1D5B47]">
                          {tp.code}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#355A4D] sm:text-sm">
                          {tp.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'atp' && (
            <div className="space-y-3">
              <h2 className="font-display text-xl font-extrabold text-[#4A354A]">
                Alur Tujuan Pembelajaran (ATP) Berurutan
              </h2>
              <div className="grid gap-3 md:grid-cols-2">
                {ALUR_TUJUAN_PEMBELAJARAN.map((step) => (
                  <div
                    key={step.tahap}
                    className="rounded-2xl border-2 border-[#EFE2D3] bg-[#FFF9EC] p-4"
                  >
                    <span className="inline-block rounded-full bg-[#FFE7B8] px-3 py-0.5 text-xs font-extrabold text-[#6B4A14]">
                      {step.tahap}
                    </span>
                    <h3 className="mt-2 font-display text-base font-extrabold text-[#4A354A]">
                      {step.judul}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5D455D] sm:text-sm">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'petunjuk' && (
            <div className="space-y-3">
              <h2 className="font-display text-xl font-extrabold text-[#4A354A]">
                Petunjuk Penggunaan & Alur Permainan Runtut
              </h2>
              <div className="space-y-2.5">
                {PETUNJUK_URUTAN.map((line, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border-2 border-[#EFE2D3] bg-[#FFFDF9] px-4 py-3 text-sm font-semibold leading-relaxed text-[#4A354A]"
                  >
                    {line}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#F5E8DC] pt-4">
            <p className="text-xs font-semibold text-[#7A617A]">
              Alur belajar berjalan urut: Baca Diary Mbah Joyo → 1. Praktik / Simulasi Awal → 2. Pesan
              Masuk Pelanggan → 3. Tantangan Misi → 4. Latihan Soal.
            </p>
            <button
              type="button"
              onClick={onContinue}
              className="kawaii-btn btn-cta-beacon inline-flex items-center gap-2 bg-[#1D5B47] px-6 py-3 text-sm text-white hover:bg-[#164737]"
            >
              {alreadyDonePrologue ? 'Masuk ke Warung Mbah Joyo' : 'Mulai Kisah Awal Sekarang'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
