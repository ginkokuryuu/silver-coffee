import { useState } from 'react';
import { AlertCircle, CheckCircle2, Coffee, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { formatTime } from '../data/recipes';
import { DRAWDOWN_ADVICE, TASTE_FIRST_NOTE, TASTE_FIXES } from '../data/troubleshooting';
import type { BrewMethodInfo, BrewRecipe } from '../types/recipe';

interface BrewConclusionProps {
  method: BrewMethodInfo;
  recipe: BrewRecipe;
  actualElapsedSec: number;
  onBrewAgain: () => void;
  onChangeRecipe: () => void;
}

type TimingStatus = 'fast' | 'on-target' | 'slow';

export function BrewConclusion({
  method,
  recipe,
  actualElapsedSec,
  onBrewAgain,
  onChangeRecipe,
}: BrewConclusionProps) {
  const timingStatus: TimingStatus =
    actualElapsedSec < recipe.targetMinSec
      ? 'fast'
      : actualElapsedSec > recipe.targetMaxSec
        ? 'slow'
        : 'on-target';

  const [selectedTasteId, setSelectedTasteId] = useState<string | null>(null);
  const [drawdownTab, setDrawdownTab] = useState<'fast' | 'slow'>(
    timingStatus === 'slow' ? 'slow' : 'fast'
  );

  const visibleTasteFixes = TASTE_FIXES.filter(
    (item) => !item.icedOnly || recipe.style === 'iced'
  );
  const activeTasteFix = visibleTasteFixes.find((item) => item.id === selectedTasteId) ?? null;

  const activeDrawdown = DRAWDOWN_ADVICE[drawdownTab];
  const relevantAdjustments = activeDrawdown.adjustments.filter(
    (adj) => !adj.methods || adj.methods.includes(recipe.methodId)
  );

  return (
    <main className="flex flex-1 flex-col px-5 pb-28 pt-6">
      {/* Brew Summary Hero */}
      <section className="rounded-2xl border border-[var(--border-cocoa)] bg-[var(--bg-surface)] p-5 text-center">
        <div
          className="mx-auto flex h-12 w-12 items-center justify-center rounded-full"
          style={{
            backgroundColor:
              timingStatus === 'on-target'
                ? 'var(--state-open-bg)'
                : 'rgba(223, 147, 78, 0.16)',
            color:
              timingStatus === 'on-target' ? 'var(--state-open-ink)' : 'var(--accent-crema)',
          }}
        >
          {timingStatus === 'on-target' ? (
            <CheckCircle2 className="h-6 w-6" />
          ) : (
            <Coffee className="h-6 w-6" />
          )}
        </div>

        <h1 className="mt-3 text-2xl font-bold tracking-[-0.02em] text-[var(--ink-oat)]">
          Brew Complete
        </h1>
        <p className="mt-1 text-sm text-[var(--ink-secondary)]">
          {method.name} · {recipe.style === 'iced' ? 'Iced' : 'Hot'} · {recipe.doseGrams} g
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-[var(--border-cocoa)] bg-[var(--bg-surface-subtle)] p-3.5 text-left">
          <div>
            <div className="text-[11px] text-[var(--ink-muted)]">Your Brew Time</div>
            <div className="font-mono-num mt-0.5 text-2xl font-semibold text-[var(--ink-oat)]">
              {formatTime(actualElapsedSec)}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[var(--ink-muted)]">Target Window</div>
            <div className="font-mono-num mt-0.5 text-lg font-semibold text-[var(--ink-secondary)]">
              {formatTime(recipe.targetMinSec)}–{formatTime(recipe.targetMaxSec)}
            </div>
          </div>
        </div>

        <div className="mt-3.5 flex justify-center">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
            style={
              timingStatus === 'on-target'
                ? {
                    backgroundColor: 'var(--state-open-bg)',
                    border: '1px solid var(--state-open-border)',
                    color: 'var(--state-open-ink)',
                  }
                : {
                    backgroundColor: 'rgba(223, 147, 78, 0.15)',
                    border: '1px solid rgba(223, 147, 78, 0.35)',
                    color: 'var(--accent-crema)',
                  }
            }
          >
            {timingStatus === 'on-target'
              ? 'Right on target'
              : timingStatus === 'fast'
                ? 'Finished faster than target'
                : 'Finished slower than target'}
          </span>
        </div>
      </section>

      {/* Taste First Note */}
      <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[var(--border-cocoa)] bg-[var(--bg-surface-subtle)] p-3.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-crema)]" />
        <span>{TASTE_FIRST_NOTE}</span>
      </div>

      {/* Troubleshooting by Taste */}
      <section aria-label="Troubleshooting by taste" className="mt-6">
        <h2 className="text-base font-bold text-[var(--ink-oat)]">How does it taste?</h2>
        <p className="mt-1 text-xs text-[var(--ink-muted)]">
          Tap a flavor note to see what to adjust on your next cup.
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {visibleTasteFixes.map((item) => {
            const isSelected = selectedTasteId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedTasteId(isSelected ? null : item.id)}
                aria-pressed={isSelected}
                className="rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors"
                style={{
                  backgroundColor: isSelected ? 'var(--accent-crema)' : 'var(--bg-surface)',
                  borderColor: isSelected ? 'var(--accent-crema)' : 'var(--border-cocoa)',
                  color: isSelected ? '#15100D' : 'var(--ink-oat)',
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {activeTasteFix && (
          <div className="mt-3 rounded-2xl border border-[var(--accent-roast)] bg-[var(--bg-surface)] p-4">
            <div className="text-xs font-medium text-[var(--ink-muted)]">
              {activeTasteFix.symptoms}
            </div>
            <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[var(--ink-oat)]">
              {activeTasteFix.fix}
            </p>
          </div>
        )}
      </section>

      {/* Troubleshooting by Brew Time */}
      <section aria-label="Troubleshooting by brew time" className="mt-6">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-bold text-[var(--ink-oat)]">Drawdown guide</h2>
          <div className="inline-flex rounded-full border border-[var(--border-cocoa)] bg-[var(--bg-surface-subtle)] p-0.5">
            <button
              type="button"
              onClick={() => setDrawdownTab('fast')}
              className="rounded-full px-3 py-1 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: drawdownTab === 'fast' ? 'var(--bg-surface-hover)' : 'transparent',
                color: drawdownTab === 'fast' ? 'var(--accent-crema)' : 'var(--ink-muted)',
              }}
            >
              Too Fast
            </button>
            <button
              type="button"
              onClick={() => setDrawdownTab('slow')}
              className="rounded-full px-3 py-1 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: drawdownTab === 'slow' ? 'var(--bg-surface-hover)' : 'transparent',
                color: drawdownTab === 'slow' ? 'var(--accent-crema)' : 'var(--ink-muted)',
              }}
            >
              Too Slow
            </button>
          </div>
        </div>

        <div className="mt-3 rounded-2xl border border-[var(--border-cocoa)] bg-[var(--bg-surface)] p-4">
          <h3 className="text-sm font-bold text-[var(--ink-oat)]">{activeDrawdown.title}</h3>
          <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
            {activeDrawdown.summary}
          </p>
          <ol className="mt-3 flex flex-col gap-2.5">
            {relevantAdjustments.map((adj, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-oat)]">
                <span className="font-mono-num mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--bg-surface-subtle)] text-[11px] font-semibold text-[var(--accent-crema)] border border-[var(--border-cocoa)]">
                  {idx + 1}
                </span>
                <span>{adj.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Bottom Actions */}
      <footer className="safe-bottom fixed inset-x-0 bottom-0 z-20 mx-auto max-w-md bg-gradient-to-t from-[var(--bg-espresso)] via-[var(--bg-espresso)] to-transparent px-5 pt-5 pb-4">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onChangeRecipe}
            className="flex h-13 flex-1 items-center justify-center gap-2 rounded-full border border-[var(--border-cocoa-strong)] bg-[var(--bg-surface)] px-4 text-sm font-bold text-[var(--ink-oat)] transition-colors hover:bg-[var(--bg-surface-hover)] active:scale-[0.98]"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Change Recipe
          </button>
          <button
            type="button"
            onClick={onBrewAgain}
            className="flex h-13 flex-1 items-center justify-center gap-2 rounded-full bg-[var(--accent-crema)] px-4 text-sm font-bold text-[#15100D] transition-colors hover:bg-[var(--accent-crema-hover)] active:scale-[0.98]"
          >
            <RotateCcw className="h-4 w-4" />
            Brew Again
          </button>
        </div>
      </footer>
    </main>
  );
}
