export default function TrashIcon({ className = 'h-full w-full' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="trash-metal" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9EA1A8" />
          <stop offset="22%" stopColor="#F2F3F5" />
          <stop offset="55%" stopColor="#C9CBD1" />
          <stop offset="100%" stopColor="#8E9198" />
        </linearGradient>
        <linearGradient id="trash-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.1" />
        </linearGradient>
      </defs>

      <rect x="41" y="10" width="18" height="8" rx="4" fill="url(#trash-metal)" />
      <rect x="20" y="17" width="60" height="10" rx="5" fill="url(#trash-metal)" />
      <rect x="26" y="25" width="48" height="8" rx="4" fill="url(#trash-glass)" />
      <path
        d="M27 33h46l-4.5 52A9 9 0 0 1 59.5 93h-19a9 9 0 0 1-9-8L27 33Z"
        fill="url(#trash-glass)"
      />
      <g stroke="url(#trash-metal)" strokeWidth="3" strokeLinecap="round">
        {[36, 44, 52, 60, 68].map((x) => (
          <line key={x} x1={x} y1="35" x2={x} y2="90" />
        ))}
      </g>
      <path
        d="M27 33h46l-4.5 52A9 9 0 0 1 59.5 93h-19a9 9 0 0 1-9-8L27 33Z"
        fill="none"
        stroke="url(#trash-metal)"
        strokeWidth="2.5"
      />
    </svg>
  );
}
