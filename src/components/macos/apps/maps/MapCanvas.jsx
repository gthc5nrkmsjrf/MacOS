import { categoryMeta } from '@/lib/mapsData';

const H_STREETS = Array.from({ length: 11 }, (_, index) => 96 + index * 44);
const V_STREETS = Array.from({ length: 13 }, (_, index) => 148 + index * 52);

export default function MapCanvas({ places, selected, onSelect, zoom, route }) {
  const scale = zoom;
  const shift = `translate(${500 - 500 * scale} ${350 - 350 * scale}) scale(${scale})`;

  return (
    <svg
      viewBox="0 0 1000 700"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full bg-[#EFEBE0]"
    >
      <g transform={shift}>
        <rect width="1000" height="700" fill="#EFEBE0" />

        <path d="M0 0h150c-24 190 6 386-44 700H0z" fill="#AFD8F2" />
        <path d="M848 0h152v700H700c128-188 138-420 148-700z" fill="#AFD8F2" />
        <path d="M0 636c150-28 262 18 402-4s298-36 400-6v74H0z" fill="#AFD8F2" />

        <rect x="352" y="108" width="176" height="336" rx="10" fill="#CBE6A9" />
        <rect x="326" y="470" width="98" height="86" rx="8" fill="#CBE6A9" />
        <rect x="700" y="374" width="66" height="112" rx="8" fill="#CBE6A9" />

        <g fill="#E7E2D6" opacity="0.85">
          {V_STREETS.map((x) =>
            H_STREETS.map((y) => (
              <rect
                key={`${x}-${y}`}
                x={x + 7}
                y={y + 6}
                width="38"
                height="28"
                rx="3"
              />
            )),
          )}
        </g>

        <g stroke="#DCD5C4" strokeWidth="9" strokeLinecap="round">
          {H_STREETS.map((y) => (
            <line key={`h-${y}`} x1="112" y1={y} x2="884" y2={y} />
          ))}
          {V_STREETS.map((x) => (
            <line key={`v-${x}`} x1={x} y1="64" x2={x} y2="662" />
          ))}
          <path d="M292 44L520 664" />
        </g>
        <g stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round">
          {H_STREETS.map((y) => (
            <line key={`hw-${y}`} x1="112" y1={y} x2="884" y2={y} />
          ))}
          {V_STREETS.map((x) => (
            <line key={`vw-${x}`} x1={x} y1="64" x2={x} y2="662" />
          ))}
          <path d="M292 44L520 664" />
        </g>

        <text x="440" y="290" textAnchor="middle" fontSize="13" fontWeight="600" fill="#4C7A3A" transform="rotate(-90 440 290)">
          Central Park
        </text>
        <text x="76" y="330" textAnchor="middle" fontSize="12" fill="#3E7FA8" transform="rotate(-90 76 330)">
          Hudson River
        </text>
        <text x="930" y="330" textAnchor="middle" fontSize="12" fill="#3E7FA8" transform="rotate(-90 930 330)">
          East River
        </text>
        <text x="252" y="214" fontSize="10.5" fontWeight="700" fill="#948B79" letterSpacing="1.6">
          MIDTOWN
        </text>
        <text x="300" y="522" fontSize="10.5" fontWeight="700" fill="#948B79" letterSpacing="1.6">
          GREENWICH VILLAGE
        </text>

        {route && selected && (
          <polyline
            points={`300,262 ${selected.x},${selected.y}`}
            fill="none"
            stroke="#0A84FF"
            strokeWidth="6"
            strokeDasharray="14 10"
            strokeLinecap="round"
            opacity="0.9"
          />
        )}

        <circle cx="300" cy="262" r="16" fill="#0A84FF" opacity="0.18" />
        <circle cx="300" cy="262" r="6.5" fill="#0A84FF" stroke="#FFFFFF" strokeWidth="2.5" />

        {places.map((place) => {
          const meta = categoryMeta(place.category);
          const active = selected?.id === place.id;
          return (
            <g
              key={place.id}
              transform={`translate(${place.x} ${place.y})`}
              onClick={() => onSelect(place.id)}
              className="cursor-pointer"
            >
              <circle r={active ? 20 : 15} fill={meta.color} opacity="0.2" />
              <circle
                r={active ? 10 : 7.5}
                fill="#FFFFFF"
                stroke={meta.color}
                strokeWidth="3.5"
              />
              {active && (
                <text
                  y="-24"
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="700"
                  fill="#1C1C1E"
                  stroke="#FFFFFF"
                  strokeWidth="3.5"
                  paintOrder="stroke"
                >
                  {place.name}
                </text>
              )}
            </g>
          );
        })}
      </g>
    </svg>
  );
}
