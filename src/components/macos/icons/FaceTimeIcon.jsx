import LogoImage from './LogoImage';

const SRC =
  'https://base44.app/api/apps/6af71a91ca578f0b613da8fa/files/mp/public/6af71a91ca578f0b613da8fa/52a10efb8_facetime.png';

export default function FaceTimeIcon({ className }) {
  return <LogoImage src={SRC} alt="FaceTime" className={className} />;
}
