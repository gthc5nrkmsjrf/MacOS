import LogoImage from './LogoImage';

const SRC =
  'https://base44.app/api/apps/6af71a91ca578f0b613da8fa/files/mp/public/6af71a91ca578f0b613da8fa/b93f6b2de_finder.jpg';

export default function FinderIcon({ className }) {
  return <LogoImage src={SRC} alt="Finder" className={className} />;
}
