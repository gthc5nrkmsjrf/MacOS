import LogoImage from './LogoImage';

const SRC =
  'https://base44.app/api/apps/6af71a91ca578f0b613da8fa/files/mp/public/6af71a91ca578f0b613da8fa/02f583a97_safari.png';

export default function SafariIcon({ className }) {
  return <LogoImage src={SRC} alt="Safari" className={className} />;
}
