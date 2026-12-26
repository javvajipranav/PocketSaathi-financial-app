export function BrandMark({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <linearGradient id="psBrandGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#047857" />
          <stop offset="55%" stopColor="#0d9488" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#psBrandGrad)" />
      <path
        d="M20 8L29 12.2V19.6C29 25.3 25.1 30.1 20 32C14.9 30.1 11 25.3 11 19.6V12.2L20 8Z"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinejoin="round"
        fill="rgba(255,255,255,0.1)"
      />
      <path
        d="M16 15.5H24M16 19H24M19 15.5C21.2 15.5 22.3 16.6 22.3 18.2C22.3 19.9 21 21 18.8 21H16.6L22.2 26.2"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProgressRing({
  percentage,
  size = 84,
  strokeWidth = 7,
  color = '#10b981',
  trackColor = 'rgba(148,163,184,0.22)',
  label,
  sublabel,
  labelClassName = 'text-slate-900 dark:text-white',
  sublabelClassName = 'text-slate-500 dark:text-slate-400',
}: {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  trackColor?: string;
  label?: string;
  sublabel?: string;
  labelClassName?: string;
  sublabelClassName?: string;
}) {
  const clamped = Math.max(0, Math.min(100, percentage));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="ps-ring-progress"
        />
      </svg>
      {(label || sublabel) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center leading-none">
          {label && (
            <span className={`font-display font-bold tabular-nums ${size >= 80 ? 'text-lg' : 'text-xs'} ${labelClassName}`}>
              {label}
            </span>
          )}
          {sublabel && (
            <span className={`text-[10px] mt-0.5 ${sublabelClassName}`}>
              {sublabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
