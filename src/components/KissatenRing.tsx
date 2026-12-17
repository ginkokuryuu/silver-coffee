import { formatTime, formatTimePadded } from '../data/recipes';
import type { BrewStep } from '../types/recipe';

interface KissatenRingProps {
  steps: BrewStep[];
  elapsedSec: number;
  targetMinSec: number;
  targetMaxSec: number;
  activeStepIndex: number;
}

export function KissatenRing({
  steps,
  elapsedSec,
  targetMinSec,
  targetMaxSec,
  activeStepIndex,
}: KissatenRingProps) {
  const size = 232;
  const strokeWidth = 10;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const totalDuration = Math.max(targetMaxSec, steps[steps.length - 1]?.endSec ?? targetMaxSec);
  const gapPx = steps.length > 1 ? 8 : 0;

  const overTargetSec = Math.floor(elapsedSec - targetMaxSec);

  return (
    <div className="relative flex items-center justify-center">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        role="img"
        aria-label={`Elapsed brew time ${formatTimePadded(elapsedSec)} of target ${formatTime(targetMinSec)} to ${formatTime(targetMaxSec)}`}
      >
        {/* Subtle inner track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#1D1612"
          strokeWidth={strokeWidth}
        />

        {steps.map((step, idx) => {
          const stepDuration = Math.max(1, step.endSec - step.startSec);
          const rawLength = (stepDuration / totalDuration) * circumference;
          const segLength = Math.max(6, rawLength - gapPx);
          const startOffset = (step.startSec / totalDuration) * circumference + gapPx / 2;

          const isDone = idx < activeStepIndex || elapsedSec >= step.endSec;
          const isActive = idx === activeStepIndex && elapsedSec < step.endSec;
          const activeFraction = isActive
            ? Math.min(1, Math.max(0.06, (elapsedSec - step.startSec) / stepDuration))
            : isDone
              ? 1
              : 0;
          const fillLength = segLength * activeFraction;

          return (
            <g key={step.id}>
              {/* Base segment track */}
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke="#2A201B"
                strokeWidth={strokeWidth}
                strokeDasharray={`${segLength} ${circumference}`}
                strokeDashoffset={-startOffset}
                strokeLinecap="round"
              />
              {/* Filled progress */}
              {fillLength > 0 && (
                <circle
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke={isActive ? '#DF934E' : '#8C5931'}
                  strokeWidth={strokeWidth}
                  strokeDasharray={`${fillLength} ${circumference}`}
                  strokeDashoffset={-startOffset}
                  strokeLinecap="round"
                  className="transition-[stroke-dasharray] duration-150 ease-out"
                />
              )}
            </g>
          );
        })}
      </svg>

      {/* Center Readout */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <div className="font-mono-num text-[46px] font-semibold leading-none tracking-[-0.03em] text-[var(--ink-oat)]">
          {formatTimePadded(elapsedSec)}
        </div>
        <div className="mt-2 font-mono-num text-xs font-medium text-[var(--ink-muted)]">
          Target {formatTime(targetMinSec)}–{formatTime(targetMaxSec)}
        </div>
        {overTargetSec > 0 && (
          <div className="mt-1 rounded-full bg-[var(--state-closed-bg)] px-2.5 py-0.5 font-mono-num text-[11px] font-semibold text-[var(--state-closed-ink)]">
            +{formatTime(overTargetSec)} over
          </div>
        )}
      </div>
    </div>
  );
}
