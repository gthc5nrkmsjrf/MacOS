import IconFrame from './IconFrame';

export default function MapsIcon({ className = 'h-full w-full' }) {
  return (
    <IconFrame from="#EFF6E1" to="#D9E9C7" className={className}>
      <path d="M0 62c22-6 34 6 52 4s30-14 48-8v42H0z" fill="#A8D8F5" />
      <path d="M0 60c22-6 34 6 52 4s30-14 48-8" fill="none" stroke="#8CC7EE" strokeWidth="2" />
      <rect x="14" y="14" width="30" height="26" rx="5" fill="#B7DE94" opacity="0.9" />
      <g stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" opacity="0.9">
        <path d="M0 26h100" />
        <path d="M0 44h100" />
        <path d="M30 0v60" />
        <path d="M64 0v58" />
      </g>
      <g stroke="#D7CBB4" strokeWidth="1.2" opacity="0.7">
        <path d="M0 35h100" />
        <path d="M47 0v60" />
      </g>
      <circle cx="64" cy="30" r="15" fill="#0A84FF" opacity="0.16" />
      <path d="M64 17l9 24-9-6-9 6z" fill="#0A84FF" stroke="#FFFFFF" strokeWidth="2.4" strokeLinejoin="round" />
    </IconFrame>
  );
}
