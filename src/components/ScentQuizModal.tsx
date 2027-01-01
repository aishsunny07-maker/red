import {useEffect, useState} from 'react';
import {ArrowLeft, ArrowRight, RotateCcw, X} from 'lucide-react';
import {AnimatePresence, motion} from 'framer-motion';
import {matchFragrance, QUIZ_STEPS} from '../data/fragrances';
import {BottleSize, Fragrance} from '../types';
import {BottleVisual} from './BottleVisual';

interface ScentQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (fragrance: Fragrance, size: BottleSize) => void;
  onInspectProduct: (fragrance: Fragrance) => void;
}

export function ScentQuizModal({
  isOpen,
  onClose,
  onAddToCart,
  onInspectProduct,
}: ScentQuizModalProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<{
    mood?: string;
    time?: string;
    notePref?: string;
  }>({});
  const [result, setResult] = useState<Fragrance | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const resetQuiz = () => {
    setStepIndex(0);
    setAnswers({});
    setResult(null);
  };

  const currentStep = QUIZ_STEPS[stepIndex];

  const handleSelectOption = (value: string) => {
    const updated = {
      ...answers,
      [currentStep.id]: value,
    };
    setAnswers(updated);

    if (stepIndex < QUIZ_STEPS.length - 1) {
      setStepIndex(stepIndex + 1);
    } else {
      const matched = matchFragrance({
        mood: updated.mood || 'bold',
        time: updated.time || 'night',
        notePref: updated.notePref || 'amber-spice',
      });
      setResult(matched);
    }
  };

  const handleAddRecommendation = () => {
    if (!result) return;
    onAddToCart(result, '50ml');
    onClose();
  };

  const handleInspectRecommendation = () => {
    if (!result) return;
    const chosen = result;
    onClose();
    setTimeout(() => onInspectProduct(chosen), 120);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quiz-heading"
        >
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            onClick={onClose}
            className="absolute inset-0 bg-[#1A1A1A]/55 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{opacity: 0, y: 18, scale: 0.985}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 12, scale: 0.985}}
            transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
            className="relative w-full max-w-2xl bg-[#FAF9F7] border border-[#E2DDD7] shadow-2xl max-h-[90vh] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-[#E2DDD7] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <p className="text-[11px] tracking-[0.14em] uppercase text-[#8B1E24] font-medium">
                  Scent Consultation
                </p>
                {!result && (
                  <span className="text-[12px] text-[#6E6A65] tabular-nums">
                    Step {stepIndex + 1} of {QUIZ_STEPS.length}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close scent quiz"
                className="w-9 h-9 inline-flex items-center justify-center text-[#1A1A1A] hover:text-[#8B1E24] transition-colors"
              >
                <X className="w-5 h-5" strokeWidth={1.6} />
              </button>
            </div>

            {/* Progress Bar */}
            {!result && (
              <div className="h-[2px] w-full bg-[#E2DDD7]">
                <motion.div
                  className="h-full bg-[#8B1E24]"
                  initial={false}
                  animate={{width: `${((stepIndex + 1) / QUIZ_STEPS.length) * 100}%`}}
                  transition={{duration: 0.3, ease: [0.16, 1, 0.3, 1]}}
                />
              </div>
            )}

            {/* Content */}
            <div className="p-6 sm:p-8 overflow-y-auto editorial-scroll">
              <AnimatePresence mode="wait">
                {!result ? (
                  <motion.div
                    key={currentStep.id}
                    initial={{opacity: 0, x: 14}}
                    animate={{opacity: 1, x: 0}}
                    exit={{opacity: 0, x: -14}}
                    transition={{duration: 0.22}}
                  >
                    <h2
                      id="quiz-heading"
                      className="font-editorial text-[30px] sm:text-[34px] leading-tight font-medium text-[#1A1A1A]"
                    >
                      {currentStep.title}
                    </h2>
                    <p className="mt-2 text-[14px] text-[#6E6A65]">
                      {currentStep.subtitle}
                    </p>

                    <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {currentStep.options.map((opt) => {
                        const selected =
                          answers[currentStep.id as keyof typeof answers] === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => handleSelectOption(opt.value)}
                            className={`group p-5 text-left border transition-colors ${
                              selected
                                ? 'border-[#8B1E24] bg-[#8B1E24]/5'
                                : 'border-[#E2DDD7] bg-[#FAF9F7] hover:border-[#1A1A1A] hover:bg-[#F0EDE8]/65'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-[15px] font-semibold text-[#1A1A1A]">
                                {opt.label}
                              </span>
                              <ArrowRight
                                className="w-4 h-4 text-[#6E6A65] group-hover:text-[#8B1E24] transition-colors shrink-0 mt-0.5"
                                strokeWidth={1.6}
                              />
                            </div>
                            <p className="mt-1.5 text-[13px] text-[#6E6A65] leading-snug">
                              {opt.detail}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    {stepIndex > 0 && (
                      <button
                        type="button"
                        onClick={() => setStepIndex(stepIndex - 1)}
                        className="mt-6 inline-flex items-center gap-1.5 text-[13px] text-[#6E6A65] hover:text-[#1A1A1A] transition-colors"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Previous question</span>
                      </button>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="result"
                    initial={{opacity: 0, y: 12}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.3}}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-7 items-center"
                  >
                    <div className="sm:col-span-5 aspect-[3/4] bg-[#F0EDE8] border border-[#E2DDD7] overflow-hidden">
                      <BottleVisual
                        name={result.name}
                        number={result.number}
                        concentration={result.concentration}
                        image={result.image}
                        labelOverlay={result.labelOverlay}
                        bottleStyle={result.bottleStyle}
                      />
                    </div>

                    <div className="sm:col-span-7 space-y-5">
                      <div>
                        <p className="text-[11px] tracking-[0.14em] uppercase text-[#8B1E24] font-medium">
                          Your Match · No. {result.number}
                        </p>
                        <h2
                          id="quiz-heading"
                          className="mt-1 font-editorial text-[36px] leading-none font-medium text-[#1A1A1A]"
                        >
                          {result.name}
                        </h2>
                        <p className="mt-2 text-[13px] text-[#6E6A65]">
                          {result.concentration} · {result.family}
                          {result.secondaryFamily ? ` & ${result.secondaryFamily}` : ''} ·{' '}
                          <span className="tabular-nums">${result.prices['50ml']} (50ml)</span>
                        </p>
                      </div>

                      <p className="text-[14px] leading-relaxed text-[#6E6A65]">
                        {result.description}
                      </p>

                      <div className="pt-3 border-t border-[#E2DDD7] text-[12px] text-[#1A1A1A]">
                        <span className="text-[#6E6A65]">Key notes: </span>
                        {[
                          result.notes.top[0],
                          result.notes.heart[0],
                          result.notes.base[0],
                        ].join(' · ')}
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3 pt-1">
                        <button
                          type="button"
                          onClick={handleAddRecommendation}
                          className="flex-1 bg-[#8B1E24] text-[#FAF9F7] px-5 py-3 text-[13px] font-medium tracking-[0.04em] hover:bg-[#6E161B] transition-colors whitespace-nowrap"
                        >
                          Add 50ml to Bag · ${result.prices['50ml']}
                        </button>
                        <button
                          type="button"
                          onClick={handleInspectRecommendation}
                          className="px-5 py-3 text-[13px] font-medium text-[#1A1A1A] border border-[#E2DDD7] hover:border-[#1A1A1A] transition-colors whitespace-nowrap"
                        >
                          Inspect Notes
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={resetQuiz}
                        className="inline-flex items-center gap-1.5 text-[12px] text-[#6E6A65] hover:text-[#1A1A1A] transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Retake consultation</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
