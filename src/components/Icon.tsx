const paths = {
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5',
  download: 'M12 4v11m-5-4l5 5 5-5M5 20h14',
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
  phone: 'M5 4h4l2 5-3 2a11 11 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2',
  pin: 'M12 21s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11zM12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  calendar: 'M4 6h16v14H4zM4 10h16M8 3v5m8-5v5',
  cap: 'M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6',
  award: 'M12 14a6 6 0 100-12 6 6 0 000 12zM9 13l-2 9 5-3 5 3-2-9',
  layers: 'M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5',
  globe: 'M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6',
  database:
    'M12 8c4 0 8-1 8-3s-4-3-8-3-8 1-8 3 4 3 8 3zM4 5v14c0 2 4 3 8 3s8-1 8-3V5M4 12c0 2 4 3 8 3s8-1 8-3',
  server: 'M4 4h16v7H4zM4 13h16v7H4zM8 7.5h.01M8 16.5h.01',
  check: 'M5 12l5 5 9-10',
  tool: 'M14 6a4 4 0 015-2l-3 3 2 2 3-3a4 4 0 01-5 5l-8 8-3-3 8-8a4 4 0 011-2z',
  external: 'M14 4h6v6M20 4l-9 9M19 14v6H4V5h6',
  arrow: 'M5 12h14m-6-6l6 6-6 6',
  sun: 'M12 16a4 4 0 100-8 4 4 0 000 8zM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  moon: 'M20 14A8 8 0 1110 4a7 7 0 0010 10z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  linkedin: 'M5 9v11M5 5h.01M10 20V9m0 5a4 4 0 018 0v6',
};

export type IconName = keyof typeof paths;

/** Decorative: always pair with visible text or an aria-label on the parent. */
export default function Icon({
  name,
  className = 'size-5',
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d={paths[name]} />
    </svg>
  );
}

export function Logo({
  path,
  color,
  className = 'size-8',
}: {
  path: string;
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={color ?? 'currentColor'}
      aria-hidden="true"
      className={className}
    >
      <path d={path} />
    </svg>
  );
}
