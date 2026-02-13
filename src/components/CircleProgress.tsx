interface CircleProgressProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
}

export default function CircleProgress({
  percentage,
  size = 40,
  strokeWidth = 3,
}: CircleProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        className="-rotate-90"
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-moi-border"
        />
        {/* Progress circle */}
        {percentage > 0 && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className={percentage === 100 ? "text-moi-green" : "text-moi-green/60"}
            style={{ transition: "stroke-dashoffset 0.6s ease-out" }}
          />
        )}
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[9px] font-mono text-zinc-500">
        {percentage}%
      </span>
    </div>
  );
}
