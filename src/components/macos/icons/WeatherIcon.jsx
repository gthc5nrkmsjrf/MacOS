import IconFrame from './IconFrame';

export default function WeatherIcon({ className = 'h-full w-full' }) {
  return (
    <IconFrame from="#6FC4FF" to="#1668D8" className={className}>
      <circle cx="65" cy="35" r="14" fill="#FFD84D" />
      <g fill="#FFFFFF" opacity="0.95">
        <circle cx="40" cy="61" r="13" />
        <circle cx="59" cy="55" r="16" />
        <rect x="27" y="61" width="45" height="15" rx="7.5" />
      </g>
    </IconFrame>
  );
}
