"use client";

import { useState, useCallback } from "react";
import { PawLogo } from "@/components/ui/PawLogo";
import { quizSteps, calculateResults, type BreedProfile } from "./breedData";

interface BreedResult {
  breed: BreedProfile;
  score: number;
  percentage: number;
}

export function BreedQuiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<BreedResult[] | null>(null);
  const [direction, setDirection] = useState<"forward" | "backward">("forward");
  const [isAnimating, setIsAnimating] = useState(false);

  const totalSteps = quizSteps.length;
  const isLastStep = currentStep === totalSteps - 1;
  const step = quizSteps[currentStep];

  const handleSelect = useCallback(
    (optionId: string) => {
      if (isAnimating) return;

      const newAnswers = { ...answers, [step.id]: optionId };
      setAnswers(newAnswers);

      if (isLastStep) {
        // Don't auto-advance on last step — wait for the "Ontdek" button
        return;
      }

      setIsAnimating(true);
      setDirection("forward");

      setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
        setIsAnimating(false);
      }, 300);
    },
    [answers, step, isLastStep, isAnimating],
  );

  const handleBack = useCallback(() => {
    if (currentStep === 0 || isAnimating) return;
    setIsAnimating(true);
    setDirection("backward");

    setTimeout(() => {
      setCurrentStep((prev) => prev - 1);
      setIsAnimating(false);
    }, 300);
  }, [currentStep, isAnimating]);

  const handleShowResults = useCallback(() => {
    const scored = calculateResults(answers);
    setResults(scored.slice(0, 3));
  }, [answers]);

  const handleReset = useCallback(() => {
    setAnswers({});
    setResults(null);
    setCurrentStep(0);
    setDirection("forward");
  }, []);

  // Results view
  if (results) {
    return <ResultsView results={results} onReset={handleReset} />;
  }

  const progress = ((currentStep + 1) / totalSteps) * 100;

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-snuf-brown">
            Vraag {currentStep + 1} van {totalSteps}
          </span>
          <span className="text-sm text-snuf-brown/60">
            {Math.round(progress)}% voltooid
          </span>
        </div>
        <div className="h-2 bg-snuf-brown-light rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-snuf-orange to-snuf-brown transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Step content */}
      <div
        className={`transition-all duration-300 ease-out ${
          isAnimating
            ? direction === "forward"
              ? "opacity-0 translate-x-8"
              : "opacity-0 -translate-x-8"
            : "opacity-100 translate-x-0"
        }`}
      >
        {/* Question */}
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-snuf-brown-dark mb-2">
          {step.question}
        </h2>
        <p className="text-snuf-brown/60 mb-8">
          Kies het antwoord dat het best bij je past
        </p>

        {/* Option cards */}
        <div className={`grid gap-4 ${step.options.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {step.options.map((option, index) => {
            const isSelected = answers[step.id] === option.id;
            return (
              <button
                key={option.id}
                onClick={() => handleSelect(option.id)}
                className={`group relative text-left p-5 rounded-2xl border-2 transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "border-snuf-orange bg-snuf-orange/5 shadow-lg shadow-snuf-orange/10"
                    : "border-snuf-brown-light bg-white hover:border-snuf-orange/40 hover:shadow-md"
                }`}
                style={{ animationDelay: `${index * 75}ms` }}
              >
                {/* Selection indicator */}
                <div
                  className={`absolute top-3 right-3 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                    isSelected
                      ? "border-snuf-orange bg-snuf-orange"
                      : "border-snuf-brown/20 group-hover:border-snuf-orange/40"
                  }`}
                >
                  {isSelected && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>

                <span className="text-2xl mb-2 block">{option.icon}</span>
                <span className="font-semibold text-snuf-brown-dark block mb-1">
                  {option.label}
                </span>
                <span className="text-sm text-snuf-brown/60">{option.description}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-8">
        <button
          onClick={handleBack}
          disabled={currentStep === 0}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            currentStep === 0
              ? "opacity-0 pointer-events-none"
              : "text-snuf-brown hover:text-snuf-brown-dark hover:bg-snuf-brown-light"
          }`}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Vorige
        </button>

        {isLastStep && answers[step.id] && (
          <button
            onClick={handleShowResults}
            className="flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-snuf-orange to-snuf-brown text-white font-semibold shadow-lg shadow-snuf-orange/25 hover:shadow-xl hover:shadow-snuf-orange/30 hover:scale-[1.02] transition-all duration-200"
          >
            <PawLogo size={18} className="text-white" />
            Ontdek jouw match
          </button>
        )}
      </div>
    </div>
  );
}

// Results component
function ResultsView({
  results,
  onReset,
}: {
  results: BreedResult[];
  onReset: () => void;
}) {
  const [showShare, setShowShare] = useState(false);

  const shareText = results.length > 0
    ? `Ik deed de Snuf.nl hondenras quiz en mijn beste match is de ${results[0].breed.name} (${results[0].percentage}%)! Doe de quiz ook: `
    : "";

  const handleShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "Mijn hondenras match — Snuf.nl",
          text: shareText,
          url: window.location.href,
        });
      } catch {
        setShowShare(true);
      }
    } else {
      setShowShare(true);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText + window.location.href);
      setShowShare(false);
    } catch {
      // Fallback — ignore
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="text-center mb-10 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-snuf-orange/10 text-snuf-orange text-sm font-medium mb-4">
          <PawLogo size={14} className="text-snuf-orange" />
          Jouw resultaten
        </div>
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-snuf-brown-dark mb-3">
          Jouw ideale hondenrassen
        </h2>
        <p className="text-snuf-brown/60 text-lg">
          Op basis van jouw antwoorden zijn dit jouw beste matches
        </p>
      </div>

      {/* Results cards */}
      <div className="space-y-5">
        {results.map((result, index) => (
          <div
            key={result.breed.name}
            className={`animate-fade-in${index > 0 ? `-delay-${index}` : ""} relative bg-white rounded-2xl border-2 p-6 transition-all duration-200 ${
              index === 0
                ? "border-snuf-orange shadow-lg shadow-snuf-orange/10"
                : "border-snuf-brown-light hover:border-snuf-orange/30 hover:shadow-md"
            }`}
          >
            {/* Rank badge */}
            {index === 0 && (
              <div className="absolute -top-3 -right-3 w-12 h-12 bg-gradient-to-br from-snuf-orange to-snuf-brown rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white text-lg">🏆</span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-5">
              {/* Breed icon */}
              <div className="flex-shrink-0">
                <div
                  className={`w-20 h-20 rounded-2xl flex items-center justify-center text-4xl ${
                    index === 0
                      ? "bg-gradient-to-br from-snuf-orange/10 to-snuf-brown/10"
                      : "bg-snuf-brown-light/50"
                  }`}
                >
                  {result.breed.emoji}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                  <h3 className="text-xl font-heading font-bold text-snuf-brown-dark">
                    {index + 1}. {result.breed.name}
                  </h3>
                  <span
                    className={`inline-flex items-center px-3 py-0.5 rounded-full text-sm font-bold ${
                      result.percentage >= 80
                        ? "bg-snuf-green/10 text-snuf-green"
                        : result.percentage >= 60
                          ? "bg-snuf-orange/10 text-snuf-orange"
                          : "bg-snuf-brown-light text-snuf-brown"
                    }`}
                  >
                    {result.percentage}% match
                  </span>
                </div>

                <p className="text-snuf-brown/70 leading-relaxed">
                  {result.breed.description}
                </p>

                {/* Match bar */}
                <div className="mt-3">
                  <div className="h-1.5 bg-snuf-brown-light rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ease-out ${
                        index === 0
                          ? "bg-gradient-to-r from-snuf-orange to-snuf-brown"
                          : "bg-snuf-orange/50"
                      }`}
                      style={{ width: `${result.percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Share section */}
      <div className="mt-10 text-center animate-fade-in-delay-3">
        <div className="bg-white rounded-2xl border border-snuf-brown-light p-6">
          <h3 className="font-heading font-bold text-snuf-brown-dark text-lg mb-3">
            Deel je resultaat
          </h3>
          <p className="text-snuf-brown/60 text-sm mb-4">
            Laat je vrienden ook ontdekken welk ras bij hen past!
          </p>

          <div className="flex flex-wrap gap-3 justify-center">
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-snuf-orange text-white font-medium hover:bg-snuf-brown transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              Deel resultaat
            </button>

            <button
              onClick={onReset}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border-2 border-snuf-brown-light text-snuf-brown font-medium hover:border-snuf-orange hover:text-snuf-orange transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Doe de quiz opnieuw
            </button>
          </div>

          {showShare && (
            <div className="mt-4 p-3 bg-snuf-cream rounded-xl text-sm">
              <p className="text-snuf-brown/70 mb-2">Kopieer en deel:</p>
              <div className="flex gap-2">
                <input
                  readOnly
                  value={shareText}
                  className="flex-1 px-3 py-2 rounded-lg border border-snuf-brown-light bg-white text-sm text-snuf-brown-dark"
                />
                <button
                  onClick={handleCopy}
                  className="px-3 py-2 rounded-lg bg-snuf-brown text-white text-sm font-medium hover:bg-snuf-brown-dark transition-colors"
                >
                  Kopieer
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
