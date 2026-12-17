import { ChevronLeft } from 'lucide-react';

interface StepProgressBarProps {
  currentStep: number; // 1..4 for setup flow
  totalSteps?: number;
  onBack?: () => void;
  backLabel?: string;
}

export function StepProgressBar({
  currentStep,
  totalSteps = 4,
  onBack,
  backLabel = 'Back',
}: StepProgressBarProps) {
  return (
    <header className="safe-top flex items-center justify-between gap-3 px-5 pb-3 pt-4">
      <div className="flex min-w-12 items-center">
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            aria-label={backLabel}
            className="inline-flex h-10 w-10 -ml-2 items-center justify-center rounded-full text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-surface)] hover:text-[var(--ink-oat)] active:scale-95"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <svg width="22" height="22" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <circle cx="32" cy="32" r="22" stroke="#312620" strokeWidth="6" />
              <path d="M32 10 A22 22 0 0 1 54 32" stroke="#DF934E" strokeWidth="6" strokeLinecap="round" />
              <path d="M51 43 A22 22 0 0 1 21 51" stroke="#8C5931" strokeWidth="6" strokeLinecap="round" />
              <circle cx="32" cy="32" r="5" fill="#F4ECE4" />
            </svg>
            <span className="text-sm font-bold tracking-tight text-[var(--ink-oat)]">SilverCoffee</span>
          </div>
        )}
      </div>

      {onBack && (
        <span className="text-sm font-bold tracking-tight text-[var(--ink-oat)]">SilverCoffee</span>
      )}

      <div className="flex items-center gap-1.5" aria-label={`Step ${currentStep} of ${totalSteps}`}>
        {Array.from({ length: totalSteps }, (_, i) => {
          const stepNum = i + 1;
          const isCurrent = stepNum === currentStep;
          const isDone = stepNum < currentStep;
          return (
            <span
              key={stepNum}
              className="h-1.5 rounded-full transition-all duration-200"
              style={{
                width: isCurrent ? '20px' : '8px',
                backgroundColor: isCurrent
                  ? 'var(--accent-crema)'
                  : isDone
                    ? 'var(--accent-roast)'
                    : 'var(--border-cocoa)',
              }}
            />
          );
        })}
      </div>
    </header>
  );
}
