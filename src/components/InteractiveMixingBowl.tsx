import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface InteractiveMixingBowlProps {
  fillPercent: number;
  hasFlour: boolean;
  hasSugar: boolean;
  hasLiquid: boolean;
  hasBanana?: boolean;
  mixClicks: number;
  requiredClicks?: number;
  isMixed: boolean;
  hasIngredients: boolean;
  studentName: string;
  studentImg: string;
  pouringItem?: { img: string; label: string } | null;
  onMixClick: () => void;
  buttonTextIdle?: string;
}

export const InteractiveMixingBowl: React.FC<InteractiveMixingBowlProps> = ({
  fillPercent,
  hasFlour,
  hasSugar,
  hasLiquid,
  hasBanana = false,
  mixClicks,
  requiredClicks = 5,
  isMixed,
  hasIngredients,
  studentName,
  studentImg,
  pouringItem,
  onMixClick,
  buttonTextIdle = 'Aduk Adonan (Ketuk Mangkuk / Tombol Ini)',
}) => {
  const [whiskSide, setWhiskSide] = useState<number>(0);

  const clampedClicks = Math.min(requiredClicks, mixClicks);
  const mixProgress = requiredClicks > 0 ? clampedClicks / requiredClicks : 0;
  const visibleFill = hasIngredients ? Math.max(34, Math.min(100, fillPercent)) : 0;
  const batterTopY = 178 - Math.round((visibleFill / 100) * 74);

  const handleTriggerMix = () => {
    setWhiskSide((s) => s + 1);
    onMixClick();
  };

  const whiskRotate = isMixed
    ? 0
    : whiskSide > 0
      ? whiskSide % 2 === 1
        ? [0, -10, 7, 0]
        : [0, 10, -7, 0]
      : 0;
  const whiskShiftX = isMixed
    ? 0
    : whiskSide > 0
      ? whiskSide % 2 === 1
        ? [0, -7, 6, 0]
        : [0, 7, -6, 0]
      : 0;
  const whiskShiftY = isMixed ? 0 : whiskSide > 0 ? [0, 3, -1, 0] : 0;

  const isLiquidPour = Boolean(
    pouringItem?.label.toLowerCase().includes('santan') ||
      pouringItem?.label.toLowerCase().includes('air')
  );
  const isBananaPour = Boolean(pouringItem?.label.toLowerCase().includes('pisang'));
  const pourParticleColor = isLiquidPour
    ? '#FFFDF6'
    : isBananaPour
      ? '#F5B841'
      : '#FFFFFF';

  return (
    <div className="relative flex flex-col items-center justify-center rounded-[24px] border-2 border-[#EFE2D3] bg-[#FFF9EC] p-4 sm:p-5">
      {/* Animated Pouring Scoop + Floating Ingredient Tag when pouring into the bowl */}
      <AnimatePresence>
        {pouringItem && (
          <motion.div
            key={`${pouringItem.label}-${fillPercent}`}
            initial={{ y: -26, opacity: 0, scale: 0.72, rotate: -14 }}
            animate={{ y: 18, opacity: 1, scale: 1.08, rotate: 12 }}
            exit={{ y: 38, opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.42, ease: 'easeOut' }}
            className="pointer-events-none absolute top-2 z-20 flex items-center gap-2 rounded-full border-2 border-[#F2C97D] bg-white px-3 py-1.5 shadow-md"
          >
            <img
              src={pouringItem.img}
              alt={pouringItem.label}
              className="h-7 w-7 rounded-lg object-cover"
            />
            <span className="text-xs font-extrabold text-[#6B4A14]">
              Menuang {pouringItem.label}...
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Student Stirring Progress Strip when actively mixing (1..requiredClicks-1) */}
      <AnimatePresence>
        {hasIngredients && clampedClicks > 0 && !isMixed && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            className="mb-3 flex w-full max-w-md items-center gap-3 rounded-2xl border-2 border-[#F5C57A] bg-white px-3.5 py-2 shadow-xs"
          >
            <motion.img
              key={whiskSide}
              src={studentImg}
              alt={`${studentName} mengaduk adonan`}
              animate={{ rotate: [-10, 8, 0] }}
              transition={{ duration: 0.28 }}
              className="h-11 w-11 shrink-0 rounded-xl border-2 border-[#FFE7B8] object-cover"
            />
            <div className="flex-1">
              <div className="flex items-center justify-between text-xs font-extrabold text-[#6B4A14]">
                <span>🌀 {studentName} sedang mengaduk adonan...</span>
                <span className="math-expr rounded-full bg-[#FFE7B8] px-2.5 py-0.5 text-[#6B4A14] tabular-nums">
                  {clampedClicks} / {requiredClicks}
                </span>
              </div>
              <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#FFF0F3]">
                <motion.div
                  animate={{ width: `${mixProgress * 100}%` }}
                  transition={{ duration: 0.2 }}
                  className="h-full rounded-full bg-[#F28B82]"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* "Kling! Adonan sudah tercampur!" Bubble */}
      <AnimatePresence>
        {isMixed && (
          <motion.div
            initial={{ scale: 0.55, y: 10, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 340, damping: 18 }}
            className="z-20 mb-2 inline-flex items-center gap-2 rounded-full border-2 border-[#80C8AE] bg-[#CDEFE3] px-4 py-1.5 font-display text-sm font-extrabold text-[#1D5B47] shadow-md"
          >
            <span>🔔 Kling!</span>
            <span>Adonan sudah tercampur!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clickable Interactive Bowl with Cascading Pour Stream & Visible Layered Dough */}
      <button
        type="button"
        onClick={handleTriggerMix}
        className="group relative w-full max-w-[330px] cursor-pointer rounded-3xl p-1 transition-transform active:scale-95 focus:outline-none"
        title={
          hasIngredients && !isMixed
            ? 'Klik beberapa kali untuk mengaduk adonan!'
            : 'Mangkuk adonan Ledre'
        }
      >
        <svg
          viewBox="0 0 320 220"
          className="h-48 w-full"
          role="img"
          aria-label="Mangkuk Adonan Ledre Interaktif"
        >
          {/* Wooden table base */}
          <rect x="20" y="182" width="280" height="16" rx="8" fill="#E8C8A6" />

          {/* Tilted Pouring Cup & Falling Flour / Liquid Cascade when pouringItem is active */}
          {pouringItem && (
            <g>
              <motion.g
                initial={{ rotate: -8, x: -6, y: -6 }}
                animate={{ rotate: 28, x: 0, y: 4 }}
                transition={{ duration: 0.35 }}
                style={{ originX: '122px', originY: '36px' }}
              >
                <rect
                  x="96"
                  y="14"
                  width="36"
                  height="28"
                  rx="7"
                  fill="#FFE7B8"
                  stroke="#A66E4E"
                  strokeWidth="2.5"
                />
                <path
                  d="M 126 22 Q 140 24 134 38"
                  fill="none"
                  stroke="#A66E4E"
                  strokeWidth="2.5"
                />
              </motion.g>

              {/* Cascading flour/sugar particles or coconut liquid stream */}
              {isLiquidPour ? (
                <motion.path
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  animate={{ pathLength: 1, opacity: 0.95 }}
                  transition={{ duration: 0.36 }}
                  d={`M 134 38 Q 146 72 152 ${batterTopY + 12}`}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              ) : (
                <g>
                  {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
                    <motion.circle
                      key={idx}
                      cx={132 + (idx % 3) * 10}
                      initial={{ cy: 36 + idx * 3, opacity: 1, r: 4.5 }}
                      animate={{
                        cy: batterTopY + 8,
                        opacity: [1, 1, 0.2],
                        r: [4.5, 5.5, 3],
                      }}
                      transition={{ duration: 0.38, delay: idx * 0.03 }}
                      fill={pourParticleColor}
                      stroke="#DFC9B4"
                      strokeWidth="0.9"
                    />
                  ))}
                  {/* Soft flour puff cloud landing on top of batter */}
                  <motion.ellipse
                    cx="150"
                    cy={batterTopY + 6}
                    initial={{ rx: 8, ry: 4, opacity: 0.9 }}
                    animate={{ rx: 28, ry: 11, opacity: 0 }}
                    transition={{ duration: 0.42 }}
                    fill="#FFFFFF"
                  />
                </g>
              )}
            </g>
          )}

          <defs>
            <clipPath id="kawaiiDoughBowlClip">
              <path d="M 74 100 L 246 100 C 242 164 205 184 160 184 C 115 184 78 164 74 100 Z" />
            </clipPath>
          </defs>

          {/* Bowl Interior & Visible Dough Layers */}
          <g clipPath="url(#kawaiiDoughBowlClip)">
            <rect x="68" y="94" width="184" height="96" fill="#FFFDF8" />

            {hasIngredients && (
              <motion.g
                key={`dough-${whiskSide}-${visibleFill}`}
                animate={{
                  scaleX:
                    pouringItem || (whiskSide > 0 && !isMixed) ? [1, 1.04, 0.98, 1] : 1,
                  scaleY:
                    pouringItem || (whiskSide > 0 && !isMixed) ? [1, 0.95, 1.03, 1] : 1,
                }}
                transition={{ duration: 0.28 }}
                style={{ originX: '160px', originY: '154px' }}
              >
                {/* Main Creamy Dough / Batter Mound */}
                <path
                  d={`M 68 ${batterTopY + 12} Q 112 ${batterTopY} 160 ${batterTopY + 8} T 252 ${batterTopY + 10} L 252 192 L 68 192 Z`}
                  fill={
                    isMixed
                      ? '#F7CD67'
                      : mixProgress > 0.5
                        ? '#FBE08E'
                        : '#FFF0C2'
                  }
                />

                {/* Soft Batter Top Rim Highlight */}
                <path
                  d={`M 72 ${batterTopY + 13} Q 116 ${batterTopY + 2} 160 ${batterTopY + 9} T 248 ${batterTopY + 11}`}
                  fill="none"
                  stroke="#FFF9E6"
                  strokeWidth="4"
                  strokeLinecap="round"
                />

                {/* Unmixed / Partially-Mixed Visible Ingredient Textures */}
                {!isMixed && (
                  <g opacity={Math.max(0.2, 1 - mixProgress * 0.84)}>
                    {/* Flour Mounds (Tepung Beras & Tapioka) */}
                    {hasFlour && (
                      <g>
                        <ellipse
                          cx="124"
                          cy={batterTopY + 18}
                          rx="25"
                          ry="10"
                          fill="#FFFFFF"
                          opacity="0.94"
                        />
                        <ellipse
                          cx="134"
                          cy={batterTopY + 13}
                          rx="14"
                          ry="7"
                          fill="#FAF3E3"
                        />
                      </g>
                    )}

                    {/* Creamy Santan Liquid Swirl */}
                    {hasLiquid && (
                      <path
                        d={`M 148 ${batterTopY + 20} Q 182 ${batterTopY + 8} 214 ${batterTopY + 22} Q 188 ${batterTopY + 32} 148 ${batterTopY + 20} Z`}
                        fill="#FFFFFF"
                        opacity="0.76"
                      />
                    )}

                    {/* Sugar Crystals */}
                    {hasSugar && (
                      <g fill="#FFFDF6" stroke="#E5B97A" strokeWidth="0.8">
                        <circle cx="176" cy={batterTopY + 20} r="3.4" />
                        <circle cx="185" cy={batterTopY + 25} r="2.9" />
                        <circle cx="168" cy={batterTopY + 27} r="3.1" />
                        <circle cx="192" cy={batterTopY + 18} r="2.7" />
                      </g>
                    )}

                    {/* Mashed Pisang Raja Chunks */}
                    {hasBanana && (
                      <g>
                        <ellipse
                          cx="148"
                          cy={batterTopY + 30}
                          rx="11"
                          ry="6"
                          fill="#F5B841"
                        />
                        <ellipse
                          cx="188"
                          cy={batterTopY + 31}
                          rx="9"
                          ry="5"
                          fill="#E6A128"
                        />
                      </g>
                    )}
                  </g>
                )}

                {/* Mixing Swirl Lines showing active kneading/blending */}
                {clampedClicks > 0 && (
                  <g
                    fill="none"
                    stroke={isMixed ? '#D89624' : '#E5AE44'}
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    opacity={isMixed ? 0.72 : 0.9}
                  >
                    <path
                      d={`M 102 ${batterTopY + 26} Q 160 ${batterTopY + 38} 218 ${batterTopY + 24}`}
                    />
                    <path
                      d={`M 120 ${batterTopY + 37} Q 160 ${batterTopY + 47} 200 ${batterTopY + 35}`}
                    />
                    {isMixed && (
                      <ellipse
                        cx="160"
                        cy={batterTopY + 22}
                        rx="44"
                        ry="9"
                        stroke="#FFF4CC"
                        strokeWidth="2.5"
                      />
                    )}
                  </g>
                )}
              </motion.g>
            )}
          </g>

          {/* Single Unbroken Continuous Wooden Whisk pivoting naturally from top grip */}
          <motion.g
            key={`whisk-sweep-${whiskSide}-${isMixed ? 'done' : 'stir'}`}
            animate={{ rotate: whiskRotate, x: whiskShiftX, y: whiskShiftY }}
            transition={{ duration: 0.46, ease: 'easeInOut' }}
            style={{ originX: '169px', originY: '36px' }}
          >
            <line
              x1="171"
              y1="34"
              x2="160"
              y2="131"
              stroke="#8E593B"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <ellipse
              cx="160"
              cy="136"
              rx="13"
              ry="7"
              fill="#F3D6B3"
              fillOpacity="0.65"
              stroke="#A97455"
              strokeWidth="3"
            />
          </motion.g>

          {/* Outer Bowl Outline */}
          <path
            d="M 70 100 L 250 100 C 246 168 208 188 160 188 C 112 188 74 168 70 100 Z"
            fill="none"
            stroke="#6B526B"
            strokeWidth="4.5"
          />
          <ellipse
            cx="160"
            cy="100"
            rx="90"
            ry="11"
            fill="#FFE7B8"
            fillOpacity="0.28"
            stroke="#6B526B"
            strokeWidth="4"
          />

          {/* Cute Kawaii Smile on Bowl */}
          <circle cx="138" cy="160" r="3" fill="#6B526B" />
          <circle cx="182" cy="160" r="3" fill="#6B526B" />
          <path
            d="M 152 164 Q 160 171 168 164"
            fill="none"
            stroke="#6B526B"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>

        {!hasIngredients && (
          <p className="mt-1 text-center text-[11px] font-bold text-[#8A7A8A]">
            Tuang bahan terlebih dahulu agar adonan muncul di mangkuk
          </p>
        )}
        {hasIngredients && !isMixed && (
          <p className="mt-1 text-center text-[11px] font-extrabold text-[#D96860] group-hover:underline">
            👆 Klik di sini (mangkuk atau tombol di bawah) · {clampedClicks}/{requiredClicks} kali aduk
          </p>
        )}
      </button>

      {/* Direct Stir Click Button */}
      <button
        type="button"
        onClick={handleTriggerMix}
        className={`kawaii-btn mt-3 w-full px-4 py-2.5 text-xs ${
          hasIngredients && !isMixed
            ? 'btn-cta-beacon border-2 border-[#F5C57A] bg-[#FFE7B8] text-[#6B4A14]'
            : isMixed
              ? 'border-2 border-[#80C8AE] bg-[#CDEFE3] text-[#1D5B47]'
              : 'border-2 border-[#F5C57A] bg-[#FFE7B8] text-[#6B4A14]'
        }`}
      >
        {isMixed
          ? '✓ Kling! Adonan Sudah Tercampur'
          : hasIngredients && clampedClicks > 0
            ? `🌀 Aduk Adonan Lagi (${clampedClicks}/${requiredClicks} klik)`
            : `🌀 ${buttonTextIdle}`}
      </button>
    </div>
  );
};
