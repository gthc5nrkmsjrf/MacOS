import IconFrame from './IconFrame';

export default function XcodeIcon({ className = 'h-full w-full' }) {
  return (
    <IconFrame from="#5AC8FA" to="#0A6BE0" className={className}>
      <rect x="12" y="12" width="76" height="76" rx="16" fill="#FFFFFF" opacity="0.14" />
      <g transform="rotate(-38 50 50)">
        <rect x="24" y="38" width="52" height="17" rx="5" fill="#FFFFFF" opacity="0.96" />
        <rect x="45" y="52" width="10" height="27" rx="5" fill="#FFFFFF" opacity="0.78" />
        <rect x="24" y="38" width="52" height="6" rx="3" fill="#0A6BE0" opacity="0.14" />
      </g>
      <circle cx="72" cy="30" r="5" fill="#FFFFFF" opacity="0.5" />
    </IconFrame>
  );
}
