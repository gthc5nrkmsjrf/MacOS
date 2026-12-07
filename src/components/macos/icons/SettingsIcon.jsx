import LogoImage from './LogoImage';

const SRC =
  'https://base44.app/api/apps/6af71a91ca578f0b613da8fa/files/mp/public/6af71a91ca578f0b613da8fa/fa21f7827_settings.png';

export default function SettingsIcon({ className }) {
  return <LogoImage src={SRC} alt="System Settings" className={className} />;
}
