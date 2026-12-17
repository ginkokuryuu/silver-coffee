import { ChevronRight, Scale } from 'lucide-react';
import { findRecipe, formatTime } from '../data/recipes';
import type { BrewMethodInfo, BrewStyle, CoffeeDose } from '../types/recipe';

interface DosePickerProps {
  method: BrewMethodInfo;
  style: BrewStyle;
  selectedDose: CoffeeDose | null;
  onSelect: (dose: CoffeeDose) => void;
}

const DOSES: CoffeeDose[] = [12, 16];

export function DosePicker({ method, style, selectedDose, onSelect }: DosePickerProps) {
  return (
    <main className="flex flex-1 flex-col px-5 pb-8 pt-2">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-[-0.02em] text-[var(--ink-oat)]">
          Pick your coffee dose
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {method.name} · {style === 'iced' ? 'Iced Flash Brew' : 'Hot Brew'}. Both doses have
          dedicated pour weights and timings.
        </p>
      </div>

      <div className="flex flex-col gap-3.5">
        {DOSES.map((dose) => {
          const recipe = findRecipe(method.id, style, dose);
          const isSelected = selectedDose === dose;

          return (
            <button
              key={dose}
              type="button"
              onClick={() => onSelect(dose)}
              className="group flex w-full flex-col gap-3.5 rounded-2xl border p-5 text-left transition-all duration-150 hover:bg-[var(--bg-surface-hover)] active:scale-[0.99]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: isSelected ? 'var(--accent-crema)' : 'var(--border-cocoa)',
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl font-mono-num text-lg font-semibold"
                    style={{
                      backgroundColor: 'rgba(223, 147, 78, 0.14)',
                      color: 'var(--accent-crema)',
                    }}
                  >
                    {dose}g
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[var(--ink-oat)]">
                      {dose} g Coffee
                    </h2>
                    <p className="text-xs font-medium text-[var(--ink-muted)]">
                      {recipe.yieldLabel} cup · {recipe.ratioLabel}
                    </p>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--ink-oat)]" />
              </div>

              <div className="grid grid-cols-3 gap-2 rounded-xl bg-[var(--bg-surface-subtle)] p-3 border border-[var(--border-cocoa)]">
                <div>
                  <div className="text-[11px] text-[var(--ink-muted)]">Hot Water</div>
                  <div className="font-mono-num mt-0.5 text-sm font-semibold text-[var(--ink-oat)]">
                    {recipe.hotWaterGrams} g
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[var(--ink-muted)]">
                    {style === 'iced' ? 'Ice' : 'Grind'}
                  </div>
                  <div className="font-mono-num mt-0.5 text-sm font-semibold text-[var(--ink-oat)]">
                    {style === 'iced' ? `${recipe.iceGrams} g` : recipe.grindSize.split(' ')[0]}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[var(--ink-muted)]">Target Time</div>
                  <div className="font-mono-num mt-0.5 text-sm font-semibold text-[var(--ink-oat)]">
                    {formatTime(recipe.targetMinSec)}–{formatTime(recipe.targetMaxSec)}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex items-center gap-2.5 rounded-xl bg-[var(--bg-surface-subtle)] px-4 py-3 text-xs text-[var(--ink-muted)] border border-[var(--border-cocoa)]">
        <Scale className="h-4 w-4 shrink-0 text-[var(--accent-crema)]" />
        <span>Only 12 g and 16 g are offered—each is tested with exact scale milestones.</span>
      </div>
    </main>
  );
}
