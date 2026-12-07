import IconFrame from './IconFrame';

export default function StocksIcon({ className = 'h-full w-full' }) {
  return (
    <IconFrame from="#2E2E33" to="#0B0B0D" className={className}>
      <polyline
        points="16,70 30,55 42,62 56,38 68,45 84,25"
        fill="none"
        stroke="#30D158"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="84" cy="25" r="4.5" fill="#30D158" />
    </IconFrame>
  );
}
