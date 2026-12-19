import { jsPDF } from 'jspdf';
import { LEVELS_CONFIG } from '../data/curriculum';
import { GameProgress, LevelId } from '../types/game';
import { computeOverallReport } from './scoring';

function formatDateID(dateStr?: string): string {
  const date = dateStr ? new Date(dateStr) : new Date();
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function downloadLearningReportPDF(progress: GameProgress): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const report = computeOverallReport(progress);
  const profile = progress.profile;

  // Background tint header
  doc.setFillColor(255, 249, 236);
  doc.rect(0, 0, 210, 297, 'F');

  doc.setFillColor(242, 139, 130);
  doc.roundedRect(14, 14, 182, 26, 5, 5, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('LAPORAN HASIL BELAJAR SISWA', 105, 25, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(
    'Dapur Rasio — Bab 3: Rasio (Kelas VII SMP/MTs)',
    105,
    33,
    { align: 'center' }
  );

  // Student identity box
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(239, 226, 211);
  doc.roundedRect(14, 46, 182, 30, 4, 4, 'FD');

  doc.setTextColor(74, 53, 74);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('Identitas Peserta Didik', 20, 54);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`Nama Lengkap   : ${profile?.fullName || '-'}`, 20, 61);
  doc.text(`Kelas / Sekolah : ${profile?.className || '-'} — ${profile?.schoolName || '-'}`, 20, 67);
  doc.text(`Tanggal Laporan : ${formatDateID()}`, 20, 73);

  // Overall score summary box
  doc.setFillColor(255, 231, 184);
  doc.roundedRect(14, 81, 182, 22, 4, 4, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(
    `Skor Rata-Rata Keseluruhan: ${report.overallScore} / 100   |   Predikat: ${report.predicate.label} (${report.predicate.indicator})`,
    20,
    90
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(
    `Level Selesai: ${report.completedLevelsCount}/4   |   Jawaban Benar: ${report.totalCorrectQuestions}/${report.totalAnsweredQuestions} soal`,
    20,
    97
  );

  // Level Breakdown
  let y = 112;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('1. Capaian Per Level & Submateri Bab 3', 14, y);
  y += 5;

  const levelIds: LevelId[] = ['level1', 'level2', 'level3', 'level4'];
  levelIds.forEach((id) => {
    const cfg = LEVELS_CONFIG[id];
    const lp = progress.levels[id];
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(230, 218, 208);
    doc.roundedRect(14, y, 182, 12, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(74, 53, 74);
    doc.text(`${cfg.numberLabel}: ${cfg.title} (${cfg.subTopicLabel})`, 18, y + 5.5);
    doc.setFont('helvetica', 'normal');
    const statusText = lp.completed ? `Selesai • Skor ${lp.score}` : lp.unlocked ? `Berjalan • Skor ${lp.score}` : 'Terkunci';
    doc.text(statusText, 192, y + 7.5, { align: 'right' });
    doc.setFontSize(8.5);
    doc.text(`Konteks Kuliner: ${cfg.dishName} (${cfg.cityOrigin})`, 18, y + 10);
    y += 14;
  });

  // Subtopic Mastery & Recommendations
  y += 3;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(74, 53, 74);
  doc.text('2. Indikator Penguasaan Subtopik & Diagnosis Kesalahan', 14, y);
  y += 5;

  report.subTopicStats.forEach((st) => {
    const isRed = st.needsImprovement || st.status.indicator === 'Merah';
    if (isRed) {
      doc.setFillColor(250, 215, 212);
      doc.setDrawColor(217, 104, 96);
    } else if (st.status.indicator === 'Kuning') {
      doc.setFillColor(255, 231, 184);
      doc.setDrawColor(224, 180, 96);
    } else {
      doc.setFillColor(205, 239, 227);
      doc.setDrawColor(128, 200, 174);
    }
    doc.roundedRect(14, y, 182, 18, 2, 2, 'FD');

    if (isRed) {
      doc.setTextColor(135, 41, 36);
    } else if (st.status.indicator === 'Kuning') {
      doc.setTextColor(107, 74, 20);
    } else {
      doc.setTextColor(29, 91, 71);
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    const badgeTag = isRed
      ? `MERAH: Kurang Menguasai (${st.mistakeCount}x salah)`
      : `${st.status.indicator.toUpperCase()}: ${st.status.label}`;
    doc.text(
      `${st.label} — [${badgeTag}] (Ketepatan Awal: ${st.accuracyPercent}%)`,
      18,
      y + 6
    );
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(isRed ? 120 : 74, isRed ? 35 : 53, isRed ? 32 : 74);
    const recLines = doc.splitTextToSize(st.recommendation, 174);
    doc.text(recLines[0] || '', 18, y + 11.5);
    if (recLines[1]) {
      doc.text(recLines[1], 18, y + 15.5);
    }
    y += 20;
  });

  // Bloom C1-C6 Breakdown
  y += 2;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(74, 53, 74);
  doc.text('3. Pemetaan Kemampuan Kognitif (Taksonomi Bloom C1–C6)', 14, y);
  y += 5;

  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(230, 218, 208);
  doc.roundedRect(14, y, 182, 26, 3, 3, 'FD');
  report.bloomStats.forEach((bl, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const xPos = col === 0 ? 18 : 108;
    const yPos = y + 6.5 + row * 7.5;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(74, 53, 74);
    doc.text(`${bl.label}:`, xPos, yPos);
    doc.setFont('helvetica', 'normal');
    const detail =
      bl.bloom === 'C6'
        ? progress.finalEvaluation.c6Project?.submitted
          ? `${bl.percent}/100 (Proyek Kreasi)`
          : 'Belum dikumpulkan'
        : `${bl.correctCount}/${bl.totalAttempted} benar (${bl.percent}%)`;
    doc.text(detail, xPos + 42, yPos);
  });

  // Footer note on local storage
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8);
  doc.setTextColor(120, 98, 120);
  doc.text(
    'Catatan: Seluruh skor dan diagnosis ketepatan belajar pada laporan ini direkam langsung dari perangkat Anda.',
    14,
    286
  );

  const safeName = (profile?.fullName || 'Siswa').replace(/[^a-zA-Z0-9_-]/g, '_');
  doc.save(`Laporan_Hasil_Belajar_${safeName}.pdf`);
}

export function downloadCertificatePDF(progress: GameProgress): void {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const report = computeOverallReport(progress);
  const profile = progress.profile;

  // Cream background
  doc.setFillColor(255, 249, 236);
  doc.rect(0, 0, 297, 210, 'F');

  // Outer pastel borders
  doc.setDrawColor(242, 139, 130);
  doc.setLineWidth(2.5);
  doc.roundedRect(10, 10, 277, 190, 8, 8, 'S');

  doc.setDrawColor(205, 239, 227);
  doc.setLineWidth(1.2);
  doc.roundedRect(15, 15, 267, 180, 6, 6, 'S');

  // Top decorative banner
  doc.setFillColor(255, 231, 184);
  doc.roundedRect(55, 20, 187, 13, 6, 6, 'F');
  doc.setTextColor(107, 82, 107);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('DAPUR RASIO', 148.5, 28.5, { align: 'center' });

  // Title
  doc.setTextColor(220, 95, 88);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(25);
  doc.text('SERTIFIKAT PENYELESAIAN', 148.5, 45, { align: 'center' });

  doc.setTextColor(107, 82, 107);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.text('Dengan bangga menganugerahkan gelar kehormatan', 148.5, 53, { align: 'center' });

  // Gelar badge
  doc.setFillColor(205, 239, 227);
  doc.roundedRect(94, 57, 109, 11.5, 5.5, 5.5, 'F');
  doc.setTextColor(29, 91, 71);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('“SANG AHLI KULINER”', 148.5, 64.5, { align: 'center' });

  doc.setTextColor(107, 82, 107);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.text('kepada:', 148.5, 76, { align: 'center' });

  // Student Name
  doc.setTextColor(74, 53, 74);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text(profile?.fullName || 'Peserta Didik Hebat', 148.5, 87, { align: 'center' });

  doc.setDrawColor(239, 226, 211);
  doc.setLineWidth(0.7);
  doc.line(75, 91, 222, 91);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(107, 82, 107);
  doc.text(
    `Kelas ${profile?.className || '-'}  •  ${profile?.schoolName || 'SMP/MTs'}`,
    148.5,
    98,
    { align: 'center' }
  );

  const bodyCopy =
    'Telah berhasil menuntaskan seluruh perjalanan edukasi etnomatematika dari Warung Mbah Joyo di Bojonegoro ke berbagai daerah di Jawa Timur pada materi Matematika Kelas VII Bab 3: Rasio (Konsep Rasio, Skala & Proporsi, Laju Perubahan Satuan, Evaluasi Akhir, dan Proyek Kreasi C6).';
  const lines = doc.splitTextToSize(bodyCopy, 226);
  doc.setFontSize(10);
  doc.text(lines, 148.5, 107, { align: 'center' });

  // Achievement pill row
  doc.setFillColor(255, 240, 243);
  doc.roundedRect(68, 121, 161, 11.5, 5, 5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(74, 53, 74);
  doc.text(
    `Nilai Akhir: ${report.overallScore} / 100   •   Predikat: ${report.predicate.label}   •   4/4 Level Tuntas`,
    148.5,
    128.5,
    { align: 'center' }
  );

  // Diagnostic Mastery Breakdown (Red label badges for topics with mistakes, Green for mastered)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(74, 53, 74);
  doc.text(
    'Ringkasan Penguasaan Submateri Bab 3 (Label Merah = Perlu Latihan / Terdapat Kesalahan):',
    148.5,
    139,
    { align: 'center' }
  );

  const badgeStartX = 24;
  const badgeW = 60;
  const badgeGap = 3.5;

  report.subTopicStats.forEach((st, idx) => {
    const bx = badgeStartX + idx * (badgeW + badgeGap);
    const by = 142;
    const isRed = st.needsImprovement || st.status.indicator === 'Merah';

    if (st.answeredCount === 0) {
      doc.setFillColor(242, 236, 229);
      doc.setDrawColor(210, 200, 190);
      doc.roundedRect(bx, by, badgeW, 13.5, 3, 3, 'FD');
      doc.setTextColor(110, 95, 105);
    } else if (isRed) {
      // Explicit RED diagnostic label for areas where student made mistakes
      doc.setFillColor(250, 215, 212);
      doc.setDrawColor(217, 104, 96);
      doc.roundedRect(bx, by, badgeW, 13.5, 3, 3, 'FD');
      doc.setTextColor(145, 35, 30);
    } else {
      doc.setFillColor(205, 239, 227);
      doc.setDrawColor(128, 200, 174);
      doc.roundedRect(bx, by, badgeW, 13.5, 3, 3, 'FD');
      doc.setTextColor(29, 91, 71);
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.text(st.shortLabel, bx + badgeW / 2, by + 5.2, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    const subStatus =
      st.answeredCount === 0
        ? 'Belum Diuji'
        : isRed
          ? `Kurang Menguasai (${st.mistakeCount}x salah)`
          : `Dikuasai (${st.accuracyPercent}%)`;
    doc.text(subStatus, bx + badgeW / 2, by + 10.6, { align: 'center' });
  });

  const weakAreas = report.subTopicStats.filter(
    (s) => s.needsImprovement || s.status.indicator === 'Merah' || s.mistakeCount > 0
  );
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  if (weakAreas.length > 0) {
    doc.setTextColor(155, 35, 30);
    const areaList = weakAreas
      .map((w) => `${w.shortLabel} (${w.mistakeCount}x salah)`)
      .join(', ');
    const diagText = doc.splitTextToSize(
      `Catatan Diagnosis: Materi yang masih perlu ditingkatkan -> ${areaList}.`,
      248
    );
    doc.text(diagText[0], 148.5, 162, { align: 'center' });
  } else {
    doc.setTextColor(29, 91, 71);
    doc.text(
      'Catatan Diagnosis: Hebat! Seluruh submateri Bab 3 telah dikuasai dengan ketepatan tinggi.',
      148.5,
      162,
      { align: 'center' }
    );
  }

  // Signatures
  doc.setTextColor(107, 82, 107);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(`Bojonegoro, ${formatDateID()}`, 225, 169.5, { align: 'center' });
  doc.setTextColor(74, 53, 74);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('Pengembang Dapur Rasio', 225, 174.5, { align: 'center' });
  doc.text('Warung Mbah Joyo', 72, 183, { align: 'center' });
  doc.text('Khalifah Nur Romlah', 225, 183, { align: 'center' });
  doc.setTextColor(107, 82, 107);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.text('Warisan Kuliner Bojonegoro', 72, 187.8, { align: 'center' });
  doc.text('IKIP PGRI Bojonegoro', 225, 187.8, { align: 'center' });

  const safeName = (profile?.fullName || 'Siswa').replace(/[^a-zA-Z0-9_-]/g, '_');
  doc.save(`Sertifikat_Sang_Ahli_Kuliner_${safeName}.pdf`);
}
