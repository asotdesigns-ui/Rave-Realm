const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export function Logo({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" fill="none" aria-hidden="true">
      <path d="M2 21.5 10.2 6.5l4.3 7.8 2.6-4.3L24 21.5H2Z" fill="currentColor" />
    </svg>
  );
}

export const ArrowUpRight = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" {...base} strokeWidth={1.8}>
    <path d="M3.5 8.5 8.5 3.5M4.5 3.5h4v4" />
  </svg>
);

export const Clock = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" {...base}>
    <circle cx="8" cy="8" r="6" />
    <path d="M8 5v3l2 1.5" />
  </svg>
);

export const Pin = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" {...base}>
    <path d="M8 14s4.5-4.1 4.5-7.5a4.5 4.5 0 1 0-9 0C3.5 9.9 8 14 8 14Z" />
    <circle cx="8" cy="6.5" r="1.6" />
  </svg>
);

export const Ticket = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" {...base}>
    <path d="M2 5.5V4h12v1.5a1.5 1.5 0 0 0 0 3V10H2V8.5a1.5 1.5 0 0 0 0-3Z" transform="translate(0 1)" />
    <path d="M9.5 5v7" strokeDasharray="1.2 1.6" />
  </svg>
);

export const Sound = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" {...base}>
    <path d="M3 6.5v3M5.5 4.5v7M8 2.5v11M10.5 4.5v7M13 6.5v3" />
  </svg>
);

export const Music = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" {...base}>
    <path d="M6 12V4l7-1.5v8" />
    <circle cx="4.5" cy="12" r="1.5" />
    <circle cx="11.5" cy="10.5" r="1.5" />
  </svg>
);

export const Floor = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" {...base}>
    <path d="M2.5 13.5h11M4 13.5V7l4-3.5L12 7v6.5" />
    <path d="M6.5 13.5v-3h3v3" />
  </svg>
);

export const Spark = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" {...base}>
    <path d="M9 2 4 9h4l-1 5 5-7H8l1-5Z" />
  </svg>
);

export const Check = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" {...base} strokeWidth={1.8}>
    <path d="m2.5 6.2 2.3 2.3 4.7-5" />
  </svg>
);

export const Plus = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" {...base} strokeWidth={1.8}>
    <path d="M6 2.5v7M2.5 6h7" />
  </svg>
);

export const Minus = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" {...base} strokeWidth={1.8}>
    <path d="M2.5 6h7" />
  </svg>
);

export const Menu = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 18 18" {...base}>
    <path d="M3 6h12M3 12h12" />
  </svg>
);

export const Close = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 18 18" {...base}>
    <path d="m4.5 4.5 9 9M13.5 4.5l-9 9" />
  </svg>
);

export const Star = ({ size = 10 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
    <path d="m6 .8 1.6 3.4 3.7.4-2.8 2.5.8 3.7L6 9 2.7 10.8l.8-3.7L.7 4.6l3.7-.4L6 .8Z" />
  </svg>
);

export const InstagramIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={1.8}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const MailIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={1.8}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);

export const Asterisk =({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" {...base}>
    <path d="M6 1.5v9M2 3.8l8 4.4M10 3.8 2 8.2" />
  </svg>
);
