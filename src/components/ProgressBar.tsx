interface ProgressBarProps {
  pct: number;
  fill: string;
  height?: number;
  track?: string;
}

export function ProgressBar({ pct, fill, height = 8, track }: ProgressBarProps) {
  return (
    <div
      style={{
        height,
        background: track ?? 'var(--line)',
        borderRadius: 'var(--r-pill)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          height: '100%',
          width: `${pct}%`,
          background: fill,
          borderRadius: 'var(--r-pill)',
        }}
      />
    </div>
  );
}
