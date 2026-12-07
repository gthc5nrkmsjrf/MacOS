import IconFrame from './IconFrame';

export default function PhoneIcon({ className = 'h-full w-full' }) {
  return (
    <IconFrame from="#4A4A50" to="#15151A" className={className}>
      <rect
        x="32"
        y="16"
        width="36"
        height="68"
        rx="9"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.92"
        strokeWidth="3.4"
      />
      <rect x="36" y="24" width="28" height="50" rx="5" fill="#5AC8FA" opacity="0.9" />
      <rect x="36" y="24" width="28" height="50" rx="5" fill="#0A84FF" opacity="0.45" />
      <rect x="45" y="19.5" width="10" height="2.4" rx="1.2" fill="#FFFFFF" opacity="0.8" />
      <circle cx="50" cy="79" r="2.2" fill="#FFFFFF" opacity="0.7" />
    </IconFrame>
  );
}
