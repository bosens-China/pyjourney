import { cn } from "@/lib/utils";

export interface SliderProps {
  id?: string;
  min?: number;
  max?: number;
  step?: number;
  value?: number[];
  defaultValue?: number[];
  disabled?: boolean;
  onValueChange?: (value: number[]) => void;
  className?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
}

export function Slider({
  id,
  min = 0,
  max = 100,
  step = 1,
  value,
  defaultValue,
  disabled = false,
  onValueChange,
  className,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
}: SliderProps) {
  const current = value?.[0] ?? defaultValue?.[0] ?? min;
  const span = Math.max(1, max - min);
  const percent = Math.min(100, Math.max(0, ((current - min) / span) * 100));

  return (
    <div
      className={cn(
        "relative flex h-6 w-full touch-none items-center select-none",
        disabled && "opacity-50",
        className,
      )}
    >
      <div className="pointer-events-none relative h-1.5 w-full overflow-hidden rounded-full bg-border">
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-primary"
          style={{ width: `${percent}%` }}
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary bg-card shadow-xs transition-transform"
        style={{ left: `${percent}%` }}
      />
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={current}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        onChange={(event) => onValueChange?.([Number(event.target.value)])}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0 focus-visible:outline-none disabled:cursor-not-allowed"
      />
    </div>
  );
}
