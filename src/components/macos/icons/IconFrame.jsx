import { useId } from 'react';

/** Shared macOS Tahoe squircle plate: gradient, specular glow and a glass rim. */
export default function IconFrame({ children, from, to, className = 'h-full w-full', radius = 23 }) {
  const uid = useId().replace(/:/g, '');

  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0.1" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
        <linearGradient id={`${uid}-sheen`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
          <stop offset="46%" stopColor="#ffffff" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="0.3" cy="0.1" r="0.8">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-shade`} x1="0" y1="0.55" x2="0" y2="1">
          <stop offset="0%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.18" />
        </linearGradient>
      </defs>

      <rect width="100" height="100" rx={radius} fill={`url(#${uid}-bg)`} />
      <rect width="100" height="100" rx={radius} fill={`url(#${uid}-shade)`} />
      <rect width="100" height="100" rx={radius} fill={`url(#${uid}-glow)`} />
      {children}
      <rect width="100" height="100" rx={radius} fill={`url(#${uid}-sheen)`} />
      <rect
        x="0.5"
        y="0.5"
        width="99"
        height="99"
        rx={radius}
        fill="none"
        stroke="#000000"
        strokeOpacity="0.16"
      />
      <rect
        x="1.3"
        y="1.3"
        width="97.4"
        height="97.4"
        rx={radius - 0.8}
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.26"
        strokeWidth="0.9"
      />
    </svg>
  );
}
