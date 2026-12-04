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
};

export default function AppIcon({ app, className = 'h-full w-full' }) {
  const Icon = ICONS[app];
  if (!Icon) return <span className={`${className} block rounded-[23%] bg-neutral-300`} />;
  return <Icon className={className} />;
}
