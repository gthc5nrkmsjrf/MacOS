import LogoImage from './LogoImage';

const SRC =
  'https://base44.app/api/apps/6af71a91ca578f0b613da8fa/files/mp/public/6af71a91ca578f0b613da8fa/4a4f7f618_messages.png';

export default function MessagesIcon({ className }) {
  return <LogoImage src={SRC} alt="Messages" className={className} />;
}
