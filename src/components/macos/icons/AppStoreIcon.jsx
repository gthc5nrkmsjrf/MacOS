import IconFrame from './IconFrame';

export default function AppStoreIcon({ className = 'h-full w-full' }) {
  return (
    <IconFrame from="#4FC3FF" to="#0A5FE0" className={className}>
      <circle cx="50" cy="50" r="43" fill="none" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1.6" />
      <g stroke="#FFFFFF" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="33" y1="72" x2="50" y2="33" />
        <line x1="67" y1="72" x2="50" y2="33" />
        <line x1="38" y1="59" x2="62" y2="59" />
      </g>
      <ellipse cx="50" cy="26" rx="34" ry="14" fill="#FFFFFF" opacity="0.12" />
    </IconFrame>
  );
}
