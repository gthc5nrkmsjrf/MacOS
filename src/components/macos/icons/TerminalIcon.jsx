import LogoImage from './LogoImage';

const SRC =
  'https://base44.app/api/apps/6af71a91ca578f0b613da8fa/files/mp/public/6af71a91ca578f0b613da8fa/7f9de1bd7_terminal.png';

export default function TerminalIcon({ className }) {
  return <LogoImage src={SRC} alt="Terminal" className={className} />;
}
