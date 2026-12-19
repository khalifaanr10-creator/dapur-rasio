import React from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { PROLOGUE_SLIDES } from '../data/curriculum';

interface PrologueViewProps {
  currentStep: number;
  studentName: string;
  gender: 'cewek' | 'cowok';
  onStepChange: (nextStep: number) => void;
  onComplete: () => void;
}

export const PrologueView: React.FC<PrologueViewProps> = ({
  currentStep,
  studentName,
  gender,
  onStepChange,
  onComplete,
}) => {
  const slide = PROLOGUE_SLIDES[currentStep] || PROLOGUE_SLIDES[0];
  const isLast = currentStep >= PROLOGUE_SLIDES.length - 1;
  const activeImageUrl =
    slide.id === 3
      ? gender === 'cowok'
        ? '/dapur-rasio/src/assets/images/karakter_cucu_cowok_1797407447597.jpg'
        : '/dapur-rasio/src/assets/images/karakter_cucu_cewek_1797407448725.jpg'
      : slide.imageUrl;

  return (
    <div className="min-h-screen bg-[#FFF9EC] px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-4xl">
        {/* Progress step indicator */}
        <div className="mb-5 flex items-center justify-between rounded-[20px] border-2 border-[#EFE2D3] bg-white px-5 py-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[#D96860]" />
            <span className="font-display text-base font-bold text-[#4A354A]">
              Kisah Awal — {studentName}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {PROLOGUE_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => onStepChange(idx)}
                aria-label={`Langkah cerita ${idx + 1}`}
                className={`h-3 rounded-full transition-all ${
                  idx === currentStep
                    ? 'w-8 bg-[#F28B82]'
                    : idx < currentStep
                      ? 'w-3 bg-[#CDEFE3]'
                      : 'w-3 bg-[#EFE2D3]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Main story card */}
        <div className="kawaii-card overflow-hidden bg-white">
          <div className="grid md:grid-cols-12">
            <div className="flex items-center justify-center bg-[#FFF0F3] p-4 sm:p-5 md:col-span-6">
              <img
                src={activeImageUrl}
                alt={slide.title}
                referrerPolicy="no-referrer"
                className={
                  slide.id === 1 || slide.id === 3
                    ? 'aspect-square w-full max-w-[340px] rounded-[18px] border-2 border-white bg-[#FFF9EC] object-cover shadow-xs'
                    : 'h-auto max-h-[360px] w-full rounded-[18px] border-2 border-white object-contain shadow-xs'
                }
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
              <div>
                <span className="inline-block rounded-full bg-[#FFE7B8] px-3.5 py-1 text-xs font-bold text-[#6B4A14]">
                  {slide.sceneBadge}
                </span>
                <h1 className="mt-3 font-display text-2xl font-extrabold text-[#4A354A] sm:text-3xl">
                  {slide.title}
                </h1>
                <p className="text-sm font-semibold text-[#8A6D8A]">{slide.subtitle}</p>

                {/* Kakek's East Javanese Quote + Indonesian translation right below */}
                <div className="mt-5 rounded-2xl border-2 border-[#EFE2D3] bg-[#FFF9EC] p-4">
                  <p className="font-display text-base font-semibold italic leading-relaxed text-[#4A354A]">
                    {slide.javaneseQuote}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#7A617A]">
                    Terjemahan: {slide.indonesianTranslation}
                  </p>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#5D455D] sm:text-base">
                  {slide.storyText}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#F6ECE0] pt-4">
                <div className="flex items-center gap-2">
                  {currentStep > 0 && (
                    <button
                      type="button"
                      onClick={() => onStepChange(currentStep - 1)}
                      className="kawaii-btn inline-flex items-center gap-1.5 border-2 border-[#E6D4C3] bg-white px-4 py-2.5 text-sm text-[#6B526B]"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Sebelumnya
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onComplete}
                    className="rounded-full px-3 py-2 text-xs font-bold text-[#8A6D8A] hover:bg-[#FFF0F3]"
                  >
                    Lewati Cerita
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (isLast) {
                      onComplete();
                    } else {
                      onStepChange(currentStep + 1);
                    }
                  }}
                  className="kawaii-btn btn-cta-beacon inline-flex items-center gap-2 bg-[#F28B82] px-6 py-3 text-sm text-white hover:bg-[#E7776D]"
                >
                  {slide.actionLabel}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
