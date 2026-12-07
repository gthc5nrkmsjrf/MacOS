import IconFrame from './IconFrame';

export default function ShortcutsIcon({ className = 'h-full w-full' }) {
  return (
    <IconFrame from="#7C6BFF" to="#2B6BF3" className={className}>
      <defs>
        <linearGradient id="shortcut-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E4E9FF" />
        </linearGradient>
      </defs>
      <rect x="22" y="22" width="38" height="38" rx="11" fill="url(#shortcut-a)" opacity="0.95" />
      <rect
        x="40"
        y="40"
        width="38"
        height="38"
        rx="11"
        fill="#FFFFFF"
        opacity="0.6"
        stroke="#FFFFFF"
        strokeOpacity="0.5"
      />
    </IconFrame>
  );
}
