import { Flame, Snowflake, ChevronRight } from 'lucide-react';
import type { BrewMethodInfo, BrewStyle } from '../types/recipe';

interface StylePickerProps {
  method: BrewMethodInfo;
  selectedStyle: BrewStyle | null;
  onSelect: (style: BrewStyle) => void;
}

export function StylePicker({ method, selectedStyle, onSelect }: StylePickerProps) {
  return (
    <main className="flex flex-1 flex-col px-5 pb-8 pt-2">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-[-0.02em] text-[var(--ink-oat)]">
          Hot or Iced?
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
          Brewing <span className="font-semibold text-[var(--ink-oat)]">{method.name}</span>.
          Japanese Flash Brew replaces ~40% of water with ice in your server.
        </p>
      </div>

      <div className="flex flex-col gap-3.5">
        <button
          type="button"
          onClick={() => onSelect('hot')}
          className="group flex w-full flex-col gap-3 rounded-2xl border p-5 text-left transition-all duration-150 hover:bg-[var(--bg-surface-hover)] active:scale-[0.99]"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: selectedStyle === 'hot' ? 'var(--accent-crema)' : 'var(--border-cocoa)',
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: 'rgba(223, 147, 78, 0.14)',
                  color: 'var(--accent-crema)',
                }}
              >
                <Flame className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[var(--ink-oat)]">Hot Brew</h2>
                <p className="text-xs font-medium text-[var(--ink-muted)]">Full hot water extraction</p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--ink-oat)]" />
          </div>
          <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">{method.hotFlavor}</p>
        </button>

        <button
          type="button"
          onClick={() => onSelect('iced')}
          className="group flex w-full flex-col gap-3 rounded-2xl border p-5 text-left transition-all duration-150 hover:bg-[var(--bg-surface-hover)] active:scale-[0.99]"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: selectedStyle === 'iced' ? 'var(--state-iced-ink)' : 'var(--border-cocoa)',
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: 'var(--state-iced-bg)',
                  color: 'var(--state-iced-ink)',
                }}
              >
                <Snowflake className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[var(--ink-oat)]">Iced Flash Brew</h2>
                <p className="text-xs font-medium text-[var(--state-iced-ink)]">
                  Finer grind · Hotter water · Brewed over ice
                </p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--ink-oat)]" />
          </div>
          <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">{method.icedFlavor}</p>
        </button>
      </div>
    </main>
  );
}
