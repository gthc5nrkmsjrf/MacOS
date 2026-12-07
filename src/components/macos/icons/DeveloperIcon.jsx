import IconFrame from './IconFrame';

const STRIPES = ['#5FC9F8', '#8ED44B', '#FFCC00', '#FF9500', '#FF3B30', '#BF5AF2'];

export default function DeveloperIcon({ className = 'h-full w-full' }) {
  return (
    <IconFrame from="#2C2C30" to="#0B0B0D" className={className}>
      <g fill="#FFFFFF" opacity="0.95">
        <rect x="28" y="28" width="10" height="10" rx="3" />
        <rect x="62" y="28" width="10" height="10" rx="3" />
        <rect x="28" y="46" width="10" height="10" rx="3" />
        <rect x="62" y="46" width="10" height="10" rx="3" />
      </g>
      <g stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.9">
        <path d="M40 33h20" />
        <path d="M40 51h20" />
        <path d="M50 33v18" />
      </g>
      {STRIPES.map((color, index) => (
        <rect
          key={color}
          x="22"
          y={66 + index * 3.4}
          width="56"
          height="2.6"
          rx="1.3"
          fill={color}
          opacity="0.85"
        />
      ))}
    </IconFrame>
  );
}
