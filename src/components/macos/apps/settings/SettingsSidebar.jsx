import { useState } from 'react';
import {
  AppWindow,
  Bluetooth,
  Info,
  Monitor,
  Image as ImageIcon,
  Search,
  Settings2,
  ShieldCheck,
  SunMoon,
  Volume2,
  Wifi,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export const SETTINGS_ITEMS = [
  { id: 'wifi', label: 'Wi-Fi', icon: Wifi, color: '#0A84FF' },
  { id: 'bluetooth', label: 'Bluetooth', icon: Bluetooth, color: '#0A84FF' },
  { id: 'sound', label: 'Sound', icon: Volume2, color: '#FF375F' },
  { id: 'general', label: 'General', icon: Settings2, color: '#8E8E93' },
  { id: 'appearance', label: 'Appearance', icon: SunMoon, color: '#5E5CE6' },
  { id: 'dock', label: 'Desktop & Dock', icon: AppWindow, color: '#0A84FF' },
  { id: 'displays', label: 'Displays', icon: Monitor, color: '#0A84FF' },
  { id: 'wallpaper', label: 'Wallpaper', icon: ImageIcon, color: '#30B0C7' },
  { id: 'privacy', label: 'Privacy & Security', icon: ShieldCheck, color: '#0A84FF' },
  { id: 'about', label: 'About', icon: Info, color: '#8E8E93' },
];

export default function SettingsSidebar({ current, onSelect }) {
  const [query, setQuery] = useState('');
  const items = SETTINGS_ITEMS.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <aside className="flex w-[186px] shrink-0 flex-col border-r border-[var(--mac-border)] bg-[rgb(var(--mac-sidebar))]">
      <div className="p-2">
        <div className="flex h-[24px] items-center gap-1.5 rounded-[6px] bg-[var(--mac-hover)] px-2">
          <Search size={11} className="text-[rgb(var(--mac-text-3))]" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search"
            className="w-full bg-transparent text-[11.5px] outline-none placeholder:text-[rgb(var(--mac-text-3))]"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 px-3 pb-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-slate-300 to-slate-500 text-[12px] font-semibold text-white">
          S
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[11.5px] font-semibold">Sequoia</span>
          <span className="block truncate text-[10px] text-[rgb(var(--mac-text-3))]">
            Apple Account
          </span>
        </span>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-3 mac-scroll">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className={cn(
                'mb-[1px] flex w-full items-center gap-2 rounded-[6px] px-2 py-[5px] text-left text-[12px] transition',
                current === item.id
                  ? 'bg-[var(--mac-accent)] text-white'
                  : 'hover:bg-[var(--mac-hover)]',
              )}
            >
              <span
                className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[4px]"
                style={{ backgroundColor: current === item.id ? 'rgba(255,255,255,0.22)' : item.color }}
              >
                <Icon size={11} className="text-white" />
              </span>
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
