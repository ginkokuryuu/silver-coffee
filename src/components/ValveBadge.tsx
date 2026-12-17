import type { ValveState } from '../types/recipe';

interface ValveBadgeProps {
  state: ValveState;
  size?: 'sm' | 'md';
}

export function ValveBadge({ state, size = 'md' }: ValveBadgeProps) {
  const isOpen = state === 'open';
  const sizeClass = size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-semibold tracking-wide ${sizeClass}`}
      style={{
        backgroundColor: isOpen ? 'var(--state-open-bg)' : 'var(--state-closed-bg)',
        border: `1px solid ${isOpen ? 'var(--state-open-border)' : 'var(--state-closed-border)'}`,
        color: isOpen ? 'var(--state-open-ink)' : 'var(--state-closed-ink)',
      }}
    >
      <span
        className="h-2 w-2 rounded-full"
        style={{ backgroundColor: isOpen ? 'var(--state-open-ink)' : 'var(--state-closed-ink)' }}
        aria-hidden="true"
      />
      {isOpen ? 'Valve Open' : 'Valve Closed'}
    </span>
  );
}
