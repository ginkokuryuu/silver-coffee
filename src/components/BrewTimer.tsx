import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  Pause,
  Play,
  RotateCcw,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { formatTime } from '../data/recipes';
import { useBrewAudio } from '../hooks/useBrewAudio';
import { useBrewTimer } from '../hooks/useBrewTimer';
import { useWakeLock } from '../hooks/useWakeLock';
import type { BrewMethodInfo, BrewRecipe } from '../types/recipe';
import { KissatenRing } from './KissatenRing';
import { ValveBadge } from './ValveBadge';

interface BrewTimerProps {
  method: BrewMethodInfo;
  recipe: BrewRecipe;
  autoStart?: boolean;
  onBack: () => void;
  onFinish: (elapsedSec: number) => void;
}

export function BrewTimer({
  method,
  recipe,
  autoStart = true,
  onBack,
  onFinish,
}: BrewTimerProps) {
  const timer = useBrewTimer(recipe);
  const wakeLock = useWakeLock(timer.isRunning);
  const audio = useBrewAudio();
  const [showAllSteps, setShowAllSteps] = useState(false);

  const prevStepIndexRef = useRef<number>(0);
  const didAutoStartRef = useRef(false);

  // Start immediately when entering from the "Start Brew Timer" CTA
  useEffect(() => {
    if (autoStart && !didAutoStartRef.current) {
      didAutoStartRef.current = true;
      audio.unlock();
      timer.start();
      void wakeLock.acquire();
    }
  }, [autoStart, audio, timer, wakeLock]);

  // Play gentle chime on step transitions while running
  useEffect(() => {
    if (!timer.isRunning) {
      prevStepIndexRef.current = timer.activeStepIndex;
      return;
    }
    if (timer.activeStepIndex !== prevStepIndexRef.current) {
      const prevStep = recipe.steps[prevStepIndexRef.current];
      const currStep = recipe.steps[timer.activeStepIndex];
      const valveChanged = prevStep ? prevStep.valve !== currStep.valve : false;
      audio.playStepChime(valveChanged);
      prevStepIndexRef.current = timer.activeStepIndex;
    }
  }, [timer.activeStepIndex, timer.isRunning, recipe.steps, audio]);

  const handleToggle = () => {
    audio.unlock();
    if (!timer.isRunning) {
      void wakeLock.acquire();
    }
    timer.toggle();
  };

  const handleReset = () => {
    timer.reset();
    prevStepIndexRef.current = 0;
  };

  const handleFinish = () => {
    timer.pause();
    void wakeLock.release();
    onFinish(Math.round(timer.elapsedSec));
  };

  const handleBack = () => {
    timer.pause();
    void wakeLock.release();
    onBack();
  };

  return (
    <div className="flex min-h-dvh flex-col">
      {/* Compact Header */}
      <header className="safe-top flex items-center justify-between gap-2 px-5 pb-2 pt-4">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={handleBack}
            aria-label="Back to recipe summary"
            className="inline-flex h-10 w-10 -ml-2 shrink-0 items-center justify-center rounded-full text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-surface)] hover:text-[var(--ink-oat)]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="min-w-0">
            <h1 className="truncate text-sm font-bold text-[var(--ink-oat)]">{method.name}</h1>
            <p className="text-xs text-[var(--ink-muted)]">
              {recipe.style === 'iced' ? 'Iced' : 'Hot'} · {recipe.doseGrams} g dose
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Wake Lock Indicator */}
          <span
            title={
              wakeLock.status === 'active'
                ? 'Screen Wake Lock active — device will stay awake'
                : wakeLock.status === 'unsupported'
                  ? 'Screen Wake Lock is not supported by this browser'
                  : 'Screen Wake Lock will engage while timer runs'
            }
            className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold"
            style={
              wakeLock.status === 'active'
                ? {
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'rgba(223, 147, 78, 0.35)',
                    color: 'var(--accent-crema)',
                  }
                : {
                    backgroundColor: 'var(--bg-surface-subtle)',
                    borderColor: 'var(--border-cocoa)',
                    color: 'var(--ink-muted)',
                  }
            }
          >
            <Sun className="h-3 w-3" />
            {wakeLock.status === 'active'
              ? 'Awake'
              : wakeLock.status === 'unsupported'
                ? 'No lock'
                : 'Idle'}
          </span>

          <button
            type="button"
            onClick={audio.toggleMute}
            aria-label={audio.muted ? 'Unmute step chimes' : 'Mute step chimes'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-cocoa)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-oat)]"
          >
            {audio.muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-1 flex-col px-5 pb-28 pt-2">
        {/* Signature Kissaten Ring */}
        <section className="flex flex-col items-center py-2">
          <KissatenRing
            steps={recipe.steps}
            elapsedSec={timer.elapsedSec}
            targetMinSec={recipe.targetMinSec}
            targetMaxSec={recipe.targetMaxSec}
            activeStepIndex={timer.activeStepIndex}
          />
        </section>

        {/* Active Step Card */}
        <section
          aria-live="polite"
          className="mt-3 rounded-2xl border border-[var(--border-cocoa)] bg-[var(--bg-surface)] p-5"
        >
          <div className="flex items-center justify-between gap-3">
            <ValveBadge state={timer.activeStep.valve} />
            <div className="text-right">
              <div className="text-[11px] font-medium text-[var(--ink-muted)]">Scale Target</div>
              <div className="font-mono-num text-2xl font-semibold leading-tight text-[var(--accent-crema)]">
                {timer.activeStep.targetWeightGrams} g
              </div>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-lg font-bold text-[var(--ink-oat)]">{timer.activeStep.title}</h2>
              <span className="font-mono-num text-xs text-[var(--ink-muted)]">
                {formatTime(timer.activeStep.startSec)}–{formatTime(timer.activeStep.endSec)}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {timer.activeStep.instruction}
            </p>
          </div>
        </section>

        {/* Up Next Strip */}
        {timer.nextStep ? (
          <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-cocoa)] bg-[var(--bg-surface-subtle)] px-4 py-3">
            <div className="min-w-0">
              <div className="text-[11px] text-[var(--ink-muted)]">
                Up next in{' '}
                <span className="font-mono-num font-semibold text-[var(--ink-oat)]">
                  {formatTime(timer.secondsUntilNextStep ?? 0)}
                </span>
              </div>
              <div className="truncate text-sm font-semibold text-[var(--ink-oat)]">
                {timer.nextStep.title}
                {timer.nextStep.valve !== timer.activeStep.valve && (
                  <span
                    className="ml-2 text-xs font-semibold"
                    style={{
                      color:
                        timer.nextStep.valve === 'open'
                          ? 'var(--state-open-ink)'
                          : 'var(--state-closed-ink)',
                    }}
                  >
                    ({timer.nextStep.valve === 'open' ? 'Open valve' : 'Close valve'})
                  </span>
                )}
              </div>
            </div>
            <span className="font-mono-num shrink-0 text-sm font-semibold text-[var(--accent-crema)]">
              {timer.nextStep.targetWeightGrams} g
            </span>
          </div>
        ) : (
          <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-cocoa)] bg-[var(--bg-surface-subtle)] px-4 py-3 text-xs text-[var(--ink-secondary)]">
            <span>Final phase — tap Finish Brew once the bed finishes draining.</span>
          </div>
        )}

        {/* Collapsible Full Steps List */}
        <div className="mt-3">
          <button
            type="button"
            onClick={() => setShowAllSteps((v) => !v)}
            className="flex w-full items-center justify-between rounded-xl px-2 py-2 text-xs font-semibold text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-oat)]"
          >
            <span>
              All steps ({timer.activeStepIndex + 1}/{recipe.steps.length})
            </span>
            {showAllSteps ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>

          {showAllSteps && (
            <div className="mt-1 rounded-2xl border border-[var(--border-cocoa)] bg-[var(--bg-surface-subtle)] divide-y divide-[var(--border-cocoa)]">
              {recipe.steps.map((step, idx) => {
                const isActive = idx === timer.activeStepIndex;
                const isDone = idx < timer.activeStepIndex;
                return (
                  <div
                    key={step.id}
                    className={`flex items-center justify-between gap-3 px-4 py-2.5 text-xs ${
                      isActive
                        ? 'bg-[var(--bg-surface)] font-semibold text-[var(--ink-oat)]'
                        : isDone
                          ? 'text-[var(--ink-muted)]'
                          : 'text-[var(--ink-secondary)]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="font-mono-num shrink-0">{formatTime(step.startSec)}</span>
                      <span className="truncate">{step.title}</span>
                    </div>
                    <span
                      className={`font-mono-num shrink-0 ${
                        isActive ? 'text-[var(--accent-crema)]' : ''
                      }`}
                    >
                      {step.targetWeightGrams} g
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* Bottom Controls */}
      <footer className="safe-bottom fixed inset-x-0 bottom-0 z-20 mx-auto max-w-md bg-gradient-to-t from-[var(--bg-espresso)] via-[var(--bg-espresso)] to-transparent px-5 pt-5 pb-4">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset timer"
            className="inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-full border border-[var(--border-cocoa)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-surface-hover)] hover:text-[var(--ink-oat)] active:scale-95"
          >
            <RotateCcw className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={handleToggle}
            className="flex h-13 flex-1 items-center justify-center gap-2 rounded-full border border-[var(--border-cocoa-strong)] bg-[var(--bg-surface)] px-4 text-sm font-bold text-[var(--ink-oat)] transition-colors hover:bg-[var(--bg-surface-hover)] active:scale-[0.98]"
          >
            {timer.isRunning ? (
              <>
                <Pause className="h-4 w-4 fill-current" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-4 w-4 fill-current" />
                Resume
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleFinish}
            className="flex h-13 flex-[1.35] items-center justify-center gap-2 rounded-full bg-[var(--accent-crema)] px-5 text-sm font-bold text-[#15100D] transition-colors hover:bg-[var(--accent-crema-hover)] active:scale-[0.98]"
          >
            <CheckCircle2 className="h-4 w-4" />
            Finish Brew
          </button>
        </div>
      </footer>
    </div>
  );
}
