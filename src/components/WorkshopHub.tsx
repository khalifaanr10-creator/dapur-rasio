import React from 'react';
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Lock,
  MapPin,
  Play,
} from 'lucide-react';
import { LEVELS_CONFIG } from '../data/curriculum';
import { GameProgress, LevelId } from '../types/game';
import { computeOverallReport } from '../utils/scoring';

interface WorkshopHubProps {
  progress: GameProgress;
  onSelectLevel: (levelId: LevelId) => void;
  onOpenFinalEval: () => void;
  onOpenReport: () => void;
  onReplayPrologue: () => void;
}

const ROUTE_NODES: Array<{
  id: LevelId;
  stepNum: number;
  cityLabel: string;
  mapLines: string[];
  shortTitle: string;
  topicLabel: string;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  labelW: number;
}> = [
  {
    id: 'level1',
    stepNum: 1,
    cityLabel: 'Bojonegoro',
    mapLines: ['Bojonegoro'],
    shortTitle: 'Rahasia Resep Mbah Joyo',
    topicLabel: 'Konsep Rasio · Ledre',
    x: 248,
    y: 270,
    labelX: 286,
    labelY: 312,
    labelW: 102,
  },
  {
    id: 'level2',
    stepNum: 2,
    cityLabel: 'Lamongan, Tuban & Gresik',
    mapLines: ['Lamongan, Tuban', '& Gresik'],
    shortTitle: 'Menjelajahi Peta Kuliner Jawa Timur',
    topicLabel: 'Skala & Proporsi · Soto',
    x: 508,
    y: 290,
    labelX: 580,
    labelY: 210,
    labelW: 118,
  },
  {
    id: 'level3',
    stepNum: 3,
    cityLabel: 'Surabaya & Pasuruan',
    mapLines: ['Surabaya', '& Pasuruan'],
    shortTitle: 'Cerdas Mengelola Usaha Kuliner',
    topicLabel: 'Laju Satuan · Rawon',
    x: 544,
    y: 376,
    labelX: 612,
    labelY: 412,
    labelW: 94,
  },
  {
    id: 'level4',
    stepNum: 4,
    cityLabel: 'Madiun & Malang',
    mapLines: ['Madiun', '& Malang'],
    shortTitle: 'Sang Ahli Kuliner Jawa Timur',
    topicLabel: 'Integrasi Bab 3 · Pecel',
    x: 742,
    y: 264,
    labelX: 718,
    labelY: 318,
    labelW: 84,
  },
];

export const WorkshopHub: React.FC<WorkshopHubProps> = ({
  progress,
  onSelectLevel,
  onOpenFinalEval,
  onOpenReport,
  onReplayPrologue,
}) => {
  const report = computeOverallReport(progress);
  const levelOrder: LevelId[] = ['level1', 'level2', 'level3', 'level4'];
  const nextPendingLevel = levelOrder.find(
    (id) => progress.levels[id].unlocked && !progress.levels[id].completed
  );

  return (
    <div className="space-y-6">
      {/* Welcome Banner inside Rumah Usaha Bojonegoro */}
      <div className="kawaii-card overflow-hidden bg-white p-5 sm:p-6">
        <div className="grid items-center gap-6 md:grid-cols-12">
          <div className="md:col-span-4">
            <img
              src={
                progress.profile?.gender === 'cowok'
                  ? '/dapur-rasio/src/assets/images/karakter_cucu_cowok_1797407447597.jpg'
                  : '/dapur-rasio/src/assets/images/karakter_cucu_cewek_1797407448725.jpg'
              }
              alt="Cucu Penerus Warung Mbah Joyo di Dapur Bojonegoro"
              referrerPolicy="no-referrer"
              className="h-56 w-full rounded-[18px] border-2 border-[#EFE2D3] bg-[#FFF9EC] object-contain"
            />
          </div>

          <div className="space-y-3 md:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onReplayPrologue}
                className="rounded-full bg-[#FFF0F3] px-3 py-1 text-xs font-bold text-[#872924] hover:bg-[#FFE0E6]"
              >
                Baca Ulang Cerita Awal
              </button>
            </div>

            <h2 className="font-display text-2xl font-extrabold text-[#4A354A] sm:text-3xl">
              Selamat Bertugas, {progress.profile?.fullName}!
            </h2>

            <div className="rounded-2xl border border-[#F0E2D6] bg-[#FFF9EC] p-3.5">
              <p className="text-sm font-bold italic text-[#4A354A]">
                “Semangat ya, Putuku! Saben pesenan pelanggan kuwi dadi kesempatan sinau rasio lan ngembangake kuliner Jawa Timur.”
              </p>
              <p className="mt-1 text-xs text-[#7A617A]">
                Terjemahan: “Semangat ya, Cucuku! Setiap pesanan pelanggan itu menjadi kesempatan belajar rasio dan mengembangkan kuliner Jawa Timur.”
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 pt-1">
              <div className="rounded-2xl bg-[#CDEFE3] px-3 py-2 text-center">
                <p className="text-[11px] font-bold text-[#1D5B47]">Level Selesai</p>
                <p className="font-display text-lg font-extrabold text-[#1D5B47] tabular-nums">
                  {report.completedLevelsCount} / 4
                </p>
              </div>
              <div className="rounded-2xl bg-[#DCEBFF] px-3 py-2 text-center">
                <p className="text-[11px] font-bold text-[#2C4770]">Buku Harian</p>
                <p className="font-display text-lg font-extrabold text-[#2C4770] tabular-nums">
                  {progress.unlockedDiaryIds.length} / 7
                </p>
              </div>
              <div className="rounded-2xl bg-[#FFF0F3] px-3 py-2 text-center">
                <p className="text-[11px] font-bold text-[#872924]">Rata-Rata Nilai</p>
                <p className="font-display text-lg font-extrabold text-[#872924] tabular-nums">
                  {report.overallScore}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Peta Jalur Misi Petualangan Kuliner (Peta Level) */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-xl font-extrabold text-[#4A354A]">
              Peta Misi Petualangan Kuliner
            </h3>
          </div>
        </div>

        {/* Illustrated Interactive Level Journey Map */}
        <div className="kawaii-card overflow-hidden border-[#DFC9B4] bg-[#FFFDF6] p-3 sm:p-4">
          <div className="space-y-4">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border-2 border-[#DFC9B4] bg-[#CBE8EC]">
              <img
                src="/dapur-rasio/src/assets/images/peta_misi_jatim_editorial_1797410983305.jpg"
                alt="Peta ilustrasi misi kuliner menampilkan ikon Bojonegoro, Tuban, Lamongan, Gresik, Surabaya, Pasuruan, Madiun, dan Malang"
                referrerPolicy="no-referrer"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />

              <svg
                viewBox="0 0 960 540"
                className="relative z-10 h-full w-full select-none"
                role="img"
                aria-label="Peta jalur misi petualangan kuliner dari Bojonegoro menuju Lamongan, Tuban, Gresik, Surabaya, Pasuruan, Madiun, dan Malang"
              >
                <defs>
                  <filter id="hubPinShadow" x="-20%" y="-20%" width="140%" height="150%">
                    <feDropShadow dx="0" dy="2" stdDeviation="2.2" floodColor="#4A354A" floodOpacity="0.24" />
                  </filter>
                </defs>

                {/* Connecting Route Curves following the painted main road between the 4 mission stops */}
                <path
                  id="hubRoutePath"
                  d="M 248 270 Q 298 240 358 276 Q 428 314 508 290 Q 538 320 544 376 C 608 408 666 378 676 318 Q 702 292 742 264"
                  fill="none"
                  stroke="none"
                />
                {/* Crisp white outer casing so the route pops cleanly over the map road */}
                <path
                  d="M 248 270 Q 298 240 358 276 Q 428 314 508 290 Q 538 320 544 376 C 608 408 666 378 676 318 Q 702 292 742 264"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="9.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.92"
                />
                <path
                  d="M 248 270 Q 298 240 358 276 Q 428 314 508 290"
                  fill="none"
                  stroke={progress.levels.level1.completed ? '#1D5B47' : '#D96860'}
                  strokeWidth="5"
                  strokeDasharray="10 8"
                  strokeLinecap="round"
                  className="map-route-flow"
                />
                <path
                  d="M 508 290 Q 538 320 544 376"
                  fill="none"
                  stroke={
                    progress.levels.level2.completed
                      ? '#1D5B47'
                      : progress.levels.level2.unlocked
                        ? '#D96860'
                        : '#B8ABA0'
                  }
                  strokeWidth="5"
                  strokeDasharray="10 8"
                  strokeLinecap="round"
                  className={progress.levels.level2.unlocked ? 'map-route-flow' : ''}
                />
                <path
                  d="M 544 376 C 608 408 666 378 676 318 Q 702 292 742 264"
                  fill="none"
                  stroke={
                    progress.levels.level3.completed
                      ? '#1D5B47'
                      : progress.levels.level3.unlocked
                        ? '#D96860'
                        : '#B8ABA0'
                  }
                  strokeWidth="5"
                  strokeDasharray="10 8"
                  strokeLinecap="round"
                  className={progress.levels.level3.unlocked ? 'map-route-flow' : ''}
                />

                {/* Right-Facing Delivery Scooter gliding smoothly along the mission route */}
                <g filter="url(#hubPinShadow)">
                  <animateMotion dur="12s" repeatCount="indefinite" rotate="auto">
                    <mpath href="#hubRoutePath" />
                  </animateMotion>
                  <g transform="translate(0, -14)">
                    <rect x="-14" y="-10" width="9" height="8" rx="2" fill="#FFE7B8" stroke="#A66E4E" strokeWidth="1.4" />
                    <path d="M -11 -2 L 3 -2 L 7 -9 L 11 -9 L 13 2 L -11 2 Z" fill="#F28B82" stroke="#872924" strokeWidth="1.4" strokeLinejoin="round" />
                    <circle cx="-1" cy="-11" r="3.8" fill="#FFFDF8" stroke="#2C4770" strokeWidth="1.4" />
                    <path d="M -3 -7.5 L 3 -7.5 L 4.5 -2 L -3.5 -2 Z" fill="#1D5B47" />
                    <circle cx="12" cy="-5.5" r="2" fill="#FFD04D" />
                    <circle cx="-7.5" cy="3.8" r="3.5" fill="#4A354A" stroke="#FFFFFF" strokeWidth="1.1" />
                    <circle cx="9.5" cy="3.8" r="3.5" fill="#4A354A" stroke="#FFFFFF" strokeWidth="1.1" />
                  </g>
                </g>

                {/* Interactive Route Nodes & Compact City Labels */}
                {ROUTE_NODES.map((node) => {
                  const lp = progress.levels[node.id];
                  const isActive = nextPendingLevel === node.id;
                  const fillCircle = lp.completed
                    ? '#1D5B47'
                    : lp.unlocked
                      ? '#F28B82'
                      : '#B9ADA0';
                  const isTwoLines = node.mapLines.length > 1;
                  const labelH = isTwoLines ? 32 : 26;
                  const rectX = Math.max(8, Math.min(960 - node.labelW - 8, node.labelX - node.labelW / 2));
                  const rectY = node.labelY - labelH / 2;

                  return (
                    <g
                      key={node.id}
                      onClick={() => lp.unlocked && onSelectLevel(node.id)}
                      className={lp.unlocked ? 'cursor-pointer' : 'cursor-not-allowed'}
                      filter="url(#hubPinShadow)"
                    >
                      {/* Clean white callout stem connecting each pin to its city label */}
                      <line
                        x1={node.x}
                        y1={node.y}
                        x2={node.labelX}
                        y2={node.labelY}
                        stroke="#FFFFFF"
                        strokeWidth="3"
                        strokeLinecap="round"
                        opacity="0.92"
                      />

                      {isActive && (
                        <circle cx={node.x} cy={node.y} r="28" fill="#F28B82" opacity="0.38">
                          <animate
                            attributeName="r"
                            values="21;33;21"
                            dur="2s"
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="opacity"
                            values="0.48;0.14;0.48"
                            dur="2s"
                            repeatCount="indefinite"
                          />
                        </circle>
                      )}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="18"
                        fill={fillCircle}
                        stroke="#FFFFFF"
                        strokeWidth="3.8"
                      />
                      <text
                        x={node.x}
                        y={node.y + 5}
                        textAnchor="middle"
                        fontSize="14"
                        fontWeight="800"
                        fill="#FFFFFF"
                      >
                        {lp.completed ? '✓' : node.stepNum}
                      </text>

                      {/* Slim City Label Pill */}
                      <rect
                        x={rectX}
                        y={rectY}
                        width={node.labelW}
                        height={labelH}
                        rx="9"
                        fill="#FFFFFF"
                        fillOpacity="0.96"
                        stroke={lp.completed ? '#1D5B47' : lp.unlocked ? '#E09D95' : '#D5CBC0'}
                        strokeWidth="1.6"
                      />
                      {isTwoLines ? (
                        <>
                          <text
                            x={rectX + node.labelW / 2}
                            y={rectY + 13}
                            textAnchor="middle"
                            fontSize="10.2"
                            fontWeight="800"
                            fill={lp.completed ? '#1D5B47' : '#4A354A'}
                          >
                            {node.mapLines[0]}
                          </text>
                          <text
                            x={rectX + node.labelW / 2}
                            y={rectY + 25}
                            textAnchor="middle"
                            fontSize="10.2"
                            fontWeight="800"
                            fill={lp.completed ? '#1D5B47' : '#872924'}
                          >
                            {node.mapLines[1]}
                          </text>
                        </>
                      ) : (
                        <text
                          x={rectX + node.labelW / 2}
                          y={rectY + 16.5}
                          textAnchor="middle"
                          fontSize="10.8"
                          fontWeight="800"
                          fill={lp.completed ? '#1D5B47' : '#4A354A'}
                        >
                          {node.mapLines[0]}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Clean Step-by-Step Route Legend Below Map for Mobile Clarity */}
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {ROUTE_NODES.map((node) => {
                const lp = progress.levels[node.id];
                return (
                  <button
                    key={node.id}
                    type="button"
                    disabled={!lp.unlocked}
                    onClick={() => onSelectLevel(node.id)}
                    className={`flex items-start gap-2.5 rounded-xl border-2 p-2.5 text-left transition-all ${
                      lp.completed
                        ? 'border-[#80C8AE] bg-[#F2FBF7] hover:bg-[#E4F7EE]'
                        : lp.unlocked
                          ? 'border-[#F28B82] bg-white hover:bg-[#FFF0F3]'
                          : 'cursor-not-allowed border-[#E6DCD2] bg-[#F5EFE9] opacity-75'
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white ${
                        lp.completed
                          ? 'bg-[#1D5B47]'
                          : lp.unlocked
                            ? 'bg-[#F28B82]'
                            : 'bg-[#B9ADA0]'
                      }`}
                    >
                      {lp.completed ? '✓' : node.stepNum}
                    </span>
                    <div className="min-w-0">
                      <p className="flex items-center gap-1 text-[11px] font-extrabold text-[#872924]">
                        <MapPin className="h-3 w-3 shrink-0" />
                        <span className="truncate">{node.cityLabel}</span>
                      </p>
                      <p className="text-xs font-extrabold leading-snug text-[#4A354A]">
                        {node.shortTitle}
                      </p>
                      <p className="text-[11px] font-semibold text-[#6B526B]">{node.topicLabel}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 4 Mission Detail Cards */}
        <div className="grid gap-4 md:grid-cols-2">
          {levelOrder.map((lvlId) => {
            const cfg = LEVELS_CONFIG[lvlId];
            const lp = progress.levels[lvlId];
            return (
              <div
                key={lvlId}
                className={`kawaii-card flex flex-col justify-between p-5 ${
                  lp.unlocked ? 'bg-white' : 'bg-[#F5EFE9] opacity-85'
                }`}
              >
                <div className="flex gap-4">
                  <img
                    src={cfg.imageUrl}
                    alt={cfg.dishName}
                    referrerPolicy="no-referrer"
                    className={`h-24 w-24 shrink-0 rounded-2xl border-2 border-[#EFE2D3] object-cover ${
                      lp.unlocked ? '' : 'grayscale'
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-[#6B4A14]">
                      {cfg.numberLabel} · {cfg.subTopicLabel}
                    </p>
                    <h4 className="mt-1 font-display text-lg font-extrabold text-[#4A354A]">
                      {cfg.title}
                    </h4>
                    <p className="text-xs font-bold text-[#D96860]">
                      {cfg.dishName} · {cfg.cityOrigin}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#6B526B]">{cfg.description}</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t-2 border-[#F5E8DC] pt-3">
                  <div>
                    {lp.completed ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1D5B47]">
                        <CheckCircle2 className="h-4 w-4" /> Selesai · Skor {lp.score}/100
                      </span>
                    ) : lp.unlocked ? (
                      <span className="text-xs font-bold text-[#6B526B]">
                        Siap Dimainkan {lp.score > 0 ? `(Skor sementara: ${lp.score})` : ''}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#8A7A8A]">
                        <Lock className="h-3.5 w-3.5" /> Selesaikan level sebelumnya
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    disabled={!lp.unlocked}
                    onClick={() => onSelectLevel(lvlId)}
                    className={`kawaii-btn inline-flex items-center gap-1.5 whitespace-nowrap px-5 py-2.5 text-xs ${
                      lp.unlocked
                        ? lp.completed
                          ? 'bg-[#CDEFE3] text-[#1D5B47] hover:bg-[#BBE7D8]'
                          : `${nextPendingLevel === lvlId ? 'btn-cta-beacon ' : ''}bg-[#F28B82] text-white hover:bg-[#E7776D]`
                        : 'cursor-not-allowed bg-[#E0D6CC] text-[#8A7A8A] shadow-none'
                    }`}
                  >
                    {lp.unlocked ? (
                      <>
                        <Play className="h-3.5 w-3.5 fill-current" />
                        {lp.completed ? 'Mainkan Lagi' : 'Mulai Misi'}
                      </>
                    ) : (
                      <>
                        <Lock className="h-3.5 w-3.5" />
                        Terkunci
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Evaluasi Akhir & Rapor Strip */}
      <div className="grid gap-4 md:grid-cols-2">
        <div
          className={`kawaii-card flex items-center justify-between gap-4 p-5 ${
            progress.finalEvaluation.unlocked ? 'bg-[#F2FBF7]' : 'bg-[#F5EFE9] opacity-85'
          }`}
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#1D5B47]">
              {progress.finalEvaluation.unlocked ? (
                <ClipboardCheck className="h-6 w-6" />
              ) : (
                <Lock className="h-6 w-6 text-[#8A7A8A]" />
              )}
            </div>
            <div>
              <h4 className="font-display text-lg font-extrabold text-[#4A354A]">
                Evaluasi Akhir (15 Soal) & Proyek C6
              </h4>
              <p className="text-xs text-[#5D455D]">
                {progress.finalEvaluation.unlocked
                  ? 'Terbuka! Selesaikan untuk meraih gelar Sang Ahli Kuliner.'
                  : 'Terbuka otomatis setelah menyelesaikan keempat level di atas.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={!progress.finalEvaluation.unlocked}
            onClick={onOpenFinalEval}
            className={`kawaii-btn shrink-0 whitespace-nowrap px-4 py-2 text-xs ${
              progress.finalEvaluation.unlocked
                ? `${!progress.finalEvaluation.completed ? 'btn-cta-beacon ' : ''}bg-[#1D5B47] text-white`
                : 'cursor-not-allowed bg-[#E0D6CC] text-[#8A7A8A] shadow-none'
            }`}
          >
            {progress.finalEvaluation.unlocked ? 'Buka Evaluasi' : 'Terkunci'}
          </button>
        </div>

        <div className="kawaii-card flex items-center justify-between gap-4 bg-[#FFF9EC] p-5">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#D96860]">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-display text-lg font-extrabold text-[#4A354A]">
                Laporan Hasil Belajar & Sertifikat PDF
              </h4>
              <p className="text-xs text-[#6B526B]">
                Pantau penguasaan Bab 3, Taksonomi Bloom C1–C6, dan unduh PDF resmi.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenReport}
            className="kawaii-btn shrink-0 whitespace-nowrap bg-[#FFE7B8] px-4 py-2 text-xs text-[#6B4A14] hover:bg-[#FFDC99]"
          >
            Lihat Rapor
          </button>
        </div>
      </div>
    </div>
  );
};
