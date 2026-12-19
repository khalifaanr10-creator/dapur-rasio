import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface InteractiveSotoPotProps {
  fillPercent: number;
  hasAyam: boolean;
  hasKaldu: boolean;
  hasKoya: boolean;
  mixClicks: number;
  requiredClicks?: number;
  isMixed: boolean;
  hasIngredients: boolean;
  studentName: string;
  studentImg: string;
  pouringItem?: { img?: string; emoji?: string; label: string } | null;
  onMixClick: () => void;
  buttonTextIdle?: string;
  variant?: 'soto' | 'rawon';
}

export const InteractiveSotoPot: React.FC<InteractiveSotoPotProps> = ({
  fillPercent,
  hasAyam,
  hasKaldu,
  hasKoya,
  mixClicks,
  requiredClicks = 5,
  isMixed,
  hasIngredients,
  studentName,
  studentImg,
  pouringItem,
  onMixClick,
  buttonTextIdle,
  variant = 'soto',
}) => {
  const [ladleSide, setLadleSide] = useState<number>(0);

  const isRawon = variant === 'rawon';
  const resolvedIdleButton =
    buttonTextIdle ??
    (isRawon
      ? 'Aduk Kuah Rawon (Ketuk Panci / Tombol Ini)'
      : 'Aduk Kuah Soto (Ketuk Panci / Tombol Ini)');

  const clampedClicks = Math.min(requiredClicks, mixClicks);
  const mixProgress = requiredClicks > 0 ? clampedClicks / requiredClicks : 0;
  const visibleFill = hasIngredients ? Math.max(32, Math.min(100, fillPercent)) : 0;
  const brothTopY = 176 - Math.round((visibleFill / 100) * 68);

  const handleTriggerMix = () => {
    setLadleSide((s) => s + 1);
    onMixClick();
  };

  const ladleRotate = isMixed
    ? 0
    : ladleSide > 0
      ? ladleSide % 2 === 1
        ? [0, -10, 7, 0]
        : [0, 10, -7, 0]
      : 0;
  const ladleShiftX = isMixed
    ? 0
    : ladleSide > 0
      ? ladleSide % 2 === 1
        ? [0, -7, 6, 0]
        : [0, 7, -6, 0]
      : 0;
  const ladleShiftY = isMixed ? 0 : ladleSide > 0 ? [0, 3, -1, 0] : 0;

  const isLiquidPour = Boolean(pouringItem?.label.toLowerCase().includes('kaldu'));
  const isKoyaPour = Boolean(
    pouringItem?.label.toLowerCase().includes('koya') ||
      pouringItem?.label.toLowerCase().includes('kluwek')
  );

  return (
    <div className="relative flex flex-col items-center justify-center rounded-[24px] border-2 border-[#BBE7D8] bg-[#F2FBF7] p-4 sm:p-5">
      {/* Floating Pour Tag */}
      <AnimatePresence>
        {pouringItem && (
          <motion.div
            key={`${pouringItem.label}-${fillPercent}`}
            initial={{ y: -22, opacity: 0, scale: 0.78 }}
            animate={{ y: 12, opacity: 1, scale: 1.05 }}
            exit={{ y: 30, opacity: 0, scale: 0.88 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="pointer-events-none absolute top-2 z-20 flex items-center gap-2 rounded-full border-2 border-[#F2C97D] bg-white px-3 py-1.5 shadow-md"
          >
            <span className="text-base">{pouringItem.emoji || '🍲'}</span>
            <span className="text-xs font-extrabold text-[#6B4A14]">
              Memasukkan {pouringItem.label}...
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Stirring Progress Strip */}
      <AnimatePresence>
        {hasIngredients && clampedClicks > 0 && !isMixed && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            className="mb-3 flex w-full max-w-md items-center gap-3 rounded-2xl border-2 border-[#80C8AE] bg-white px-3.5 py-2 shadow-xs"
          >
            <motion.img
              key={ladleSide}
              src={studentImg}
              alt={`${studentName} mengaduk kuah soto`}
              animate={{ rotate: [-10, 8, 0] }}
              transition={{ duration: 0.26 }}
              className="h-11 w-11 shrink-0 rounded-xl border-2 border-[#CDEFE3] object-cover"
            />
            <div className="flex-1">
              <div className="flex items-center justify-between text-xs font-extrabold text-[#1D5B47]">
                <span>
                  🥄 {studentName} mengaduk kuah {isRawon ? 'Rawon' : 'Soto'}...
                </span>
                <span className="math-expr rounded-full bg-[#CDEFE3] px-2.5 py-0.5 text-[#1D5B47] tabular-nums">
                  {clampedClicks} / {requiredClicks}
                </span>
              </div>
              <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#E8F4EF]">
                <motion.div
                  animate={{ width: `${mixProgress * 100}%` }}
                  transition={{ duration: 0.2 }}
                  className="h-full rounded-full bg-[#1D5B47]"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Kling! Ready Bubble */}
      <AnimatePresence>
        {isMixed && (
          <motion.div
            initial={{ scale: 0.58, y: 8, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 18 }}
            className="z-20 mb-2 inline-flex items-center gap-2 rounded-full border-2 border-[#80C8AE] bg-[#CDEFE3] px-4 py-1.5 font-display text-sm font-extrabold text-[#1D5B47] shadow-md"
          >
            <span>🔔 Kling!</span>
            <span>
              {isRawon
                ? 'Kuah Rawon hitam pekat sudah harum!'
                : 'Kuah Soto sudah harum & merata!'}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Simmering Pot */}
      <button
        type="button"
        onClick={handleTriggerMix}
        className="group relative w-full max-w-[330px] cursor-pointer rounded-3xl p-1 transition-transform active:scale-95 focus:outline-none"
        title={
          hasIngredients && !isMixed
            ? `Ketuk panci beberapa kali untuk mengaduk kuah ${isRawon ? 'rawon' : 'soto'}!`
            : isRawon
              ? 'Panci Rawon Daging Jawa Timur'
              : 'Panci Soto Ayam Lamongan'
        }
      >
        <svg
          viewBox="0 0 320 220"
          className="h-48 w-full"
          role="img"
          aria-label={isRawon ? 'Panci Rawon Interaktif' : 'Panci Soto Ayam Lamongan Interaktif'}
        >
          {/* Stove Base & Simmering Flame */}
          <rect x="44" y="190" width="232" height="14" rx="7" fill="#5A4A5A" />
          <motion.ellipse
            cx="160"
            cy="189"
            rx="56"
            ry="7"
            animate={{ opacity: [0.55, 0.95, 0.55], scaleX: [0.95, 1.06, 0.95] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            fill="#FF8A4C"
          />

          {/* Steam wisps when broth is present */}
          {hasIngredients && (
            <g opacity="0.65">
              <motion.path
                d="M 118 68 Q 112 52 122 38"
                fill="none"
                stroke="#80C8AE"
                strokeWidth="3.5"
                strokeLinecap="round"
                animate={{ y: [0, -10, 0], opacity: [0.25, 0.8, 0.25] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              />
              <motion.path
                d="M 160 62 Q 168 46 156 30"
                fill="none"
                stroke="#80C8AE"
                strokeWidth="3.5"
                strokeLinecap="round"
                animate={{ y: [0, -12, 0], opacity: [0.3, 0.85, 0.3] }}
                transition={{ duration: 2.1, delay: 0.4, repeat: Infinity }}
              />
              <motion.path
                d="M 202 68 Q 196 52 206 38"
                fill="none"
                stroke="#80C8AE"
                strokeWidth="3.5"
                strokeLinecap="round"
                animate={{ y: [0, -10, 0], opacity: [0.25, 0.8, 0.25] }}
                transition={{ duration: 1.9, delay: 0.8, repeat: Infinity }}
              />
            </g>
          )}

          {/* Pouring Stream or Shavings */}
          {pouringItem && (
            <g>
              {isLiquidPour ? (
                <motion.path
                  initial={{ pathLength: 0, opacity: 0.5 }}
                  animate={{ pathLength: 1, opacity: 0.95 }}
                  transition={{ duration: 0.36 }}
                  d={`M 134 26 Q 146 66 152 ${brothTopY + 10}`}
                  fill="none"
                  stroke="#F7C948"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
              ) : (
                <g>
                  {[0, 1, 2, 3, 4, 5].map((idx) => (
                    <motion.circle
                      key={idx}
                      cx={132 + (idx % 3) * 12}
                      initial={{ cy: 32 + idx * 3, opacity: 1, r: 4.5 }}
                      animate={{
                        cy: brothTopY + 10,
                        opacity: [1, 1, 0.2],
                        r: [4.5, 5.5, 3],
                      }}
                      transition={{ duration: 0.36, delay: idx * 0.03 }}
                      fill={
                        isRawon
                          ? isKoyaPour
                            ? '#3D2418'
                            : '#B85D43'
                          : isKoyaPour
                            ? '#E69F3E'
                            : '#FFE7B8'
                      }
                      stroke={isRawon ? '#24140D' : '#C68B2C'}
                      strokeWidth="0.9"
                    />
                  ))}
                </g>
              )}
            </g>
          )}

          <defs>
            <clipPath id="sotoPotClip">
              <rect x="74" y="92" width="172" height="94" rx="22" />
            </clipPath>
          </defs>

          {/* Pot Handles */}
          <path
            d="M 70 112 C 48 112 48 138 70 138"
            fill="none"
            stroke="#5A4A5A"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M 250 112 C 272 112 272 138 250 138"
            fill="none"
            stroke="#5A4A5A"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Pot Interior & Broth */}
          <g clipPath="url(#sotoPotClip)">
            <rect x="70" y="90" width="180" height="100" fill="#FFFDF8" />

            {hasIngredients && (
              <motion.g
                key={`broth-${ladleSide}-${visibleFill}`}
                animate={{
                  scaleX: pouringItem || (ladleSide > 0 && !isMixed) ? [1, 1.03, 0.98, 1] : 1,
                  scaleY: pouringItem || (ladleSide > 0 && !isMixed) ? [1, 0.96, 1.03, 1] : 1,
                }}
                transition={{ duration: 0.28 }}
                style={{ originX: '160px', originY: '154px' }}
              >
                {/* Golden Soto Broth or Dark Kluwek Rawon Broth */}
                <path
                  d={`M 70 ${brothTopY + 10} Q 115 ${brothTopY} 160 ${brothTopY + 7} T 250 ${brothTopY + 9} L 250 190 L 70 190 Z`}
                  fill={
                    isRawon
                      ? isMixed
                        ? '#3B2214'
                        : hasKoya
                          ? '#4E2F1E'
                          : '#9E683B'
                      : isMixed
                        ? '#F5B82E'
                        : hasKaldu
                          ? '#F7CA4D'
                          : '#FFF1C9'
                  }
                />
                <path
                  d={`M 74 ${brothTopY + 11} Q 118 ${brothTopY + 2} 160 ${brothTopY + 8} T 246 ${brothTopY + 10}`}
                  fill="none"
                  stroke={isRawon ? '#8A5638' : '#FFF4CC'}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Shredded Chicken Pieces (Soto) or Tender Beef Cubes (Rawon) */}
                {hasAyam &&
                  (isRawon ? (
                    <g fill="#7A3E2A" stroke="#4D2315" strokeWidth="1.2">
                      <rect x="102" y={brothTopY + 15} width="18" height="12" rx="4" transform={`rotate(-6 111 ${brothTopY + 21})`} />
                      <rect x="138" y={brothTopY + 20} width="20" height="13" rx="4" transform={`rotate(5 148 ${brothTopY + 26})`} />
                      <rect x="176" y={brothTopY + 16} width="19" height="12" rx="4" transform={`rotate(-4 185 ${brothTopY + 22})`} />
                    </g>
                  ) : (
                    <g fill="#FFF5DA" stroke="#D99B38" strokeWidth="1.2">
                      <rect x="102" y={brothTopY + 16} width="22" height="8" rx="4" transform={`rotate(-8 113 ${brothTopY + 20})`} />
                      <rect x="136" y={brothTopY + 22} width="26" height="9" rx="4.5" transform={`rotate(6 149 ${brothTopY + 26})`} />
                      <rect x="174" y={brothTopY + 17} width="24" height="8" rx="4" transform={`rotate(-5 186 ${brothTopY + 21})`} />
                    </g>
                  ))}

                {/* Savory Koya Sprinkles (Soto) or Dark Kluwek Spice Swirls (Rawon) */}
                {hasKoya && (
                  <g fill={isRawon ? '#24140D' : '#C9781E'}>
                    <circle cx="118" cy={brothTopY + 14} r="3.4" />
                    <circle cx="152" cy={brothTopY + 13} r="3" />
                    <circle cx="188" cy={brothTopY + 15} r="3.4" />
                    <circle cx="204" cy={brothTopY + 22} r="2.8" />
                    <circle cx="128" cy={brothTopY + 27} r="3.1" />
                  </g>
                )}

                {/* Fresh Scallion & Tauge/Lime Garnish when Mixed */}
                {isMixed && (
                  <g>
                    <circle cx="132" cy={brothTopY + 12} r="4.2" fill={isRawon ? '#F3E5B5' : '#2B8A5B'} />
                    <circle cx="176" cy={brothTopY + 14} r="4" fill="#2B8A5B" />
                    <circle cx="158" cy={brothTopY + 19} r="4.2" fill={isRawon ? '#FFE7B8' : '#46A874'} />
                  </g>
                )}
              </motion.g>
            )}
          </g>

          {/* Single Unbroken Continuous Stainless Ladle pivoting naturally from top grip */}
          <motion.g
            key={`ladle-sweep-${ladleSide}-${isMixed ? 'done' : 'stir'}`}
            animate={{ rotate: ladleRotate, x: ladleShiftX, y: ladleShiftY }}
            transition={{ duration: 0.46, ease: 'easeInOut' }}
            style={{ originX: '169px', originY: '34px' }}
          >
            <line
              x1="171"
              y1="32"
              x2="160"
              y2="130"
              stroke="#7A8699"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <ellipse
              cx="160"
              cy="135"
              rx="13"
              ry="7.5"
              fill="#DCE5F0"
              stroke="#64748B"
              strokeWidth="2.8"
            />
          </motion.g>

          {/* Outer Pot Outline */}
          <rect
            x="72"
            y="92"
            width="176"
            height="96"
            rx="22"
            fill="none"
            stroke="#5A4A5A"
            strokeWidth="4.5"
          />
          <ellipse
            cx="160"
            cy="94"
            rx="88"
            ry="10"
            fill="#FFF9EC"
            fillOpacity="0.32"
            stroke="#5A4A5A"
            strokeWidth="4"
          />

          {/* Cute Smile on Pot */}
          <circle cx="140" cy="158" r="2.8" fill="#5A4A5A" />
          <circle cx="180" cy="158" r="2.8" fill="#5A4A5A" />
          <path
            d="M 152 162 Q 160 168 168 162"
            fill="none"
            stroke="#5A4A5A"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>

        {!hasIngredients && (
          <p className="mt-1 text-center text-[11px] font-bold text-[#7A617A]">
            {isRawon
              ? 'Ketuk bahan di atas untuk mengisi panci Rawon Daging'
              : 'Ketuk bahan di sebelah kiri untuk mengisi panci Soto Lamongan'}
          </p>
        )}
        {hasIngredients && !isMixed && (
          <p className="mt-1 text-center text-[11px] font-extrabold text-[#1D5B47] group-hover:underline">
            👆 Klik di sini (panci atau tombol di bawah) · {clampedClicks}/{requiredClicks} kali aduk
          </p>
        )}
      </button>

      <button
        type="button"
        onClick={handleTriggerMix}
        className={`kawaii-btn mt-3 w-full px-4 py-2.5 text-xs ${
          hasIngredients && !isMixed
            ? 'btn-cta-beacon border-2 border-[#80C8AE] bg-[#1D5B47] text-white'
            : isMixed
              ? 'border-2 border-[#80C8AE] bg-[#CDEFE3] text-[#1D5B47]'
              : 'border-2 border-[#9AD8C2] bg-[#CDEFE3] text-[#1D5B47]'
        }`}
      >
        {isMixed
          ? isRawon
            ? '✓ Kling! Kuah Rawon Hitam Pekat Sudah Harum'
            : '✓ Kling! Kuah Soto Sudah Harum & Merata'
          : hasIngredients && clampedClicks > 0
            ? `🥄 Aduk Kuah ${isRawon ? 'Rawon' : 'Soto'} Lagi (${clampedClicks}/${requiredClicks} klik)`
            : `🥄 ${resolvedIdleButton}`}
      </button>
    </div>
  );
};
