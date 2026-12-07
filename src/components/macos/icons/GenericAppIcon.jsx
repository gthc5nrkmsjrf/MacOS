import IconFrame from './IconFrame';

export default function GenericAppIcon({ className = 'h-full w-full' }) {
  return (
    <IconFrame from="#C3C8CF" to="#7C838D" className={className}>
      <rect x="22" y="26" width="56" height="48" rx="8" fill="#FFFFFF" opacity="0.92" />
      <path d="M22 34a8 8 0 0 1 8-8h40a8 8 0 0 1 8 8v6H22z" fill="#DFE3E8" />
      <circle cx="31" cy="33" r="2.6" fill="#FF5F57" />
      <circle cx="40" cy="33" r="2.6" fill="#FEBC2E" />
      <circle cx="49" cy="33" r="2.6" fill="#28C840" />
      <rect x="31" y="48" width="38" height="4" rx="2" fill="#B9C0C9" />
      <rect x="31" y="57" width="26" height="4" rx="2" fill="#B9C0C9" opacity="0.7" />
    </IconFrame>
  );
}
