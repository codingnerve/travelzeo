import type { SVGProps } from "react";

export type IconName =
  | "search"
  | "plane"
  | "planeTakeoff"
  | "planeLanding"
  | "calendar"
  | "users"
  | "seat"
  | "chevronDown"
  | "chevronRight"
  | "arrowRight"
  | "arrowLeft"
  | "swap"
  | "menu"
  | "close"
  | "check"
  | "options"
  | "request"
  | "clarity"
  | "support"
  | "info"
  | "tag"
  | "filter"
  | "mail"
  | "phone"
  | "clock"
  | "shield"
  | "helpCircle"
  | "sparkles"
  | "mapPin"
  | "send"
  | "alertCircle"
  | "star"
  | "train"
  | "car";

/**
 * A single filled plane silhouette, rotated to express direction: 45deg reads as
 * departing, 135deg as arriving, 90deg as neutral. One shape keeps the three
 * variants visually identical, which stroked outlines could not do at 18px.
 */
function planeSilhouette(rotation: number) {
  return (
    <path
      transform={`rotate(${rotation} 12 12)`}
      fill="currentColor"
      stroke="none"
      d="M12 2.2c.95 0 1.55.98 1.55 2.15v3.5l6.45 3.75v2.15l-6.45-1.95v4.1l2.15 1.55v1.6L12 18.1l-3.7 1-.05-1.65 2.2-1.55v-4.1l-6.45 1.95v-2.15l6.45-3.75v-3.5C10.45 3.18 11.05 2.2 12 2.2Z"
    />
  );
}

const paths: Record<IconName, React.ReactNode> = {
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  plane: planeSilhouette(90),
  planeTakeoff: planeSilhouette(45),
  planeLanding: planeSilhouette(135),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
      <path d="M16 5.2a3.5 3.5 0 0 1 0 5.6M17.5 14.4A6.5 6.5 0 0 1 21.5 20" />
    </>
  ),
  // Filled, like the plane glyphs: thin outlined bars read as an "L" at 18px.
  seat: (
    <g fill="currentColor" stroke="none">
      <rect x="5.6" y="4" width="3.8" height="9.6" rx="1.9" />
      <rect x="5.6" y="15.2" width="12.8" height="3.8" rx="1.9" />
    </g>
  ),
  chevronDown: <path d="m6 9 6 6 6-6" />,
  chevronRight: <path d="m9 6 6 6-6 6" />,
  arrowRight: <path d="M4 12h15m-6-6 6 6-6 6" />,
  arrowLeft: <path d="M20 12H5m6-6-6 6 6 6" />,
  swap: <path d="M7 4 4 7l3 3M4 7h11M17 20l3-3-3-3M20 17H9" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  check: <path d="m5 13 4 4L19 7" />,
  options: (
    <>
      <path d="M4 7h10M4 17h6" />
      <circle cx="17" cy="7" r="2.5" />
      <circle cx="13" cy="17" r="2.5" />
      <path d="M19.5 7H20M15.5 17H20" />
    </>
  ),
  request: (
    <>
      <path d="M5 4h9l5 5v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z" />
      <path d="M14 4v5h5M8.5 14.5l2 2 4-4" />
    </>
  ),
  clarity: (
    <>
      <path d="M3.6 11.6 11.2 4h6.3a2.5 2.5 0 0 1 2.5 2.5v6.3l-7.6 7.6a2 2 0 0 1-2.8 0l-6-6a2 2 0 0 1 0-2.8Z" />
      <path d="M16.1 8v.01" />
    </>
  ),
  support: (
    <>
      <path d="M4.5 15v-3a7.5 7.5 0 0 1 15 0v3" />
      <path d="M4.5 14h1.8a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H4.5A1.5 1.5 0 0 1 3 17.5v-2A1.5 1.5 0 0 1 4.5 14ZM19.5 14h-1.8a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h1.8a1.5 1.5 0 0 0 1.5-1.5v-2a1.5 1.5 0 0 0-1.5-1.5Z" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5.5M12 7.8v.1" />
    </>
  ),
  tag: (
    <>
      <path d="M12.5 2H6a2 2 0 0 0-2 2v6.5l9.5 9.5a2 2 0 0 0 2.8 0l5.7-5.7a2 2 0 0 0 0-2.8L12.5 2Z" />
      <circle cx="7.5" cy="7.5" r="1.5" />
    </>
  ),
  filter: (
    <>
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="m3 6 9 6 9-6" />
    </>
  ),
  phone: (
    <>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 6 12 12 16 14" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </>
  ),
  helpCircle: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </>
  ),
  sparkles: (
    <>
      <path d="m12 3 1.91 5.09L19 10l-5.09 1.91L12 17l-1.91-5.09L5 10l5.09-1.91L12 3z" />
      <path d="M5 3 5.95 5.05 8 6 5.95 6.95 5 9 4.05 6.95 2 6l2.05-.95L5 3z" />
    </>
  ),
  mapPin: (
    <>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  send: (
    <>
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </>
  ),
  alertCircle: (
    <>
      <circle cx="12" cy="12" r="9" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </>
  ),
  train: (
    <>
      <rect x="5" y="3.5" width="14" height="12.5" rx="3" />
      <path d="M5 10h14" />
      <path d="M9.5 13.2v.01M14.5 13.2v.01" />
      <path d="m8 16-2 4.5M16 16l2 4.5M7.5 19h9" />
    </>
  ),
  car: (
    <>
      <path d="M3.5 16v-3.2l1.9-4.6A2 2 0 0 1 7.25 7h9.5a2 2 0 0 1 1.85 1.2l1.9 4.6V16" />
      <path d="M3.5 12.8h17" />
      <path d="M3.5 16h3v1.8a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1V16ZM17.5 16h3v1.8a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1V16Z" />
      <path d="M7 14.9v.01M17 14.9v.01" />
    </>
  ),
  star: (
    <polygon
      points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
      fill="currentColor"
      stroke="none"
    />
  ),
};

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
  /** Rendered size in px. Defaults to 20. */
  size?: number;
};

export function Icon({ name, size = 20, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
