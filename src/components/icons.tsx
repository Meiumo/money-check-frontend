// Lucide-style stroke icons, inlined from the prototype so there is no
// runtime icon dependency. Each takes size + inherits currentColor.

interface IconProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

const base = (size: number, style?: React.CSSProperties): React.SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  style,
});

export const BellIcon = ({ size = 19, style }: IconProps) => (
  <svg {...base(size, style)} strokeWidth={1.5}>
    <path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6" />
    <path d="M10 20a2 2 0 0 0 4 0" />
  </svg>
);

export const AlertIcon = ({ size = 16, style }: IconProps) => (
  <svg {...base(size, style)} strokeWidth={1.7}>
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
    <path d="M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
  </svg>
);

export const MailIcon = ({ size = 16, style }: IconProps) => (
  <svg {...base(size, style)} strokeWidth={1.7}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

export const CheckIcon = ({ size = 12, style }: IconProps) => (
  <svg {...base(size, style)} strokeWidth={2.4}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export const ArrowUpRightIcon = ({ size = 12, style }: IconProps) => (
  <svg {...base(size, style)} strokeWidth={2.4}>
    <path d="M7 17 17 7" />
    <path d="M9 7h8v8" />
  </svg>
);

export const SparkleIcon = ({ size = 17, style }: IconProps) => (
  <svg {...base(size, style)} strokeWidth={1.6}>
    <path d="M12 3v1" />
    <path d="M12 20v1" />
    <path d="M5.6 5.6l.7.7" />
    <path d="M17.7 17.7l.7.7" />
    <path d="M3 12h1" />
    <path d="M20 12h1" />
    <circle cx="12" cy="12" r="4.5" />
  </svg>
);

export const ClockIcon = ({ size = 15, style }: IconProps) => (
  <svg {...base(size, style)} strokeWidth={1.6}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 8v4l3 2" />
  </svg>
);

export const SearchIcon = ({ size = 16, style }: IconProps) => (
  <svg {...base(size, style)} strokeWidth={1.7}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

export const FilterIcon = ({ size = 17, style }: IconProps) => (
  <svg {...base(size, style)} strokeWidth={1.6}>
    <path d="M3 6h18" />
    <path d="M7 12h10" />
    <path d="M10 18h4" />
  </svg>
);

export const RefreshIcon = ({ size = 15, style }: IconProps) => (
  <svg {...base(size, style)} strokeWidth={1.7}>
    <path d="M21 12a9 9 0 1 1-2.6-6.4" />
    <path d="M21 3v6h-6" />
  </svg>
);

export const CopyIcon = ({ size = 13, style }: IconProps) => (
  <svg {...base(size, style)} strokeWidth={1.8}>
    <rect x="9" y="9" width="12" height="12" rx="2" />
    <path d="M5 15V5a2 2 0 0 1 2-2h10" />
  </svg>
);

export const DownloadIcon = ({ size = 14, style }: IconProps) => (
  <svg {...base(size, style)} strokeWidth={1.8}>
    <path d="M12 3v12" />
    <path d="m7 10 5 5 5-5" />
    <path d="M5 21h14" />
  </svg>
);

export const SpikeIcon = ({ size = 20, style }: IconProps) => (
  <svg {...base(size, style)} strokeWidth={1.6}>
    <path d="M3 17 9 11l4 4 8-8" />
    <path d="M21 7v5h-5" />
  </svg>
);

// nav icons
export const NavHomeIcon = ({ size = 20, style }: IconProps) => (
  <svg {...base(size, style)} strokeWidth={1.5}>
    <path d="M3 10.5 12 3l9 7.5" />
    <path d="M5 9.5V20h14V9.5" />
  </svg>
);

export const NavTxIcon = ({ size = 20, style }: IconProps) => (
  <svg {...base(size, style)} strokeWidth={1.5}>
    <path d="M7 4v16" />
    <path d="M4 7l3-3 3 3" />
    <path d="M17 20V4" />
    <path d="M14 17l3 3 3-3" />
  </svg>
);

export const NavBudgetIcon = ({ size = 20, style }: IconProps) => (
  <svg {...base(size, style)} strokeWidth={1.5}>
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="3.2" />
  </svg>
);

export const NavAnalyticsIcon = ({ size = 20, style }: IconProps) => (
  <svg {...base(size, style)} strokeWidth={1.5}>
    <path d="M5 20V11" />
    <path d="M12 20V4" />
    <path d="M19 20v-6" />
  </svg>
);

export const NavSettingsIcon = ({ size = 20, style }: IconProps) => (
  <svg {...base(size, style)} strokeWidth={1.5}>
    <line x1="4" y1="8" x2="20" y2="8" />
    <circle cx="10" cy="8" r="2.3" />
    <line x1="4" y1="16" x2="20" y2="16" />
    <circle cx="15" cy="16" r="2.3" />
  </svg>
);
