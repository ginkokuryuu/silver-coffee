import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { BrewRecipe, BrewStep } from '../types/recipe';

export interface BrewTimerState {
  elapsedSec: number;
  elapsedMs: number;
  isRunning: boolean;
  hasStarted: boolean;
  activeStepIndex: number;
  activeStep: BrewStep;
  nextStep: BrewStep | null;
  secondsUntilNextStep: number | null;
  isInDrawdown: boolean;
  overallProgress: number;
  start: () => void;
  pause: () => void;
  toggle: () => void;
  reset: () => void;
}

export function useBrewTimer(recipe: BrewRecipe): BrewTimerState {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const accumulatedMsRef = useRef(0);
  const startedAtRef = useRef<number | null>(null);

  // Reset cleanly if the selected recipe changes
  useEffect(() => {
    accumulatedMsRef.current = 0;
    startedAtRef.current = null;
    setElapsedMs(0);
    setIsRunning(false);
    setHasStarted(false);
  }, [recipe.id]);

  useEffect(() => {
    if (!isRunning) return;

    let rafId = 0;
    const syncElapsed = () => {
      if (startedAtRef.current === null) return;
      const now = performance.now();
      setElapsedMs(accumulatedMsRef.current + (now - startedAtRef.current));
    };

    const tick = () => {
      syncElapsed();
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    // Interval fallback ensures UI updates smoothly when returning from a throttled tab
    const intervalId = window.setInterval(syncElapsed, 200);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(intervalId);
    };
  }, [isRunning]);

  const start = useCallback(() => {
    if (isRunning) return;
    startedAtRef.current = performance.now();
    setIsRunning(true);
    setHasStarted(true);
  }, [isRunning]);

  const pause = useCallback(() => {
    if (!isRunning) return;
    if (startedAtRef.current !== null) {
      accumulatedMsRef.current += performance.now() - startedAtRef.current;
      startedAtRef.current = null;
      setElapsedMs(accumulatedMsRef.current);
    }
    setIsRunning(false);
  }, [isRunning]);

  const toggle = useCallback(() => {
    if (isRunning) {
      pause();
    } else {
      start();
    }
  }, [isRunning, pause, start]);

  const reset = useCallback(() => {
    accumulatedMsRef.current = 0;
    startedAtRef.current = null;
    setElapsedMs(0);
    setIsRunning(false);
    setHasStarted(false);
  }, []);

  const elapsedSec = elapsedMs / 1000;

  const { activeStepIndex, activeStep, nextStep, secondsUntilNextStep, isInDrawdown } =
    useMemo(() => {
      const steps = recipe.steps;
      let idx = steps.length - 1;
      for (let i = 0; i < steps.length; i++) {
        if (elapsedSec < steps[i].endSec) {
          idx = i;
          break;
        }
      }
      const current = steps[idx];
      const upcoming = idx + 1 < steps.length ? steps[idx + 1] : null;
      const untilNext = upcoming ? Math.max(0, Math.ceil(upcoming.startSec - elapsedSec)) : null;

      return {
        activeStepIndex: idx,
        activeStep: current,
        nextStep: upcoming,
        secondsUntilNextStep: untilNext,
        isInDrawdown: current.kind === 'drawdown' || idx === steps.length - 1,
      };
    }, [recipe.steps, elapsedSec]);

  const overallProgress = Math.min(1, elapsedSec / recipe.targetMaxSec);

  return {
    elapsedSec,
    elapsedMs,
    isRunning,
    hasStarted,
    activeStepIndex,
    activeStep,
    nextStep,
    secondsUntilNextStep,
    isInDrawdown,
    overallProgress,
    start,
    pause,
    toggle,
    reset,
  };
}
