import FinderIcon from './icons/FinderIcon';
import LaunchpadIcon from './icons/LaunchpadIcon';
import SafariIcon from './icons/SafariIcon';
import MessagesIcon from './icons/MessagesIcon';
import FaceTimeIcon from './icons/FaceTimeIcon';
import NotesIcon from './icons/NotesIcon';
import TerminalIcon from './icons/TerminalIcon';
import SettingsIcon from './icons/SettingsIcon';
import TrashIcon from './icons/TrashIcon';
import AboutIcon from './icons/AboutIcon';
import CalculatorIcon from './icons/CalculatorIcon';
import CalendarIcon from './icons/CalendarIcon';
import PhotosIcon from './icons/PhotosIcon';
import AppStoreIcon from './icons/AppStoreIcon';
import StocksIcon from './icons/StocksIcon';
import WeatherIcon from './icons/WeatherIcon';
import RemindersIcon from './icons/RemindersIcon';
import MapsIcon from './icons/MapsIcon';
import ShortcutsIcon from './icons/ShortcutsIcon';
import XcodeIcon from './icons/XcodeIcon';
import DeveloperIcon from './icons/DeveloperIcon';
import PhoneIcon from './icons/PhoneIcon';
import GenericAppIcon from './icons/GenericAppIcon';

const ICONS = {
  finder: FinderIcon,
  launchpad: LaunchpadIcon,
  safari: SafariIcon,
  messages: MessagesIcon,
  facetime: FaceTimeIcon,
  notes: NotesIcon,
  terminal: TerminalIcon,
  settings: SettingsIcon,
  trash: TrashIcon,
  about: AboutIcon,
  calculator: CalculatorIcon,
  calendar: CalendarIcon,
  photos: PhotosIcon,
  appstore: AppStoreIcon,
  stocks: StocksIcon,
  weather: WeatherIcon,
  reminders: RemindersIcon,
  maps: MapsIcon,
  shortcuts: ShortcutsIcon,
  xcode: XcodeIcon,
  developer: DeveloperIcon,
  phone: PhoneIcon,
  generic: GenericAppIcon,
};

export default function AppIcon({ app, className = 'h-full w-full' }) {
  const Icon = ICONS[app];
  if (!Icon) return <span className={`${className} block rounded-[23%] bg-neutral-300`} />;
  return <Icon className={className} />;
}
