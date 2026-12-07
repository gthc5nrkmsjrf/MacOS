import IconFrame from './IconFrame';

const KEYS = [];
for (let row = 0; row < 4; row += 1) {
  for (let col = 0; col < 4; col += 1) {
    KEYS.push({
      key: `${row}-${col}`,
      x: 16 + col * 17,
      y: 46 + row * 11,
      operator: col === 3,
      zero: row === 3 && col === 0,
    });
  }
}

export default function CalculatorIcon({ className = 'h-full w-full' }) {
  return (
    <IconFrame from="#5B5B61" to="#1B1B1F" className={className}>
      <defs>
        <linearGradient id="calc-key" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#D8D8DC" />
        </linearGradient>
        <linearGradient id="calc-op" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFB340" />
          <stop offset="100%" stopColor="#F08A00" />
        </linearGradient>
      </defs>
      <rect x="15" y="16" width="70" height="20" rx="6" fill="#000000" opacity="0.45" />
      <rect x="15" y="16" width="70" height="20" rx="6" fill="none" stroke="#FFFFFF" strokeOpacity="0.12" />
      <text
        x="79"
        y="31"
        textAnchor="end"
        fontSize="11.5"
        fontWeight="600"
        fill="#FFFFFF"
        fontFamily="system-ui, sans-serif"
      >
        0
      </text>
      {KEYS.map((item) => (
        <rect
          key={item.key}
          x={item.x}
          y={item.y}
          width={item.zero ? 31 : 14}
          height="9"
          rx="3"
          fill={item.operator ? 'url(#calc-op)' : 'url(#calc-key)'}
          opacity={item.operator ? 1 : 0.9}
        />
      ))}
    </IconFrame>
  );
}
