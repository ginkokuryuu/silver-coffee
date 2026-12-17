import { ChevronRight } from 'lucide-react';
import { BREW_METHODS } from '../data/recipes';
import type { BrewMethodId } from '../types/recipe';

interface MethodPickerProps {
  selectedMethod: BrewMethodId | null;
  onSelect: (methodId: BrewMethodId) => void;
}

export function MethodPicker({ selectedMethod, onSelect }: MethodPickerProps) {
  return (
    <main className="flex flex-1 flex-col px-5 pb-8 pt-2">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-[-0.02em] text-[var(--ink-oat)]">
          Choose your brew method
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
          Four tested pour-over and valved immersion recipes. Pick a style to start.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {BREW_METHODS.map((method) => {
          const isSelected = selectedMethod === method.id;
          return (
            <button
              key={method.id}
              type="button"
              onClick={() => onSelect(method.id)}
              className="group flex w-full flex-col gap-2 rounded-2xl border p-4 text-left transition-all duration-150 hover:bg-[var(--bg-surface-hover)] active:scale-[0.99]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: isSelected ? 'var(--accent-crema)' : 'var(--border-cocoa)',
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-[var(--ink-oat)]">{method.name}</h2>
                  <p className="mt-0.5 text-xs font-medium text-[var(--accent-crema)]">
                    {method.subtitle}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="whitespace-nowrap rounded-full bg-[var(--bg-surface-subtle)] px-2.5 py-1 text-[10.5px] font-medium text-[var(--ink-secondary)] border border-[var(--border-cocoa)]">
                    {method.valvePattern}
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--ink-oat)]" />
                </div>
              </div>
              <p className="text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                {method.hotFlavor}
              </p>
            </button>
          );
        })}
      </div>
    </main>
  );
}
