import { useState } from 'react';
import {
  Check,
  Clock,
  Droplets,
  Flame,
  Play,
  Scale,
  Snowflake,
  Sun,
  Thermometer,
} from 'lucide-react';
import { formatTime } from '../data/recipes';
import type { BrewMethodInfo, BrewRecipe } from '../types/recipe';
import { ValveBadge } from './ValveBadge';

interface RecipeSummaryProps {
  method: BrewMethodInfo;
  recipe: BrewRecipe;
  onStartBrew: () => void;
}

export function RecipeSummary({ method, recipe, onStartBrew }: RecipeSummaryProps) {
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  const toggleItem = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const completedCount = Object.values(checkedItems).filter(Boolean).length;

  return (
    <main className="flex flex-1 flex-col px-5 pb-28 pt-2">
      <div className="mb-5">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold"
            style={
              recipe.style === 'iced'
                ? {
                    backgroundColor: 'var(--state-iced-bg)',
                    border: '1px solid var(--state-iced-border)',
                    color: 'var(--state-iced-ink)',
                  }
                : {
                    backgroundColor: 'rgba(223, 147, 78, 0.14)',
                    border: '1px solid rgba(223, 147, 78, 0.3)',
                    color: 'var(--accent-crema)',
                  }
            }
          >
            {recipe.style === 'iced' ? (
              <Snowflake className="h-3.5 w-3.5" />
            ) : (
              <Flame className="h-3.5 w-3.5" />
            )}
            {recipe.style === 'iced' ? 'Iced Flash Brew' : 'Hot Brew'}
          </span>
          <ValveBadge state={recipe.initialValve} size="sm" />
        </div>

        <h1 className="mt-3 text-2xl font-bold tracking-[-0.02em] text-[var(--ink-oat)]">
          {method.name} · {recipe.doseGrams} g
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {recipe.flavorProfile}
        </p>
      </div>

      {/* Spec Grid */}
      <section
        aria-label="Recipe specifications"
        className="rounded-2xl border border-[var(--border-cocoa)] bg-[var(--bg-surface)] p-4"
      >
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-[var(--bg-surface-subtle)] p-3 border border-[var(--border-cocoa)]">
            <div className="flex items-center gap-1.5 text-xs text-[var(--ink-muted)]">
              <Scale className="h-3.5 w-3.5 text-[var(--accent-crema)]" />
              Coffee Dose
            </div>
            <div className="font-mono-num mt-1 text-lg font-semibold text-[var(--ink-oat)]">
              {recipe.doseGrams} g
            </div>
            <div className="text-[11px] text-[var(--ink-muted)]">{recipe.yieldLabel} yield</div>
          </div>

          <div className="rounded-xl bg-[var(--bg-surface-subtle)] p-3 border border-[var(--border-cocoa)]">
            <div className="flex items-center gap-1.5 text-xs text-[var(--ink-muted)]">
              <Droplets className="h-3.5 w-3.5 text-[var(--accent-crema)]" />
              {recipe.style === 'iced' ? 'Hot Water + Ice' : 'Total Water'}
            </div>
            <div className="font-mono-num mt-1 text-lg font-semibold text-[var(--ink-oat)]">
              {recipe.hotWaterGrams} g
              {recipe.iceGrams > 0 && (
                <span className="text-sm font-medium text-[var(--state-iced-ink)]">
                  {' '}
                  + {recipe.iceGrams} g
                </span>
              )}
            </div>
            <div className="text-[11px] text-[var(--ink-muted)]">
              {recipe.totalWaterGrams} g total ({recipe.ratioLabel})
            </div>
          </div>

          <div className="rounded-xl bg-[var(--bg-surface-subtle)] p-3 border border-[var(--border-cocoa)]">
            <div className="flex items-center gap-1.5 text-xs text-[var(--ink-muted)]">
              <Clock className="h-3.5 w-3.5 text-[var(--accent-crema)]" />
              Target Time
            </div>
            <div className="font-mono-num mt-1 text-base font-semibold text-[var(--ink-oat)]">
              {formatTime(recipe.targetMinSec)} – {formatTime(recipe.targetMaxSec)}
            </div>
          </div>

          <div className="rounded-xl bg-[var(--bg-surface-subtle)] p-3 border border-[var(--border-cocoa)]">
            <div className="text-xs text-[var(--ink-muted)]">Grind Size</div>
            <div className="mt-1 text-sm font-semibold leading-snug text-[var(--ink-oat)]">
              {recipe.grindSize}
            </div>
          </div>
        </div>

        <div className="mt-3 rounded-xl bg-[var(--bg-surface-subtle)] p-3 border border-[var(--border-cocoa)]">
          <div className="flex items-center gap-1.5 text-xs text-[var(--ink-muted)]">
            <Thermometer className="h-3.5 w-3.5 text-[var(--accent-crema)]" />
            Water Temperature
          </div>
          <div className="mt-1 text-sm font-semibold text-[var(--ink-oat)]">{recipe.waterTemp}</div>
          {recipe.waterTempNote && (
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              {recipe.waterTempNote}
            </p>
          )}
        </div>
      </section>

      {/* Prep Checklist */}
      <section aria-label="Preparation checklist" className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-bold text-[var(--ink-oat)]">What to prepare</h2>
          <span className="font-mono-num text-xs text-[var(--ink-muted)]">
            {completedCount}/{recipe.prepItems.length} ready
          </span>
        </div>

        <div className="flex flex-col gap-2.5">
          {recipe.prepItems.map((item, idx) => {
            const isChecked = !!checkedItems[idx];
            return (
              <button
                key={idx}
                type="button"
                onClick={() => toggleItem(idx)}
                aria-pressed={isChecked}
                className="flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition-colors"
                style={{
                  backgroundColor: isChecked ? 'var(--bg-surface-subtle)' : 'var(--bg-surface)',
                  borderColor: isChecked ? 'var(--accent-roast)' : 'var(--border-cocoa)',
                }}
              >
                <span
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors"
                  style={{
                    backgroundColor: isChecked ? 'var(--accent-crema)' : 'transparent',
                    borderColor: isChecked ? 'var(--accent-crema)' : 'var(--border-cocoa-strong)',
                    color: '#15100D',
                  }}
                >
                  {isChecked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                </span>
                <span
                  className={`text-sm leading-relaxed ${
                    isChecked ? 'text-[var(--ink-muted)] line-through' : 'text-[var(--ink-oat)]'
                  }`}
                >
                  {item}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Brew Timeline Preview */}
      <section aria-label="Brew steps overview" className="mt-6">
        <h2 className="mb-3 text-base font-bold text-[var(--ink-oat)]">Timed sequence</h2>
        <div className="rounded-2xl border border-[var(--border-cocoa)] bg-[var(--bg-surface-subtle)] divide-y divide-[var(--border-cocoa)]">
          {recipe.steps.map((step) => (
            <div key={step.id} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono-num shrink-0 text-xs font-medium text-[var(--ink-muted)]">
                  {formatTime(step.startSec)}
                </span>
                <span className="truncate font-medium text-[var(--ink-oat)]">{step.title}</span>
              </div>
              <span className="font-mono-num shrink-0 text-xs font-semibold text-[var(--accent-crema)]">
                {step.targetWeightGrams} g
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Sticky Bottom Start CTA */}
      <div className="safe-bottom fixed inset-x-0 bottom-0 z-20 mx-auto max-w-md bg-gradient-to-t from-[var(--bg-espresso)] via-[var(--bg-espresso)] to-transparent px-5 pt-6 pb-4">
        <button
          type="button"
          onClick={onStartBrew}
          className="flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-[var(--accent-crema)] px-6 text-base font-bold text-[#15100D] transition-all hover:bg-[var(--accent-crema-hover)] active:scale-[0.98]"
        >
          <Play className="h-5 w-5 fill-current" />
          Start Brew Timer
        </button>
        <p className="mt-2 flex items-center justify-center gap-1.5 text-[11px] text-[var(--ink-muted)]">
          <Sun className="h-3.5 w-3.5 text-[var(--accent-crema)]" />
          Keeps your screen awake automatically while brewing
        </p>
      </div>
    </main>
  );
}
