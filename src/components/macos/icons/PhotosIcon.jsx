import IconFrame from './IconFrame';

const PETALS = [
  '#FF3B30',
  '#FF9500',
  '#FFCC00',
  '#34C759',
  '#00C7BE',
  '#0A84FF',
  '#5E5CE6',
  '#BF5AF2',
];

export default function PhotosIcon({ className = 'h-full w-full' }) {
  return (
    <IconFrame from="#FFFFFF" to="#ECECF1" className={className}>
      <g>
        {PETALS.map((color, index) => (
          <ellipse
            key={color}
            cx="50"
            cy="31.5"
            rx="9.8"
            ry="18.5"
            fill={color}
            opacity="0.86"
            transform={`rotate(${index * 45} 50 50)`}
          />
        ))}
      </g>
      <circle cx="50" cy="50" r="10" fill="#FFFFFF" opacity="0.55" />
      <circle cx="50" cy="50" r="7" fill="#FFFFFF" />
    </IconFrame>
  );
}
