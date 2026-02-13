interface ProgressBarProps {
  current: number;
  total: number;
  label?: string;
  showFraction?: boolean;
  size?: "sm" | "md";
}

export default function ProgressBar({
  current,
  total,
  label,
  showFraction = true,
  size = "md",
}: ProgressBarProps) {
  const pct = total > 0 ? Math.round((current / total) * 100) : 0;
  const h = size === "sm" ? "h-1.5" : "h-2.5";

  return (
    <div className="w-full">
      {(label || showFraction) && (
        <div className="flex items-center justify-between mb-2">
          {label && (
            <span className="text-xs font-heading text-zinc-400">{label}</span>
          )}
          {showFraction && (
            <span className="text-xs font-mono text-zinc-500">
              {current} of {total} complete
            </span>
          )}
        </div>
      )}
      <div className={`w-full ${h} rounded-full bg-moi-border overflow-hidden`}>
        <div
          className={`${h} rounded-full transition-all duration-700 ease-out ${
            pct === 100
              ? "bg-gradient-to-r from-moi-green to-moi-purple"
              : "bg-moi-green"
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
