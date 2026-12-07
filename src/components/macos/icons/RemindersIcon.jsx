import IconFrame from './IconFrame';

const ROWS = [
  { y: 32, color: '#FF3B30' },
  { y: 50, color: '#FF9F0A' },
  { y: 68, color: '#0A84FF' },
];

export default function RemindersIcon({ className = 'h-full w-full' }) {
  return (
    <IconFrame from="#FFFFFF" to="#E8E8ED" className={className}>
      {ROWS.map((row) => (
        <g key={row.y}>
          <circle cx="28" cy={row.y} r="5.4" fill={row.color} />
          <rect
            x="40"
            y={row.y - 3}
            width="33"
            height="6"
            rx="3"
            fill="#9A9AA0"
            opacity="0.75"
          />
        </g>
      ))}
    </IconFrame>
  );
}
