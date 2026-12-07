import IconFrame from './IconFrame';

const NOW = new Date();
const MONTH = NOW.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
const DAY = NOW.getDate();

export default function CalendarIcon({ className = 'h-full w-full' }) {
  return (
    <IconFrame from="#FFFFFF" to="#E9E9EE" className={className}>
      <defs>
        <linearGradient id="cal-band" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF6F66" />
          <stop offset="100%" stopColor="#E5271D" />
        </linearGradient>
      </defs>
      <path d="M0 23a23 23 0 0 1 23-23h54a23 23 0 0 1 23 23v16H0z" fill="url(#cal-band)" />
      <text
        x="50"
        y="27"
        textAnchor="middle"
        fontSize="12.5"
        fontWeight="700"
        fill="#FFFFFF"
        letterSpacing="1.6"
        fontFamily="system-ui, sans-serif"
      >
        {MONTH}
      </text>
      <text
        x="50"
        y="76"
        textAnchor="middle"
        fontSize="40"
        fontWeight="300"
        fill="#1C1C1E"
        fontFamily="system-ui, sans-serif"
      >
        {DAY}
      </text>
      <rect x="20" y="55" width="60" height="1" fill="#000000" opacity="0.06" />
    </IconFrame>
  );
}
