import LogoImage from './LogoImage';

const SRC =
  'https://base44.app/api/apps/6af71a91ca578f0b613da8fa/files/mp/public/6af71a91ca578f0b613da8fa/02d2c17a4_notes.png';

export default function NotesIcon({ className }) {
  return <LogoImage src={SRC} alt="Notes" className={className} />;
}
