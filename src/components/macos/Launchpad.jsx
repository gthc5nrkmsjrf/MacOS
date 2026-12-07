import { useEffect, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import AppIcon from './AppIcon';
import { APP_LIST, useApps } from '@/lib/apps';
import { getWallpaper } from '@/lib/wallpapers';
import { useMacSettings } from '@/lib/macSettings';
import { cn } from '@/lib/utils';

export default function Launchpad({ open, onOpen, onClose }) {
  const [settings] = useMacSettings();
  const { installed } = useApps();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    return () => window.clearTimeout(timer);
  }, [open]);

  if (!open) return null;

  const apps = APP_LIST.filter((app) => app.id !== 'trash' && installed.includes(app.id));
  const term = query.trim().toLowerCase();
  const results = term ? apps.filter((app) => app.name.toLowerCase().includes(term)) : apps;

  return (
    <div className="fixed inset-0 z-[550] overflow-hidden mac-launchpad-in" onClick={onClose}>
      <div className="absolute inset-0" style={getWallpaper(settings.wallpaper).style} />
      <div className="absolute inset-0 bg-black/35 backdrop-blur-[38px]" />

      <div className="relative flex h-full flex-col items-center px-6 pb-16 pt-10">
        <div
          className="flex h-[30px] w-[240px] items-center gap-2 rounded-[8px] border border-white/25 bg-white/20 px-2.5 backdrop-blur-xl"
          onClick={(event) => event.stopPropagation()}
        >
          <Search size={13} className="text-white/75" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search"
            className="w-full bg-transparent text-[12.5px] text-white outline-none placeholder:text-white/60"
          />
        </div>

        <div
          className="mt-10 grid w-full max-w-[860px] grid-cols-4 content-start gap-x-4 gap-y-9 sm:grid-cols-5 lg:grid-cols-7"
          onClick={(event) => event.stopPropagation()}
        >
          {results.map((app) => (
            <button
              key={app.id}
              type="button"
              onClick={() => {
                onOpen(app.id);
                onClose();
              }}
              className="group flex flex-col items-center gap-2"
            >
              <span className="h-[74px] w-[74px] transition-transform duration-200 ease-out group-hover:scale-[1.06] group-active:scale-95 sm:h-[84px] sm:w-[84px]">
                <AppIcon app={app.id} />
              </span>
              <span className="max-w-full truncate text-[12px] font-medium text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
                {app.name}
              </span>
            </button>
          ))}
        </div>

        {!results.length && (
          <div className="mt-16 text-[13px] text-white/70">No applications found</div>
        )}

        <div className="mt-auto flex items-center gap-2 pt-10">
          {Array.from({ length: Math.max(1, Math.ceil(results.length / 21)) }).map((_, index) => (
            <span
              key={index}
              className={cn(
                'h-[7px] w-[7px] rounded-full',
                index === 0 ? 'bg-white/85' : 'bg-white/30',
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
